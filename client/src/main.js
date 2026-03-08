import * as THREE from "three";

const PROFILE_STORAGE_KEY = "starseeker.profile.v1";
const LOCAL_WS_PORT = 8081;
const DEFAULT_WS_PATH = "/ws";
const DEFAULT_PICKUP_RADIUS = 1.5;
const MAGNET_PICKUP_RADIUS = 5.25;
const DEFAULT_SHIP_ID = "scout";
const SHIP_OPTIONS = [
  { id: "scout", label: "Scout" },
  { id: "hauler", label: "Hauler" },
  { id: "interceptor", label: "Interceptor" },
  { id: "prospector", label: "Prospector" }
];
const SHIP_OPTION_MAP = Object.fromEntries(
  SHIP_OPTIONS.map((option) => [option.id, option])
);
const NAMEPLATE_THEMES = {
  self: {
    fill: "rgba(15, 48, 70, 0.88)",
    stroke: "#83dfff",
    text: "#f2fbff",
    accentFill: "#83dfff",
    accentText: "#082033",
    accentLabel: "YOU"
  },
  party: {
    fill: "rgba(17, 56, 37, 0.86)",
    stroke: "#98f0bf",
    text: "#f2fff6",
    accentFill: "#98f0bf",
    accentText: "#0f2a1b",
    accentLabel: "PARTY"
  },
  other: {
    fill: "rgba(17, 24, 34, 0.8)",
    stroke: "#93a8bd",
    text: "#eef3ff",
    accentFill: "#93a8bd",
    accentText: "#16202d",
    accentLabel: ""
  }
};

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
hudPanel.style.display = "none";
hudPanel.style.padding = "7px 10px";
hudPanel.style.fontFamily = "monospace";
hudPanel.style.fontSize = "11px";
hudPanel.style.lineHeight = "1.35";
hudPanel.style.color = "#d9f7ff";
hudPanel.style.whiteSpace = "pre";
hudPanel.style.background = "rgba(9, 18, 28, 0.56)";
hudPanel.style.border = "1px solid rgba(130, 182, 225, 0.28)";
hudPanel.style.borderRadius = "10px";
hudPanel.style.backdropFilter = "blur(6px)";
hudPanel.style.pointerEvents = "none";
hudPanel.style.zIndex = "10";
document.body.appendChild(hudPanel);

const playersPanel = document.createElement("div");
playersPanel.id = "players-panel";
playersPanel.style.position = "fixed";
playersPanel.style.top = "12px";
playersPanel.style.right = "12px";
playersPanel.style.display = "none";
playersPanel.style.maxWidth = "280px";
playersPanel.style.padding = "6px 10px";
playersPanel.style.fontFamily = "monospace";
playersPanel.style.fontSize = "10px";
playersPanel.style.lineHeight = "1.32";
playersPanel.style.color = "#f3f6ff";
playersPanel.style.whiteSpace = "pre";
playersPanel.style.background = "rgba(9, 18, 28, 0.5)";
playersPanel.style.border = "1px solid rgba(130, 182, 225, 0.24)";
playersPanel.style.borderRadius = "10px";
playersPanel.style.backdropFilter = "blur(6px)";
playersPanel.style.pointerEvents = "none";
playersPanel.style.zIndex = "10";
document.body.appendChild(playersPanel);

const partyPanel = document.createElement("div");
partyPanel.id = "party-panel";
partyPanel.style.position = "fixed";
partyPanel.style.top = "12px";
partyPanel.style.left = "50%";
partyPanel.style.transform = "translateX(-50%)";
partyPanel.style.display = "none";
partyPanel.style.padding = "7px 10px";
partyPanel.style.fontFamily = "monospace";
partyPanel.style.fontSize = "10px";
partyPanel.style.lineHeight = "1.3";
partyPanel.style.color = "#eef7ff";
partyPanel.style.background = "rgba(9, 18, 28, 0.56)";
partyPanel.style.border = "1px solid rgba(130, 182, 225, 0.28)";
partyPanel.style.borderRadius = "10px";
partyPanel.style.zIndex = "12";
partyPanel.style.minWidth = "280px";
partyPanel.style.backdropFilter = "blur(6px)";

const preflightOverlay = document.createElement("div");
preflightOverlay.id = "preflight-overlay";
preflightOverlay.style.position = "fixed";
preflightOverlay.style.inset = "0";
preflightOverlay.style.display = "flex";
preflightOverlay.style.alignItems = "center";
preflightOverlay.style.justifyContent = "center";
preflightOverlay.style.padding = "24px";
preflightOverlay.style.background =
  "linear-gradient(180deg, rgba(1, 5, 10, 0.36), rgba(1, 5, 10, 0.58))";
preflightOverlay.style.zIndex = "20";

const preflightCard = document.createElement("div");
preflightCard.style.width = "min(460px, calc(100vw - 48px))";
preflightCard.style.padding = "18px 18px 16px";
preflightCard.style.borderRadius = "18px";
preflightCard.style.border = "1px solid rgba(130, 182, 225, 0.28)";
preflightCard.style.background =
  "linear-gradient(180deg, rgba(10, 19, 30, 0.9), rgba(7, 14, 22, 0.82))";
preflightCard.style.backdropFilter = "blur(10px)";
preflightCard.style.boxShadow = "0 24px 60px rgba(0, 0, 0, 0.32)";

const preflightTitle = document.createElement("div");
preflightTitle.textContent = "Starseeker";
preflightTitle.style.fontFamily = "monospace";
preflightTitle.style.fontSize = "24px";
preflightTitle.style.fontWeight = "700";
preflightTitle.style.color = "#eef7ff";

const preflightSubtitle = document.createElement("div");
preflightSubtitle.textContent =
  "Choose your pilot name and ship before entering the sector.";
preflightSubtitle.style.marginTop = "6px";
preflightSubtitle.style.fontFamily = "monospace";
preflightSubtitle.style.fontSize = "11px";
preflightSubtitle.style.lineHeight = "1.45";
preflightSubtitle.style.color = "#9bc3e2";

const profileHeader = document.createElement("div");
profileHeader.textContent = "Pilot";
profileHeader.style.fontSize = "11px";
profileHeader.style.letterSpacing = "0.08em";
profileHeader.style.textTransform = "uppercase";
profileHeader.style.color = "#9bc3e2";

const profileControls = document.createElement("div");
profileControls.style.display = "grid";
profileControls.style.gridTemplateColumns = "1.2fr 0.9fr";
profileControls.style.gap = "6px";
profileControls.style.marginTop = "8px";

function stylePanelInput(input) {
  input.style.minWidth = "0";
  input.style.padding = "5px 8px";
  input.style.borderRadius = "6px";
  input.style.border = "1px solid rgba(130, 182, 225, 0.35)";
  input.style.background = "rgba(9, 18, 28, 0.88)";
  input.style.color = "#f3f6ff";
  input.style.fontFamily = "monospace";
  input.style.fontSize = "11px";
}

const profileNameInput = document.createElement("input");
profileNameInput.type = "text";
profileNameInput.placeholder = "Pilot name";
profileNameInput.maxLength = 16;
profileNameInput.autocomplete = "nickname";
profileNameInput.spellcheck = false;
stylePanelInput(profileNameInput);

const profileShipSelect = document.createElement("select");
stylePanelInput(profileShipSelect);
for (let i = 0; i < SHIP_OPTIONS.length; i += 1) {
  const option = SHIP_OPTIONS[i];
  const optionElement = document.createElement("option");
  optionElement.value = option.id;
  optionElement.textContent = option.label;
  profileShipSelect.append(optionElement);
}

profileControls.append(profileNameInput, profileShipSelect);

