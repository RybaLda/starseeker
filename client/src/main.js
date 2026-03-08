import * as THREE from "three";

const appRoot = document.createElement("div");
appRoot.style.position = "fixed";
appRoot.style.inset = "0";
document.body.style.margin = "0";
document.body.style.background = "#000";
document.body.appendChild(appRoot);

const hudPanel = document.createElement("div");
hudPanel.id = "hud-panel";
hudPanel.style.position = "fixed";
hudPanel.style.top = "12px";
hudPanel.style.left = "12px";
hudPanel.style.padding = "8px 12px";
hudPanel.style.fontFamily = "monospace";
hudPanel.style.fontSize = "12px";
hudPanel.style.lineHeight = "1.45";
hudPanel.style.color = "#d9f7ff";
hudPanel.style.whiteSpace = "pre";
hudPanel.style.background = "rgba(12, 23, 34, 0.72)";
hudPanel.style.border = "1px solid rgba(130, 182, 225, 0.45)";
hudPanel.style.borderRadius = "6px";
hudPanel.style.zIndex = "10";
document.body.appendChild(hudPanel);

const playersPanel = document.createElement("div");
playersPanel.id = "players-panel";
playersPanel.style.position = "fixed";
playersPanel.style.top = "12px";
playersPanel.style.right = "12px";
playersPanel.style.padding = "8px 12px";
playersPanel.style.fontFamily = "monospace";
playersPanel.style.fontSize = "11px";
playersPanel.style.lineHeight = "1.4";
playersPanel.style.color = "#f3f6ff";
playersPanel.style.whiteSpace = "pre";
playersPanel.style.background = "rgba(12, 23, 34, 0.72)";
playersPanel.style.border = "1px solid rgba(130, 182, 225, 0.45)";
playersPanel.style.borderRadius = "6px";
playersPanel.style.zIndex = "10";
document.body.appendChild(playersPanel);

const partyPanel = document.createElement("div");
partyPanel.id = "party-panel";
partyPanel.style.position = "fixed";
partyPanel.style.top = "12px";
partyPanel.style.left = "50%";
partyPanel.style.transform = "translateX(-50%)";
partyPanel.style.padding = "8px 10px";
partyPanel.style.fontFamily = "monospace";
partyPanel.style.fontSize = "11px";
partyPanel.style.lineHeight = "1.35";
partyPanel.style.color = "#eef7ff";
partyPanel.style.background = "rgba(12, 23, 34, 0.76)";
partyPanel.style.border = "1px solid rgba(130, 182, 225, 0.45)";
partyPanel.style.borderRadius = "8px";
partyPanel.style.zIndex = "12";
partyPanel.style.minWidth = "280px";
partyPanel.style.backdropFilter = "blur(4px)";

const partyHeader = document.createElement("div");
partyHeader.textContent = "Party";
partyHeader.style.fontSize = "11px";
partyHeader.style.letterSpacing = "0.08em";
partyHeader.style.textTransform = "uppercase";
partyHeader.style.color = "#9bc3e2";

const partyCodeLabel = document.createElement("div");
partyCodeLabel.style.marginTop = "4px";
partyCodeLabel.style.color = "#d9f7ff";

const partyControls = document.createElement("div");
partyControls.style.display = "flex";
partyControls.style.alignItems = "center";
partyControls.style.gap = "6px";
partyControls.style.marginTop = "8px";

function stylePartyButton(button) {
  button.style.padding = "5px 8px";
  button.style.borderRadius = "6px";
  button.style.border = "1px solid rgba(130, 182, 225, 0.45)";
  button.style.background = "rgba(26, 49, 68, 0.88)";
  button.style.color = "#d9f7ff";
  button.style.fontFamily = "monospace";
  button.style.fontSize = "11px";
  button.style.cursor = "pointer";
}

const createPartyButton = document.createElement("button");
createPartyButton.type = "button";
createPartyButton.textContent = "Create";
stylePartyButton(createPartyButton);

const joinPartyInput = document.createElement("input");
joinPartyInput.type = "text";
joinPartyInput.placeholder = "Party code";
joinPartyInput.maxLength = 6;
joinPartyInput.autocapitalize = "characters";
joinPartyInput.autocomplete = "off";
joinPartyInput.spellcheck = false;
joinPartyInput.style.flex = "1";
joinPartyInput.style.minWidth = "0";
joinPartyInput.style.padding = "5px 8px";
joinPartyInput.style.borderRadius = "6px";
joinPartyInput.style.border = "1px solid rgba(130, 182, 225, 0.35)";
joinPartyInput.style.background = "rgba(9, 18, 28, 0.88)";
joinPartyInput.style.color = "#f3f6ff";
joinPartyInput.style.fontFamily = "monospace";
joinPartyInput.style.fontSize = "11px";

const joinPartyButton = document.createElement("button");
joinPartyButton.type = "button";
joinPartyButton.textContent = "Join";
stylePartyButton(joinPartyButton);

partyControls.append(createPartyButton, joinPartyInput, joinPartyButton);

const partyStatus = document.createElement("div");
partyStatus.style.marginTop = "6px";
partyStatus.style.minHeight = "15px";
partyStatus.style.color = "#9bc3e2";

partyPanel.append(partyHeader, partyCodeLabel, partyControls, partyStatus);
document.body.appendChild(partyPanel);

const controlsHint = document.createElement("div");
controlsHint.id = "controls-hint";
controlsHint.textContent =
  "W/S thrust  A/D yaw  Arrows pitch  Q/E roll  Shift boost  Space brake";
controlsHint.style.position = "fixed";
controlsHint.style.left = "12px";
controlsHint.style.bottom = "12px";
controlsHint.style.padding = "6px 10px";
controlsHint.style.fontFamily = "monospace";
controlsHint.style.fontSize = "11px";
controlsHint.style.color = "#9bc3e2";
controlsHint.style.background = "rgba(12, 23, 34, 0.62)";
controlsHint.style.border = "1px solid rgba(130, 182, 225, 0.35)";
controlsHint.style.borderRadius = "6px";
controlsHint.style.zIndex = "10";
document.body.appendChild(controlsHint);

const homeMarker = document.createElement("div");
homeMarker.id = "home-marker";
homeMarker.style.position = "fixed";
homeMarker.style.display = "none";
homeMarker.style.transform = "translate(-50%, -50%)";
homeMarker.style.padding = "4px 8px";
homeMarker.style.border = "1px solid rgba(140, 204, 255, 0.65)";
homeMarker.style.borderRadius = "8px";
homeMarker.style.background = "rgba(11, 23, 34, 0.8)";
homeMarker.style.color = "#bce9ff";
homeMarker.style.pointerEvents = "none";
homeMarker.style.fontFamily = "monospace";
homeMarker.style.fontSize = "11px";
homeMarker.style.lineHeight = "1.2";
homeMarker.style.zIndex = "11";

const homeArrow = document.createElement("div");
homeArrow.textContent = "▲";
homeArrow.style.fontSize = "13px";
homeArrow.style.textAlign = "center";
homeArrow.style.transformOrigin = "50% 50%";

const homeLabel = document.createElement("div");
homeLabel.textContent = "HOME";
homeLabel.style.marginTop = "2px";
homeLabel.style.textAlign = "center";
homeMarker.append(homeArrow, homeLabel);
document.body.appendChild(homeMarker);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 1);
appRoot.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  70,
  window.innerWidth / window.innerHeight,
  0.1,
  1200
);
camera.position.set(0, 2.4, 10);

