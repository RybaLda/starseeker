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
const HOTSPOT_COUNT = 3;
const HOTSPOT_RADIUS = 18;
const HOTSPOT_MIN_CENTER_DISTANCE = 24;
const HOTSPOT_MAX_CENTER_DISTANCE = 84;
const HOTSPOT_MIGRATION_INTERVAL_MS = 30000;
const BONUS_WORLD_RADIUS = 118;
const BONUS_MIN_Y = 0.9;
const BONUS_MAX_Y = 3.2;
const BONUS_DRIFT_MIN_SPEED = 0.38;
const BONUS_DRIFT_MAX_SPEED = 1.24;
const BONUS_SPAWN_INTERVAL_MS = 1800;
const HOTSPOT_SPAWN_CHANCE = 0.72;
const MAX_ACTIVE_BONUSES = 34;
const BONUS_VALUE = 1;
const BONUS_INACTIVE_RETENTION_MS = 1300;
const BONUS_NEAR_STATION_RADIUS = 18;
const BONUS_NEAR_STATION_MIN_ACTIVE = 2;
const BONUS_APPROACH_HALF_WIDTH = 1.6;
const BONUS_APPROACH_MIN_Z = 4;
const BONUS_APPROACH_MAX_Z = 16;
const COMET_EVENT_INITIAL_DELAY_MS = 12000;
const COMET_EVENT_INTERVAL_MS = 45000;
const COMET_EVENT_ACTIVE_MS = 6500;
const COMET_TRAIL_BONUS_COUNT = 18;
const COMET_TRAIL_POINT_INTERVAL_MS = 300;
const COMET_TRAIL_STEP_UNITS = 2.8;
const COMET_BONUS_TTL_MS = 32000;
const COMET_BONUS_VALUE = 1;
const BONUS_SEED_NEAR_STATION = [
  { x: 0, y: 1.3, z: 9.4 },
  { x: -4.8, y: 1.5, z: 7.3 },
  { x: 4.8, y: 1.1, z: 7.3 }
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
const bonuses = {};
const hotspots = {};
let bonusCounter = 0;

let playerCounter = 0;
let lastTickAt = Date.now();
let nextBonusSpawnAt = lastTickAt + BONUS_SPAWN_INTERVAL_MS;
let nextHotspotMigrationAt = lastTickAt + HOTSPOT_MIGRATION_INTERVAL_MS;
const cometState = {
  active: false,
  startedAt: 0,
  endsAt: 0,
  nextAt: lastTickAt + COMET_EVENT_INITIAL_DELAY_MS,
  trailOrigin: { x: 0, y: 1.2, z: 0 },
  trailDir: { x: 0, y: 0, z: -1 },
  trailSpawnIndex: 0,
  lastTrailSpawnAt: 0
};

console.log(`[server] WebSocket server is running on ws://localhost:${PORT}`);

function clonePlayerState() {
  return JSON.parse(JSON.stringify(INITIAL_PLAYER_STATE));
}

function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function randomPointAroundCenter(minDistance, maxDistance) {
  const angle = randomInRange(0, Math.PI * 2);
  const radius = randomInRange(minDistance, maxDistance);
  return {
    x: Math.cos(angle) * radius,
    y: randomInRange(BONUS_MIN_Y, BONUS_MAX_Y),
    z: Math.sin(angle) * radius
  };
}

function randomPointInHotspot(hotspot) {
  const angle = randomInRange(0, Math.PI * 2);
  const radius = Math.sqrt(Math.random()) * hotspot.radius;
  return {
    x: hotspot.pos.x + Math.cos(angle) * radius,
    y: randomInRange(BONUS_MIN_Y, BONUS_MAX_Y),
    z: hotspot.pos.z + Math.sin(angle) * radius
  };
}

function randomDriftVector() {
  const angle = randomInRange(0, Math.PI * 2);
  const speed = randomInRange(BONUS_DRIFT_MIN_SPEED, BONUS_DRIFT_MAX_SPEED);
  const vertical = randomInRange(-0.06, 0.06);
  return {
    x: Math.cos(angle) * speed,
    y: vertical,
    z: Math.sin(angle) * speed
  };
}

function createHotspot(id) {
  const center = randomPointAroundCenter(
    HOTSPOT_MIN_CENTER_DISTANCE,
    HOTSPOT_MAX_CENTER_DISTANCE
  );
  return {
    id,
    pos: {
      x: center.x,
      y: DEPOSIT_POINT.y,
      z: center.z
    },
    radius: HOTSPOT_RADIUS
  };
}

function resetHotspots() {
  for (let i = 0; i < HOTSPOT_COUNT; i += 1) {
    const id = `h${i + 1}`;
    hotspots[id] = createHotspot(id);
  }
}

function createBonusRecord(position, source, hotspotId, nowMs, options = {}) {
  const drift = options.drift || randomDriftVector();
  bonusCounter += 1;
  const id = `b${bonusCounter}`;
  bonuses[id] = {
    id,
    pos: {
      x: position.x,
      y: position.y,
      z: position.z
    },
    value: Number(options.value) || BONUS_VALUE,
    active: true,
    drift: {
      x: Number(drift.x) || 0,
      y: Number(drift.y) || 0,
      z: Number(drift.z) || 0
    },
    source,
    hotspotId: hotspotId || null,
    pickedAt: null,
    spawnedAt: nowMs,
    expiresAt:
      Number.isFinite(options.expiresAt) && options.expiresAt > 0
        ? options.expiresAt
        : null
  };
  return bonuses[id];
}

function getActiveBonusCount() {
  const bonusIds = Object.keys(bonuses);
  let activeCount = 0;
  for (let i = 0; i < bonusIds.length; i += 1) {
    if (bonuses[bonusIds[i]].active) {
      activeCount += 1;
    }
  }
  return activeCount;
}

function getActiveBonusCountNearStation(radius) {
  const radiusSq = radius * radius;
  const bonusIds = Object.keys(bonuses);
  let activeNearStation = 0;
  for (let i = 0; i < bonusIds.length; i += 1) {
    const bonus = bonuses[bonusIds[i]];
    if (!bonus.active) {
      continue;
    }

    const dx = bonus.pos.x - DEPOSIT_POINT.x;
    const dz = bonus.pos.z - DEPOSIT_POINT.z;
    const distanceSq = dx * dx + dz * dz;
    if (distanceSq <= radiusSq) {
      activeNearStation += 1;
    }
  }

  return activeNearStation;
}

function spawnAmbientBonus(nowMs) {
  const point = randomPointAroundCenter(8, BONUS_WORLD_RADIUS * 0.88);
  createBonusRecord(point, "ambient", null, nowMs);
}

function spawnNearStationBonus(nowMs) {
  const angle = randomInRange(-0.05, 0.05);
  const radius = randomInRange(8.4, 13.2);
  createBonusRecord(
    {
      x: Math.sin(angle) * radius,
      y: randomInRange(1.12, 1.36),
      z: Math.cos(angle) * radius
    },
    "ambient",
    null,
    nowMs
  );
}

function hasApproachCorridorBonus() {
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const bonus = bonuses[bonusIds[i]];
    if (!bonus.active) {
      continue;
    }

    if (Math.abs(bonus.pos.x) > BONUS_APPROACH_HALF_WIDTH) {
      continue;
    }

    if (
      bonus.pos.z < BONUS_APPROACH_MIN_Z ||
      bonus.pos.z > BONUS_APPROACH_MAX_Z
    ) {
      continue;
    }

    if (Math.abs(bonus.pos.y - DEPOSIT_POINT.y) > BONUS_PICKUP_RADIUS * 0.9) {
      continue;
    }

    return true;
  }

  return false;
}