const profileHint = document.createElement("div");
profileHint.style.marginTop = "6px";
profileHint.style.color = "#9bc3e2";
profileHint.style.minHeight = "15px";
profileHint.textContent = "Pilot name and ship lock for this sortie.";

const panelDivider = document.createElement("div");
panelDivider.style.margin = "10px 0 8px";
panelDivider.style.height = "1px";
panelDivider.style.background = "rgba(130, 182, 225, 0.2)";

const partyHeader = document.createElement("div");
partyHeader.textContent = "Party";
partyHeader.style.fontSize = "11px";
partyHeader.style.letterSpacing = "0.08em";
partyHeader.style.textTransform = "uppercase";
partyHeader.style.color = "#9bc3e2";

const hangarButton = document.createElement("button");
hangarButton.type = "button";
hangarButton.textContent = "Rejoin";
stylePartyButton(hangarButton);
hangarButton.style.padding = "4px 8px";
hangarButton.style.fontSize = "10px";

const partyHeaderRow = document.createElement("div");
partyHeaderRow.style.display = "flex";
partyHeaderRow.style.alignItems = "center";
partyHeaderRow.style.justifyContent = "space-between";
partyHeaderRow.style.gap = "8px";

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
stylePanelInput(joinPartyInput);

const joinPartyButton = document.createElement("button");
joinPartyButton.type = "button";
joinPartyButton.textContent = "Join";
stylePartyButton(joinPartyButton);

partyControls.append(createPartyButton, joinPartyInput, joinPartyButton);

const partyStatus = document.createElement("div");
partyStatus.style.marginTop = "6px";
partyStatus.style.minHeight = "15px";
partyStatus.style.color = "#9bc3e2";

const launchButton = document.createElement("button");
launchButton.type = "button";
launchButton.textContent = "Launch";
stylePartyButton(launchButton);
launchButton.style.padding = "7px 12px";
launchButton.style.fontSize = "12px";

const launchStatus = document.createElement("div");
launchStatus.style.marginTop = "8px";
launchStatus.style.minHeight = "16px";
launchStatus.style.fontFamily = "monospace";
launchStatus.style.fontSize = "11px";
launchStatus.style.color = "#9bc3e2";
launchStatus.textContent = "Ready to enter the sector.";

const preflightControlsHint = document.createElement("div");
preflightControlsHint.textContent =
  "W/S thrust  A/D yaw  Arrows pitch  Q/E roll  Shift boost  Space brake";
preflightControlsHint.style.marginTop = "12px";
preflightControlsHint.style.fontFamily = "monospace";
preflightControlsHint.style.fontSize = "10px";
preflightControlsHint.style.lineHeight = "1.45";
preflightControlsHint.style.color = "#7ea3c3";

const preflightActionRow = document.createElement("div");
preflightActionRow.style.display = "flex";
preflightActionRow.style.alignItems = "center";
preflightActionRow.style.justifyContent = "space-between";
preflightActionRow.style.gap = "12px";
preflightActionRow.style.marginTop = "14px";

const preflightActionHint = document.createElement("div");
preflightActionHint.textContent = "Change ship or name on the next sortie.";
preflightActionHint.style.fontFamily = "monospace";
preflightActionHint.style.fontSize = "10px";
preflightActionHint.style.color = "#7ea3c3";

preflightActionRow.append(preflightActionHint, launchButton);
preflightCard.append(
  preflightTitle,
  preflightSubtitle,
  panelDivider,
  profileHeader,
  profileControls,
  profileHint,
  preflightActionRow,
  launchStatus,
  preflightControlsHint
);
preflightOverlay.appendChild(preflightCard);
document.body.appendChild(preflightOverlay);

partyHeaderRow.append(partyHeader, hangarButton);
partyPanel.append(partyHeaderRow, partyCodeLabel, partyControls, partyStatus);
document.body.appendChild(partyPanel);

const controlsHint = document.createElement("div");
controlsHint.id = "controls-hint";
controlsHint.textContent =
  "W/S thrust · A/D yaw · Arrows pitch · Q/E roll · Shift boost · Space brake";
controlsHint.style.position = "fixed";
controlsHint.style.left = "50%";
controlsHint.style.bottom = "12px";
controlsHint.style.transform = "translateX(-50%)";
controlsHint.style.padding = "5px 9px";
controlsHint.style.fontFamily = "monospace";
controlsHint.style.fontSize = "10px";
controlsHint.style.color = "#8fb1ce";
controlsHint.style.background = "rgba(9, 18, 28, 0.38)";
controlsHint.style.border = "1px solid rgba(130, 182, 225, 0.2)";
controlsHint.style.borderRadius = "999px";
controlsHint.style.zIndex = "10";
controlsHint.style.pointerEvents = "none";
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

function sanitizeProfileName(rawName, fallback = "Pilot") {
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
  if (Array.from(filtered).length < 2) {
    return fallback;
  }
  return Array.from(filtered).slice(0, 16).join("");
}

function sanitizeProfileNameDraft(rawName) {
  const normalized = String(rawName || "")
    .normalize("NFKC")
    .replace(/\s+/g, " ");
  let filtered = "";
  const chars = Array.from(normalized);
  for (let i = 0; i < chars.length; i += 1) {
    const char = chars[i];
    if (/[\p{L}\p{N} _-]/u.test(char)) {
      filtered += char;
    }
  }
  return Array.from(filtered.trimStart()).slice(0, 16).join("");
}

function normalizeShipId(shipId) {
  const candidate = String(shipId || "").trim().toLowerCase();
  if (SHIP_OPTION_MAP[candidate]) {
    return candidate;
  }
  return DEFAULT_SHIP_ID;
}

function readStoredProfile() {
  try {
    const rawValue = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!rawValue) {
      return {
        name: "Pilot",
        shipId: DEFAULT_SHIP_ID
      };
    }
    const parsed = JSON.parse(rawValue);
    return {
      name: sanitizeProfileName(parsed?.name, "Pilot"),
      shipId: normalizeShipId(parsed?.shipId)
    };
  } catch {
    return {
      name: "Pilot",
      shipId: DEFAULT_SHIP_ID
    };
  }
}

function persistProfile(profile) {
  try {
    window.localStorage.setItem(
      PROFILE_STORAGE_KEY,
      JSON.stringify({
        name: sanitizeProfileName(profile?.name, "Pilot"),
        shipId: normalizeShipId(profile?.shipId)
      })
    );
  } catch {
    // Ignore storage failures and keep runtime state only.
  }
}

function resolveWebSocketUrl() {
  const envUrl = String(import.meta.env.VITE_WS_URL || "").trim();
  if (envUrl) {
    return envUrl;
  }

  if (import.meta.env.DEV) {
    return `ws://localhost:${LOCAL_WS_PORT}`;
  }

  const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
  return `${wsProtocol}//${window.location.host}${DEFAULT_WS_PATH}`;
}

const preferredProfile = readStoredProfile();
profileNameInput.value = preferredProfile.name;
profileShipSelect.value = preferredProfile.shipId;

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

const stationGlow = createGlowHalo(1.9, 0x69d0ff, 0.08);
stationGlow.position.y = 1.45;
station.add(stationGlow);
scene.add(station);

const DEPOSIT_POINT = new THREE.Vector3(0, 1.2, 0);
const DEPOSIT_RADIUS = 4.2;
const BONUS_PICKUP_RADIUS = DEFAULT_PICKUP_RADIUS;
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

function createFlatShipMaterial(color, emissive = null) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: emissive ?? color,
    emissiveIntensity: emissive ? 0.12 : 0.06,
    flatShading: true
  });
}

function collectShipMaterials(root) {
  const materials = [];
  root.traverse((child) => {
    if (child?.isMesh && child.material) {
      materials.push(child.material);
    }
  });
  return materials;
}