const keyLight = new THREE.DirectionalLight(0xd7e9ff, 0.82);
keyLight.position.set(4, 6, 2);
scene.add(keyLight);

const fillLight = new THREE.HemisphereLight(0x5b7ca0, 0x08111a, 0.56);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0x7dbaff, 0.28);
rimLight.position.set(-5, 2, -4);
scene.add(rimLight);

const station = new THREE.Group();

const stationCore = new THREE.Mesh(
  new THREE.CylinderGeometry(1.2, 1.2, 1.8, 8),
  new THREE.MeshStandardMaterial({
    color: 0x3a7fab,
    flatShading: true
  })
);
stationCore.position.y = 0.9;
station.add(stationCore);

const stationRing = new THREE.Mesh(
  new THREE.TorusGeometry(2.6, 0.16, 10, 28),
  new THREE.MeshStandardMaterial({
    color: 0x25465f,
    flatShading: true
  })
);
stationRing.rotation.x = Math.PI / 2;
stationRing.position.y = 1.1;
station.add(stationRing);

const stationBeacon = new THREE.Mesh(
  new THREE.ConeGeometry(0.3, 0.8, 6),
  new THREE.MeshStandardMaterial({
    color: 0x8cd6ff,
    flatShading: true
  })
);
stationBeacon.position.y = 2.2;
station.add(stationBeacon);
scene.add(station);

const DEPOSIT_POINT = new THREE.Vector3(0, 1.2, 0);
const DEPOSIT_RADIUS = 4.2;
const BONUS_PICKUP_RADIUS = 1.5;
const MAGNET_PICKUP_RADIUS = 5.25;
const depositZone = new THREE.Mesh(
  new THREE.RingGeometry(DEPOSIT_RADIUS - 0.26, DEPOSIT_RADIUS + 0.26, 56),
  new THREE.MeshBasicMaterial({
    color: 0x67e3ff,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide
  })
);
depositZone.position.copy(DEPOSIT_POINT);
depositZone.rotation.x = -Math.PI / 2;
scene.add(depositZone);

const ship = new THREE.Group();

const shipBody = new THREE.Mesh(
  new THREE.BoxGeometry(0.8, 0.32, 1.7),
  new THREE.MeshStandardMaterial({
    color: 0x78beff,
    flatShading: true
  })
);
ship.add(shipBody);

const shipCockpit = new THREE.Mesh(
  new THREE.BoxGeometry(0.45, 0.2, 0.55),
  new THREE.MeshStandardMaterial({
    color: 0xc8eeff,
    flatShading: true
  })
);
shipCockpit.position.set(0, 0.2, 0.2);
ship.add(shipCockpit);

const leftWing = new THREE.Mesh(
  new THREE.BoxGeometry(1.2, 0.05, 0.45),
  new THREE.MeshStandardMaterial({
    color: 0x3a86c9,
    flatShading: true
  })
);
leftWing.position.set(-0.75, -0.02, 0);
ship.add(leftWing);

const rightWing = leftWing.clone();
rightWing.position.x = 0.75;
ship.add(rightWing);

ship.position.set(0, 1.2, 14);
ship.quaternion.set(0, 0, 0, 1);

const magnetRangeIndicator = new THREE.Mesh(
  new THREE.RingGeometry(
    MAGNET_PICKUP_RADIUS - 0.12,
    MAGNET_PICKUP_RADIUS + 0.12,
    64
  ),
  new THREE.MeshBasicMaterial({
    color: 0x8cf783,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false
  })
);
magnetRangeIndicator.rotation.x = -Math.PI / 2;
magnetRangeIndicator.position.y = -0.18;
magnetRangeIndicator.visible = false;
ship.add(magnetRangeIndicator);

scene.add(ship);

const bonusGroup = new THREE.Group();
scene.add(bonusGroup);
const effectPickupGroup = new THREE.Group();
scene.add(effectPickupGroup);
const hotspotGroup = new THREE.Group();
scene.add(hotspotGroup);
const anomalyGroup = new THREE.Group();
scene.add(anomalyGroup);

const EFFECT_TYPE_LABEL = {
  turbo: "Turbo",
  shield: "Shield",
  magnet: "Magnet",
  ping: "Ping",
  jammer: "Jammer"
};

const EFFECT_COLORS = {
  turbo: { core: 0xff8f4a, ring: 0xffc48d },
  shield: { core: 0x6ebcff, ring: 0xbee0ff },
  magnet: { core: 0x8cf783, ring: 0xcafec0 },
  ping: { core: 0xf9f07a, ring: 0xfff7b8 },
  jammer: { core: 0xd58cff, ring: 0xe6c2ff }
};

function createBonusMesh(source = "ambient") {
  const isComet = source === "comet";
  const bonusMesh = new THREE.Group();

  const bonusCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(isComet ? 0.43 : 0.36, 0),
    new THREE.MeshStandardMaterial({
      color: isComet ? 0x7abfff : 0xf4cb6a,
      emissive: isComet ? 0x0e2e58 : 0x392706,
      emissiveIntensity: isComet ? 0.75 : 0.6,
      flatShading: true
    })
  );
  bonusMesh.add(bonusCore);

  const bonusRing = new THREE.Mesh(
    new THREE.TorusGeometry(isComet ? 0.62 : 0.52, isComet ? 0.052 : 0.045, 8, 18),
    new THREE.MeshBasicMaterial({
      color: isComet ? 0xb5e6ff : 0xffe9b3,
      transparent: true,
      opacity: isComet ? 0.58 : 0.45
    })
  );
  bonusRing.rotation.x = Math.PI / 2;
  bonusMesh.add(bonusRing);

  bonusMesh.userData.source = source;
  bonusMesh.userData.core = bonusCore;
  bonusMesh.userData.ring = bonusRing;

  return bonusMesh;
}

function createEffectPickupMesh(effectType) {
  const colors = EFFECT_COLORS[effectType] || EFFECT_COLORS.turbo;
  const pickupMesh = new THREE.Group();

  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.32, 0),
    new THREE.MeshStandardMaterial({
      color: colors.core,
      emissive: colors.core,
      emissiveIntensity: 0.45,
      flatShading: true
    })
  );
  pickupMesh.add(core);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.56, 0.055, 8, 22),
    new THREE.MeshBasicMaterial({
      color: colors.ring,
      transparent: true,
      opacity: 0.42
    })
  );
  ring.rotation.x = Math.PI / 2;
  pickupMesh.add(ring);

  pickupMesh.userData.core = core;
  pickupMesh.userData.ring = ring;
  pickupMesh.userData.effectType = effectType;
  return pickupMesh;
}

function createHotspotMesh() {
  const hotspotMesh = new THREE.Group();

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.93, 1.07, 52),
    new THREE.MeshBasicMaterial({
      color: 0x3b7ec2,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ring.rotation.x = -Math.PI / 2;
  hotspotMesh.add(ring);

  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 6, 6),
    new THREE.MeshBasicMaterial({
      color: 0x8ec3ff,
      transparent: true,
      opacity: 0.45
    })
  );
  center.position.y = 0.02;
  hotspotMesh.add(center);

  hotspotMesh.userData.ring = ring;
  hotspotMesh.userData.center = center;
  return hotspotMesh;
}

