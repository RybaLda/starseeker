const WebSocket = require("ws");

const PORT = 8081;
const TICK_RATE = 20;
const TICK_MS = 1000 / TICK_RATE;
const PARTY_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const PARTY_CODE_LENGTH = 6;
const PARTY_SPAWN_CLEARANCE = 3.4;
const PARTY_SPAWN_CLEARANCE_SQ = PARTY_SPAWN_CLEARANCE * PARTY_SPAWN_CLEARANCE;
const PARTY_SPAWN_OFFSETS = [
  { x: 4.8, y: 0.35, z: 2.8 },
  { x: -4.8, y: 0.35, z: 2.8 },
  { x: 0, y: 1.2, z: 5.2 },
  { x: 6.2, y: 0.6, z: 0.8 },
  { x: -6.2, y: 0.6, z: 0.8 }
];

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
const DEFAULT_PICKUP_RADIUS = 1.5;
const BONUS_PICKUP_RADIUS = DEFAULT_PICKUP_RADIUS;
const BONUS_PICKUP_RADIUS_SQ = BONUS_PICKUP_RADIUS * BONUS_PICKUP_RADIUS;
const MAGNET_PICKUP_RADIUS = 5.25;
const MAGNET_PICKUP_RADIUS_SQ = MAGNET_PICKUP_RADIUS * MAGNET_PICKUP_RADIUS;
const HOTSPOT_COUNT = 3;
const HOTSPOT_RADIUS = 24;
const HOTSPOT_MIN_CENTER_DISTANCE = 42;
const HOTSPOT_MAX_CENTER_DISTANCE = 180;
const HOTSPOT_MIGRATION_INTERVAL_MS = 30000;
const BONUS_WORLD_RADIUS = 260;
const BONUS_MIN_Y = -84;
const BONUS_MAX_Y = 86;
const BONUS_DRIFT_MIN_SPEED = 0.38;
const BONUS_DRIFT_MAX_SPEED = 1.24;
const BONUS_SPAWN_INTERVAL_MS = 1600;
const HOTSPOT_SPAWN_CHANCE = 0.72;
const MAX_ACTIVE_BONUSES = 64;
const BONUS_VALUE = 1;
const BONUS_INACTIVE_RETENTION_MS = 1300;
const AMBIENT_BONUS_LIFETIME_MIN_MS = 85000;
const AMBIENT_BONUS_LIFETIME_MAX_MS = 160000;
const HOTSPOT_BONUS_LIFETIME_MIN_MS = 45000;
const HOTSPOT_BONUS_LIFETIME_MAX_MS = 90000;
const BONUS_NEAR_STATION_RADIUS = 18;
const BONUS_NEAR_STATION_MIN_ACTIVE = 2;
const BONUS_APPROACH_HALF_WIDTH = 1.6;
const BONUS_APPROACH_MIN_Z = 4;
const BONUS_APPROACH_MAX_Z = 16;
const HOTSPOT_MIN_ACTIVE_BONUSES = 4;
const HOTSPOT_MIGRATION_SEED_COUNT = 2;
const HOTSPOT_STALE_BONUS_CLEANUP_MS = 12000;
const COMET_EVENT_INITIAL_DELAY_MS = 18000;
const COMET_EVENT_MIN_INTERVAL_MS = 60000;
const COMET_EVENT_MAX_INTERVAL_MS = 300000;
const COMET_EVENT_ACTIVE_MS = 8600;
const COMET_TRAIL_BONUS_COUNT = 36;
const COMET_TRAIL_POINT_INTERVAL_MS = 300;
const COMET_TRAIL_LAG_MS = 750;
const COMET_BONUS_TTL_MS = 32000;
const COMET_BONUS_VALUE = 1;
const COMET_PATH_MIN_CENTER_DISTANCE = 32;
const COMET_PATH_MAX_CENTER_DISTANCE = 118;
const COMET_PATH_MIN_HALF_LENGTH = 54;
const COMET_PATH_MAX_HALF_LENGTH = 110;
const COMET_PATH_MIN_ARC_OFFSET = 34;
const COMET_PATH_MAX_ARC_OFFSET = 96;
const COMET_CURVE_CHANCE = 0.82;
const COMET_WORLD_PADDING = 16;
const BONUS_APPROACH_MAX_HEIGHT_OFFSET = 2.8;
const EFFECT_TYPES = {
  TURBO: "turbo",
  SHIELD: "shield",
  MAGNET: "magnet",
  PING: "ping",
  JAMMER: "jammer"
};
const EFFECT_DURATION_TURBO_MS = 9000;
const EFFECT_DURATION_SHIELD_MS = 14000;
const EFFECT_DURATION_MAGNET_MS = 12000;
const EFFECT_DURATION_PING_MS = 7000;
const EFFECT_DURATION_JAMMER_MS = 9000;
const EFFECT_PICKUP_RADIUS = 1.9;
const EFFECT_PICKUP_RADIUS_SQ = EFFECT_PICKUP_RADIUS * EFFECT_PICKUP_RADIUS;
const EFFECT_PICKUP_RESPAWN_MIN_MS = 14000;
const EFFECT_PICKUP_RESPAWN_MAX_MS = 34000;
const EFFECT_PICKUP_LIFETIME_MIN_MS = 18000;
const EFFECT_PICKUP_LIFETIME_MAX_MS = 42000;
const EFFECT_PICKUP_MIN_CENTER_DISTANCE = 20;
const EFFECT_PICKUP_MAX_CENTER_DISTANCE = BONUS_WORLD_RADIUS * 0.82;
const TURBO_ACCEL_MULTIPLIER = 1.5;
const TURBO_BOOST_IMPULSE_MULTIPLIER = 1.35;
const TURBO_MAX_SPEED_MULTIPLIER = 1.25;
const MAGNET_PICKUP_RADIUS_MULTIPLIER =
  MAGNET_PICKUP_RADIUS / BONUS_PICKUP_RADIUS;