function shipPalette(shipId) {
  switch (shipId) {
    case "hauler":
      return { hull: 0xf3a55c, trim: 0xd97d34, canopy: 0xffdeb3 };
    case "interceptor":
      return { hull: 0xff7f7f, trim: 0xc74848, canopy: 0xffd4d4 };
    case "prospector":
      return { hull: 0x7fd6b3, trim: 0x3ea07f, canopy: 0xd8fff0 };
    case "scout":
    default:
      return { hull: 0x78beff, trim: 0x3a86c9, canopy: 0xc8eeff };
  }
}

function createMesh(geometry, color, emissive = null) {
  return new THREE.Mesh(
    geometry,
    createFlatShipMaterial(color, emissive)
  );
}

function buildShipModel(shipId) {
  const palette = shipPalette(shipId);
  const group = new THREE.Group();

  if (shipId === "hauler") {
    const body = createMesh(new THREE.BoxGeometry(0.92, 0.42, 1.55), palette.hull);
    group.add(body);

    const cockpit = createMesh(
      new THREE.BoxGeometry(0.48, 0.22, 0.48),
      palette.canopy
    );
    cockpit.position.set(0, 0.24, 0.28);
    group.add(cockpit);

    const podGeometry = new THREE.BoxGeometry(0.34, 0.28, 0.88);
    const leftPod = createMesh(podGeometry, palette.trim);
    leftPod.position.set(-0.82, -0.04, -0.04);
    group.add(leftPod);

    const rightPod = createMesh(podGeometry, palette.trim);
    rightPod.position.copy(leftPod.position);
    rightPod.position.x *= -1;
    group.add(rightPod);

    const strutGeometry = new THREE.BoxGeometry(1.62, 0.06, 0.16);
    const strut = createMesh(strutGeometry, palette.trim);
    strut.position.set(0, -0.02, -0.02);
    group.add(strut);

    const fin = createMesh(new THREE.BoxGeometry(0.12, 0.45, 0.42), palette.trim);
    fin.position.set(0, 0.28, -0.52);
    group.add(fin);
  } else if (shipId === "interceptor") {
    const hull = createMesh(new THREE.ConeGeometry(0.34, 1.9, 6), palette.hull);
    hull.rotation.x = Math.PI / 2;
    hull.position.z = -0.1;
    group.add(hull);

    const cockpit = createMesh(
      new THREE.BoxGeometry(0.34, 0.16, 0.48),
      palette.canopy
    );
    cockpit.position.set(0, 0.14, 0.34);
    group.add(cockpit);

    const wingGeometry = new THREE.BoxGeometry(1.62, 0.04, 0.42);
    const wing = createMesh(wingGeometry, palette.trim);
    wing.position.set(0, -0.02, -0.08);
    wing.rotation.z = 0.18;
    group.add(wing);

    const tailLeft = createMesh(
      new THREE.BoxGeometry(0.14, 0.28, 0.52),
      palette.trim
    );
    tailLeft.position.set(-0.28, 0.12, -0.72);
    tailLeft.rotation.z = -0.22;
    group.add(tailLeft);

    const tailRight = createMesh(
      new THREE.BoxGeometry(0.14, 0.28, 0.52),
      palette.trim
    );
    tailRight.position.copy(tailLeft.position);
    tailRight.position.x *= -1;
    tailRight.rotation.z *= -1;
    group.add(tailRight);
  } else if (shipId === "prospector") {
    const body = createMesh(
      new THREE.CylinderGeometry(0.28, 0.54, 1.5, 6),
      palette.hull
    );
    body.rotation.x = Math.PI / 2;
    group.add(body);

    const canopy = createMesh(
      new THREE.BoxGeometry(0.38, 0.18, 0.44),
      palette.canopy
    );
    canopy.position.set(0, 0.18, 0.24);
    group.add(canopy);

    const drill = createMesh(new THREE.ConeGeometry(0.16, 0.46, 5), palette.trim);
    drill.rotation.x = -Math.PI / 2;
    drill.position.set(0, -0.02, 0.96);
    group.add(drill);

    const armGeometry = new THREE.BoxGeometry(1.22, 0.06, 0.18);
    const arm = createMesh(armGeometry, palette.trim);
    arm.position.set(0, -0.06, -0.12);
    group.add(arm);

    const nacelleGeometry = new THREE.CapsuleGeometry(0.12, 0.42, 3, 6);
    const leftNacelle = createMesh(nacelleGeometry, palette.trim);
    leftNacelle.position.set(-0.64, -0.1, -0.14);
    leftNacelle.rotation.z = Math.PI / 2;
    group.add(leftNacelle);

    const rightNacelle = createMesh(nacelleGeometry, palette.trim);
    rightNacelle.position.copy(leftNacelle.position);
    rightNacelle.position.x *= -1;
    rightNacelle.rotation.z = Math.PI / 2;
    group.add(rightNacelle);
  } else {
    const body = createMesh(new THREE.BoxGeometry(0.8, 0.32, 1.7), palette.hull);
    group.add(body);

    const cockpit = createMesh(
      new THREE.BoxGeometry(0.45, 0.2, 0.55),
      palette.canopy
    );
    cockpit.position.set(0, 0.2, 0.2);
    group.add(cockpit);

    const wingGeometry = new THREE.BoxGeometry(1.2, 0.05, 0.45);
    const leftWing = createMesh(wingGeometry, palette.trim);
    leftWing.position.set(-0.75, -0.02, 0);
    group.add(leftWing);

    const rightWing = createMesh(wingGeometry, palette.trim);
    rightWing.position.set(0.75, -0.02, 0);
    group.add(rightWing);
  }

  return {
    group,
    materials: collectShipMaterials(group)
  };
}

function createNameplate() {
  const canvas = document.createElement("canvas");
  canvas.width = 288;
  canvas.height = 56;
  const context = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    depthTest: false
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(2.2, 0.42, 1);
  sprite.position.set(0, 1.2, 0);
  sprite.renderOrder = 24;
  return {
    canvas,
    context,
    texture,
    material,
    sprite,
    signature: ""
  };
}

function updateNameplate(nameplate, name, tone = "other") {
  if (!nameplate) {
    return;
  }

  const theme = NAMEPLATE_THEMES[tone] || NAMEPLATE_THEMES.other;
  const safeName = String(name || "Pilot").trim() || "Pilot";
  const signature = `${safeName}:${tone}`;
  if (nameplate.signature === signature) {
    return;
  }

  nameplate.signature = signature;
  const context = nameplate.context;
  context.clearRect(0, 0, nameplate.canvas.width, nameplate.canvas.height);
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "600 24px monospace";
  context.lineWidth = 3;
  context.strokeStyle = "rgba(2, 8, 14, 0.9)";
  context.shadowColor = "rgba(0, 0, 0, 0.55)";
  context.shadowBlur = 8;
  context.strokeText(safeName, nameplate.canvas.width / 2, nameplate.canvas.height / 2);
  context.fillStyle = tone === "party" ? "#b9ffd2" : "#eaf4ff";
  context.fillText(safeName, nameplate.canvas.width / 2, nameplate.canvas.height / 2);
  nameplate.texture.needsUpdate = true;
}

function createShipContainer(initialShipId = DEFAULT_SHIP_ID) {
  const root = new THREE.Group();
  const modelAnchor = new THREE.Group();
  const nameplate = createNameplate();
  root.add(modelAnchor);
  root.add(nameplate.sprite);
  root.userData.modelAnchor = modelAnchor;
  root.userData.nameplate = nameplate;
  root.userData.materials = [];
  root.userData.shipId = null;
  setShipModel(root, initialShipId);
  return root;
}