function createAnomalyMesh() {
  const anomalyMesh = new THREE.Group();

  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.82, 0),
    new THREE.MeshStandardMaterial({
      color: 0xa67bff,
      emissive: 0x2e1a57,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.8,
      flatShading: true
    })
  );
  anomalyMesh.add(shell);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(3.1, 3.35, 56),
    new THREE.MeshBasicMaterial({
      color: 0xb79eff,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ring.rotation.x = -Math.PI / 2;
  anomalyMesh.add(ring);

  anomalyMesh.userData.shell = shell;
  anomalyMesh.userData.ring = ring;
  return anomalyMesh;
}

function createRemoteShipMesh() {
  const remoteShip = new THREE.Group();
  const materials = [];

  const remoteBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.32, 1.7),
    new THREE.MeshStandardMaterial({
      color: 0xffa85b,
      flatShading: true
    })
  );
  materials.push(remoteBody.material);
  remoteShip.add(remoteBody);

  const remoteCockpit = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.2, 0.55),
    new THREE.MeshStandardMaterial({
      color: 0xffddb9,
      flatShading: true
    })
  );
  materials.push(remoteCockpit.material);
  remoteCockpit.position.set(0, 0.2, 0.2);
  remoteShip.add(remoteCockpit);

  const remoteLeftWing = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.05, 0.45),
    new THREE.MeshStandardMaterial({
      color: 0xd97d34,
      flatShading: true
    })
  );
  materials.push(remoteLeftWing.material);
  remoteLeftWing.position.set(-0.75, -0.02, 0);
  remoteShip.add(remoteLeftWing);

  const remoteRightWing = remoteLeftWing.clone();
  remoteRightWing.position.x = 0.75;
  materials.push(remoteRightWing.material);
  remoteShip.add(remoteRightWing);

  remoteShip.userData.materials = materials;
  return remoteShip;
}

const HOME_POINT = DEPOSIT_POINT.clone();
const HOME_MARKER_RADIUS = 10000;
const projectedHome = new THREE.Vector3();

function wrapToSpan(value, span, halfSpan) {
  return ((((value + halfSpan) % span) + span) % span) - halfSpan;
}

function createStarLayer({ count, span, size, color, opacity, parallax }) {
  const base = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const index = i * 3;
    base[index] = (Math.random() - 0.5) * span;
    base[index + 1] = (Math.random() - 0.5) * span;
    base[index + 2] = (Math.random() - 0.5) * span;
    positions[index] = base[index];
    positions[index + 1] = base[index + 1];
    positions[index + 2] = base[index + 2];
  }

  const geometry = new THREE.BufferGeometry();
  const attribute = new THREE.BufferAttribute(positions, 3);
  geometry.setAttribute("position", attribute);

  const material = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity,
    depthWrite: false,
    sizeAttenuation: true
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  return {
    points,
    attribute,
    base,
    positions,
    span,
    halfSpan: span / 2,
    parallax
  };
}

const starLayers = [
  createStarLayer({
    count: 1800,
    span: 420,
    size: 0.16,
    color: 0x87b9dd,
    opacity: 0.45,
    parallax: 0.2
  }),
  createStarLayer({
    count: 1300,
    span: 310,
    size: 0.18,
    color: 0xa8d8f6,
    opacity: 0.65,
    parallax: 0.45
  }),
  createStarLayer({
    count: 900,
    span: 220,
    size: 0.22,
    color: 0xd5f1ff,
    opacity: 0.85,
    parallax: 0.82
  })
];

function updateStarLayers(anchor) {
  for (let layerIndex = 0; layerIndex < starLayers.length; layerIndex += 1) {
    const layer = starLayers[layerIndex];
    const shiftX = -anchor.x * layer.parallax;
    const shiftY = -anchor.y * layer.parallax;
    const shiftZ = -anchor.z * layer.parallax;

    for (let i = 0; i < layer.positions.length; i += 3) {
      layer.positions[i] = wrapToSpan(
        layer.base[i] + shiftX,
        layer.span,
        layer.halfSpan
      );
      layer.positions[i + 1] = wrapToSpan(
        layer.base[i + 1] + shiftY,
        layer.span,
        layer.halfSpan
      );
      layer.positions[i + 2] = wrapToSpan(
        layer.base[i + 2] + shiftZ,
        layer.span,
        layer.halfSpan
      );
    }

    layer.attribute.needsUpdate = true;
    layer.points.position.copy(anchor);
  }
}

const flightState = {
  cargo: 0,
  score: 0,
  serverConnected: false,
  playerId: null,
  partyCode: null,
  partyRole: "solo",
  partyLeaderId: null,
  partyStatusText: "Create a code or join a friend.",
  partyStatusTone: "neutral",
  cometActive: false,
  cometRemainingMs: 0,
  anomalyActive: false,
  anomalyTtlMs: 0,
  activeEffects: [],
  pingTargetBonusIds: new Set()
};
const playerStatsById = new Map();

const INTERPOLATION_DELAY_MS = 100;
const SNAPSHOT_BUFFER_SIZE = 5;
const snapshotBuffer = [];
const REMOTE_INTERPOLATION_DELAY_MS = 130;
const REMOTE_BUFFER_SIZE = 5;
const remotePlayers = new Map();
const bonusVisuals = new Map();
const effectPickupVisuals = new Map();
const hotspotVisuals = new Map();
let anomalyVisual = null;
let anomalyPulseSeed = Math.random() * Math.PI * 2;
let anomalyBaseY = 0;

const serverVelocity = new THREE.Vector3(0, 0, 0);
const localForward = new THREE.Vector3(0, 0, -1);
const forwardVector = new THREE.Vector3();
const cameraOffset = new THREE.Vector3();
const cameraTargetPosition = new THREE.Vector3();
const cameraLookTarget = new THREE.Vector3();
const orientationEuler = new THREE.Euler(0, 0, 0, "YXZ");
const interpolationPosition = new THREE.Vector3();
const interpolationVelocity = new THREE.Vector3();
const interpolationQuaternion = new THREE.Quaternion();
const remoteInterpolationPosition = new THREE.Vector3();
const remoteInterpolationVelocity = new THREE.Vector3();
const remoteInterpolationQuaternion = new THREE.Quaternion();

const inputKeys = {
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
};

const physicalPressed = {
  KeyW: false,
  KeyS: false,
  KeyA: false,
  KeyD: false,
  KeyQ: false,
  KeyE: false,
  ArrowUp: false,
  ArrowDown: false,
  ShiftLeft: false,
  ShiftRight: false,
  Space: false
};

const controlKeyCodes = Object.keys(physicalPressed);

function parseEffects(rawEffects) {
  const effects = Array.isArray(rawEffects) ? rawEffects : [];
  const parsed = [];
  for (let i = 0; i < effects.length; i += 1) {
    const effect = effects[i] || {};
    if (typeof effect.type !== "string") {
      continue;
    }
    parsed.push({
      type: effect.type,
      source: typeof effect.source === "string" ? effect.source : "unknown",
      remainingMs: Math.max(0, Number(effect.remainingMs) || 0),
      data:
        effect.data && typeof effect.data === "object" ? effect.data : null
    });
  }
  parsed.sort((left, right) => left.remainingMs - right.remainingMs);
  return parsed;
}

function summarizeEffects(effects) {
  if (!effects || effects.length === 0) {
    return "none";
  }
  const labels = [];
  for (let i = 0; i < effects.length; i += 1) {
    const effect = effects[i];
    const label = EFFECT_TYPE_LABEL[effect.type] || effect.type;
    labels.push(`${label}(${Math.ceil(effect.remainingMs / 1000)}s)`);
  }
  return labels.join(", ");
}

function hasEffect(effects, type) {
  for (let i = 0; i < effects.length; i += 1) {
    if (effects[i].type === type) {
      return true;
    }
  }
  return false;
}

