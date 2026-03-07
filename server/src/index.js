const WebSocket = require("ws");

const PORT = 8081;
const TICK_RATE = 20;
const TICK_MS = 1000 / TICK_RATE;

const YAW_RATE = 1.8;
const PITCH_RATE = 1.45;
const ROLL_RATE = 2.15;
const ACCELERATION = 16;
const REVERSE_ACCELERATION = 10;
const BRAKE_DAMP = 7.2;
const DRAG_DAMP = 0.95;
const BOOST_IMPULSE = 10.5;
const BOOST_COOLDOWN = 1.15;
const MAX_SPEED = 38;
const DEPOSIT_POINT = { x: 0, y: 1.2, z: 0 };
const DEPOSIT_RADIUS = 4.2;
const DEPOSIT_RADIUS_SQ = DEPOSIT_RADIUS * DEPOSIT_RADIUS;
const BONUS_PICKUP_RADIUS = 1.5;
const BONUS_PICKUP_RADIUS_SQ = BONUS_PICKUP_RADIUS * BONUS_PICKUP_RADIUS;
const BONUS_SPAWNS = [
  { id: "b1", pos: { x: 0, y: 1.3, z: 9.4 }, value: 1 },
  { id: "b2", pos: { x: -4.8, y: 1.5, z: 7.3 }, value: 1 },
  { id: "b3", pos: { x: 4.8, y: 1.1, z: 7.3 }, value: 1 }
];

const INITIAL_PLAYER_STATE = {
  pos: { x: 0, y: 1.2, z: 14 },
  vel: { x: 0, y: 0, z: 0 },
  quat: { x: 0, y: 0, z: 0, w: 1 },
  keys: {
    w: false,
    s: false,
    a: false,
    d: false,
    q: false,
    e: false,
    up: false,
    down: false,
    shift: false,
    space: false
  },
  cargo: 0,
  score: 0,
  boostCooldown: 0,
  previousShift: false
};

const wss = new WebSocket.Server({ port: PORT });
const players = {};
const bonuses = createInitialBonuses();

let playerCounter = 0;
let lastTickAt = Date.now();

console.log(`[server] WebSocket server is running on ws://localhost:${PORT}`);

function clonePlayerState() {
  return JSON.parse(JSON.stringify(INITIAL_PLAYER_STATE));
}

function createInitialBonuses() {
  const bonusState = {};
  for (let i = 0; i < BONUS_SPAWNS.length; i += 1) {
    const spawn = BONUS_SPAWNS[i];
    bonusState[spawn.id] = {
      id: spawn.id,
      pos: { x: spawn.pos.x, y: spawn.pos.y, z: spawn.pos.z },
      value: spawn.value,
      active: true
    };
  }

  return bonusState;
}

function normalizeQuaternion(quat) {
  const length = Math.hypot(quat.x, quat.y, quat.z, quat.w);
  if (length <= 1e-9) {
    quat.x = 0;
    quat.y = 0;
    quat.z = 0;
    quat.w = 1;
    return;
  }

  quat.x /= length;
  quat.y /= length;
  quat.z /= length;
  quat.w /= length;
}

function multiplyQuaternion(a, b) {
  return {
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w
  };
}

function quaternionFromAxisAngle(axis, angle) {
  const half = angle * 0.5;
  const sinHalf = Math.sin(half);
  return {
    x: axis.x * sinHalf,
    y: axis.y * sinHalf,
    z: axis.z * sinHalf,
    w: Math.cos(half)
  };
}

function rotateVectorByQuaternion(vec, quat) {
  const ux = quat.x;
  const uy = quat.y;
  const uz = quat.z;
  const qw = quat.w;

  const dotUV = ux * vec.x + uy * vec.y + uz * vec.z;
  const dotUU = ux * ux + uy * uy + uz * uz;
  const crossX = uy * vec.z - uz * vec.y;
  const crossY = uz * vec.x - ux * vec.z;
  const crossZ = ux * vec.y - uy * vec.x;

  return {
    x:
      2 * dotUV * ux +
      (qw * qw - dotUU) * vec.x +
      2 * qw * crossX,
    y:
      2 * dotUV * uy +
      (qw * qw - dotUU) * vec.y +
      2 * qw * crossY,
    z:
      2 * dotUV * uz +
      (qw * qw - dotUU) * vec.z +
      2 * qw * crossZ
  };
}