function setShipModel(shipRoot, shipId) {
  const normalizedShipId = normalizeShipId(shipId);
  if (shipRoot.userData.shipId === normalizedShipId) {
    return;
  }

  const modelAnchor = shipRoot.userData.modelAnchor;
  if (!modelAnchor) {
    return;
  }

  while (modelAnchor.children.length > 0) {
    modelAnchor.remove(modelAnchor.children[0]);
  }

  const model = buildShipModel(normalizedShipId);
  modelAnchor.add(model.group);
  shipRoot.userData.materials = model.materials;
  shipRoot.userData.shipId = normalizedShipId;
}

function applyShipProfile(shipRoot, shipId, name, tone) {
  setShipModel(shipRoot, shipId);
  updateNameplate(shipRoot.userData.nameplate, name, tone);
  if (shipRoot.userData.nameplate?.sprite) {
    shipRoot.userData.nameplate.sprite.visible = tone !== "self";
  }
}

const ship = createShipContainer(preferredProfile.shipId);
ship.position.set(0, 1.2, 14);
ship.quaternion.set(0, 0, 0, 1);
applyShipProfile(ship, preferredProfile.shipId, preferredProfile.name, "self");

const magnetRangeIndicator = new THREE.Group();
const magnetRangeShell = new THREE.Mesh(
  new THREE.SphereGeometry(MAGNET_PICKUP_RADIUS, 18, 18),
  new THREE.MeshBasicMaterial({
    color: 0x8cf783,
    transparent: true,
    opacity: 0.055,
    wireframe: true,
    depthWrite: false
  })
);
const magnetRangeAura = new THREE.Mesh(
  new THREE.SphereGeometry(MAGNET_PICKUP_RADIUS * 0.985, 18, 18),
  new THREE.MeshBasicMaterial({
    color: 0x8cf783,
    transparent: true,
    opacity: 0.032,
    depthWrite: false
  })
);
magnetRangeIndicator.add(magnetRangeAura, magnetRangeShell);
magnetRangeIndicator.userData.shell = magnetRangeShell;
magnetRangeIndicator.userData.aura = magnetRangeAura;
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
const cometGroup = new THREE.Group();
scene.add(cometGroup);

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

function createGlowHalo(radius, color, opacity) {
  return new THREE.Mesh(
    new THREE.SphereGeometry(radius, 14, 14),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false
    })
  );
}

function createBonusMesh(source = "ambient") {
  const isComet = source === "comet";
  const bonusMesh = new THREE.Group();
  const halo = createGlowHalo(
    isComet ? 1.28 : 1.04,
    isComet ? 0x7ccfff : 0xffe1a8,
    isComet ? 0.13 : 0.1
  );
  bonusMesh.add(halo);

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
  bonusMesh.userData.halo = halo;
  bonusMesh.userData.core = bonusCore;
  bonusMesh.userData.ring = bonusRing;

  return bonusMesh;
}

function createEffectPickupMesh(effectType) {
  const colors = EFFECT_COLORS[effectType] || EFFECT_COLORS.turbo;
  const pickupMesh = new THREE.Group();
  const halo = createGlowHalo(1.08, colors.ring, 0.11);
  pickupMesh.add(halo);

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

  pickupMesh.userData.halo = halo;
  pickupMesh.userData.core = core;
  pickupMesh.userData.ring = ring;
  pickupMesh.userData.effectType = effectType;
  return pickupMesh;
}

function createHotspotMesh() {
  const hotspotMesh = new THREE.Group();

  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 16, 16),
    new THREE.MeshBasicMaterial({
      color: 0x3b7ec2,
      transparent: true,
      opacity: 0.05,
      wireframe: true,
      depthWrite: false
    })
  );
  hotspotMesh.add(shell);

  const aura = new THREE.Mesh(
    new THREE.SphereGeometry(1, 14, 14),
    new THREE.MeshBasicMaterial({
      color: 0x74b7ff,
      transparent: true,
      opacity: 0.035,
      depthWrite: false
    })
  );
  hotspotMesh.add(aura);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.04, 10, 48),
    new THREE.MeshBasicMaterial({
      color: 0x8ec3ff,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    })
  );
  ring.rotation.x = Math.PI / 2;
  hotspotMesh.add(ring);

  const verticalRing = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.03, 10, 42),
    new THREE.MeshBasicMaterial({
      color: 0x8ec3ff,
      transparent: true,
      opacity: 0.12,
      depthWrite: false
    })
  );
  verticalRing.rotation.z = Math.PI / 2;
  hotspotMesh.add(verticalRing);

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

  hotspotMesh.userData.shell = shell;
  hotspotMesh.userData.aura = aura;
  hotspotMesh.userData.ring = ring;
  hotspotMesh.userData.verticalRing = verticalRing;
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

function createCometVisual() {
  const cometMesh = new THREE.Group();
  cometMesh.renderOrder = 28;

  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.86, 8.8, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x80d8ff,
      transparent: true,
      opacity: 0.34,
      depthWrite: false
    })
  );
  tail.rotation.x = -Math.PI / 2;
  tail.position.z = -4.4;
  tail.renderOrder = 28;
  cometMesh.add(tail);

  const streak = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.34, 5.4, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xd9f5ff,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    })
  );
  streak.rotation.x = Math.PI / 2;
  streak.position.z = -2.7;
  streak.renderOrder = 29;
  cometMesh.add(streak);

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(1.7, 16, 16),
    new THREE.MeshBasicMaterial({
      color: 0x7bcfff,
      transparent: true,
      opacity: 0.2,
      depthWrite: false
    })
  );
  glow.renderOrder = 29;
  cometMesh.add(glow);

  const innerGlow = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 14, 14),
    new THREE.MeshBasicMaterial({
      color: 0xe6fbff,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    })
  );
  innerGlow.renderOrder = 30;
  cometMesh.add(innerGlow);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.72, 0),
    new THREE.MeshStandardMaterial({
      color: 0xf4fbff,
      emissive: 0x8ad7ff,
      emissiveIntensity: 2.4,
      flatShading: true
    })
  );
  core.renderOrder = 31;
  cometMesh.add(core);

  const light = new THREE.PointLight(0x8fdcff, 2.1, 34, 2);
  light.position.set(0, 0, 0.5);
  cometMesh.add(light);

  cometMesh.userData.tail = tail;
  cometMesh.userData.streak = streak;
  cometMesh.userData.glow = glow;
  cometMesh.userData.innerGlow = innerGlow;
  cometMesh.userData.core = core;
  cometMesh.userData.light = light;
  cometMesh.visible = false;
  return cometMesh;
}

function createRemoteShipMesh() {
  return createShipContainer(DEFAULT_SHIP_ID);
}

const HOME_POINT = DEPOSIT_POINT.clone();
const HOME_MARKER_RADIUS = 10000;
const projectedHome = new THREE.Vector3();

function wrapToSpan(value, span, halfSpan) {
  return ((((value + halfSpan) % span) + span) % span) - halfSpan;
}

function createStarLayer({ count, radius, thickness, size, color, opacity }) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const index = i * 3;
    const theta = Math.random() * Math.PI * 2;
    const u = Math.random() * 2 - 1;
    const shellRadius = radius - Math.random() * thickness;
    const ring = Math.sqrt(1 - u * u);
    positions[index] = Math.cos(theta) * ring * shellRadius;
    positions[index + 1] = u * shellRadius;
    positions[index + 2] = Math.sin(theta) * ring * shellRadius;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity,
    depthWrite: false,
    sizeAttenuation: true
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  return {
    points
  };
}

const starLayers = [
  createStarLayer({
    count: 2000,
    radius: 300,
    thickness: 54,
    size: 0.16,
    color: 0x87b9dd,
    opacity: 0.45,
    parallax: 0.16,
    drift: 0.00004
  }),
  createStarLayer({
    count: 1500,
    radius: 236,
    thickness: 40,
    size: 0.18,
    color: 0xa8d8f6,
    opacity: 0.65,
    parallax: 0.3,
    drift: 0.00007
  }),
  createStarLayer({
    count: 1100,
    radius: 168,
    thickness: 32,
    size: 0.22,
    color: 0xd5f1ff,
    opacity: 0.85,
    parallax: 0.52,
    drift: 0.00011
  })
];