function getEffect(effects, type) {
  for (let i = 0; i < effects.length; i += 1) {
    if (effects[i].type === type) {
      return effects[i];
    }
  }
  return null;
}

function clearMovementInputs() {
  for (let i = 0; i < controlKeyCodes.length; i += 1) {
    physicalPressed[controlKeyCodes[i]] = false;
  }
  if (recomputeInputState()) {
    sendInputState();
  }
}

function updatePartyPanel() {
  const codeText = flightState.partyCode || "none";
  const roleText =
    flightState.partyRole === "leader"
      ? "leader"
      : flightState.partyRole === "member"
        ? `member of ${flightState.partyLeaderId || "party"}`
        : "solo";
  partyCodeLabel.textContent = `Code: ${codeText}  Role: ${roleText}`;

  if (flightState.partyStatusTone === "error") {
    partyStatus.style.color = "#ffb6b6";
  } else if (flightState.partyStatusTone === "success") {
    partyStatus.style.color = "#bff7c1";
  } else {
    partyStatus.style.color = "#9bc3e2";
  }
  partyStatus.textContent = flightState.partyStatusText;
}

function updateHud() {
  const serverStatus = flightState.serverConnected
    ? "connected"
    : "disconnected";
  orientationEuler.setFromQuaternion(ship.quaternion, "YXZ");
  const pitchDeg = THREE.MathUtils.radToDeg(orientationEuler.x);
  const rollDeg = THREE.MathUtils.radToDeg(orientationEuler.z);
  const magnetEffect = getEffect(flightState.activeEffects, "magnet");
  const pickupRadius =
    Number(magnetEffect?.data?.pickupRadius) ||
    (magnetEffect ? MAGNET_PICKUP_RADIUS : BONUS_PICKUP_RADIUS);
  hudPanel.textContent = [
    `Speed: ${serverVelocity.length().toFixed(1)}`,
    `Cargo: ${flightState.cargo}`,
    `Score: ${flightState.score}`,
    `Pickup: ${pickupRadius.toFixed(1)}u${magnetEffect ? " magnet" : ""}`,
    `Pitch: ${pitchDeg.toFixed(1)} deg`,
    `Roll: ${rollDeg.toFixed(1)} deg`,
    `Comet: ${
      flightState.cometActive
        ? `active (${Math.ceil(flightState.cometRemainingMs / 1000)}s)`
        : "idle"
    }`,
    `Anomaly: ${
      flightState.anomalyActive
        ? `active (${Math.ceil(flightState.anomalyTtlMs / 1000)}s)`
        : "idle"
    }`,
    `Effects: ${summarizeEffects(flightState.activeEffects)}`,
    `Server: ${serverStatus}`
  ].join("\n");
}

function updatePlayersPanel() {
  const sortedIds = Array.from(playerStatsById.keys()).sort();
  if (sortedIds.length === 0) {
    playersPanel.textContent = "Players\nwaiting for snapshot...";
    return;
  }

  const lines = ["Players"];
  for (let i = 0; i < sortedIds.length; i += 1) {
    const id = sortedIds[i];
    const stats = playerStatsById.get(id);
    const youLabel = stats.isYou ? " (you)" : "";
    const effectLabel =
      stats.effectsSummary && stats.effectsSummary !== "none"
        ? ` E:${stats.effectsSummary}`
        : "";
    lines.push(
      `${id}${youLabel}  C:${stats.cargo}  S:${stats.score}${effectLabel}`
    );
  }

  playersPanel.textContent = lines.join("\n");
}

function updateHomeMarker() {
  const distance = ship.position.distanceTo(HOME_POINT);
  if (distance > HOME_MARKER_RADIUS) {
    homeMarker.style.display = "none";
    return;
  }

  projectedHome.copy(HOME_POINT).project(camera);
  if (
    !Number.isFinite(projectedHome.x) ||
    !Number.isFinite(projectedHome.y) ||
    !Number.isFinite(projectedHome.z)
  ) {
    homeMarker.style.display = "none";
    return;
  }

  let markerX = projectedHome.x;
  let markerY = projectedHome.y;
  if (projectedHome.z < 0) {
    markerX = -markerX;
    markerY = -markerY;
  }

  const marginX = 0.9;
  const marginY = 0.82;
  const offscreen =
    projectedHome.z <= 0 ||
    projectedHome.z >= 1 ||
    Math.abs(markerX) > marginX ||
    Math.abs(markerY) > marginY;

  if (offscreen) {
    const absX = Math.abs(markerX) || 0.0001;
    const absY = Math.abs(markerY) || 0.0001;
    const edgeScale = Math.min(marginX / absX, marginY / absY);
    markerX *= edgeScale;
    markerY *= edgeScale;

    const angleRad = Math.atan2(markerY, markerX);
    homeArrow.textContent = "▲";
    homeArrow.style.transform = `rotate(${angleRad + Math.PI / 2}rad)`;
  } else {
    homeArrow.textContent = "◆";
    homeArrow.style.transform = "none";
  }

  const screenX = (markerX * 0.5 + 0.5) * window.innerWidth;
  const screenY = (-markerY * 0.5 + 0.5) * window.innerHeight;
  homeMarker.style.left = `${screenX}px`;
  homeMarker.style.top = `${screenY}px`;
  homeLabel.textContent = `HOME ${Math.round(distance)}u`;
  homeMarker.style.display = "block";
}

function updateServerStatus(connected) {
  flightState.serverConnected = connected;
}

let socket;

function sendInputState() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    return;
  }

  socket.send(
    JSON.stringify({
      type: "input",
      keys: inputKeys
    })
  );
}

function parseSnapshotPlayerState(snapshotTime, playerState) {
  const pos = playerState?.pos || {};
  const quat = playerState?.quat || {};
  const vel = playerState?.vel || {};

  const parsedQuat = new THREE.Quaternion(
    Number(quat.x) || 0,
    Number(quat.y) || 0,
    Number(quat.z) || 0,
    Number(quat.w) || 1
  );
  parsedQuat.normalize();

  return {
    t: snapshotTime,
    pos: new THREE.Vector3(
      Number(pos.x) || 0,
      Number(pos.y) || 0,
      Number(pos.z) || 0
    ),
    quat: parsedQuat,
    vel: new THREE.Vector3(
      Number(vel.x) || 0,
      Number(vel.y) || 0,
      Number(vel.z) || 0
    )
  };
}

function pushStateToBuffer(buffer, maxSize, snapshotTime, playerState) {
  const parsedState = parseSnapshotPlayerState(snapshotTime, playerState);
  const lastSnapshot = buffer[buffer.length - 1];

  if (lastSnapshot && parsedState.t < lastSnapshot.t) {
    buffer.push(parsedState);
    buffer.sort((left, right) => left.t - right.t);
  } else if (lastSnapshot && parsedState.t === lastSnapshot.t) {
    buffer[buffer.length - 1] = parsedState;
  } else {
    buffer.push(parsedState);
  }

  while (buffer.length > maxSize) {
    buffer.shift();
  }
}