function spawnHotspotBonus(hotspot, nowMs) {
  const point = randomPointInHotspot(hotspot);
  createBonusRecord(point, "hotspot", hotspot.id, nowMs);
}

function createCometTrajectory() {
  const origin = {
    x: randomInRange(-0.8, 0.8),
    y: randomInRange(1.05, 1.65),
    z: randomInRange(22, 30)
  };
  const rawDir = {
    x: randomInRange(-0.02, 0.02),
    y: randomInRange(-0.03, 0.03),
    z: -1
  };
  const length = Math.hypot(rawDir.x, rawDir.y, rawDir.z) || 1;
  return {
    origin,
    dir: {
      x: rawDir.x / length,
      y: rawDir.y / length,
      z: rawDir.z / length
    }
  };
}

function startCometEvent(nowMs) {
  const trajectory = createCometTrajectory();
  cometState.active = true;
  cometState.startedAt = nowMs;
  cometState.endsAt = nowMs + COMET_EVENT_ACTIVE_MS;
  cometState.nextAt = nowMs + COMET_EVENT_INTERVAL_MS;
  cometState.trailOrigin = trajectory.origin;
  cometState.trailDir = trajectory.dir;
  cometState.trailSpawnIndex = 0;
  cometState.lastTrailSpawnAt = nowMs - COMET_TRAIL_POINT_INTERVAL_MS;
  console.log("[server] comet event started");
}