const SHIELD_CHARGES = 2;
const PING_TARGET_COUNT = 6;
const EFFECT_PICKUP_DEFS = [
  { id: "ep_turbo", type: EFFECT_TYPES.TURBO },
  { id: "ep_shield", type: EFFECT_TYPES.SHIELD },
  { id: "ep_magnet", type: EFFECT_TYPES.MAGNET },
  { id: "ep_ping", type: EFFECT_TYPES.PING },
  { id: "ep_jammer", type: EFFECT_TYPES.JAMMER }
];
const ANOMALY_EVENT_INITIAL_DELAY_MS = 20000;
const ANOMALY_EVENT_INTERVAL_MS = 95000;
const ANOMALY_LIFETIME_MS = 26000;
const ANOMALY_TRIGGER_RADIUS = 3.4;
const ANOMALY_TRIGGER_RADIUS_SQ = ANOMALY_TRIGGER_RADIUS * ANOMALY_TRIGGER_RADIUS;
const ANOMALY_EFFECT_TYPE = EFFECT_TYPES.TURBO;
const ANOMALY_EFFECT_DURATION_MS = 9000;
const ANOMALY_ACCEL_MULTIPLIER = 2.1;
const ANOMALY_BOOST_IMPULSE_MULTIPLIER = 1.7;
const ANOMALY_MAX_SPEED_MULTIPLIER = 1.5;
const PROFILE_NAME_MIN_LENGTH = 2;
const PROFILE_NAME_MAX_LENGTH = 16;
const DEFAULT_SHIP_ID = "scout";
const ALLOWED_SHIP_IDS = ["scout", "hauler", "interceptor", "prospector"];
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
  name: "",
  shipId: DEFAULT_SHIP_ID,
  profileLocked: false,
  effects: {},
  partyCode: null,
  partyLeaderId: null,
  boostCooldown: 0,
  previousShift: false
};

const wss = new WebSocket.Server({ port: PORT });
const players = {};
const parties = {};
const bonuses = {};
const hotspots = {};
const effectPickups = createInitialEffectPickups();
let bonusCounter = 0;

let playerCounter = 0;
let lastTickAt = Date.now();
let nextBonusSpawnAt = lastTickAt + BONUS_SPAWN_INTERVAL_MS;
let nextHotspotMigrationAt = lastTickAt + HOTSPOT_MIGRATION_INTERVAL_MS;
const cometState = {
  active: false,
  startedAt: 0,
  endsAt: 0,
  trailEndsAt: 0,
  nextAt: lastTickAt + COMET_EVENT_INITIAL_DELAY_MS,
  pathType: "line",
  start: { x: 0, y: 1.2, z: 0 },
  control: { x: 0, y: 1.2, z: -18 },
  end: { x: 0, y: 1.2, z: -36 },
  trailSpawnIndex: 0,
  lastTrailSpawnAt: 0
};
const anomalyState = {
  id: null,
  pos: { x: 0, y: 1.2, z: 0 },
  active: false,
  spawnedAt: 0,
  expiresAt: 0,
  effectType: ANOMALY_EFFECT_TYPE,
  effectDurationMs: ANOMALY_EFFECT_DURATION_MS,
  nextAt: lastTickAt + ANOMALY_EVENT_INITIAL_DELAY_MS
};
let anomalyCounter = 0;

console.log(`[server] WebSocket server is running on ws://localhost:${PORT}`);

function clonePlayerState() {
  return JSON.parse(JSON.stringify(INITIAL_PLAYER_STATE));
}

function createInitialEffectPickups() {
  const pickups = {};
  const nowMs = Date.now();
  for (let i = 0; i < EFFECT_PICKUP_DEFS.length; i += 1) {
    const definition = EFFECT_PICKUP_DEFS[i];
    pickups[definition.id] = {
      id: definition.id,
      type: definition.type,
      pos: randomEffectPickupPosition(),
      active: true,
      respawnAt: 0,
      expiresAt: nowMs + nextEffectPickupLifetimeMs()
    };
  }
  return pickups;
}

function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

function cloneVec3(source) {
  return {
    x: Number(source?.x) || 0,
    y: Number(source?.y) || 0,
    z: Number(source?.z) || 0
  };
}

function addVec3(a, b) {
  return {
    x: a.x + b.x,
    y: a.y + b.y,
    z: a.z + b.z
  };
}

function subtractVec3(a, b) {
  return {
    x: a.x - b.x,
    y: a.y - b.y,
    z: a.z - b.z
  };
}

function scaleVec3(vec, scalar) {
  return {
    x: vec.x * scalar,
    y: vec.y * scalar,
    z: vec.z * scalar
  };
}