function createNearFieldStarDrift({
  count,
  width,
  height,
  depth,
  size,
  color
}) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const index = i * 3;
    positions[index] = (Math.random() - 0.5) * width;
    positions[index + 1] = (Math.random() - 0.5) * height;
    positions[index + 2] = -Math.random() * depth;
  }

  const geometry = new THREE.BufferGeometry();
  const attribute = new THREE.BufferAttribute(positions, 3);
  geometry.setAttribute("position", attribute);
  const material = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  return {
    points,
    positions,
    attribute,
    width,
    height,
    depth
  };
}

const nearFieldStars = createNearFieldStarDrift({
  count: 280,
  width: 34,
  height: 24,
  depth: 78,
  size: 0.18,
  color: 0xd7efff
});

function updateStarLayers(anchor) {
  for (let layerIndex = 0; layerIndex < starLayers.length; layerIndex += 1) {
    const layer = starLayers[layerIndex];
    layer.points.position.copy(anchor);
  }
}

function stableLabelSide(playerId) {
  let hash = 0;
  const safeId = String(playerId || "");
  for (let i = 0; i < safeId.length; i += 1) {
    hash = (hash * 31 + safeId.charCodeAt(i)) >>> 0;
  }
  return hash % 2 === 0 ? -1 : 1;
}

function updateNearFieldStars(dt) {
  nearFieldStars.points.position.copy(camera.position);
  nearFieldStars.points.quaternion.copy(camera.quaternion);

  nearFieldLocalVelocity.copy(serverVelocity).applyQuaternion(
    camera.quaternion.clone().invert()
  );
  const speed = serverVelocity.length();
  const speedNorm = THREE.MathUtils.clamp(speed / 36, 0, 1);
  nearFieldStars.points.material.opacity = speedNorm * 0.42;

  if (speedNorm <= 0.015) {
    return;
  }

  const positions = nearFieldStars.positions;
  const width = nearFieldStars.width;
  const height = nearFieldStars.height;
  const depth = nearFieldStars.depth;
  const motionScale = dt * 1.8;

  for (let i = 0; i < positions.length; i += 3) {
    positions[i] += -nearFieldLocalVelocity.x * motionScale;
    positions[i + 1] += -nearFieldLocalVelocity.y * motionScale;
    positions[i + 2] += -nearFieldLocalVelocity.z * motionScale;

    positions[i] = wrapToSpan(positions[i], width, width * 0.5);
    positions[i + 1] = wrapToSpan(positions[i + 1], height, height * 0.5);
    positions[i + 2] = wrapToSpan(positions[i + 2] + depth * 0.5, depth, depth * 0.5) - depth * 0.5;
  }

  nearFieldStars.attribute.needsUpdate = true;
}

function updateRemoteNameplatePlacement(remoteState) {
  const nameplate = remoteState.ship.userData.nameplate;
  const sprite = nameplate?.sprite;
  if (!sprite) {
    return;
  }

  const distance = camera.position.distanceTo(remoteState.ship.position);
  cameraUpVector.set(0, 1, 0).applyQuaternion(camera.quaternion).normalize();
  cameraRightVector.set(1, 0, 0).applyQuaternion(camera.quaternion).normalize();

  const verticalOffset = THREE.MathUtils.clamp(0.95 + distance * 0.06, 1.15, 2.5);
  const lateralOffset =
    distance < 15
      ? remoteState.labelSide *
        THREE.MathUtils.clamp((15 - distance) * 0.085, 0.08, 0.44)
      : 0;

  labelWorldOffset
    .copy(cameraUpVector)
    .multiplyScalar(verticalOffset)
    .addScaledVector(cameraRightVector, lateralOffset);

  inverseShipQuaternion.copy(remoteState.ship.quaternion).invert();
  labelLocalOffset.copy(labelWorldOffset).applyQuaternion(inverseShipQuaternion);
  sprite.position.copy(labelLocalOffset);

  const scale = THREE.MathUtils.clamp(0.82 + distance * 0.045, 0.95, 1.55);
  sprite.scale.set(2.2 * scale, 0.42 * scale, 1);
  if (nameplate.material) {
    nameplate.material.opacity = remoteState.jammed
      ? 0.24
      : THREE.MathUtils.clamp(0.7 + distance * 0.018, 0.74, 1);
  }
}