function spawnCometTrailBonus(nowMs, index) {
  const distance = index * COMET_TRAIL_STEP_UNITS;
  const position = {
    x: cometState.trailOrigin.x + cometState.trailDir.x * distance,
    y: clamp(
      cometState.trailOrigin.y + cometState.trailDir.y * distance,
      BONUS_MIN_Y,
      BONUS_MAX_Y
    ),
    z: cometState.trailOrigin.z + cometState.trailDir.z * distance
  };
  createBonusRecord(position, "comet", null, nowMs, {
    value: COMET_BONUS_VALUE,
    drift: { x: 0, y: 0, z: 0 },
    expiresAt: nowMs + COMET_BONUS_TTL_MS
  });
}

function updateCometEvent(nowMs) {
  if (!cometState.active && nowMs >= cometState.nextAt) {
    startCometEvent(nowMs);
  }

  if (!cometState.active) {
    return;
  }

  while (
    cometState.trailSpawnIndex < COMET_TRAIL_BONUS_COUNT &&
    nowMs >= cometState.lastTrailSpawnAt + COMET_TRAIL_POINT_INTERVAL_MS
  ) {
    cometState.lastTrailSpawnAt += COMET_TRAIL_POINT_INTERVAL_MS;
    spawnCometTrailBonus(
      cometState.lastTrailSpawnAt,
      cometState.trailSpawnIndex
    );
    cometState.trailSpawnIndex += 1;
  }

  if (nowMs >= cometState.endsAt) {
    cometState.active = false;
  }
}

function seedBonuses(nowMs) {
  for (let i = 0; i < BONUS_SEED_NEAR_STATION.length; i += 1) {
    const seed = BONUS_SEED_NEAR_STATION[i];
    createBonusRecord(seed, "ambient", null, nowMs);
  }

  const hotspotIds = Object.keys(hotspots);
  for (let i = 0; i < hotspotIds.length; i += 1) {
    const hotspot = hotspots[hotspotIds[i]];
    spawnHotspotBonus(hotspot, nowMs);
  }
}

function migrateHotspots(nowMs) {
  resetHotspots();
  nextHotspotMigrationAt = nowMs + HOTSPOT_MIGRATION_INTERVAL_MS;
}

function maybeMigrateHotspots(nowMs) {
  if (nowMs < nextHotspotMigrationAt) {
    return;
  }

  migrateHotspots(nowMs);
}

function maybeSpawnBonuses(nowMs) {
  while (nowMs >= nextBonusSpawnAt) {
    if (getActiveBonusCount() < MAX_ACTIVE_BONUSES) {
      spawnAmbientBonus(nextBonusSpawnAt);
    }

    if (
      getActiveBonusCount() < MAX_ACTIVE_BONUSES &&
      getActiveBonusCountNearStation(BONUS_NEAR_STATION_RADIUS) <
        BONUS_NEAR_STATION_MIN_ACTIVE
    ) {
      spawnNearStationBonus(nextBonusSpawnAt);
    }

    if (
      getActiveBonusCount() < MAX_ACTIVE_BONUSES &&
      !hasApproachCorridorBonus()
    ) {
      spawnNearStationBonus(nextBonusSpawnAt);
    }

    const hotspotIds = Object.keys(hotspots);
    for (let i = 0; i < hotspotIds.length; i += 1) {
      if (getActiveBonusCount() >= MAX_ACTIVE_BONUSES) {
        break;
      }

      if (Math.random() > HOTSPOT_SPAWN_CHANCE) {
        continue;
      }

      spawnHotspotBonus(hotspots[hotspotIds[i]], nextBonusSpawnAt);
    }

    nextBonusSpawnAt += BONUS_SPAWN_INTERVAL_MS;
  }
}