function dotVec3(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function lengthVec3(vec) {
  return Math.hypot(vec.x, vec.y, vec.z);
}

function normalizeVec3(vec, fallback = { x: 0, y: 0, z: 1 }) {
  const length = lengthVec3(vec);
  if (length <= 1e-9) {
    return { x: fallback.x, y: fallback.y, z: fallback.z };
  }

  return scaleVec3(vec, 1 / length);
}

function midpointVec3(a, b) {
  return scaleVec3(addVec3(a, b), 0.5);
}

function randomUnitVector3() {
  while (true) {
    const candidate = {
      x: randomInRange(-1, 1),
      y: randomInRange(-1, 1),
      z: randomInRange(-1, 1)
    };
    const length = lengthVec3(candidate);
    if (length <= 1e-6) {
      continue;
    }

    return scaleVec3(candidate, 1 / length);
  }
}

function randomOrthogonalVector3(reference) {
  let candidate = randomUnitVector3();
  let projected = subtractVec3(
    candidate,
    scaleVec3(reference, dotVec3(candidate, reference))
  );
  if (lengthVec3(projected) <= 1e-6) {
    projected = Math.abs(reference.y) < 0.9
      ? { x: -reference.z, y: 0, z: reference.x }
      : { x: 1, y: 0, z: 0 };
  }
  return normalizeVec3(projected);
}

function clampPointToWorld(point, padding = 0) {
  const minY = BONUS_MIN_Y + padding;
  const maxY = BONUS_MAX_Y - padding;
  point.y = clamp(point.y, minY, maxY);

  const dx = point.x - DEPOSIT_POINT.x;
  const dy = point.y - DEPOSIT_POINT.y;
  const dz = point.z - DEPOSIT_POINT.z;
  const distance = Math.hypot(dx, dy, dz);
  const limit = Math.max(1, BONUS_WORLD_RADIUS - padding);
  if (distance <= limit || distance <= 1e-6) {
    return point;
  }

  const scale = limit / distance;
  point.x = DEPOSIT_POINT.x + dx * scale;
  point.y = clamp(DEPOSIT_POINT.y + dy * scale, minY, maxY);
  point.z = DEPOSIT_POINT.z + dz * scale;
  return point;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function defaultPlayerName(playerId) {
  return `Pilot ${String(playerId || "").toUpperCase()}`;
}

function sanitizePlayerName(rawName, fallbackName) {
  const normalized = String(rawName || "")
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .trim();

  let filtered = "";
  const chars = Array.from(normalized);
  for (let i = 0; i < chars.length; i += 1) {
    const char = chars[i];
    if (/[\p{L}\p{N} _-]/u.test(char)) {
      filtered += char;
    }
  }

  filtered = filtered.replace(/\s+/g, " ").trim();
  if (Array.from(filtered).length < PROFILE_NAME_MIN_LENGTH) {
    return fallbackName;
  }

  return Array.from(filtered).slice(0, PROFILE_NAME_MAX_LENGTH).join("");
}

function sanitizeShipId(rawShipId) {
  const candidate = String(rawShipId || "").trim().toLowerCase();
  if (ALLOWED_SHIP_IDS.includes(candidate)) {
    return candidate;
  }
  return DEFAULT_SHIP_ID;
}

function applyProfileUpdate(player, profile) {
  if (!player || !profile || typeof profile !== "object") {
    return;
  }

  const fallbackName = player.name || defaultPlayerName(player.id);
  player.name = sanitizePlayerName(profile.name, fallbackName);
  player.shipId = sanitizeShipId(profile.shipId || player.shipId);
}

function randomPointAroundCenter(minDistance, maxDistance) {
  return clampPointToWorld(
    addVec3(
      DEPOSIT_POINT,
      scaleVec3(randomUnitVector3(), randomInRange(minDistance, maxDistance))
    )
  );
}

function randomPointInHotspot(hotspot) {
  return clampPointToWorld(
    addVec3(
      hotspot.pos,
      scaleVec3(randomUnitVector3(), Math.cbrt(Math.random()) * hotspot.radius)
    )
  );
}

function randomDriftVector() {
  const speed = randomInRange(BONUS_DRIFT_MIN_SPEED, BONUS_DRIFT_MAX_SPEED);
  return scaleVec3(randomUnitVector3(), speed);
}

function randomAnomalyPosition() {
  return randomPointAroundCenter(22, BONUS_WORLD_RADIUS * 0.42);
}

function evaluateQuadraticBezier(start, control, end, t) {
  const u = 1 - t;
  return {
    x: u * u * start.x + 2 * u * t * control.x + t * t * end.x,
    y: u * u * start.y + 2 * u * t * control.y + t * t * end.y,
    z: u * u * start.z + 2 * u * t * control.z + t * t * end.z
  };
}

function evaluateQuadraticBezierTangent(start, control, end, t) {
  return normalizeVec3({
    x: 2 * (1 - t) * (control.x - start.x) + 2 * t * (end.x - control.x),
    y: 2 * (1 - t) * (control.y - start.y) + 2 * t * (end.y - control.y),
    z: 2 * (1 - t) * (control.z - start.z) + 2 * t * (end.z - control.z)
  });
}

function nextCometDelayMs() {
  return Math.round(
    randomInRange(COMET_EVENT_MIN_INTERVAL_MS, COMET_EVENT_MAX_INTERVAL_MS)
  );
}

function randomPointNearStationVolume() {
  return clampPointToWorld(
    {
      x: randomInRange(-8.2, 8.2),
      y: DEPOSIT_POINT.y + randomInRange(-7.2, 8.8),
      z: randomInRange(7.4, 18.8)
    },
    4
  );
}

function randomApproachBonusPoint() {
  return clampPointToWorld(
    {
      x: randomInRange(-BONUS_APPROACH_HALF_WIDTH, BONUS_APPROACH_HALF_WIDTH),
      y:
        DEPOSIT_POINT.y +
        randomInRange(
          -BONUS_APPROACH_MAX_HEIGHT_OFFSET,
          BONUS_APPROACH_MAX_HEIGHT_OFFSET
        ),
      z: randomInRange(BONUS_APPROACH_MIN_Z, BONUS_APPROACH_MAX_Z)
    },
    2
  );
}

function nextEffectPickupRespawnMs() {
  return Math.round(
    randomInRange(EFFECT_PICKUP_RESPAWN_MIN_MS, EFFECT_PICKUP_RESPAWN_MAX_MS)
  );
}

function nextEffectPickupLifetimeMs() {
  return Math.round(
    randomInRange(EFFECT_PICKUP_LIFETIME_MIN_MS, EFFECT_PICKUP_LIFETIME_MAX_MS)
  );
}

function nextAmbientBonusLifetimeMs() {
  return Math.round(
    randomInRange(AMBIENT_BONUS_LIFETIME_MIN_MS, AMBIENT_BONUS_LIFETIME_MAX_MS)
  );
}

function nextHotspotBonusLifetimeMs() {
  return Math.round(
    randomInRange(HOTSPOT_BONUS_LIFETIME_MIN_MS, HOTSPOT_BONUS_LIFETIME_MAX_MS)
  );
}

function randomEffectPickupPosition() {
  return randomPointAroundCenter(
    EFFECT_PICKUP_MIN_CENTER_DISTANCE,
    EFFECT_PICKUP_MAX_CENTER_DISTANCE
  );
}

function distanceSqToPoint(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
}

function respawnEffectPickup(pickup, nowMs) {
  pickup.pos = randomEffectPickupPosition();
  pickup.active = true;
  pickup.respawnAt = 0;
  pickup.expiresAt = nowMs + nextEffectPickupLifetimeMs();
}

function scheduleEffectPickupRespawn(pickup, nowMs) {
  pickup.active = false;
  pickup.respawnAt = nowMs + nextEffectPickupRespawnMs();
  pickup.expiresAt = 0;
}

function evaluateCometPoint(progress) {
  return clampPointToWorld(
    evaluateQuadraticBezier(
      cometState.start,
      cometState.control,
      cometState.end,
      clamp(progress, 0, 1)
    ),
    COMET_WORLD_PADDING * 0.5
  );
}

function evaluateCometDirection(progress) {
  return evaluateQuadraticBezierTangent(
    cometState.start,
    cometState.control,
    cometState.end,
    clamp(progress, 0, 1)
  );
}

function effectDurationMsForType(type) {
  switch (type) {
    case EFFECT_TYPES.TURBO:
      return EFFECT_DURATION_TURBO_MS;
    case EFFECT_TYPES.SHIELD:
      return EFFECT_DURATION_SHIELD_MS;
    case EFFECT_TYPES.MAGNET:
      return EFFECT_DURATION_MAGNET_MS;
    case EFFECT_TYPES.PING:
      return EFFECT_DURATION_PING_MS;
    case EFFECT_TYPES.JAMMER:
      return EFFECT_DURATION_JAMMER_MS;
    default:
      return 0;
  }
}

function ensureEffectStore(player) {
  if (!player.effects || typeof player.effects !== "object") {
    player.effects = {};
  }
  return player.effects;
}

function removeEffect(player, type) {
  const effects = ensureEffectStore(player);
  delete effects[type];
}

function pruneExpiredEffects(player, nowMs) {
  const effects = ensureEffectStore(player);
  const effectTypes = Object.keys(effects);
  for (let i = 0; i < effectTypes.length; i += 1) {
    const type = effectTypes[i];
    const effect = effects[type];
    if (!effect || nowMs < effect.endsAt) {
      continue;
    }
    delete effects[type];
  }
}

function getActiveEffect(player, type, nowMs) {
  pruneExpiredEffects(player, nowMs);
  const effect = ensureEffectStore(player)[type];
  if (!effect) {
    return null;
  }
  if (nowMs >= effect.endsAt) {
    removeEffect(player, type);
    return null;
  }
  return effect;
}

function hasActiveEffect(player, type, nowMs) {
  return Boolean(getActiveEffect(player, type, nowMs));
}

function addOrRefreshEffect(player, type, nowMs, source, options = {}) {
  const durationMs = Math.max(
    1,
    Number(options.durationMs) || effectDurationMsForType(type)
  );
  const effect = {
    type,
    source,
    startsAt: nowMs,
    endsAt: nowMs + durationMs,
    data: options.data || null
  };
  ensureEffectStore(player)[type] = effect;
  return effect;
}

function serializePlayerEffects(player, nowMs) {
  pruneExpiredEffects(player, nowMs);
  const effects = ensureEffectStore(player);
  const effectTypes = Object.keys(effects);
  const serialized = [];
  for (let i = 0; i < effectTypes.length; i += 1) {
    const type = effectTypes[i];
    const effect = effects[type];
    if (!effect) {
      continue;
    }
    serialized.push({
      type: effect.type,
      source: effect.source,
      remainingMs: Math.max(0, effect.endsAt - nowMs),
      data: effect.data || null
    });
  }
  return serialized;
}

function getTurboEffectData(effect) {
  return {
    accelMultiplier: Number(effect?.data?.accelMultiplier) || TURBO_ACCEL_MULTIPLIER,
    boostImpulseMultiplier:
      Number(effect?.data?.boostImpulseMultiplier) || TURBO_BOOST_IMPULSE_MULTIPLIER,
    maxSpeedMultiplier:
      Number(effect?.data?.maxSpeedMultiplier) || TURBO_MAX_SPEED_MULTIPLIER
  };
}

function sendJson(socket, payload) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    return;
  }
  socket.send(JSON.stringify(payload));
}