const flightState = {
  cargo: 0,
  score: 0,
  preflightVisible: true,
  serverConnected: false,
  playerId: null,
  playerName: preferredProfile.name,
  shipId: preferredProfile.shipId,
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
const localProfile = {
  name: preferredProfile.name,
  shipId: preferredProfile.shipId
};
const playerStatsById = new Map();
let lastSentProfileSignature = "";
let allowAutoReconnect = false;
let controlsHintDismissTimer = 0;
let pendingDisconnectMessage = "Ready to enter the sector.";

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
let cometVisual = null;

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
const nearFieldLocalVelocity = new THREE.Vector3();
const cameraUpVector = new THREE.Vector3();
const cameraRightVector = new THREE.Vector3();
const labelWorldOffset = new THREE.Vector3();
const labelLocalOffset = new THREE.Vector3();
const inverseShipQuaternion = new THREE.Quaternion();
const cometTargetPosition = new THREE.Vector3();
const cometCurrentDirection = new THREE.Vector3(0, 0, 1);
const cometTargetDirection = new THREE.Vector3(0, 0, 1);
const cometTargetQuaternion = new THREE.Quaternion();
const COMET_FORWARD_AXIS = new THREE.Vector3(0, 0, 1);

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

function setInGameUiVisible(visible) {
  hudPanel.style.display = visible ? "block" : "none";
  partyPanel.style.display = visible ? "block" : "none";
  controlsHint.style.display = visible ? "block" : "none";
  if (!visible) {
    playersPanel.style.display = "none";
  }
}

function showPreflight(message = "Ready to enter the sector.") {
  flightState.preflightVisible = true;
  preflightOverlay.style.display = "flex";
  launchStatus.textContent = message;
  launchStatus.style.color = "#9bc3e2";
  launchButton.disabled = false;
  launchButton.style.opacity = "1";
  launchButton.style.cursor = "pointer";
  setInGameUiVisible(false);
}

function hidePreflight() {
  flightState.preflightVisible = false;
  preflightOverlay.style.display = "none";
  setInGameUiVisible(true);
}

function dismissControlsHintLater() {
  if (controlsHintDismissTimer) {
    window.clearTimeout(controlsHintDismissTimer);
  }
  controlsHint.style.opacity = "0.82";
  controlsHintDismissTimer = window.setTimeout(() => {
    controlsHint.style.opacity = "0.24";
  }, 9000);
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
  partyPanel.style.display =
    !flightState.preflightVisible && flightState.serverConnected ? "block" : "none";

  if (flightState.partyStatusTone === "error") {
    partyStatus.style.color = "#ffb6b6";
  } else if (flightState.partyStatusTone === "success") {
    partyStatus.style.color = "#bff7c1";
  } else {
    partyStatus.style.color = "#9bc3e2";
  }
  partyStatus.textContent = flightState.partyStatusText;

  const partyControlsEnabled = flightState.serverConnected;
  createPartyButton.disabled = !partyControlsEnabled;
  joinPartyButton.disabled = !partyControlsEnabled;
  joinPartyInput.disabled = !partyControlsEnabled;
  createPartyButton.style.opacity = partyControlsEnabled ? "1" : "0.55";
  joinPartyButton.style.opacity = partyControlsEnabled ? "1" : "0.55";
  joinPartyInput.style.opacity = partyControlsEnabled ? "1" : "0.65";
  createPartyButton.style.cursor = partyControlsEnabled ? "pointer" : "not-allowed";
  joinPartyButton.style.cursor = partyControlsEnabled ? "pointer" : "not-allowed";
  joinPartyInput.placeholder = partyControlsEnabled ? "Party code" : "Server offline";
  hangarButton.disabled = !flightState.serverConnected;
  hangarButton.style.opacity = flightState.serverConnected ? "1" : "0.55";
  hangarButton.style.cursor = flightState.serverConnected ? "pointer" : "not-allowed";
}

function updateHud() {
  hudPanel.style.display =
    !flightState.preflightVisible && flightState.serverConnected ? "block" : "none";
  const serverStatus = flightState.serverConnected
    ? "connected"
    : "disconnected";
  const magnetEffect = getEffect(flightState.activeEffects, "magnet");
  const pickupRadius =
    Number(magnetEffect?.data?.pickupRadius) ||
    (magnetEffect ? MAGNET_PICKUP_RADIUS : BONUS_PICKUP_RADIUS);
  const effectParts = [];
  if (magnetEffect) {
    effectParts.push(`magnet ${Math.ceil(magnetEffect.remainingMs / 1000)}s`);
  }
  const activeEffects = flightState.activeEffects.filter(
    (effect) => effect.type !== "magnet"
  );
  for (let i = 0; i < activeEffects.length; i += 1) {
    const effect = activeEffects[i];
    const label = EFFECT_TYPE_LABEL[effect.type] || effect.type;
    effectParts.push(`${label.toLowerCase()} ${Math.ceil(effect.remainingMs / 1000)}s`);
  }
  if (flightState.cometActive) {
    effectParts.push(`comet ${Math.ceil(flightState.cometRemainingMs / 1000)}s`);
  }
  if (flightState.anomalyActive) {
    effectParts.push(`anomaly ${Math.ceil(flightState.anomalyTtlMs / 1000)}s`);
  }

  const lines = [
    `SPD ${serverVelocity.length().toFixed(1)} · C ${flightState.cargo} · S ${flightState.score} · ${serverStatus}`
  ];
  if (magnetEffect || pickupRadius > BONUS_PICKUP_RADIUS) {
    lines.push(`PICKUP ${pickupRadius.toFixed(1)}u`);
  }
  if (effectParts.length > 0) {
    lines.push(effectParts.join(" · "));
  }
  hudPanel.textContent = lines.join("\n");
}

function updatePlayersPanel() {
  const sortedIds = Array.from(playerStatsById.keys()).sort();
  if (sortedIds.length <= 1 || flightState.preflightVisible || !flightState.serverConnected) {
    playersPanel.style.display = "none";
    return;
  }

  const lines = [`Pilots ${sortedIds.length}`];
  for (let i = 0; i < sortedIds.length; i += 1) {
    const id = sortedIds[i];
    const stats = playerStatsById.get(id);
    const youLabel = stats.isYou ? "you" : stats.isPartyMember ? "party" : "";
    const shipLabel = SHIP_OPTION_MAP[stats.shipId]?.label || stats.shipId;
    lines.push(`${stats.name} · ${shipLabel}${youLabel ? ` · ${youLabel}` : ""}`);
  }

  playersPanel.style.display = "block";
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

function profileSignature(profile) {
  return `${sanitizeProfileName(profile?.name, "Pilot")}::${normalizeShipId(
    profile?.shipId
  )}`;
}

function sendProfileState(force = false) {
  localProfile.name = sanitizeProfileName(localProfile.name, "Pilot");
  localProfile.shipId = normalizeShipId(localProfile.shipId);
  persistProfile(localProfile);

  const signature = profileSignature(localProfile);
  if (!force && signature === lastSentProfileSignature) {
    return;
  }
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    return;
  }

  lastSentProfileSignature = signature;
  socket.send(
    JSON.stringify({
      type: "set_profile",
      profile: {
        name: localProfile.name,
        shipId: localProfile.shipId
      }
    })
  );
}

function syncLocalProfileFromSnapshot(playerState) {
  const authoritativeName = sanitizeProfileName(playerState?.name, localProfile.name);
  const authoritativeShipId = normalizeShipId(playerState?.shipId);
  flightState.playerName = authoritativeName;
  flightState.shipId = authoritativeShipId;
  applyShipProfile(ship, authoritativeShipId, authoritativeName, "self");

  if (document.activeElement !== profileNameInput) {
    localProfile.name = authoritativeName;
    profileNameInput.value = authoritativeName;
  }

  localProfile.shipId = authoritativeShipId;
  if (profileShipSelect.value !== authoritativeShipId) {
    profileShipSelect.value = authoritativeShipId;
  }

  persistProfile(localProfile);
}

function applyPreflightSelection() {
  localProfile.name = sanitizeProfileName(profileNameInput.value, "Pilot");
  localProfile.shipId = normalizeShipId(profileShipSelect.value);
  profileNameInput.value = localProfile.name;
  profileShipSelect.value = localProfile.shipId;
  persistProfile(localProfile);
  applyShipProfile(ship, localProfile.shipId, localProfile.name, "self");
}

function launchSession() {
  applyPreflightSelection();
  pendingDisconnectMessage = "Ready to enter the sector.";
  launchStatus.textContent = "Connecting to sector...";
  launchStatus.style.color = "#9bc3e2";
  launchButton.disabled = true;
  launchButton.style.opacity = "0.6";
  launchButton.style.cursor = "progress";
  clearMovementInputs();
  allowAutoReconnect = true;
  connectToServer();
}

function returnToHangar(message = "Choose your next sortie and reconnect.") {
  pendingDisconnectMessage = message;
  allowAutoReconnect = false;
  clearMovementInputs();
  if (socket) {
    const currentSocket = socket;
    socket = null;
    if (
      currentSocket.readyState === WebSocket.OPEN ||
      currentSocket.readyState === WebSocket.CONNECTING
    ) {
      currentSocket.close();
    }
  }
  updateServerStatus(false);
  showPreflight(pendingDisconnectMessage);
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
    playerId,
    ship: remoteShip,
    buffer: [],
    velocity: new THREE.Vector3(0, 0, 0),
    initialized: false,
    jammed: false,
    playerName: "Pilot",
    shipId: DEFAULT_SHIP_ID,
    labelTone: "other",
    labelSide: stableLabelSide(playerId)
  };
  remotePlayers.set(playerId, remoteState);
  return remoteState;
}