function updateBonusDrift(dt) {
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const id = bonusIds[i];
    const bonus = bonuses[id];
    if (!bonus.active) {
      continue;
    }

    bonus.pos.x += bonus.drift.x * dt;
    bonus.pos.y += bonus.drift.y * dt;
    bonus.pos.z += bonus.drift.z * dt;
    bonus.pos.y = clamp(bonus.pos.y, BONUS_MIN_Y, BONUS_MAX_Y);

    const radiusSq = bonus.pos.x * bonus.pos.x + bonus.pos.z * bonus.pos.z;
    const maxRadiusSq = BONUS_WORLD_RADIUS * BONUS_WORLD_RADIUS;
    if (radiusSq <= maxRadiusSq) {
      continue;
    }

    const radius = Math.sqrt(radiusSq) || 1;
    const nx = bonus.pos.x / radius;
    const nz = bonus.pos.z / radius;
    const dot = bonus.drift.x * nx + bonus.drift.z * nz;
    if (dot > 0) {
      bonus.drift.x -= 2 * dot * nx;
      bonus.drift.z -= 2 * dot * nz;
    }

    bonus.pos.x = nx * BONUS_WORLD_RADIUS * 0.985;
    bonus.pos.z = nz * BONUS_WORLD_RADIUS * 0.985;
  }
}

function cleanupInactiveBonuses(nowMs) {
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const id = bonusIds[i];
    const bonus = bonuses[id];
    if (bonus.active && bonus.expiresAt != null && nowMs >= bonus.expiresAt) {
      delete bonuses[id];
      continue;
    }

    if (bonus.active) {
      continue;
    }

    if (bonus.pickedAt == null) {
      delete bonuses[id];
      continue;
    }

    if (nowMs - bonus.pickedAt > BONUS_INACTIVE_RETENTION_MS) {
      delete bonuses[id];
    }
  }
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

function applyBonusPickups(player, nowMs) {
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
    bonus.pickedAt = nowMs;
    player.cargo += Math.max(0, bonus.value || 0);
  }
}

function simulatePlayer(player, dt, nowMs) {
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

  applyBonusPickups(player, nowMs);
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
      active: bonus.active,
      source: bonus.source,
      hotspotId: bonus.hotspotId
    };
  }

  return snapshotBonuses;
}

function buildHotspotsSnapshot(nowMs) {
  const snapshotHotspots = {};
  const hotspotIds = Object.keys(hotspots);
  const ttlMs = Math.max(0, nextHotspotMigrationAt - nowMs);

  for (let i = 0; i < hotspotIds.length; i += 1) {
    const id = hotspotIds[i];
    const hotspot = hotspots[id];
    snapshotHotspots[id] = {
      id: hotspot.id,
      pos: hotspot.pos,
      radius: hotspot.radius,
      ttlMs
    };
  }

  return snapshotHotspots;
}

function buildCometSnapshot(nowMs) {
  return {
    active: cometState.active,
    remainingMs: cometState.active ? Math.max(0, cometState.endsAt - nowMs) : 0,
    nextAt: cometState.nextAt
  };
}

function broadcastSnapshots(serverTimeMs) {
  const snapshotPlayers = buildSnapshot();
  const snapshotBonuses = buildBonusesSnapshot();
  const snapshotHotspots = buildHotspotsSnapshot(serverTimeMs);
  const snapshotComet = buildCometSnapshot(serverTimeMs);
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
        bonuses: snapshotBonuses,
        hotspots: snapshotHotspots,
        comet: snapshotComet
      })
    );
  }
}

function tickSimulation() {
  const now = Date.now();
  const dt = Math.min((now - lastTickAt) / 1000, 0.1);
  lastTickAt = now;

  maybeMigrateHotspots(now);
  maybeSpawnBonuses(now);
  updateCometEvent(now);
  updateBonusDrift(dt);
  cleanupInactiveBonuses(now);

  const playerIds = Object.keys(players);
  for (let i = 0; i < playerIds.length; i += 1) {
    simulatePlayer(players[playerIds[i]], dt, now);
  }

  broadcastSnapshots(now);
}

resetHotspots();
seedBonuses(lastTickAt);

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