function clampSpeed(vel, maxSpeed) {
  const speed = Math.hypot(vel.x, vel.y, vel.z);
  if (speed <= maxSpeed || speed <= 1e-9) {
    return;
  }

  const scale = maxSpeed / speed;
  vel.x *= scale;
  vel.y *= scale;
  vel.z *= scale;
}

function exponentialDamping(value, damping, dt) {
  return value * Math.exp(-damping * dt);
}

function parseInputKeys(input) {
  const fallback = INITIAL_PLAYER_STATE.keys;
  return {
    w: Boolean(input?.w ?? fallback.w),
    s: Boolean(input?.s ?? fallback.s),
    a: Boolean(input?.a ?? fallback.a),
    d: Boolean(input?.d ?? fallback.d),
    q: Boolean(input?.q ?? fallback.q),
    e: Boolean(input?.e ?? fallback.e),
    up: Boolean(input?.up ?? fallback.up),
    down: Boolean(input?.down ?? fallback.down),
    shift: Boolean(input?.shift ?? fallback.shift),
    space: Boolean(input?.space ?? fallback.space)
  };
}

function applyDeposit(player) {
  if (player.cargo <= 0) {
    return;
  }

  const dx = player.pos.x - DEPOSIT_POINT.x;
  const dy = player.pos.y - DEPOSIT_POINT.y;
  const dz = player.pos.z - DEPOSIT_POINT.z;
  const distanceSq = dx * dx + dy * dy + dz * dz;
  if (distanceSq > DEPOSIT_RADIUS_SQ) {
    return;
  }

  player.score += player.cargo;
  player.cargo = 0;
}

function applyBonusPickups(player) {
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const id = bonusIds[i];
    const bonus = bonuses[id];
    if (!bonus.active) {
      continue;
    }

    const dx = player.pos.x - bonus.pos.x;
    const dy = player.pos.y - bonus.pos.y;
    const dz = player.pos.z - bonus.pos.z;
    const distanceSq = dx * dx + dy * dy + dz * dz;
    if (distanceSq > BONUS_PICKUP_RADIUS_SQ) {
      continue;
    }

    bonus.active = false;
    player.cargo += Math.max(0, bonus.value || 0);
  }
}

function simulatePlayer(player, dt) {
  const { keys, quat, vel, pos } = player;

  const yawInput = (keys.a ? 1 : 0) + (keys.d ? -1 : 0);
  const pitchInput = (keys.up ? 1 : 0) + (keys.down ? -1 : 0);
  const rollInput = (keys.q ? -1 : 0) + (keys.e ? 1 : 0);

  if (yawInput !== 0) {
    const yawQuat = quaternionFromAxisAngle(
      { x: 0, y: 1, z: 0 },
      yawInput * YAW_RATE * dt
    );
    Object.assign(quat, multiplyQuaternion(quat, yawQuat));
  }

  if (pitchInput !== 0) {
    const pitchQuat = quaternionFromAxisAngle(
      { x: 1, y: 0, z: 0 },
      pitchInput * PITCH_RATE * dt
    );
    Object.assign(quat, multiplyQuaternion(quat, pitchQuat));
  }

  if (rollInput !== 0) {
    const rollQuat = quaternionFromAxisAngle(
      { x: 0, y: 0, z: -1 },
      rollInput * ROLL_RATE * dt
    );
    Object.assign(quat, multiplyQuaternion(quat, rollQuat));
  }

  normalizeQuaternion(quat);

  const forward = rotateVectorByQuaternion({ x: 0, y: 0, z: -1 }, quat);
  const forwardLength = Math.hypot(forward.x, forward.y, forward.z);
  if (forwardLength > 1e-9) {
    forward.x /= forwardLength;
    forward.y /= forwardLength;
    forward.z /= forwardLength;
  }

  if (keys.w) {
    vel.x += forward.x * ACCELERATION * dt;
    vel.y += forward.y * ACCELERATION * dt;
    vel.z += forward.z * ACCELERATION * dt;
  }
  if (keys.s) {
    vel.x -= forward.x * REVERSE_ACCELERATION * dt;
    vel.y -= forward.y * REVERSE_ACCELERATION * dt;
    vel.z -= forward.z * REVERSE_ACCELERATION * dt;
  }

  if (keys.space) {
    vel.x = exponentialDamping(vel.x, BRAKE_DAMP, dt);
    vel.y = exponentialDamping(vel.y, BRAKE_DAMP, dt);
    vel.z = exponentialDamping(vel.z, BRAKE_DAMP, dt);
  }

  if (player.boostCooldown > 0) {
    player.boostCooldown = Math.max(0, player.boostCooldown - dt);
  }

  if (keys.shift && !player.previousShift && player.boostCooldown <= 0) {
    vel.x += forward.x * BOOST_IMPULSE;
    vel.y += forward.y * BOOST_IMPULSE;
    vel.z += forward.z * BOOST_IMPULSE;
    player.boostCooldown = BOOST_COOLDOWN;
  }
  player.previousShift = keys.shift;

  vel.x = exponentialDamping(vel.x, DRAG_DAMP, dt);
  vel.y = exponentialDamping(vel.y, DRAG_DAMP, dt);
  vel.z = exponentialDamping(vel.z, DRAG_DAMP, dt);
  clampSpeed(vel, MAX_SPEED);

  pos.x += vel.x * dt;
  pos.y += vel.y * dt;
  pos.z += vel.z * dt;

  applyBonusPickups(player);
  applyDeposit(player);
}