function applyRemoteShipAppearance(remoteState) {
  const materials = Array.isArray(remoteState.ship.userData.materials)
    ? remoteState.ship.userData.materials
    : [];
  const jammed = Boolean(remoteState.jammed);
  const isPartyMember = remoteState.labelTone === "party";
  const opacity = jammed ? 0.16 : 1;

  for (let i = 0; i < materials.length; i += 1) {
    const material = materials[i];
    if (!material) {
      continue;
    }
    material.transparent = jammed;
    material.opacity = opacity;
    material.depthWrite = !jammed;
    if ("emissiveIntensity" in material) {
      material.emissiveIntensity = isPartyMember ? 0.2 : 0.12;
    }
  }

  const nameplate = remoteState.ship.userData.nameplate;
  if (nameplate?.material) {
    nameplate.material.opacity = jammed ? 0.34 : 1;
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

function ensureCometVisual() {
  if (cometVisual) {
    return cometVisual;
  }

  cometVisual = createCometVisual();
  cometGroup.add(cometVisual);
  return cometVisual;
}

function clearCometVisual() {
  if (!cometVisual) {
    return;
  }

  cometVisual.visible = false;
}

function syncCometFromSnapshot(cometState) {
  const active = Boolean(cometState?.active);
  flightState.cometActive = active;
  flightState.cometRemainingMs = Math.max(
    0,
    Number(cometState?.remainingMs) || 0
  );

  if (!active) {
    clearCometVisual();
    return;
  }

  const headPos = cometState?.headPos || {};
  const dir = cometState?.dir || {};
  const visual = ensureCometVisual();
  cometTargetPosition.set(
    Number(headPos.x) || 0,
    Number(headPos.y) || 0,
    Number(headPos.z) || 0
  );
  cometTargetDirection.set(
    Number(dir.x) || 0,
    Number(dir.y) || 0,
    Number(dir.z) || 1
  );
  if (cometTargetDirection.lengthSq() <= 1e-6) {
    cometTargetDirection.set(0, 0, 1);
  }
  cometTargetDirection.normalize();

  if (!visual.visible) {
    visual.position.copy(cometTargetPosition);
    cometCurrentDirection.copy(cometTargetDirection);
    cometTargetQuaternion.setFromUnitVectors(
      COMET_FORWARD_AXIS,
      cometCurrentDirection
    );
    visual.quaternion.copy(cometTargetQuaternion);
  }

  visual.visible = true;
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
    const halo = visual.mesh.userData.halo;
    const ring = visual.mesh.userData.ring;
    const core = visual.mesh.userData.core;
    const phase = nowMs * 0.004 + visual.phase;
    visual.mesh.rotation.y += dt * 0.9;
    visual.mesh.position.y = visual.baseY + Math.sin(phase) * 0.2;
    if (halo?.material) {
      halo.material.opacity = 0.07 + 0.08 * (0.5 + 0.5 * Math.sin(phase * 0.9));
    }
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
    const halo = visual.mesh.userData.halo;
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
      if (halo?.material) {
        halo.material.opacity = 0.1 + 0.08 * (0.5 + 0.5 * Math.sin(nowMs * 0.007));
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
    if (halo?.material && !isComet) {
      halo.material.opacity = pingHighlighted
        ? 0.16 + 0.08 * Math.sin(nowMs * 0.01 + visual.bobPhase)
        : 0.09;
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
    const shell = mesh.userData.shell;
    const aura = mesh.userData.aura;
    const ring = mesh.userData.ring;
    const verticalRing = mesh.userData.verticalRing;
    const center = mesh.userData.center;
    const phase = nowMs * 0.0012 + state.pulseSeed;
    const pulse = 0.85 + 0.15 * Math.sin(phase);
    const ttlNorm = Math.min(1, state.ttlMs / 30000);
    if (shell?.material) {
      shell.material.opacity = 0.025 + pulse * (0.03 + ttlNorm * 0.03);
    }
    if (shell) {
      shell.scale.setScalar(state.radius);
    }
    if (aura?.material) {
      aura.material.opacity = 0.015 + pulse * (0.02 + ttlNorm * 0.02);
    }
    if (aura) {
      const auraScale = state.radius * (0.94 + pulse * 0.06);
      aura.scale.setScalar(auraScale);
    }
    if (ring?.material) {
      ring.material.opacity = 0.08 + pulse * (0.08 + ttlNorm * 0.05);
    }
    if (ring) {
      ring.scale.setScalar(state.radius);
    }
    if (verticalRing?.material) {
      verticalRing.material.opacity = 0.06 + pulse * (0.06 + ttlNorm * 0.04);
    }
    if (verticalRing) {
      verticalRing.scale.setScalar(state.radius);
    }
    if (center?.material) {
      center.material.opacity = 0.25 + pulse * 0.2;
    }
    if (center) {
      center.position.y = 0.08 + 0.05 * Math.sin(nowMs * 0.002 + state.pulseSeed);
    }
  }
}

function updateCometVisual(nowMs, dt) {
  if (!cometVisual || !cometVisual.visible || !flightState.cometActive) {
    return;
  }

  const moveAlpha = 1 - Math.exp(-12 * dt);
  const rotateAlpha = 1 - Math.exp(-16 * dt);
  cometVisual.position.lerp(cometTargetPosition, moveAlpha);
  cometCurrentDirection.lerp(cometTargetDirection, rotateAlpha);
  if (cometCurrentDirection.lengthSq() <= 1e-6) {
    cometCurrentDirection.set(0, 0, 1);
  }
  cometCurrentDirection.normalize();
  cometTargetQuaternion.setFromUnitVectors(
    COMET_FORWARD_AXIS,
    cometCurrentDirection
  );
  cometVisual.quaternion.slerp(cometTargetQuaternion, rotateAlpha);

  const phase = nowMs * 0.012;
  const core = cometVisual.userData.core;
  const glow = cometVisual.userData.glow;
  const innerGlow = cometVisual.userData.innerGlow;
  const tail = cometVisual.userData.tail;
  const streak = cometVisual.userData.streak;
  const light = cometVisual.userData.light;
  const pulse = 0.5 + 0.5 * Math.sin(phase);
  const hotPulse = 0.5 + 0.5 * Math.sin(phase * 1.7 + 0.6);

  if (core?.material) {
    core.material.emissiveIntensity = 2 + 1.1 * pulse;
  }
  if (core) {
    const coreScale = 0.92 + 0.12 * hotPulse;
    core.scale.setScalar(coreScale);
  }
  if (glow?.material) {
    glow.material.opacity = 0.14 + 0.12 * pulse;
  }
  if (glow) {
    glow.scale.setScalar(0.96 + 0.16 * pulse);
  }
  if (innerGlow?.material) {
    innerGlow.material.opacity = 0.16 + 0.16 * hotPulse;
  }
  if (innerGlow) {
    innerGlow.scale.setScalar(0.92 + 0.2 * hotPulse);
  }
  if (tail?.material) {
    tail.material.opacity = 0.22 + 0.2 * pulse;
  }
  if (tail) {
    tail.scale.set(1, 1, 0.95 + 0.12 * pulse);
  }
  if (streak?.material) {
    streak.material.opacity = 0.24 + 0.2 * hotPulse;
  }
  if (streak) {
    streak.scale.set(1, 1, 0.94 + 0.16 * hotPulse);
  }
  if (light) {
    light.intensity = 1.7 + 1.35 * pulse;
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
  const shell = magnetRangeIndicator.userData.shell;
  const aura = magnetRangeIndicator.userData.aura;
  magnetRangeIndicator.visible = true;
  magnetRangeIndicator.scale.setScalar(scale);
  if (shell?.material) {
    shell.material.opacity = 0.045 + pulse * 0.06;
  }
  if (aura?.material) {
    aura.material.opacity = 0.02 + pulse * 0.03;
  }
}

function syncPlayerStatsFromSnapshot(playersById, localPlayerId) {
  const seenIds = new Set();
  const ids = Object.keys(playersById);
  const localPartyLeaderId =
    typeof playersById?.[localPlayerId]?.partyLeaderId === "string"
      ? playersById[localPlayerId].partyLeaderId
      : null;
  for (let i = 0; i < ids.length; i += 1) {
    const id = ids[i];
    const state = playersById[id] || {};
    const name = sanitizeProfileName(state.name, `Pilot ${id.toUpperCase()}`);
    const shipId = normalizeShipId(state.shipId);
    seenIds.add(id);
    playerStatsById.set(id, {
      name,
      shipId,
      cargo: Math.max(0, Number(state.cargo) || 0),
      score: Math.max(0, Number(state.score) || 0),
      isYou: id === localPlayerId,
      isPartyMember:
        Boolean(localPartyLeaderId) &&
        typeof state.partyLeaderId === "string" &&
        state.partyLeaderId === localPartyLeaderId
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

function syncRemotePlayersFromSnapshot(
  snapshotTime,
  playersById,
  localPlayerId,
  localPlayerState
) {
  const seenRemoteIds = new Set();
  const playerIds = Object.keys(playersById);
  const localPartyLeaderId =
    typeof localPlayerState?.partyLeaderId === "string"
      ? localPlayerState.partyLeaderId
      : null;

  for (let i = 0; i < playerIds.length; i += 1) {
    const playerId = playerIds[i];
    if (playerId === localPlayerId) {
      continue;
    }

    seenRemoteIds.add(playerId);
    const remoteState = ensureRemotePlayerState(playerId);
    const remotePlayerState = playersById[playerId] || {};
    const effects = parseEffects(remotePlayerState.effects);
    remoteState.jammed = hasEffect(effects, "jammer");
    remoteState.playerName = sanitizeProfileName(
      remotePlayerState.name,
      `Pilot ${playerId.toUpperCase()}`
    );
    remoteState.shipId = normalizeShipId(remotePlayerState.shipId);
    remoteState.labelTone =
      localPartyLeaderId &&
      typeof remotePlayerState.partyLeaderId === "string" &&
      remotePlayerState.partyLeaderId === localPartyLeaderId
        ? "party"
        : "other";
    applyShipProfile(
      remoteState.ship,
      remoteState.shipId,
      remoteState.playerName,
      remoteState.labelTone
    );
    pushStateToBuffer(
      remoteState.buffer,
      REMOTE_BUFFER_SIZE,
      snapshotTime,
      remotePlayerState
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
      updateRemoteNameplatePlacement(remoteState);
      continue;
    }

    if (mode === "catchup") {
      const catchupPos = 1 - Math.exp(-14 * dt);
      const catchupRot = 1 - Math.exp(-16 * dt);
      const catchupVel = 1 - Math.exp(-12 * dt);
      remoteState.ship.position.lerp(remoteInterpolationPosition, catchupPos);
      remoteState.ship.quaternion.slerp(remoteInterpolationQuaternion, catchupRot);
      remoteState.velocity.lerp(remoteInterpolationVelocity, catchupVel);
      updateRemoteNameplatePlacement(remoteState);
      continue;
    }

    remoteState.ship.position.copy(remoteInterpolationPosition);
    remoteState.ship.quaternion.copy(remoteInterpolationQuaternion);
    remoteState.velocity.copy(remoteInterpolationVelocity);
    updateRemoteNameplatePlacement(remoteState);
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
  if (
    socket &&
    (socket.readyState === WebSocket.OPEN ||
      socket.readyState === WebSocket.CONNECTING)
  ) {
    return;
  }
  socket = new WebSocket(resolveWebSocketUrl());

  socket.addEventListener("open", () => {
    updateServerStatus(true);
    lastSentProfileSignature = "";
    snapshotBuffer.length = 0;
    clearRemotePlayers();
    clearPlayerStats();
    clearBonusVisuals();
    clearEffectPickupVisuals();
    clearHotspotVisuals();
    clearAnomalyVisual();
    clearCometVisual();
    flightState.partyCode = null;
    flightState.partyRole = "solo";
    flightState.partyLeaderId = null;
    flightState.partyStatusText = "Create or join a party.";
    flightState.partyStatusTone = "neutral";
    flightState.cometActive = false;
    flightState.cometRemainingMs = 0;
    flightState.anomalyActive = false;
    flightState.anomalyTtlMs = 0;
    flightState.activeEffects = [];
    flightState.pingTargetBonusIds = new Set();
    hidePreflight();
    dismissControlsHintLater();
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
      if (
        message.profile &&
        typeof message.profile === "object" &&
        localProfile.name === "Pilot" &&
        localProfile.shipId === DEFAULT_SHIP_ID
      ) {
        syncLocalProfileFromSnapshot(message.profile);
      }
      sendProfileState(true);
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
      syncCometFromSnapshot(message.comet || {});
      syncPlayerStatsFromSnapshot(players, flightState.playerId);
      const myPlayer = players[flightState.playerId];
      if (!myPlayer) {
        return;
      }

      syncLocalProfileFromSnapshot(myPlayer);
      flightState.cargo = Math.max(0, Number(myPlayer.cargo) || 0);
      flightState.score = Math.max(0, Number(myPlayer.score) || 0);
      flightState.partyLeaderId =
        typeof myPlayer.partyLeaderId === "string" ? myPlayer.partyLeaderId : null;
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
      syncRemotePlayersFromSnapshot(
        snapshotTime,
        players,
        flightState.playerId,
        myPlayer
      );
    }
  });

  socket.addEventListener("close", () => {
    updateServerStatus(false);
    lastSentProfileSignature = "";
    socket = null;
    snapshotBuffer.length = 0;
    clearRemotePlayers();
    clearPlayerStats();
    clearBonusVisuals();
    clearEffectPickupVisuals();
    clearHotspotVisuals();
    clearAnomalyVisual();
    clearCometVisual();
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
    if (allowAutoReconnect) {
      window.setTimeout(connectToServer, 1500);
      return;
    }
    showPreflight(pendingDisconnectMessage);
  });

  socket.addEventListener("error", () => {
    updateServerStatus(false);
    lastSentProfileSignature = "";
    if (flightState.preflightVisible) {
      allowAutoReconnect = false;
    }
    flightState.partyStatusText = "Connection error.";
    flightState.partyStatusTone = "error";
    launchStatus.textContent = "Connection failed. Check server and launch again.";
    launchStatus.style.color = "#ffb6b6";
    updatePartyPanel();
  });
}

function isTextInputFocused() {
  const activeElement = document.activeElement;
  return (
    activeElement === joinPartyInput ||
    activeElement === profileNameInput ||
    activeElement === profileShipSelect
  );
}

function sendPartyCreate() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    flightState.partyStatusText = "Server is disconnected.";
    flightState.partyStatusTone = "error";
    updatePartyPanel();
    return;
  }

  flightState.partyStatusText = "Creating code...";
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

profileNameInput.addEventListener("focus", () => {
  clearMovementInputs();
});

profileNameInput.addEventListener("input", () => {
  profileNameInput.value = sanitizeProfileNameDraft(profileNameInput.value);
  localProfile.name = profileNameInput.value;
  persistProfile(localProfile);
  applyShipProfile(ship, normalizeShipId(profileShipSelect.value), localProfile.name, "self");
});

profileNameInput.addEventListener("blur", () => {
  applyPreflightSelection();
});

profileNameInput.addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.key === "Enter") {
    event.preventDefault();
    profileNameInput.blur();
  }
});

profileShipSelect.addEventListener("focus", () => {
  clearMovementInputs();
});

profileShipSelect.addEventListener("change", () => {
  localProfile.shipId = normalizeShipId(profileShipSelect.value);
  profileShipSelect.value = localProfile.shipId;
  persistProfile(localProfile);
  applyShipProfile(ship, localProfile.shipId, localProfile.name, "self");
});

launchButton.addEventListener("click", () => {
  launchSession();
});

hangarButton.addEventListener("click", () => {
  returnToHangar("Choose your pilot and relaunch when ready.");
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

showPreflight();
applyPreflightSelection();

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

  stationBeacon.scale.setScalar(0.96 + 0.04 * Math.sin(nowMs * 0.004));
  stationGlow.material.opacity = 0.05 + 0.03 * (0.5 + 0.5 * Math.sin(nowMs * 0.0032));
  depositZone.material.opacity = 0.26 + 0.12 * Math.sin(nowMs * 0.004);
  updateBonusVisuals(nowMs, dt);
  updateEffectPickupVisuals(nowMs, dt);
  updateHotspotVisuals(nowMs);
  updateAnomalyVisual(nowMs);
  updateCometVisual(nowMs, dt);
  updateMagnetRangeIndicator(nowMs);

  updateStarLayers(camera.position);
  updateNearFieldStars(dt);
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