function sampleStateFromBuffer(buffer, renderTime, outPos, outQuat, outVel) {
  if (buffer.length === 0) {
    return "empty";
  }

  let fromSnapshot = null;
  let toSnapshot = null;
  for (let i = 0; i < buffer.length - 1; i += 1) {
    const left = buffer[i];
    const right = buffer[i + 1];
    if (left.t <= renderTime && renderTime <= right.t) {
      fromSnapshot = left;
      toSnapshot = right;
      break;
    }
  }

  if (fromSnapshot && toSnapshot) {
    const segment = Math.max(1, toSnapshot.t - fromSnapshot.t);
    const alpha = THREE.MathUtils.clamp(
      (renderTime - fromSnapshot.t) / segment,
      0,
      1
    );
    outPos.copy(fromSnapshot.pos).lerp(toSnapshot.pos, alpha);
    outQuat.copy(fromSnapshot.quat).slerp(toSnapshot.quat, alpha);
    outVel.copy(fromSnapshot.vel).lerp(toSnapshot.vel, alpha);
    outQuat.normalize();
    return "interpolated";
  }

  if (renderTime < buffer[0].t) {
    outPos.copy(buffer[0].pos);
    outQuat.copy(buffer[0].quat);
    outVel.copy(buffer[0].vel);
    outQuat.normalize();
    return "catchup";
  }

  const latest = buffer[buffer.length - 1];
  outPos.copy(latest.pos);
  outQuat.copy(latest.quat);
  outVel.copy(latest.vel);
  outQuat.normalize();
  return "catchup";
}

function ensureRemotePlayerState(playerId) {
  let remoteState = remotePlayers.get(playerId);
  if (remoteState) {
    return remoteState;
  }

  const remoteShip = createRemoteShipMesh();
  remoteShip.visible = false;
  scene.add(remoteShip);

  remoteState = {
    ship: remoteShip,
    buffer: [],
    velocity: new THREE.Vector3(0, 0, 0),
    initialized: false,
    jammed: false
  };
  remotePlayers.set(playerId, remoteState);
  return remoteState;
}

function applyRemoteShipAppearance(remoteState) {
  const materials = Array.isArray(remoteState.ship.userData.materials)
    ? remoteState.ship.userData.materials
    : [];
  const jammed = Boolean(remoteState.jammed);
  const opacity = jammed ? 0.16 : 1;

  for (let i = 0; i < materials.length; i += 1) {
    const material = materials[i];
    if (!material) {
      continue;
    }
    material.transparent = jammed;
    material.opacity = opacity;
    material.depthWrite = !jammed;
  }
}

function removeRemotePlayerState(playerId) {
  const remoteState = remotePlayers.get(playerId);
  if (!remoteState) {
    return;
  }

  scene.remove(remoteState.ship);
  remotePlayers.delete(playerId);
}

function clearRemotePlayers() {
  const remoteIds = Array.from(remotePlayers.keys());
  for (let i = 0; i < remoteIds.length; i += 1) {
    removeRemotePlayerState(remoteIds[i]);
  }
}

function clearPlayerStats() {
  playerStatsById.clear();
}

function clearBonusVisuals() {
  const bonusIds = Array.from(bonusVisuals.keys());
  for (let i = 0; i < bonusIds.length; i += 1) {
    const bonusId = bonusIds[i];
    const bonusVisual = bonusVisuals.get(bonusId);
    if (bonusVisual) {
      bonusGroup.remove(bonusVisual.mesh);
    }
    bonusVisuals.delete(bonusId);
  }
}

function clearEffectPickupVisuals() {
  const pickupIds = Array.from(effectPickupVisuals.keys());
  for (let i = 0; i < pickupIds.length; i += 1) {
    const pickupId = pickupIds[i];
    const pickupVisual = effectPickupVisuals.get(pickupId);
    if (pickupVisual) {
      effectPickupGroup.remove(pickupVisual.mesh);
    }
    effectPickupVisuals.delete(pickupId);
  }
}

function clearHotspotVisuals() {
  const hotspotIds = Array.from(hotspotVisuals.keys());
  for (let i = 0; i < hotspotIds.length; i += 1) {
    const hotspotId = hotspotIds[i];
    const hotspotVisual = hotspotVisuals.get(hotspotId);
    if (hotspotVisual) {
      hotspotGroup.remove(hotspotVisual.mesh);
    }
    hotspotVisuals.delete(hotspotId);
  }
}

function clearAnomalyVisual() {
  if (anomalyVisual) {
    anomalyGroup.remove(anomalyVisual);
    anomalyVisual = null;
  }
  anomalyBaseY = 0;
}

function syncBonusesFromSnapshot(bonusesById) {
  const snapshotBonuses = bonusesById || {};
  const seenBonusIds = new Set();
  const bonusIds = Object.keys(snapshotBonuses);

  for (let i = 0; i < bonusIds.length; i += 1) {
    const bonusId = bonusIds[i];
    const bonusState = snapshotBonuses[bonusId] || {};
    if (!bonusState.active) {
      continue;
    }

    const pos = bonusState.pos || {};
    const x = Number(pos.x) || 0;
    const y = Number(pos.y) || 0;
    const z = Number(pos.z) || 0;
    seenBonusIds.add(bonusId);

    let bonusVisual = bonusVisuals.get(bonusId);
    if (!bonusVisual) {
      const source = bonusState.source || "ambient";
      const mesh = createBonusMesh(source);
      bonusGroup.add(mesh);
      bonusVisual = {
        mesh,
        source,
        baseY: y,
        bobPhase: Math.random() * Math.PI * 2,
        spinRate: source === "comet" ? 1.9 : 0.8 + Math.random() * 0.7,
        pingHighlighted: false
      };
      bonusVisuals.set(bonusId, bonusVisual);
    }

    bonusVisual.baseY = y;
    bonusVisual.mesh.position.set(x, y, z);
  }

  const existingBonusIds = Array.from(bonusVisuals.keys());
  for (let i = 0; i < existingBonusIds.length; i += 1) {
    const bonusId = existingBonusIds[i];
    if (seenBonusIds.has(bonusId)) {
      continue;
    }
    const bonusVisual = bonusVisuals.get(bonusId);
    if (bonusVisual) {
      bonusGroup.remove(bonusVisual.mesh);
    }
    bonusVisuals.delete(bonusId);
  }
}

function syncEffectPickupsFromSnapshot(effectPickupsById) {
  const snapshotPickups = effectPickupsById || {};
  const seenPickupIds = new Set();
  const pickupIds = Object.keys(snapshotPickups);

  for (let i = 0; i < pickupIds.length; i += 1) {
    const pickupId = pickupIds[i];
    const pickupState = snapshotPickups[pickupId] || {};
    if (!pickupState.active) {
      continue;
    }

    const pos = pickupState.pos || {};
    const x = Number(pos.x) || 0;
    const y = Number(pos.y) || 0;
    const z = Number(pos.z) || 0;
    const effectType =
      typeof pickupState.type === "string" ? pickupState.type : "turbo";
    seenPickupIds.add(pickupId);

    let pickupVisual = effectPickupVisuals.get(pickupId);
    if (!pickupVisual) {
      const mesh = createEffectPickupMesh(effectType);
      effectPickupGroup.add(mesh);
      pickupVisual = {
        mesh,
        effectType,
        baseY: y,
        phase: Math.random() * Math.PI * 2
      };
      effectPickupVisuals.set(pickupId, pickupVisual);
    }

    pickupVisual.baseY = y;
    pickupVisual.mesh.position.set(x, y, z);
  }

  const existingIds = Array.from(effectPickupVisuals.keys());
  for (let i = 0; i < existingIds.length; i += 1) {
    const pickupId = existingIds[i];
    if (seenPickupIds.has(pickupId)) {
      continue;
    }
    const pickupVisual = effectPickupVisuals.get(pickupId);
    if (pickupVisual) {
      effectPickupGroup.remove(pickupVisual.mesh);
    }
    effectPickupVisuals.delete(pickupId);
  }
}