function normalizePartyCode(rawCode) {
  return String(rawCode || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, PARTY_CODE_LENGTH);
}

function getPartyRole(player) {
  if (!player.partyCode || !player.partyLeaderId) {
    return "solo";
  }
  return player.partyLeaderId === player.id ? "leader" : "member";
}

function sendPartyState(player, message) {
  sendJson(player.socket, {
    type: "party_state",
    role: getPartyRole(player),
    code: player.partyCode || null,
    leaderId: player.partyLeaderId || null,
    message: typeof message === "string" && message.length > 0 ? message : null
  });
}

function sendPartyError(player, message) {
  sendJson(player.socket, {
    type: "party_error",
    message
  });
}

function clearPlayerPartyState(player) {
  player.partyCode = null;
  player.partyLeaderId = null;
}

function generatePartyCode() {
  for (let attempt = 0; attempt < 128; attempt += 1) {
    let code = "";
    for (let i = 0; i < PARTY_CODE_LENGTH; i += 1) {
      const index = Math.floor(Math.random() * PARTY_CODE_ALPHABET.length);
      code += PARTY_CODE_ALPHABET[index];
    }
    if (!parties[code]) {
      return code;
    }
  }
  return null;
}

function getPartyLeaderByCode(code) {
  const party = parties[code];
  if (!party) {
    return null;
  }

  const leader = players[party.leaderId];
  if (
    !leader ||
    leader.partyCode !== code ||
    leader.partyLeaderId !== leader.id
  ) {
    delete parties[code];
    return null;
  }

  return leader;
}

function detachFromJoinedParty(player) {
  if (!player.partyCode || player.partyLeaderId === player.id) {
    return;
  }
  clearPlayerPartyState(player);
}

function disbandPartyForLeader(leader, reason) {
  if (!leader.partyCode || leader.partyLeaderId !== leader.id) {
    clearPlayerPartyState(leader);
    return;
  }

  const code = leader.partyCode;
  delete parties[code];
  clearPlayerPartyState(leader);

  const playerIds = Object.keys(players);
  for (let i = 0; i < playerIds.length; i += 1) {
    const player = players[playerIds[i]];
    if (!player || player.id === leader.id) {
      continue;
    }
    if (player.partyCode !== code || player.partyLeaderId !== leader.id) {
      continue;
    }
    clearPlayerPartyState(player);
    sendPartyState(player, reason);
  }
}

function getPartySpawnTransform(leader, joiningPlayerId) {
  let bestTransform = null;
  let bestDistanceSq = -1;

  for (let i = 0; i < PARTY_SPAWN_OFFSETS.length; i += 1) {
    const localOffset = PARTY_SPAWN_OFFSETS[i];
    const worldOffset = rotateVectorByQuaternion(localOffset, leader.quat);
    const candidatePos = {
      x: leader.pos.x + worldOffset.x,
      y: leader.pos.y + worldOffset.y,
      z: leader.pos.z + worldOffset.z
    };

    let nearestDistanceSq = Number.POSITIVE_INFINITY;
    const playerIds = Object.keys(players);
    for (let j = 0; j < playerIds.length; j += 1) {
      const otherId = playerIds[j];
      if (otherId === joiningPlayerId) {
        continue;
      }
      const other = players[otherId];
      const dx = candidatePos.x - other.pos.x;
      const dy = candidatePos.y - other.pos.y;
      const dz = candidatePos.z - other.pos.z;
      const distanceSq = dx * dx + dy * dy + dz * dz;
      nearestDistanceSq = Math.min(nearestDistanceSq, distanceSq);
    }

    const transform = {
      pos: candidatePos,
      vel: cloneVec3(leader.vel),
      quat: {
        x: Number(leader.quat.x) || 0,
        y: Number(leader.quat.y) || 0,
        z: Number(leader.quat.z) || 0,
        w: Number(leader.quat.w) || 1
      }
    };

    if (nearestDistanceSq >= PARTY_SPAWN_CLEARANCE_SQ) {
      return transform;
    }

    if (nearestDistanceSq > bestDistanceSq) {
      bestDistanceSq = nearestDistanceSq;
      bestTransform = transform;
    }
  }

  return (
    bestTransform || {
      pos: {
        x: leader.pos.x,
        y: leader.pos.y + 1,
        z: leader.pos.z + PARTY_SPAWN_CLEARANCE
      },
      vel: cloneVec3(leader.vel),
      quat: {
        x: Number(leader.quat.x) || 0,
        y: Number(leader.quat.y) || 0,
        z: Number(leader.quat.z) || 0,
        w: Number(leader.quat.w) || 1
      }
    }
  );
}

