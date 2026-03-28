const fs = require("fs");
const http = require("http");
const path = require("path");
const crypto = require("crypto");
const WebSocket = require("ws");

const PORT = Number(process.env.PORT) || 8081;
const TICK_RATE = 20;
const TICK_MS = 1000 / TICK_RATE;
const PROFILE_STORE_FLUSH_INTERVAL_MS = 1500;
const PARTY_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const PARTY_CODE_LENGTH = 6;
const PARTY_SPAWN_CLEARANCE = 3.4;
const PARTY_SPAWN_CLEARANCE_SQ = PARTY_SPAWN_CLEARANCE * PARTY_SPAWN_CLEARANCE;
const PUBLIC_ROOM_ID = "public";
const ROOM_ID_PREFIX = "sector-";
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
const MOUSE_LOOK_YAW_RATE_MULTIPLIER = 2.35;
const MOUSE_LOOK_PITCH_RATE_MULTIPLIER = 2.05;
const ANGULAR_RESPONSE = 10.5;
const ANGULAR_DAMPING = 8.4;
const ACCELERATION = 16;
const REVERSE_ACCELERATION = 10;
const BRAKE_DAMP = 7.2;
const DRAG_DAMP = 0.95;
const BOOST_ACCELERATION = 16.5;
const BOOST_MAX_SPEED_MULTIPLIER = 1.32;
const MAX_SPEED = 38;
const MAX_HULL = 100;
const SHIP_COLLISION_RADIUS = 1.45;
const SHIP_COLLISION_RADIUS_SQ = SHIP_COLLISION_RADIUS * SHIP_COLLISION_RADIUS;
const SHIP_COLLISION_COOLDOWN_MS = 700;
const SHIP_COLLISION_MIN_RELATIVE_SPEED = 8;
const SHIP_COLLISION_DAMAGE_SCALE = 2.2;
const STATION_COLLISION_RADIUS = 1.8;
const STATION_COLLISION_RADIUS_SQ = STATION_COLLISION_RADIUS * STATION_COLLISION_RADIUS;
const STATION_COLLISION_MIN_SPEED = 10;
const STATION_COLLISION_DAMAGE_SCALE = 1.35;
const RESPAWN_INVULNERABILITY_MS = 2200;
const DEPOSIT_POINT = { x: 0, y: 1.2, z: 0 };
const STARTER_BASE_ID = "solara";
const PROFILE_STORE_DIR = path.join(__dirname, "..", "data");
const PROFILE_STORE_PATH = path.join(PROFILE_STORE_DIR, "profiles.json");
const ACCOUNT_STORE_PATH = path.join(PROFILE_STORE_DIR, "accounts.json");
const CLIENT_DIST_DIR = path.join(__dirname, "..", "..", "client", "dist");
const PROFILE_ID_MIN_LENGTH = 12;
const PROFILE_ID_MAX_LENGTH = 64;
const ACCOUNT_ID_MIN_LENGTH = 8;
const ACCOUNT_ID_MAX_LENGTH = 64;
const ACCOUNT_USERNAME_MIN_LENGTH = 3;
const ACCOUNT_USERNAME_MAX_LENGTH = 24;
const PASSWORD_MIN_LENGTH = 12;
const PASSWORD_MAX_LENGTH = 128;
const ACCOUNT_SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30;
const ACCOUNT_MAX_SESSIONS = 6;
const AUTH_ATTEMPT_INTERVAL_MS = 1200;
const PASSWORD_KEY_LENGTH = 64;
const BASE_DISCOVERY_RADIUS = 15;
const BASE_DISCOVERY_RADIUS_SQ = BASE_DISCOVERY_RADIUS * BASE_DISCOVERY_RADIUS;
const BASE_DOCK_RADIUS = 6.5;
const BASE_DOCK_RADIUS_SQ = BASE_DOCK_RADIUS * BASE_DOCK_RADIUS;
const BASE_SAFE_RADIUS = 8.2;
const BASE_SAFE_RADIUS_SQ = BASE_SAFE_RADIUS * BASE_SAFE_RADIUS;
const DEPOSIT_RADIUS = 4.2;
const DEPOSIT_RADIUS_SQ = DEPOSIT_RADIUS * DEPOSIT_RADIUS;
const DEFAULT_PICKUP_RADIUS = 1.5;
const BONUS_PICKUP_RADIUS = DEFAULT_PICKUP_RADIUS;
const BONUS_PICKUP_RADIUS_SQ = BONUS_PICKUP_RADIUS * BONUS_PICKUP_RADIUS;
const MAGNET_PICKUP_RADIUS = 5.25;
const MAGNET_PICKUP_RADIUS_SQ = MAGNET_PICKUP_RADIUS * MAGNET_PICKUP_RADIUS;
const HOTSPOT_MIN_COUNT = 2;
const HOTSPOT_MAX_COUNT = 5;
const HOTSPOT_RADIUS = 96;
const HOTSPOT_MIN_CENTER_DISTANCE = 260;
const HOTSPOT_MAX_CENTER_DISTANCE = 2160;
const HOTSPOT_CLUSTER_MIN_SEPARATION = 520;
const HOTSPOT_TARGET_ROLL_MIN_MS = 32000;
const HOTSPOT_TARGET_ROLL_MAX_MS = 76000;
const HOTSPOT_LIFETIME_MIN_MS = 26000;
const HOTSPOT_LIFETIME_MAX_MS = 54000;
const BONUS_WORLD_RADIUS = 2400;
const BONUS_MIN_Y = -740;
const BONUS_MAX_Y = 760;
const SPACE_CELL_SIZE = 240;
const SPACE_ACTIVE_CELL_RADIUS = 2;
const SPACE_ACTIVE_RADIUS_DISTANCE = 620;
const SPACE_CELL_KEEPALIVE_MS = 180000;
const AMBIENT_BONUSES_PER_CELL_MIN = 2;
const AMBIENT_BONUSES_PER_CELL_MAX = 4;
const ASTEROIDS_PER_CELL_MIN = 0;
const ASTEROIDS_PER_CELL_MAX = 2;
const ASTEROID_HOME_SAFE_RADIUS = 420;
const ASTEROID_NEAR_BAND_RADIUS = 960;
const ASTEROID_DORMANT_DESPAWN_MS = 45000;
const BASE_ACTIVE_ASTEROIDS = 24;
const ACTIVE_ASTEROIDS_PER_EXTRA_PLAYER = 8;
const ACTIVE_ASTEROIDS_PER_ACTIVE_CELL = 0.45;
const MAX_ACTIVE_ASTEROIDS = 96;
const BASE_ACTIVE_RESOURCES = 54;
const ACTIVE_RESOURCES_PER_EXTRA_PLAYER = 10;
const ACTIVE_RESOURCES_PER_HOTSPOT = 4;
const MAX_ACTIVE_RESOURCES = 180;
const SNAPSHOT_BONUS_RADIUS = 820;
const SNAPSHOT_HOTSPOT_RADIUS = 1320;
const SNAPSHOT_EFFECT_PICKUP_RADIUS = 920;
const SNAPSHOT_PLAYER_RADIUS = 1200;
const SNAPSHOT_ASTEROID_RADIUS = 720;
const SNAPSHOT_PROJECTILE_RADIUS = 760;
const SNAPSHOT_RESOURCE_RADIUS = 860;
const SNAPSHOT_EVENT_RADIUS = 1200;
const BONUS_DRIFT_MIN_SPEED = 0.38;
const BONUS_DRIFT_MAX_SPEED = 1.24;
const BONUS_SPAWN_INTERVAL_MS = 1600;
const HOTSPOT_SPAWN_CHANCE = 0.72;
const BASE_ACTIVE_BONUSES = 168;
const ACTIVE_BONUSES_PER_EXTRA_PLAYER = 28;
const MAX_ACTIVE_BONUS_BUDGET = 480;
const BONUS_VALUE = 1;
const BONUS_INACTIVE_RETENTION_MS = 1300;
const AMBIENT_BONUS_LIFETIME_MIN_MS = 120000;
const AMBIENT_BONUS_LIFETIME_MAX_MS = 300000;
const HOTSPOT_BONUS_LIFETIME_MIN_MS = 120000;
const HOTSPOT_BONUS_LIFETIME_MAX_MS = 240000;
const BONUS_NEAR_STATION_RADIUS = 18;
const BONUS_NEAR_STATION_MIN_ACTIVE = 2;
const BONUS_APPROACH_HALF_WIDTH = 1.6;
const BONUS_APPROACH_MIN_Z = 4;
const BONUS_APPROACH_MAX_Z = 16;
const HOTSPOT_MIN_ACTIVE_BONUSES = 4;
const HOTSPOT_MIN_ACTIVE_BONUSES_MAX = 7;
const HOTSPOT_MIN_ACTIVE_RESOURCES = 2;
const HOTSPOT_MIN_ACTIVE_RESOURCES_MAX = 4;
const HOTSPOT_RESOURCE_SPAWN_CHANCE = 0.46;
const HOTSPOT_RESOURCE_VALUE_MIN = 1;
const HOTSPOT_RESOURCE_VALUE_MAX = 2;
const HOTSPOT_MIGRATION_SEED_COUNT = 2;
const HOTSPOT_STALE_BONUS_CLEANUP_MS = 12000;
const AMBIENT_HOTSPOT_CLEARANCE = 10;
const SPECIAL_EVENT_HOTSPOT_CLEARANCE = 16;
const COMET_EVENT_INITIAL_DELAY_MS = 18000;
const COMET_EVENT_MIN_INTERVAL_MS = 60000;
const COMET_EVENT_MAX_INTERVAL_MS = 300000;
const COMET_EVENT_ACTIVE_MS = 8600;
const COMET_TRAIL_BONUS_COUNT = 36;
const COMET_TRAIL_POINT_INTERVAL_MS = 300;
const COMET_TRAIL_LAG_MS = 750;
const COMET_BONUS_TTL_MIN_MS = 60000;
const COMET_BONUS_TTL_MAX_MS = 180000;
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
const ASTEROID_DRIFT_MIN_SPEED = 0.08;
const ASTEROID_DRIFT_MAX_SPEED = 0.24;
const ASTEROID_SPIN_MIN_SPEED = 0.12;
const ASTEROID_SPIN_MAX_SPEED = 0.44;
const ASTEROID_MIN_RADIUS = 3.2;
const ASTEROID_MAX_RADIUS = 8.6;
const ASTEROID_DESTROY_FX_MS = 900;
const ASTEROID_HIT_DAMAGE = 1;
const ASTEROID_BONUS_DROP_CHANCE = 0.18;
const ASTEROID_RESOURCE_DROP_MIN = 2;
const ASTEROID_RESOURCE_DROP_MAX = 5;
const RESOURCE_PICKUP_RADIUS = 1.8;
const RESOURCE_PICKUP_RADIUS_SQ = RESOURCE_PICKUP_RADIUS * RESOURCE_PICKUP_RADIUS;
const RESOURCE_ECHO_DELAY_MIN_MS = 18000;
const RESOURCE_ECHO_DELAY_MAX_MS = 48000;
const RESOURCE_ECHO_SPAWN_CHANCE = 0.45;
const FIRE_COOLDOWN_MS = 240;
const PROJECTILE_SPEED = 132;
const PROJECTILE_TTL_MS = 2200;
const PROJECTILE_RADIUS = 0.44;
const PROJECTILE_RADIUS_SQ = PROJECTILE_RADIUS * PROJECTILE_RADIUS;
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
const MAX_LEVEL = 50;
const ASTEROID_DESTROY_XP = 6;
const BASE_DEFS = [
  {
    id: STARTER_BASE_ID,
    name: "Solara Station",
    pos: { x: 0, y: 1.2, z: 0 },
    variant: "starter",
    colors: { hull: 0x2f6fd2, trim: 0x8fdcff, glow: 0x67cfff }
  },
  {
    id: "cinder-gate",
    name: "Cinder Gate",
    pos: { x: 1820, y: 228, z: 320 },
    variant: "spire",
    colors: { hull: 0xc97f4f, trim: 0xf6c18d, glow: 0xffb072 }
  },
  {
    id: "veil-orbit",
    name: "Veil Orbit",
    pos: { x: -1740, y: -184, z: 820 },
    variant: "ring",
    colors: { hull: 0x5e92da, trim: 0xb8d4ff, glow: 0xa7b8ff }
  },
  {
    id: "lumen-rest",
    name: "Lumen Rest",
    pos: { x: 420, y: 264, z: -1880 },
    variant: "triad",
    colors: { hull: 0x4aa78a, trim: 0xc8ffe8, glow: 0x8effc7 }
  }
];
const BASE_BY_ID = Object.fromEntries(BASE_DEFS.map((base) => [base.id, base]));
const BASE_CAMPAIGN_CHAIN_LABEL = "Frontier Expedition";
const BASE_CAMPAIGN_STEPS = [
  {
    id: "frontier_path_01",
    baseId: "cinder-gate",
    label: "Reach Cinder Gate",
    xpReward: 220
  },
  {
    id: "frontier_path_02",
    baseId: "veil-orbit",
    label: "Reach Veil Orbit",
    xpReward: 280
  },
  {
    id: "frontier_path_03",
    baseId: "lumen-rest",
    label: "Reach Lumen Rest",
    xpReward: 360
  }
];
const TITLE_BANDS = [
  { min: 1, max: 5, title: "Dock Cadet", badgeTier: 1 },
  { min: 6, max: 10, title: "Sector Scout", badgeTier: 2 },
  { min: 11, max: 15, title: "Void Ranger", badgeTier: 3 },
  { min: 16, max: 20, title: "Drift Hunter", badgeTier: 4 },
  { min: 21, max: 25, title: "Nebula Runner", badgeTier: 5 },
  { min: 26, max: 30, title: "Stellar Corsair", badgeTier: 6 },
  { min: 31, max: 35, title: "Orbit Marshal", badgeTier: 7 },
  { min: 36, max: 40, title: "Nova Commander", badgeTier: 8 },
  { min: 41, max: 45, title: "Eclipse Warden", badgeTier: 9 },
  { min: 46, max: 49, title: "Celestial Admiral", badgeTier: 10 },
  { min: 50, max: 50, title: "Starseeker Prime", badgeTier: 11 }
];
const MISSION_CHAINS = [
  {
    id: "salvage",
    label: "Salvage Contracts",
    missions: [
      { id: "salvage_01", label: "Collect 5 loot units", counter: "lootCollected", target: 5, xpReward: 90 },
      { id: "salvage_02", label: "Collect 12 loot units", counter: "lootCollected", target: 12, xpReward: 140 },
      { id: "salvage_03", label: "Collect 24 loot units", counter: "lootCollected", target: 24, xpReward: 220 },
      { id: "salvage_04", label: "Collect 42 loot units", counter: "lootCollected", target: 42, xpReward: 340 },
      { id: "salvage_05", label: "Collect 70 loot units", counter: "lootCollected", target: 70, xpReward: 520 }
    ]
  },
  {
    id: "delivery",
    label: "Depot Contracts",
    missions: [
      { id: "delivery_01", label: "Deposit 5 cargo", counter: "cargoDeposited", target: 5, xpReward: 100 },
      { id: "delivery_02", label: "Deposit 14 cargo", counter: "cargoDeposited", target: 14, xpReward: 165 },
      { id: "delivery_03", label: "Deposit 28 cargo", counter: "cargoDeposited", target: 28, xpReward: 250 },
      { id: "delivery_04", label: "Deposit 48 cargo", counter: "cargoDeposited", target: 48, xpReward: 390 }
    ]
  },
  {
    id: "excavation",
    label: "Excavation Contracts",
    missions: [
      { id: "excavation_01", label: "Shatter 3 asteroids", counter: "asteroidsDestroyed", target: 3, xpReward: 90 },
      { id: "excavation_02", label: "Shatter 8 asteroids", counter: "asteroidsDestroyed", target: 8, xpReward: 145 },
      { id: "excavation_03", label: "Shatter 16 asteroids", counter: "asteroidsDestroyed", target: 16, xpReward: 230 },
      { id: "excavation_04", label: "Shatter 30 asteroids", counter: "asteroidsDestroyed", target: 30, xpReward: 360 }
    ]
  },
  {
    id: "exploration",
    label: "Exploration Tasks",
    missions: [
      { id: "exploration_01", label: "Discover 1 frontier base", counter: "basesDiscovered", target: 1, xpReward: 180 },
      { id: "exploration_02", label: "Discover 2 frontier bases", counter: "basesDiscovered", target: 2, xpReward: 260 },
      { id: "exploration_03", label: "Set a new home base", counter: "homeBaseChanges", target: 1, xpReward: 220 },
      { id: "exploration_04", label: "Use a long-range teleport", counter: "teleportsUsed", target: 1, xpReward: 260 }
    ]
  }
];
const MISSION_CHAIN_BY_ID = Object.fromEntries(
  MISSION_CHAINS.map((chain) => [chain.id, chain])
);
const BONUS_SEED_NEAR_STATION = [
  { x: 0, y: 1.3, z: 9.4 },
  { x: -4.8, y: 1.5, z: 7.3 },
  { x: 4.8, y: 1.1, z: 7.3 }
];

const INITIAL_PLAYER_STATE = {
  pos: { x: 0, y: 1.2, z: 14 },
  vel: { x: 0, y: 0, z: 0 },
  angularVel: { yaw: 0, pitch: 0, roll: 0 },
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
    lookYaw: 0,
    lookPitch: 0,
    shift: false,
    space: false
  },
  cargo: 0,
  score: 0,
  hull: MAX_HULL,
  profileId: null,
  level: 1,
  title: TITLE_BANDS[0].title,
  badgeTier: TITLE_BANDS[0].badgeTier,
  homeBaseId: STARTER_BASE_ID,
  name: "",
  shipId: DEFAULT_SHIP_ID,
  profileLocked: false,
  authenticated: false,
  accountId: null,
  accountUsername: null,
  authSessionHash: null,
  nextAuthAttemptAt: 0,
  effects: {},
  partyCode: null,
  partyLeaderId: null,
  respawnUntil: 0,
  lastImpactAt: 0,
  lastImpactType: null,
  lastFireAt: 0,
  lastInputSeq: 0,
  lastInputClientTimeMs: 0
};

const STATIC_MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".ogg": "audio/ogg",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".txt": "text/plain; charset=utf-8"
};

function canServeClientBundle() {
  try {
    return fs.existsSync(path.join(CLIENT_DIST_DIR, "index.html"));
  } catch {
    return false;
  }
}

function sendTextResponse(response, statusCode, body, contentType = "text/plain; charset=utf-8") {
  response.writeHead(statusCode, { "Content-Type": contentType });
  response.end(body);
}

function resolveStaticFilePath(urlPathname) {
  const safePath = decodeURIComponent(urlPathname || "/");
  const requestedPath = safePath === "/" ? "/index.html" : safePath;
  const normalizedPath = path.normalize(requestedPath).replace(/^(\.\.[/\\])+/, "");
  const absolutePath = path.join(CLIENT_DIST_DIR, normalizedPath);
  if (!absolutePath.startsWith(CLIENT_DIST_DIR)) {
    return null;
  }
  return absolutePath;
}