function updateEffectPickupVisuals(nowMs, dt) {
  const visuals = Array.from(effectPickupVisuals.values());
  for (let i = 0; i < visuals.length; i += 1) {
    const visual = visuals[i];
    const ring = visual.mesh.userData.ring;
    const core = visual.mesh.userData.core;
    const phase = nowMs * 0.004 + visual.phase;
    visual.mesh.rotation.y += dt * 0.9;
    visual.mesh.position.y = visual.baseY + Math.sin(phase) * 0.2;
    if (ring?.material) {
      ring.material.opacity = 0.26 + 0.22 * (0.5 + 0.5 * Math.sin(phase * 1.2));
    }
    if (core?.material) {
      core.material.emissiveIntensity = 0.34 + 0.26 * (0.5 + 0.5 * Math.sin(phase));
    }
  }
}

function updateBonusVisuals(nowMs, dt) {
  const pingTargets = flightState.pingTargetBonusIds;
  const bonusEntries = Array.from(bonusVisuals.entries());
  for (let i = 0; i < bonusEntries.length; i += 1) {
    const [bonusId, visual] = bonusEntries[i];
    const isComet = visual.source === "comet";
    const bobAmplitude = isComet ? 0.12 : 0.2;
    const bobFrequency = isComet ? 0.0044 : 0.003;
    visual.mesh.rotation.y += visual.spinRate * dt;
    visual.mesh.position.y =
      visual.baseY + Math.sin(nowMs * bobFrequency + visual.bobPhase) * bobAmplitude;

    if (isComet) {
      const core = visual.mesh.userData.core;
      const ring = visual.mesh.userData.ring;
      if (core?.material) {
        core.material.emissiveIntensity = 0.68 + 0.2 * Math.sin(nowMs * 0.008);
      }
      if (ring?.material) {
        ring.material.opacity = 0.42 + 0.2 * Math.sin(nowMs * 0.006 + visual.bobPhase);
      }
    }

    const core = visual.mesh.userData.core;
    const ring = visual.mesh.userData.ring;
    const pingHighlighted = pingTargets.has(bonusId);
    visual.pingHighlighted = pingHighlighted;
    if (core?.material && !isComet) {
      core.material.emissiveIntensity = pingHighlighted
        ? 1.05 + 0.22 * Math.sin(nowMs * 0.012 + visual.bobPhase)
        : 0.6;
    }
    if (ring?.material && !isComet) {
      ring.material.opacity = pingHighlighted
        ? 0.74 + 0.18 * Math.sin(nowMs * 0.01 + visual.bobPhase)
        : 0.45;
      ring.material.color.setHex(pingHighlighted ? 0xfff5b5 : 0xffe9b3);
    }
  }
}

function syncHotspotsFromSnapshot(hotspotsById) {
  const snapshotHotspots = hotspotsById || {};
  const seenHotspotIds = new Set();
  const hotspotIds = Object.keys(snapshotHotspots);

  for (let i = 0; i < hotspotIds.length; i += 1) {
    const hotspotId = hotspotIds[i];
    const hotspotState = snapshotHotspots[hotspotId] || {};
    const pos = hotspotState.pos || {};
    const x = Number(pos.x) || 0;
    const y = Number(pos.y) || 0;
    const z = Number(pos.z) || 0;
    const radius = Math.max(1, Number(hotspotState.radius) || 1);
    const ttlMs = Math.max(0, Number(hotspotState.ttlMs) || 0);
    seenHotspotIds.add(hotspotId);

    let hotspotVisual = hotspotVisuals.get(hotspotId);
    if (!hotspotVisual) {
      const mesh = createHotspotMesh();
      hotspotGroup.add(mesh);
      hotspotVisual = {
        mesh,
        ttlMs,
        radius,
        pulseSeed: Math.random() * Math.PI * 2
      };
      hotspotVisuals.set(hotspotId, hotspotVisual);
    }

    hotspotVisual.ttlMs = ttlMs;
    hotspotVisual.radius = radius;
    hotspotVisual.mesh.position.set(x, y + 0.03, z);
  }

  const existingHotspotIds = Array.from(hotspotVisuals.keys());
  for (let i = 0; i < existingHotspotIds.length; i += 1) {
    const hotspotId = existingHotspotIds[i];
    if (seenHotspotIds.has(hotspotId)) {
      continue;
    }
    const hotspotVisual = hotspotVisuals.get(hotspotId);
    if (hotspotVisual) {
      hotspotGroup.remove(hotspotVisual.mesh);
    }
    hotspotVisuals.delete(hotspotId);
  }
}

function updateHotspotVisuals(nowMs) {
  const hotspotStates = Array.from(hotspotVisuals.values());
  for (let i = 0; i < hotspotStates.length; i += 1) {
    const state = hotspotStates[i];
    const mesh = state.mesh;
    const ring = mesh.userData.ring;
    const center = mesh.userData.center;
    const phase = nowMs * 0.0012 + state.pulseSeed;
    const pulse = 0.85 + 0.15 * Math.sin(phase);
    const ttlNorm = Math.min(1, state.ttlMs / 30000);
    if (ring?.material) {
      ring.material.opacity = 0.06 + pulse * (0.07 + ttlNorm * 0.05);
    }
    if (ring) {
      ring.scale.set(state.radius, state.radius, 1);
    }
    if (center?.material) {
      center.material.opacity = 0.25 + pulse * 0.2;
    }
    if (center) {
      center.position.y = 0.08 + 0.05 * Math.sin(nowMs * 0.002 + state.pulseSeed);
    }
  }
}

function syncAnomalyFromSnapshot(anomalyState) {
  const state = anomalyState || {};
  const active = Boolean(state.active);
  const ttlMs = Math.max(0, Number(state.ttlMs) || 0);
  const pos = state.pos || {};

  flightState.anomalyActive = active;
  flightState.anomalyTtlMs = ttlMs;

  if (!active) {
    clearAnomalyVisual();
    return;
  }

  const x = Number(pos.x) || 0;
  const y = Number(pos.y) || 0;
  const z = Number(pos.z) || 0;
  if (!anomalyVisual) {
    anomalyVisual = createAnomalyMesh();
    anomalyGroup.add(anomalyVisual);
    anomalyPulseSeed = Math.random() * Math.PI * 2;
  }
  anomalyBaseY = y;
  anomalyVisual.position.set(x, y, z);
}

function updateAnomalyVisual(nowMs) {
  if (!anomalyVisual) {
    return;
  }

  const shell = anomalyVisual.userData.shell;
  const ring = anomalyVisual.userData.ring;
  const phase = nowMs * 0.0028 + anomalyPulseSeed;
  const pulse = 0.8 + 0.2 * Math.sin(phase);
  anomalyVisual.rotation.y += 0.008;
  anomalyVisual.position.y =
    anomalyBaseY + Math.sin(nowMs * 0.0035 + anomalyPulseSeed) * 0.18;

  if (shell?.material) {
    shell.material.emissiveIntensity = 0.5 + pulse * 0.35;
    shell.material.opacity = 0.65 + pulse * 0.18;
  }

  if (ring?.material) {
    ring.material.opacity = 0.14 + pulse * 0.16;
  }
}