function applySpawnTransform(player, transform) {
  player.pos = cloneVec3(transform.pos);
  player.vel = cloneVec3(transform.vel);
  player.quat = {
    x: Number(transform.quat?.x) || 0,
    y: Number(transform.quat?.y) || 0,
    z: Number(transform.quat?.z) || 0,
    w: Number(transform.quat?.w) || 1
  };
  player.boostCooldown = 0;
  player.previousShift = false;
}

function createPartyForPlayer(player) {
  if (
    player.partyCode &&
    player.partyLeaderId === player.id &&
    parties[player.partyCode]?.leaderId === player.id
  ) {
    sendPartyState(player, `Party code ready: ${player.partyCode}`);
    return;
  }

  if (player.partyLeaderId === player.id) {
    disbandPartyForLeader(player, "Party closed.");
  } else {
    detachFromJoinedParty(player);
  }

  const code = generatePartyCode();
  if (!code) {
    sendPartyError(player, "Could not allocate a party code. Try again.");
    return;
  }

  player.partyCode = code;
  player.partyLeaderId = player.id;
  parties[code] = {
    leaderId: player.id,
    createdAt: Date.now()
  };
  sendPartyState(player, `Party code ready: ${code}`);
}

function joinPartyForPlayer(player, rawCode) {
  const code = normalizePartyCode(rawCode);
  if (code.length !== PARTY_CODE_LENGTH) {
    sendPartyError(
      player,
      `Party code must be ${PARTY_CODE_LENGTH} characters.`
    );
    return;
  }

  const leader = getPartyLeaderByCode(code);
  if (!leader) {
    sendPartyError(player, `Party code ${code} is invalid.`);
    return;
  }

  if (leader.id === player.id) {
    player.partyCode = code;
    player.partyLeaderId = player.id;
    sendPartyState(player, `You are already the leader of ${code}.`);
    return;
  }

  if (player.partyLeaderId === player.id) {
    disbandPartyForLeader(player, "Party closed.");
  } else {
    detachFromJoinedParty(player);
  }

  player.partyCode = code;
  player.partyLeaderId = leader.id;
  applySpawnTransform(player, getPartySpawnTransform(leader, player.id));
  sendPartyState(player, `Joined ${code}. Spawned near ${leader.id}.`);
}

function createHotspot(id) {
  const center = randomPointAroundCenter(
    HOTSPOT_MIN_CENTER_DISTANCE,
    HOTSPOT_MAX_CENTER_DISTANCE
  );
  return {
    id,
    pos: center,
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

function getActiveBonusCountInHotspot(hotspot) {
  if (!hotspot) {
    return 0;
  }

  const hotspotRadiusSq = hotspot.radius * hotspot.radius;
  const bonusIds = Object.keys(bonuses);
  let activeCount = 0;
  for (let i = 0; i < bonusIds.length; i += 1) {
    const bonus = bonuses[bonusIds[i]];
    if (!bonus.active || bonus.source !== "hotspot") {
      continue;
    }

    if (distanceSqToPoint(bonus.pos, hotspot.pos) > hotspotRadiusSq) {
      continue;
    }

    activeCount += 1;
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
    const dy = bonus.pos.y - DEPOSIT_POINT.y;
    const dz = bonus.pos.z - DEPOSIT_POINT.z;
    const distanceSq = dx * dx + dy * dy + dz * dz;
    if (distanceSq <= radiusSq) {
      activeNearStation += 1;
    }
  }

  return activeNearStation;
}

function spawnAmbientBonus(nowMs) {
  const point = randomPointAroundCenter(8, BONUS_WORLD_RADIUS * 0.88);
  createBonusRecord(point, "ambient", null, nowMs, {
    expiresAt: nowMs + nextAmbientBonusLifetimeMs()
  });
}

function spawnNearStationBonus(nowMs) {
  createBonusRecord(randomPointNearStationVolume(), "ambient", null, nowMs, {
    expiresAt: nowMs + nextAmbientBonusLifetimeMs()
  });
}

function spawnApproachBonus(nowMs) {
  createBonusRecord(randomApproachBonusPoint(), "ambient", null, nowMs, {
    expiresAt: nowMs + nextAmbientBonusLifetimeMs()
  });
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

    if (
      Math.abs(bonus.pos.y - DEPOSIT_POINT.y) > BONUS_APPROACH_MAX_HEIGHT_OFFSET
    ) {
      continue;
    }

    return true;
  }

  return false;
}

function spawnHotspotBonus(hotspot, nowMs) {
  const point = randomPointInHotspot(hotspot);
  createBonusRecord(point, "hotspot", hotspot.id, nowMs, {
    expiresAt: nowMs + nextHotspotBonusLifetimeMs()
  });
}

function ensureHotspotBonusFloor(nowMs) {
  const hotspotIds = Object.keys(hotspots);
  for (let i = 0; i < hotspotIds.length; i += 1) {
    if (getActiveBonusCount() >= MAX_ACTIVE_BONUSES) {
      return;
    }

    const hotspot = hotspots[hotspotIds[i]];
    let hotspotActive = getActiveBonusCountInHotspot(hotspot);
    while (
      getActiveBonusCount() < MAX_ACTIVE_BONUSES &&
      hotspotActive < HOTSPOT_MIN_ACTIVE_BONUSES
    ) {
      spawnHotspotBonus(hotspot, nowMs);
      hotspotActive += 1;
    }
  }
}

function expireStaleHotspotBonuses(nowMs) {
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const bonus = bonuses[bonusIds[i]];
    if (!bonus.active || bonus.source !== "hotspot") {
      continue;
    }

    const hotspot = hotspots[bonus.hotspotId];
    if (!hotspot) {
      bonus.expiresAt =
        bonus.expiresAt == null
          ? nowMs + HOTSPOT_STALE_BONUS_CLEANUP_MS
          : Math.min(bonus.expiresAt, nowMs + HOTSPOT_STALE_BONUS_CLEANUP_MS);
      continue;
    }

    if (distanceSqToPoint(bonus.pos, hotspot.pos) <= hotspot.radius * hotspot.radius) {
      continue;
    }

    bonus.expiresAt =
      bonus.expiresAt == null
        ? nowMs + HOTSPOT_STALE_BONUS_CLEANUP_MS
        : Math.min(bonus.expiresAt, nowMs + HOTSPOT_STALE_BONUS_CLEANUP_MS);
  }
}