function serveClientBundle(request, response) {
  const method = (request.method || "GET").toUpperCase();
  const sendBody = method !== "HEAD";

  if (!canServeClientBundle()) {
    sendTextResponse(
      response,
      503,
      "Client bundle is missing. Run `npm run build` before starting the production server."
    );
    return;
  }

  const requestUrl = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  if (requestUrl.pathname === "/health") {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end(sendBody ? "ok" : "");
    return;
  }

  let filePath = resolveStaticFilePath(requestUrl.pathname);
  if (!filePath) {
    sendTextResponse(response, 400, "Bad request");
    return;
  }

  let stat = null;
  try {
    stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
      stat = fs.statSync(filePath);
    }
  } catch {
    filePath = path.join(CLIENT_DIST_DIR, "index.html");
    try {
      stat = fs.statSync(filePath);
    } catch {
      sendTextResponse(response, 503, "Client bundle is unavailable.");
      return;
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  response.writeHead(200, {
    "Content-Type": STATIC_MIME_TYPES[ext] || "application/octet-stream",
    "Cache-Control":
      ext === ".html" ? "no-cache" : "public, max-age=31536000, immutable"
  });
  if (!sendBody) {
    response.end();
    return;
  }

  fs.createReadStream(filePath).pipe(response);
}

const httpServer = http.createServer((request, response) => {
  const method = (request.method || "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    sendTextResponse(response, 405, "Method not allowed");
    return;
  }

  const requestUrl = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  if (requestUrl.pathname === "/ws") {
    sendTextResponse(response, 426, "Use WebSocket upgrade for /ws.");
    return;
  }

  serveClientBundle(request, response);
});

const wss = new WebSocket.Server({ noServer: true });
const players = {};
const parties = {};
const rooms = {};
const roomInvites = {};
let profileStore = { version: 1, profiles: {} };
let profilesDirty = false;
let nextProfileFlushAt = 0;
let accountStore = { version: 1, accounts: {}, sessions: {} };
let accountsDirty = false;
let nextAccountFlushAt = 0;
let roomCounter = 0;
let playerCounter = 0;
let lastTickAt = Date.now();
let currentRoomState = null;
let bonuses = {};
let hotspots = {};
let effectPickups = {};
let bonusCounter = 0;
let hotspotCounter = 0;
let nextBonusSpawnAt = lastTickAt + BONUS_SPAWN_INTERVAL_MS;
let recentCollisionPairs = {};
let hotspotTargetCount = HOTSPOT_MIN_COUNT;
let nextHotspotTargetRollAt = lastTickAt;
let cometState = null;
let anomalyState = null;
let anomalyCounter = 0;
let cells = {};
let asteroids = {};
let resources = {};
let projectiles = {};
let resourceEchoQueue = [];
let asteroidCounter = 0;
let resourceCounter = 0;
let projectileCounter = 0;

httpServer.on("upgrade", (request, socket, head) => {
  const requestUrl = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  if (requestUrl.pathname !== "/ws" && requestUrl.pathname !== "/") {
    socket.destroy();
    return;
  }

  wss.handleUpgrade(request, socket, head, (upgradedSocket) => {
    wss.emit("connection", upgradedSocket, request);
  });
});

httpServer.listen(PORT, () => {
  console.log(`[server] HTTP + WebSocket server is running on http://localhost:${PORT}`);
  console.log(`[server] WebSocket endpoint is ws://localhost:${PORT}/ws`);
  if (canServeClientBundle()) {
    console.log(`[server] serving client bundle from ${CLIENT_DIST_DIR}`);
  } else {
    console.log("[server] client bundle not found; start Vite dev server or run `npm run build`.");
  }
});

profileStore = loadProfileStore();
accountStore = loadAccountStore();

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

function randomIntInclusive(min, max) {
  const safeMin = Math.ceil(min);
  const safeMax = Math.floor(max);
  return Math.floor(randomInRange(safeMin, safeMax + 1));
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

function ensureProfileStoreDir() {
  if (!fs.existsSync(PROFILE_STORE_DIR)) {
    fs.mkdirSync(PROFILE_STORE_DIR, { recursive: true });
  }
}

function loadProfileStore() {
  try {
    ensureProfileStoreDir();
    if (!fs.existsSync(PROFILE_STORE_PATH)) {
      return { version: 1, profiles: {} };
    }
    const raw = fs.readFileSync(PROFILE_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return {
      version: 1,
      profiles:
        parsed && typeof parsed.profiles === "object" && parsed.profiles
          ? parsed.profiles
          : {}
    };
  } catch (error) {
    console.error("[server] failed to load profile store", error);
    return { version: 1, profiles: {} };
  }
}

function persistProfileStoreNow() {
  try {
    ensureProfileStoreDir();
    const tempPath = `${PROFILE_STORE_PATH}.tmp`;
    fs.writeFileSync(
      tempPath,
      JSON.stringify(profileStore, null, 2),
      "utf8"
    );
    fs.renameSync(tempPath, PROFILE_STORE_PATH);
    profilesDirty = false;
    nextProfileFlushAt = 0;
  } catch (error) {
    console.error("[server] failed to persist profile store", error);
  }
}

function markProfilesDirty(nowMs = Date.now()) {
  profilesDirty = true;
  if (!nextProfileFlushAt) {
    nextProfileFlushAt = nowMs + PROFILE_STORE_FLUSH_INTERVAL_MS;
  }
}

function flushProfilesIfNeeded(nowMs = Date.now(), force = false) {
  if (!profilesDirty) {
    return;
  }
  if (!force && nowMs < nextProfileFlushAt) {
    return;
  }
  persistProfileStoreNow();
}

function loadAccountStore() {
  try {
    ensureProfileStoreDir();
    if (!fs.existsSync(ACCOUNT_STORE_PATH)) {
      return { version: 1, accounts: {}, sessions: {} };
    }
    const raw = fs.readFileSync(ACCOUNT_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return {
      version: 1,
      accounts:
        parsed && typeof parsed.accounts === "object" && parsed.accounts
          ? parsed.accounts
          : {},
      sessions:
        parsed && typeof parsed.sessions === "object" && parsed.sessions
          ? parsed.sessions
          : {}
    };
  } catch (error) {
    console.error("[server] failed to load account store", error);
    return { version: 1, accounts: {}, sessions: {} };
  }
}

function persistAccountStoreNow() {
  try {
    ensureProfileStoreDir();
    const tempPath = `${ACCOUNT_STORE_PATH}.tmp`;
    fs.writeFileSync(
      tempPath,
      JSON.stringify(accountStore, null, 2),
      "utf8"
    );
    fs.renameSync(tempPath, ACCOUNT_STORE_PATH);
    accountsDirty = false;
    nextAccountFlushAt = 0;
  } catch (error) {
    console.error("[server] failed to persist account store", error);
  }
}

function markAccountsDirty(nowMs = Date.now()) {
  accountsDirty = true;
  if (!nextAccountFlushAt) {
    nextAccountFlushAt = nowMs + PROFILE_STORE_FLUSH_INTERVAL_MS;
  }
}

function flushAccountsIfNeeded(nowMs = Date.now(), force = false) {
  if (!accountsDirty) {
    return;
  }
  if (!force && nowMs < nextAccountFlushAt) {
    return;
  }
  persistAccountStoreNow();
}

function flushPersistentStoresIfNeeded(nowMs = Date.now(), force = false) {
  flushProfilesIfNeeded(nowMs, force);
  flushAccountsIfNeeded(nowMs, force);
}

function sanitizeAccountId(rawAccountId, fallbackValue = null) {
  const normalized = String(rawAccountId || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "");
  if (
    normalized.length < ACCOUNT_ID_MIN_LENGTH ||
    normalized.length > ACCOUNT_ID_MAX_LENGTH
  ) {
    return fallbackValue;
  }
  return normalized;
}

function generateAccountId() {
  return `acc_${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function sanitizeAccountUsername(rawUsername, fallbackValue = null) {
  const normalized = String(rawUsername || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "");
  if (
    normalized.length < ACCOUNT_USERNAME_MIN_LENGTH ||
    normalized.length > ACCOUNT_USERNAME_MAX_LENGTH
  ) {
    return fallbackValue;
  }
  return normalized;
}

function validatePasswordStrength(password) {
  const value = String(password || "");
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (value.length > PASSWORD_MAX_LENGTH) {
    return `Password must be at most ${PASSWORD_MAX_LENGTH} characters.`;
  }
  if (/\s/.test(value)) {
    return "Password cannot contain spaces.";
  }
  if (!/[a-z]/.test(value)) {
    return "Password must include a lowercase letter.";
  }
  if (!/[A-Z]/.test(value)) {
    return "Password must include an uppercase letter.";
  }
  if (!/\d/.test(value)) {
    return "Password must include a digit.";
  }
  if (!/[^A-Za-z0-9]/.test(value)) {
    return "Password must include a symbol.";
  }
  return null;
}

function createPasswordRecord(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .scryptSync(password, salt, PASSWORD_KEY_LENGTH)
    .toString("hex");
  return {
    algorithm: "scrypt",
    salt,
    hash,
    keyLength: PASSWORD_KEY_LENGTH
  };
}

function verifyPasswordRecord(password, record) {
  if (!record || typeof record !== "object") {
    return false;
  }
  try {
    const derived = crypto.scryptSync(
      String(password || ""),
      String(record.salt || ""),
      Math.max(16, Math.floor(Number(record.keyLength) || PASSWORD_KEY_LENGTH))
    );
    const expected = Buffer.from(String(record.hash || ""), "hex");
    if (derived.length !== expected.length) {
      return false;
    }
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function hashSessionToken(token) {
  return crypto
    .createHash("sha256")
    .update(String(token || ""))
    .digest("hex");
}

function generateSessionToken() {
  return crypto.randomBytes(32).toString("base64url");
}

function sanitizeSessionToken(rawToken) {
  const token = String(rawToken || "").trim();
  if (token.length < 24 || token.length > 256) {
    return null;
  }
  return token;
}

function sanitizeProfileId(rawProfileId, fallbackValue = null) {
  const normalized = String(rawProfileId || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "");
  if (
    normalized.length < PROFILE_ID_MIN_LENGTH ||
    normalized.length > PROFILE_ID_MAX_LENGTH
  ) {
    return fallbackValue;
  }
  return normalized;
}

function generateProfileId() {
  return `prf_${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 12)}`;
}

function xpRequiredForLevel(level) {
  const safeLevel = clamp(Math.floor(level), 1, MAX_LEVEL);
  if (safeLevel >= MAX_LEVEL) {
    return 0;
  }
  return Math.round(
    60 + safeLevel * 18 + Math.pow(safeLevel, 1.45) * 10
  );
}

function getTitleBandForLevel(level) {
  const safeLevel = clamp(Math.floor(level), 1, MAX_LEVEL);
  for (let i = 0; i < TITLE_BANDS.length; i += 1) {
    const band = TITLE_BANDS[i];
    if (safeLevel >= band.min && safeLevel <= band.max) {
      return band;
    }
  }
  return TITLE_BANDS[TITLE_BANDS.length - 1];
}

function createDefaultProfileStats() {
  return {
    asteroidsDestroyed: 0,
    lootCollected: 0,
    missionsCompleted: 0,
    basesDiscovered: 0,
    cargoDeposited: 0,
    teleportsUsed: 0,
    homeBaseChanges: 0
  };
}

function recalculateProfileRank(profile) {
  let level = 1;
  let remainingXp = Math.max(0, Math.floor(Number(profile.xp) || 0));
  while (level < MAX_LEVEL) {
    const required = xpRequiredForLevel(level);
    if (remainingXp < required) {
      break;
    }
    remainingXp -= required;
    level += 1;
  }
  const band = getTitleBandForLevel(level);
  profile.level = level;
  profile.title = band.title;
  profile.badgeTier = band.badgeTier;
}

function getMissionCounterValue(profile, mission) {
  if (!profile || !mission) {
    return 0;
  }
  return Math.max(0, Number(profile.stats?.[mission.counter]) || 0);
}

function ensureMissionState(profile) {
  if (!profile.missions || typeof profile.missions !== "object") {
    profile.missions = {};
  }

  for (let i = 0; i < MISSION_CHAINS.length; i += 1) {
    const chain = MISSION_CHAINS[i];
    const existing = profile.missions[chain.id];
    const sanitizedIndex = clamp(
      Math.floor(Number(existing?.index) || 0),
      0,
      chain.missions.length
    );
    const activeMission = chain.missions[sanitizedIndex] || null;
    profile.missions[chain.id] = {
      index: sanitizedIndex,
      startValue: activeMission
        ? Math.max(
            0,
            Number(existing?.startValue ?? getMissionCounterValue(profile, activeMission)) || 0
          )
        : 0,
      completedIds: Array.isArray(existing?.completedIds)
        ? existing.completedIds.filter((value) => typeof value === "string")
        : []
    };
  }
}

function createDefaultBaseCampaignState() {
  return {
    index: 0,
    accepted: false,
    completedIds: []
  };
}

function ensureBaseCampaignState(profile) {
  if (!profile || typeof profile !== "object") {
    return createDefaultBaseCampaignState();
  }
  const existing =
    profile.baseCampaign && typeof profile.baseCampaign === "object"
      ? profile.baseCampaign
      : createDefaultBaseCampaignState();
  profile.baseCampaign = {
    index: clamp(
      Math.floor(Number(existing.index) || 0),
      0,
      BASE_CAMPAIGN_STEPS.length
    ),
    accepted: Boolean(existing.accepted),
    completedIds: Array.isArray(existing.completedIds)
      ? existing.completedIds.filter((value) => typeof value === "string")
      : []
  };

  const discoveredBases = Array.isArray(profile.discoveredBases)
    ? new Set(profile.discoveredBases)
    : new Set([STARTER_BASE_ID]);
  while (profile.baseCampaign.index < BASE_CAMPAIGN_STEPS.length) {
    const step = BASE_CAMPAIGN_STEPS[profile.baseCampaign.index];
    if (!step || !discoveredBases.has(step.baseId)) {
      break;
    }
    if (!profile.baseCampaign.completedIds.includes(step.id)) {
      profile.baseCampaign.completedIds.push(step.id);
    }
    profile.baseCampaign.index += 1;
    profile.baseCampaign.accepted = false;
  }
  if (profile.baseCampaign.index >= BASE_CAMPAIGN_STEPS.length) {
    profile.baseCampaign.accepted = false;
  }
  return profile.baseCampaign;
}

function getCurrentBaseCampaignStep(profile) {
  const campaignState = ensureBaseCampaignState(profile);
  return BASE_CAMPAIGN_STEPS[campaignState.index] || null;
}

function buildBaseCampaignOffer(profile) {
  const campaignState = ensureBaseCampaignState(profile);
  const step = BASE_CAMPAIGN_STEPS[campaignState.index];
  if (!step || campaignState.accepted) {
    return null;
  }
  return {
    id: step.id,
    chainId: "frontier-expedition",
    chainLabel: BASE_CAMPAIGN_CHAIN_LABEL,
    label: step.label,
    xpReward: step.xpReward,
    baseId: step.baseId,
    baseName: BASE_BY_ID[step.baseId]?.name || step.baseId
  };
}

function buildActiveBaseCampaignMission(profile) {
  const campaignState = ensureBaseCampaignState(profile);
  const step = BASE_CAMPAIGN_STEPS[campaignState.index];
  if (!step || !campaignState.accepted) {
    return null;
  }
  return {
    id: step.id,
    chainId: "frontier-expedition",
    chainLabel: BASE_CAMPAIGN_CHAIN_LABEL,
    label: step.label,
    progress: profile.discoveredBases.includes(step.baseId) ? 1 : 0,
    target: 1,
    xpReward: step.xpReward,
    baseId: step.baseId,
    baseName: BASE_BY_ID[step.baseId]?.name || step.baseId
  };
}

function acceptBaseCampaignMission(profile, nowMs = Date.now()) {
  if (!profile) {
    return null;
  }
  const campaignState = ensureBaseCampaignState(profile);
  const step = BASE_CAMPAIGN_STEPS[campaignState.index];
  if (!step || campaignState.accepted) {
    return null;
  }
  campaignState.accepted = true;
  profile.updatedAt = nowMs;
  markProfilesDirty(nowMs);
  return {
    ...step,
    baseName: BASE_BY_ID[step.baseId]?.name || step.baseId
  };
}

function completeBaseCampaignMissionForBase(profile, baseId, nowMs = Date.now()) {
  if (!profile || !BASE_BY_ID[baseId]) {
    return null;
  }
  const campaignState = ensureBaseCampaignState(profile);
  const step = BASE_CAMPAIGN_STEPS[campaignState.index];
  if (!step || !campaignState.accepted || step.baseId !== baseId) {
    return null;
  }

  campaignState.accepted = false;
  if (!campaignState.completedIds.includes(step.id)) {
    campaignState.completedIds.push(step.id);
  }
  campaignState.index += 1;
  incrementProfileStat(profile, "missionsCompleted", 1, nowMs);
  addXpToProfile(profile, step.xpReward, nowMs);
  ensureBaseCampaignState(profile);
  profile.updatedAt = nowMs;
  markProfilesDirty(nowMs);
  const nextStep = getCurrentBaseCampaignStep(profile);
  return {
    step: {
      ...step,
      baseName: BASE_BY_ID[step.baseId]?.name || step.baseId
    },
    nextStep: nextStep
      ? {
          ...nextStep,
          baseName: BASE_BY_ID[nextStep.baseId]?.name || nextStep.baseId
        }
      : null
  };
}

function createPersistentProfile(profileId, seedProfile = {}) {
  const profile = {
    id: profileId,
    name: sanitizePlayerName(seedProfile.name, "Pilot"),
    shipId: sanitizeShipId(seedProfile.shipId || DEFAULT_SHIP_ID),
    xp: 0,
    level: 1,
    title: TITLE_BANDS[0].title,
    badgeTier: TITLE_BANDS[0].badgeTier,
    discoveredBases: [STARTER_BASE_ID],
    homeBaseId: STARTER_BASE_ID,
    stats: createDefaultProfileStats(),
    missions: {},
    baseCampaign: createDefaultBaseCampaignState(),
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  ensureMissionState(profile);
  ensureBaseCampaignState(profile);
  return profile;
}

function getAccountByUsername(username) {
  const safeUsername = sanitizeAccountUsername(username, null);
  if (!safeUsername) {
    return null;
  }
  const account = accountStore.accounts[safeUsername];
  if (!account || typeof account !== "object") {
    return null;
  }
  account.id = sanitizeAccountId(account.id, generateAccountId());
  account.username = safeUsername;
  account.profileId = sanitizeProfileId(account.profileId, null);
  account.createdAt = Math.max(0, Number(account.createdAt) || Date.now());
  account.updatedAt = Math.max(account.createdAt, Number(account.updatedAt) || account.createdAt);
  account.lastLoginAt = Math.max(0, Number(account.lastLoginAt) || 0);
  if (!account.password || typeof account.password !== "object") {
    account.password = null;
  }
  return account;
}

function isProfileClaimedByAccount(profileId) {
  const safeProfileId = sanitizeProfileId(profileId, null);
  if (!safeProfileId) {
    return false;
  }
  const usernames = Object.keys(accountStore.accounts);
  for (let i = 0; i < usernames.length; i += 1) {
    const account = getAccountByUsername(usernames[i]);
    if (account?.profileId === safeProfileId) {
      return true;
    }
  }
  return false;
}

function pickProfileIdForNewAccount(seedProfile = {}) {
  const requestedProfileId = sanitizeProfileId(
    seedProfile.profileId || seedProfile.legacyProfileId,
    null
  );
  if (requestedProfileId && !isProfileClaimedByAccount(requestedProfileId)) {
    return requestedProfileId;
  }
  return generateProfileId();
}

function pruneExpiredAccountSessions(nowMs = Date.now()) {
  const tokenHashes = Object.keys(accountStore.sessions);
  let changed = false;
  for (let i = 0; i < tokenHashes.length; i += 1) {
    const tokenHash = tokenHashes[i];
    const session = accountStore.sessions[tokenHash];
    const username = sanitizeAccountUsername(session?.username, null);
    if (
      !session ||
      !username ||
      !accountStore.accounts[username] ||
      Math.max(0, Number(session.expiresAt) || 0) <= nowMs
    ) {
      delete accountStore.sessions[tokenHash];
      changed = true;
    }
  }
  if (changed) {
    markAccountsDirty(nowMs);
  }
}

function limitAccountSessions(username, nowMs = Date.now()) {
  pruneExpiredAccountSessions(nowMs);
  const safeUsername = sanitizeAccountUsername(username, null);
  if (!safeUsername) {
    return;
  }
  const tokenHashes = Object.keys(accountStore.sessions)
    .filter((tokenHash) => accountStore.sessions[tokenHash]?.username === safeUsername)
    .sort(
      (left, right) =>
        (accountStore.sessions[right]?.lastUsedAt || 0) -
        (accountStore.sessions[left]?.lastUsedAt || 0)
    );
  for (let i = ACCOUNT_MAX_SESSIONS; i < tokenHashes.length; i += 1) {
    delete accountStore.sessions[tokenHashes[i]];
  }
}

function invalidateSessionsForUsername(username, nowMs = Date.now(), keepTokenHash = null) {
  const safeUsername = sanitizeAccountUsername(username, null);
  if (!safeUsername) {
    return;
  }
  const tokenHashes = Object.keys(accountStore.sessions);
  let changed = false;
  for (let i = 0; i < tokenHashes.length; i += 1) {
    const tokenHash = tokenHashes[i];
    const session = accountStore.sessions[tokenHash];
    if (!session || session.username !== safeUsername) {
      continue;
    }
    if (keepTokenHash && tokenHash === keepTokenHash) {
      continue;
    }
    delete accountStore.sessions[tokenHash];
    changed = true;
  }
  if (changed) {
    markAccountsDirty(nowMs);
  }
}

function createAccountSession(account, nowMs = Date.now()) {
  const token = generateSessionToken();
  const tokenHash = hashSessionToken(token);
  accountStore.sessions[tokenHash] = {
    username: account.username,
    createdAt: nowMs,
    lastUsedAt: nowMs,
    expiresAt: nowMs + ACCOUNT_SESSION_TTL_MS
  };
  limitAccountSessions(account.username, nowMs);
  markAccountsDirty(nowMs);
  return {
    token,
    tokenHash
  };
}

function invalidateSessionToken(token, nowMs = Date.now()) {
  const safeToken = sanitizeSessionToken(token);
  if (!safeToken) {
    return;
  }
  const tokenHash = hashSessionToken(safeToken);
  if (accountStore.sessions[tokenHash]) {
    delete accountStore.sessions[tokenHash];
    markAccountsDirty(nowMs);
  }
}

function getAccountForSessionToken(token, nowMs = Date.now()) {
  const safeToken = sanitizeSessionToken(token);
  if (!safeToken) {
    return null;
  }
  pruneExpiredAccountSessions(nowMs);
  const tokenHash = hashSessionToken(safeToken);
  const session = accountStore.sessions[tokenHash];
  if (!session) {
    return null;
  }
  const account = getAccountByUsername(session.username);
  if (!account) {
    delete accountStore.sessions[tokenHash];
    markAccountsDirty(nowMs);
    return null;
  }
  session.lastUsedAt = nowMs;
  session.expiresAt = nowMs + ACCOUNT_SESSION_TTL_MS;
  account.lastLoginAt = nowMs;
  account.updatedAt = nowMs;
  markAccountsDirty(nowMs);
  return {
    account,
    tokenHash
  };
}

function createAccount(username, password, seedProfile = {}, nowMs = Date.now()) {
  const safeUsername = sanitizeAccountUsername(username, null);
  if (!safeUsername) {
    return { ok: false, message: "Username must be 3-24 chars: a-z, 0-9, ., _, -." };
  }
  if (getAccountByUsername(safeUsername)) {
    return { ok: false, message: `Username ${safeUsername} is already taken.` };
  }
  const passwordError = validatePasswordStrength(password);
  if (passwordError) {
    return { ok: false, message: passwordError };
  }

  const profileId = pickProfileIdForNewAccount(seedProfile);
  const account = {
    id: generateAccountId(),
    username: safeUsername,
    profileId,
    password: createPasswordRecord(password),
    createdAt: nowMs,
    updatedAt: nowMs,
    lastLoginAt: nowMs
  };
  accountStore.accounts[safeUsername] = account;
  markAccountsDirty(nowMs);
  const profile = getOrCreatePersistentProfile(profileId, seedProfile);
  return { ok: true, account, profile };
}

function getOrCreatePersistentProfile(profileId, seedProfile = {}) {
  let profile = profileStore.profiles[profileId];
  if (!profile) {
    profile = createPersistentProfile(profileId, seedProfile);
    profileStore.profiles[profileId] = profile;
    markProfilesDirty();
    return profile;
  }

  profile.name = sanitizePlayerName(profile.name, sanitizePlayerName(seedProfile.name, "Pilot"));
  profile.shipId = sanitizeShipId(profile.shipId);
  profile.xp = Math.max(0, Math.floor(Number(profile.xp) || 0));
  profile.discoveredBases = Array.isArray(profile.discoveredBases)
    ? profile.discoveredBases.filter((baseId) => typeof baseId === "string" && BASE_BY_ID[baseId])
    : [STARTER_BASE_ID];
  if (!profile.discoveredBases.includes(STARTER_BASE_ID)) {
    profile.discoveredBases.unshift(STARTER_BASE_ID);
  }
  profile.homeBaseId = BASE_BY_ID[profile.homeBaseId]
    ? profile.homeBaseId
    : STARTER_BASE_ID;
  profile.stats = {
    ...createDefaultProfileStats(),
    ...(profile.stats && typeof profile.stats === "object" ? profile.stats : {})
  };
  ensureMissionState(profile);
  ensureBaseCampaignState(profile);
  recalculateProfileRank(profile);
  return profile;
}

function getPersistentProfileForPlayer(player) {
  if (!player?.profileId) {
    return null;
  }
  return profileStore.profiles[player.profileId] || null;
}

function syncPlayerFromProfile(player, profile) {
  if (!player || !profile) {
    return;
  }
  player.profileId = profile.id;
  player.name = profile.name;
  player.shipId = profile.shipId;
  player.level = profile.level;
  player.title = profile.title;
  player.badgeTier = profile.badgeTier;
  player.homeBaseId = profile.homeBaseId;
}

function applyIncomingProfileChoice(profile, incomingProfile = {}) {
  const fallbackName = profile.name || "Pilot";
  profile.name = sanitizePlayerName(incomingProfile.name, fallbackName);
  profile.shipId = sanitizeShipId(incomingProfile.shipId || profile.shipId);
  profile.updatedAt = Date.now();
}

function findPlayerUsingProfile(profileId, excludePlayerId = null) {
  const playerIds = Object.keys(players);
  for (let i = 0; i < playerIds.length; i += 1) {
    const player = players[playerIds[i]];
    if (!player || player.id === excludePlayerId) {
      continue;
    }
    if (player.profileId === profileId) {
      return player;
    }
  }
  return null;
}

function bindPersistentProfileToPlayer(player, incomingProfile = {}) {
  let profileId = sanitizeProfileId(incomingProfile.profileId, null);
  if (!profileId) {
    profileId = generateProfileId();
  }

  if (findPlayerUsingProfile(profileId, player.id)) {
    profileId = generateProfileId();
  }

  const profile = getOrCreatePersistentProfile(profileId, incomingProfile);
  applyIncomingProfileChoice(profile, incomingProfile);
  recalculateProfileRank(profile);
  syncPlayerFromProfile(player, profile);
  markProfilesDirty();
  return profile;
}

function addXpToProfile(profile, amount, nowMs = Date.now()) {
  if (!profile || amount <= 0) {
    return;
  }
  profile.xp = Math.max(0, Math.floor(profile.xp + amount));
  recalculateProfileRank(profile);
  profile.updatedAt = nowMs;
  markProfilesDirty(nowMs);
}

function incrementProfileStat(profile, statKey, amount, nowMs = Date.now()) {
  if (!profile || !statKey || amount <= 0) {
    return;
  }
  profile.stats[statKey] = Math.max(
    0,
    Math.floor((Number(profile.stats?.[statKey]) || 0) + amount)
  );
  profile.updatedAt = nowMs;
  markProfilesDirty(nowMs);
}

function unlockNextMissionStep(profile, chainState, chain, nowMs) {
  chainState.index += 1;
  if (chainState.index >= chain.missions.length) {
    chainState.startValue = 0;
    return;
  }
  chainState.startValue = getMissionCounterValue(profile, chain.missions[chainState.index]);
  profile.updatedAt = nowMs;
  markProfilesDirty(nowMs);
}

function advanceMissionChains(profile, nowMs = Date.now()) {
  if (!profile) {
    return [];
  }
  ensureMissionState(profile);
  const completed = [];

  let progressed = true;
  while (progressed) {
    progressed = false;
    for (let i = 0; i < MISSION_CHAINS.length; i += 1) {
      const chain = MISSION_CHAINS[i];
      const chainState = profile.missions[chain.id];
      const mission = chain.missions[chainState.index];
      if (!mission) {
        continue;
      }

      const currentValue = getMissionCounterValue(profile, mission);
      const progress = Math.max(0, currentValue - chainState.startValue);
      if (progress < mission.target) {
        continue;
      }

      chainState.completedIds.push(mission.id);
      incrementProfileStat(profile, "missionsCompleted", 1, nowMs);
      addXpToProfile(profile, mission.xpReward, nowMs);
      completed.push({
        chainId: chain.id,
        missionId: mission.id,
        label: mission.label,
        xpReward: mission.xpReward
      });
      unlockNextMissionStep(profile, chainState, chain, nowMs);
      progressed = true;
    }
  }

  return completed;
}

function buildActiveMissions(profile) {
  ensureMissionState(profile);
  const result = [];
  for (let i = 0; i < MISSION_CHAINS.length; i += 1) {
    const chain = MISSION_CHAINS[i];
    const chainState = profile.missions[chain.id];
    const mission = chain.missions[chainState.index];
    if (!mission) {
      continue;
    }
    const currentValue = getMissionCounterValue(profile, mission);
    result.push({
      id: mission.id,
      chainId: chain.id,
      chainLabel: chain.label,
      label: mission.label,
      progress: Math.min(mission.target, Math.max(0, currentValue - chainState.startValue)),
      target: mission.target,
      xpReward: mission.xpReward
    });
  }
  const baseCampaignMission = buildActiveBaseCampaignMission(profile);
  if (baseCampaignMission) {
    result.push(baseCampaignMission);
  }
  return result;
}

function buildProfileSnapshot(profile) {
  const level = Math.max(1, Math.floor(profile.level) || 1);
  const levelXpRequired = xpRequiredForLevel(level);
  let xpIntoLevel = Math.max(0, Math.floor(Number(profile.xp) || 0));
  let currentLevel = 1;
  while (currentLevel < level) {
    xpIntoLevel -= xpRequiredForLevel(currentLevel);
    currentLevel += 1;
  }

  return {
    id: profile.id,
    name: profile.name,
    shipId: profile.shipId,
    xp: profile.xp,
    level: profile.level,
    title: profile.title,
    badgeTier: profile.badgeTier,
    xpIntoLevel: Math.max(0, xpIntoLevel),
    xpForNextLevel: levelXpRequired,
    discoveredBases: profile.discoveredBases.slice(),
    homeBaseId: profile.homeBaseId,
    stats: {
      asteroidsDestroyed: profile.stats.asteroidsDestroyed,
      lootCollected: profile.stats.lootCollected,
      missionsCompleted: profile.stats.missionsCompleted,
      basesDiscovered: profile.stats.basesDiscovered
    },
    activeMissions: buildActiveMissions(profile),
    availableBaseMission: buildBaseCampaignOffer(profile)
  };
}

function finalizeProfileProgress(player, nowMs = Date.now()) {
  const profile = getPersistentProfileForPlayer(player);
  if (!profile) {
    return [];
  }
  const completed = advanceMissionChains(profile, nowMs);
  recalculateProfileRank(profile);
  syncPlayerFromProfile(player, profile);
  markProfilesDirty(nowMs);
  return completed;
}

function incrementPlayerProfileStat(player, statKey, amount, nowMs = Date.now()) {
  const profile = getPersistentProfileForPlayer(player);
  if (!profile || amount <= 0) {
    return [];
  }
  incrementProfileStat(profile, statKey, amount, nowMs);
  return finalizeProfileProgress(player, nowMs);
}

function addPlayerProfileXp(player, amount, nowMs = Date.now()) {
  const profile = getPersistentProfileForPlayer(player);
  if (!profile || amount <= 0) {
    return [];
  }
  addXpToProfile(profile, amount, nowMs);
  syncPlayerFromProfile(player, profile);
  markProfilesDirty(nowMs);
  return [];
}

function randomPointAroundCenter(minDistance, maxDistance) {
  return clampPointToWorld(
    addVec3(
      DEPOSIT_POINT,
      scaleVec3(randomUnitVector3(), randomInRange(minDistance, maxDistance))
    )
  );
}

function getBaseDefinition(baseId) {
  return BASE_BY_ID[baseId] || BASE_BY_ID[STARTER_BASE_ID];
}

function getBaseAtPosition(point, radiusSq = BASE_DOCK_RADIUS_SQ) {
  for (let i = 0; i < BASE_DEFS.length; i += 1) {
    const base = BASE_DEFS[i];
    if (distanceSqToPoint(point, base.pos) <= radiusSq) {
      return base;
    }
  }
  return null;
}

function getBaseSpawnTransform(baseId) {
  const base = getBaseDefinition(baseId);
  const toCenter = normalizeVec3(subtractVec3(DEPOSIT_POINT, base.pos), {
    x: 0,
    y: 0,
    z: 1
  });
  return {
    pos: clampPointToWorld(
      addVec3(base.pos, scaleVec3(toCenter, 14))
    ),
    vel: { x: 0, y: 0, z: 0 },
    quat: { x: 0, y: 0, z: 0, w: 1 }
  };
}

function getBaseDockedTransform(baseId) {
  const base = getBaseDefinition(baseId);
  const toCenter = normalizeVec3(subtractVec3(DEPOSIT_POINT, base.pos), {
    x: 0,
    y: 0,
    z: 1
  });
  return {
    pos: clampPointToWorld(
      addVec3(base.pos, scaleVec3(toCenter, Math.min(BASE_DOCK_RADIUS - 1.1, 4.8)))
    ),
    vel: { x: 0, y: 0, z: 0 },
    quat: { x: 0, y: 0, z: 0, w: 1 }
  };
}

function discoverBaseForProfile(profile, baseId, nowMs = Date.now()) {
  if (!profile || !BASE_BY_ID[baseId]) {
    return false;
  }
  if (!Array.isArray(profile.discoveredBases)) {
    profile.discoveredBases = [STARTER_BASE_ID];
  }
  if (profile.discoveredBases.includes(baseId)) {
    return false;
  }
  profile.discoveredBases.push(baseId);
  if (baseId !== STARTER_BASE_ID) {
    incrementProfileStat(profile, "basesDiscovered", 1, nowMs);
  } else {
    markProfilesDirty(nowMs);
  }
  profile.updatedAt = nowMs;
  return true;
}

function setHomeBaseForProfile(profile, baseId, nowMs = Date.now()) {
  if (!profile || !BASE_BY_ID[baseId]) {
    return false;
  }
  if (!profile.discoveredBases.includes(baseId) || profile.homeBaseId === baseId) {
    return false;
  }
  profile.homeBaseId = baseId;
  incrementProfileStat(profile, "homeBaseChanges", 1, nowMs);
  profile.updatedAt = nowMs;
  return true;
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
  let fallbackPoint = randomPointAroundCenter(60, BONUS_WORLD_RADIUS * 0.82);
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const point = randomPointAroundCenter(60, BONUS_WORLD_RADIUS * 0.82);
    fallbackPoint = point;
    if (!isPointInsideHotspot(point, SPECIAL_EVENT_HOTSPOT_CLEARANCE)) {
      return point;
    }
  }
  return fallbackPoint;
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

function nextHotspotLifetimeMs() {
  return Math.round(
    randomInRange(HOTSPOT_LIFETIME_MIN_MS, HOTSPOT_LIFETIME_MAX_MS)
  );
}

function nextHotspotTargetRollDelayMs() {
  return Math.round(
    randomInRange(HOTSPOT_TARGET_ROLL_MIN_MS, HOTSPOT_TARGET_ROLL_MAX_MS)
  );
}

function randomEffectPickupPosition() {
  const activeCell = getRandomActiveCell(Date.now());
  let fallbackPoint = activeCell
    ? randomPointInCell(activeCell, 22)
    : randomPointAroundCenter(
        EFFECT_PICKUP_MIN_CENTER_DISTANCE,
        EFFECT_PICKUP_MAX_CENTER_DISTANCE
      );
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const point = activeCell
      ? randomPointInCell(activeCell, 22)
      : randomPointAroundCenter(
          EFFECT_PICKUP_MIN_CENTER_DISTANCE,
          EFFECT_PICKUP_MAX_CENTER_DISTANCE
        );
    fallbackPoint = point;
    if (!isPointInsideHotspot(point, AMBIENT_HOTSPOT_CLEARANCE)) {
      return point;
    }
  }
  return fallbackPoint;
}

function distanceSqToPoint(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return dx * dx + dy * dy + dz * dz;
}

function distanceToPoint(a, b) {
  return Math.sqrt(distanceSqToPoint(a, b));
}

function toCellIndex(value) {
  return Math.floor(value / SPACE_CELL_SIZE);
}

function cellKeyFromIndices(ix, iy, iz) {
  return `${ix}:${iy}:${iz}`;
}

function parseCellKey(cellKey) {
  const [x, y, z] = String(cellKey || "0:0:0")
    .split(":")
    .map((value) => Number.parseInt(value, 10) || 0);
  return { x, y, z };
}

function cellCenterFromIndices(ix, iy, iz) {
  return {
    x: (ix + 0.5) * SPACE_CELL_SIZE,
    y: (iy + 0.5) * SPACE_CELL_SIZE,
    z: (iz + 0.5) * SPACE_CELL_SIZE
  };
}

function getCellKeyForPoint(point) {
  return cellKeyFromIndices(
    toCellIndex(point.x),
    toCellIndex(point.y),
    toCellIndex(point.z)
  );
}

function randomPointInCell(cellState, padding = 10) {
  const half = Math.max(24, SPACE_CELL_SIZE * 0.5 - padding);
  return clampPointToWorld({
    x: cellState.center.x + randomInRange(-half, half),
    y: cellState.center.y + randomInRange(-half, half),
    z: cellState.center.z + randomInRange(-half, half)
  });
}

function createCellState(cellKey, nowMs) {
  const indices = parseCellKey(cellKey);
  const center = cellCenterFromIndices(indices.x, indices.y, indices.z);
  return {
    key: cellKey,
    indices,
    center,
    ambientBonusTarget: randomIntInclusive(
      AMBIENT_BONUSES_PER_CELL_MIN,
      AMBIENT_BONUSES_PER_CELL_MAX
    ),
    asteroidTarget: rollAsteroidTargetForCell(center),
    lastTouchedAt: nowMs
  };
}

function rollAsteroidTargetForCell(center) {
  const distanceFromHome = distanceToPoint(center, DEPOSIT_POINT);
  if (distanceFromHome < ASTEROID_HOME_SAFE_RADIUS) {
    return 0;
  }

  if (distanceFromHome < ASTEROID_NEAR_BAND_RADIUS) {
    return Math.random() < 0.22 ? 1 : 0;
  }

  const roll = Math.random();
  if (roll < 0.58) {
    return 1;
  }

  return roll < 0.8 ? ASTEROIDS_PER_CELL_MAX : ASTEROIDS_PER_CELL_MIN;
}

function ensureCellState(cellKey, nowMs) {
  if (!cells[cellKey]) {
    cells[cellKey] = createCellState(cellKey, nowMs);
  }
  cells[cellKey].lastTouchedAt = nowMs;
  return cells[cellKey];
}

function getActiveCellKeys(nowMs) {
  const activeKeys = new Set();
  activeKeys.add(getCellKeyForPoint(DEPOSIT_POINT));

  const playerIds = getRoomPlayerIds();
  for (let i = 0; i < playerIds.length; i += 1) {
    const player = players[playerIds[i]];
    if (!player) {
      continue;
    }
    const base = parseCellKey(getCellKeyForPoint(player.pos));
    for (let dx = -SPACE_ACTIVE_CELL_RADIUS; dx <= SPACE_ACTIVE_CELL_RADIUS; dx += 1) {
      for (let dy = -SPACE_ACTIVE_CELL_RADIUS; dy <= SPACE_ACTIVE_CELL_RADIUS; dy += 1) {
        for (let dz = -SPACE_ACTIVE_CELL_RADIUS; dz <= SPACE_ACTIVE_CELL_RADIUS; dz += 1) {
          const candidateCenter = cellCenterFromIndices(
            base.x + dx,
            base.y + dy,
            base.z + dz
          );
          if (
            distanceSqToPoint(candidateCenter, player.pos) >
            SPACE_ACTIVE_RADIUS_DISTANCE * SPACE_ACTIVE_RADIUS_DISTANCE
          ) {
            continue;
          }
          if (distanceToPoint(candidateCenter, DEPOSIT_POINT) > BONUS_WORLD_RADIUS + SPACE_CELL_SIZE) {
            continue;
          }
          activeKeys.add(cellKeyFromIndices(base.x + dx, base.y + dy, base.z + dz));
        }
      }
    }
  }

  activeKeys.forEach((cellKey) => {
    ensureCellState(cellKey, nowMs);
  });
  return activeKeys;
}

function cleanupDormantCells(nowMs) {
  const cellKeys = Object.keys(cells);
  for (let i = 0; i < cellKeys.length; i += 1) {
    const cellKey = cellKeys[i];
    const cellState = cells[cellKey];
    if (!cellState || nowMs - cellState.lastTouchedAt < SPACE_CELL_KEEPALIVE_MS) {
      continue;
    }

    const hasBonus = Object.values(bonuses).some(
      (bonus) => bonus.cellKey === cellKey && (bonus.active || bonus.pickedAt != null)
    );
    const hasAsteroid = Object.values(asteroids).some(
      (asteroid) => asteroid.cellKey === cellKey
    );
    const hasResource = Object.values(resources).some(
      (resource) => resource.cellKey === cellKey && resource.active
    );
    if (hasBonus || hasAsteroid || hasResource) {
      continue;
    }
    delete cells[cellKey];
  }
}

function getActiveAmbientBonusCountInCell(cellKey) {
  let activeCount = 0;
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const bonus = bonuses[bonusIds[i]];
    if (!bonus.active || bonus.source !== "ambient" || bonus.cellKey !== cellKey) {
      continue;
    }
    activeCount += 1;
  }
  return activeCount;
}

function getActiveAsteroidCountInCell(cellKey) {
  let activeCount = 0;
  const asteroidIds = Object.keys(asteroids);
  for (let i = 0; i < asteroidIds.length; i += 1) {
    const asteroid = asteroids[asteroidIds[i]];
    if (asteroid.cellKey !== cellKey) {
      continue;
    }
    if (asteroid.active || asteroid.destroyFxUntil > 0) {
      activeCount += 1;
    }
  }
  return activeCount;
}

function getRandomActiveCell(nowMs) {
  const activeKeys = Array.from(getActiveCellKeys(nowMs));
  if (activeKeys.length === 0) {
    return null;
  }
  const randomIndex = Math.floor(Math.random() * activeKeys.length);
  return cells[activeKeys[randomIndex]] || null;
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
      durationMs: Math.max(1, effect.endsAt - effect.startsAt),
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

function createInitialCometState(nowMs) {
  return {
    active: false,
    startedAt: 0,
    endsAt: 0,
    trailEndsAt: 0,
    nextAt: nowMs + COMET_EVENT_INITIAL_DELAY_MS,
    pathType: "line",
    start: { x: 0, y: 1.2, z: 0 },
    control: { x: 0, y: 1.2, z: -18 },
    end: { x: 0, y: 1.2, z: -36 },
    trailSpawnIndex: 0,
    lastTrailSpawnAt: 0
  };
}

function createInitialAnomalyState(nowMs) {
  return {
    id: null,
    pos: { x: 0, y: 1.2, z: 0 },
    active: false,
    spawnedAt: 0,
    expiresAt: 0,
    effectType: ANOMALY_EFFECT_TYPE,
    effectDurationMs: ANOMALY_EFFECT_DURATION_MS,
    nextAt: nowMs + ANOMALY_EVENT_INITIAL_DELAY_MS
  };
}

function bindRoomState(roomState) {
  currentRoomState = roomState;
  bonuses = roomState.bonuses;
  hotspots = roomState.hotspots;
  effectPickups = roomState.effectPickups;
  bonusCounter = roomState.bonusCounter;
  hotspotCounter = roomState.hotspotCounter;
  nextBonusSpawnAt = roomState.nextBonusSpawnAt;
  recentCollisionPairs = roomState.recentCollisionPairs;
  hotspotTargetCount = roomState.hotspotTargetCount;
  nextHotspotTargetRollAt = roomState.nextHotspotTargetRollAt;
  cometState = roomState.cometState;
  anomalyState = roomState.anomalyState;
  anomalyCounter = roomState.anomalyCounter;
  cells = roomState.cells;
  asteroids = roomState.asteroids;
  resources = roomState.resources;
  projectiles = roomState.projectiles;
  resourceEchoQueue = roomState.resourceEchoQueue;
  asteroidCounter = roomState.asteroidCounter;
  resourceCounter = roomState.resourceCounter;
  projectileCounter = roomState.projectileCounter;
}

function syncRoomStateBindings(roomState) {
  roomState.bonusCounter = bonusCounter;
  roomState.hotspotCounter = hotspotCounter;
  roomState.nextBonusSpawnAt = nextBonusSpawnAt;
  roomState.recentCollisionPairs = recentCollisionPairs;
  roomState.hotspotTargetCount = hotspotTargetCount;
  roomState.nextHotspotTargetRollAt = nextHotspotTargetRollAt;
  roomState.cometState = cometState;
  roomState.anomalyState = anomalyState;
  roomState.anomalyCounter = anomalyCounter;
  roomState.cells = cells;
  roomState.asteroids = asteroids;
  roomState.resources = resources;
  roomState.projectiles = projectiles;
  roomState.resourceEchoQueue = resourceEchoQueue;
  roomState.asteroidCounter = asteroidCounter;
  roomState.resourceCounter = resourceCounter;
  roomState.projectileCounter = projectileCounter;
}

function withRoomState(roomState, callback) {
  const previousState = currentRoomState;
  const previousBindings =
    previousState == null
      ? null
      : {
          bonuses,
          hotspots,
          effectPickups,
          bonusCounter,
          hotspotCounter,
          nextBonusSpawnAt,
          recentCollisionPairs,
          hotspotTargetCount,
          nextHotspotTargetRollAt,
          cometState,
          anomalyState,
          anomalyCounter,
          cells,
          asteroids,
          resources,
          projectiles,
          resourceEchoQueue,
          asteroidCounter,
          resourceCounter,
          projectileCounter
        };

  bindRoomState(roomState);
  try {
    return callback();
  } finally {
    syncRoomStateBindings(roomState);
    if (previousState) {
      currentRoomState = previousState;
      bonuses = previousBindings.bonuses;
      hotspots = previousBindings.hotspots;
      effectPickups = previousBindings.effectPickups;
      bonusCounter = previousBindings.bonusCounter;
      hotspotCounter = previousBindings.hotspotCounter;
      nextBonusSpawnAt = previousBindings.nextBonusSpawnAt;
      recentCollisionPairs = previousBindings.recentCollisionPairs;
      hotspotTargetCount = previousBindings.hotspotTargetCount;
      nextHotspotTargetRollAt = previousBindings.nextHotspotTargetRollAt;
      cometState = previousBindings.cometState;
      anomalyState = previousBindings.anomalyState;
      anomalyCounter = previousBindings.anomalyCounter;
      cells = previousBindings.cells;
      asteroids = previousBindings.asteroids;
      resources = previousBindings.resources;
      projectiles = previousBindings.projectiles;
      resourceEchoQueue = previousBindings.resourceEchoQueue;
      asteroidCounter = previousBindings.asteroidCounter;
      resourceCounter = previousBindings.resourceCounter;
      projectileCounter = previousBindings.projectileCounter;
      return;
    }

    currentRoomState = null;
    bonuses = {};
    hotspots = {};
    effectPickups = {};
    bonusCounter = 0;
    hotspotCounter = 0;
    nextBonusSpawnAt = lastTickAt + BONUS_SPAWN_INTERVAL_MS;
    recentCollisionPairs = {};
    hotspotTargetCount = HOTSPOT_MIN_COUNT;
    nextHotspotTargetRollAt = lastTickAt;
    cometState = null;
    anomalyState = null;
    anomalyCounter = 0;
    cells = {};
    asteroids = {};
    resources = {};
    projectiles = {};
    resourceEchoQueue = [];
    asteroidCounter = 0;
    resourceCounter = 0;
    projectileCounter = 0;
  }
}

function getRoomPlayerIds(roomState = currentRoomState) {
  if (!roomState) {
    return [];
  }

  const ids = [];
  roomState.playerIds.forEach((playerId) => {
    if (players[playerId]) {
      ids.push(playerId);
      return;
    }
    roomState.playerIds.delete(playerId);
  });
  return ids;
}

function getRoomPopulation(roomState) {
  return getRoomPlayerIds(roomState).length;
}

function createRoomState(roomId, nowMs, options = {}) {
  return {
    id: roomId,
    kind: options.kind === "private" ? "private" : "public",
    code: typeof options.code === "string" ? options.code : null,
    ownerId: typeof options.ownerId === "string" ? options.ownerId : null,
    playerIds: new Set(),
    bonuses: {},
    hotspots: {},
    effectPickups: {},
    bonusCounter: 0,
    hotspotCounter: 0,
    nextBonusSpawnAt: nowMs + BONUS_SPAWN_INTERVAL_MS,
    recentCollisionPairs: {},
    hotspotTargetCount: HOTSPOT_MIN_COUNT,
    nextHotspotTargetRollAt: nowMs,
    cometState: createInitialCometState(nowMs),
    anomalyState: createInitialAnomalyState(nowMs),
    anomalyCounter: 0,
    cells: {},
    asteroids: {},
    resources: {},
    projectiles: {},
    resourceEchoQueue: [],
    asteroidCounter: 0,
    resourceCounter: 0,
    projectileCounter: 0
  };
}

function createRoom(nowMs = Date.now(), options = {}) {
  const roomId =
    typeof options.id === "string" && options.id.length > 0
      ? options.id
      : (() => {
          roomCounter += 1;
          return `${ROOM_ID_PREFIX}${roomCounter}`;
        })();
  const roomState = createRoomState(roomId, nowMs, options);
  rooms[roomId] = roomState;
  if (roomState.kind === "private" && roomState.code) {
    roomInvites[roomState.code] = roomId;
  }

  withRoomState(roomState, () => {
    roomState.effectPickups = createInitialEffectPickups();
    bindRoomState(roomState);
    seedInitialHotspots(nowMs);
    seedBonuses(nowMs);
  });

  console.log(`[server] created ${roomId}`);
  return roomState;
}

function getOrCreateRoom(roomId, nowMs = Date.now(), options = {}) {
  if (roomId && rooms[roomId]) {
    return rooms[roomId];
  }
  return createRoom(nowMs, { ...options, id: roomId });
}

function getPublicRoom(nowMs = Date.now()) {
  return getOrCreateRoom(PUBLIC_ROOM_ID, nowMs, { kind: "public" });
}

function removeRoomIfUnused(roomId) {
  const roomState = rooms[roomId];
  if (!roomState || roomState.id === PUBLIC_ROOM_ID || roomState.playerIds.size > 0) {
    return;
  }
  if (roomState.code) {
    delete roomInvites[roomState.code];
  }
  delete rooms[roomId];
  console.log(`[server] removed empty ${roomId}`);
}

function movePlayerToRoom(player, roomState) {
  if (!player || !roomState) {
    return;
  }

  const previousRoomId = player.roomId;
  if (previousRoomId === roomState.id) {
    roomState.playerIds.add(player.id);
    return;
  }

  if (previousRoomId && rooms[previousRoomId]) {
    const previousRoom = rooms[previousRoomId];
    previousRoom.playerIds.delete(player.id);
    if (previousRoom.ownerId === player.id) {
      previousRoom.ownerId = getRoomPlayerIds(previousRoom)[0] || null;
    }
    removeRoomIfUnused(previousRoomId);
  }

  roomState.playerIds.add(player.id);
  player.roomId = roomState.id;
}

function getInitialKeys() {
  return parseInputKeys(INITIAL_PLAYER_STATE.keys);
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
    roomId: player.roomId || null,
    message: typeof message === "string" && message.length > 0 ? message : null
  });
}

function sendPartyError(player, message) {
  sendJson(player.socket, {
    type: "party_error",
    message
  });
}

function buildRoomSummary(roomState) {
  if (!roomState) {
    return {
      id: PUBLIC_ROOM_ID,
      kind: "public",
      code: null,
      ownerId: null
    };
  }

  return {
    id: roomState.id,
    kind: roomState.kind === "private" ? "private" : "public",
    code: roomState.code || null,
    ownerId: roomState.ownerId || null
  };
}

function sendRoomState(player, roomState, message) {
  sendJson(player.socket, {
    type: "room_state",
    room: buildRoomSummary(roomState),
    message: typeof message === "string" && message.length > 0 ? message : null
  });
}

function sendRoomError(player, message) {
  sendJson(player.socket, {
    type: "room_error",
    message
  });
}

function sendProfileState(player, message = null) {
  const profile = getPersistentProfileForPlayer(player);
  if (!profile) {
    return;
  }
  sendJson(player.socket, {
    type: "profile_state",
    profile: buildProfileSnapshot(profile),
    message: typeof message === "string" && message.length > 0 ? message : null
  });
}

function sendBaseState(player, message = null) {
  const profile = getPersistentProfileForPlayer(player);
  if (!profile) {
    return;
  }
  sendJson(player.socket, {
    type: "base_state",
    homeBaseId: profile.homeBaseId,
    discoveredBases: profile.discoveredBases.slice(),
    message: typeof message === "string" && message.length > 0 ? message : null
  });
}

function sendBaseError(player, message) {
  sendJson(player.socket, {
    type: "base_error",
    message
  });
}

function sendAuthState(player, options = {}) {
  sendJson(player.socket, {
    type: "auth_state",
    authenticated: options.authenticated === true,
    username:
      typeof options.username === "string" && options.username.length > 0
        ? options.username
        : null,
    sessionToken:
      typeof options.sessionToken === "string" && options.sessionToken.length > 0
        ? options.sessionToken
        : null,
    message:
      typeof options.message === "string" && options.message.length > 0
        ? options.message
        : null,
    code:
      typeof options.code === "string" && options.code.length > 0
        ? options.code
        : null,
    profile: options.profile || null
  });
}

function normalizeIncomingPilotProfile(input = {}) {
  const fallbackName = sanitizePlayerName(input.name, "Pilot");
  return {
    name: fallbackName,
    shipId: sanitizeShipId(input.shipId || DEFAULT_SHIP_ID),
    legacyProfileId: sanitizeProfileId(
      input.legacyProfileId || input.profileId,
      null
    )
  };
}

function setNextAuthAttemptAt(player, nowMs = Date.now()) {
  player.nextAuthAttemptAt = nowMs + AUTH_ATTEMPT_INTERVAL_MS;
}

function invalidateSessionHash(tokenHash, nowMs = Date.now()) {
  if (
    typeof tokenHash !== "string" ||
    tokenHash.length === 0 ||
    !accountStore.sessions[tokenHash]
  ) {
    return;
  }
  delete accountStore.sessions[tokenHash];
  markAccountsDirty(nowMs);
}

function enterAuthenticatedPlayerWorld(player, nowMs = Date.now()) {
  const publicRoom = getPublicRoom(nowMs);
  const previousRoomId = player.roomId;
  movePlayerToRoom(player, publicRoom);
  applySpawnTransform(
    player,
    getBaseSpawnTransform(player.homeBaseId || STARTER_BASE_ID)
  );
  if (previousRoomId && previousRoomId !== publicRoom.id) {
    removeRoomIfUnused(previousRoomId);
  }
  player.keys = getInitialKeys();
  player.respawnUntil = nowMs + RESPAWN_INVULNERABILITY_MS;
  player.lastImpactAt = nowMs;
  player.lastImpactType = "respawn";
  sendRoomState(player, publicRoom, "Entered public world.");
}

function authenticatePlayerWithAccount(
  player,
  account,
  incomingProfile = {},
  sessionPayload = null,
  nowMs = Date.now(),
  successMessage = "Authentication complete."
) {
  if (!player || !account) {
    return false;
  }

  if (!sanitizeProfileId(account.profileId, null)) {
    account.profileId = generateProfileId();
    account.updatedAt = nowMs;
    markAccountsDirty(nowMs);
  }

  const existingPlayer = findPlayerUsingProfile(account.profileId, player.id);
  if (existingPlayer) {
    sendAuthState(player, {
      authenticated: false,
      code: "account_in_use",
      message: "This account is already active in another session."
    });
    return false;
  }

  const profile = getOrCreatePersistentProfile(account.profileId, incomingProfile);
  applyIncomingProfileChoice(profile, incomingProfile);
  recalculateProfileRank(profile);
  profile.updatedAt = nowMs;
  markProfilesDirty(nowMs);

  syncPlayerFromProfile(player, profile);
  player.authenticated = true;
  player.accountId = account.id;
  player.accountUsername = account.username;
  player.authSessionHash = sessionPayload?.tokenHash || null;
  player.profileLocked = true;
  setNextAuthAttemptAt(player, nowMs);

  enterAuthenticatedPlayerWorld(player, nowMs);
  sendAuthState(player, {
    authenticated: true,
    username: account.username,
    sessionToken: sessionPayload?.token || null,
    message: successMessage,
    profile: buildProfileSnapshot(profile)
  });
  sendProfileState(player, "Profile synchronized.");
  sendBaseState(player, "Navigation grid ready.");
  return true;
}

function handleAuthRegister(player, message, nowMs = Date.now()) {
  if (!player) {
    return;
  }
  if (nowMs < Math.max(0, Number(player.nextAuthAttemptAt) || 0)) {
    sendAuthState(player, {
      authenticated: false,
      code: "cooldown",
      message: "Please wait a moment before the next auth attempt."
    });
    return;
  }
  setNextAuthAttemptAt(player, nowMs);

  const incomingProfile = normalizeIncomingPilotProfile(message.profile || {});
  const created = createAccount(message.username, message.password, incomingProfile, nowMs);
  if (!created.ok) {
    sendAuthState(player, {
      authenticated: false,
      code: "register_failed",
      message: created.message
    });
    return;
  }

  const sessionPayload = createAccountSession(created.account, nowMs);
  if (
    !authenticatePlayerWithAccount(
      player,
      created.account,
      incomingProfile,
      sessionPayload,
      nowMs,
      `Account ${created.account.username} ready.`
    )
  ) {
    invalidateSessionHash(sessionPayload.tokenHash, nowMs);
  }
}

function handleAuthLogin(player, message, nowMs = Date.now()) {
  if (!player) {
    return;
  }
  if (nowMs < Math.max(0, Number(player.nextAuthAttemptAt) || 0)) {
    sendAuthState(player, {
      authenticated: false,
      code: "cooldown",
      message: "Please wait a moment before the next auth attempt."
    });
    return;
  }
  setNextAuthAttemptAt(player, nowMs);

  const username = sanitizeAccountUsername(message.username, null);
  const account = getAccountByUsername(username);
  if (!account || !verifyPasswordRecord(message.password, account.password)) {
    sendAuthState(player, {
      authenticated: false,
      code: "invalid_credentials",
      message: "Invalid username or password."
    });
    return;
  }

  account.lastLoginAt = nowMs;
  account.updatedAt = nowMs;
  markAccountsDirty(nowMs);
  const sessionPayload = createAccountSession(account, nowMs);
  const incomingProfile = normalizeIncomingPilotProfile(message.profile || {});
  if (
    !authenticatePlayerWithAccount(
      player,
      account,
      incomingProfile,
      sessionPayload,
      nowMs,
      `Signed in as ${account.username}.`
    )
  ) {
    invalidateSessionHash(sessionPayload.tokenHash, nowMs);
  }
}

function handleAuthResume(player, message, nowMs = Date.now()) {
  if (!player) {
    return;
  }
  if (nowMs < Math.max(0, Number(player.nextAuthAttemptAt) || 0)) {
    sendAuthState(player, {
      authenticated: false,
      code: "cooldown",
      message: "Please wait a moment before the next auth attempt."
    });
    return;
  }
  setNextAuthAttemptAt(player, nowMs);

  const resolved = getAccountForSessionToken(message.sessionToken, nowMs);
  if (!resolved?.account) {
    sendAuthState(player, {
      authenticated: false,
      code: "session_expired",
      message: "Saved session expired. Sign in again."
    });
    return;
  }

  const incomingProfile = normalizeIncomingPilotProfile(message.profile || {});
  authenticatePlayerWithAccount(
    player,
    resolved.account,
    incomingProfile,
    {
      token: sanitizeSessionToken(message.sessionToken),
      tokenHash: resolved.tokenHash
    },
    nowMs,
    `Resumed session for ${resolved.account.username}.`
  );
}

function handleAuthResetPassword(player, message, nowMs = Date.now()) {
  if (!player) {
    return;
  }
  if (nowMs < Math.max(0, Number(player.nextAuthAttemptAt) || 0)) {
    sendAuthState(player, {
      authenticated: false,
      code: "cooldown",
      message: "Please wait a moment before the next auth attempt."
    });
    return;
  }
  setNextAuthAttemptAt(player, nowMs);

  const username = sanitizeAccountUsername(message.username, null);
  const account = getAccountByUsername(username);
  if (!account) {
    sendAuthState(player, {
      authenticated: false,
      code: "reset_failed",
      message: "Account not found for password reset."
    });
    return;
  }

  const passwordError = validatePasswordStrength(message.password);
  if (passwordError) {
    sendAuthState(player, {
      authenticated: false,
      code: "reset_failed",
      message: passwordError
    });
    return;
  }

  account.password = createPasswordRecord(message.password);
  account.updatedAt = nowMs;
  account.lastLoginAt = nowMs;
  invalidateSessionsForUsername(account.username, nowMs);
  markAccountsDirty(nowMs);

  const activePlayer = findPlayerUsingProfile(account.profileId, player.id);
  if (activePlayer) {
    handleAuthLogout(
      activePlayer,
      nowMs,
      "Account password was reset in another session.",
      "session_revoked"
    );
  }

  const sessionPayload = createAccountSession(account, nowMs);
  const incomingProfile = normalizeIncomingPilotProfile(message.profile || {});
  if (
    !authenticatePlayerWithAccount(
      player,
      account,
      incomingProfile,
      sessionPayload,
      nowMs,
      `Password reset for ${account.username}.`
    )
  ) {
    invalidateSessionHash(sessionPayload.tokenHash, nowMs);
  }
}

function handleAuthLogout(
  player,
  nowMs = Date.now(),
  message = "Signed out.",
  code = "signed_out"
) {
  if (!player) {
    return;
  }
  const roomId = player.roomId;
  if (roomId && rooms[roomId]) {
    rooms[roomId].playerIds.delete(player.id);
    if (rooms[roomId].ownerId === player.id) {
      rooms[roomId].ownerId = getRoomPlayerIds(rooms[roomId])[0] || null;
    }
    removeRoomIfUnused(roomId);
  }
  player.roomId = null;
  invalidateSessionHash(player.authSessionHash, nowMs);
  player.authSessionHash = null;
  player.authenticated = false;
  player.accountId = null;
  player.accountUsername = null;
  player.profileLocked = false;
  sendAuthState(player, {
    authenticated: false,
    code,
    message
  });
}

function updatePlayerBaseDiscovery(player, nowMs) {
  const profile = getPersistentProfileForPlayer(player);
  if (!profile) {
    return;
  }
  const nearbyBase = getBaseAtPosition(player.pos, BASE_DISCOVERY_RADIUS_SQ);
  if (!nearbyBase) {
    return;
  }
  if (!discoverBaseForProfile(profile, nearbyBase.id, nowMs)) {
    return;
  }
  const baseCampaignCompletion = completeBaseCampaignMissionForBase(
    profile,
    nearbyBase.id,
    nowMs
  );
  syncPlayerFromProfile(player, profile);
  finalizeProfileProgress(player, nowMs);
  sendBaseState(player, `Discovered ${nearbyBase.name}.`);
  if (baseCampaignCompletion?.nextStep) {
    sendProfileState(
      player,
      `Expedition complete. New lead unlocked: ${baseCampaignCompletion.nextStep.baseName}.`
    );
  } else if (baseCampaignCompletion) {
    sendProfileState(player, "Expedition complete. All frontier relays are charted.");
  } else {
    sendProfileState(player, `Discovered ${nearbyBase.name}.`);
  }
}

function acceptPlayerBaseMission(player, nowMs = Date.now()) {
  const profile = getPersistentProfileForPlayer(player);
  if (!profile) {
    return;
  }
  const acceptedStep = acceptBaseCampaignMission(profile, nowMs);
  syncPlayerFromProfile(player, profile);
  if (acceptedStep) {
    sendProfileState(player, `Expedition accepted. Reach ${acceptedStep.baseName}.`);
    return;
  }
  const activeMission = buildActiveBaseCampaignMission(profile);
  if (activeMission) {
    sendProfileState(player, `Expedition to ${activeMission.baseName} is already active.`);
    return;
  }
  sendProfileState(player, "No new frontier leads right now.");
}

function setPlayerHomeBase(player, baseId, nowMs = Date.now()) {
  const profile = getPersistentProfileForPlayer(player);
  const safeBaseId = typeof baseId === "string" ? baseId : "";
  if (!profile || !BASE_BY_ID[safeBaseId]) {
    sendBaseError(player, "Base is unavailable.");
    return;
  }
  if (!profile.discoveredBases.includes(safeBaseId)) {
    sendBaseError(player, `Base ${BASE_BY_ID[safeBaseId].name} is not discovered yet.`);
    return;
  }
  if (!setHomeBaseForProfile(profile, safeBaseId, nowMs)) {
    sendBaseError(player, `${BASE_BY_ID[safeBaseId].name} is already your home base.`);
    return;
  }
  syncPlayerFromProfile(player, profile);
  finalizeProfileProgress(player, nowMs);
  sendBaseState(player, `${BASE_BY_ID[safeBaseId].name} is now your home base.`);
  sendProfileState(player, `${BASE_BY_ID[safeBaseId].name} is now your home base.`);
}

function teleportPlayerToBase(player, baseId, nowMs = Date.now()) {
  const profile = getPersistentProfileForPlayer(player);
  const targetBase = BASE_BY_ID[typeof baseId === "string" ? baseId : ""];
  if (!profile || !targetBase) {
    sendBaseError(player, "Teleport target is unavailable.");
    return;
  }
  const currentBase = getBaseAtPosition(player.pos, BASE_SAFE_RADIUS_SQ);
  if (!currentBase) {
    sendBaseError(player, "Teleport is only available while docked at a base.");
    return;
  }
  if (!profile.discoveredBases.includes(targetBase.id)) {
    sendBaseError(player, `${targetBase.name} is not discovered yet.`);
    return;
  }
  if (currentBase.id === targetBase.id) {
    sendBaseError(player, `You are already docked at ${targetBase.name}.`);
    return;
  }
  applySpawnTransform(player, getBaseDockedTransform(targetBase.id));
  incrementPlayerProfileStat(player, "teleportsUsed", 1, nowMs);
  sendBaseState(player, `Teleported to ${targetBase.name}.`);
  sendProfileState(player, `Teleported to ${targetBase.name}.`);
}

function clearPlayerPartyState(player) {
  player.partyCode = null;
  player.partyLeaderId = null;
}

function generateInviteCode(registry) {
  for (let attempt = 0; attempt < 128; attempt += 1) {
    let code = "";
    for (let i = 0; i < PARTY_CODE_LENGTH; i += 1) {
      const index = Math.floor(Math.random() * PARTY_CODE_ALPHABET.length);
      code += PARTY_CODE_ALPHABET[index];
    }
    if (!registry[code]) {
      return code;
    }
  }
  return null;
}

function generatePartyCode() {
  return generateInviteCode(parties);
}

function generateRoomCode() {
  return generateInviteCode(roomInvites);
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
  const roomPlayerIds = getRoomPlayerIds();

  for (let i = 0; i < PARTY_SPAWN_OFFSETS.length; i += 1) {
    const localOffset = PARTY_SPAWN_OFFSETS[i];
    const worldOffset = rotateVectorByQuaternion(localOffset, leader.quat);
    const candidatePos = {
      x: leader.pos.x + worldOffset.x,
      y: leader.pos.y + worldOffset.y,
      z: leader.pos.z + worldOffset.z
    };

    let nearestDistanceSq = Number.POSITIVE_INFINITY;
    for (let j = 0; j < roomPlayerIds.length; j += 1) {
      const otherId = roomPlayerIds[j];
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
  player.angularVel = { yaw: 0, pitch: 0, roll: 0 };
  player.quat = {
    x: Number(transform.quat?.x) || 0,
    y: Number(transform.quat?.y) || 0,
    z: Number(transform.quat?.z) || 0,
    w: Number(transform.quat?.w) || 1
  };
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
  const leaderRoom = getOrCreateRoom(leader.roomId);
  const previousRoomId = player.roomId;
  movePlayerToRoom(player, leaderRoom);
  withRoomState(leaderRoom, () => {
    applySpawnTransform(player, getPartySpawnTransform(leader, player.id));
  });
  if (previousRoomId && previousRoomId !== leaderRoom.id) {
    removeRoomIfUnused(previousRoomId);
  }
  sendRoomState(player, leaderRoom, `Entered ${leaderRoom.kind === "private" ? "private room" : "public world"} ${leaderRoom.code || leaderRoom.id}.`);
  sendPartyState(
    player,
    `Joined ${code}. Spawned near ${leader.name || leader.id} in ${leaderRoom.id}.`
  );
}

function detachPlayerFromJoinedPartyIfNeeded(player, reason) {
  if (!player || !player.partyCode || player.partyLeaderId === player.id) {
    return;
  }
  detachFromJoinedParty(player);
  sendPartyState(player, reason || "Left party context.");
}

function getRoomAnchorPlayer(roomState, fallbackPlayerId = null) {
  if (!roomState) {
    return null;
  }

  if (roomState.ownerId && players[roomState.ownerId]) {
    return players[roomState.ownerId];
  }

  const roomPlayerIds = getRoomPlayerIds(roomState);
  for (let i = 0; i < roomPlayerIds.length; i += 1) {
    const playerId = roomPlayerIds[i];
    if (playerId === fallbackPlayerId) {
      continue;
    }
    return players[playerId] || null;
  }
  return null;
}

function applyDefaultSpawn(player) {
  applySpawnTransform(player, {
    pos: cloneVec3(INITIAL_PLAYER_STATE.pos),
    vel: cloneVec3(INITIAL_PLAYER_STATE.vel),
    quat: { ...INITIAL_PLAYER_STATE.quat }
  });
}

function movePlayerIntoRoom(player, roomState, nowMs, messagePrefix) {
  const previousRoomId = player.roomId;
  movePlayerToRoom(player, roomState);
  withRoomState(roomState, () => {
    const anchorPlayer = getRoomAnchorPlayer(roomState, player.id);
    if (anchorPlayer) {
      applySpawnTransform(player, getPartySpawnTransform(anchorPlayer, player.id));
      return;
    }
    applyDefaultSpawn(player);
  });
  if (previousRoomId && previousRoomId !== roomState.id) {
    removeRoomIfUnused(previousRoomId);
  }
  player.keys = getInitialKeys();
  player.respawnUntil = nowMs + RESPAWN_INVULNERABILITY_MS;
  player.lastImpactAt = nowMs;
  player.lastImpactType = "respawn";
  sendRoomState(player, roomState, messagePrefix);
}

function createPrivateRoomForPlayer(player) {
  const nowMs = Date.now();
  if (player.partyCode && player.partyLeaderId !== player.id) {
    detachPlayerFromJoinedPartyIfNeeded(player, "Left party to enter a private room.");
  }

  const currentRoom = rooms[player.roomId];
  if (
    currentRoom &&
    currentRoom.kind === "private" &&
    currentRoom.ownerId === player.id &&
    currentRoom.code
  ) {
    sendRoomState(player, currentRoom, `Private room ready: ${currentRoom.code}`);
    return;
  }

  const roomCode = generateRoomCode();
  if (!roomCode) {
    sendRoomError(player, "Could not allocate a room code. Try again.");
    return;
  }

  const roomState = createRoom(nowMs, {
    kind: "private",
    code: roomCode,
    ownerId: player.id
  });
  movePlayerIntoRoom(player, roomState, nowMs, `Private room ready: ${roomCode}`);
}

function joinPrivateRoomForPlayer(player, rawCode) {
  const code = normalizePartyCode(rawCode);
  if (code.length !== PARTY_CODE_LENGTH) {
    sendRoomError(
      player,
      `Room code must be ${PARTY_CODE_LENGTH} characters.`
    );
    return;
  }

  const roomId = roomInvites[code];
  const roomState = roomId ? rooms[roomId] : null;
  if (!roomState || roomState.kind !== "private" || roomState.code !== code) {
    sendRoomError(player, `Room code ${code} is invalid.`);
    return;
  }

  if (player.partyCode && player.partyLeaderId !== player.id) {
    detachPlayerFromJoinedPartyIfNeeded(player, "Left party to join a private room.");
  }

  movePlayerIntoRoom(player, roomState, Date.now(), `Joined private room ${code}.`);
}

function movePlayerToPublicRoom(player) {
  const nowMs = Date.now();
  if (player.partyCode && player.partyLeaderId !== player.id) {
    detachPlayerFromJoinedPartyIfNeeded(player, "Left party and returned to public space.");
  }

  const publicRoom = getPublicRoom(nowMs);
  movePlayerIntoRoom(player, publicRoom, nowMs, "Returned to the public sector.");
}

function createHotspot(id, existingHotspots) {
  let center = randomPointAroundCenter(
    HOTSPOT_MIN_CENTER_DISTANCE,
    HOTSPOT_MAX_CENTER_DISTANCE
  );
  let foundValid = false;
  for (let attempt = 0; attempt < 64; attempt += 1) {
    const candidate = randomPointAroundCenter(
      HOTSPOT_MIN_CENTER_DISTANCE,
      HOTSPOT_MAX_CENTER_DISTANCE
    );
    const distanceFromHome = distanceToPoint(candidate, DEPOSIT_POINT);
    if (
      distanceFromHome >= HOTSPOT_MIN_CENTER_DISTANCE &&
      distanceFromHome <= HOTSPOT_MAX_CENTER_DISTANCE &&
      hasHotspotCenterClearance(candidate, existingHotspots)
    ) {
      center = candidate;
      foundValid = true;
      break;
    }
  }
  if (!foundValid) {
    const direction = normalizeVec3(subtractVec3(center, DEPOSIT_POINT));
    center = clampPointToWorld(
      addVec3(DEPOSIT_POINT, scaleVec3(direction, HOTSPOT_MIN_CENTER_DISTANCE))
    );
  }
  return {
    id,
    pos: center,
    radius: HOTSPOT_RADIUS,
    spawnedAt: Date.now(),
    expiresAt: Date.now() + nextHotspotLifetimeMs(),
    durationMs: 0
  };
}

function createHotspotRecord(nowMs) {
  hotspotCounter += 1;
  const existingHotspots = Object.values(hotspots);
  const hotspot = createHotspot(`h${hotspotCounter}`, existingHotspots);
  hotspot.spawnedAt = nowMs;
  hotspot.durationMs = nextHotspotLifetimeMs();
  hotspot.expiresAt = nowMs + hotspot.durationMs;
  return hotspot;
}

function registerHotspot(hotspot) {
  hotspots[hotspot.id] = hotspot;
}

function seedInitialHotspots(nowMs) {
  const { minCount, maxCount } = getHotspotCountBounds();
  hotspotTargetCount = rollHotspotTargetCount(minCount, maxCount);
  nextHotspotTargetRollAt = nowMs + nextHotspotTargetRollDelayMs();
  while (Object.keys(hotspots).length < hotspotTargetCount) {
    registerHotspot(createHotspotRecord(nowMs));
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
    cellKey: typeof options.cellKey === "string" ? options.cellKey : null,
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

function nextResourceEchoDelayMs() {
  return Math.round(
    randomInRange(RESOURCE_ECHO_DELAY_MIN_MS, RESOURCE_ECHO_DELAY_MAX_MS)
  );
}

function nextCometBonusLifetimeMs() {
  return randomIntInclusive(COMET_BONUS_TTL_MIN_MS, COMET_BONUS_TTL_MAX_MS);
}

function randomAsteroidDriftVector() {
  const speed = randomInRange(ASTEROID_DRIFT_MIN_SPEED, ASTEROID_DRIFT_MAX_SPEED);
  return scaleVec3(randomUnitVector3(), speed);
}

function randomAsteroidSpinVector() {
  return {
    x: randomInRange(ASTEROID_SPIN_MIN_SPEED, ASTEROID_SPIN_MAX_SPEED) * (Math.random() < 0.5 ? -1 : 1),
    y: randomInRange(ASTEROID_SPIN_MIN_SPEED, ASTEROID_SPIN_MAX_SPEED) * (Math.random() < 0.5 ? -1 : 1),
    z: randomInRange(ASTEROID_SPIN_MIN_SPEED, ASTEROID_SPIN_MAX_SPEED) * (Math.random() < 0.5 ? -1 : 1)
  };
}

function createAsteroidRecord(cellState, nowMs) {
  asteroidCounter += 1;
  const radius = randomInRange(ASTEROID_MIN_RADIUS, ASTEROID_MAX_RADIUS);
  const asteroid = {
    id: `ast${asteroidCounter}`,
    cellKey: cellState.key,
    pos: randomPointInCell(cellState, radius + 12),
    radius,
    drift: randomAsteroidDriftVector(),
    spin: randomAsteroidSpinVector(),
    hp: Math.max(3, Math.round(radius * 0.9)),
    shapeSeed: Math.floor(Math.random() * 8),
    active: true,
    spawnedAt: nowMs,
    destroyedAt: 0,
    destroyFxUntil: 0
  };
  asteroids[asteroid.id] = asteroid;
  return asteroid;
}

function createResourceRecord(position, kind, nowMs, options = {}) {
  resourceCounter += 1;
  const resource = {
    id: `r${resourceCounter}`,
    pos: cloneVec3(position),
    active: true,
    kind: kind === "effect" ? "effect" : "ore",
    value: Math.max(1, Math.floor(Number(options.value) || 1)),
    effectType:
      kind === "effect" && typeof options.effectType === "string"
        ? options.effectType
        : null,
    spawnedAt: nowMs,
    cellKey:
      typeof options.cellKey === "string"
        ? options.cellKey
        : getCellKeyForPoint(position)
  };
  resources[resource.id] = resource;
  return resource;
}

function createProjectileRecord(player, nowMs) {
  projectileCounter += 1;
  const forward = rotateVectorByQuaternion({ x: 0, y: 0, z: -1 }, player.quat);
  const direction = normalizeVec3(forward);
  const spawnOffset = scaleVec3(direction, 1.8);
  const projectile = {
    id: `pr${projectileCounter}`,
    ownerId: player.id,
    pos: addVec3(player.pos, spawnOffset),
    dir: direction,
    speed: PROJECTILE_SPEED,
    spawnedAt: nowMs,
    expiresAt: nowMs + PROJECTILE_TTL_MS
  };
  projectiles[projectile.id] = projectile;
  player.lastFireAt = nowMs;
  return projectile;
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

function getConnectedPlayerCount() {
  return Math.max(1, getRoomPlayerIds().length);
}

function getRecentActiveCellCount(nowMs = Date.now()) {
  const cellKeys = Object.keys(cells);
  let activeCount = 0;
  for (let i = 0; i < cellKeys.length; i += 1) {
    const cellState = cells[cellKeys[i]];
    if (!cellState || nowMs - cellState.lastTouchedAt > 2000) {
      continue;
    }
    activeCount += 1;
  }
  return Math.max(1, activeCount);
}

function getActiveBonusBudget(nowMs = Date.now()) {
  const extraPlayers = Math.max(0, getConnectedPlayerCount() - 1);
  const activeCells = getRecentActiveCellCount(nowMs);
  return Math.min(
    MAX_ACTIVE_BONUS_BUDGET,
    BASE_ACTIVE_BONUSES +
      extraPlayers * ACTIVE_BONUSES_PER_EXTRA_PLAYER +
      activeCells * 2
  );
}

function getActiveAsteroidCount() {
  const asteroidIds = Object.keys(asteroids);
  let activeCount = 0;
  for (let i = 0; i < asteroidIds.length; i += 1) {
    if (asteroids[asteroidIds[i]]?.active) {
      activeCount += 1;
    }
  }
  return activeCount;
}

function getActiveAsteroidBudget(nowMs = Date.now()) {
  const extraPlayers = Math.max(0, getConnectedPlayerCount() - 1);
  const activeCells = getRecentActiveCellCount(nowMs);
  return clamp(
    Math.round(
      BASE_ACTIVE_ASTEROIDS +
        extraPlayers * ACTIVE_ASTEROIDS_PER_EXTRA_PLAYER +
        activeCells * ACTIVE_ASTEROIDS_PER_ACTIVE_CELL
    ),
    12,
    MAX_ACTIVE_ASTEROIDS
  );
}

function getActiveResourceBudget() {
  const extraPlayers = Math.max(0, getConnectedPlayerCount() - 1);
  const hotspotCount = Object.keys(hotspots).length;
  return clamp(
    BASE_ACTIVE_RESOURCES +
      extraPlayers * ACTIVE_RESOURCES_PER_EXTRA_PLAYER +
      hotspotCount * ACTIVE_RESOURCES_PER_HOTSPOT,
    18,
    MAX_ACTIVE_RESOURCES
  );
}

function getHotspotCountBounds() {
  const extraPlayers = Math.max(0, getConnectedPlayerCount() - 1);
  const minCount = clamp(
    HOTSPOT_MIN_COUNT + Math.floor(extraPlayers / 6),
    HOTSPOT_MIN_COUNT,
    HOTSPOT_MAX_COUNT - 1
  );
  const maxCount = clamp(
    HOTSPOT_MAX_COUNT,
    minCount + 1,
    HOTSPOT_MAX_COUNT
  );
  return { minCount, maxCount };
}

function rollHotspotTargetCount(minCount, maxCount, previousCount = null) {
  if (minCount >= maxCount) {
    return minCount;
  }

  let nextCount = randomIntInclusive(minCount, maxCount);
  if (previousCount == null || maxCount - minCount < 1) {
    return nextCount;
  }

  for (let attempt = 0; attempt < 6; attempt += 1) {
    if (nextCount !== previousCount) {
      break;
    }
    nextCount = randomIntInclusive(minCount, maxCount);
  }
  return nextCount;
}

function getHotspotBonusFloor() {
  const hotspotCount = Math.max(1, Object.keys(hotspots).length);
  const extraPlayers = Math.max(0, getConnectedPlayerCount() - 1);
  const desiredFloor = Math.min(
    HOTSPOT_MIN_ACTIVE_BONUSES_MAX,
    HOTSPOT_MIN_ACTIVE_BONUSES + Math.floor(extraPlayers / 2)
  );
  const affordableFloor = Math.max(
    2,
    Math.floor((getActiveBonusBudget() * 0.55) / hotspotCount)
  );
  return clamp(Math.min(desiredFloor, affordableFloor), 2, HOTSPOT_MIN_ACTIVE_BONUSES_MAX);
}

function getHotspotResourceFloor() {
  const hotspotCount = Math.max(1, Object.keys(hotspots).length);
  const extraPlayers = Math.max(0, getConnectedPlayerCount() - 1);
  const desiredFloor = Math.min(
    HOTSPOT_MIN_ACTIVE_RESOURCES_MAX,
    HOTSPOT_MIN_ACTIVE_RESOURCES + Math.floor(extraPlayers / 3)
  );
  const affordableFloor = Math.max(
    1,
    Math.floor((getActiveResourceBudget() * 0.45) / hotspotCount)
  );
  return clamp(
    Math.min(desiredFloor, affordableFloor),
    1,
    HOTSPOT_MIN_ACTIVE_RESOURCES_MAX
  );
}

function isPointInsideHotspot(point, extraRadius = 0) {
  const hotspotIds = Object.keys(hotspots);
  for (let i = 0; i < hotspotIds.length; i += 1) {
    const hotspot = hotspots[hotspotIds[i]];
    const radius = hotspot.radius + extraRadius;
    if (distanceSqToPoint(point, hotspot.pos) <= radius * radius) {
      return true;
    }
  }
  return false;
}

function hasHotspotCenterClearance(point, existingHotspots) {
  for (let i = 0; i < existingHotspots.length; i += 1) {
    const hotspot = existingHotspots[i];
    if (
      distanceSqToPoint(point, hotspot.pos) <
      HOTSPOT_CLUSTER_MIN_SEPARATION * HOTSPOT_CLUSTER_MIN_SEPARATION
    ) {
      return false;
    }
  }
  return true;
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

function randomAmbientBonusPoint(cellState = null) {
  let fallbackPoint = cellState
    ? randomPointInCell(cellState, 18)
    : randomPointAroundCenter(8, BONUS_WORLD_RADIUS * 0.88);
  for (let attempt = 0; attempt < 32; attempt += 1) {
    const point = cellState
      ? randomPointInCell(cellState, 18)
      : randomPointAroundCenter(8, BONUS_WORLD_RADIUS * 0.88);
    fallbackPoint = point;
    if (!isPointInsideHotspot(point, AMBIENT_HOTSPOT_CLEARANCE)) {
      return point;
    }
  }
  return fallbackPoint;
}

function spawnAmbientBonus(nowMs, cellState = null) {
  const point = randomAmbientBonusPoint(cellState);
  createBonusRecord(point, "ambient", null, nowMs, {
    cellKey: cellState?.key || getCellKeyForPoint(point),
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

function spawnHotspotResource(hotspot, nowMs) {
  const point = randomPointInHotspot(hotspot);
  createResourceRecord(point, "ore", nowMs, {
    value: randomIntInclusive(
      HOTSPOT_RESOURCE_VALUE_MIN,
      HOTSPOT_RESOURCE_VALUE_MAX
    ),
    cellKey: getCellKeyForPoint(point)
  });
}

function ensureHotspotBonusFloor(nowMs) {
  const bonusBudget = getActiveBonusBudget();
  const hotspotFloor = getHotspotBonusFloor();
  const hotspotIds = Object.keys(hotspots);
  for (let i = 0; i < hotspotIds.length; i += 1) {
    if (getActiveBonusCount() >= bonusBudget) {
      return;
    }

    const hotspot = hotspots[hotspotIds[i]];
    let hotspotActive = getActiveBonusCountInHotspot(hotspot);
    while (
      getActiveBonusCount() < bonusBudget &&
      hotspotActive < hotspotFloor
    ) {
      spawnHotspotBonus(hotspot, nowMs);
      hotspotActive += 1;
    }
  }
}

function ensureHotspotResourceFloor(nowMs) {
  const resourceBudget = getActiveResourceBudget();
  const hotspotFloor = getHotspotResourceFloor();
  const hotspotIds = Object.keys(hotspots);
  for (let i = 0; i < hotspotIds.length; i += 1) {
    if (getActiveResourceCount() >= resourceBudget) {
      return;
    }

    const hotspot = hotspots[hotspotIds[i]];
    let hotspotActive = getActiveResourceCountInHotspot(hotspot);
    while (
      getActiveResourceCount() < resourceBudget &&
      hotspotActive < hotspotFloor
    ) {
      spawnHotspotResource(hotspot, nowMs);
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
    expiresAt: nowMs + nextCometBonusLifetimeMs()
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

function randomEffectType() {
  const definition =
    EFFECT_PICKUP_DEFS[Math.floor(Math.random() * EFFECT_PICKUP_DEFS.length)];
  return definition?.type || EFFECT_TYPES.TURBO;
}

function getActiveResourceCount() {
  const resourceIds = Object.keys(resources);
  let activeCount = 0;
  for (let i = 0; i < resourceIds.length; i += 1) {
    if (resources[resourceIds[i]].active) {
      activeCount += 1;
    }
  }
  return activeCount;
}

function getActiveResourceCountInHotspot(hotspot) {
  let activeCount = 0;
  const radiusSq = hotspot.radius * hotspot.radius;
  const resourceIds = Object.keys(resources);
  for (let i = 0; i < resourceIds.length; i += 1) {
    const resource = resources[resourceIds[i]];
    if (!resource?.active) {
      continue;
    }
    if (distanceSqToPoint(resource.pos, hotspot.pos) <= radiusSq) {
      activeCount += 1;
    }
  }
  return activeCount;
}

function activateEffectForType(player, effectType, nowMs, source) {
  if (effectType === EFFECT_TYPES.TURBO) {
    addOrRefreshEffect(player, EFFECT_TYPES.TURBO, nowMs, source, {
      data: {
        accelMultiplier: TURBO_ACCEL_MULTIPLIER,
        boostImpulseMultiplier: TURBO_BOOST_IMPULSE_MULTIPLIER,
        maxSpeedMultiplier: TURBO_MAX_SPEED_MULTIPLIER
      }
    });
    return;
  }

  if (effectType === EFFECT_TYPES.SHIELD) {
    addOrRefreshEffect(player, EFFECT_TYPES.SHIELD, nowMs, source, {
      data: { charges: SHIELD_CHARGES }
    });
    return;
  }

  if (effectType === EFFECT_TYPES.MAGNET) {
    addOrRefreshEffect(player, EFFECT_TYPES.MAGNET, nowMs, source, {
      data: {
        pickupRadius: MAGNET_PICKUP_RADIUS,
        pickupRadiusMultiplier: MAGNET_PICKUP_RADIUS_MULTIPLIER
      }
    });
    return;
  }

  addOrRefreshEffect(player, effectType, nowMs, source);
}

function spawnAsteroidDrops(asteroid, nowMs) {
  const dropCount = randomIntInclusive(
    ASTEROID_RESOURCE_DROP_MIN,
    ASTEROID_RESOURCE_DROP_MAX
  );
  for (let i = 0; i < dropCount; i += 1) {
    if (getActiveResourceCount() >= MAX_ACTIVE_RESOURCES) {
      break;
    }
    const offset = scaleVec3(randomUnitVector3(), randomInRange(0.9, asteroid.radius + 1.4));
    createResourceRecord(addVec3(asteroid.pos, offset), "ore", nowMs, {
      value: randomIntInclusive(1, 2),
      cellKey: asteroid.cellKey
    });
  }

  if (
    getActiveResourceCount() < MAX_ACTIVE_RESOURCES &&
    Math.random() < ASTEROID_BONUS_DROP_CHANCE
  ) {
    createResourceRecord(
      addVec3(asteroid.pos, scaleVec3(randomUnitVector3(), asteroid.radius + 1.8)),
      "effect",
      nowMs,
      {
        effectType: randomEffectType(),
        value: 1,
        cellKey: asteroid.cellKey
      }
    );
  }

  if (Math.random() < RESOURCE_ECHO_SPAWN_CHANCE) {
    resourceEchoQueue.push({
      spawnAt: nowMs + nextResourceEchoDelayMs(),
      kind: Math.random() < ASTEROID_BONUS_DROP_CHANCE * 0.5 ? "effect" : "ore"
    });
  }
}

function destroyAsteroid(asteroid, nowMs, owner = null) {
  asteroid.active = false;
  asteroid.destroyedAt = nowMs;
  asteroid.destroyFxUntil = nowMs + ASTEROID_DESTROY_FX_MS;
  spawnAsteroidDrops(asteroid, nowMs);
  if (owner) {
    incrementPlayerProfileStat(owner, "asteroidsDestroyed", 1, nowMs);
    addPlayerProfileXp(owner, ASTEROID_DESTROY_XP, nowMs);
  }
}

function ensureAsteroidPopulation(nowMs) {
  const activeCellKeys = Array.from(getActiveCellKeys(nowMs)).sort((left, right) => {
    const leftCenter = cells[left]?.center;
    const rightCenter = cells[right]?.center;
    const leftDistance = leftCenter ? distanceSqToPoint(leftCenter, DEPOSIT_POINT) : 0;
    const rightDistance = rightCenter ? distanceSqToPoint(rightCenter, DEPOSIT_POINT) : 0;
    return rightDistance - leftDistance;
  });
  const asteroidBudget = getActiveAsteroidBudget(nowMs);
  let activeAsteroidCount = getActiveAsteroidCount();
  for (let i = 0; i < activeCellKeys.length; i += 1) {
    if (activeAsteroidCount >= asteroidBudget) {
      return;
    }
    const cellState = cells[activeCellKeys[i]];
    if (!cellState) {
      continue;
    }
    let activeCount = getActiveAsteroidCountInCell(cellState.key);
    while (
      activeAsteroidCount < asteroidBudget &&
      activeCount < cellState.asteroidTarget
    ) {
      createAsteroidRecord(cellState, nowMs);
      activeCount += 1;
      activeAsteroidCount += 1;
    }
  }
}

function pruneDormantAsteroids(nowMs) {
  const asteroidIds = Object.keys(asteroids);
  for (let i = 0; i < asteroidIds.length; i += 1) {
    const asteroid = asteroids[asteroidIds[i]];
    if (!asteroid?.active) {
      continue;
    }
    const cellState = asteroid.cellKey ? cells[asteroid.cellKey] : null;
    if (cellState && nowMs - cellState.lastTouchedAt < ASTEROID_DORMANT_DESPAWN_MS) {
      continue;
    }
    delete asteroids[asteroid.id];
  }
}

function updateAsteroids(nowMs, dt) {
  pruneDormantAsteroids(nowMs);
  ensureAsteroidPopulation(nowMs);
  const asteroidIds = Object.keys(asteroids);
  for (let i = 0; i < asteroidIds.length; i += 1) {
    const asteroid = asteroids[asteroidIds[i]];
    if (!asteroid) {
      continue;
    }

    if (!asteroid.active) {
      if (asteroid.destroyFxUntil > 0 && nowMs < asteroid.destroyFxUntil) {
        continue;
      }
      delete asteroids[asteroid.id];
      continue;
    }

    asteroid.pos.x += asteroid.drift.x * dt;
    asteroid.pos.y += asteroid.drift.y * dt;
    asteroid.pos.z += asteroid.drift.z * dt;
    asteroid.pos.y = clamp(asteroid.pos.y, BONUS_MIN_Y, BONUS_MAX_Y);

    const dx = asteroid.pos.x - DEPOSIT_POINT.x;
    const dy = asteroid.pos.y - DEPOSIT_POINT.y;
    const dz = asteroid.pos.z - DEPOSIT_POINT.z;
    const radiusSq = dx * dx + dy * dy + dz * dz;
    const maxRadiusSq = (BONUS_WORLD_RADIUS - asteroid.radius) * (BONUS_WORLD_RADIUS - asteroid.radius);
    if (radiusSq <= maxRadiusSq) {
      asteroid.cellKey = getCellKeyForPoint(asteroid.pos);
      continue;
    }

    const radius = Math.sqrt(radiusSq) || 1;
    const nx = dx / radius;
    const ny = dy / radius;
    const nz = dz / radius;
    const dot = asteroid.drift.x * nx + asteroid.drift.y * ny + asteroid.drift.z * nz;
    if (dot > 0) {
      asteroid.drift.x -= 2 * dot * nx;
      asteroid.drift.y -= 2 * dot * ny;
      asteroid.drift.z -= 2 * dot * nz;
    }

    asteroid.pos.x = DEPOSIT_POINT.x + nx * (BONUS_WORLD_RADIUS - asteroid.radius - 2);
    asteroid.pos.y = clamp(
      DEPOSIT_POINT.y + ny * (BONUS_WORLD_RADIUS - asteroid.radius - 2),
      BONUS_MIN_Y,
      BONUS_MAX_Y
    );
    asteroid.pos.z = DEPOSIT_POINT.z + nz * (BONUS_WORLD_RADIUS - asteroid.radius - 2);
    asteroid.cellKey = getCellKeyForPoint(asteroid.pos);
  }
}

function updateProjectiles(nowMs, dt) {
  const projectileIds = Object.keys(projectiles);
  for (let i = 0; i < projectileIds.length; i += 1) {
    const projectile = projectiles[projectileIds[i]];
    if (!projectile) {
      continue;
    }

    if (nowMs >= projectile.expiresAt) {
      delete projectiles[projectile.id];
      continue;
    }

    projectile.pos.x += projectile.dir.x * projectile.speed * dt;
    projectile.pos.y += projectile.dir.y * projectile.speed * dt;
    projectile.pos.z += projectile.dir.z * projectile.speed * dt;

    if (distanceSqToPoint(projectile.pos, DEPOSIT_POINT) > BONUS_WORLD_RADIUS * BONUS_WORLD_RADIUS) {
      delete projectiles[projectile.id];
      continue;
    }

    const asteroidIds = Object.keys(asteroids);
    let hit = false;
    for (let j = 0; j < asteroidIds.length; j += 1) {
      const asteroid = asteroids[asteroidIds[j]];
      if (!asteroid?.active) {
        continue;
      }
      const hitRadius = asteroid.radius + PROJECTILE_RADIUS;
      if (distanceSqToPoint(projectile.pos, asteroid.pos) > hitRadius * hitRadius) {
        continue;
      }

      asteroid.hp = Math.max(0, asteroid.hp - ASTEROID_HIT_DAMAGE);
      if (asteroid.hp <= 0) {
        destroyAsteroid(asteroid, nowMs, players[projectile.ownerId] || null);
      }
      delete projectiles[projectile.id];
      hit = true;
      break;
    }

    if (hit) {
      continue;
    }
  }
}

function updateResourceEchoes(nowMs) {
  if (resourceEchoQueue.length === 0) {
    return;
  }

  resourceEchoQueue.sort((left, right) => left.spawnAt - right.spawnAt);
  while (
    resourceEchoQueue.length > 0 &&
    resourceEchoQueue[0].spawnAt <= nowMs &&
    getActiveResourceCount() < MAX_ACTIVE_RESOURCES
  ) {
    const echo = resourceEchoQueue.shift();
    const cellState = getRandomActiveCell(nowMs);
    if (!cellState) {
      continue;
    }
    const point = randomPointInCell(cellState, 18);
    createResourceRecord(point, echo.kind === "effect" ? "effect" : "ore", nowMs, {
      cellKey: cellState.key,
      effectType: echo.kind === "effect" ? randomEffectType() : null,
      value: 1
    });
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
  activateEffectForType(player, pickup.type, nowMs, "pickup");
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

function rerollHotspotTargetCount(nowMs, force = false) {
  const { minCount, maxCount } = getHotspotCountBounds();
  if (!force && nowMs < nextHotspotTargetRollAt) {
    hotspotTargetCount = clamp(hotspotTargetCount, minCount, maxCount);
    return;
  }

  hotspotTargetCount = rollHotspotTargetCount(
    minCount,
    maxCount,
    hotspotTargetCount
  );
  nextHotspotTargetRollAt = nowMs + nextHotspotTargetRollDelayMs();
}

function scheduleHotspotCountDown(nowMs) {
  const activeHotspots = Object.values(hotspots);
  if (activeHotspots.length <= hotspotTargetCount) {
    return;
  }

  activeHotspots.sort((left, right) => left.expiresAt - right.expiresAt);
  const excess = activeHotspots.length - hotspotTargetCount;
  for (let i = 0; i < excess; i += 1) {
    const hotspot = activeHotspots[i];
    const stagedExpiry =
      nowMs + randomInRange(6000, 16000) + i * randomInRange(1200, 2600);
    hotspot.expiresAt = Math.min(hotspot.expiresAt, Math.round(stagedExpiry));
  }
}

function updateHotspots(nowMs) {
  rerollHotspotTargetCount(nowMs);
  scheduleHotspotCountDown(nowMs);

  let removedAny = false;
  const hotspotIds = Object.keys(hotspots);
  for (let i = 0; i < hotspotIds.length; i += 1) {
    const hotspotId = hotspotIds[i];
    const hotspot = hotspots[hotspotId];
    if (!hotspot || nowMs < hotspot.expiresAt) {
      continue;
    }
    delete hotspots[hotspotId];
    removedAny = true;
  }

  if (removedAny) {
    expireStaleHotspotBonuses(nowMs);
  }

  while (Object.keys(hotspots).length < hotspotTargetCount) {
    registerHotspot(createHotspotRecord(nowMs));
    for (let i = 0; i < HOTSPOT_MIGRATION_SEED_COUNT; i += 1) {
      ensureHotspotBonusFloor(nowMs);
    }
  }
}

function maybeSpawnBonuses(nowMs) {
  while (nowMs >= nextBonusSpawnAt) {
    const bonusBudget = getActiveBonusBudget(nextBonusSpawnAt);
    const hotspotFloor = getHotspotBonusFloor();
    const resourceBudget = getActiveResourceBudget();
    const hotspotResourceFloor = getHotspotResourceFloor();
    const activeCellKeys = Array.from(getActiveCellKeys(nextBonusSpawnAt));
    for (let i = 0; i < activeCellKeys.length; i += 1) {
      if (getActiveBonusCount() >= bonusBudget) {
        break;
      }
      const cellState = cells[activeCellKeys[i]];
      if (!cellState) {
        continue;
      }
      const target = cellState.ambientBonusTarget;
      let activeAmbient = getActiveAmbientBonusCountInCell(cellState.key);
      while (getActiveBonusCount() < bonusBudget && activeAmbient < target) {
        spawnAmbientBonus(nextBonusSpawnAt, cellState);
        activeAmbient += 1;
      }
    }

    if (
      getActiveBonusCount() < bonusBudget &&
      getActiveBonusCountNearStation(BONUS_NEAR_STATION_RADIUS) <
        BONUS_NEAR_STATION_MIN_ACTIVE
    ) {
      spawnNearStationBonus(nextBonusSpawnAt);
    }

    if (
      getActiveBonusCount() < bonusBudget &&
      !hasApproachCorridorBonus()
    ) {
      spawnApproachBonus(nextBonusSpawnAt);
    }

    ensureHotspotBonusFloor(nextBonusSpawnAt);
    ensureHotspotResourceFloor(nextBonusSpawnAt);

    const hotspotIds = Object.keys(hotspots);
    for (let i = 0; i < hotspotIds.length; i += 1) {
      if (getActiveBonusCount() >= bonusBudget) {
        break;
      }

      const hotspot = hotspots[hotspotIds[i]];
      const hotspotActive = getActiveBonusCountInHotspot(hotspot);
      if (hotspotActive < hotspotFloor) {
        spawnHotspotBonus(hotspot, nextBonusSpawnAt);
        continue;
      }

      if (Math.random() > HOTSPOT_SPAWN_CHANCE) {
        continue;
      }

      spawnHotspotBonus(hotspot, nextBonusSpawnAt);
    }

    for (let i = 0; i < hotspotIds.length; i += 1) {
      if (getActiveResourceCount() >= resourceBudget) {
        break;
      }

      const hotspot = hotspots[hotspotIds[i]];
      const hotspotResources = getActiveResourceCountInHotspot(hotspot);
      if (hotspotResources < hotspotResourceFloor) {
        spawnHotspotResource(hotspot, nextBonusSpawnAt);
        continue;
      }

      if (
        hotspotResources < hotspotResourceFloor + 1 &&
        Math.random() < HOTSPOT_RESOURCE_SPAWN_CHANCE
      ) {
        spawnHotspotResource(hotspot, nextBonusSpawnAt);
      }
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

function makeCollisionPairKey(leftId, rightId) {
  return leftId < rightId ? `${leftId}:${rightId}` : `${rightId}:${leftId}`;
}

function cleanupRecentCollisionPairs(nowMs) {
  const pairKeys = Object.keys(recentCollisionPairs);
  for (let i = 0; i < pairKeys.length; i += 1) {
    const pairKey = pairKeys[i];
    if (recentCollisionPairs[pairKey] > nowMs) {
      continue;
    }
    delete recentCollisionPairs[pairKey];
  }
}

function applyStationImpacts(nowMs) {
  const playerIds = getRoomPlayerIds();
  for (let i = 0; i < playerIds.length; i += 1) {
    const player = players[playerIds[i]];
    if (player.respawnUntil > nowMs) {
      continue;
    }

    const base = getBaseAtPosition(player.pos, STATION_COLLISION_RADIUS_SQ);
    if (!base) {
      continue;
    }

    const speed = lengthVec3(player.vel);
    if (speed < STATION_COLLISION_MIN_SPEED) {
      continue;
    }

    const damage = Math.max(
      8,
      Math.round((speed - STATION_COLLISION_MIN_SPEED) * STATION_COLLISION_DAMAGE_SCALE)
    );
    applyImpact(player, damage, nowMs, "station");
    player.vel = scaleVec3(player.vel, -0.25);
  }
}

function applyShipCollisions(nowMs) {
  cleanupRecentCollisionPairs(nowMs);
  const playerIds = getRoomPlayerIds();
  for (let i = 0; i < playerIds.length; i += 1) {
    const left = players[playerIds[i]];
    if (!left || left.respawnUntil > nowMs) {
      continue;
    }

    for (let j = i + 1; j < playerIds.length; j += 1) {
      const right = players[playerIds[j]];
      if (!right || right.respawnUntil > nowMs) {
        continue;
      }

      const pairKey = makeCollisionPairKey(left.id, right.id);
      if ((recentCollisionPairs[pairKey] || 0) > nowMs) {
        continue;
      }

      const distanceSq = distanceSqToPoint(left.pos, right.pos);
      if (distanceSq > SHIP_COLLISION_RADIUS_SQ * 4) {
        continue;
      }

      const relativeVelocity = subtractVec3(left.vel, right.vel);
      const relativeSpeed = lengthVec3(relativeVelocity);
      if (relativeSpeed < SHIP_COLLISION_MIN_RELATIVE_SPEED) {
        continue;
      }

      recentCollisionPairs[pairKey] = nowMs + SHIP_COLLISION_COOLDOWN_MS;
      const normal = normalizeVec3(
        subtractVec3(left.pos, right.pos),
        normalizeVec3(relativeVelocity, { x: 1, y: 0, z: 0 })
      );
      const damage = Math.max(
        10,
        Math.round(
          (relativeSpeed - SHIP_COLLISION_MIN_RELATIVE_SPEED) *
            SHIP_COLLISION_DAMAGE_SCALE
        )
      );

      applyImpact(left, damage, nowMs, "collision");
      applyImpact(right, damage, nowMs, "collision");

      const separationImpulse = Math.max(3.5, relativeSpeed * 0.28);
      left.vel = addVec3(left.vel, scaleVec3(normal, separationImpulse));
      right.vel = addVec3(right.vel, scaleVec3(normal, -separationImpulse));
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

function THREEStyleDamp(value, target, damping, dt) {
  const alpha = 1 - Math.exp(-damping * dt);
  return value + (target - value) * alpha;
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
    lookYaw: clamp(Number(input?.lookYaw ?? fallback.lookYaw) || 0, -1, 1),
    lookPitch: clamp(Number(input?.lookPitch ?? fallback.lookPitch) || 0, -1, 1),
    shift: Boolean(input?.shift ?? fallback.shift),
    space: Boolean(input?.space ?? fallback.space)
  };
}

function applyDeposit(player, nowMs) {
  if (player.cargo <= 0) {
    return;
  }

  const base = getBaseAtPosition(player.pos, DEPOSIT_RADIUS_SQ);
  if (!base) {
    return;
  }

  const deposited = player.cargo;
  player.score += deposited;
  player.cargo = 0;
  incrementPlayerProfileStat(player, "cargoDeposited", deposited, nowMs);
}

function getShieldCharges(player, nowMs) {
  const shieldEffect = getActiveEffect(player, EFFECT_TYPES.SHIELD, nowMs);
  if (!shieldEffect) {
    return 0;
  }
  return Math.max(0, Math.floor(Number(shieldEffect.data?.charges) || 0));
}

function consumeShieldCharge(player, nowMs) {
  const shieldEffect = getActiveEffect(player, EFFECT_TYPES.SHIELD, nowMs);
  if (!shieldEffect) {
    return false;
  }

  const nextCharges = Math.max(
    0,
    Math.floor(Number(shieldEffect.data?.charges) || 0) - 1
  );
  shieldEffect.data = {
    ...(shieldEffect.data || {}),
    charges: nextCharges
  };
  if (nextCharges <= 0) {
    removeEffect(player, EFFECT_TYPES.SHIELD);
  }
  return true;
}

function getPartyRespawnTransform(player) {
  if (!player.partyLeaderId || player.partyLeaderId === player.id) {
    return null;
  }

  const leader = players[player.partyLeaderId];
  if (!leader) {
    return null;
  }

  const leaderRoom = rooms[leader.roomId];
  if (!leaderRoom) {
    return null;
  }

  movePlayerToRoom(player, leaderRoom);
  return withRoomState(leaderRoom, () => getPartySpawnTransform(leader, player.id));
}

function respawnPlayer(player, nowMs) {
  const partyTransform = getPartyRespawnTransform(player);
  if (partyTransform) {
    applySpawnTransform(player, partyTransform);
  } else {
    applySpawnTransform(
      player,
      getBaseSpawnTransform(player.homeBaseId || STARTER_BASE_ID)
    );
  }

  player.keys = getInitialKeys();
  player.cargo = 0;
  player.hull = MAX_HULL;
  player.respawnUntil = nowMs + RESPAWN_INVULNERABILITY_MS;
  player.lastImpactAt = nowMs;
  player.lastImpactType = "respawn";
}

function applyImpact(player, damage, nowMs, impactType) {
  if (!player || damage <= 0) {
    return false;
  }

  if (player.respawnUntil > nowMs) {
    return false;
  }

  player.lastImpactAt = nowMs;
  player.lastImpactType = impactType;
  if (consumeShieldCharge(player, nowMs)) {
    player.lastImpactType = "shield";
    return true;
  }

  player.hull = Math.max(0, player.hull - damage);
  if (player.hull <= 0) {
    respawnPlayer(player, nowMs);
  }
  return true;
}

function applyBonusPickups(player, nowMs, pickupRadiusSq) {
  const bonusIds = Object.keys(bonuses);
  let collectedAmount = 0;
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
    const value = Math.max(0, bonus.value || 0);
    player.cargo += value;
    collectedAmount += value;
  }

  if (collectedAmount > 0) {
    incrementPlayerProfileStat(player, "lootCollected", collectedAmount, nowMs);
  }
}

function applyResourcePickups(player, nowMs, pickupRadiusSq) {
  const resourceIds = Object.keys(resources);
  let collectedAmount = 0;
  for (let i = 0; i < resourceIds.length; i += 1) {
    const resource = resources[resourceIds[i]];
    if (!resource?.active) {
      continue;
    }

    const dx = player.pos.x - resource.pos.x;
    const dy = player.pos.y - resource.pos.y;
    const dz = player.pos.z - resource.pos.z;
    const distanceSq = dx * dx + dy * dy + dz * dz;
    if (distanceSq > pickupRadiusSq) {
      continue;
    }

    resource.active = false;
    if (resource.kind === "effect" && resource.effectType) {
      activateEffectForType(player, resource.effectType, nowMs, "asteroid");
      collectedAmount += Math.max(1, resource.value || 1);
    } else {
      const value = Math.max(0, resource.value || 0);
      player.cargo += value;
      collectedAmount += value;
    }
    delete resources[resource.id];
  }

  if (collectedAmount > 0) {
    incrementPlayerProfileStat(player, "lootCollected", collectedAmount, nowMs);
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
  const angularVel =
    player.angularVel && typeof player.angularVel === "object"
      ? player.angularVel
      : (player.angularVel = { yaw: 0, pitch: 0, roll: 0 });
  pruneExpiredEffects(player, nowMs);
  const turboEffect = getActiveEffect(player, EFFECT_TYPES.TURBO, nowMs);
  const turboData = turboEffect ? getTurboEffectData(turboEffect) : null;
  const accelerationMultiplier = turboData ? turboData.accelMultiplier : 1;
  const boostAccelerationMultiplier = turboData
    ? turboData.boostImpulseMultiplier
    : 1;
  const speedCapMultiplier = turboData ? turboData.maxSpeedMultiplier : 1;

  const keyboardYawInput = clamp((keys.a ? 1 : 0) + (keys.d ? -1 : 0), -1, 1);
  const keyboardPitchInput = clamp((keys.up ? 1 : 0) + (keys.down ? -1 : 0), -1, 1);
  const mouseYawInput = clamp(Number(keys.lookYaw) || 0, -1, 1);
  const mousePitchInput = clamp(Number(keys.lookPitch) || 0, -1, 1);
  const rollInput = (keys.q ? -1 : 0) + (keys.e ? 1 : 0);
  const yawTarget =
    keyboardYawInput * YAW_RATE +
    mouseYawInput * YAW_RATE * MOUSE_LOOK_YAW_RATE_MULTIPLIER;
  const pitchTarget =
    keyboardPitchInput * PITCH_RATE +
    mousePitchInput * PITCH_RATE * MOUSE_LOOK_PITCH_RATE_MULTIPLIER;
  const rollTarget = rollInput * ROLL_RATE;

  angularVel.yaw = THREEStyleDamp(angularVel.yaw, yawTarget, ANGULAR_RESPONSE, dt);
  angularVel.pitch = THREEStyleDamp(angularVel.pitch, pitchTarget, ANGULAR_RESPONSE, dt);
  angularVel.roll = THREEStyleDamp(angularVel.roll, rollTarget, ANGULAR_RESPONSE, dt);

  if (keyboardYawInput === 0 && Math.abs(mouseYawInput) < 1e-4) {
    angularVel.yaw = exponentialDamping(angularVel.yaw, ANGULAR_DAMPING, dt);
  }
  if (keyboardPitchInput === 0 && Math.abs(mousePitchInput) < 1e-4) {
    angularVel.pitch = exponentialDamping(angularVel.pitch, ANGULAR_DAMPING, dt);
  }
  if (rollInput === 0) {
    angularVel.roll = exponentialDamping(angularVel.roll, ANGULAR_DAMPING, dt);
  }

  if (Math.abs(angularVel.yaw) > 1e-4) {
    const yawQuat = quaternionFromAxisAngle(
      { x: 0, y: 1, z: 0 },
      angularVel.yaw * dt
    );
    Object.assign(quat, multiplyQuaternion(quat, yawQuat));
  }

  if (Math.abs(angularVel.pitch) > 1e-4) {
    const pitchQuat = quaternionFromAxisAngle(
      { x: 1, y: 0, z: 0 },
      angularVel.pitch * dt
    );
    Object.assign(quat, multiplyQuaternion(quat, pitchQuat));
  }

  if (Math.abs(angularVel.roll) > 1e-4) {
    const rollQuat = quaternionFromAxisAngle(
      { x: 0, y: 0, z: -1 },
      angularVel.roll * dt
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
  if (keys.shift) {
    vel.x += forward.x * BOOST_ACCELERATION * boostAccelerationMultiplier * dt;
    vel.y += forward.y * BOOST_ACCELERATION * boostAccelerationMultiplier * dt;
    vel.z += forward.z * BOOST_ACCELERATION * boostAccelerationMultiplier * dt;
  }

  if (keys.space) {
    vel.x = exponentialDamping(vel.x, BRAKE_DAMP, dt);
    vel.y = exponentialDamping(vel.y, BRAKE_DAMP, dt);
    vel.z = exponentialDamping(vel.z, BRAKE_DAMP, dt);
  }

  vel.x = exponentialDamping(vel.x, DRAG_DAMP, dt);
  vel.y = exponentialDamping(vel.y, DRAG_DAMP, dt);
  vel.z = exponentialDamping(vel.z, DRAG_DAMP, dt);
  clampSpeed(
    vel,
    MAX_SPEED * speedCapMultiplier * (keys.shift ? BOOST_MAX_SPEED_MULTIPLIER : 1)
  );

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
  applyResourcePickups(player, nowMs, magnetEffect ? pickupRadiusSq : RESOURCE_PICKUP_RADIUS_SQ);
  updateEffectDerivedData(player, nowMs);
  updatePlayerBaseDiscovery(player, nowMs);
  applyDeposit(player, nowMs);
}

function tryPlayerFire(player, nowMs) {
  if (!player || player.respawnUntil > nowMs) {
    return false;
  }
  if (nowMs - player.lastFireAt < FIRE_COOLDOWN_MS) {
    return false;
  }
  createProjectileRecord(player, nowMs);
  return true;
}

function isWithinRadius(point, center, radius) {
  return distanceSqToPoint(point, center) <= radius * radius;
}

function shouldIncludePlayerForViewer(viewer, target) {
  if (!viewer || !target) {
    return false;
  }
  if (viewer.authenticated !== true || target.authenticated !== true) {
    return false;
  }
  if (viewer.id === target.id) {
    return true;
  }
  if (
    viewer.partyLeaderId &&
    target.partyLeaderId &&
    viewer.partyLeaderId === target.partyLeaderId
  ) {
    return true;
  }
  return isWithinRadius(target.pos, viewer.pos, SNAPSHOT_PLAYER_RADIUS);
}

function buildSnapshot(nowMs, viewer) {
  const snapshotPlayers = {};
  const playerIds = getRoomPlayerIds();

  for (let i = 0; i < playerIds.length; i += 1) {
    const id = playerIds[i];
    const player = players[id];
    if (!player || player.authenticated !== true) {
      continue;
    }
    if (!shouldIncludePlayerForViewer(viewer, player)) {
      continue;
    }
    snapshotPlayers[id] = {
      pos: player.pos,
      vel: player.vel,
      angularVel:
        player.angularVel && typeof player.angularVel === "object"
          ? player.angularVel
          : { yaw: 0, pitch: 0, roll: 0 },
      quat: player.quat,
      cargo: player.cargo,
      score: player.score,
      hull: player.hull,
      shieldCharges: getShieldCharges(player, nowMs),
      respawnMs: Math.max(0, player.respawnUntil - nowMs),
      lastImpactType: player.lastImpactType || null,
      impactFlashMs:
        player.lastImpactAt > 0 ? Math.max(0, 650 - (nowMs - player.lastImpactAt)) : 0,
      name: player.name || defaultPlayerName(player.id),
      shipId: sanitizeShipId(player.shipId),
      level: Math.max(1, Math.floor(player.level) || 1),
      title: typeof player.title === "string" ? player.title : TITLE_BANDS[0].title,
      badgeTier: Math.max(1, Math.floor(player.badgeTier) || 1),
      partyLeaderId: player.partyLeaderId || null,
      effects: serializePlayerEffects(player, nowMs)
    };
    if (viewer.id === id) {
      snapshotPlayers[id].keys = parseInputKeys(player.keys);
      snapshotPlayers[id].lastInputSeq = Math.max(
        0,
        Math.floor(Number(player.lastInputSeq) || 0)
      );
      snapshotPlayers[id].lastInputClientTimeMs = Math.max(
        0,
        Number(player.lastInputClientTimeMs) || 0
      );
    }
  }

  return snapshotPlayers;
}

function buildBasesSnapshot(viewer) {
  const profile = getPersistentProfileForPlayer(viewer);
  const activeBaseMission = buildActiveBaseCampaignMission(profile);
  const missionTargetBaseId = activeBaseMission?.baseId || null;
  const discoveredBases = Array.isArray(profile?.discoveredBases)
    ? new Set(profile.discoveredBases)
    : new Set([STARTER_BASE_ID]);
  const currentBase = getBaseAtPosition(viewer.pos, BASE_SAFE_RADIUS_SQ);
  const canTeleport = Boolean(currentBase && profile);
  const bases = {};

  for (let i = 0; i < BASE_DEFS.length; i += 1) {
    const base = BASE_DEFS[i];
    const discovered = discoveredBases.has(base.id);
    const missionTarget = missionTargetBaseId === base.id;
    bases[base.id] = {
      id: base.id,
      name: discovered || missionTarget ? base.name : "Unknown Relay",
      pos: base.pos,
      variant: base.variant,
      colors: base.colors,
      discovered,
      missionTarget,
      isHome: profile?.homeBaseId === base.id,
      docked: currentBase?.id === base.id,
      canSetHome: discovered && profile?.homeBaseId !== base.id,
      canTeleport:
        canTeleport &&
        discovered &&
        currentBase &&
        currentBase.id !== base.id
    };
  }

  return {
    currentBaseId: currentBase?.id || null,
    items: bases
  };
}

function buildBonusesSnapshot(viewer) {
  const snapshotBonuses = {};
  const bonusIds = Object.keys(bonuses);
  for (let i = 0; i < bonusIds.length; i += 1) {
    const id = bonusIds[i];
    const bonus = bonuses[id];
    if (!bonus.active || !isWithinRadius(bonus.pos, viewer.pos, SNAPSHOT_BONUS_RADIUS)) {
      continue;
    }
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

function buildResourcesSnapshot(viewer) {
  const snapshotResources = {};
  const resourceIds = Object.keys(resources);
  for (let i = 0; i < resourceIds.length; i += 1) {
    const resource = resources[resourceIds[i]];
    if (!resource?.active || !isWithinRadius(resource.pos, viewer.pos, SNAPSHOT_RESOURCE_RADIUS)) {
      continue;
    }
    snapshotResources[resource.id] = {
      id: resource.id,
      pos: resource.pos,
      kind: resource.kind,
      value: resource.value,
      effectType: resource.effectType
    };
  }
  return snapshotResources;
}

function buildAsteroidsSnapshot(nowMs, viewer) {
  const snapshotAsteroids = {};
  const asteroidIds = Object.keys(asteroids);
  for (let i = 0; i < asteroidIds.length; i += 1) {
    const asteroid = asteroids[asteroidIds[i]];
    if (!asteroid) {
      continue;
    }
    if (
      !isWithinRadius(asteroid.pos, viewer.pos, SNAPSHOT_ASTEROID_RADIUS) &&
      !(asteroid.destroyFxUntil > nowMs && isWithinRadius(asteroid.pos, viewer.pos, SNAPSHOT_ASTEROID_RADIUS * 1.2))
    ) {
      continue;
    }
    snapshotAsteroids[asteroid.id] = {
      id: asteroid.id,
      pos: asteroid.pos,
      radius: asteroid.radius,
      hp: asteroid.hp,
      active: asteroid.active,
      destroyFxMs: asteroid.active
        ? 0
        : Math.max(0, asteroid.destroyFxUntil - nowMs),
      drift: asteroid.drift,
      spin: asteroid.spin,
      shapeSeed: asteroid.shapeSeed
    };
  }
  return snapshotAsteroids;
}

function buildProjectilesSnapshot(nowMs, viewer) {
  const snapshotProjectiles = {};
  const projectileIds = Object.keys(projectiles);
  for (let i = 0; i < projectileIds.length; i += 1) {
    const projectile = projectiles[projectileIds[i]];
    if (!projectile || !isWithinRadius(projectile.pos, viewer.pos, SNAPSHOT_PROJECTILE_RADIUS)) {
      continue;
    }
    snapshotProjectiles[projectile.id] = {
      id: projectile.id,
      pos: projectile.pos,
      dir: projectile.dir,
      ownerId: projectile.ownerId,
      ttlMs: Math.max(0, projectile.expiresAt - nowMs)
    };
  }
  return snapshotProjectiles;
}

function buildHotspotsSnapshot(nowMs, viewer) {
  const snapshotHotspots = {};
  const hotspotIds = Object.keys(hotspots);

  for (let i = 0; i < hotspotIds.length; i += 1) {
    const id = hotspotIds[i];
    const hotspot = hotspots[id];
    if (!isWithinRadius(hotspot.pos, viewer.pos, SNAPSHOT_HOTSPOT_RADIUS)) {
      continue;
    }
    snapshotHotspots[id] = {
      id: hotspot.id,
      pos: hotspot.pos,
      radius: hotspot.radius,
      ttlMs: Math.max(0, hotspot.expiresAt - nowMs),
      durationMs: Math.max(1, hotspot.durationMs || HOTSPOT_LIFETIME_MAX_MS)
    };
  }

  return snapshotHotspots;
}

function buildEffectPickupsSnapshot(nowMs, viewer) {
  const snapshotEffectPickups = {};
  const pickupIds = Object.keys(effectPickups);
  for (let i = 0; i < pickupIds.length; i += 1) {
    const id = pickupIds[i];
    const pickup = effectPickups[id];
    if (!isWithinRadius(pickup.pos, viewer.pos, SNAPSHOT_EFFECT_PICKUP_RADIUS)) {
      continue;
    }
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

function buildCometSnapshot(nowMs, viewer) {
  const progress = cometState.active
    ? clamp((nowMs - cometState.startedAt) / COMET_EVENT_ACTIVE_MS, 0, 1)
    : 0;
  const headPos = cometState.active ? evaluateCometPoint(progress) : null;
  const dir = cometState.active ? evaluateCometDirection(progress) : null;
  const visibleToViewer =
    cometState.active &&
    headPos &&
    isWithinRadius(headPos, viewer.pos, SNAPSHOT_EVENT_RADIUS);
  return {
    roomId: currentRoomState?.id || null,
    active: Boolean(visibleToViewer),
    remainingMs: visibleToViewer ? Math.max(0, cometState.endsAt - nowMs) : 0,
    durationMs: COMET_EVENT_ACTIVE_MS,
    nextAt: cometState.nextAt,
    pathType: cometState.pathType,
    headPos: visibleToViewer ? headPos : null,
    dir: visibleToViewer ? dir : null
  };
}

function buildAnomalySnapshot(nowMs, viewer) {
  const visibleToViewer =
    anomalyState.active &&
    isWithinRadius(anomalyState.pos, viewer.pos, SNAPSHOT_EVENT_RADIUS);
  return {
    roomId: currentRoomState?.id || null,
    id: anomalyState.id,
    pos: visibleToViewer ? anomalyState.pos : null,
    active: visibleToViewer,
    ttlMs: visibleToViewer ? Math.max(0, anomalyState.expiresAt - nowMs) : 0,
    durationMs: ANOMALY_LIFETIME_MS,
    effectType: anomalyState.effectType,
    effectDurationMs: anomalyState.effectDurationMs,
    nextAt: anomalyState.nextAt
  };
}

function broadcastSnapshots(serverTimeMs) {
  const roomIds = Object.keys(rooms);
  for (let i = 0; i < roomIds.length; i += 1) {
    const roomState = rooms[roomIds[i]];
    withRoomState(roomState, () => {
      const playerIds = getRoomPlayerIds(roomState);

      for (let j = 0; j < playerIds.length; j += 1) {
        const playerId = playerIds[j];
        const player = players[playerId];
        if (
          !player ||
          player.authenticated !== true ||
          player.socket.readyState !== WebSocket.OPEN
        ) {
          continue;
        }

        const snapshotPlayers = buildSnapshot(serverTimeMs, player);
        const snapshotBonuses = buildBonusesSnapshot(player);
        const snapshotResources = buildResourcesSnapshot(player);
        const snapshotAsteroids = buildAsteroidsSnapshot(serverTimeMs, player);
        const snapshotProjectiles = buildProjectilesSnapshot(serverTimeMs, player);
        const snapshotHotspots = buildHotspotsSnapshot(serverTimeMs, player);
        const snapshotEffectPickups = buildEffectPickupsSnapshot(serverTimeMs, player);
        const snapshotComet = buildCometSnapshot(serverTimeMs, player);
        const snapshotAnomaly = buildAnomalySnapshot(serverTimeMs, player);
        const profileSnapshot = getPersistentProfileForPlayer(player)
          ? buildProfileSnapshot(getPersistentProfileForPlayer(player))
          : null;
        const basesSnapshot = buildBasesSnapshot(player);

        player.socket.send(
          JSON.stringify({
            type: "snapshot",
            t: serverTimeMs,
            roomId: roomState.id,
            room: buildRoomSummary(roomState),
            profile: profileSnapshot,
            bases: basesSnapshot,
            you: playerId,
            players: snapshotPlayers,
            bonuses: snapshotBonuses,
            resources: snapshotResources,
            asteroids: snapshotAsteroids,
            projectiles: snapshotProjectiles,
            hotspots: snapshotHotspots,
            effectPickups: snapshotEffectPickups,
            comet: snapshotComet,
            anomaly: snapshotAnomaly
          })
        );
      }
    });
  }
}

function tickSimulation() {
  const now = Date.now();
  const dt = Math.min((now - lastTickAt) / 1000, 0.1);
  lastTickAt = now;
  const roomIds = Object.keys(rooms);

  for (let i = 0; i < roomIds.length; i += 1) {
    const roomState = rooms[roomIds[i]];
    withRoomState(roomState, () => {
      getActiveCellKeys(now);
      updateHotspots(now);
      maybeSpawnBonuses(now);
      updateCometEvent(now);
      updateAnomalyEvent(now);
      updateEffectPickups(now);
      updateAsteroids(now, dt);
      updateProjectiles(now, dt);
      updateResourceEchoes(now);
      updateBonusDrift(dt);
      cleanupInactiveBonuses(now);
      cleanupDormantCells(now);

      const playerIds = getRoomPlayerIds(roomState);
      for (let j = 0; j < playerIds.length; j += 1) {
        simulatePlayer(players[playerIds[j]], dt, now);
      }
      applyStationImpacts(now);
      applyShipCollisions(now);
    });
  }

  flushPersistentStoresIfNeeded(now);
  broadcastSnapshots(now);
}

getPublicRoom(lastTickAt);

process.on("SIGINT", () => {
  flushPersistentStoresIfNeeded(Date.now(), true);
  process.exit(0);
});

process.on("SIGTERM", () => {
  flushPersistentStoresIfNeeded(Date.now(), true);
  process.exit(0);
});

wss.on("connection", (socket, request) => {
  playerCounter += 1;
  const playerId = `p${playerCounter}`;
  const clientAddress = request.socket.remoteAddress || "unknown";
  const roomState = getPublicRoom();

  const player = clonePlayerState();
  player.id = playerId;
  player.socket = socket;
  player.name = defaultPlayerName(playerId);
  player.shipId = DEFAULT_SHIP_ID;
  players[playerId] = player;

  console.log(
    `[server] client ${playerId} connected from ${clientAddress} awaiting auth`
  );

  socket.send(
    JSON.stringify({
      type: "welcome",
      playerId,
      roomId: roomState.id,
      room: buildRoomSummary(roomState),
      profile: null,
      authRequired: true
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

    const currentPlayer = players[playerId];
    const nowMs = Date.now();

    if (message.type === "auth_register") {
      handleAuthRegister(currentPlayer, message, nowMs);
      return;
    }

    if (message.type === "auth_login") {
      handleAuthLogin(currentPlayer, message, nowMs);
      return;
    }

    if (message.type === "auth_resume") {
      handleAuthResume(currentPlayer, message, nowMs);
      return;
    }

    if (message.type === "auth_reset_password") {
      handleAuthResetPassword(currentPlayer, message, nowMs);
      return;
    }

    if (message.type === "auth_logout") {
      handleAuthLogout(currentPlayer, nowMs);
      return;
    }

    if (currentPlayer.authenticated !== true) {
      sendAuthState(currentPlayer, {
        authenticated: false,
        code: "auth_required",
        message: "Sign in before entering the sector."
      });
      return;
    }

    if (message.type === "input") {
      const nextSeq = Math.max(0, Math.floor(Number(message.seq) || 0));
      if (nextSeq > 0) {
        if (nextSeq < currentPlayer.lastInputSeq) {
          return;
        }
        currentPlayer.lastInputSeq = nextSeq;
        currentPlayer.lastInputClientTimeMs = Math.max(
          0,
          Number(message.clientTimeMs) || 0
        );
      }
      currentPlayer.keys = parseInputKeys(message.keys);
      return;
    }

    if (message.type === "fire") {
      const currentRoom = currentPlayer ? rooms[currentPlayer.roomId] : null;
      if (currentPlayer && currentRoom) {
        withRoomState(currentRoom, () => {
          tryPlayerFire(currentPlayer, nowMs);
        });
      }
      return;
    }

    if (message.type === "party_create") {
      createPartyForPlayer(currentPlayer);
      return;
    }

    if (message.type === "party_join") {
      joinPartyForPlayer(currentPlayer, message.code);
      return;
    }

    if (message.type === "room_create") {
      createPrivateRoomForPlayer(currentPlayer);
      return;
    }

    if (message.type === "room_join") {
      joinPrivateRoomForPlayer(currentPlayer, message.code);
      return;
    }

    if (message.type === "room_leave_public") {
      movePlayerToPublicRoom(currentPlayer);
      return;
    }

    if (message.type === "set_home_base") {
      setPlayerHomeBase(currentPlayer, message.baseId, nowMs);
      return;
    }

    if (message.type === "accept_base_mission") {
      acceptPlayerBaseMission(currentPlayer, nowMs);
      return;
    }

    if (message.type === "teleport_base") {
      teleportPlayerToBase(currentPlayer, message.baseId, nowMs);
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
    const roomId = currentPlayer.roomId;
    flushPersistentStoresIfNeeded(Date.now(), true);
    if (roomId && rooms[roomId]) {
      rooms[roomId].playerIds.delete(playerId);
      if (rooms[roomId].ownerId === playerId) {
        const nextOwner = getRoomPlayerIds(rooms[roomId])[0] || null;
        rooms[roomId].ownerId = nextOwner;
      }
    }
    delete players[playerId];
    if (roomId) {
      removeRoomIfUnused(roomId);
    }
    console.log(`[server] client ${playerId} disconnected`);
  });
});

const tickHandle = setInterval(tickSimulation, TICK_MS);

function shutdownServer() {
  console.log("[server] shutting down...");
  clearInterval(tickHandle);
  wss.close(() => {
    httpServer.close(() => process.exit(0));
  });
}

process.on("SIGINT", shutdownServer);
process.on("SIGTERM", shutdownServer);