function updateMagnetRangeIndicator(nowMs) {
  const magnetEffect = getEffect(flightState.activeEffects, "magnet");
  if (!magnetEffect) {
    magnetRangeIndicator.visible = false;
    return;
  }

  const pickupRadius =
    Number(magnetEffect.data?.pickupRadius) || MAGNET_PICKUP_RADIUS;
  const pulse = 0.7 + 0.3 * Math.sin(nowMs * 0.009);
  const scale = pickupRadius / MAGNET_PICKUP_RADIUS;
  magnetRangeIndicator.visible = true;
  magnetRangeIndicator.scale.setScalar(scale);
  magnetRangeIndicator.material.opacity = 0.14 + pulse * 0.14;
}

function syncPlayerStatsFromSnapshot(playersById, localPlayerId) {
  const seenIds = new Set();
  const ids = Object.keys(playersById);
  for (let i = 0; i < ids.length; i += 1) {
    const id = ids[i];
    const state = playersById[id] || {};
    const effects = parseEffects(state.effects);
    seenIds.add(id);
    playerStatsById.set(id, {
      cargo: Math.max(0, Number(state.cargo) || 0),
      score: Math.max(0, Number(state.score) || 0),
      isYou: id === localPlayerId,
      effectsSummary: summarizeEffects(effects)
    });
  }

  const existingIds = Array.from(playerStatsById.keys());
  for (let i = 0; i < existingIds.length; i += 1) {
    const id = existingIds[i];
    if (seenIds.has(id)) {
      continue;
    }
    playerStatsById.delete(id);
  }
}

function syncRemotePlayersFromSnapshot(snapshotTime, playersById, localPlayerId) {
  const seenRemoteIds = new Set();
  const playerIds = Object.keys(playersById);

  for (let i = 0; i < playerIds.length; i += 1) {
    const playerId = playerIds[i];
    if (playerId === localPlayerId) {
      continue;
    }

    seenRemoteIds.add(playerId);
    const remoteState = ensureRemotePlayerState(playerId);
    const effects = parseEffects(playersById[playerId]?.effects);
    remoteState.jammed = hasEffect(effects, "jammer");
    pushStateToBuffer(
      remoteState.buffer,
      REMOTE_BUFFER_SIZE,
      snapshotTime,
      playersById[playerId]
    );
  }

  const existingRemoteIds = Array.from(remotePlayers.keys());
  for (let i = 0; i < existingRemoteIds.length; i += 1) {
    const remoteId = existingRemoteIds[i];
    if (seenRemoteIds.has(remoteId)) {
      continue;
    }
    removeRemotePlayerState(remoteId);
  }
}

function applySmoothedSnapshotState(nowMs, dt) {
  const mode = sampleStateFromBuffer(
    snapshotBuffer,
    nowMs - INTERPOLATION_DELAY_MS,
    interpolationPosition,
    interpolationQuaternion,
    interpolationVelocity
  );
  if (mode === "empty") {
    return;
  }

  if (mode === "catchup") {
    const catchupPos = 1 - Math.exp(-16 * dt);
    const catchupRot = 1 - Math.exp(-18 * dt);
    const catchupVel = 1 - Math.exp(-14 * dt);
    ship.position.lerp(interpolationPosition, catchupPos);
    ship.quaternion.slerp(interpolationQuaternion, catchupRot);
    serverVelocity.lerp(interpolationVelocity, catchupVel);
    return;
  }

  ship.position.copy(interpolationPosition);
  ship.quaternion.copy(interpolationQuaternion);
  serverVelocity.copy(interpolationVelocity);
}

function applyRemotePlayersInterpolation(nowMs, dt) {
  const renderTime = nowMs - REMOTE_INTERPOLATION_DELAY_MS;
  const remoteStates = Array.from(remotePlayers.values());

  for (let i = 0; i < remoteStates.length; i += 1) {
    const remoteState = remoteStates[i];
    const mode = sampleStateFromBuffer(
      remoteState.buffer,
      renderTime,
      remoteInterpolationPosition,
      remoteInterpolationQuaternion,
      remoteInterpolationVelocity
    );
    if (mode === "empty") {
      continue;
    }

    applyRemoteShipAppearance(remoteState);

    if (!remoteState.initialized) {
      remoteState.ship.position.copy(remoteInterpolationPosition);
      remoteState.ship.quaternion.copy(remoteInterpolationQuaternion);
      remoteState.velocity.copy(remoteInterpolationVelocity);
      remoteState.ship.visible = true;
      remoteState.initialized = true;
      continue;
    }

    if (mode === "catchup") {
      const catchupPos = 1 - Math.exp(-14 * dt);
      const catchupRot = 1 - Math.exp(-16 * dt);
      const catchupVel = 1 - Math.exp(-12 * dt);
      remoteState.ship.position.lerp(remoteInterpolationPosition, catchupPos);
      remoteState.ship.quaternion.slerp(remoteInterpolationQuaternion, catchupRot);
      remoteState.velocity.lerp(remoteInterpolationVelocity, catchupVel);
      continue;
    }

    remoteState.ship.position.copy(remoteInterpolationPosition);
    remoteState.ship.quaternion.copy(remoteInterpolationQuaternion);
    remoteState.velocity.copy(remoteInterpolationVelocity);
  }
}

function recomputeInputState() {
  const next = {
    w: physicalPressed.KeyW,
    s: physicalPressed.KeyS,
    a: physicalPressed.KeyA,
    d: physicalPressed.KeyD,
    q: physicalPressed.KeyQ,
    e: physicalPressed.KeyE,
    up: physicalPressed.ArrowUp,
    down: physicalPressed.ArrowDown,
    shift: physicalPressed.ShiftLeft || physicalPressed.ShiftRight,
    space: physicalPressed.Space
  };

  let changed = false;
  const inputFields = Object.keys(inputKeys);
  for (let i = 0; i < inputFields.length; i += 1) {
    const field = inputFields[i];
    if (inputKeys[field] === next[field]) {
      continue;
    }

    inputKeys[field] = next[field];
    changed = true;
  }

  return changed;
}