function createCometTrajectory() {
  const pathType = Math.random() < COMET_CURVE_CHANCE ? "arc" : "line";
  const center = randomPointAroundCenter(
    COMET_PATH_MIN_CENTER_DISTANCE,
    COMET_PATH_MAX_CENTER_DISTANCE
  );
  const chordDirection = randomUnitVector3();
  const halfLength = randomInRange(
    COMET_PATH_MIN_HALF_LENGTH,
    COMET_PATH_MAX_HALF_LENGTH
  );
  const start = clampPointToWorld(
    addVec3(center, scaleVec3(chordDirection, -halfLength)),
    COMET_WORLD_PADDING
  );
  const end = clampPointToWorld(
    addVec3(center, scaleVec3(chordDirection, halfLength)),
    COMET_WORLD_PADDING
  );
  const midpoint = midpointVec3(start, end);
  const arcDirection = randomOrthogonalVector3(chordDirection);
  const arcBaseOffset =
    halfLength * randomInRange(0.55, 1.05);
  const arcOffset =
    pathType === "arc"
      ? clamp(
          arcBaseOffset,
          COMET_PATH_MIN_ARC_OFFSET,
          COMET_PATH_MAX_ARC_OFFSET
        )
      : 0;
  return {
    pathType,
    start,
    control: clampPointToWorld(
      addVec3(midpoint, scaleVec3(arcDirection, arcOffset)),
      COMET_WORLD_PADDING
    ),
    end
  };
}

function startCometEvent(nowMs) {
  const trajectory = createCometTrajectory();
  cometState.active = true;
  cometState.startedAt = nowMs;
  cometState.endsAt = nowMs + COMET_EVENT_ACTIVE_MS;
  cometState.trailEndsAt = cometState.endsAt + COMET_TRAIL_LAG_MS;
  cometState.nextAt = cometState.trailEndsAt + nextCometDelayMs();
  cometState.pathType = trajectory.pathType;
  cometState.start = trajectory.start;
  cometState.control = trajectory.control;
  cometState.end = trajectory.end;
  cometState.trailSpawnIndex = 0;
  cometState.lastTrailSpawnAt =
    nowMs + COMET_TRAIL_LAG_MS - COMET_TRAIL_POINT_INTERVAL_MS;
  console.log(`[server] comet event started (${cometState.pathType})`);
}

function spawnCometTrailBonus(nowMs) {
  const progress = clamp(
    (nowMs - cometState.startedAt - COMET_TRAIL_LAG_MS) / COMET_EVENT_ACTIVE_MS,
    0,
    1
  );
  const position = evaluateCometPoint(progress);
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

  if (!cometState.active && cometState.trailSpawnIndex >= COMET_TRAIL_BONUS_COUNT) {
    return;
  }

  while (
    cometState.trailSpawnIndex < COMET_TRAIL_BONUS_COUNT &&
    nowMs >= cometState.lastTrailSpawnAt + COMET_TRAIL_POINT_INTERVAL_MS &&
    cometState.lastTrailSpawnAt + COMET_TRAIL_POINT_INTERVAL_MS <=
      cometState.trailEndsAt
  ) {
    cometState.lastTrailSpawnAt += COMET_TRAIL_POINT_INTERVAL_MS;
    spawnCometTrailBonus(cometState.lastTrailSpawnAt);
    cometState.trailSpawnIndex += 1;
  }

  if (cometState.active && nowMs >= cometState.endsAt) {
    cometState.active = false;
  }
}

function spawnAnomaly(nowMs) {
  anomalyCounter += 1;
  anomalyState.id = `a${anomalyCounter}`;
  anomalyState.pos = randomAnomalyPosition();
  anomalyState.active = true;
  anomalyState.spawnedAt = nowMs;
  anomalyState.expiresAt = nowMs + ANOMALY_LIFETIME_MS;
  anomalyState.nextAt = nowMs + ANOMALY_EVENT_INTERVAL_MS;
  console.log("[server] anomaly spawned");
}

function updateAnomalyEvent(nowMs) {
  if (!anomalyState.active && nowMs >= anomalyState.nextAt) {
    spawnAnomaly(nowMs);
  }

  if (!anomalyState.active) {
    return;
  }

  if (nowMs >= anomalyState.expiresAt) {
    anomalyState.active = false;
  }
}

function updateEffectPickups(nowMs) {
  const pickupIds = Object.keys(effectPickups);
  for (let i = 0; i < pickupIds.length; i += 1) {
    const id = pickupIds[i];
    const pickup = effectPickups[id];
    if (pickup.active && pickup.expiresAt > 0 && nowMs >= pickup.expiresAt) {
      scheduleEffectPickupRespawn(pickup, nowMs);
      continue;
    }

    if (pickup.active || nowMs < pickup.respawnAt) {
      continue;
    }
    respawnEffectPickup(pickup, nowMs);
  }
}

function getNearestActiveBonusIds(player, limit) {
  const nearest = [];
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const id = bonusIds[i];
    const bonus = bonuses[id];
    if (!bonus.active) {
      continue;
    }
    const dx = bonus.pos.x - player.pos.x;
    const dy = bonus.pos.y - player.pos.y;
    const dz = bonus.pos.z - player.pos.z;
    nearest.push({ id, distanceSq: dx * dx + dy * dy + dz * dz });
  }

  nearest.sort((left, right) => left.distanceSq - right.distanceSq);
  const result = [];
  const maxCount = Math.max(0, Math.floor(limit));
  for (let i = 0; i < nearest.length && i < maxCount; i += 1) {
    result.push(nearest[i].id);
  }
  return result;
}

function updateEffectDerivedData(player, nowMs) {
  const pingEffect = getActiveEffect(player, EFFECT_TYPES.PING, nowMs);
  if (pingEffect) {
    pingEffect.data = {
      targetBonusIds: getNearestActiveBonusIds(player, PING_TARGET_COUNT)
    };
  }
}