function buildSnapshot() {
  const snapshotPlayers = {};
  const playerIds = Object.keys(players);

  for (let i = 0; i < playerIds.length; i += 1) {
    const id = playerIds[i];
    const player = players[id];
    snapshotPlayers[id] = {
      pos: player.pos,
      vel: player.vel,
      quat: player.quat,
      cargo: player.cargo,
      score: player.score
    };
  }

  return snapshotPlayers;
}

function buildBonusesSnapshot() {
  const snapshotBonuses = {};
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const id = bonusIds[i];
    const bonus = bonuses[id];
    snapshotBonuses[id] = {
      id: bonus.id,
      pos: bonus.pos,
      value: bonus.value,
      active: bonus.active
    };
  }

  return snapshotBonuses;
}

function broadcastSnapshots(serverTimeMs) {
  const snapshotPlayers = buildSnapshot();
  const snapshotBonuses = buildBonusesSnapshot();
  const playerIds = Object.keys(players);

  for (let i = 0; i < playerIds.length; i += 1) {
    const playerId = playerIds[i];
    const player = players[playerId];
    if (player.socket.readyState !== WebSocket.OPEN) {
      continue;
    }

    player.socket.send(
      JSON.stringify({
        type: "snapshot",
        t: serverTimeMs,
        you: playerId,
        players: snapshotPlayers,
        bonuses: snapshotBonuses
      })
    );
  }
}

function tickSimulation() {
  const now = Date.now();
  const dt = Math.min((now - lastTickAt) / 1000, 0.1);
  lastTickAt = now;

  const playerIds = Object.keys(players);
  for (let i = 0; i < playerIds.length; i += 1) {
    simulatePlayer(players[playerIds[i]], dt);
  }

  broadcastSnapshots(now);
}

wss.on("connection", (socket, request) => {
  playerCounter += 1;
  const playerId = `p${playerCounter}`;
  const clientAddress = request.socket.remoteAddress || "unknown";

  const player = clonePlayerState();
  player.id = playerId;
  player.socket = socket;
  players[playerId] = player;

  console.log(`[server] client ${playerId} connected from ${clientAddress}`);

  socket.send(
    JSON.stringify({
      type: "welcome",
      playerId
    })
  );

  socket.on("message", (rawData) => {
    let message;
    try {
      message = JSON.parse(rawData.toString());
    } catch {
      return;
    }

    if (!players[playerId]) {
      return;
    }

    if (message.type === "input") {
      players[playerId].keys = parseInputKeys(message.keys);
    }
  });

  socket.on("close", () => {
    delete players[playerId];
    console.log(`[server] client ${playerId} disconnected`);
  });
});

const tickHandle = setInterval(tickSimulation, TICK_MS);

process.on("SIGINT", () => {
  console.log("[server] shutting down...");
  clearInterval(tickHandle);
  wss.close(() => process.exit(0));
});