function connectToServer() {
  socket = new WebSocket("ws://localhost:8081");

  socket.addEventListener("open", () => {
    updateServerStatus(true);
    snapshotBuffer.length = 0;
    clearRemotePlayers();
    clearPlayerStats();
    clearBonusVisuals();
    clearEffectPickupVisuals();
    clearHotspotVisuals();
    clearAnomalyVisual();
    flightState.partyCode = null;
    flightState.partyRole = "solo";
    flightState.partyLeaderId = null;
    flightState.partyStatusText = "Connected. Create a code or join a friend.";
    flightState.partyStatusTone = "neutral";
    flightState.cometActive = false;
    flightState.cometRemainingMs = 0;
    flightState.anomalyActive = false;
    flightState.anomalyTtlMs = 0;
    flightState.activeEffects = [];
    flightState.pingTargetBonusIds = new Set();
    updatePartyPanel();
    sendInputState();
  });

  socket.addEventListener("message", (event) => {
    let message;
    try {
      message = JSON.parse(event.data);
    } catch {
      return;
    }

    if (message.type === "welcome") {
      flightState.playerId = message.playerId || null;
      updatePartyPanel();
      return;
    }

    if (message.type === "party_state") {
      flightState.partyCode =
        typeof message.code === "string" ? message.code : null;
      flightState.partyRole =
        typeof message.role === "string" ? message.role : "solo";
      flightState.partyLeaderId =
        typeof message.leaderId === "string" ? message.leaderId : null;
      flightState.partyStatusText =
        typeof message.message === "string" && message.message.length > 0
          ? message.message
          : flightState.partyRole === "leader"
            ? "Party code ready."
            : flightState.partyRole === "member"
              ? "Joined party."
              : "No active party.";
      flightState.partyStatusTone = "success";
      if (flightState.partyRole === "member") {
        snapshotBuffer.length = 0;
        serverVelocity.set(0, 0, 0);
      }
      if (flightState.partyRole !== "solo") {
        joinPartyInput.value = "";
      }
      updatePartyPanel();
      return;
    }

    if (message.type === "party_error") {
      flightState.partyStatusText =
        typeof message.message === "string" && message.message.length > 0
          ? message.message
          : "Party action failed.";
      flightState.partyStatusTone = "error";
      updatePartyPanel();
      return;
    }

    if (message.type === "snapshot") {
      if (typeof message.you === "string") {
        flightState.playerId = message.you;
      }

      const players = message.players || {};
      syncBonusesFromSnapshot(message.bonuses || {});
      syncEffectPickupsFromSnapshot(message.effectPickups || {});
      syncHotspotsFromSnapshot(message.hotspots || {});
      syncAnomalyFromSnapshot(message.anomaly || {});
      const cometState = message.comet || {};
      flightState.cometActive = Boolean(cometState.active);
      flightState.cometRemainingMs = Math.max(
        0,
        Number(cometState.remainingMs) || 0
      );
      syncPlayerStatsFromSnapshot(players, flightState.playerId);
      const myPlayer = players[flightState.playerId];
      if (!myPlayer) {
        return;
      }

      flightState.cargo = Math.max(0, Number(myPlayer.cargo) || 0);
      flightState.score = Math.max(0, Number(myPlayer.score) || 0);
      const effects = parseEffects(myPlayer.effects);
      flightState.activeEffects = effects;
      const pingEffect = effects.find((effect) => effect.type === "ping") || null;
      const pingTargetIds = Array.isArray(pingEffect?.data?.targetBonusIds)
        ? pingEffect.data.targetBonusIds
        : [];
      flightState.pingTargetBonusIds = new Set(pingTargetIds);

      const parsedSnapshotTime = Number(message.t);
      const snapshotTime = Number.isFinite(parsedSnapshotTime)
        ? parsedSnapshotTime
        : Date.now();
      pushStateToBuffer(snapshotBuffer, SNAPSHOT_BUFFER_SIZE, snapshotTime, myPlayer);
      syncRemotePlayersFromSnapshot(snapshotTime, players, flightState.playerId);
    }
  });

  socket.addEventListener("close", () => {
    updateServerStatus(false);
    snapshotBuffer.length = 0;
    clearRemotePlayers();
    clearPlayerStats();
    clearBonusVisuals();
    clearEffectPickupVisuals();
    clearHotspotVisuals();
    clearAnomalyVisual();
    flightState.partyCode = null;
    flightState.partyRole = "solo";
    flightState.partyLeaderId = null;
    flightState.partyStatusText = "Disconnected. Reconnecting...";
    flightState.partyStatusTone = "error";
    flightState.cometActive = false;
    flightState.cometRemainingMs = 0;
    flightState.anomalyActive = false;
    flightState.anomalyTtlMs = 0;
    flightState.activeEffects = [];
    flightState.pingTargetBonusIds = new Set();
    updatePartyPanel();
    window.setTimeout(connectToServer, 1500);
  });

  socket.addEventListener("error", () => {
    updateServerStatus(false);
    flightState.partyStatusText = "Connection error. Retrying...";
    flightState.partyStatusTone = "error";
    updatePartyPanel();
  });
}

function isTextInputFocused() {
  const activeElement = document.activeElement;
  return activeElement === joinPartyInput;
}

function sendPartyCreate() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    flightState.partyStatusText = "Server is disconnected.";
    flightState.partyStatusTone = "error";
    updatePartyPanel();
    return;
  }

  flightState.partyStatusText = "Creating party code...";
  flightState.partyStatusTone = "neutral";
  updatePartyPanel();
  socket.send(JSON.stringify({ type: "party_create" }));
}

function sendPartyJoin() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    flightState.partyStatusText = "Server is disconnected.";
    flightState.partyStatusTone = "error";
    updatePartyPanel();
    return;
  }

  const code = joinPartyInput.value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);
  joinPartyInput.value = code;

  if (code.length !== 6) {
    flightState.partyStatusText = "Enter a 6-character party code.";
    flightState.partyStatusTone = "error";
    updatePartyPanel();
    return;
  }

  flightState.partyStatusText = `Joining ${code}...`;
  flightState.partyStatusTone = "neutral";
  updatePartyPanel();
  socket.send(JSON.stringify({ type: "party_join", code }));
}

createPartyButton.addEventListener("click", () => {
  sendPartyCreate();
});

joinPartyButton.addEventListener("click", () => {
  sendPartyJoin();
});

joinPartyInput.addEventListener("input", () => {
  joinPartyInput.value = joinPartyInput.value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);
});

joinPartyInput.addEventListener("focus", () => {
  clearMovementInputs();
});

joinPartyInput.addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.key === "Enter") {
    event.preventDefault();
    sendPartyJoin();
  }
});

updatePartyPanel();

window.addEventListener("keydown", (event) => {
  if (isTextInputFocused()) {
    return;
  }
  if (!Object.prototype.hasOwnProperty.call(physicalPressed, event.code)) {
    return;
  }

  event.preventDefault();
  if (physicalPressed[event.code] === true) {
    return;
  }

  physicalPressed[event.code] = true;
  if (recomputeInputState()) {
    sendInputState();
  }
});

window.addEventListener("keyup", (event) => {
  if (isTextInputFocused()) {
    return;
  }
  if (!Object.prototype.hasOwnProperty.call(physicalPressed, event.code)) {
    return;
  }

  event.preventDefault();
  if (physicalPressed[event.code] === false) {
    return;
  }

  physicalPressed[event.code] = false;
  if (recomputeInputState()) {
    sendInputState();
  }
});

window.addEventListener("blur", () => {
  let changed = false;
  for (let i = 0; i < controlKeyCodes.length; i += 1) {
    const code = controlKeyCodes[i];
    if (physicalPressed[code] === false) {
      continue;
    }

    physicalPressed[code] = false;
    changed = true;
  }

  if (changed && recomputeInputState()) {
    sendInputState();
  }
});

connectToServer();

const clock = new THREE.Clock();

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const nowMs = Date.now();
  applySmoothedSnapshotState(nowMs, dt);
  applyRemotePlayersInterpolation(nowMs, dt);

  forwardVector.copy(localForward).applyQuaternion(ship.quaternion).normalize();

  cameraOffset.set(0, 2.8, 8.2).applyQuaternion(ship.quaternion);
  cameraTargetPosition.copy(ship.position).add(cameraOffset);
  camera.position.lerp(cameraTargetPosition, 1 - Math.exp(-6.5 * dt));
  cameraLookTarget.copy(ship.position).addScaledVector(forwardVector, 4);
  camera.lookAt(cameraLookTarget);

  station.rotation.y += 0.0026 * dt * 60;
  stationRing.rotation.z += 0.0016 * dt * 60;
  depositZone.material.opacity = 0.26 + 0.12 * Math.sin(nowMs * 0.004);
  updateBonusVisuals(nowMs, dt);
  updateEffectPickupVisuals(nowMs, dt);
  updateHotspotVisuals(nowMs);
  updateAnomalyVisual(nowMs);
  updateMagnetRangeIndicator(nowMs);

  updateStarLayers(camera.position);
  updateHomeMarker();
  updateHud();
  updatePlayersPanel();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