function consumeEffectPickup(player, pickup, nowMs) {
  if (!pickup.active) {
    return;
  }

  const dx = player.pos.x - pickup.pos.x;
  const dy = player.pos.y - pickup.pos.y;
  const dz = player.pos.z - pickup.pos.z;
  const distanceSq = dx * dx + dy * dy + dz * dz;
  if (distanceSq > EFFECT_PICKUP_RADIUS_SQ) {
    return;
  }

  scheduleEffectPickupRespawn(pickup, nowMs);

  if (pickup.type === EFFECT_TYPES.TURBO) {
    addOrRefreshEffect(player, EFFECT_TYPES.TURBO, nowMs, "pickup", {
      data: {
        accelMultiplier: TURBO_ACCEL_MULTIPLIER,
        boostImpulseMultiplier: TURBO_BOOST_IMPULSE_MULTIPLIER,
        maxSpeedMultiplier: TURBO_MAX_SPEED_MULTIPLIER
      }
    });
    return;
  }

  if (pickup.type === EFFECT_TYPES.SHIELD) {
    addOrRefreshEffect(player, EFFECT_TYPES.SHIELD, nowMs, "pickup", {
      data: { charges: SHIELD_CHARGES }
    });
    return;
  }

  if (pickup.type === EFFECT_TYPES.MAGNET) {
    addOrRefreshEffect(player, EFFECT_TYPES.MAGNET, nowMs, "pickup", {
      data: {
        pickupRadius: MAGNET_PICKUP_RADIUS,
        pickupRadiusMultiplier: MAGNET_PICKUP_RADIUS_MULTIPLIER
      }
    });
    return;
  }

  addOrRefreshEffect(player, pickup.type, nowMs, "pickup");
}

function applyEffectPickups(player, nowMs) {
  const pickupIds = Object.keys(effectPickups);
  for (let i = 0; i < pickupIds.length; i += 1) {
    consumeEffectPickup(player, effectPickups[pickupIds[i]], nowMs);
  }
}

function seedBonuses(nowMs) {
  for (let i = 0; i < BONUS_SEED_NEAR_STATION.length; i += 1) {
    const seed = BONUS_SEED_NEAR_STATION[i];
    createBonusRecord(seed, "ambient", null, nowMs, {
      expiresAt: nowMs + nextAmbientBonusLifetimeMs()
    });
  }

  const hotspotIds = Object.keys(hotspots);
  for (let i = 0; i < hotspotIds.length; i += 1) {
    const hotspot = hotspots[hotspotIds[i]];
    spawnHotspotBonus(hotspot, nowMs);
  }
}

function migrateHotspots(nowMs) {
  resetHotspots();
  expireStaleHotspotBonuses(nowMs);
  for (let i = 0; i < HOTSPOT_MIGRATION_SEED_COUNT; i += 1) {
    ensureHotspotBonusFloor(nowMs);
  }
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
      spawnApproachBonus(nextBonusSpawnAt);
    }

    ensureHotspotBonusFloor(nextBonusSpawnAt);

    const hotspotIds = Object.keys(hotspots);
    for (let i = 0; i < hotspotIds.length; i += 1) {
      if (getActiveBonusCount() >= MAX_ACTIVE_BONUSES) {
        break;
      }

      const hotspot = hotspots[hotspotIds[i]];
      const hotspotActive = getActiveBonusCountInHotspot(hotspot);
      if (hotspotActive < HOTSPOT_MIN_ACTIVE_BONUSES) {
        spawnHotspotBonus(hotspot, nextBonusSpawnAt);
        continue;
      }

      if (Math.random() > HOTSPOT_SPAWN_CHANCE) {
        continue;
      }

      spawnHotspotBonus(hotspot, nextBonusSpawnAt);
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

    const dx = bonus.pos.x - DEPOSIT_POINT.x;
    const dy = bonus.pos.y - DEPOSIT_POINT.y;
    const dz = bonus.pos.z - DEPOSIT_POINT.z;
    const radiusSq = dx * dx + dy * dy + dz * dz;
    const maxRadiusSq = BONUS_WORLD_RADIUS * BONUS_WORLD_RADIUS;
    if (radiusSq <= maxRadiusSq) {
      continue;
    }

    const radius = Math.sqrt(radiusSq) || 1;
    const nx = dx / radius;
    const ny = dy / radius;
    const nz = dz / radius;
    const dot = bonus.drift.x * nx + bonus.drift.y * ny + bonus.drift.z * nz;
    if (dot > 0) {
      bonus.drift.x -= 2 * dot * nx;
      bonus.drift.y -= 2 * dot * ny;
      bonus.drift.z -= 2 * dot * nz;
    }

    bonus.pos.x = DEPOSIT_POINT.x + nx * BONUS_WORLD_RADIUS * 0.985;
    bonus.pos.y = clamp(
      DEPOSIT_POINT.y + ny * BONUS_WORLD_RADIUS * 0.985,
      BONUS_MIN_Y,
      BONUS_MAX_Y
    );
    bonus.pos.z = DEPOSIT_POINT.z + nz * BONUS_WORLD_RADIUS * 0.985;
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

function applyBonusPickups(player, nowMs, pickupRadiusSq) {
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
    if (distanceSq > pickupRadiusSq) {
      continue;
    }

    bonus.active = false;
    bonus.pickedAt = nowMs;
    player.cargo += Math.max(0, bonus.value || 0);
  }
}

function applyAnomalyPickup(player, nowMs) {
  if (!anomalyState.active) {
    return;
  }

  const dx = player.pos.x - anomalyState.pos.x;
  const dy = player.pos.y - anomalyState.pos.y;
  const dz = player.pos.z - anomalyState.pos.z;
  const distanceSq = dx * dx + dy * dy + dz * dz;
  if (distanceSq > ANOMALY_TRIGGER_RADIUS_SQ) {
    return;
  }

  anomalyState.active = false;
  addOrRefreshEffect(player, ANOMALY_EFFECT_TYPE, nowMs, "anomaly", {
    durationMs: ANOMALY_EFFECT_DURATION_MS,
    data: {
      accelMultiplier: ANOMALY_ACCEL_MULTIPLIER,
      boostImpulseMultiplier: ANOMALY_BOOST_IMPULSE_MULTIPLIER,
      maxSpeedMultiplier: ANOMALY_MAX_SPEED_MULTIPLIER
    }
  });
}

function simulatePlayer(player, dt, nowMs) {
  const { keys, quat, vel, pos } = player;
  pruneExpiredEffects(player, nowMs);
  const turboEffect = getActiveEffect(player, EFFECT_TYPES.TURBO, nowMs);
  const turboData = turboEffect ? getTurboEffectData(turboEffect) : null;
  const accelerationMultiplier = turboData ? turboData.accelMultiplier : 1;
  const boostImpulseMultiplier = turboData
    ? turboData.boostImpulseMultiplier
    : 1;
  const speedCapMultiplier = turboData ? turboData.maxSpeedMultiplier : 1;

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
    vel.x += forward.x * ACCELERATION * accelerationMultiplier * dt;
    vel.y += forward.y * ACCELERATION * accelerationMultiplier * dt;
    vel.z += forward.z * ACCELERATION * accelerationMultiplier * dt;
  }
  if (keys.s) {
    vel.x -= forward.x * REVERSE_ACCELERATION * accelerationMultiplier * dt;
    vel.y -= forward.y * REVERSE_ACCELERATION * accelerationMultiplier * dt;
    vel.z -= forward.z * REVERSE_ACCELERATION * accelerationMultiplier * dt;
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
    vel.x += forward.x * BOOST_IMPULSE * boostImpulseMultiplier;
    vel.y += forward.y * BOOST_IMPULSE * boostImpulseMultiplier;
    vel.z += forward.z * BOOST_IMPULSE * boostImpulseMultiplier;
    player.boostCooldown = BOOST_COOLDOWN;
  }
  player.previousShift = keys.shift;

  vel.x = exponentialDamping(vel.x, DRAG_DAMP, dt);
  vel.y = exponentialDamping(vel.y, DRAG_DAMP, dt);
  vel.z = exponentialDamping(vel.z, DRAG_DAMP, dt);
  clampSpeed(vel, MAX_SPEED * speedCapMultiplier);

  pos.x += vel.x * dt;
  pos.y += vel.y * dt;
  pos.z += vel.z * dt;

  applyAnomalyPickup(player, nowMs);
  applyEffectPickups(player, nowMs);
  const magnetEffect = getActiveEffect(player, EFFECT_TYPES.MAGNET, nowMs);
  const magnetPickupRadius = Number(magnetEffect?.data?.pickupRadius) || 0;
  const pickupRadiusSq = magnetEffect
    ? magnetPickupRadius > BONUS_PICKUP_RADIUS
      ? magnetPickupRadius * magnetPickupRadius
      : MAGNET_PICKUP_RADIUS_SQ
    : BONUS_PICKUP_RADIUS_SQ;
  applyBonusPickups(player, nowMs, pickupRadiusSq);
  updateEffectDerivedData(player, nowMs);
  applyDeposit(player);
}

function buildSnapshot(nowMs) {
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
      score: player.score,
      name: player.name || defaultPlayerName(player.id),
      shipId: sanitizeShipId(player.shipId),
      partyLeaderId: player.partyLeaderId || null,
      effects: serializePlayerEffects(player, nowMs)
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

function buildEffectPickupsSnapshot(nowMs) {
  const snapshotEffectPickups = {};
  const pickupIds = Object.keys(effectPickups);
  for (let i = 0; i < pickupIds.length; i += 1) {
    const id = pickupIds[i];
    const pickup = effectPickups[id];
    snapshotEffectPickups[id] = {
      id: pickup.id,
      type: pickup.type,
      pos: pickup.pos,
      active: pickup.active,
      respawnMs: pickup.active ? 0 : Math.max(0, pickup.respawnAt - nowMs),
      ttlMs: pickup.active ? Math.max(0, pickup.expiresAt - nowMs) : 0
    };
  }

  return snapshotEffectPickups;
}

function buildCometSnapshot(nowMs) {
  const progress = cometState.active
    ? clamp((nowMs - cometState.startedAt) / COMET_EVENT_ACTIVE_MS, 0, 1)
    : 0;
  const headPos = cometState.active ? evaluateCometPoint(progress) : null;
  const dir = cometState.active ? evaluateCometDirection(progress) : null;
  return {
    active: cometState.active,
    remainingMs: cometState.active ? Math.max(0, cometState.endsAt - nowMs) : 0,
    nextAt: cometState.nextAt,
    pathType: cometState.pathType,
    headPos,
    dir
  };
}

function buildAnomalySnapshot(nowMs) {
  return {
    id: anomalyState.id,
    pos: anomalyState.pos,
    active: anomalyState.active,
    ttlMs: anomalyState.active ? Math.max(0, anomalyState.expiresAt - nowMs) : 0,
    effectType: anomalyState.effectType,
    effectDurationMs: anomalyState.effectDurationMs,
    nextAt: anomalyState.nextAt
  };
}

function broadcastSnapshots(serverTimeMs) {
  const snapshotPlayers = buildSnapshot(serverTimeMs);
  const snapshotBonuses = buildBonusesSnapshot();
  const snapshotHotspots = buildHotspotsSnapshot(serverTimeMs);
  const snapshotEffectPickups = buildEffectPickupsSnapshot(serverTimeMs);
  const snapshotComet = buildCometSnapshot(serverTimeMs);
  const snapshotAnomaly = buildAnomalySnapshot(serverTimeMs);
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
        effectPickups: snapshotEffectPickups,
        comet: snapshotComet,
        anomaly: snapshotAnomaly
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
  updateAnomalyEvent(now);
  updateEffectPickups(now);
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
  player.name = defaultPlayerName(playerId);
  player.shipId = DEFAULT_SHIP_ID;
  players[playerId] = player;

  console.log(`[server] client ${playerId} connected from ${clientAddress}`);

  socket.send(
    JSON.stringify({
      type: "welcome",
      playerId,
      profile: {
        name: player.name,
        shipId: player.shipId
      }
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
      return;
    }

    if (message.type === "set_profile") {
      if (!players[playerId].profileLocked) {
        applyProfileUpdate(players[playerId], message.profile);
        players[playerId].profileLocked = true;
      }
      return;
    }

    if (message.type === "party_create") {
      createPartyForPlayer(players[playerId]);
      return;
    }

    if (message.type === "party_join") {
      joinPartyForPlayer(players[playerId], message.code);
    }
  });

  socket.on("close", () => {
    const currentPlayer = players[playerId];
    if (!currentPlayer) {
      return;
    }
    if (currentPlayer.partyLeaderId === currentPlayer.id) {
      disbandPartyForLeader(
        currentPlayer,
        "Party leader disconnected. Back to solo."
      );
    } else {
      detachFromJoinedParty(currentPlayer);
    }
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
