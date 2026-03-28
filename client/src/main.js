import * as THREE from "three";

const PROFILE_STORAGE_KEY = "starseeker.profile.v1";
const AUTH_STORAGE_KEY = "starseeker.auth.v1";
const UI_STORAGE_KEY = "starseeker.ui.v1";
const CONTROL_STORAGE_KEY = "starseeker.controls.v1";
const LANGUAGE_STORAGE_KEY = "starseeker.language.v1";
const LOCAL_WS_PORT = 8081;
const DEFAULT_WS_PATH = "/ws";
const DEFAULT_PICKUP_RADIUS = 1.5;
const MAGNET_PICKUP_RADIUS = 5.25;
const DEFAULT_SHIP_ID = "scout";
const STARTER_BASE_ID = "solara";
const HOTSPOT_DEFAULT_DURATION_MS = 40000;
const COMET_EVENT_ACTIVE_MS = 8600;
const ANOMALY_LIFETIME_MS = 26000;
const MAX_LEVEL = 50;
const ACCOUNT_USERNAME_MIN_LENGTH = 3;
const ACCOUNT_USERNAME_MAX_LENGTH = 24;
const PASSWORD_MIN_LENGTH = 12;
const PASSWORD_MAX_LENGTH = 128;
const GENERATED_PASSWORD_LENGTH = 18;
const FLIGHT_CONTROL_MODE_KEYS = "keys";
const FLIGHT_CONTROL_MODE_MOUSE = "mouse";
const MOUSE_SENSITIVITY_MIN = 0.35;
const MOUSE_SENSITIVITY_MAX = 2.4;
const DEFAULT_MOUSE_SENSITIVITY = 1;
const DEFAULT_AUDIO_LEVELS = {
  music: 1,
  ui: 1,
  events: 1
};
const DEFAULT_LANGUAGE = "en";
const LANGUAGE_OPTIONS = [
  { id: "en", label: "English", nativeLabel: "English", flag: "🇬🇧", short: "EN" },
  { id: "ru", label: "Russian", nativeLabel: "Русский", flag: "🇷🇺", short: "RU" },
  { id: "es", label: "Spanish", nativeLabel: "Español", flag: "🇪🇸", short: "ES" }
];
const MOVEMENT_BINDING_ACTIONS = [
  "thrustForward",
  "thrustBackward",
  "yawLeft",
  "yawRight",
  "pitchUp",
  "pitchDown",
  "rollLeft",
  "rollRight",
  "afterburner",
  "brake"
];
const DEFAULT_KEY_BINDINGS = {
  thrustForward: "KeyW",
  thrustBackward: "KeyS",
  yawLeft: "KeyA",
  yawRight: "KeyD",
  pitchUp: "ArrowUp",
  pitchDown: "ArrowDown",
  rollLeft: "KeyQ",
  rollRight: "KeyE",
  afterburner: "ShiftLeft",
  brake: "Space",
  fire: "KeyF",
  toggleFlightMode: "KeyM"
};
const REBINDABLE_ACTIONS = [
  { id: "thrustForward", label: "Thrust forward" },
  { id: "thrustBackward", label: "Thrust backward" },
  { id: "yawLeft", label: "Yaw left" },
  { id: "yawRight", label: "Yaw right" },
  { id: "pitchUp", label: "Pitch up" },
  { id: "pitchDown", label: "Pitch down" },
  { id: "rollLeft", label: "Roll left" },
  { id: "rollRight", label: "Roll right" },
  { id: "afterburner", label: "Afterburner" },
  { id: "brake", label: "Brake" },
  { id: "fire", label: "Fire" },
  { id: "toggleFlightMode", label: "Toggle mouse flight" }
];
const EFFECT_DURATION_MS = {
  turbo: 9000,
  shield: 14000,
  magnet: 12000,
  ping: 7000,
  jammer: 9000
};
const SCANNER_RANGE = 220;
const WORLD_RADIUS = 2400;
const SHIP_OPTIONS = [
  { id: "scout", label: "Scout" },
  { id: "hauler", label: "Hauler" },
  { id: "interceptor", label: "Interceptor" },
  { id: "prospector", label: "Prospector" }
];
const SHIP_OPTION_MAP = Object.fromEntries(
  SHIP_OPTIONS.map((option) => [option.id, option])
);
const TRANSLATIONS = {
  en: {
    "lang.label": "Language",
    "ui.account": "Account",
    "ui.resume": "Resume",
    "ui.signIn": "Sign in",
    "ui.reset": "Reset",
    "ui.create": "Create",
    "ui.forget": "Forget",
    "ui.generate": "Generate",
    "ui.show": "Show",
    "ui.hide": "Hide",
    "ui.pilot": "Pilot",
    "ui.crew": "Crew",
    "ui.room": "Room",
    "ui.rejoin": "Rejoin",
    "ui.private": "Private",
    "ui.public": "Public",
    "ui.copy": "Copy",
    "ui.join": "Join",
    "ui.accept": "Accept",
    "ui.launch": "Launch",
    "ui.career": "Dossier",
    "ui.settings": "Settings",
    "ui.controls": "Controls",
    "ui.audio": "Audio",
    "ui.bindings": "Bindings",
    "ui.controlsSettings": "control settings",
    "ui.audioSettings": "audio settings",
    "ui.bindingSettings": "key settings",
    "ui.profile": "Profile",
    "ui.contracts": "Contracts",
    "ui.bases": "Bases",
    "ui.mouseSensitivity": "Mouse sensitivity",
    "ui.music": "Music",
    "ui.interface": "Interface",
    "ui.events": "Events",
    "ui.resetDefaultAudio": "Reset default audio",
    "ui.resetDefaultKeys": "Reset key settings",
    "ui.setHome": "Set Home",
    "ui.teleport": "Teleport",
    "ui.partyCode": "Party code",
    "ui.role": "Role",
    "ui.serverOffline": "Server offline",
    "ui.allChainsCompleted": "All current chains completed.",
    "ui.none": "none",
    "ui.home": "Home",
    "ui.objective": "Objective",
    "ui.docked": "Docked",
    "ui.undiscovered": "undiscovered",
    "ui.discovered": "discovered",
    "ui.stillDark": "still dark",
    "ui.solo": "solo",
    "ui.leader": "leader",
    "ui.memberOf": "member of {leader}",
    "ui.publicWorld": "Public world",
    "ui.privateRoom": "Private {code}",
    "ui.host": "host {owner}",
    "ui.level": "Level {level}",
    "ui.rankCapped": "Rank capped at level 50.",
    "ui.lootStats": "Loot {loot} · Rocks {rocks} · Missions {missions} · Bases {bases}",
    "ui.discoveredSummary": "Discovered {found}/{total} bases",
    "ui.discoveredSummaryDark": "Discovered {found}/{total} bases · {dark} still dark",
    "ui.dockedNone": "Docked none",
    "ui.pilotsCount": "Pilots {count}",
    "ui.you": "you",
    "ui.party": "party",
    "ui.connected": "connected",
    "ui.disconnected": "disconnected",
    "ui.pickup": "PICKUP {radius}u",
    "ui.respawnSafe": "RESPAWN SAFE {seconds}s",
    "ui.flightKeys": "Controls: Keys",
    "ui.flightMouse": "Controls: Mouse",
    "ui.mouseCapture": "Click scene to capture",
    "ui.mouseRelease": "Esc release",
    "ui.mouseToggle": "{key} toggle",
    "ui.thrust": "thrust",
    "ui.yaw": "yaw",
    "ui.pitch": "pitch",
    "ui.roll": "roll",
    "ui.afterburner": "afterburner",
    "ui.brake": "brake",
    "ui.fire": "fire",
    "ui.mouseAimSteer": "Mouse aim steer",
    "ui.loginPlaceholder": "Login",
    "ui.passwordPlaceholder": "Password",
    "ui.repeatPasswordPlaceholder": "Repeat password",
    "ui.newPasswordPlaceholder": "New password",
    "ui.repeatNewPasswordPlaceholder": "Repeat new password",
    "ui.pilotNamePlaceholder": "Pilot name",
    "ui.partyCodePlaceholder": "Party code",
    "ui.roomCodePlaceholder": "Room code",
    "ui.pressKey": "Press key...",
    "ui.unknownRelay": "Unknown Relay",
    "ui.soundLevelsRestored": "Default audio levels restored.",
    "ui.keyLayoutRestored": "Default key layout restored.",
    "ui.bindingCancelled": "Binding capture cancelled.",
    "ui.boundPrefix": "Bound",
    "preflight.subtitle": "Sign in or create an account, then choose your pilot name and ship for the sortie.",
    "preflight.profileHint": "Selected pilot name and ship stay fixed for the current sortie.",
    "preflight.actionHint": "Change your pilot name or ship before the next sortie.",
    "auth.hintResume": "Saved session for {username}. Launch continues with the current account.",
    "auth.hintReset": "Reset password without email. This replaces the account password and signs out older sessions.",
    "auth.hintRegister": "Create a persistent account. Password: 12+ chars with upper, lower, digit and symbol.",
    "auth.hintLogin": "Sign in with your account. Progress is restored from the server profile."
  },
  ru: {
    "lang.label": "Язык",
    "ui.account": "Аккаунт",
    "ui.resume": "Продолжить",
    "ui.signIn": "Войти",
    "ui.reset": "Сброс",
    "ui.create": "Создать",
    "ui.forget": "Забыть",
    "ui.generate": "Сгенерировать",
    "ui.show": "Показать",
    "ui.hide": "Скрыть",
    "ui.pilot": "Пилот",
    "ui.crew": "Команда",
    "ui.room": "Комната",
    "ui.rejoin": "Перезаход",
    "ui.private": "Приватная",
    "ui.public": "Общий мир",
    "ui.copy": "Копировать",
    "ui.join": "Присоединиться",
    "ui.accept": "Принять",
    "ui.launch": "Вылет",
    "ui.career": "Досье",
    "ui.settings": "Настройки",
    "ui.controls": "Управление",
    "ui.audio": "Звук",
    "ui.bindings": "Клавиши",
    "ui.controlsSettings": "настройки управления",
    "ui.audioSettings": "настройки звука",
    "ui.bindingSettings": "настройки клавиш",
    "ui.profile": "Профиль",
    "ui.contracts": "Контракты",
    "ui.bases": "Базы",
    "ui.mouseSensitivity": "Чувствительность мыши",
    "ui.music": "Музыка",
    "ui.interface": "Интерфейс",
    "ui.events": "События",
    "ui.resetDefaultAudio": "Сбросить настройки звука",
    "ui.resetDefaultKeys": "Сбросить настройки клавиш",
    "ui.setHome": "Сделать домом",
    "ui.teleport": "Телепорт",
    "ui.partyCode": "Код группы",
    "ui.role": "Роль",
    "ui.serverOffline": "Сервер недоступен",
    "ui.allChainsCompleted": "Все текущие цепочки завершены.",
    "ui.none": "нет",
    "ui.home": "Дом",
    "ui.objective": "Цель",
    "ui.docked": "На базе",
    "ui.undiscovered": "не открыта",
    "ui.discovered": "открыта",
    "ui.stillDark": "ещё не открыты",
    "ui.solo": "соло",
    "ui.leader": "лидер",
    "ui.memberOf": "участник {leader}",
    "ui.publicWorld": "Общий мир",
    "ui.privateRoom": "Приватная {code}",
    "ui.host": "хост {owner}",
    "ui.level": "Уровень {level}",
    "ui.rankCapped": "Ранг достиг максимума: уровень 50.",
    "ui.lootStats": "Лут {loot} · Камни {rocks} · Миссии {missions} · Базы {bases}",
    "ui.discoveredSummary": "Открыто баз {found}/{total}",
    "ui.discoveredSummaryDark": "Открыто баз {found}/{total} · ещё не открыты {dark}",
    "ui.dockedNone": "На базе: нет",
    "ui.pilotsCount": "Пилоты {count}",
    "ui.you": "вы",
    "ui.party": "группа",
    "ui.connected": "в сети",
    "ui.disconnected": "не в сети",
    "ui.pickup": "ПОДБОР {radius}u",
    "ui.respawnSafe": "ВОЗРОЖДЕНИЕ {seconds}s",
    "ui.flightKeys": "Управление: Клавиши",
    "ui.flightMouse": "Управление: Мышь",
    "ui.mouseCapture": "Клик по сцене для захвата",
    "ui.mouseRelease": "Esc отпустить",
    "ui.mouseToggle": "{key} переключить",
    "ui.thrust": "тяга",
    "ui.yaw": "рысканье",
    "ui.pitch": "тангаж",
    "ui.roll": "крен",
    "ui.afterburner": "форсаж",
    "ui.brake": "тормоз",
    "ui.fire": "огонь",
    "ui.mouseAimSteer": "Наведение мышью",
    "ui.loginPlaceholder": "Логин",
    "ui.passwordPlaceholder": "Пароль",
    "ui.repeatPasswordPlaceholder": "Повторите пароль",
    "ui.newPasswordPlaceholder": "Новый пароль",
    "ui.repeatNewPasswordPlaceholder": "Повторите новый пароль",
    "ui.pilotNamePlaceholder": "Имя пилота",
    "ui.partyCodePlaceholder": "Код группы",
    "ui.roomCodePlaceholder": "Код комнаты",
    "ui.pressKey": "Нажмите клавишу...",
    "ui.unknownRelay": "Неизвестная станция",
    "ui.soundLevelsRestored": "Стандартные уровни звука восстановлены.",
    "ui.keyLayoutRestored": "Стандартная раскладка восстановлена.",
    "ui.bindingCancelled": "Назначение отменено.",
    "ui.boundPrefix": "Назначено",
    "preflight.subtitle": "Войдите или создайте аккаунт, затем выберите имя пилота и корабль для вылета.",
    "preflight.profileHint": "Выбранные имя и корабль фиксируются в рамках текущего вылета.",
    "preflight.actionHint": "Сменить имя или корабль можно перед следующим вылетом.",
    "auth.hintResume": "Сохранённая сессия для {username}. Вылет продолжится с текущим аккаунтом.",
    "auth.hintReset": "Сброс пароля без почты. Новый пароль заменит старый и завершит прежние сессии.",
    "auth.hintRegister": "Создайте постоянный аккаунт. Пароль: 12+ символов, верхний и нижний регистр, цифра и символ.",
    "auth.hintLogin": "Войдите в аккаунт. Прогресс будет восстановлен из серверного профиля."
  },
  es: {
    "lang.label": "Idioma",
    "ui.account": "Cuenta",
    "ui.resume": "Reanudar",
    "ui.signIn": "Entrar",
    "ui.reset": "Restablecer",
    "ui.create": "Crear",
    "ui.forget": "Olvidar",
    "ui.generate": "Generar",
    "ui.show": "Mostrar",
    "ui.hide": "Ocultar",
    "ui.pilot": "Piloto",
    "ui.crew": "Grupo",
    "ui.room": "Sala",
    "ui.rejoin": "Reingresar",
    "ui.private": "Privada",
    "ui.public": "Público",
    "ui.copy": "Copiar",
    "ui.join": "Unirse",
    "ui.accept": "Aceptar",
    "ui.launch": "Salida",
    "ui.career": "Dosier",
    "ui.settings": "Ajustes",
    "ui.controls": "Controles",
    "ui.audio": "Audio",
    "ui.bindings": "Teclas",
    "ui.controlsSettings": "ajustes de control",
    "ui.audioSettings": "ajustes de audio",
    "ui.bindingSettings": "ajustes de teclas",
    "ui.profile": "Perfil",
    "ui.contracts": "Contratos",
    "ui.bases": "Bases",
    "ui.mouseSensitivity": "Sensibilidad del ratón",
    "ui.music": "Música",
    "ui.interface": "Interfaz",
    "ui.events": "Eventos",
    "ui.resetDefaultAudio": "Restablecer ajustes de audio",
    "ui.resetDefaultKeys": "Restablecer ajustes de teclas",
    "ui.setHome": "Fijar base",
    "ui.teleport": "Teletransporte",
    "ui.partyCode": "Código de grupo",
    "ui.role": "Rol",
    "ui.serverOffline": "Servidor fuera de línea",
    "ui.allChainsCompleted": "Todas las cadenas actuales están completadas.",
    "ui.none": "ninguno",
    "ui.home": "Base",
    "ui.objective": "Objetivo",
    "ui.docked": "Atracado",
    "ui.undiscovered": "sin descubrir",
    "ui.discovered": "descubierta",
    "ui.stillDark": "aún ocultas",
    "ui.solo": "solo",
    "ui.leader": "líder",
    "ui.memberOf": "miembro de {leader}",
    "ui.publicWorld": "Mundo público",
    "ui.privateRoom": "Privada {code}",
    "ui.host": "anfitrión {owner}",
    "ui.level": "Nivel {level}",
    "ui.rankCapped": "Rango máximo alcanzado: nivel 50.",
    "ui.lootStats": "Botín {loot} · Rocas {rocks} · Misiones {missions} · Bases {bases}",
    "ui.discoveredSummary": "Bases descubiertas {found}/{total}",
    "ui.discoveredSummaryDark": "Bases descubiertas {found}/{total} · {dark} aún ocultas",
    "ui.dockedNone": "Atracado: no",
    "ui.pilotsCount": "Pilotos {count}",
    "ui.you": "tú",
    "ui.party": "grupo",
    "ui.connected": "conectado",
    "ui.disconnected": "desconectado",
    "ui.pickup": "RECOGIDA {radius}u",
    "ui.respawnSafe": "REAPARICIÓN {seconds}s",
    "ui.flightKeys": "Control: Teclas",
    "ui.flightMouse": "Control: Ratón",
    "ui.mouseCapture": "Haz clic en la escena para capturar",
    "ui.mouseRelease": "Esc soltar",
    "ui.mouseToggle": "{key} cambiar",
    "ui.thrust": "empuje",
    "ui.yaw": "guiñada",
    "ui.pitch": "cabeceo",
    "ui.roll": "alabeo",
    "ui.afterburner": "poscombustión",
    "ui.brake": "freno",
    "ui.fire": "disparo",
    "ui.mouseAimSteer": "Apuntar con ratón",
    "ui.loginPlaceholder": "Usuario",
    "ui.passwordPlaceholder": "Contraseña",
    "ui.repeatPasswordPlaceholder": "Repite la contraseña",
    "ui.newPasswordPlaceholder": "Nueva contraseña",
    "ui.repeatNewPasswordPlaceholder": "Repite la nueva contraseña",
    "ui.pilotNamePlaceholder": "Nombre del piloto",
    "ui.partyCodePlaceholder": "Código de grupo",
    "ui.roomCodePlaceholder": "Código de sala",
    "ui.pressKey": "Pulsa una tecla...",
    "ui.unknownRelay": "Relé desconocido",
    "ui.soundLevelsRestored": "Niveles de audio restaurados.",
    "ui.keyLayoutRestored": "Asignación predeterminada restaurada.",
    "ui.bindingCancelled": "Asignación cancelada.",
    "ui.boundPrefix": "Asignado",
    "preflight.subtitle": "Inicia sesión o crea una cuenta, y luego elige el nombre del piloto y la nave para la salida.",
    "preflight.profileHint": "El nombre del piloto y la nave elegidos quedan fijados para la salida actual.",
    "preflight.actionHint": "Cambia el nombre del piloto o la nave antes de la siguiente salida.",
    "auth.hintResume": "Sesión guardada para {username}. Entrar reanuda esta cuenta.",
    "auth.hintReset": "Restablece la contraseña sin correo. Sustituye la contraseña y cierra las sesiones anteriores.",
    "auth.hintRegister": "Crea una cuenta persistente. Contraseña: 12+ caracteres con mayúscula, minúscula, número y símbolo.",
    "auth.hintLogin": "Entra con tu cuenta. El progreso se recupera del perfil del servidor."
  }
};
const SHIP_ENGINE_AUDIO = {
  scout: {
    primaryType: "triangle",
    secondaryType: "sine",
    baseFreq: 118,
    maxFreq: 196,
    harmonicRatio: 1.92,
    filterMin: 620,
    filterMax: 1260,
    q: 1.4,
    gainScale: 0.95
  },
  hauler: {
    primaryType: "triangle",
    secondaryType: "sine",
    baseFreq: 96,
    maxFreq: 154,
    harmonicRatio: 1.63,
    filterMin: 500,
    filterMax: 980,
    q: 1.15,
    gainScale: 1.08
  },
  interceptor: {
    primaryType: "sawtooth",
    secondaryType: "triangle",
    baseFreq: 142,
    maxFreq: 238,
    harmonicRatio: 2.08,
    filterMin: 760,
    filterMax: 1480,
    q: 1.65,
    gainScale: 0.9
  },
  prospector: {
    primaryType: "triangle",
    secondaryType: "sine",
    baseFreq: 108,
    maxFreq: 176,
    harmonicRatio: 1.74,
    filterMin: 560,
    filterMax: 1180,
    q: 1.25,
    gainScale: 1.02
  }
};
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
const EVENT_BAR_COLORS = {
  turbo: "#ffb37a",
  shield: "#9bd4ff",
  magnet: "#a8ff9d",
  ping: "#fff39c",
  jammer: "#dcb1ff",
  comet: "#89d6ff",
  anomaly: "#c2abff",
  hotspots: "#8ec3ff"
};
const BADGE_TIER_COLORS = [
  "#6a7f98",
  "#6a7f98",
  "#6b95bb",
  "#7d8bda",
  "#8f6ddd",
  "#bf7fe3",
  "#df8cbb",
  "#e39d7f",
  "#e5b86f",
  "#c8dc71",
  "#8ee38a",
  "#8ce6d4"
];
const MUSIC_TRANSITION_MS = 4000;
const MUSIC_CROSSFADE_MS = 10000;
const MUSIC_PREVIEW_VOLUME = 0.12;
const MUSIC_GAMEPLAY_VOLUME = 0.14;
const SFX_MASTER_VOLUME = 0.34;
const ENGINE_IDLE_GAIN = 0.0026;
const ENGINE_MAX_GAIN = 0.018;
const AUDIO_TRACKS = {
  preflight: {
    id: "preflight-spacyloop",
    src: "/audio/music/preflight-spacyloop.ogg",
    volume: MUSIC_PREVIEW_VOLUME,
    loop: true
  },
  gameplay: [
    {
      id: "gameplay-calm-ambient-1",
      src: "/audio/music/gameplay-calm-ambient-1.mp3",
      volume: MUSIC_GAMEPLAY_VOLUME
    },
    {
      id: "gameplay-ambient-relaxing-loop",
      src: "/audio/music/gameplay-ambient-relaxing-loop.ogg",
      volume: MUSIC_GAMEPLAY_VOLUME
    }
  ]
};
const ASTEROID_BREAK_VARIANTS = [
  { thunk: 116, thunkEnd: 72, noiseA: 720, noiseB: 1420, grains: 4, tail: 0.22, gain: 0.052 },
  { thunk: 128, thunkEnd: 76, noiseA: 860, noiseB: 1680, grains: 5, tail: 0.2, gain: 0.048 },
  { thunk: 108, thunkEnd: 66, noiseA: 640, noiseB: 1360, grains: 4, tail: 0.24, gain: 0.054 },
  { thunk: 136, thunkEnd: 82, noiseA: 920, noiseB: 1740, grains: 5, tail: 0.18, gain: 0.047 },
  { thunk: 120, thunkEnd: 74, noiseA: 780, noiseB: 1520, grains: 6, tail: 0.21, gain: 0.05 },
  { thunk: 112, thunkEnd: 68, noiseA: 700, noiseB: 1480, grains: 5, tail: 0.23, gain: 0.053 },
  { thunk: 132, thunkEnd: 80, noiseA: 960, noiseB: 1820, grains: 4, tail: 0.19, gain: 0.046 },
  { thunk: 118, thunkEnd: 70, noiseA: 740, noiseB: 1450, grains: 5, tail: 0.22, gain: 0.051 },
  { thunk: 124, thunkEnd: 78, noiseA: 840, noiseB: 1640, grains: 6, tail: 0.2, gain: 0.049 },
  { thunk: 104, thunkEnd: 64, noiseA: 620, noiseB: 1320, grains: 4, tail: 0.25, gain: 0.055 }
];

function readStoredLanguage() {
  try {
    const rawValue = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (LANGUAGE_OPTIONS.some((option) => option.id === rawValue)) {
      return rawValue;
    }
  } catch {
    // Ignore storage failure and fall back to default language.
  }
  return DEFAULT_LANGUAGE;
}

function persistLanguage(languageId) {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, languageId);
  } catch {
    // Ignore storage failures and keep runtime state only.
  }
}

let currentLanguage = readStoredLanguage();

function getLanguageBundle(languageId = currentLanguage) {
  return TRANSLATIONS[languageId] || TRANSLATIONS[DEFAULT_LANGUAGE];
}

function t(key, params = {}) {
  const bundle = getLanguageBundle();
  const fallback = TRANSLATIONS[DEFAULT_LANGUAGE][key];
  const template = bundle[key] || fallback || key;
  return template.replace(/\{(\w+)\}/g, (_match, token) => {
    const value = params[token];
    return value === undefined || value === null ? "" : String(value);
  });
}

function localizeRuntimeText(text) {
  const source = String(text || "");
  if (currentLanguage === "en" || source.length === 0) {
    return source;
  }
  const exactMap = {
    "Ready to enter the sector.": currentLanguage === "ru"
      ? "Готов ко входу в сектор."
      : "Listo para entrar al sector.",
    "Saved session removed. Sign in again.": currentLanguage === "ru"
      ? "Сохранённая сессия удалена. Войдите снова."
      : "La sesión guardada fue eliminada. Vuelve a iniciar sesión.",
    "Connecting to sector...": currentLanguage === "ru"
      ? "Подключение к сектору..."
      : "Conectando al sector...",
    "Connected. Authenticating...": currentLanguage === "ru"
      ? "Подключено. Идёт авторизация..."
      : "Conectado. Autenticando...",
    "Connection failed. Check server and launch again.": currentLanguage === "ru"
      ? "Подключение не удалось. Проверь сервер и попробуй снова."
      : "La conexión falló. Revisa el servidor y vuelve a intentarlo.",
    "Create a code or join a friend.": currentLanguage === "ru"
      ? "Создайте код или присоединитесь к другу."
      : "Crea un código o únete a un amigo.",
    "Create or join a party.": currentLanguage === "ru"
      ? "Создайте группу или войдите в существующую."
      : "Crea un grupo o únete a uno.",
    "Public sector is live.": currentLanguage === "ru"
      ? "Общий сектор активен."
      : "El sector público está activo.",
    "Public world unavailable.": currentLanguage === "ru"
      ? "Общий мир недоступен."
      : "El mundo público no está disponible.",
    "Disconnected. Reconnecting...": currentLanguage === "ru"
      ? "Соединение потеряно. Переподключение..."
      : "Desconectado. Reconectando...",
    "Connection error.": currentLanguage === "ru"
      ? "Ошибка соединения."
      : "Error de conexión.",
    "Room services unavailable.": currentLanguage === "ru"
      ? "Сервисы комнаты недоступны."
      : "Los servicios de sala no están disponibles.",
    "Server is disconnected.": currentLanguage === "ru"
      ? "Сервер отключён."
      : "El servidor está desconectado.",
    "Creating code...": currentLanguage === "ru"
      ? "Создание кода..."
      : "Creando código...",
    "Creating private room...": currentLanguage === "ru"
      ? "Создание приватной комнаты..."
      : "Creando sala privada...",
    "Returning to public world...": currentLanguage === "ru"
      ? "Возврат в общий мир..."
      : "Volviendo al mundo público...",
    "Enter a 6-character party code.": currentLanguage === "ru"
      ? "Введите 6-символьный код группы."
      : "Introduce un código de grupo de 6 caracteres.",
    "Enter a 6-character room code.": currentLanguage === "ru"
      ? "Введите 6-символьный код комнаты."
      : "Introduce un código de sala de 6 caracteres.",
    "No private room code to copy.": currentLanguage === "ru"
      ? "Нет кода приватной комнаты для копирования."
      : "No hay código de sala privada para copiar.",
    "No party code to copy.": currentLanguage === "ru"
      ? "Нет кода группы для копирования."
      : "No hay código de grupo para copiar.",
    "Mouse flight released. Keyboard flight active.": currentLanguage === "ru"
      ? "Мышиный полёт отключён. Активно управление с клавиатуры."
      : "Vuelo con ratón liberado. Control con teclado activo.",
    "Profile sync pending.": currentLanguage === "ru"
      ? "Синхронизация профиля ожидается."
      : "Sincronización del perfil pendiente.",
    "Profile ready.": currentLanguage === "ru"
      ? "Профиль готов."
      : "Perfil listo.",
    "Settings synced locally.": currentLanguage === "ru"
      ? "Настройки сохранены локально."
      : "Ajustes sincronizados localmente.",
    "Updating home base...": currentLanguage === "ru"
      ? "Обновление домашней базы..."
      : "Actualizando base principal...",
    "Charging long-range transfer...": currentLanguage === "ru"
      ? "Зарядка дальнего перехода..."
      : "Cargando transferencia de largo alcance...",
    "Accepting expedition lead...": currentLanguage === "ru"
      ? "Принятие экспедиционного задания..."
      : "Aceptando misión de expedición...",
    "Account forgotten. Sign in or create a new account.": currentLanguage === "ru"
      ? "Аккаунт забыт. Войдите или создайте новый."
      : "Cuenta olvidada. Inicia sesión o crea una nueva.",
    "Saved session is unavailable. Sign in again.": currentLanguage === "ru"
      ? "Сохранённая сессия недоступна. Войдите снова."
      : "La sesión guardada no está disponible. Vuelve a iniciar sesión.",
    "Saved session expired. Sign in again.": currentLanguage === "ru"
      ? "Сохранённая сессия истекла. Войдите снова."
      : "La sesión guardada expiró. Vuelve a iniciar sesión.",
    "Login must be 3-24 chars: a-z, 0-9, ., _, -.": currentLanguage === "ru"
      ? "Логин должен быть длиной 3-24 символа: a-z, 0-9, ., _, -."
      : "El usuario debe tener 3-24 caracteres: a-z, 0-9, ., _, -.",
    "Password confirmation does not match.": currentLanguage === "ru"
      ? "Подтверждение пароля не совпадает."
      : "La confirmación de la contraseña no coincide.",
    "Invalid username or password.": currentLanguage === "ru"
      ? "Неверный логин или пароль."
      : "Usuario o contraseña no válidos.",
    "This account is already active in another session.": currentLanguage === "ru"
      ? "Этот аккаунт уже активен в другой сессии."
      : "Esta cuenta ya está activa en otra sesión.",
    "Please wait a moment before the next auth attempt.": currentLanguage === "ru"
      ? "Подождите немного перед следующей попыткой входа."
      : "Espera un momento antes del siguiente intento de autenticación.",
    "Account not found for password reset.": currentLanguage === "ru"
      ? "Аккаунт для сброса пароля не найден."
      : "No se encontró la cuenta para restablecer la contraseña.",
    "Enter your password to sign in.": currentLanguage === "ru"
      ? "Введите пароль для входа."
      : "Introduce tu contraseña para entrar.",
    "Enter account password to sign in.": currentLanguage === "ru"
      ? "Введите пароль аккаунта для входа."
      : "Introduce la contraseña de la cuenta para entrar.",
    "Choose a new password for this account.": currentLanguage === "ru"
      ? "Выберите новый пароль для этого аккаунта."
      : "Elige una nueva contraseña para esta cuenta.",
    "Create a persistent account for this pilot.": currentLanguage === "ru"
      ? "Создайте постоянный аккаунт для этого пилота."
      : "Crea una cuenta persistente para este piloto.",
    "Strong password generated and ready to use.": currentLanguage === "ru"
      ? "Надёжный пароль сгенерирован и готов к использованию."
      : "Se generó una contraseña segura y está lista para usarse.",
    "Strong password generated and copied to clipboard.": currentLanguage === "ru"
      ? "Надёжный пароль сгенерирован и скопирован в буфер."
      : "Se generó una contraseña segura y se copió al portapapeles.",
    "Connection lost. Progress will resume on reconnect.": currentLanguage === "ru"
      ? "Соединение потеряно. Прогресс продолжится после переподключения."
      : "Se perdió la conexión. El progreso continuará al reconectar.",
    "Profile services unavailable.": currentLanguage === "ru"
      ? "Сервисы профиля недоступны."
      : "Los servicios de perfil no están disponibles.",
    "Navigation grid ready.": currentLanguage === "ru"
      ? "Навигационная сетка готова."
      : "La malla de navegación está lista.",
    "Authenticated.": currentLanguage === "ru"
      ? "Авторизация выполнена."
      : "Autenticado.",
    "Authentication complete.": currentLanguage === "ru"
      ? "Авторизация завершена."
      : "Autenticación completada.",
    "Private room active.": currentLanguage === "ru"
      ? "Приватная комната активна."
      : "La sala privada está activa.",
    "Public world active.": currentLanguage === "ru"
      ? "Общий мир активен."
      : "El mundo público está activo.",
    "Entered public world.": currentLanguage === "ru"
      ? "Вы вошли в общий мир."
      : "Entraste al mundo público.",
    "Room action failed.": currentLanguage === "ru"
      ? "Операция комнаты не выполнена."
      : "La acción de sala falló.",
    "Party action failed.": currentLanguage === "ru"
      ? "Операция группы не выполнена."
      : "La acción de grupo falló.",
    "Party code ready.": currentLanguage === "ru"
      ? "Код группы готов."
      : "Código de grupo listo.",
    "Joined party.": currentLanguage === "ru"
      ? "Вы присоединились к группе."
      : "Te uniste al grupo.",
    "No active party.": currentLanguage === "ru"
      ? "Активной группы нет."
      : "No hay grupo activo.",
    "Base operation failed.": currentLanguage === "ru"
      ? "Операция базы не выполнена."
      : "La operación de base falló.",
    "No new frontier leads right now.": currentLanguage === "ru"
      ? "Сейчас новых дальних наводок нет."
      : "Ahora no hay nuevas pistas fronterizas.",
    "Returned to the public sector.": currentLanguage === "ru"
      ? "Вы вернулись в общий сектор."
      : "Has vuelto al sector público.",
    "Choose your next sortie and reconnect.": currentLanguage === "ru"
      ? "Выберите следующий вылет и подключитесь снова."
      : "Elige tu siguiente salida y vuelve a conectar.",
    "Choose your pilot and relaunch when ready.": currentLanguage === "ru"
      ? "Выберите пилота и выходите в следующий вылет, когда будете готовы."
      : "Elige tu piloto y vuelve a salir cuando estés listo.",
    "Generated a strong password. Store it safely before launch.": currentLanguage === "ru"
      ? "Надёжный пароль создан. Сохраните его перед вылетом."
      : "Se generó una contraseña segura. Guárdala antes de la salida.",
    "Profile synchronized.": currentLanguage === "ru"
      ? "Профиль синхронизирован."
      : "Perfil sincronizado.",
    "Left party and returned to public space.": currentLanguage === "ru"
      ? "Вы покинули группу и вернулись в общий мир."
      : "Saliste del grupo y volviste al espacio público.",
    "Saved session not available.": currentLanguage === "ru"
      ? "Сохранённая сессия недоступна."
      : "La sesión guardada no está disponible.",
    "Syncing profile...": currentLanguage === "ru"
      ? "Синхронизация профиля..."
      : "Sincronizando perfil...",
    "Contract completed. New assignment unlocked.": currentLanguage === "ru"
      ? "Контракт выполнен. Новое задание разблокировано."
      : "Contrato completado. Nueva misión desbloqueada.",
    "Default audio levels restored.": currentLanguage === "ru"
      ? "Стандартные уровни звука восстановлены."
      : "Se restauraron los niveles de audio predeterminados.",
    "Default key layout restored.": currentLanguage === "ru"
      ? "Стандартная раскладка восстановлена."
      : "Se restauró la asignación predeterminada.",
    "Binding capture cancelled.": t("ui.bindingCancelled")
  };
  if (exactMap[source]) {
    return exactMap[source];
  }
  let match = source.match(/^Ready to resume (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Готово к возврату ${match[1]}.`
      : `Listo para reanudar ${match[1]}.`;
  }
  match = source.match(/^Promoted to (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Повышение: ${match[1]}.`
      : `Ascenso a ${match[1]}.`;
  }
  match = source.match(/^Username (.+) is already taken\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Логин ${match[1]} уже занят.`
      : `El usuario ${match[1]} ya está ocupado.`;
  }
  match = source.match(/^Account (.+) ready\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Аккаунт ${match[1]} готов.`
      : `La cuenta ${match[1]} está lista.`;
  }
  match = source.match(/^Signed in as (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Вход выполнен как ${match[1]}.`
      : `Sesión iniciada como ${match[1]}.`;
  }
  match = source.match(/^Resumed session for (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Сессия для ${match[1]} восстановлена.`
      : `Sesión reanudada para ${match[1]}.`;
  }
  match = source.match(/^Teleported to (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Выполнен телепорт к ${match[1]}.`
      : `Teletransportado a ${match[1]}.`;
  }
  match = source.match(/^Expedition accepted\. Reach (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Экспедиция принята. Доберитесь до ${match[1]}.`
      : `Expedición aceptada. Llega a ${match[1]}.`;
  }
  match = source.match(/^Expedition to (.+) is already active\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Экспедиция к ${match[1]} уже активна.`
      : `La expedición a ${match[1]} ya está activa.`;
  }
  match = source.match(/^Expedition complete\. New lead unlocked: (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Экспедиция завершена. Открыта новая наводка: ${match[1]}.`
      : `Expedición completada. Nueva pista desbloqueada: ${match[1]}.`;
  }
  match = source.match(/^Expedition complete\. All frontier relays are charted\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? "Экспедиция завершена. Все дальние станции нанесены на карту."
      : "Expedición completada. Todas las estaciones fronterizas ya están cartografiadas.";
  }
  match = source.match(/^Party code ready: ([A-Z0-9]{6})$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Код группы готов: ${match[1]}`
      : `Código de grupo listo: ${match[1]}`;
  }
  match = source.match(/^Party code ([A-Z0-9]{6}) is invalid\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Код группы ${match[1]} недействителен.`
      : `El código de grupo ${match[1]} no es válido.`;
  }
  match = source.match(/^You are already the leader of ([A-Z0-9]{6})\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Вы уже лидер группы ${match[1]}.`
      : `Ya eres el líder de ${match[1]}.`;
  }
  match = source.match(/^Party code must be ([0-9]+) characters\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Код группы должен содержать ${match[1]} символов.`
      : `El código de grupo debe tener ${match[1]} caracteres.`;
  }
  match = source.match(/^Private room ready: ([A-Z0-9]{6})$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Приватная комната готова: ${match[1]}`
      : `Sala privada lista: ${match[1]}`;
  }
  match = source.match(/^Room code ([A-Z0-9]{6}) is invalid\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Код комнаты ${match[1]} недействителен.`
      : `El código de sala ${match[1]} no es válido.`;
  }
  match = source.match(/^Joined private room ([A-Z0-9]{6})\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Вы вошли в приватную комнату ${match[1]}.`
      : `Entraste a la sala privada ${match[1]}.`;
  }
  match = source.match(/^Entered (private room|public world) (.+)\.$/);
  if (match) {
    if (currentLanguage === "ru") {
      return match[1] === "private room"
        ? `Вы вошли в приватную комнату ${match[2]}.`
        : `Вы вошли в общий мир ${match[2]}.`;
    }
    return match[1] === "private room"
      ? `Entraste a la sala privada ${match[2]}.`
      : `Entraste al mundo público ${match[2]}.`;
  }
  match = source.match(/^Joined ([A-Z0-9]{6})\. Spawned near (.+) in (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Вы присоединились к ${match[1]}. Спавн рядом с ${match[2]} в ${match[3]}.`
      : `Te uniste a ${match[1]}. Reapareciste junto a ${match[2]} en ${match[3]}.`;
  }
  match = source.match(/^Mouse sensitivity ([0-9.]+x)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Чувствительность мыши ${match[1]}.`
      : `Sensibilidad del ratón ${match[1]}.`;
  }
  match = source.match(/^(Music|Interface|Events) ([0-9]+%)\.$/);
  if (match) {
    const label =
      match[1] === "Music"
        ? currentLanguage === "ru"
          ? "Музыка"
          : "Música"
        : match[1] === "Interface"
          ? currentLanguage === "ru"
            ? "Интерфейс"
            : "Interfaz"
          : currentLanguage === "ru"
            ? "События"
            : "Eventos";
    return `${label} ${match[2]}.`;
  }
  match = source.match(/^Press key\.\.\. (.+) · Esc$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Нажмите клавишу... ${match[1]} · Esc`
      : `Pulsa una tecla... ${match[1]} · Esc`;
  }
  match = source.match(/^Bound (.+)\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Назначено ${match[1]}.`
      : `Asignado ${match[1]}.`;
  }
  match = source.match(/^Joining ([A-Z0-9]{6})\.\.\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Подключение к ${match[1]}...`
      : `Uniéndose a ${match[1]}...`;
  }
  match = source.match(/^Joining room ([A-Z0-9]{6})\.\.\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Подключение к комнате ${match[1]}...`
      : `Uniéndose a la sala ${match[1]}...`;
  }
  match = source.match(/^Copied room code ([A-Z0-9]{6})\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Код комнаты ${match[1]} скопирован.`
      : `Código de sala ${match[1]} copiado.`;
  }
  match = source.match(/^Could not copy ([A-Z0-9]{6})\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Не удалось скопировать ${match[1]}.`
      : `No se pudo copiar ${match[1]}.`;
  }
  match = source.match(/^Copied party code ([A-Z0-9]{6})\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Код группы ${match[1]} скопирован.`
      : `Código de grupo ${match[1]} copiado.`;
  }
  match = source.match(/^Could not copy party code ([A-Z0-9]{6})\.$/);
  if (match) {
    return currentLanguage === "ru"
      ? `Не удалось скопировать код группы ${match[1]}.`
      : `No se pudo copiar el código de grupo ${match[1]}.`;
  }
  return source;
}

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
playersPanel.style.top = "44px";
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

const partyToggleButton = document.createElement("button");
partyToggleButton.type = "button";
partyToggleButton.textContent = "Crew";
partyToggleButton.style.position = "fixed";
partyToggleButton.style.top = "12px";
partyToggleButton.style.left = "50%";
partyToggleButton.style.transform = "translateX(-50%)";
partyToggleButton.style.display = "none";
partyToggleButton.style.zIndex = "13";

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
preflightSubtitle.textContent = t("preflight.subtitle");
preflightSubtitle.style.marginTop = "6px";
preflightSubtitle.style.fontFamily = "monospace";
preflightSubtitle.style.fontSize = "11px";
preflightSubtitle.style.lineHeight = "1.45";
preflightSubtitle.style.color = "#9bc3e2";

const accountDivider = document.createElement("div");
accountDivider.style.margin = "10px 0 8px";
accountDivider.style.height = "1px";
accountDivider.style.background = "rgba(130, 182, 225, 0.2)";

const accountHeader = document.createElement("div");
accountHeader.textContent = "Account";
accountHeader.style.fontSize = "11px";
accountHeader.style.letterSpacing = "0.08em";
accountHeader.style.textTransform = "uppercase";
accountHeader.style.color = "#9bc3e2";

const accountModeRow = document.createElement("div");
accountModeRow.style.display = "flex";
accountModeRow.style.gap = "6px";
accountModeRow.style.marginTop = "8px";
accountModeRow.style.flexWrap = "wrap";

const resumeModeButton = document.createElement("button");
resumeModeButton.type = "button";
resumeModeButton.textContent = "Resume";
stylePartyButton(resumeModeButton);
resumeModeButton.style.fontSize = "10px";

const loginModeButton = document.createElement("button");
loginModeButton.type = "button";
loginModeButton.textContent = "Sign in";
stylePartyButton(loginModeButton);
loginModeButton.style.fontSize = "10px";

const resetModeButton = document.createElement("button");
resetModeButton.type = "button";
resetModeButton.textContent = "Reset";
stylePartyButton(resetModeButton);
resetModeButton.style.fontSize = "10px";

const registerModeButton = document.createElement("button");
registerModeButton.type = "button";
registerModeButton.textContent = "Create";
stylePartyButton(registerModeButton);
registerModeButton.style.fontSize = "10px";

const signOutButton = document.createElement("button");
signOutButton.type = "button";
signOutButton.textContent = "Forget";
stylePartyButton(signOutButton);
signOutButton.style.fontSize = "10px";

accountModeRow.append(
  resumeModeButton,
  loginModeButton,
  resetModeButton,
  registerModeButton,
  signOutButton
);

const accountControls = document.createElement("div");
accountControls.style.display = "grid";
accountControls.style.gridTemplateColumns = "1fr";
accountControls.style.gap = "6px";
accountControls.style.marginTop = "8px";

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

const accountUsernameInput = document.createElement("input");
accountUsernameInput.type = "text";
accountUsernameInput.placeholder = "Login";
accountUsernameInput.maxLength = 24;
accountUsernameInput.autocomplete = "username";
accountUsernameInput.spellcheck = false;
stylePanelInput(accountUsernameInput);

const accountPasswordRow = document.createElement("div");
accountPasswordRow.style.display = "grid";
accountPasswordRow.style.gridTemplateColumns = "1fr auto auto";
accountPasswordRow.style.gap = "6px";

const accountPasswordInput = document.createElement("input");
accountPasswordInput.type = "password";
accountPasswordInput.placeholder = "Password";
accountPasswordInput.maxLength = 128;
accountPasswordInput.autocomplete = "current-password";
accountPasswordInput.spellcheck = false;
stylePanelInput(accountPasswordInput);

const generatePasswordButton = document.createElement("button");
generatePasswordButton.type = "button";
generatePasswordButton.textContent = "Generate";
stylePartyButton(generatePasswordButton);
generatePasswordButton.style.fontSize = "10px";
generatePasswordButton.style.padding = "5px 9px";

const togglePasswordVisibilityButton = document.createElement("button");
togglePasswordVisibilityButton.type = "button";
togglePasswordVisibilityButton.textContent = "Show";
stylePartyButton(togglePasswordVisibilityButton);
togglePasswordVisibilityButton.style.fontSize = "10px";
togglePasswordVisibilityButton.style.padding = "5px 9px";

accountPasswordRow.append(
  accountPasswordInput,
  generatePasswordButton,
  togglePasswordVisibilityButton
);

const accountConfirmInput = document.createElement("input");
accountConfirmInput.type = "password";
accountConfirmInput.placeholder = "Repeat password";
accountConfirmInput.maxLength = 128;
accountConfirmInput.autocomplete = "new-password";
accountConfirmInput.spellcheck = false;
stylePanelInput(accountConfirmInput);

accountControls.append(
  accountUsernameInput,
  accountPasswordRow,
  accountConfirmInput
);

const accountHint = document.createElement("div");
accountHint.style.marginTop = "6px";
accountHint.style.color = "#9bc3e2";
accountHint.style.minHeight = "28px";
accountHint.style.fontSize = "10px";
accountHint.style.lineHeight = "1.45";
accountHint.textContent =
  "Password: 12+ chars with upper, lower, digit and symbol.";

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
profileHint.textContent = t("preflight.profileHint");

const panelDivider = document.createElement("div");
panelDivider.style.margin = "10px 0 8px";
panelDivider.style.height = "1px";
panelDivider.style.background = "rgba(130, 182, 225, 0.2)";

const partyHeader = document.createElement("div");
partyHeader.textContent = "Crew";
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

const partyCollapseButton = document.createElement("button");
partyCollapseButton.type = "button";
partyCollapseButton.textContent = "Hide";
stylePartyButton(partyCollapseButton);
partyCollapseButton.style.padding = "4px 8px";
partyCollapseButton.style.fontSize = "10px";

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

const copyPartyButton = document.createElement("button");
copyPartyButton.type = "button";
copyPartyButton.textContent = "Copy";
stylePartyButton(copyPartyButton);

partyControls.append(createPartyButton, joinPartyInput, joinPartyButton, copyPartyButton);

const partyStatus = document.createElement("div");
partyStatus.style.marginTop = "6px";
partyStatus.style.minHeight = "15px";
partyStatus.style.color = "#9bc3e2";

const roomDivider = document.createElement("div");
roomDivider.style.margin = "10px 0 8px";
roomDivider.style.height = "1px";
roomDivider.style.background = "rgba(130, 182, 225, 0.2)";

const roomHeader = document.createElement("div");
roomHeader.textContent = "Room";
roomHeader.style.fontSize = "11px";
roomHeader.style.letterSpacing = "0.08em";
roomHeader.style.textTransform = "uppercase";
roomHeader.style.color = "#9bc3e2";

const roomSummaryLabel = document.createElement("div");
roomSummaryLabel.style.marginTop = "4px";
roomSummaryLabel.style.color = "#d9f7ff";

const roomControls = document.createElement("div");
roomControls.style.display = "flex";
roomControls.style.alignItems = "center";
roomControls.style.gap = "6px";
roomControls.style.marginTop = "8px";
roomControls.style.flexWrap = "wrap";

const createRoomButton = document.createElement("button");
createRoomButton.type = "button";
createRoomButton.textContent = "Private";
stylePartyButton(createRoomButton);

const joinRoomInput = document.createElement("input");
joinRoomInput.type = "text";
joinRoomInput.placeholder = "Room code";
joinRoomInput.maxLength = 6;
joinRoomInput.autocapitalize = "characters";
joinRoomInput.autocomplete = "off";
joinRoomInput.spellcheck = false;
joinRoomInput.style.flex = "1";
joinRoomInput.style.minWidth = "94px";
stylePanelInput(joinRoomInput);

const joinRoomButton = document.createElement("button");
joinRoomButton.type = "button";
joinRoomButton.textContent = "Join";
stylePartyButton(joinRoomButton);

const publicRoomButton = document.createElement("button");
publicRoomButton.type = "button";
publicRoomButton.textContent = "Public";
stylePartyButton(publicRoomButton);

const copyRoomButton = document.createElement("button");
copyRoomButton.type = "button";
copyRoomButton.textContent = "Copy";
stylePartyButton(copyRoomButton);

roomControls.append(
  createRoomButton,
  joinRoomInput,
  joinRoomButton,
  publicRoomButton,
  copyRoomButton
);

const roomStatus = document.createElement("div");
roomStatus.style.marginTop = "6px";
roomStatus.style.minHeight = "15px";
roomStatus.style.color = "#9bc3e2";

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
const launchUiState = {
  text: "Ready to enter the sector.",
  tone: "neutral"
};
launchStatus.textContent = localizeRuntimeText(launchUiState.text);

const preflightControlsHint = document.createElement("div");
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
preflightActionHint.textContent = t("preflight.actionHint");
preflightActionHint.style.fontFamily = "monospace";
preflightActionHint.style.fontSize = "10px";
preflightActionHint.style.color = "#7ea3c3";

preflightActionRow.append(preflightActionHint, launchButton);
preflightCard.append(
  preflightTitle,
  preflightSubtitle,
  accountDivider,
  accountHeader,
  accountModeRow,
  accountControls,
  accountHint,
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

stylePartyButton(partyToggleButton);
partyToggleButton.style.padding = "5px 10px";
partyToggleButton.style.fontSize = "10px";
partyToggleButton.style.background = "rgba(9, 18, 28, 0.72)";
document.body.appendChild(partyToggleButton);

const partyHeaderButtons = document.createElement("div");
partyHeaderButtons.style.display = "flex";
partyHeaderButtons.style.alignItems = "center";
partyHeaderButtons.style.gap = "6px";
partyHeaderButtons.append(partyCollapseButton, hangarButton);

partyHeaderRow.append(partyHeader, partyHeaderButtons);
partyPanel.append(
  partyHeaderRow,
  partyCodeLabel,
  partyControls,
  partyStatus,
  roomDivider,
  roomHeader,
  roomSummaryLabel,
  roomControls,
  roomStatus
);
document.body.appendChild(partyPanel);

const careerToggleButton = document.createElement("button");
careerToggleButton.type = "button";
careerToggleButton.textContent = "Career";
stylePartyButton(careerToggleButton);
careerToggleButton.style.position = "fixed";
careerToggleButton.style.top = "12px";
careerToggleButton.style.right = "12px";
careerToggleButton.style.display = "none";
careerToggleButton.style.zIndex = "13";
careerToggleButton.style.padding = "5px 10px";
careerToggleButton.style.fontSize = "10px";
careerToggleButton.style.background = "rgba(9, 18, 28, 0.72)";
document.body.appendChild(careerToggleButton);

const careerPanel = document.createElement("div");
careerPanel.id = "career-panel";
careerPanel.style.position = "fixed";
careerPanel.style.top = "44px";
careerPanel.style.right = "12px";
careerPanel.style.display = "none";
careerPanel.style.width = "min(320px, calc(100vw - 24px))";
careerPanel.style.maxHeight = "min(68vh, 560px)";
careerPanel.style.overflowY = "auto";
careerPanel.style.padding = "8px 10px";
careerPanel.style.fontFamily = "monospace";
careerPanel.style.fontSize = "10px";
careerPanel.style.lineHeight = "1.35";
careerPanel.style.color = "#eef7ff";
careerPanel.style.background = "rgba(9, 18, 28, 0.64)";
careerPanel.style.border = "1px solid rgba(130, 182, 225, 0.28)";
careerPanel.style.borderRadius = "12px";
careerPanel.style.zIndex = "12";
careerPanel.style.backdropFilter = "blur(8px)";
document.body.appendChild(careerPanel);

const settingsToggleButton = document.createElement("button");
settingsToggleButton.type = "button";
settingsToggleButton.textContent = "Settings";
stylePartyButton(settingsToggleButton);
settingsToggleButton.style.position = "fixed";
settingsToggleButton.style.right = "12px";
settingsToggleButton.style.bottom = "48px";
settingsToggleButton.style.zIndex = "21";
settingsToggleButton.style.padding = "5px 10px";
settingsToggleButton.style.fontSize = "10px";
settingsToggleButton.style.background = "rgba(9, 18, 28, 0.72)";
document.body.appendChild(settingsToggleButton);

const settingsPanel = document.createElement("div");
settingsPanel.id = "settings-panel";
settingsPanel.style.position = "fixed";
settingsPanel.style.right = "12px";
settingsPanel.style.bottom = "84px";
settingsPanel.style.display = "none";
settingsPanel.style.width = "min(320px, calc(100vw - 24px))";
settingsPanel.style.maxHeight = "min(68vh, 560px)";
settingsPanel.style.overflowY = "auto";
settingsPanel.style.padding = "8px 10px";
settingsPanel.style.fontFamily = "monospace";
settingsPanel.style.fontSize = "10px";
settingsPanel.style.lineHeight = "1.35";
settingsPanel.style.color = "#eef7ff";
settingsPanel.style.background = "rgba(9, 18, 28, 0.64)";
settingsPanel.style.border = "1px solid rgba(130, 182, 225, 0.28)";
settingsPanel.style.borderRadius = "12px";
settingsPanel.style.zIndex = "21";
settingsPanel.style.backdropFilter = "blur(8px)";
document.body.appendChild(settingsPanel);

const languageToggleButton = document.createElement("button");
languageToggleButton.type = "button";
stylePartyButton(languageToggleButton);
languageToggleButton.style.position = "fixed";
languageToggleButton.style.left = "12px";
languageToggleButton.style.top = "50%";
languageToggleButton.style.transform = "translateY(-50%)";
languageToggleButton.style.zIndex = "21";
languageToggleButton.style.padding = "6px 10px";
languageToggleButton.style.fontSize = "10px";
languageToggleButton.style.background = "rgba(9, 18, 28, 0.72)";
document.body.appendChild(languageToggleButton);

const languagePanel = document.createElement("div");
languagePanel.id = "language-panel";
languagePanel.style.position = "fixed";
languagePanel.style.left = "62px";
languagePanel.style.top = "50%";
languagePanel.style.transform = "translateY(-50%)";
languagePanel.style.display = "none";
languagePanel.style.padding = "8px";
languagePanel.style.fontFamily = "monospace";
languagePanel.style.fontSize = "10px";
languagePanel.style.lineHeight = "1.35";
languagePanel.style.color = "#eef7ff";
languagePanel.style.background = "rgba(9, 18, 28, 0.64)";
languagePanel.style.border = "1px solid rgba(130, 182, 225, 0.28)";
languagePanel.style.borderRadius = "12px";
languagePanel.style.zIndex = "21";
languagePanel.style.backdropFilter = "blur(8px)";
document.body.appendChild(languagePanel);

const controlsHint = document.createElement("div");
controlsHint.id = "controls-hint";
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

const controlModeButton = document.createElement("button");
controlModeButton.type = "button";
stylePartyButton(controlModeButton);
controlModeButton.style.position = "fixed";
controlModeButton.style.right = "12px";
controlModeButton.style.bottom = "12px";
controlModeButton.style.zIndex = "12";
controlModeButton.style.fontSize = "10px";
controlModeButton.style.padding = "6px 10px";
document.body.appendChild(controlModeButton);

const mouseAimMarker = document.createElement("div");
mouseAimMarker.style.position = "fixed";
mouseAimMarker.style.left = "50%";
mouseAimMarker.style.top = "50%";
mouseAimMarker.style.width = "24px";
mouseAimMarker.style.height = "24px";
mouseAimMarker.style.borderRadius = "999px";
mouseAimMarker.style.border = "1px solid rgba(148, 214, 255, 0.72)";
mouseAimMarker.style.boxShadow =
  "0 0 18px rgba(118, 201, 255, 0.18), inset 0 0 12px rgba(118, 201, 255, 0.08)";
mouseAimMarker.style.background = "rgba(9, 18, 28, 0.16)";
mouseAimMarker.style.pointerEvents = "none";
mouseAimMarker.style.zIndex = "11";
mouseAimMarker.style.display = "none";
mouseAimMarker.style.transform = "translate(-50%, -50%)";
document.body.appendChild(mouseAimMarker);

const mouseAimDot = document.createElement("div");
mouseAimDot.style.position = "absolute";
mouseAimDot.style.left = "50%";
mouseAimDot.style.top = "50%";
mouseAimDot.style.width = "4px";
mouseAimDot.style.height = "4px";
mouseAimDot.style.borderRadius = "999px";
mouseAimDot.style.background = "#9fe2ff";
mouseAimDot.style.transform = "translate(-50%, -50%)";
mouseAimMarker.appendChild(mouseAimDot);

const fireDirectionMarker = document.createElement("div");
fireDirectionMarker.style.position = "fixed";
fireDirectionMarker.style.left = "50%";
fireDirectionMarker.style.top = "50%";
fireDirectionMarker.style.width = "18px";
fireDirectionMarker.style.height = "18px";
fireDirectionMarker.style.pointerEvents = "none";
fireDirectionMarker.style.zIndex = "11";
fireDirectionMarker.style.display = "none";
fireDirectionMarker.style.transform = "translate(-50%, -50%)";
document.body.appendChild(fireDirectionMarker);

const fireMarkerH = document.createElement("div");
fireMarkerH.style.position = "absolute";
fireMarkerH.style.left = "50%";
fireMarkerH.style.top = "50%";
fireMarkerH.style.width = "14px";
fireMarkerH.style.height = "1px";
fireMarkerH.style.background = "rgba(255, 208, 122, 0.92)";
fireMarkerH.style.boxShadow = "0 0 10px rgba(255, 196, 110, 0.24)";
fireMarkerH.style.transform = "translate(-50%, -50%)";
fireDirectionMarker.appendChild(fireMarkerH);

const fireMarkerV = document.createElement("div");
fireMarkerV.style.position = "absolute";
fireMarkerV.style.left = "50%";
fireMarkerV.style.top = "50%";
fireMarkerV.style.width = "1px";
fireMarkerV.style.height = "14px";
fireMarkerV.style.background = "rgba(255, 208, 122, 0.92)";
fireMarkerV.style.boxShadow = "0 0 10px rgba(255, 196, 110, 0.24)";
fireMarkerV.style.transform = "translate(-50%, -50%)";
fireDirectionMarker.appendChild(fireMarkerV);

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
homeLabel.textContent = t("ui.home").toUpperCase();
homeLabel.style.marginTop = "2px";
homeLabel.style.textAlign = "center";
homeMarker.append(homeArrow, homeLabel);
document.body.appendChild(homeMarker);

const missionMarker = document.createElement("div");
missionMarker.id = "mission-marker";
missionMarker.style.position = "fixed";
missionMarker.style.display = "none";
missionMarker.style.transform = "translate(-50%, -50%)";
missionMarker.style.padding = "4px 8px";
missionMarker.style.border = "1px solid rgba(255, 205, 140, 0.56)";
missionMarker.style.borderRadius = "8px";
missionMarker.style.background = "rgba(25, 18, 10, 0.78)";
missionMarker.style.color = "#ffd7a2";
missionMarker.style.pointerEvents = "none";
missionMarker.style.fontFamily = "monospace";
missionMarker.style.fontSize = "11px";
missionMarker.style.lineHeight = "1.2";
missionMarker.style.zIndex = "11";

const missionArrow = document.createElement("div");
missionArrow.textContent = "▲";
missionArrow.style.fontSize = "13px";
missionArrow.style.textAlign = "center";
missionArrow.style.transformOrigin = "50% 50%";

const missionLabel = document.createElement("div");
missionLabel.textContent = t("ui.objective").toUpperCase();
missionLabel.style.marginTop = "2px";
missionLabel.style.textAlign = "center";
missionMarker.append(missionArrow, missionLabel);
document.body.appendChild(missionMarker);

const impactOverlay = document.createElement("div");
impactOverlay.style.position = "fixed";
impactOverlay.style.inset = "0";
impactOverlay.style.pointerEvents = "none";
impactOverlay.style.zIndex = "9";
impactOverlay.style.opacity = "0";
impactOverlay.style.background =
  "radial-gradient(circle at center, rgba(255,255,255,0.08), rgba(255,255,255,0) 42%)";
document.body.appendChild(impactOverlay);

const statusPanel = document.createElement("div");
statusPanel.id = "status-panel";
statusPanel.style.position = "fixed";
statusPanel.style.top = "76px";
statusPanel.style.left = "12px";
statusPanel.style.display = "none";
statusPanel.style.minWidth = "220px";
statusPanel.style.padding = "6px 8px";
statusPanel.style.fontFamily = "monospace";
statusPanel.style.fontSize = "10px";
statusPanel.style.lineHeight = "1.25";
statusPanel.style.color = "#e7f6ff";
statusPanel.style.background = "rgba(9, 18, 28, 0.42)";
statusPanel.style.border = "1px solid rgba(130, 182, 225, 0.2)";
statusPanel.style.borderRadius = "10px";
statusPanel.style.backdropFilter = "blur(6px)";
statusPanel.style.pointerEvents = "none";
statusPanel.style.zIndex = "10";
document.body.appendChild(statusPanel);

const scannerPanel = document.createElement("div");
scannerPanel.id = "scanner-panel";
scannerPanel.style.position = "fixed";
scannerPanel.style.right = "12px";
scannerPanel.style.bottom = "12px";
scannerPanel.style.display = "none";
scannerPanel.style.width = "162px";
scannerPanel.style.padding = "8px 8px 10px";
scannerPanel.style.fontFamily = "monospace";
scannerPanel.style.fontSize = "10px";
scannerPanel.style.color = "#9bc3e2";
scannerPanel.style.background = "rgba(9, 18, 28, 0.44)";
scannerPanel.style.border = "1px solid rgba(130, 182, 225, 0.2)";
scannerPanel.style.borderRadius = "14px";
scannerPanel.style.backdropFilter = "blur(6px)";
scannerPanel.style.pointerEvents = "none";
scannerPanel.style.zIndex = "10";

const scannerHeader = document.createElement("div");
scannerHeader.textContent = `Scanner ${SCANNER_RANGE}u`;
scannerHeader.style.marginBottom = "6px";
scannerHeader.style.letterSpacing = "0.05em";
scannerHeader.style.textTransform = "uppercase";

const scannerCanvas = document.createElement("canvas");
scannerCanvas.width = 288;
scannerCanvas.height = 288;
scannerCanvas.style.width = "144px";
scannerCanvas.style.height = "144px";
scannerCanvas.style.display = "block";

scannerPanel.append(scannerHeader, scannerCanvas);
document.body.appendChild(scannerPanel);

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

function normalizeProfileId(profileId) {
  const candidate = String(profileId || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "");
  if (candidate.length < 12 || candidate.length > 64) {
    return null;
  }
  return candidate;
}

function sanitizeAccountUsernameDraft(username) {
  return String(username || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "")
    .slice(0, ACCOUNT_USERNAME_MAX_LENGTH);
}

function normalizeSessionToken(sessionToken) {
  const token = String(sessionToken || "").trim();
  if (token.length < 24 || token.length > 256) {
    return null;
  }
  return token;
}

function readStoredAuth() {
  try {
    const rawValue = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!rawValue) {
      return {
        username: "",
        sessionToken: null
      };
    }
    const parsed = JSON.parse(rawValue);
    return {
      username: sanitizeAccountUsernameDraft(parsed?.username),
      sessionToken: normalizeSessionToken(parsed?.sessionToken)
    };
  } catch {
    return {
      username: "",
      sessionToken: null
    };
  }
}

function persistAuth(auth) {
  try {
    window.localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        username: sanitizeAccountUsernameDraft(auth?.username),
        sessionToken: normalizeSessionToken(auth?.sessionToken)
      })
    );
  } catch {
    // Ignore storage failures and keep runtime state only.
  }
}

function clearStoredAuth() {
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore storage failures and keep runtime state only.
  }
}

function validatePasswordRules(password) {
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
    return "Password needs a lowercase letter.";
  }
  if (!/[A-Z]/.test(value)) {
    return "Password needs an uppercase letter.";
  }
  if (!/\d/.test(value)) {
    return "Password needs a digit.";
  }
  if (!/[^A-Za-z0-9]/.test(value)) {
    return "Password needs a symbol.";
  }
  return null;
}

function randomIndex(limit) {
  const safeLimit = Math.max(1, Math.floor(Number(limit) || 1));
  if (
    typeof window !== "undefined" &&
    window.crypto &&
    typeof window.crypto.getRandomValues === "function"
  ) {
    const values = new Uint32Array(1);
    window.crypto.getRandomValues(values);
    return values[0] % safeLimit;
  }
  return Math.floor(Math.random() * safeLimit);
}

function shuffleArrayInPlace(values) {
  for (let i = values.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1);
    const temp = values[i];
    values[i] = values[j];
    values[j] = temp;
  }
  return values;
}

function generateStrongPassword() {
  const lowercase = "abcdefghijkmnopqrstuvwxyz";
  const uppercase = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const digits = "23456789";
  const symbols = "!@#$%*-_?";
  const all = `${lowercase}${uppercase}${digits}${symbols}`;
  const chars = [
    lowercase[randomIndex(lowercase.length)],
    uppercase[randomIndex(uppercase.length)],
    digits[randomIndex(digits.length)],
    symbols[randomIndex(symbols.length)]
  ];

  while (chars.length < GENERATED_PASSWORD_LENGTH) {
    chars.push(all[randomIndex(all.length)]);
  }

  return shuffleArrayInPlace(chars).join("");
}

function readStoredProfile() {
  try {
    const rawValue = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!rawValue) {
      return {
        profileId: null,
        name: "Pilot",
        shipId: DEFAULT_SHIP_ID
      };
    }
    const parsed = JSON.parse(rawValue);
    return {
      profileId: normalizeProfileId(parsed?.profileId),
      name: sanitizeProfileName(parsed?.name, "Pilot"),
      shipId: normalizeShipId(parsed?.shipId)
    };
  } catch {
    return {
      profileId: null,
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
        profileId: normalizeProfileId(profile?.profileId),
        name: sanitizeProfileName(profile?.name, "Pilot"),
        shipId: normalizeShipId(profile?.shipId)
      })
    );
  } catch {
    // Ignore storage failures and keep runtime state only.
  }
}

function readStoredUiState() {
  try {
    const rawValue = window.localStorage.getItem(UI_STORAGE_KEY);
    if (!rawValue) {
      return {
        careerPanelExpanded: false,
        sections: {
          profile: true,
          missions: true,
          bases: true
        }
      };
    }
    const parsed = JSON.parse(rawValue);
    return {
      careerPanelExpanded: Boolean(parsed?.careerPanelExpanded),
      sections: {
        profile: parsed?.sections?.profile !== false,
        missions: parsed?.sections?.missions !== false,
        bases: parsed?.sections?.bases !== false
      }
    };
  } catch {
    return {
      careerPanelExpanded: false,
      sections: {
        profile: true,
        missions: true,
        bases: true
      }
    };
  }
}

function persistUiState(uiState) {
  try {
    window.localStorage.setItem(
      UI_STORAGE_KEY,
      JSON.stringify({
        careerPanelExpanded: Boolean(uiState?.careerPanelExpanded),
        sections: {
          profile: uiState?.sections?.profile !== false,
          missions: uiState?.sections?.missions !== false,
          bases: uiState?.sections?.bases !== false
        }
      })
    );
  } catch {
    // Ignore storage failures and keep runtime state only.
  }
}

function clampUnitValue(value, fallback = 1) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return fallback;
  }
  return THREE.MathUtils.clamp(numeric, 0, 1);
}

function clampMouseSensitivity(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return DEFAULT_MOUSE_SENSITIVITY;
  }
  return THREE.MathUtils.clamp(
    numeric,
    MOUSE_SENSITIVITY_MIN,
    MOUSE_SENSITIVITY_MAX
  );
}

function sanitizeControlBindings(rawBindings) {
  const sanitized = {};
  const usedCodes = new Set();
  const actionIds = Object.keys(DEFAULT_KEY_BINDINGS);
  for (let i = 0; i < actionIds.length; i += 1) {
    const actionId = actionIds[i];
    const code = rawBindings?.[actionId];
    if (typeof code === "string" && code.length >= 2 && !usedCodes.has(code)) {
      sanitized[actionId] = code;
      usedCodes.add(code);
    }
  }
  for (let i = 0; i < actionIds.length; i += 1) {
    const actionId = actionIds[i];
    if (sanitized[actionId]) {
      continue;
    }
    const fallbackCode = DEFAULT_KEY_BINDINGS[actionId];
    if (!usedCodes.has(fallbackCode)) {
      sanitized[actionId] = fallbackCode;
      usedCodes.add(fallbackCode);
      continue;
    }
    const spareCode = actionIds
      .map((candidateActionId) => DEFAULT_KEY_BINDINGS[candidateActionId])
      .find((candidateCode) => !usedCodes.has(candidateCode));
    sanitized[actionId] = spareCode || fallbackCode;
    usedCodes.add(sanitized[actionId]);
  }
  return sanitized;
}

function readStoredControlState() {
  try {
    const rawValue = window.localStorage.getItem(CONTROL_STORAGE_KEY);
    const parsed = rawValue ? JSON.parse(rawValue) : null;
    return {
      flightMode:
        parsed?.flightMode === FLIGHT_CONTROL_MODE_MOUSE
          ? FLIGHT_CONTROL_MODE_MOUSE
          : FLIGHT_CONTROL_MODE_KEYS,
      mouseSensitivity: clampMouseSensitivity(parsed?.mouseSensitivity),
      audio: {
        music: clampUnitValue(parsed?.audio?.music, DEFAULT_AUDIO_LEVELS.music),
        ui: clampUnitValue(parsed?.audio?.ui, DEFAULT_AUDIO_LEVELS.ui),
        events: clampUnitValue(parsed?.audio?.events, DEFAULT_AUDIO_LEVELS.events)
      },
      settingsPanelExpanded: Boolean(parsed?.settingsPanelExpanded),
      sections: {
        controls: parsed?.sections?.controls !== false,
        audio: parsed?.sections?.audio !== false,
        bindings: parsed?.sections?.bindings !== false
      },
      bindings: sanitizeControlBindings(parsed?.bindings)
    };
  } catch {
    return {
      flightMode: FLIGHT_CONTROL_MODE_KEYS,
      mouseSensitivity: DEFAULT_MOUSE_SENSITIVITY,
      audio: { ...DEFAULT_AUDIO_LEVELS },
      settingsPanelExpanded: false,
      sections: {
        controls: true,
        audio: true,
        bindings: false
      },
      bindings: { ...DEFAULT_KEY_BINDINGS }
    };
  }
}

function persistControlState(controlState, settingsState = null) {
  const safeSettings = settingsState || {};
  try {
    window.localStorage.setItem(
      CONTROL_STORAGE_KEY,
      JSON.stringify({
        flightMode:
          controlState?.flightMode === FLIGHT_CONTROL_MODE_MOUSE
            ? FLIGHT_CONTROL_MODE_MOUSE
            : FLIGHT_CONTROL_MODE_KEYS,
        mouseSensitivity: clampMouseSensitivity(
          safeSettings.mouseSensitivity ?? DEFAULT_MOUSE_SENSITIVITY
        ),
        audio: {
          music: clampUnitValue(
            safeSettings?.audio?.music,
            DEFAULT_AUDIO_LEVELS.music
          ),
          ui: clampUnitValue(safeSettings?.audio?.ui, DEFAULT_AUDIO_LEVELS.ui),
          events: clampUnitValue(
            safeSettings?.audio?.events,
            DEFAULT_AUDIO_LEVELS.events
          )
        },
        settingsPanelExpanded: Boolean(safeSettings.panelExpanded),
        sections: {
          controls: safeSettings?.sections?.controls !== false,
          audio: safeSettings?.sections?.audio !== false,
          bindings: safeSettings?.sections?.bindings !== false
        },
        bindings: sanitizeControlBindings(safeSettings.bindings)
      })
    );
  } catch {
    // Ignore storage failures and keep runtime state only.
  }
}

function setLaunchStatus(text, tone = "neutral") {
  launchUiState.text = String(text || "Ready to enter the sector.");
  launchUiState.tone = tone;
  launchStatus.textContent = localizeRuntimeText(launchUiState.text);
  if (tone === "error") {
    launchStatus.style.color = "#ffb6b6";
    return;
  }
  if (tone === "success") {
    launchStatus.style.color = "#bff7c1";
    return;
  }
  launchStatus.style.color = "#9bc3e2";
}

function setLaunchBusy(busy) {
  launchButton.disabled = Boolean(busy);
  launchButton.style.opacity = busy ? "0.6" : "1";
  launchButton.style.cursor = busy ? "progress" : "pointer";
}

function updatePreflightControlsHintText() {
  preflightControlsHint.textContent =
    [
      formatHintSegment(
        formatBindingCombo("thrustForward", "thrustBackward"),
        t("ui.thrust")
      ),
      formatHintSegment(
        formatBindingCombo("yawLeft", "yawRight"),
        t("ui.yaw")
      ),
      formatHintSegment(
        formatBindingCombo("pitchUp", "pitchDown"),
        t("ui.pitch")
      ),
      formatHintSegment(
        formatBindingCombo("rollLeft", "rollRight"),
        t("ui.roll")
      ),
      formatHintSegment(getBindingLabel("afterburner"), t("ui.afterburner")),
      formatHintSegment(getBindingLabel("brake"), t("ui.brake")),
      formatHintSegment(getBindingLabel("fire"), t("ui.fire"))
    ].join(" · ");
}

function updateControlsHintText() {
  updatePreflightControlsHintText();
  if (controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE) {
    controlsHint.textContent =
      [
        formatHintSegment(
          formatBindingCombo("thrustForward", "thrustBackward"),
          t("ui.thrust")
        ),
        t("ui.mouseAimSteer"),
        t("ui.mouseCapture"),
        formatHintSegment(
          formatBindingCombo("rollLeft", "rollRight"),
          t("ui.roll")
        ),
        formatHintSegment(getBindingLabel("afterburner"), t("ui.afterburner")),
        formatHintSegment(getBindingLabel("brake"), t("ui.brake")),
        formatHintSegment(getBindingLabel("fire"), t("ui.fire")),
        t("ui.mouseRelease"),
        t("ui.mouseToggle", { key: getBindingLabel("toggleFlightMode") })
      ].join(" · ");
    return;
  }
  controlsHint.textContent =
    [
      formatHintSegment(
        formatBindingCombo("thrustForward", "thrustBackward"),
        t("ui.thrust")
      ),
      formatHintSegment(
        formatBindingCombo("yawLeft", "yawRight"),
        t("ui.yaw")
      ),
      formatHintSegment(
        formatBindingCombo("pitchUp", "pitchDown"),
        t("ui.pitch")
      ),
      formatHintSegment(
        formatBindingCombo("rollLeft", "rollRight"),
        t("ui.roll")
      ),
      formatHintSegment(getBindingLabel("afterburner"), t("ui.afterburner")),
      formatHintSegment(getBindingLabel("brake"), t("ui.brake")),
      formatHintSegment(getBindingLabel("fire"), t("ui.fire")),
      t("ui.mouseToggle", { key: getBindingLabel("toggleFlightMode") })
    ].join(" · ");
}

function updateMouseAimMarker() {
  const inGameVisible = !flightState.preflightVisible;
  const mouseMode = controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE;
  mouseAimMarker.style.display = mouseMode && inGameVisible ? "block" : "none";
  fireDirectionMarker.style.display = inGameVisible ? "block" : "none";
  if (!inGameVisible) {
    return;
  }

  camera.updateMatrixWorld();

  mouseLookState.screenX = THREE.MathUtils.clamp(
    mouseLookState.aimYaw,
    -1,
    1
  );
  mouseLookState.screenY = THREE.MathUtils.clamp(
    mouseLookState.aimPitch,
    -1,
    1
  );
  const maxX = window.innerWidth * MOUSE_AIM_MARKER_SCREEN_RATIO_X;
  const maxY = window.innerHeight * MOUSE_AIM_MARKER_SCREEN_RATIO_Y;
  const translateX = mouseLookState.screenX * maxX;
  const translateY = -mouseLookState.screenY * maxY;
  mouseAimMarker.style.transform = `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px))`;
  mouseAimMarker.style.opacity = mouseLookState.pointerLocked ? "1" : "0.72";
  mouseAimMarker.style.borderColor = mouseLookState.pointerLocked
    ? "rgba(148, 214, 255, 0.84)"
    : "rgba(148, 214, 255, 0.5)";

  const fireReferencePosition = authoritativeState.initialized
    ? authoritativeState.pos
    : predictedState.initialized
      ? predictedState.pos
      : ship.position;
  const fireReferenceQuaternion = authoritativeState.initialized
    ? authoritativeState.quat
    : predictedState.initialized
      ? predictedState.quat
      : ship.quaternion;
  mouseFlightFirePoint
    .copy(localForward)
    .applyQuaternion(fireReferenceQuaternion)
    .multiplyScalar(48)
    .add(fireReferencePosition)
    .project(camera);
  mouseFlightFireProjected.set(
    THREE.MathUtils.clamp(mouseFlightFirePoint.x, -1.4, 1.4),
    THREE.MathUtils.clamp(mouseFlightFirePoint.y, -1.4, 1.4),
    mouseFlightFirePoint.z
  );
  const fireScreenX = mouseFlightFireProjected.x;
  const fireScreenY = mouseFlightFireProjected.y;
  mouseLookState.fireScreenX = fireScreenX;
  mouseLookState.fireScreenY = fireScreenY;
  const fireTranslateX = fireScreenX * maxX;
  const fireTranslateY = -fireScreenY * maxY;
  fireDirectionMarker.style.transform =
    `translate(calc(-50% + ${fireTranslateX}px), calc(-50% + ${fireTranslateY}px))`;
  fireDirectionMarker.style.opacity = mouseMode
    ? mouseLookState.pointerLocked
      ? "0.9"
      : "0.66"
    : "0.34";
}

function updateControlModeUi() {
  const mouseMode = controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE;
  controlModeButton.textContent = mouseMode ? t("ui.flightMouse") : t("ui.flightKeys");
  setModeButtonActive(controlModeButton, mouseMode);
  renderer.domElement.style.cursor =
    mouseMode && !flightState.preflightVisible && !mouseLookState.pointerLocked
      ? "crosshair"
      : "default";
  updateControlsHintText();
  updateMouseAimMarker();
}

function clearMouseFlightState() {
  mouseLookState.aimYaw = 0;
  mouseLookState.aimPitch = 0;
  mouseLookState.screenX = 0;
  mouseLookState.screenY = 0;
  mouseLookState.fireScreenX = 0;
  mouseLookState.fireScreenY = 0;
  mouseLookState.normalizedX = 0;
  mouseLookState.normalizedY = 0;
  mouseLookState.holdMs = 0;
  mouseLookState.active = false;
}

function requestMouseFlightPointerLock() {
  if (
    controlState.flightMode !== FLIGHT_CONTROL_MODE_MOUSE ||
    flightState.preflightVisible ||
    typeof renderer.domElement.requestPointerLock !== "function" ||
    mouseLookState.pointerLocked
  ) {
    return;
  }
  renderer.domElement.requestPointerLock();
}

function setFlightControlMode(mode) {
  const safeMode =
    mode === FLIGHT_CONTROL_MODE_MOUSE
      ? FLIGHT_CONTROL_MODE_MOUSE
      : FLIGHT_CONTROL_MODE_KEYS;
  if (controlState.flightMode === safeMode) {
    updateControlModeUi();
    return;
  }
  controlState.flightMode = safeMode;
  clearMouseFlightState();
  if (
    safeMode === FLIGHT_CONTROL_MODE_KEYS &&
    document.pointerLockElement === renderer.domElement &&
    typeof document.exitPointerLock === "function"
  ) {
    document.exitPointerLock();
  }
  persistControlState(controlState, settingsState);
  recomputeInputState();
  inputStreamAccumulatorMs = INPUT_STREAM_INTERVAL_MS;
  updateControlModeUi();
}

function updateMouseFlightSteering(dt = 0, hard = false) {
  let targetYaw = 0;
  let targetPitch = 0;

  if (
    controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE &&
    !flightState.preflightVisible &&
    mouseLookState.active
  ) {
    const yawError = THREE.MathUtils.clamp(
      mouseLookState.screenX - mouseLookState.fireScreenX,
      -1.5,
      1.5
    );
    const pitchError = THREE.MathUtils.clamp(
      mouseLookState.screenY - mouseLookState.fireScreenY,
      -1.5,
      1.5
    );
    const applyDeadzone = (value, gain) => {
      const magnitude = Math.abs(value);
      if (magnitude <= MOUSE_FLIGHT_DEADZONE) {
        return 0;
      }
      const normalized = THREE.MathUtils.clamp(
        (magnitude - MOUSE_FLIGHT_DEADZONE) / Math.max(0.001, 1 - MOUSE_FLIGHT_DEADZONE),
        0,
        1
      );
      return THREE.MathUtils.clamp(Math.sign(value) * normalized * gain, -1, 1);
    };

    targetYaw = -applyDeadzone(yawError, MOUSE_FLIGHT_TURN_GAIN_X);
    targetPitch = applyDeadzone(pitchError, MOUSE_FLIGHT_TURN_GAIN_Y);
  }

  if (hard || dt <= 0) {
    mouseLookState.normalizedX = targetYaw;
    mouseLookState.normalizedY = targetPitch;
  } else {
    mouseLookState.normalizedX = dampScalar(
      mouseLookState.normalizedX,
      targetYaw,
      MOUSE_FLIGHT_RESPONSE,
      dt
    );
    mouseLookState.normalizedY = dampScalar(
      mouseLookState.normalizedY,
      targetPitch,
      MOUSE_FLIGHT_RESPONSE,
      dt
    );
  }

  if (Math.abs(mouseLookState.normalizedX) < 0.0005 && targetYaw === 0) {
    mouseLookState.normalizedX = 0;
  }
  if (Math.abs(mouseLookState.normalizedY) < 0.0005 && targetPitch === 0) {
    mouseLookState.normalizedY = 0;
  }

  if (dt > 0 && controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE && !flightState.preflightVisible) {
    mouseLookState.holdMs = Math.max(0, mouseLookState.holdMs - dt * 1000);
    if (mouseLookState.holdMs <= 0) {
      mouseLookState.aimYaw = dampScalar(
        mouseLookState.aimYaw,
        mouseLookState.fireScreenX,
        MOUSE_FLIGHT_AIM_CHASE_SPEED,
        dt
      );
      mouseLookState.aimPitch = dampScalar(
        mouseLookState.aimPitch,
        mouseLookState.fireScreenY,
        MOUSE_FLIGHT_AIM_CHASE_SPEED,
        dt
      );

      if (
        Math.abs(mouseLookState.aimYaw - mouseLookState.fireScreenX) <
        MOUSE_FLIGHT_AIM_SETTLE_EPSILON
      ) {
        mouseLookState.aimYaw = mouseLookState.fireScreenX;
      }
      if (
        Math.abs(mouseLookState.aimPitch - mouseLookState.fireScreenY) <
        MOUSE_FLIGHT_AIM_SETTLE_EPSILON
      ) {
        mouseLookState.aimPitch = mouseLookState.fireScreenY;
      }
    }

    if (
      Math.abs(mouseLookState.aimYaw - mouseLookState.fireScreenX) < MOUSE_FLIGHT_AIM_SETTLE_EPSILON &&
      Math.abs(mouseLookState.aimPitch - mouseLookState.fireScreenY) < MOUSE_FLIGHT_AIM_SETTLE_EPSILON &&
      mouseLookState.normalizedX === 0 &&
      mouseLookState.normalizedY === 0 &&
      mouseLookState.holdMs <= 0
    ) {
      mouseLookState.active = false;
    }
  }

  return recomputeInputState();
}

function applyMouseFlightPointer(clientX, clientY) {
  if (controlState.flightMode !== FLIGHT_CONTROL_MODE_MOUSE || flightState.preflightVisible) {
    return;
  }
  const rect = renderer.domElement.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return;
  }

  mouseLookState.aimYaw = THREE.MathUtils.clamp(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -1,
    1
  );
  mouseLookState.aimPitch = THREE.MathUtils.clamp(
    1 - ((clientY - rect.top) / rect.height) * 2,
    -1,
    1
  );
  mouseLookState.holdMs = MOUSE_FLIGHT_INPUT_HOLD_MS;
  mouseLookState.active = true;
  if (updateMouseFlightSteering(0, true)) {
    inputStreamAccumulatorMs = INPUT_STREAM_INTERVAL_MS;
  }
}

function applyMouseFlightDelta(deltaX, deltaY) {
  if (controlState.flightMode !== FLIGHT_CONTROL_MODE_MOUSE || flightState.preflightVisible) {
    return;
  }
  const sensitivity = clampMouseSensitivity(settingsState.mouseSensitivity);
  mouseLookState.aimYaw = THREE.MathUtils.clamp(
    mouseLookState.aimYaw + deltaX * MOUSE_FLIGHT_POINTER_SENSITIVITY_X * sensitivity,
    -1,
    1
  );
  mouseLookState.aimPitch = THREE.MathUtils.clamp(
    mouseLookState.aimPitch - deltaY * MOUSE_FLIGHT_POINTER_SENSITIVITY_Y * sensitivity,
    -1,
    1
  );
  mouseLookState.holdMs = MOUSE_FLIGHT_INPUT_HOLD_MS;
  mouseLookState.active = true;
  if (updateMouseFlightSteering(0, true)) {
    inputStreamAccumulatorMs = INPUT_STREAM_INTERVAL_MS;
  }
}

function setModeButtonActive(button, active) {
  button.style.background = active
    ? "rgba(53, 98, 128, 0.94)"
    : "rgba(26, 49, 68, 0.88)";
  button.style.borderColor = active
    ? "rgba(160, 222, 255, 0.72)"
    : "rgba(130, 182, 225, 0.45)";
  button.style.color = active ? "#f3fbff" : "#d9f7ff";
}

function persistAuthState() {
  persistAuth({
    username: authState.username,
    sessionToken: authState.sessionToken
  });
}

function updateAuthPanel() {
  const hasSavedSession = Boolean(authState.sessionToken && authState.username);
  const isResume = authState.mode === "resume" && hasSavedSession;
  const isReset = authState.mode === "reset";
  const isRegister = authState.mode === "register";
  const isLogin = !isResume && !isRegister && !isReset;

  if (isResume) {
    accountUsernameInput.value = authState.username;
  }

  resumeModeButton.style.display = hasSavedSession ? "inline-flex" : "none";
  signOutButton.style.display = hasSavedSession ? "inline-flex" : "none";

  setModeButtonActive(resumeModeButton, isResume);
  setModeButtonActive(loginModeButton, isLogin);
  setModeButtonActive(resetModeButton, isReset);
  setModeButtonActive(registerModeButton, isRegister);

  accountUsernameInput.disabled = isResume;
  accountPasswordInput.disabled = isResume;
  accountConfirmInput.disabled = !(isRegister || isReset);
  accountUsernameInput.style.opacity = isResume ? "0.7" : "1";
  accountPasswordInput.style.opacity = isResume ? "0.7" : "1";
  accountConfirmInput.style.opacity = isRegister || isReset ? "1" : "0.7";
  accountPasswordRow.style.display = isResume ? "none" : "grid";
  accountConfirmInput.style.display = isRegister || isReset ? "block" : "none";
  generatePasswordButton.style.display = isRegister || isReset ? "inline-flex" : "none";
  togglePasswordVisibilityButton.style.display = isResume ? "none" : "inline-flex";
  accountPasswordInput.autocomplete =
    isRegister || isReset ? "new-password" : "current-password";
  accountPasswordInput.placeholder = isReset
    ? t("ui.newPasswordPlaceholder")
    : t("ui.passwordPlaceholder");
  accountConfirmInput.placeholder = isReset
    ? t("ui.repeatNewPasswordPlaceholder")
    : t("ui.repeatPasswordPlaceholder");

  if (isResume) {
    accountHint.textContent = t("auth.hintResume", { username: authState.username });
  } else if (isReset) {
    accountHint.textContent = t("auth.hintReset");
  } else if (isRegister) {
    accountHint.textContent = t("auth.hintRegister");
  } else {
    accountHint.textContent = t("auth.hintLogin");
  }
}

function setAuthMode(mode) {
  const safeMode =
    mode === "resume" || mode === "register" || mode === "login" || mode === "reset"
      ? mode
      : "login";
  if (safeMode === "resume" && !authState.sessionToken) {
    authState.mode = authState.username ? "login" : "register";
  } else {
    authState.mode = safeMode;
  }
  updateAuthPanel();
}

function clearAuthSession() {
  authState.sessionToken = null;
  authState.authenticated = false;
  authState.accountUsername = null;
  authState.username = sanitizeAccountUsernameDraft(accountUsernameInput.value);
  clearStoredAuth();
  persistAuthState();
  signOutButton.style.display = "none";
  if (authState.mode === "resume") {
    authState.mode = authState.username ? "login" : "register";
  }
  updateAuthPanel();
}

function clearAuthPasswordFields() {
  accountPasswordInput.value = "";
  accountConfirmInput.value = "";
  setPasswordVisibility(false);
}

function handleAccountTypingSound() {
  void ensureAudioUnlocked().then((ready) => {
    if (ready) {
      playTypingSound();
    }
  });
}

function handleAuthFieldFocus() {
  clearMovementInputs();
}

function forgetSavedAccount() {
  clearMovementInputs();
  if (socket && socket.readyState === WebSocket.OPEN && authState.authenticated) {
    socket.send(JSON.stringify({ type: "auth_logout" }));
  }
  clearAuthSession();
  clearAuthPasswordFields();
  authState.launchRequested = false;
  allowAutoReconnect = false;
  if (!flightState.preflightVisible) {
    returnToHangar("Account forgotten. Sign in or create a new account.");
  } else {
    setLaunchBusy(false);
    setLaunchStatus("Saved session removed. Sign in again.", "neutral");
    updateAuthPanel();
  }
}

function setPasswordVisibility(visible) {
  const inputType = visible ? "text" : "password";
  accountPasswordInput.type = inputType;
  accountConfirmInput.type = inputType;
  togglePasswordVisibilityButton.textContent = visible ? t("ui.hide") : t("ui.show");
}

function buildAuthRequestPayload(preferResume = false) {
  const username = sanitizeAccountUsernameDraft(accountUsernameInput.value);
  const password = String(accountPasswordInput.value || "");
  const confirmation = String(accountConfirmInput.value || "");
  authState.username = username;
  persistAuthState();

  const pilotProfile = {
    name: localProfile.name,
    shipId: localProfile.shipId
  };

  const shouldResume =
    (preferResume || authState.mode === "resume") &&
    Boolean(authState.sessionToken && authState.username);

  if (shouldResume) {
    if (!authState.sessionToken || !authState.username) {
      return {
        ok: false,
        message: "Saved session is unavailable. Sign in again.",
        tone: "error"
      };
    }
    return {
      ok: true,
      payload: {
        type: "auth_resume",
        sessionToken: authState.sessionToken,
        profile: pilotProfile
      }
    };
  }

  if (
    username.length < ACCOUNT_USERNAME_MIN_LENGTH ||
    username.length > ACCOUNT_USERNAME_MAX_LENGTH
  ) {
    return {
      ok: false,
      message: "Login must be 3-24 chars: a-z, 0-9, ., _, -.",
      tone: "error"
    };
  }

  if (authState.mode === "register" || authState.mode === "reset") {
    const passwordError = validatePasswordRules(password);
    if (passwordError) {
      return {
        ok: false,
        message: passwordError,
        tone: "error"
      };
    }
    if (password !== confirmation) {
      return {
        ok: false,
        message: "Password confirmation does not match.",
        tone: "error"
      };
    }
    if (authState.mode === "reset") {
      return {
        ok: true,
        payload: {
          type: "auth_reset_password",
          username,
          password,
          profile: pilotProfile
        }
      };
    }
    return {
      ok: true,
      payload: {
        type: "auth_register",
        username,
        password,
        profile: {
          ...pilotProfile,
          legacyProfileId: normalizeProfileId(localProfile.profileId)
        }
      }
    };
  }

  if (!password) {
    return {
      ok: false,
      message: "Enter your password to sign in.",
      tone: "error"
    };
  }

  return {
    ok: true,
    payload: {
      type: "auth_login",
      username,
      password,
      profile: pilotProfile
    }
  };
}

function sendAuthRequest(preferResume = false) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    return false;
  }

  const built = buildAuthRequestPayload(preferResume);
  if (!built.ok) {
    setLaunchBusy(false);
    setLaunchStatus(built.message, built.tone || "error");
    authState.launchRequested = false;
    return false;
  }

  socket.send(JSON.stringify(built.payload));
  return true;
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

const preferredAuth = readStoredAuth();
const preferredProfile = readStoredProfile();
const preferredUiState = readStoredUiState();
const preferredControlState = readStoredControlState();
accountUsernameInput.value = preferredAuth.username;
profileNameInput.value = preferredProfile.name;
profileShipSelect.value = preferredProfile.shipId;
signOutButton.style.display = preferredAuth.sessionToken ? "inline-flex" : "none";

function createEmptyProfileSnapshot() {
  return {
    id: normalizeProfileId(preferredProfile.profileId),
    name: preferredProfile.name,
    shipId: preferredProfile.shipId,
    xp: 0,
    level: 1,
    title: "Dock Cadet",
    badgeTier: 1,
    xpIntoLevel: 0,
    xpForNextLevel: 60,
    discoveredBases: [STARTER_BASE_ID],
    homeBaseId: STARTER_BASE_ID,
    stats: {
      asteroidsDestroyed: 0,
      lootCollected: 0,
      missionsCompleted: 0,
      basesDiscovered: 0
    },
    activeMissions: [],
    availableBaseMission: null
  };
}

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
  3200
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
  canvas.width = 320;
  canvas.height = 60;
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
  sprite.scale.set(2.6, 0.48, 1);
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

function updateNameplate(nameplate, name, tone = "other", rank = null) {
  if (!nameplate) {
    return;
  }

  const theme = NAMEPLATE_THEMES[tone] || NAMEPLATE_THEMES.other;
  const safeName = String(name || "Pilot").trim() || "Pilot";
  const safeLevel = THREE.MathUtils.clamp(
    Math.floor(Number(rank?.level) || 1),
    1,
    MAX_LEVEL
  );
  const safeBadgeTier = THREE.MathUtils.clamp(
    Math.floor(Number(rank?.badgeTier) || 1),
    1,
    BADGE_TIER_COLORS.length - 1
  );
  const signature = `${safeName}:${tone}:${safeLevel}:${safeBadgeTier}`;
  if (nameplate.signature === signature) {
    return;
  }

  nameplate.signature = signature;
  const context = nameplate.context;
  const badgeColor = BADGE_TIER_COLORS[safeBadgeTier] || BADGE_TIER_COLORS[1];
  const badgeX = 28;
  const badgeY = nameplate.canvas.height * 0.5;
  const textX = 52;
  context.clearRect(0, 0, nameplate.canvas.width, nameplate.canvas.height);
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.font = "600 22px monospace";
  context.lineWidth = 3;
  context.strokeStyle = "rgba(2, 8, 14, 0.9)";
  context.shadowColor = "rgba(0, 0, 0, 0.55)";
  context.shadowBlur = 8;

  context.beginPath();
  context.arc(badgeX, badgeY, 15, 0, Math.PI * 2);
  context.fillStyle = "rgba(7, 14, 22, 0.92)";
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = badgeColor;
  context.stroke();

  context.font = "700 12px monospace";
  context.fillStyle = "#f4fbff";
  const badgeText = String(safeLevel);
  const badgeMetrics = context.measureText(badgeText);
  context.fillText(
    badgeText,
    badgeX - badgeMetrics.width * 0.5,
    badgeY + 0.5
  );

  context.font = "600 22px monospace";
  context.lineWidth = 3;
  context.strokeStyle = "rgba(2, 8, 14, 0.9)";
  context.strokeText(safeName, textX, badgeY);
  context.fillStyle = tone === "party" ? "#b9ffd2" : "#eaf4ff";
  context.fillText(safeName, textX, badgeY);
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

function applyShipProfile(shipRoot, shipId, name, tone, rank = null) {
  setShipModel(shipRoot, shipId);
  updateNameplate(shipRoot.userData.nameplate, name, tone, rank);
  if (shipRoot.userData.nameplate?.sprite) {
    shipRoot.userData.nameplate.sprite.visible = tone !== "self";
  }
}

const ship = createShipContainer(preferredProfile.shipId);
ship.position.set(0, 1.2, 14);
ship.quaternion.set(0, 0, 0, 1);
applyShipProfile(ship, preferredProfile.shipId, preferredProfile.name, "self", {
  level: 1,
  badgeTier: 1
});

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
const resourceGroup = new THREE.Group();
scene.add(resourceGroup);
const asteroidGroup = new THREE.Group();
scene.add(asteroidGroup);
const baseGroup = new THREE.Group();
scene.add(baseGroup);
const projectileGroup = new THREE.Group();
scene.add(projectileGroup);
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

function collectMeshMaterials(root) {
  const materials = [];
  root.traverse((child) => {
    if (child?.isMesh && child.material) {
      materials.push(child.material);
    }
  });
  return materials;
}

function createBaseMaterial(color, emissive = null) {
  return new THREE.MeshStandardMaterial({
    color,
    emissive: emissive ?? color,
    emissiveIntensity: emissive ? 0.24 : 0.1,
    flatShading: true,
    transparent: true
  });
}

function buildBaseCoreGeometry(variant, palette) {
  const group = new THREE.Group();
  const createMesh = (geometry, color, emissive = null) =>
    new THREE.Mesh(geometry, createBaseMaterial(color, emissive));

  if (variant === "spire") {
    const core = createMesh(
      new THREE.CylinderGeometry(0.6, 1.05, 3.2, 7),
      palette.hull
    );
    core.position.y = 1.5;
    group.add(core);

    const collar = createMesh(
      new THREE.TorusGeometry(1.55, 0.14, 10, 26),
      palette.trim
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.9;
    group.add(collar);

    const beacon = createMesh(
      new THREE.ConeGeometry(0.42, 0.9, 6),
      palette.glow,
      palette.glow
    );
    beacon.position.y = 3.4;
    group.add(beacon);
  } else if (variant === "ring") {
    const hub = createMesh(new THREE.CylinderGeometry(0.72, 0.72, 1.9, 8), palette.hull);
    hub.position.y = 1.1;
    group.add(hub);

    const ring = createMesh(
      new THREE.TorusGeometry(2.2, 0.2, 10, 34),
      palette.trim
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.2;
    group.add(ring);

    const beacon = createMesh(
      new THREE.IcosahedronGeometry(0.34, 0),
      palette.glow,
      palette.glow
    );
    beacon.position.y = 2.3;
    group.add(beacon);
  } else if (variant === "triad") {
    const core = createMesh(new THREE.OctahedronGeometry(0.9, 0), palette.hull);
    core.position.y = 1.25;
    group.add(core);

    for (let i = 0; i < 3; i += 1) {
      const angle = (i / 3) * Math.PI * 2;
      const pod = createMesh(new THREE.BoxGeometry(0.88, 0.46, 1.2), palette.trim);
      pod.position.set(Math.cos(angle) * 1.8, 1.12, Math.sin(angle) * 1.8);
      pod.lookAt(0, 1.12, 0);
      group.add(pod);
    }

    const beacon = createMesh(
      new THREE.CylinderGeometry(0.18, 0.24, 0.9, 5),
      palette.glow,
      palette.glow
    );
    beacon.position.y = 2.55;
    group.add(beacon);
  } else {
    const core = createMesh(new THREE.CylinderGeometry(1.2, 1.2, 1.8, 8), palette.hull);
    core.position.y = 0.9;
    group.add(core);

    const ring = createMesh(
      new THREE.TorusGeometry(2.6, 0.16, 10, 28),
      palette.trim
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.1;
    group.add(ring);

    const beacon = createMesh(
      new THREE.ConeGeometry(0.3, 0.8, 6),
      palette.glow,
      palette.glow
    );
    beacon.position.y = 2.2;
    group.add(beacon);
  }

  return group;
}

function getBasePalette(baseState) {
  const colors = baseState?.colors || {};
  const discovered = Boolean(baseState?.discovered);
  const missionTarget = Boolean(baseState?.missionTarget);
  if (!discovered) {
    if (missionTarget) {
      return {
        hull: 0x6d5540,
        trim: 0xd9ab72,
        glow: 0xffcf94
      };
    }
    return {
      hull: 0x415160,
      trim: 0x748598,
      glow: 0xa9bbca
    };
  }
  return {
    hull: Number(colors.hull) || 0x3a7fab,
    trim: Number(colors.trim) || 0x8fdcff,
    glow: Number(colors.glow) || 0x67cfff
  };
}

function createBaseVisual(baseState) {
  const palette = getBasePalette(baseState);
  const root = new THREE.Group();
  const core = buildBaseCoreGeometry(baseState?.variant || "starter", palette);
  root.add(core);

  const glow = createGlowHalo(1.9, palette.glow, 0.08);
  glow.position.y = 1.45;
  root.add(glow);

  const depositRing = new THREE.Mesh(
    new THREE.RingGeometry(DEPOSIT_RADIUS - 0.26, DEPOSIT_RADIUS + 0.26, 56),
    new THREE.MeshBasicMaterial({
      color: palette.glow,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  depositRing.rotation.x = -Math.PI / 2;
  depositRing.position.y = 1.2;
  root.add(depositRing);

  const materials = collectMeshMaterials(core);
  return {
    root,
    core,
    glow,
    depositRing,
    materials,
    variant: baseState?.variant || "starter",
    pulseSeed: Math.random() * Math.PI * 2,
    state: null
  };
}

function applyBaseVisualState(baseVisual, baseState) {
  if (!baseVisual || !baseState) {
    return;
  }
  baseVisual.state = baseState;
  const palette = getBasePalette(baseState);
  baseVisual.root.position.set(
    Number(baseState.pos?.x) || 0,
    Number(baseState.pos?.y) || 0,
    Number(baseState.pos?.z) || 0
  );
  const opacity = baseState.discovered ? 1 : baseState.missionTarget ? 0.72 : 0.4;
  for (let i = 0; i < baseVisual.materials.length; i += 1) {
    const material = baseVisual.materials[i];
    material.opacity = opacity;
    if ("color" in material) {
      if (i === 0) {
        material.color.setHex(palette.hull);
      } else if (i === baseVisual.materials.length - 1) {
        material.color.setHex(palette.glow);
      } else {
        material.color.setHex(palette.trim);
      }
    }
    if ("emissive" in material) {
      material.emissive.setHex(i === baseVisual.materials.length - 1 ? palette.glow : palette.hull);
      material.emissiveIntensity = baseState.discovered ? 0.24 : baseState.missionTarget ? 0.16 : 0.08;
    }
  }

  if (baseVisual.glow?.material) {
    baseVisual.glow.material.color.setHex(palette.glow);
    baseVisual.glow.material.opacity = baseState.discovered
      ? 0.08
      : baseState.missionTarget
        ? 0.075
        : 0.03;
  }
  if (baseVisual.depositRing?.material) {
    baseVisual.depositRing.material.color.setHex(
      baseState.isHome ? 0x8fe6ff : palette.glow
    );
    baseVisual.depositRing.material.opacity =
      baseState.docked ? 0.34 : baseState.discovered ? 0.18 : baseState.missionTarget ? 0.14 : 0.06;
  }
}

const asteroidGeometryCache = new Map();

function createSeededRng(seed) {
  let value = (Number(seed) || 1) + 1;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function getAsteroidGeometry(shapeSeed = 0) {
  if (asteroidGeometryCache.has(shapeSeed)) {
    return asteroidGeometryCache.get(shapeSeed);
  }

  const geometry = new THREE.IcosahedronGeometry(1, 0);
  const rng = createSeededRng(shapeSeed + 17);
  const position = geometry.attributes.position;
  const vertex = new THREE.Vector3();
  for (let i = 0; i < position.count; i += 1) {
    vertex.fromBufferAttribute(position, i);
    const scale = 0.74 + rng() * 0.62;
    vertex.multiplyScalar(scale);
    vertex.x += (rng() - 0.5) * 0.18;
    vertex.y += (rng() - 0.5) * 0.18;
    vertex.z += (rng() - 0.5) * 0.18;
    position.setXYZ(i, vertex.x, vertex.y, vertex.z);
  }
  geometry.computeVertexNormals();
  asteroidGeometryCache.set(shapeSeed, geometry);
  return geometry;
}

function createAsteroidMesh(shapeSeed = 0) {
  const asteroidMesh = new THREE.Group();
  const halo = createGlowHalo(1.45, 0xf5d9a6, 0.05);
  asteroidMesh.add(halo);

  const core = new THREE.Mesh(
    getAsteroidGeometry(shapeSeed),
    new THREE.MeshStandardMaterial({
      color: 0x89755d,
      emissive: 0x241c14,
      emissiveIntensity: 0.12,
      flatShading: true
    })
  );
  asteroidMesh.add(core);

  asteroidMesh.userData.core = core;
  asteroidMesh.userData.halo = halo;
  return asteroidMesh;
}

function createResourceMesh(kind = "ore", effectType = null) {
  if (kind === "effect") {
    return createEffectPickupMesh(effectType || "turbo");
  }

  const resourceMesh = new THREE.Group();
  const halo = createGlowHalo(0.96, 0xffd88f, 0.08);
  resourceMesh.add(halo);

  const core = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.28, 0),
    new THREE.MeshStandardMaterial({
      color: 0xffcf76,
      emissive: 0x4b2f08,
      emissiveIntensity: 0.42,
      flatShading: true
    })
  );
  resourceMesh.add(core);

  resourceMesh.userData.halo = halo;
  resourceMesh.userData.core = core;
  return resourceMesh;
}

function createProjectileMesh() {
  const projectileMesh = new THREE.Group();
  const glow = createGlowHalo(0.36, 0x8fdcff, 0.18);
  projectileMesh.add(glow);
  const core = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.07, 0.42, 2, 6),
    new THREE.MeshBasicMaterial({
      color: 0xe9f8ff,
      transparent: true,
      opacity: 0.96
    })
  );
  core.rotation.x = Math.PI / 2;
  projectileMesh.add(core);
  projectileMesh.userData.glow = glow;
  projectileMesh.userData.core = core;
  return projectileMesh;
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
const projectedMission = new THREE.Vector3();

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
  sprite.scale.set(2.6 * scale, 0.48 * scale, 1);
  if (nameplate.material) {
    nameplate.material.opacity = remoteState.jammed
      ? 0.24
      : THREE.MathUtils.clamp(0.7 + distance * 0.018, 0.74, 1);
  }
}

const flightState = {
  cargo: 0,
  score: 0,
  hull: 100,
  shieldCharges: 0,
  preflightVisible: true,
  partyPanelExpanded: false,
  serverConnected: false,
  playerId: null,
  roomId: null,
  roomKind: "public",
  roomCode: null,
  roomOwnerId: null,
  playerName: preferredProfile.name,
  shipId: preferredProfile.shipId,
  partyCode: null,
  partyRole: "solo",
  partyLeaderId: null,
  partyStatusText: "Create a code or join a friend.",
  partyStatusTone: "neutral",
  roomStatusText: "Public sector is live.",
  roomStatusTone: "neutral",
  cometActive: false,
  cometRemainingMs: 0,
  cometDurationMs: COMET_EVENT_ACTIVE_MS,
  anomalyActive: false,
  anomalyTtlMs: 0,
  anomalyDurationMs: ANOMALY_LIFETIME_MS,
  hotspotShiftRemainingMs: 0,
  hotspotShiftCycleMs: HOTSPOT_DEFAULT_DURATION_MS,
  respawnMs: 0,
  impactFlashMs: 0,
  lastImpactType: null,
  activeEffects: [],
  pingTargetBonusIds: new Set()
};
const localProfile = {
  profileId: preferredProfile.profileId,
  name: preferredProfile.name,
  shipId: preferredProfile.shipId
};
const authState = {
  mode: preferredAuth.sessionToken
    ? "resume"
    : preferredAuth.username
      ? "login"
      : "register",
  username: preferredAuth.username,
  sessionToken: preferredAuth.sessionToken,
  authenticated: false,
  launchRequested: false,
  accountUsername: preferredAuth.username || null
};
updateAuthPanel();
const careerState = {
  panelExpanded: preferredUiState.careerPanelExpanded,
  sections: {
    profile: preferredUiState.sections.profile,
    missions: preferredUiState.sections.missions,
    bases: preferredUiState.sections.bases
  },
  dirty: true,
  isInteracting: false,
  statusText: "Profile sync pending.",
  statusTone: "neutral",
  profile: createEmptyProfileSnapshot(),
  bases: {
    currentBaseId: STARTER_BASE_ID,
    items: {}
  }
};
const settingsState = {
  panelExpanded: preferredControlState.settingsPanelExpanded,
  sections: {
    controls: preferredControlState.sections.controls,
    audio: preferredControlState.sections.audio,
    bindings: preferredControlState.sections.bindings
  },
  statusText: "Settings synced locally.",
  statusTone: "neutral",
  mouseSensitivity: preferredControlState.mouseSensitivity,
  audio: {
    music: preferredControlState.audio.music,
    ui: preferredControlState.audio.ui,
    events: preferredControlState.audio.events
  },
  bindings: { ...preferredControlState.bindings },
  bindingCodeMap: {},
  rebindingAction: null
};
const languageState = {
  panelExpanded: false
};
function createMusicSlotState() {
  const audio = document.createElement("audio");
  audio.preload = "auto";
  audio.volume = 0;
  return {
    audio,
    mode: "idle",
    trackId: null,
    currentVolume: 0,
    fadeFrom: 0,
    fadeTo: 0,
    fadeStartMs: 0,
    fadeDurationMs: 0
  };
}

const audioState = {
  unlocked: false,
  hidden: document.hidden,
  context: null,
  masterGain: null,
  sfxMasterGain: null,
  uiGainNode: null,
  eventGainNode: null,
  engineGain: null,
  engineOscillator: null,
  engineSecondaryOscillator: null,
  engineFilter: null,
  musicSlots: [createMusicSlotState(), createMusicSlotState()],
  activeMusicSlot: -1,
  gameplayTrackIndex: -1,
  lastAsteroidBreakVariant: -1,
  lastTypingAt: 0,
  lastUiAt: 0,
  profileSfxReady: false,
  baseSfxReady: false,
  worldSfxReady: false
};
const playerStatsById = new Map();
let allowAutoReconnect = false;
let controlsHintDismissTimer = 0;
let pendingDisconnectMessage = "Ready to enter the sector.";

function buildBindingCodeMap(bindings) {
  const map = {};
  const actionIds = Object.keys(DEFAULT_KEY_BINDINGS);
  for (let i = 0; i < actionIds.length; i += 1) {
    const actionId = actionIds[i];
    const code = bindings?.[actionId];
    if (typeof code === "string" && code.length > 1) {
      map[code] = actionId;
    }
  }
  return map;
}

function refreshBindingCodeMap() {
  settingsState.bindingCodeMap = buildBindingCodeMap(settingsState.bindings);
}

function getBindingCode(actionId) {
  return settingsState.bindings[actionId] || DEFAULT_KEY_BINDINGS[actionId] || "";
}

function formatBindingCode(code) {
  if (typeof code !== "string" || code.length === 0) {
    return "Unbound";
  }
  if (code.startsWith("Key")) {
    return code.slice(3);
  }
  if (code.startsWith("Digit")) {
    return code.slice(5);
  }
  if (code === "Space") {
    return "Space";
  }
  if (code === "ShiftLeft" || code === "ShiftRight") {
    return "Shift";
  }
  if (code === "ControlLeft" || code === "ControlRight") {
    return "Ctrl";
  }
  if (code === "AltLeft" || code === "AltRight") {
    return "Alt";
  }
  if (code === "ArrowUp") {
    return "Up";
  }
  if (code === "ArrowDown") {
    return "Down";
  }
  if (code === "ArrowLeft") {
    return "Left";
  }
  if (code === "ArrowRight") {
    return "Right";
  }
  return code.replace(/([a-z])([A-Z])/g, "$1 $2");
}

function getBindingLabel(actionId) {
  return formatBindingCode(getBindingCode(actionId));
}

function formatBindingCombo(...actionIds) {
  return actionIds.map((actionId) => getBindingLabel(actionId)).join("/");
}

function formatHintSegment(bindingLabel, textLabel) {
  return `${bindingLabel} — ${textLabel}`;
}

function getShipLabel(shipId) {
  const normalized = normalizeShipId(shipId);
  if (currentLanguage === "ru") {
    if (normalized === "scout") return "Разведчик";
    if (normalized === "hauler") return "Транспортный";
    if (normalized === "interceptor") return "Перехватчик";
    if (normalized === "prospector") return "Старатель";
  }
  if (currentLanguage === "es") {
    if (normalized === "scout") return "Explorador";
    if (normalized === "hauler") return "Carguero";
    if (normalized === "interceptor") return "Interceptor";
    if (normalized === "prospector") return "Prospector";
  }
  return SHIP_OPTION_MAP[normalized]?.label || normalized;
}

function getActionLabel(actionId, languageId = currentLanguage) {
  const labels = {
    thrustForward: { en: "Thrust forward", ru: "Тяга вперёд", es: "Empuje adelante" },
    thrustBackward: { en: "Thrust backward", ru: "Тяга назад", es: "Empuje atrás" },
    yawLeft: { en: "Yaw left", ru: "Рысканье влево", es: "Guiñada izquierda" },
    yawRight: { en: "Yaw right", ru: "Рысканье вправо", es: "Guiñada derecha" },
    pitchUp: { en: "Pitch up", ru: "Тангаж вверх", es: "Cabeceo arriba" },
    pitchDown: { en: "Pitch down", ru: "Тангаж вниз", es: "Cabeceo abajo" },
    rollLeft: { en: "Roll left", ru: "Крен влево", es: "Alabeo izquierda" },
    rollRight: { en: "Roll right", ru: "Крен вправо", es: "Alabeo derecha" },
    afterburner: { en: "Afterburner", ru: "Форсаж", es: "Poscombustión" },
    brake: { en: "Brake", ru: "Тормоз", es: "Freno" },
    fire: { en: "Fire", ru: "Огонь", es: "Disparo" },
    toggleFlightMode: {
      en: "Toggle control type",
      ru: "Переключить тип управления",
      es: "Cambiar tipo de control"
    }
  };
  return labels[actionId]?.[languageId] || labels[actionId]?.en || actionId;
}

function translateEffectLabel(type) {
  if (type === "shield") return currentLanguage === "ru" ? "Щит" : currentLanguage === "es" ? "Escudo" : "Shield";
  if (type === "turbo") return currentLanguage === "ru" ? "Турбо" : currentLanguage === "es" ? "Turbo" : "Turbo";
  if (type === "magnet") return currentLanguage === "ru" ? "Магнит" : currentLanguage === "es" ? "Imán" : "Magnet";
  if (type === "ping") return currentLanguage === "ru" ? "Пинг" : currentLanguage === "es" ? "Ping" : "Ping";
  if (type === "jammer") return currentLanguage === "ru" ? "Глушение" : currentLanguage === "es" ? "Inhibidor" : "Jammer";
  return type;
}

function translateMissionChainLabel(label) {
  const map = {
    "Salvage Contracts": { ru: "Контракты на сбор", es: "Contratos de rescate" },
    "Depot Contracts": { ru: "Контракты на сдачу", es: "Contratos de depósito" },
    "Excavation Contracts": { ru: "Контракты на добычу", es: "Contratos de excavación" },
    "Exploration Tasks": { ru: "Задачи исследования", es: "Tareas de exploración" },
    "Frontier Expedition": { ru: "Экспедиция к базам", es: "Expedición fronteriza" }
  };
  return map[label]?.[currentLanguage] || label;
}

function translateMissionLabel(label) {
  const map = {
    "Collect 5 loot units": { ru: "Соберите 5 единиц лута", es: "Recoge 5 unidades de botín" },
    "Collect 12 loot units": { ru: "Соберите 12 единиц лута", es: "Recoge 12 unidades de botín" },
    "Collect 24 loot units": { ru: "Соберите 24 единицы лута", es: "Recoge 24 unidades de botín" },
    "Collect 42 loot units": { ru: "Соберите 42 единицы лута", es: "Recoge 42 unidades de botín" },
    "Collect 70 loot units": { ru: "Соберите 70 единиц лута", es: "Recoge 70 unidades de botín" },
    "Deposit 5 cargo": { ru: "Сдайте 5 груза", es: "Deposita 5 de carga" },
    "Deposit 14 cargo": { ru: "Сдайте 14 груза", es: "Deposita 14 de carga" },
    "Deposit 28 cargo": { ru: "Сдайте 28 груза", es: "Deposita 28 de carga" },
    "Deposit 48 cargo": { ru: "Сдайте 48 груза", es: "Deposita 48 de carga" },
    "Shatter 3 asteroids": { ru: "Разбейте 3 астероида", es: "Destruye 3 asteroides" },
    "Shatter 8 asteroids": { ru: "Разбейте 8 астероидов", es: "Destruye 8 asteroides" },
    "Shatter 16 asteroids": { ru: "Разбейте 16 астероидов", es: "Destruye 16 asteroides" },
    "Shatter 30 asteroids": { ru: "Разбейте 30 астероидов", es: "Destruye 30 asteroides" },
    "Discover 1 frontier base": { ru: "Откройте 1 дальнюю базу", es: "Descubre 1 base fronteriza" },
    "Discover 2 frontier bases": { ru: "Откройте 2 дальние базы", es: "Descubre 2 bases fronterizas" },
    "Set a new home base": { ru: "Назначьте новую домашнюю базу", es: "Fija una nueva base principal" },
    "Use a long-range teleport": { ru: "Используйте дальний телепорт", es: "Usa un teletransporte de largo alcance" },
    "Reach Cinder Gate": { ru: "Доберитесь до Cinder Gate", es: "Llega a Cinder Gate" },
    "Reach Veil Orbit": { ru: "Доберитесь до Veil Orbit", es: "Llega a Veil Orbit" },
    "Reach Lumen Rest": { ru: "Доберитесь до Lumen Rest", es: "Llega a Lumen Rest" }
  };
  return map[label]?.[currentLanguage] || label;
}

function setSettingsStatus(text, tone = "neutral") {
  settingsState.statusText = String(text || "Settings synced locally.");
  settingsState.statusTone = tone;
}

function getSettingsStatusColor() {
  if (settingsState.statusTone === "error") {
    return "#ffb6b6";
  }
  if (settingsState.statusTone === "success") {
    return "#bff7c1";
  }
  return "#9bc3e2";
}

function persistSettingsState() {
  persistControlState(controlState, settingsState);
}

function updateLanguageUi() {
  const currentOption =
    LANGUAGE_OPTIONS.find((option) => option.id === currentLanguage) ||
    LANGUAGE_OPTIONS[0];
  languageToggleButton.textContent = `${currentOption.flag} ${currentOption.short}`;
  languageToggleButton.title = `${t("lang.label")}: ${currentOption.nativeLabel}`;
  languagePanel.style.display = languageState.panelExpanded ? "block" : "none";
  languagePanel.replaceChildren();

  const panelHeader = document.createElement("div");
  panelHeader.textContent = t("lang.label");
  panelHeader.style.marginBottom = "6px";
  panelHeader.style.fontSize = "10px";
  panelHeader.style.letterSpacing = "0.08em";
  panelHeader.style.textTransform = "uppercase";
  panelHeader.style.color = "#9bc3e2";
  languagePanel.appendChild(panelHeader);

  for (let i = 0; i < LANGUAGE_OPTIONS.length; i += 1) {
    const option = LANGUAGE_OPTIONS[i];
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${option.flag} ${option.nativeLabel}`;
    stylePartyButton(button);
    button.style.display = "flex";
    button.style.alignItems = "center";
    button.style.justifyContent = "flex-start";
    button.style.gap = "8px";
    button.style.width = "100%";
    button.style.padding = "5px 8px";
    button.style.fontSize = "10px";
    if (option.id === currentLanguage) {
      button.style.borderColor = "rgba(158, 226, 255, 0.72)";
    }
    button.addEventListener("click", () => {
      currentLanguage = option.id;
      persistLanguage(currentLanguage);
      languageState.panelExpanded = false;
      updateLocalizedUi();
    });
    languagePanel.appendChild(button);
    if (i < LANGUAGE_OPTIONS.length - 1) {
      button.style.marginBottom = "4px";
    }
  }
}

function updateLocalizedUi() {
  preflightTitle.textContent = "Starseeker";
  preflightSubtitle.textContent = t("preflight.subtitle");
  accountHeader.textContent = t("ui.account");
  resumeModeButton.textContent = t("ui.resume");
  loginModeButton.textContent = t("ui.signIn");
  resetModeButton.textContent = t("ui.reset");
  registerModeButton.textContent = t("ui.create");
  signOutButton.textContent = t("ui.forget");
  generatePasswordButton.textContent = t("ui.generate");
  togglePasswordVisibilityButton.textContent =
    accountPasswordInput.type === "text" ? t("ui.hide") : t("ui.show");
  accountUsernameInput.placeholder = t("ui.loginPlaceholder");
  accountPasswordInput.placeholder =
    authState.mode === "reset" ? t("ui.newPasswordPlaceholder") : t("ui.passwordPlaceholder");
  accountConfirmInput.placeholder =
    authState.mode === "reset"
      ? t("ui.repeatNewPasswordPlaceholder")
      : t("ui.repeatPasswordPlaceholder");
  profileHeader.textContent = t("ui.pilot");
  profileNameInput.placeholder = t("ui.pilotNamePlaceholder");
  for (let i = 0; i < SHIP_OPTIONS.length; i += 1) {
    const option = profileShipSelect.options[i];
    if (option) {
      option.textContent = getShipLabel(SHIP_OPTIONS[i].id);
    }
  }
  profileHint.textContent = t("preflight.profileHint");
  partyHeader.textContent = t("ui.crew");
  hangarButton.textContent = t("ui.rejoin");
  partyCollapseButton.textContent = t("ui.hide");
  createPartyButton.textContent = t("ui.create");
  joinPartyButton.textContent = t("ui.join");
  copyPartyButton.textContent = t("ui.copy");
  roomHeader.textContent = t("ui.room");
  createRoomButton.textContent = t("ui.private");
  joinRoomButton.textContent = t("ui.join");
  publicRoomButton.textContent = t("ui.public");
  copyRoomButton.textContent = t("ui.copy");
  launchButton.textContent = t("ui.launch");
  preflightActionHint.textContent = t("preflight.actionHint");
  partyToggleButton.textContent = t("ui.crew");
  careerToggleButton.textContent = t("ui.career");
  settingsToggleButton.textContent = t("ui.settings");
  updatePreflightControlsHintText();
  updateControlsHintText();
  updateControlModeUi();
  setLaunchStatus(launchUiState.text, launchUiState.tone);
  updateAuthPanel();
  updatePartyPanel();
  updateCareerPanel(true);
  updateSettingsPanel();
  updatePlayersPanel();
  updateHud();
  updateLanguageUi();
}

function swapBindingAssignment(actionId, nextCode) {
  const previousCode = getBindingCode(actionId);
  const actionIds = Object.keys(settingsState.bindings);
  for (let i = 0; i < actionIds.length; i += 1) {
    const otherActionId = actionIds[i];
    if (otherActionId !== actionId && settingsState.bindings[otherActionId] === nextCode) {
      settingsState.bindings[otherActionId] = previousCode;
      break;
    }
  }
  settingsState.bindings[actionId] = nextCode;
  refreshBindingCodeMap();
}

refreshBindingCodeMap();

const REMOTE_INTERPOLATION_DELAY_MS = 130;
const REMOTE_BUFFER_SIZE = 5;
const REMOTE_EXTRAPOLATION_LIMIT_MS = 120;
const INPUT_STREAM_INTERVAL_MS = 50;
const LOCAL_PREDICTION_STEP_MAX = 0.05;
const LOCAL_PENDING_INPUT_BUFFER_SIZE = 48;
const LOCAL_RECONCILE_POSITION_BLEND = 0.34;
const LOCAL_RECONCILE_ROTATION_BLEND = 0.38;
const LOCAL_RECONCILE_VELOCITY_BLEND = 0.42;
const LOCAL_RECONCILE_ANGULAR_BLEND = 0.44;
const LOCAL_RECONCILE_POSITION_DEADZONE = 0.06;
const LOCAL_RECONCILE_ROTATION_DEADZONE = 0.012;
const LOCAL_RECONCILE_SNAP_DISTANCE = 10;
const LOCAL_RECONCILE_SNAP_ANGLE = Math.PI * 0.42;
const LOCAL_RENDER_POSITION_DAMPING = 18;
const LOCAL_RENDER_ROTATION_DAMPING = 20;
const LOCAL_RENDER_SNAP_DISTANCE = 3.6;
const LOCAL_RENDER_SNAP_ANGLE = 0.16;
const CAMERA_LOOK_DAMPING = 7.5;
const CAMERA_MOUSE_LOOK_DAMPING = 0.95;
const CAMERA_LOOK_DISTANCE = 4.4;
const CAMERA_ORIENTATION_SNAP_ANGLE = 1.1;
const CAMERA_MOUSE_SNAP_ANGLE = Math.PI * 0.94;
const MOUSE_FLIGHT_DEADZONE = 0.035;
const MOUSE_FLIGHT_RESPONSE = 10.2;
const MOUSE_FLIGHT_TURN_GAIN_X = 1.82;
const MOUSE_FLIGHT_TURN_GAIN_Y = 1.58;
const MOUSE_FLIGHT_AIM_CHASE_SPEED = 6.4;
const MOUSE_FLIGHT_AIM_SETTLE_EPSILON = 0.004;
const MOUSE_FLIGHT_INPUT_HOLD_MS = 90;
const MOUSE_LOOK_YAW_RATE_MULTIPLIER = 2.05;
const MOUSE_LOOK_PITCH_RATE_MULTIPLIER = 1.82;
const MOUSE_FLIGHT_POINTER_SENSITIVITY_X = 0.0055;
const MOUSE_FLIGHT_POINTER_SENSITIVITY_Y = 0.0048;
const MOUSE_AIM_MARKER_SCREEN_RATIO_X = 0.46;
const MOUSE_AIM_MARKER_SCREEN_RATIO_Y = 0.42;
const LOCAL_YAW_RATE = 1.8;
const LOCAL_PITCH_RATE = 1.45;
const LOCAL_ROLL_RATE = 2.15;
const LOCAL_ANGULAR_RESPONSE = 10.5;
const LOCAL_ANGULAR_DAMPING = 8.4;
const LOCAL_ACCELERATION = 16;
const LOCAL_REVERSE_ACCELERATION = 10;
const LOCAL_BRAKE_DAMP = 7.2;
const LOCAL_DRAG_DAMP = 0.95;
const LOCAL_BOOST_ACCELERATION = 16.5;
const LOCAL_MAX_SPEED = 38;
const LOCAL_BOOST_MAX_SPEED_MULTIPLIER = 1.32;
const remotePlayers = new Map();
const bonusVisuals = new Map();
const resourceVisuals = new Map();
const asteroidVisuals = new Map();
const baseVisuals = new Map();
const projectileVisuals = new Map();
const effectPickupVisuals = new Map();
const hotspotVisuals = new Map();
let anomalyVisual = null;
let anomalyPulseSeed = Math.random() * Math.PI * 2;
let anomalyBaseY = 0;
let cometVisual = null;

const serverVelocity = new THREE.Vector3(0, 0, 0);
const authoritativeState = createMovementState();
const predictedState = createMovementState();
const reconciledState = createMovementState();
const pendingInputs = [];
const localForward = new THREE.Vector3(0, 0, -1);
const shipForwardVector = new THREE.Vector3();
const shipUpVector = new THREE.Vector3();
const forwardVector = new THREE.Vector3();
const cameraOffset = new THREE.Vector3();
const cameraTargetPosition = new THREE.Vector3();
const cameraLookTarget = new THREE.Vector3();
const orientationEuler = new THREE.Euler(0, 0, 0, "YXZ");
const remoteInterpolationPosition = new THREE.Vector3();
const remoteInterpolationVelocity = new THREE.Vector3();
const remoteInterpolationQuaternion = new THREE.Quaternion();
const localRenderPosition = new THREE.Vector3();
const localRenderQuaternion = new THREE.Quaternion();
const localPredictedForward = new THREE.Vector3();
const mouseFlightFirePoint = new THREE.Vector3();
const mouseFlightFireProjected = new THREE.Vector3();
const cameraLookForward = new THREE.Vector3(0, 0, -1);
const cameraFollowQuaternion = new THREE.Quaternion();
const cameraDesiredQuaternion = new THREE.Quaternion();
const cameraVelocityDirection = new THREE.Vector3();
const cameraDesiredForward = new THREE.Vector3();
const cameraDesiredUp = new THREE.Vector3();
const cameraDesiredRight = new THREE.Vector3();
const cameraReferenceUp = new THREE.Vector3();
const cameraLookMatrix = new THREE.Matrix4();
const cameraOrigin = new THREE.Vector3(0, 0, 0);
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
const LOCAL_UP_AXIS = new THREE.Vector3(0, 1, 0);
const LOCAL_PITCH_AXIS = new THREE.Vector3(1, 0, 0);
const LOCAL_ROLL_AXIS = new THREE.Vector3(0, 0, -1);
const localPredictionStepQuat = new THREE.Quaternion();
const controlState = {
  flightMode: preferredControlState.flightMode,
  localVisualInitialized: false,
  cameraOrientationInitialized: false
};
const mouseLookState = {
  pointerLocked: false,
  aimYaw: 0,
  aimPitch: 0,
  screenX: 0,
  screenY: 0,
  fireScreenX: 0,
  fireScreenY: 0,
  normalizedX: 0,
  normalizedY: 0,
  holdMs: 0,
  active: false
};
const localPredictionForward = new THREE.Vector3();
let nextInputSequence = 0;

function easeInOut(value) {
  return value * value * (3 - 2 * value);
}

function getDesiredMusicMode() {
  return flightState.preflightVisible || !flightState.serverConnected
    ? "preflight"
    : "gameplay";
}

function createAudioContextIfNeeded() {
  if (audioState.context) {
    return audioState.context;
  }
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextCtor) {
    return null;
  }
  const context = new AudioContextCtor();
  const masterGain = context.createGain();
  const sfxGain = context.createGain();
  const uiGain = context.createGain();
  const eventGain = context.createGain();
  masterGain.gain.value = 1;
  sfxGain.gain.value = SFX_MASTER_VOLUME;
  uiGain.gain.value = settingsState.audio.ui;
  eventGain.gain.value = settingsState.audio.events;
  uiGain.connect(sfxGain);
  eventGain.connect(sfxGain);
  sfxGain.connect(masterGain);
  masterGain.connect(context.destination);
  audioState.context = context;
  audioState.masterGain = masterGain;
  audioState.sfxMasterGain = sfxGain;
  audioState.uiGainNode = uiGain;
  audioState.eventGainNode = eventGain;
  return context;
}

function ensureEngineNodes() {
  const context = createAudioContextIfNeeded();
  if (!context || !audioState.eventGainNode) {
    return false;
  }
  if (audioState.engineGain && audioState.engineOscillator && audioState.engineSecondaryOscillator) {
    return true;
  }

  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 880;
  filter.Q.value = 1.3;

  const gain = context.createGain();
  gain.gain.value = 0.0001;

  const primary = context.createOscillator();
  primary.type = "triangle";
  primary.frequency.value = 120;

  const secondary = context.createOscillator();
  secondary.type = "sine";
  secondary.frequency.value = 120 * 1.9;

  primary.connect(filter);
  secondary.connect(filter);
  filter.connect(gain);
  gain.connect(audioState.eventGainNode);
  primary.start();
  secondary.start();

  audioState.engineFilter = filter;
  audioState.engineGain = gain;
  audioState.engineOscillator = primary;
  audioState.engineSecondaryOscillator = secondary;
  return true;
}

async function ensureAudioUnlocked() {
  const context = createAudioContextIfNeeded();
  if (context && context.state === "suspended") {
    try {
      await context.resume();
    } catch (_error) {
      return false;
    }
  }
  ensureEngineNodes();
  applyAudioSettings();
  audioState.unlocked = true;
  return true;
}

function applyAudioSettings() {
  if (audioState.context) {
    const now = audioState.context.currentTime;
    if (audioState.uiGainNode) {
      audioState.uiGainNode.gain.cancelScheduledValues(now);
      audioState.uiGainNode.gain.setTargetAtTime(
        clampUnitValue(settingsState.audio.ui, DEFAULT_AUDIO_LEVELS.ui),
        now,
        0.03
      );
    }
    if (audioState.eventGainNode) {
      audioState.eventGainNode.gain.cancelScheduledValues(now);
      audioState.eventGainNode.gain.setTargetAtTime(
        clampUnitValue(settingsState.audio.events, DEFAULT_AUDIO_LEVELS.events),
        now,
        0.03
      );
    }
  }
  for (let i = 0; i < audioState.musicSlots.length; i += 1) {
    const slot = audioState.musicSlots[i];
    if (slot.trackId) {
      slot.audio.volume = THREE.MathUtils.clamp(
        slot.currentVolume * clampUnitValue(settingsState.audio.music, DEFAULT_AUDIO_LEVELS.music),
        0,
        1
      );
    }
  }
}

function getMusicSlot(index) {
  return index >= 0 ? audioState.musicSlots[index] : null;
}

function getIdleMusicSlotIndex() {
  return audioState.activeMusicSlot === 0 ? 1 : 0;
}

function fadeMusicSlot(slotIndex, targetVolume, durationMs, nowMs) {
  const slot = getMusicSlot(slotIndex);
  if (!slot) {
    return;
  }
  slot.fadeFrom = slot.currentVolume;
  slot.fadeTo = THREE.MathUtils.clamp(targetVolume, 0, 1);
  slot.fadeStartMs = nowMs;
  slot.fadeDurationMs = Math.max(1, durationMs);
}

function stopMusicSlot(slotIndex) {
  const slot = getMusicSlot(slotIndex);
  if (!slot) {
    return;
  }
  slot.audio.pause();
  try {
    slot.audio.currentTime = 0;
  } catch (_error) {
    // Ignore browsers that block rewinding during a failed load.
  }
  slot.audio.volume = 0;
  slot.currentVolume = 0;
  slot.fadeFrom = 0;
  slot.fadeTo = 0;
  slot.fadeStartMs = 0;
  slot.fadeDurationMs = 0;
  slot.mode = "idle";
  slot.trackId = null;
}

function startMusicTrack(track, mode, nowMs, fadeMs = MUSIC_TRANSITION_MS) {
  if (!audioState.unlocked || !track) {
    return;
  }

  const nextSlotIndex = audioState.activeMusicSlot === -1 ? 0 : getIdleMusicSlotIndex();
  const nextSlot = audioState.musicSlots[nextSlotIndex];
  const previousActiveIndex = audioState.activeMusicSlot;

  if (nextSlot.trackId !== track.id) {
    nextSlot.audio.src = track.src;
    nextSlot.trackId = track.id;
  }
  nextSlot.mode = mode;
  nextSlot.audio.loop = track.loop === true;
  nextSlot.audio.volume = 0;
  nextSlot.currentVolume = 0;

  try {
    nextSlot.audio.currentTime = 0;
  } catch (_error) {
    // Ignore browsers that defer seeking until metadata arrives.
  }

  const playPromise = nextSlot.audio.play();
  if (playPromise?.catch) {
    playPromise.catch(() => {});
  }

  fadeMusicSlot(nextSlotIndex, track.volume, fadeMs, nowMs);

  if (previousActiveIndex !== -1 && previousActiveIndex !== nextSlotIndex) {
    fadeMusicSlot(previousActiveIndex, 0, fadeMs, nowMs);
  }

  audioState.activeMusicSlot = nextSlotIndex;
  if (mode === "gameplay") {
    audioState.gameplayTrackIndex = AUDIO_TRACKS.gameplay.findIndex(
      (entry) => entry.id === track.id
    );
  }
}

function pickNextGameplayTrack() {
  const tracks = AUDIO_TRACKS.gameplay;
  if (tracks.length === 0) {
    return null;
  }
  if (tracks.length === 1) {
    return tracks[0];
  }
  const nextIndex = (audioState.gameplayTrackIndex + 1) % tracks.length;
  return tracks[nextIndex];
}

function updateMusicPlayback(nowMs) {
  if (!audioState.unlocked || audioState.hidden) {
    return;
  }

  const desiredMode = getDesiredMusicMode();
  const activeSlot = getMusicSlot(audioState.activeMusicSlot);

  if (
    desiredMode === "preflight" &&
    (!activeSlot || activeSlot.mode !== "preflight" || activeSlot.audio.paused)
  ) {
    startMusicTrack(AUDIO_TRACKS.preflight, "preflight", nowMs, MUSIC_TRANSITION_MS);
  }

  if (
    desiredMode === "gameplay" &&
    (!activeSlot || activeSlot.mode !== "gameplay" || activeSlot.audio.paused)
  ) {
    const nextTrack = pickNextGameplayTrack();
    if (nextTrack) {
      startMusicTrack(nextTrack, "gameplay", nowMs, MUSIC_TRANSITION_MS);
    }
  }

  const freshActiveSlot = getMusicSlot(audioState.activeMusicSlot);
  if (
    desiredMode === "gameplay" &&
    freshActiveSlot &&
    freshActiveSlot.mode === "gameplay" &&
    Number.isFinite(freshActiveSlot.audio.duration) &&
    freshActiveSlot.audio.duration > 0
  ) {
    const remainingMs =
      Math.max(0, freshActiveSlot.audio.duration - freshActiveSlot.audio.currentTime) * 1000;
    if (remainingMs <= MUSIC_CROSSFADE_MS + 1200) {
      const nextTrack = pickNextGameplayTrack();
      if (nextTrack && nextTrack.id !== freshActiveSlot.trackId) {
        startMusicTrack(nextTrack, "gameplay", nowMs, MUSIC_CROSSFADE_MS);
      }
    }
  }

  for (let i = 0; i < audioState.musicSlots.length; i += 1) {
    const slot = audioState.musicSlots[i];
    if (!slot.trackId) {
      continue;
    }

    if (slot.fadeDurationMs > 0) {
      const progress = THREE.MathUtils.clamp(
        (nowMs - slot.fadeStartMs) / slot.fadeDurationMs,
        0,
        1
      );
      const eased = easeInOut(progress);
      slot.currentVolume = THREE.MathUtils.lerp(slot.fadeFrom, slot.fadeTo, eased);
      if (progress >= 1) {
        slot.fadeDurationMs = 0;
        slot.currentVolume = slot.fadeTo;
      }
    } else {
      slot.currentVolume = slot.fadeTo;
    }

    slot.audio.volume = THREE.MathUtils.clamp(
      slot.currentVolume * clampUnitValue(settingsState.audio.music, DEFAULT_AUDIO_LEVELS.music),
      0,
      1
    );

    if (slot.currentVolume <= 0.001 && slot.fadeTo <= 0.001) {
      stopMusicSlot(i);
    }
  }
}

function setAudioHidden(hidden) {
  audioState.hidden = hidden;
  if (hidden) {
    if (audioState.engineGain && audioState.context) {
      audioState.engineGain.gain.cancelScheduledValues(audioState.context.currentTime);
      audioState.engineGain.gain.setTargetAtTime(0.0001, audioState.context.currentTime, 0.04);
    }
    for (let i = 0; i < audioState.musicSlots.length; i += 1) {
      const slot = audioState.musicSlots[i];
      if (slot.trackId) {
        slot.audio.pause();
      }
    }
    return;
  }

  if (!audioState.unlocked) {
    return;
  }

  const activeSlot = getMusicSlot(audioState.activeMusicSlot);
  if (activeSlot?.trackId) {
    const playPromise = activeSlot.audio.play();
    if (playPromise?.catch) {
      playPromise.catch(() => {});
    }
  }
}

function updateEngineHum() {
  if (!audioState.unlocked || !audioState.context || !ensureEngineNodes()) {
    return;
  }
  const now = audioState.context.currentTime;
  const speed = serverVelocity.length();
  const speedNorm = THREE.MathUtils.clamp(speed / 42, 0, 1);
  const engineProfile =
    SHIP_ENGINE_AUDIO[normalizeShipId(flightState.shipId)] || SHIP_ENGINE_AUDIO[DEFAULT_SHIP_ID];
  const shouldBeAudible =
    !audioState.hidden &&
    !flightState.preflightVisible &&
    flightState.serverConnected &&
    flightState.respawnMs <= 0;
  const targetGain = shouldBeAudible
    ? THREE.MathUtils.lerp(ENGINE_IDLE_GAIN, ENGINE_MAX_GAIN, speedNorm) *
      engineProfile.gainScale
    : 0.0001;
  const baseFrequency = THREE.MathUtils.lerp(
    engineProfile.baseFreq,
    engineProfile.maxFreq,
    speedNorm
  );
  const shimmer = 1 + Math.sin(performance.now() * 0.0022) * 0.016;
  audioState.engineGain.gain.cancelScheduledValues(now);
  audioState.engineGain.gain.setTargetAtTime(targetGain, now, 0.08);
  audioState.engineOscillator.type = engineProfile.primaryType;
  audioState.engineOscillator.frequency.cancelScheduledValues(now);
  audioState.engineOscillator.frequency.setTargetAtTime(baseFrequency * shimmer, now, 0.08);
  audioState.engineSecondaryOscillator.type = engineProfile.secondaryType;
  audioState.engineSecondaryOscillator.frequency.cancelScheduledValues(now);
  audioState.engineSecondaryOscillator.frequency.setTargetAtTime(
    baseFrequency * engineProfile.harmonicRatio * (2 - shimmer),
    now,
    0.08
  );
  audioState.engineFilter.frequency.cancelScheduledValues(now);
  audioState.engineFilter.frequency.setTargetAtTime(
    THREE.MathUtils.lerp(engineProfile.filterMin, engineProfile.filterMax, speedNorm),
    now,
    0.08
  );
  audioState.engineFilter.Q.cancelScheduledValues(now);
  audioState.engineFilter.Q.setTargetAtTime(
    engineProfile.q + speedNorm * 0.2,
    now,
    0.08
  );
}

function createSfxGain(volume, now, attack = 0.008, release = 0.12, bus = "events") {
  const context = audioState.context;
  const busNode = bus === "ui" ? audioState.uiGainNode : audioState.eventGainNode;
  if (!context || !busNode) {
    return null;
  }
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume), now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + release);
  gain.connect(busNode);
  return gain;
}

function scheduleOscPulse(options) {
  const context = audioState.context;
  if (!context) {
    return;
  }

  const now = context.currentTime + (options.delay || 0);
  const oscillator = context.createOscillator();
  const gain = createSfxGain(
    options.volume ?? 0.05,
    now,
    options.attack ?? 0.008,
    options.release ?? 0.12,
    options.bus || "events"
  );
  if (!gain) {
    return;
  }
  oscillator.type = options.type || "triangle";
  oscillator.frequency.setValueAtTime(Math.max(40, options.startFreq || 440), now);
  const endFreq = Math.max(40, options.endFreq || options.startFreq || 440);
  oscillator.frequency.exponentialRampToValueAtTime(endFreq, now + (options.pitchMs || 0.1));
  oscillator.connect(gain);
  oscillator.start(now);
  oscillator.stop(now + (options.stopAfter || options.release || 0.12) + 0.02);
}

function createNoiseBuffer(context) {
  const buffer = context.createBuffer(1, context.sampleRate * 0.18, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function playNoiseBurst(options = {}) {
  const context = audioState.context;
  if (!context) {
    return;
  }
  const now = context.currentTime + (options.delay || 0);
  const source = context.createBufferSource();
  source.buffer = createNoiseBuffer(context);

  const filter = context.createBiquadFilter();
  filter.type = options.filterType || "highpass";
  filter.frequency.setValueAtTime(options.filterFreq || 600, now);

  const gain = createSfxGain(
    options.volume ?? 0.03,
    now,
    options.attack ?? 0.002,
    options.release ?? 0.09,
    options.bus || "events"
  );
  if (!gain) {
    return;
  }

  source.connect(filter);
  filter.connect(gain);
  source.start(now);
  source.stop(now + (options.stopAfter || options.release || 0.09) + 0.02);
}

function playUiSound(kind = "click") {
  if (!audioState.unlocked) {
    return;
  }
  const nowMs = performance.now();
  if (nowMs - audioState.lastUiAt < 28) {
    return;
  }
  audioState.lastUiAt = nowMs;

  if (kind === "close") {
    scheduleOscPulse({
      type: "triangle",
      startFreq: 540,
      endFreq: 280,
      bus: "ui",
      volume: 0.085,
      attack: 0.003,
      release: 0.07,
      pitchMs: 0.06,
      stopAfter: 0.08
    });
    return;
  }

  if (kind === "confirm") {
    scheduleOscPulse({
      type: "sine",
      startFreq: 620,
      endFreq: 880,
      bus: "ui",
      volume: 0.11,
      attack: 0.002,
      release: 0.08,
      pitchMs: 0.07,
      stopAfter: 0.09
    });
    return;
  }

  scheduleOscPulse({
    type: "triangle",
    startFreq: 680,
    endFreq: 520,
    bus: "ui",
    volume: 0.082,
    attack: 0.002,
    release: 0.06,
    pitchMs: 0.05,
    stopAfter: 0.07
  });
}

function playTypingSound() {
  if (!audioState.unlocked) {
    return;
  }
  const nowMs = performance.now();
  if (nowMs - audioState.lastTypingAt < 34) {
    return;
  }
  audioState.lastTypingAt = nowMs;
  scheduleOscPulse({
    type: "sine",
    startFreq: 1180,
    endFreq: 920,
    bus: "ui",
    volume: 0.058,
    attack: 0.001,
    release: 0.05,
    pitchMs: 0.03,
    stopAfter: 0.055
  });
}

function playBlasterSound() {
  if (!audioState.unlocked) {
    return;
  }
  scheduleOscPulse({
    type: "sawtooth",
    startFreq: 880,
    endFreq: 180,
    volume: 0.065,
    attack: 0.001,
    release: 0.16,
    pitchMs: 0.12,
    stopAfter: 0.18
  });
  scheduleOscPulse({
    type: "square",
    startFreq: 1320,
    endFreq: 260,
    volume: 0.04,
    attack: 0.001,
    release: 0.11,
    pitchMs: 0.08,
    stopAfter: 0.13
  });
  playNoiseBurst({
    volume: 0.022,
    filterFreq: 980,
    attack: 0.001,
    release: 0.07,
    stopAfter: 0.08
  });
}

function playAsteroidBreakSound() {
  if (!audioState.unlocked) {
    return;
  }
  let variantIndex = Math.floor(Math.random() * ASTEROID_BREAK_VARIANTS.length);
  if (ASTEROID_BREAK_VARIANTS.length > 1 && variantIndex === audioState.lastAsteroidBreakVariant) {
    variantIndex = (variantIndex + 1) % ASTEROID_BREAK_VARIANTS.length;
  }
  audioState.lastAsteroidBreakVariant = variantIndex;
  const variant = ASTEROID_BREAK_VARIANTS[variantIndex];

  scheduleOscPulse({
    type: "triangle",
    startFreq: variant.thunk,
    endFreq: variant.thunkEnd,
    volume: variant.gain * 0.52,
    attack: 0.001,
    release: variant.tail * 0.5,
    pitchMs: variant.tail * 0.35,
    stopAfter: variant.tail * 0.54
  });
  for (let i = 0; i < variant.grains; i += 1) {
    const t = variant.grains > 1 ? i / (variant.grains - 1) : 0;
    const delay = i * 0.018;
    playNoiseBurst({
      filterType: "bandpass",
      filterFreq: THREE.MathUtils.lerp(variant.noiseA, variant.noiseB, t),
      volume: variant.gain * (0.62 - t * 0.22),
      attack: 0.0015,
      release: variant.tail * (0.45 + t * 0.18),
      stopAfter: variant.tail * (0.48 + t * 0.2),
      delay
    });
    playNoiseBurst({
      filterType: "highpass",
      filterFreq: THREE.MathUtils.lerp(variant.noiseA * 1.35, variant.noiseB * 1.18, t),
      volume: variant.gain * 0.18,
      attack: 0.001,
      release: variant.tail * 0.22,
      stopAfter: variant.tail * 0.24,
      delay: delay + 0.01
    });
  }
}

function playSequence(frequencies, options = {}) {
  for (let i = 0; i < frequencies.length; i += 1) {
    scheduleOscPulse({
      type: options.type || "sine",
      startFreq: frequencies[i],
      endFreq: frequencies[i] * (options.endMultiplier || 1.02),
      bus: options.bus || "events",
      volume: options.volume ?? 0.03,
      attack: options.attack ?? 0.003,
      release: options.release ?? 0.11,
      pitchMs: options.pitchMs ?? 0.09,
      stopAfter: options.stopAfter ?? 0.12,
      delay: i * (options.step ?? 0.055)
    });
  }
}

function playPickupSound(kind = "loot") {
  if (!audioState.unlocked) {
    return;
  }
  if (kind === "deposit") {
    playSequence([420, 620, 860], {
      volume: 0.035,
      step: 0.048,
      stopAfter: 0.11
    });
    return;
  }
  if (kind === "effect") {
    playSequence([520, 860], {
      type: "triangle",
      volume: 0.03,
      step: 0.05,
      stopAfter: 0.1
    });
    return;
  }
  playSequence([560, 760], {
    volume: 0.025,
    step: 0.04,
    stopAfter: 0.09
  });
}

function playMilestoneSound(kind = "mission") {
  if (!audioState.unlocked) {
    return;
  }
  if (kind === "promotion") {
    playSequence([520, 780, 1040, 1320], {
      volume: 0.038,
      step: 0.06,
      stopAfter: 0.14
    });
    return;
  }
  if (kind === "discovery") {
    playSequence([460, 620, 920], {
      type: "triangle",
      volume: 0.032,
      step: 0.055,
      stopAfter: 0.13
    });
    return;
  }
  playSequence([620, 880, 1180], {
    volume: 0.036,
    step: 0.055,
    stopAfter: 0.12
  });
}

function playFeedbackSound(kind = "confirm") {
  if (kind === "error") {
    playSequence([320, 260], {
      type: "triangle",
      bus: "ui",
      volume: 0.03,
      step: 0.05,
      stopAfter: 0.11
    });
    return;
  }
  playUiSound("confirm");
}

function buttonSoundKind(label) {
  const safeLabel = String(label || "").trim().toLowerCase();
  if (
    safeLabel.startsWith("hide") ||
    safeLabel.startsWith("show") ||
    safeLabel.includes("close")
  ) {
    return "close";
  }
  if (
    safeLabel.includes("launch") ||
    safeLabel.includes("join") ||
    safeLabel.includes("create") ||
    safeLabel.includes("copy") ||
    safeLabel.includes("teleport") ||
    safeLabel.includes("home")
  ) {
    return "confirm";
  }
  return "click";
}
const scannerContext = scannerCanvas.getContext("2d");
const scannerInverseQuaternion = new THREE.Quaternion();
const scannerLocalVector = new THREE.Vector3();

const inputKeys = {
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
};

const physicalPressed = Object.fromEntries(
  MOVEMENT_BINDING_ACTIONS.map((actionId) => [actionId, false])
);

const controlKeyActions = Object.keys(physicalPressed);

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
      durationMs:
        Math.max(1, Number(effect.durationMs) || 0) ||
        EFFECT_DURATION_MS[effect.type] ||
        1,
      data:
        effect.data && typeof effect.data === "object" ? effect.data : null
    });
  }
  parsed.sort((left, right) => left.remainingMs - right.remainingMs);
  return parsed;
}

function summarizeEffects(effects) {
  if (!effects || effects.length === 0) {
    return t("ui.none");
  }
  const labels = [];
  for (let i = 0; i < effects.length; i += 1) {
    const effect = effects[i];
    const label = translateEffectLabel(effect.type);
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

function cloneInputState(keys) {
  return {
    w: Boolean(keys?.w),
    s: Boolean(keys?.s),
    a: Boolean(keys?.a),
    d: Boolean(keys?.d),
    q: Boolean(keys?.q),
    e: Boolean(keys?.e),
    up: Boolean(keys?.up),
    down: Boolean(keys?.down),
    lookYaw: THREE.MathUtils.clamp(Number(keys?.lookYaw) || 0, -1, 1),
    lookPitch: THREE.MathUtils.clamp(Number(keys?.lookPitch) || 0, -1, 1),
    shift: Boolean(keys?.shift),
    space: Boolean(keys?.space)
  };
}

function createEmptyInputState() {
  return {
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
  };
}

function createMovementState() {
  return {
    pos: new THREE.Vector3(0, 0, 0),
    vel: new THREE.Vector3(0, 0, 0),
    quat: new THREE.Quaternion(),
    angularVel: { yaw: 0, pitch: 0, roll: 0 },
    keys: createEmptyInputState(),
    lastInputSeq: 0,
    lastInputClientTimeMs: 0,
    initialized: false
  };
}

function copyMovementState(target, source) {
  target.pos.copy(source.pos);
  target.vel.copy(source.vel);
  target.quat.copy(source.quat);
  target.angularVel.yaw = Number(source.angularVel?.yaw) || 0;
  target.angularVel.pitch = Number(source.angularVel?.pitch) || 0;
  target.angularVel.roll = Number(source.angularVel?.roll) || 0;
  target.keys = cloneInputState(source.keys || inputKeys);
  target.lastInputSeq = Math.max(0, Math.floor(Number(source.lastInputSeq) || 0));
  target.lastInputClientTimeMs = Math.max(
    0,
    Number(source.lastInputClientTimeMs) || 0
  );
  target.initialized = Boolean(source.initialized);
  return target;
}

function dampScalar(current, target, damping, dt) {
  return current + (target - current) * (1 - Math.exp(-damping * dt));
}

function exponentialDampScalar(value, damping, dt) {
  return value * Math.exp(-damping * dt);
}

function getLocalMovementModifiers() {
  const turboEffect = getEffect(flightState.activeEffects, "turbo");
  if (!turboEffect) {
    return {
      accelMultiplier: 1,
      boostAccelerationMultiplier: 1,
      maxSpeedMultiplier: 1
    };
  }

  return {
    accelMultiplier: Math.max(0.1, Number(turboEffect.data?.accelMultiplier) || 1.5),
    boostAccelerationMultiplier: Math.max(
      0.1,
      Number(turboEffect.data?.boostImpulseMultiplier) || 1.35
    ),
    maxSpeedMultiplier: Math.max(
      0.1,
      Number(turboEffect.data?.maxSpeedMultiplier) || 1.25
    )
  };
}

function clampVelocityToMaxSpeed(velocity, maxSpeed) {
  const speedSq = velocity.lengthSq();
  if (speedSq <= maxSpeed * maxSpeed) {
    return;
  }
  velocity.setLength(maxSpeed);
}

function applyAngularVelocityToQuaternion(quaternion, angularVel, dt) {
  if (Math.abs(angularVel.yaw) > 1e-4) {
    localPredictionStepQuat.setFromAxisAngle(LOCAL_UP_AXIS, angularVel.yaw * dt);
    quaternion.multiply(localPredictionStepQuat);
  }
  if (Math.abs(angularVel.pitch) > 1e-4) {
    localPredictionStepQuat.setFromAxisAngle(LOCAL_PITCH_AXIS, angularVel.pitch * dt);
    quaternion.multiply(localPredictionStepQuat);
  }
  if (Math.abs(angularVel.roll) > 1e-4) {
    localPredictionStepQuat.setFromAxisAngle(LOCAL_ROLL_AXIS, angularVel.roll * dt);
    quaternion.multiply(localPredictionStepQuat);
  }
  quaternion.normalize();
}

function simulateMovementStateStep(state, keys, dt) {
  if (dt <= 0) {
    return;
  }

  const modifiers = getLocalMovementModifiers();
  const keyboardYawInput = THREE.MathUtils.clamp((keys.a ? 1 : 0) + (keys.d ? -1 : 0), -1, 1);
  const keyboardPitchInput = THREE.MathUtils.clamp(
    (keys.up ? 1 : 0) + (keys.down ? -1 : 0),
    -1,
    1
  );
  const mouseYawInput = THREE.MathUtils.clamp(Number(keys.lookYaw) || 0, -1, 1);
  const mousePitchInput = THREE.MathUtils.clamp(Number(keys.lookPitch) || 0, -1, 1);
  const rollInput = (keys.q ? -1 : 0) + (keys.e ? 1 : 0);

  const yawTarget =
    keyboardYawInput * LOCAL_YAW_RATE +
    mouseYawInput * LOCAL_YAW_RATE * MOUSE_LOOK_YAW_RATE_MULTIPLIER;
  const pitchTarget =
    keyboardPitchInput * LOCAL_PITCH_RATE +
    mousePitchInput * LOCAL_PITCH_RATE * MOUSE_LOOK_PITCH_RATE_MULTIPLIER;
  const rollTarget = rollInput * LOCAL_ROLL_RATE;

  state.angularVel.yaw = dampScalar(
    state.angularVel.yaw,
    yawTarget,
    LOCAL_ANGULAR_RESPONSE,
    dt
  );
  state.angularVel.pitch = dampScalar(
    state.angularVel.pitch,
    pitchTarget,
    LOCAL_ANGULAR_RESPONSE,
    dt
  );
  state.angularVel.roll = dampScalar(
    state.angularVel.roll,
    rollTarget,
    LOCAL_ANGULAR_RESPONSE,
    dt
  );

  if (keyboardYawInput === 0 && Math.abs(mouseYawInput) < 1e-4) {
    state.angularVel.yaw = exponentialDampScalar(
      state.angularVel.yaw,
      LOCAL_ANGULAR_DAMPING,
      dt
    );
  }
  if (keyboardPitchInput === 0 && Math.abs(mousePitchInput) < 1e-4) {
    state.angularVel.pitch = exponentialDampScalar(
      state.angularVel.pitch,
      LOCAL_ANGULAR_DAMPING,
      dt
    );
  }
  if (rollInput === 0) {
    state.angularVel.roll = exponentialDampScalar(
      state.angularVel.roll,
      LOCAL_ANGULAR_DAMPING,
      dt
    );
  }

  applyAngularVelocityToQuaternion(state.quat, state.angularVel, dt);

  localPredictionForward
    .copy(localForward)
    .applyQuaternion(state.quat)
    .normalize();

  if (keys.w) {
    state.vel.addScaledVector(
      localPredictionForward,
      LOCAL_ACCELERATION * modifiers.accelMultiplier * dt
    );
  }
  if (keys.s) {
    state.vel.addScaledVector(
      localPredictionForward,
      -LOCAL_REVERSE_ACCELERATION * modifiers.accelMultiplier * dt
    );
  }
  if (keys.shift) {
    state.vel.addScaledVector(
      localPredictionForward,
      LOCAL_BOOST_ACCELERATION * modifiers.boostAccelerationMultiplier * dt
    );
  }

  if (keys.space) {
    state.vel.multiplyScalar(Math.exp(-LOCAL_BRAKE_DAMP * dt));
  }

  state.vel.multiplyScalar(Math.exp(-LOCAL_DRAG_DAMP * dt));
  clampVelocityToMaxSpeed(
    state.vel,
    LOCAL_MAX_SPEED *
      modifiers.maxSpeedMultiplier *
      (keys.shift ? LOCAL_BOOST_MAX_SPEED_MULTIPLIER : 1)
  );
  state.pos.addScaledVector(state.vel, dt);
}

function simulateMovementState(state, keys, dt) {
  let remaining = Math.max(0, dt);
  while (remaining > 0) {
    const step = Math.min(LOCAL_PREDICTION_STEP_MAX, remaining);
    simulateMovementStateStep(state, keys, step);
    remaining -= step;
  }
}

function getQuaternionAngleDelta(left, right) {
  const dot = Math.min(1, Math.abs(left.dot(right)));
  return 2 * Math.acos(dot);
}

function clearMovementInputs() {
  for (let i = 0; i < controlKeyActions.length; i += 1) {
    physicalPressed[controlKeyActions[i]] = false;
  }
  mouseLookState.normalizedX = 0;
  mouseLookState.normalizedY = 0;
  if (recomputeInputState()) {
    sendInputState();
  }
}

function isInteractiveUiTarget(target) {
  if (!(target instanceof Element)) {
    return false;
  }
  if (target === renderer.domElement || renderer.domElement.contains(target)) {
    return false;
  }
  if (target.closest("button, input, select, textarea, label")) {
    return true;
  }
  return Boolean(
    target.closest(
      "#preflight-overlay, #party-panel, #career-panel, #settings-panel, #language-panel"
    )
  );
}

function setInGameUiVisible(visible) {
  hudPanel.style.display = visible ? "block" : "none";
  partyToggleButton.style.display =
    visible && flightState.serverConnected ? "block" : "none";
  careerToggleButton.style.display =
    visible && flightState.serverConnected ? "block" : "none";
  controlModeButton.style.display =
    visible && flightState.serverConnected ? "inline-flex" : "none";
  settingsToggleButton.style.display = "inline-flex";
  partyPanel.style.display =
    visible && flightState.serverConnected && flightState.partyPanelExpanded
      ? "block"
      : "none";
  careerPanel.style.display =
    visible && flightState.serverConnected && careerState.panelExpanded
      ? "block"
      : "none";
  settingsPanel.style.display = settingsState.panelExpanded ? "block" : "none";
  controlsHint.style.display = visible ? "block" : "none";
  statusPanel.style.display = visible ? statusPanel.style.display : "none";
  scannerPanel.style.display = visible ? scannerPanel.style.display : "none";
  if (!visible) {
    playersPanel.style.display = "none";
  }
  updateControlModeUi();
  updateSettingsPanel();
}

function showPreflight(message = "Ready to enter the sector.") {
  flightState.preflightVisible = true;
  flightState.partyPanelExpanded = false;
  preflightOverlay.style.display = "flex";
  setLaunchStatus(message, "neutral");
  setLaunchBusy(false);
  updateAuthPanel();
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

function syncRoomContext(room) {
  if (!room || typeof room !== "object") {
    return;
  }

  if (typeof room.id === "string" && room.id.length > 0) {
    flightState.roomId = room.id;
  }
  flightState.roomKind = room.kind === "private" ? "private" : "public";
  flightState.roomCode =
    typeof room.code === "string" && room.code.length > 0 ? room.code : null;
  flightState.roomOwnerId =
    typeof room.ownerId === "string" && room.ownerId.length > 0
      ? room.ownerId
      : null;
}

function persistCareerUi() {
  persistUiState({
    careerPanelExpanded: careerState.panelExpanded,
    sections: careerState.sections
  });
}

function setCareerStatus(text, tone = "neutral") {
  careerState.statusText = String(text || "Profile ready.");
  careerState.statusTone = tone;
}

function getCareerStatusColor() {
  if (careerState.statusTone === "error") {
    return "#ffb6b6";
  }
  if (careerState.statusTone === "success") {
    return "#bff7c1";
  }
  return "#9bc3e2";
}

function formatBaseName(baseState, fallback = t("ui.unknownRelay")) {
  if (baseState && typeof baseState.name === "string" && baseState.name.length > 0) {
    return baseState.name;
  }
  return fallback;
}

function createCareerSectionHeader(label, expanded, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = `${expanded ? t("ui.hide") : t("ui.show")} ${label}`;
  stylePartyButton(button);
  button.style.width = "100%";
  button.style.display = "flex";
  button.style.alignItems = "center";
  button.style.justifyContent = "space-between";
  button.style.padding = "5px 8px";
  button.style.fontSize = "10px";
  button.style.background = "rgba(13, 26, 38, 0.82)";
  button.addEventListener("click", onClick);
  return button;
}

function createMiniProgressBar(progress, color) {
  const track = document.createElement("div");
  track.style.marginTop = "4px";
  track.style.height = "4px";
  track.style.borderRadius = "999px";
  track.style.background = "rgba(255,255,255,0.08)";
  track.style.overflow = "hidden";

  const fill = document.createElement("div");
  fill.style.width = `${THREE.MathUtils.clamp(progress, 0, 1) * 100}%`;
  fill.style.height = "100%";
  fill.style.borderRadius = "999px";
  fill.style.background = color;
  fill.style.opacity = "0.92";
  track.appendChild(fill);
  return track;
}

function sendSetHomeBase(baseId) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    setCareerStatus("Server is disconnected.", "error");
    updateCareerPanel();
    return;
  }
  socket.send(JSON.stringify({ type: "set_home_base", baseId }));
  setCareerStatus("Updating home base...", "neutral");
  updateCareerPanel();
}

function sendTeleportBase(baseId) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    setCareerStatus("Server is disconnected.", "error");
    updateCareerPanel();
    return;
  }
  socket.send(JSON.stringify({ type: "teleport_base", baseId }));
  setCareerStatus("Charging long-range transfer...", "neutral");
  updateCareerPanel();
}

function sendAcceptBaseMission() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    setCareerStatus("Server is disconnected.", "error");
    updateCareerPanel();
    return;
  }
  socket.send(JSON.stringify({ type: "accept_base_mission" }));
  setCareerStatus("Accepting expedition lead...", "neutral");
  updateCareerPanel();
}

function renderCareerPanel() {
  const visible = !flightState.preflightVisible && flightState.serverConnected;
  careerToggleButton.style.display = visible ? "block" : "none";
  careerToggleButton.textContent = careerState.panelExpanded
    ? `${t("ui.hide")} ${t("ui.career")}`
    : `${t("ui.career")} · L${careerState.profile.level}`;
  careerPanel.style.display = visible && careerState.panelExpanded ? "block" : "none";
  if (!visible || !careerState.panelExpanded) {
    return;
  }

  const profile = careerState.profile;
  const basesState = careerState.bases;
  const discoveredBases = Object.values(basesState.items || {}).filter(
    (base) => base.discovered
  );
  const undiscoveredCount = Math.max(
    0,
    Object.keys(basesState.items || {}).length - discoveredBases.length
  );
  const currentBase = basesState.currentBaseId
    ? basesState.items?.[basesState.currentBaseId] || null
    : null;
  const homeBase = profile.homeBaseId
    ? basesState.items?.[profile.homeBaseId] || null
    : null;
  const xpProgress =
    profile.xpForNextLevel > 0
      ? profile.xpIntoLevel / profile.xpForNextLevel
      : 1;

  careerPanel.replaceChildren();

  const headerRow = document.createElement("div");
  headerRow.style.display = "flex";
  headerRow.style.alignItems = "center";
  headerRow.style.justifyContent = "space-between";
  headerRow.style.gap = "8px";

  const header = document.createElement("div");
  header.textContent = t("ui.career");
  header.style.fontSize = "11px";
  header.style.letterSpacing = "0.08em";
  header.style.textTransform = "uppercase";
  header.style.color = "#9bc3e2";

  const collapseButton = document.createElement("button");
  collapseButton.type = "button";
  collapseButton.textContent = t("ui.hide");
  stylePartyButton(collapseButton);
  collapseButton.style.padding = "4px 8px";
  collapseButton.style.fontSize = "10px";
  collapseButton.addEventListener("click", () => {
    careerState.panelExpanded = false;
    persistCareerUi();
    updateCareerPanel();
    updatePlayersPanel();
  });
  headerRow.append(header, collapseButton);
  careerPanel.appendChild(headerRow);

  const status = document.createElement("div");
  status.textContent = localizeRuntimeText(careerState.statusText);
  status.style.marginTop = "5px";
  status.style.minHeight = "15px";
  status.style.color = getCareerStatusColor();
  careerPanel.appendChild(status);

  const profileHeader = createCareerSectionHeader(
    t("ui.profile"),
    careerState.sections.profile,
    () => {
      careerState.sections.profile = !careerState.sections.profile;
      persistCareerUi();
      updateCareerPanel();
    }
  );
  profileHeader.style.marginTop = "8px";
  careerPanel.appendChild(profileHeader);

  if (careerState.sections.profile) {
    const profileBody = document.createElement("div");
    profileBody.style.marginTop = "6px";
    profileBody.style.padding = "0 2px";
    profileBody.style.color = "#d9f7ff";
    profileBody.style.display = "grid";
    profileBody.style.gap = "4px";

    const pilotLine = document.createElement("div");
    pilotLine.textContent = `${profile.name} · ${getShipLabel(profile.shipId)}`;
    profileBody.appendChild(pilotLine);

    const titleLine = document.createElement("div");
    titleLine.textContent = `${t("ui.level", { level: profile.level })} · ${profile.title}`;
    titleLine.style.color = "#eef7ff";
    profileBody.appendChild(titleLine);

    const xpLine = document.createElement("div");
    xpLine.textContent =
      profile.level >= MAX_LEVEL
        ? t("ui.rankCapped")
        : `XP ${profile.xpIntoLevel}/${profile.xpForNextLevel}`;
    profileBody.appendChild(xpLine);
    profileBody.appendChild(createMiniProgressBar(xpProgress, "#8fdcff"));

    const homeLine = document.createElement("div");
    homeLine.textContent = `${t("ui.home")} ${formatBaseName(homeBase, "Solara Station")}`;
    profileBody.appendChild(homeLine);

    const dockedLine = document.createElement("div");
    dockedLine.textContent = currentBase
      ? `${t("ui.docked")} ${formatBaseName(currentBase)}`
      : t("ui.dockedNone");
    dockedLine.style.color = "#9bc3e2";
    profileBody.appendChild(dockedLine);

    const statsLine = document.createElement("div");
    statsLine.textContent = t("ui.lootStats", {
      loot: profile.stats.lootCollected,
      rocks: profile.stats.asteroidsDestroyed,
      missions: profile.stats.missionsCompleted,
      bases: profile.stats.basesDiscovered
    });
    profileBody.appendChild(statsLine);
    careerPanel.appendChild(profileBody);
  }

  const missionsHeader = createCareerSectionHeader(
    t("ui.contracts"),
    careerState.sections.missions,
    () => {
      careerState.sections.missions = !careerState.sections.missions;
      persistCareerUi();
      updateCareerPanel();
    }
  );
  missionsHeader.style.marginTop = "8px";
  careerPanel.appendChild(missionsHeader);

  if (careerState.sections.missions) {
    const missionsBody = document.createElement("div");
    missionsBody.style.marginTop = "6px";
    missionsBody.style.display = "grid";
    missionsBody.style.gap = "6px";

    const missions = Array.isArray(profile.activeMissions) ? profile.activeMissions : [];
    const availableBaseMission =
      profile.availableBaseMission && typeof profile.availableBaseMission === "object"
        ? profile.availableBaseMission
        : null;

    if (availableBaseMission) {
      const offerRow = document.createElement("div");
      offerRow.style.padding = "6px 7px";
      offerRow.style.borderRadius = "8px";
      offerRow.style.background = "rgba(16, 26, 39, 0.72)";
      offerRow.style.border = "1px solid rgba(160, 206, 255, 0.26)";

      const label = document.createElement("div");
      label.textContent = translateMissionLabel(availableBaseMission.label);
      label.style.color = "#eef7ff";
      offerRow.appendChild(label);

      const meta = document.createElement("div");
      meta.textContent = `${translateMissionChainLabel(availableBaseMission.chainLabel)} · +${availableBaseMission.xpReward} XP`;
      meta.style.marginTop = "2px";
      meta.style.color = "#9bc3e2";
      offerRow.appendChild(meta);

      const acceptButton = document.createElement("button");
      acceptButton.type = "button";
      acceptButton.textContent = t("ui.accept");
      stylePartyButton(acceptButton);
      acceptButton.style.marginTop = "6px";
      acceptButton.style.padding = "4px 8px";
      acceptButton.style.fontSize = "10px";
      acceptButton.addEventListener("click", () => {
        sendAcceptBaseMission();
      });
      offerRow.appendChild(acceptButton);

      missionsBody.appendChild(offerRow);
    }

    if (missions.length === 0) {
      const empty = document.createElement("div");
      empty.textContent = t("ui.allChainsCompleted");
      empty.style.color = "#9bc3e2";
      if (!availableBaseMission) {
        missionsBody.appendChild(empty);
      }
    }

    for (let i = 0; i < missions.length; i += 1) {
      const mission = missions[i];
      const row = document.createElement("div");
      row.style.padding = "6px 7px";
      row.style.borderRadius = "8px";
      row.style.background = "rgba(12, 22, 33, 0.56)";
      row.style.border = "1px solid rgba(130, 182, 225, 0.16)";

      const label = document.createElement("div");
      label.textContent = translateMissionLabel(mission.label);
      label.style.color = "#eef7ff";
      row.appendChild(label);

      const meta = document.createElement("div");
      meta.textContent = `${translateMissionChainLabel(mission.chainLabel)} · ${mission.progress}/${mission.target} · +${mission.xpReward} XP`;
      meta.style.marginTop = "2px";
      meta.style.color = "#9bc3e2";
      row.appendChild(meta);

      row.appendChild(
        createMiniProgressBar(
          mission.target > 0 ? mission.progress / mission.target : 1,
          "#8fcfff"
        )
      );
      missionsBody.appendChild(row);
    }

    careerPanel.appendChild(missionsBody);
  }

  const basesHeader = createCareerSectionHeader(
    t("ui.bases"),
    careerState.sections.bases,
    () => {
      careerState.sections.bases = !careerState.sections.bases;
      persistCareerUi();
      updateCareerPanel();
    }
  );
  basesHeader.style.marginTop = "8px";
  careerPanel.appendChild(basesHeader);

  if (careerState.sections.bases) {
    const basesBody = document.createElement("div");
    basesBody.style.marginTop = "6px";
    basesBody.style.display = "grid";
    basesBody.style.gap = "6px";

    const summary = document.createElement("div");
    summary.textContent =
      undiscoveredCount > 0
        ? t("ui.discoveredSummaryDark", {
            found: discoveredBases.length,
            total: Object.keys(basesState.items || {}).length,
            dark: undiscoveredCount
          })
        : t("ui.discoveredSummary", {
            found: discoveredBases.length,
            total: Object.keys(basesState.items || {}).length
          });
    summary.style.color = "#9bc3e2";
    basesBody.appendChild(summary);

    const sortedBases = Object.values(basesState.items || {}).sort((left, right) => {
      if (left.missionTarget && !right.missionTarget) {
        return -1;
      }
      if (right.missionTarget && !left.missionTarget) {
        return 1;
      }
      if (left.id === profile.homeBaseId) {
        return -1;
      }
      if (right.id === profile.homeBaseId) {
        return 1;
      }
      return formatBaseName(left).localeCompare(formatBaseName(right));
    });

    for (let i = 0; i < sortedBases.length; i += 1) {
      const base = sortedBases[i];
      const row = document.createElement("div");
      row.style.padding = "6px 7px";
      row.style.borderRadius = "8px";
      row.style.background = "rgba(12, 22, 33, 0.56)";
      row.style.border = "1px solid rgba(130, 182, 225, 0.16)";

      const name = document.createElement("div");
      name.textContent = formatBaseName(base, t("ui.unknownRelay"));
      name.style.color = base.discovered ? "#eef7ff" : "#90a3b6";
      row.appendChild(name);

      const meta = document.createElement("div");
      const flags = [];
      if (base.isHome) {
        flags.push("home");
      }
      if (base.missionTarget) {
        flags.push("target");
      }
      if (base.docked) {
        flags.push("docked");
      }
      if (!base.discovered) {
        flags.push("undiscovered");
      }
      meta.textContent = flags.length > 0
        ? flags
            .map((flag) => {
              if (flag === "home") return t("ui.home").toLowerCase();
              if (flag === "target") return t("ui.objective").toLowerCase();
              if (flag === "docked") return t("ui.docked").toLowerCase();
              if (flag === "undiscovered") return t("ui.undiscovered");
              return flag;
            })
            .join(" · ")
        : t("ui.discovered");
      meta.style.marginTop = "2px";
      meta.style.color = "#9bc3e2";
      row.appendChild(meta);

      if (base.discovered) {
        const actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.gap = "6px";
        actions.style.marginTop = "6px";
        actions.style.flexWrap = "wrap";

        if (base.canSetHome) {
          const homeButton = document.createElement("button");
          homeButton.type = "button";
          homeButton.textContent = t("ui.setHome");
          stylePartyButton(homeButton);
          homeButton.style.padding = "4px 7px";
          homeButton.style.fontSize = "10px";
          homeButton.addEventListener("click", () => {
            sendSetHomeBase(base.id);
          });
          actions.appendChild(homeButton);
        }

        if (base.canTeleport) {
          const teleportButton = document.createElement("button");
          teleportButton.type = "button";
          teleportButton.textContent = t("ui.teleport");
          stylePartyButton(teleportButton);
          teleportButton.style.padding = "4px 7px";
          teleportButton.style.fontSize = "10px";
          teleportButton.addEventListener("click", () => {
            sendTeleportBase(base.id);
          });
          actions.appendChild(teleportButton);
        }

        if (actions.children.length > 0) {
          row.appendChild(actions);
        }
      }

      basesBody.appendChild(row);
    }

    careerPanel.appendChild(basesBody);
  }
}

function flushCareerPanelIfNeeded(force = false) {
  if (!careerState.dirty) {
    return;
  }
  if (!force && careerState.isInteracting) {
    return;
  }
  renderCareerPanel();
  careerState.dirty = false;
}

function updateCareerPanel(force = false) {
  careerState.dirty = true;
  flushCareerPanelIfNeeded(force);
}

function createSettingsSectionHeader(label, expanded, onClick) {
  return createCareerSectionHeader(label, expanded, onClick);
}

function getSettingsSectionToggleLabel(sectionId) {
  if (sectionId === "controls") {
    return t("ui.controlsSettings");
  }
  if (sectionId === "audio") {
    return t("ui.audioSettings");
  }
  if (sectionId === "bindings") {
    return t("ui.bindingSettings");
  }
  return "";
}

function createSettingsSliderRow(label, valueText, options) {
  const row = document.createElement("div");
  row.style.display = "grid";
  row.style.gap = "4px";

  const header = document.createElement("div");
  header.style.display = "flex";
  header.style.alignItems = "center";
  header.style.justifyContent = "space-between";
  header.style.gap = "8px";

  const labelNode = document.createElement("div");
  labelNode.textContent = label;
  labelNode.style.color = "#eef7ff";
  header.appendChild(labelNode);

  const valueNode = document.createElement("div");
  valueNode.textContent = valueText;
  valueNode.style.color = "#9bc3e2";
  header.appendChild(valueNode);

  row.appendChild(header);

  const input = document.createElement("input");
  input.type = "range";
  input.min = String(options.min);
  input.max = String(options.max);
  input.step = String(options.step);
  input.value = String(options.value);
  input.style.width = "100%";
  input.addEventListener("input", (event) => {
    if (typeof options.onInput === "function") {
      options.onInput(event, valueNode);
    }
  });
  if (typeof options.onChange === "function") {
    input.addEventListener("change", (event) => {
      options.onChange(event, valueNode);
    });
  }
  row.appendChild(input);

  return row;
}

function renderSettingsPanel() {
  settingsToggleButton.textContent = settingsState.panelExpanded
    ? `${t("ui.hide")} ${t("ui.settings")}`
    : t("ui.settings");
  settingsPanel.style.display = settingsState.panelExpanded ? "block" : "none";
  if (!settingsState.panelExpanded) {
    return;
  }

  settingsPanel.replaceChildren();

  const headerRow = document.createElement("div");
  headerRow.style.display = "flex";
  headerRow.style.alignItems = "center";
  headerRow.style.justifyContent = "space-between";
  headerRow.style.gap = "8px";

  const header = document.createElement("div");
  header.textContent = t("ui.settings");
  header.style.fontSize = "11px";
  header.style.letterSpacing = "0.08em";
  header.style.textTransform = "uppercase";
  header.style.color = "#9bc3e2";

  const collapseButton = document.createElement("button");
  collapseButton.type = "button";
  collapseButton.textContent = t("ui.hide");
  stylePartyButton(collapseButton);
  collapseButton.style.padding = "4px 8px";
  collapseButton.style.fontSize = "10px";
  collapseButton.addEventListener("click", () => {
    settingsState.panelExpanded = false;
    persistSettingsState();
    updateSettingsPanel();
  });
  headerRow.append(header, collapseButton);
  settingsPanel.appendChild(headerRow);

  const status = document.createElement("div");
  status.textContent = localizeRuntimeText(settingsState.statusText);
  status.style.marginTop = "5px";
  status.style.minHeight = "15px";
  status.style.color = getSettingsStatusColor();
  settingsPanel.appendChild(status);

  const controlsHeader = createSettingsSectionHeader(
    getSettingsSectionToggleLabel("controls"),
    settingsState.sections.controls,
    () => {
      settingsState.sections.controls = !settingsState.sections.controls;
      persistSettingsState();
      updateSettingsPanel();
    }
  );
  controlsHeader.style.marginTop = "8px";
  settingsPanel.appendChild(controlsHeader);

  if (settingsState.sections.controls) {
    const controlsBody = document.createElement("div");
    controlsBody.style.marginTop = "6px";
    controlsBody.style.display = "grid";
    controlsBody.style.gap = "8px";
    controlsBody.appendChild(
      createSettingsSliderRow(
        t("ui.mouseSensitivity"),
        `${settingsState.mouseSensitivity.toFixed(2)}x`,
        {
          min: MOUSE_SENSITIVITY_MIN,
          max: MOUSE_SENSITIVITY_MAX,
          step: 0.01,
          value: settingsState.mouseSensitivity,
          onInput: (event, valueNode) => {
            settingsState.mouseSensitivity = clampMouseSensitivity(
              event.currentTarget?.value
            );
            valueNode.textContent = `${settingsState.mouseSensitivity.toFixed(2)}x`;
            persistSettingsState();
          },
          onChange: () => {
            setSettingsStatus(
              `Mouse sensitivity ${settingsState.mouseSensitivity.toFixed(2)}x.`,
              "success"
            );
            updateSettingsPanel();
          }
        }
      )
    );
    settingsPanel.appendChild(controlsBody);
  }

  const audioHeader = createSettingsSectionHeader(
    getSettingsSectionToggleLabel("audio"),
    settingsState.sections.audio,
    () => {
      settingsState.sections.audio = !settingsState.sections.audio;
      persistSettingsState();
      updateSettingsPanel();
    }
  );
  audioHeader.style.marginTop = "8px";
  settingsPanel.appendChild(audioHeader);

  if (settingsState.sections.audio) {
    const audioBody = document.createElement("div");
    audioBody.style.marginTop = "6px";
    audioBody.style.display = "grid";
    audioBody.style.gap = "8px";
    const sliderConfigs = [
      { id: "music", label: t("ui.music") },
      { id: "ui", label: t("ui.interface") },
      { id: "events", label: t("ui.events") }
    ];
    for (let i = 0; i < sliderConfigs.length; i += 1) {
      const config = sliderConfigs[i];
      audioBody.appendChild(
        createSettingsSliderRow(
          config.label,
          `${Math.round(settingsState.audio[config.id] * 100)}%`,
          {
            min: 0,
            max: 1,
            step: 0.01,
            value: settingsState.audio[config.id],
            onInput: (event, valueNode) => {
              settingsState.audio[config.id] = clampUnitValue(event.currentTarget?.value, 1);
              valueNode.textContent = `${Math.round(settingsState.audio[config.id] * 100)}%`;
              persistSettingsState();
              applyAudioSettings();
            },
            onChange: () => {
              setSettingsStatus(
                `${config.id === "music" ? "Music" : config.id === "ui" ? "Interface" : "Events"} ${Math.round(
                  settingsState.audio[config.id] * 100
                )}%.`,
                "success"
              );
              updateSettingsPanel();
            }
          }
        )
      );
    }

    const resetAudioButton = document.createElement("button");
    resetAudioButton.type = "button";
    resetAudioButton.textContent = t("ui.resetDefaultAudio");
    stylePartyButton(resetAudioButton);
    resetAudioButton.style.padding = "5px 8px";
    resetAudioButton.style.fontSize = "10px";
    resetAudioButton.addEventListener("click", () => {
      settingsState.audio = { ...DEFAULT_AUDIO_LEVELS };
      persistSettingsState();
      applyAudioSettings();
      setSettingsStatus("Default audio levels restored.", "success");
      updateSettingsPanel();
    });
    audioBody.appendChild(resetAudioButton);

    settingsPanel.appendChild(audioBody);
  }

  const bindingsHeader = createSettingsSectionHeader(
    getSettingsSectionToggleLabel("bindings"),
    settingsState.sections.bindings,
    () => {
      settingsState.sections.bindings = !settingsState.sections.bindings;
      persistSettingsState();
      updateSettingsPanel();
    }
  );
  bindingsHeader.style.marginTop = "8px";
  settingsPanel.appendChild(bindingsHeader);

  if (settingsState.sections.bindings) {
    const bindingsBody = document.createElement("div");
    bindingsBody.style.marginTop = "6px";
    bindingsBody.style.display = "grid";
    bindingsBody.style.gap = "6px";

    for (let i = 0; i < REBINDABLE_ACTIONS.length; i += 1) {
      const action = REBINDABLE_ACTIONS[i];
      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.alignItems = "center";
      row.style.justifyContent = "space-between";
      row.style.gap = "8px";
      row.style.padding = "5px 6px";
      row.style.borderRadius = "8px";
      row.style.background = "rgba(12, 22, 33, 0.56)";
      row.style.border = "1px solid rgba(130, 182, 225, 0.16)";

      const label = document.createElement("div");
      label.textContent = getActionLabel(action.id);
      label.style.color = "#eef7ff";

      const bindButton = document.createElement("button");
      bindButton.type = "button";
      bindButton.textContent =
        settingsState.rebindingAction === action.id
          ? t("ui.pressKey")
          : getBindingLabel(action.id);
      stylePartyButton(bindButton);
      bindButton.style.padding = "4px 8px";
      bindButton.style.fontSize = "10px";
      bindButton.style.minWidth = "90px";
      if (settingsState.rebindingAction === action.id) {
        bindButton.style.borderColor = "rgba(158, 226, 255, 0.72)";
      }
      bindButton.addEventListener("click", () => {
        clearMovementInputs();
        settingsState.rebindingAction =
          settingsState.rebindingAction === action.id ? null : action.id;
        setSettingsStatus(
          settingsState.rebindingAction
            ? `Press key... ${getActionLabel(action.id, "en")} · Esc`
            : "Binding capture cancelled.",
          settingsState.rebindingAction ? "neutral" : "success"
        );
        updateSettingsPanel();
      });

      row.append(label, bindButton);
      bindingsBody.appendChild(row);
    }

    const resetButton = document.createElement("button");
    resetButton.type = "button";
    resetButton.textContent = t("ui.resetDefaultKeys");
    stylePartyButton(resetButton);
    resetButton.style.padding = "5px 8px";
    resetButton.style.fontSize = "10px";
    resetButton.addEventListener("click", () => {
      settingsState.bindings = { ...DEFAULT_KEY_BINDINGS };
      settingsState.rebindingAction = null;
      refreshBindingCodeMap();
      clearMovementInputs();
      persistSettingsState();
      setSettingsStatus("Default key layout restored.", "success");
      updateControlModeUi();
      updateSettingsPanel();
    });
    bindingsBody.appendChild(resetButton);

    settingsPanel.appendChild(bindingsBody);
  }
}

function updateSettingsPanel() {
  renderSettingsPanel();
}

function handleSettingsRebind(event) {
  if (!settingsState.rebindingAction) {
    return false;
  }
  event.preventDefault();
  if (event.code === "Escape") {
    settingsState.rebindingAction = null;
    setSettingsStatus("Binding capture cancelled.", "neutral");
    updateSettingsPanel();
    return true;
  }
  swapBindingAssignment(settingsState.rebindingAction, event.code);
  settingsState.rebindingAction = null;
  clearMovementInputs();
  persistSettingsState();
  updateControlModeUi();
  setSettingsStatus(`Bound ${formatBindingCode(event.code)}.`, "success");
  updateSettingsPanel();
  return true;
}

function updatePartyPanel() {
  const codeText = flightState.partyCode || t("ui.none");
  const roleText =
    flightState.partyRole === "leader"
      ? t("ui.leader")
      : flightState.partyRole === "member"
        ? t("ui.memberOf", { leader: flightState.partyLeaderId || t("ui.crew").toLowerCase() })
        : t("ui.solo");
  partyCodeLabel.textContent = `${t("ui.partyCode")}: ${codeText}  ${t("ui.role")}: ${roleText}`;

  const roomLabel =
    flightState.roomKind === "private"
      ? t("ui.privateRoom", {
          code: flightState.roomCode || flightState.roomId || t("ui.room").toLowerCase()
        })
      : t("ui.publicWorld");
  const roomExtra =
    flightState.roomKind === "private" && flightState.roomOwnerId
      ? ` ${t("ui.host", { owner: flightState.roomOwnerId })}`
      : "";
  roomSummaryLabel.textContent = `${roomLabel}${roomExtra}`;

  const inGameVisible = !flightState.preflightVisible && flightState.serverConnected;
  partyToggleButton.style.display = inGameVisible ? "block" : "none";
  partyToggleButton.textContent = flightState.partyPanelExpanded
    ? `${t("ui.hide")} ${t("ui.crew")}`
    : flightState.roomKind === "private"
      ? `${t("ui.crew")} · ${flightState.roomCode || t("ui.private").toLowerCase()}`
      : t("ui.crew");
  partyPanel.style.display =
    inGameVisible && flightState.partyPanelExpanded ? "block" : "none";

  if (flightState.partyStatusTone === "error") {
    partyStatus.style.color = "#ffb6b6";
  } else if (flightState.partyStatusTone === "success") {
    partyStatus.style.color = "#bff7c1";
  } else {
    partyStatus.style.color = "#9bc3e2";
  }
  partyStatus.textContent = localizeRuntimeText(flightState.partyStatusText);

  if (flightState.roomStatusTone === "error") {
    roomStatus.style.color = "#ffb6b6";
  } else if (flightState.roomStatusTone === "success") {
    roomStatus.style.color = "#bff7c1";
  } else {
    roomStatus.style.color = "#9bc3e2";
  }
  roomStatus.textContent = localizeRuntimeText(flightState.roomStatusText);

  const partyControlsEnabled = flightState.serverConnected;
  createPartyButton.disabled = !partyControlsEnabled;
  joinPartyButton.disabled = !partyControlsEnabled;
  joinPartyInput.disabled = !partyControlsEnabled;
  const canCopyPartyCode =
    typeof flightState.partyCode === "string" && flightState.partyCode.length > 0;
  copyPartyButton.disabled = !canCopyPartyCode;
  createRoomButton.disabled = !partyControlsEnabled;
  joinRoomButton.disabled = !partyControlsEnabled;
  joinRoomInput.disabled = !partyControlsEnabled;
  publicRoomButton.disabled = !partyControlsEnabled;
  const canCopyRoomCode =
    flightState.roomKind === "private" &&
    typeof flightState.roomCode === "string" &&
    flightState.roomCode.length > 0;
  copyRoomButton.disabled = !canCopyRoomCode;
  createPartyButton.style.opacity = partyControlsEnabled ? "1" : "0.55";
  joinPartyButton.style.opacity = partyControlsEnabled ? "1" : "0.55";
  joinPartyInput.style.opacity = partyControlsEnabled ? "1" : "0.65";
  copyPartyButton.style.opacity = canCopyPartyCode ? "1" : "0.55";
  createRoomButton.style.opacity = partyControlsEnabled ? "1" : "0.55";
  joinRoomButton.style.opacity = partyControlsEnabled ? "1" : "0.55";
  joinRoomInput.style.opacity = partyControlsEnabled ? "1" : "0.65";
  publicRoomButton.style.opacity = partyControlsEnabled ? "1" : "0.55";
  copyRoomButton.style.opacity = canCopyRoomCode ? "1" : "0.55";
  createPartyButton.style.cursor = partyControlsEnabled ? "pointer" : "not-allowed";
  joinPartyButton.style.cursor = partyControlsEnabled ? "pointer" : "not-allowed";
  copyPartyButton.style.cursor = canCopyPartyCode ? "pointer" : "not-allowed";
  createRoomButton.style.cursor = partyControlsEnabled ? "pointer" : "not-allowed";
  joinRoomButton.style.cursor = partyControlsEnabled ? "pointer" : "not-allowed";
  publicRoomButton.style.cursor = partyControlsEnabled ? "pointer" : "not-allowed";
  copyRoomButton.style.cursor = canCopyRoomCode ? "pointer" : "not-allowed";
  joinPartyInput.placeholder = partyControlsEnabled
    ? t("ui.partyCodePlaceholder")
    : t("ui.serverOffline");
  joinRoomInput.placeholder = partyControlsEnabled
    ? t("ui.roomCodePlaceholder")
    : t("ui.serverOffline");
  hangarButton.disabled = !flightState.serverConnected;
  hangarButton.style.opacity = flightState.serverConnected ? "1" : "0.55";
  hangarButton.style.cursor = flightState.serverConnected ? "pointer" : "not-allowed";
}

function clearBaseVisuals() {
  const baseIds = Array.from(baseVisuals.keys());
  for (let i = 0; i < baseIds.length; i += 1) {
    const baseVisual = baseVisuals.get(baseIds[i]);
    if (baseVisual?.root) {
      baseGroup.remove(baseVisual.root);
    }
    baseVisuals.delete(baseIds[i]);
  }
  HOME_POINT.copy(DEPOSIT_POINT);
  applyBaseVisualState(ensureBaseVisual({
    id: STARTER_BASE_ID,
    discovered: true,
    isHome: true,
    docked: false,
    pos: { x: DEPOSIT_POINT.x, y: DEPOSIT_POINT.y, z: DEPOSIT_POINT.z },
    variant: "starter",
    colors: { hull: 0x2f6fd2, trim: 0x8fdcff, glow: 0x67cfff }
  }), {
    id: STARTER_BASE_ID,
    discovered: true,
    isHome: true,
    docked: false,
    pos: { x: DEPOSIT_POINT.x, y: DEPOSIT_POINT.y, z: DEPOSIT_POINT.z },
    variant: "starter",
    colors: { hull: 0x2f6fd2, trim: 0x8fdcff, glow: 0x67cfff }
  });
}

function ensureBaseVisual(baseState) {
  let baseVisual = baseVisuals.get(baseState.id);
  if (baseVisual) {
    return baseVisual;
  }
  if (baseState.id === STARTER_BASE_ID) {
    baseVisual = {
      root: station,
      glow: stationGlow,
      depositRing: depositZone,
      pulseSeed: Math.random() * Math.PI * 2,
      state: null,
      materials: collectMeshMaterials(station)
    };
    baseVisuals.set(baseState.id, baseVisual);
    return baseVisual;
  }
  baseVisual = createBaseVisual(baseState);
  baseGroup.add(baseVisual.root);
  baseVisuals.set(baseState.id, baseVisual);
  return baseVisual;
}

function syncBasesFromSnapshot(baseSnapshot, message = null, tone = "neutral") {
  if (!baseSnapshot || typeof baseSnapshot !== "object") {
    return;
  }
  const previousDiscoveredCount = careerState.profile.discoveredBases.length;

  const items = baseSnapshot.items && typeof baseSnapshot.items === "object"
    ? baseSnapshot.items
    : {};
  const seenBaseIds = new Set();
  const baseIds = Object.keys(items);

  for (let i = 0; i < baseIds.length; i += 1) {
    const baseId = baseIds[i];
    const baseState = items[baseId];
    if (!baseState || typeof baseState !== "object") {
      continue;
    }
    seenBaseIds.add(baseId);
    const baseVisual = ensureBaseVisual(baseState);
    applyBaseVisualState(baseVisual, baseState);
  }

  const existingBaseIds = Array.from(baseVisuals.keys());
  for (let i = 0; i < existingBaseIds.length; i += 1) {
    const baseId = existingBaseIds[i];
    if (seenBaseIds.has(baseId)) {
      continue;
    }
    if (baseId === STARTER_BASE_ID) {
      continue;
    }
    const baseVisual = baseVisuals.get(baseId);
    if (baseVisual?.root) {
      baseGroup.remove(baseVisual.root);
    }
    baseVisuals.delete(baseId);
  }

  careerState.bases = {
    currentBaseId:
      typeof baseSnapshot.currentBaseId === "string" ? baseSnapshot.currentBaseId : null,
    items
  };

  const homeBase = items[careerState.profile.homeBaseId] || items[STARTER_BASE_ID];
  if (homeBase?.pos) {
    HOME_POINT.set(
      Number(homeBase.pos.x) || 0,
      Number(homeBase.pos.y) || 1.2,
      Number(homeBase.pos.z) || 0
    );
  } else {
    HOME_POINT.copy(DEPOSIT_POINT);
  }

  if (message) {
    setCareerStatus(message, tone);
  }
  if (audioState.baseSfxReady && careerState.profile.discoveredBases.length > previousDiscoveredCount) {
    playMilestoneSound("discovery");
  }
  audioState.baseSfxReady = true;
  updateCareerPanel();
}

function syncProfileSnapshot(profileSnapshot, message = null, tone = "neutral") {
  if (!profileSnapshot || typeof profileSnapshot !== "object") {
    return;
  }

  const previousLevel = careerState.profile.level;
  const previousCompletedMissions = careerState.profile.stats?.missionsCompleted || 0;
  const previousAsteroidsDestroyed = careerState.profile.stats?.asteroidsDestroyed || 0;
  const nextProfile = {
    ...createEmptyProfileSnapshot(),
    ...profileSnapshot,
    id: normalizeProfileId(profileSnapshot.id),
    name: sanitizeProfileName(profileSnapshot.name, localProfile.name),
    shipId: normalizeShipId(profileSnapshot.shipId),
    level: THREE.MathUtils.clamp(Math.floor(Number(profileSnapshot.level) || 1), 1, MAX_LEVEL),
    badgeTier: Math.max(1, Math.floor(Number(profileSnapshot.badgeTier) || 1)),
    xp: Math.max(0, Math.floor(Number(profileSnapshot.xp) || 0)),
    xpIntoLevel: Math.max(0, Math.floor(Number(profileSnapshot.xpIntoLevel) || 0)),
    xpForNextLevel: Math.max(0, Math.floor(Number(profileSnapshot.xpForNextLevel) || 0)),
    discoveredBases: Array.isArray(profileSnapshot.discoveredBases)
      ? profileSnapshot.discoveredBases.filter((value) => typeof value === "string")
      : [STARTER_BASE_ID],
    stats: {
      asteroidsDestroyed: Math.max(0, Number(profileSnapshot.stats?.asteroidsDestroyed) || 0),
      lootCollected: Math.max(0, Number(profileSnapshot.stats?.lootCollected) || 0),
      missionsCompleted: Math.max(0, Number(profileSnapshot.stats?.missionsCompleted) || 0),
      basesDiscovered: Math.max(0, Number(profileSnapshot.stats?.basesDiscovered) || 0)
    },
    activeMissions: Array.isArray(profileSnapshot.activeMissions)
      ? profileSnapshot.activeMissions.map((mission) => ({
          id: String(mission?.id || ""),
          chainId: String(mission?.chainId || ""),
          chainLabel: String(mission?.chainLabel || "Contracts"),
          label: String(mission?.label || "Unknown contract"),
          progress: Math.max(0, Number(mission?.progress) || 0),
          target: Math.max(1, Number(mission?.target) || 1),
          xpReward: Math.max(0, Number(mission?.xpReward) || 0),
          baseId: typeof mission?.baseId === "string" ? mission.baseId : null,
          baseName: typeof mission?.baseName === "string" ? mission.baseName : null
        }))
      : [],
    availableBaseMission:
      profileSnapshot.availableBaseMission && typeof profileSnapshot.availableBaseMission === "object"
        ? {
            id: String(profileSnapshot.availableBaseMission.id || ""),
            chainId: String(profileSnapshot.availableBaseMission.chainId || ""),
            chainLabel: String(profileSnapshot.availableBaseMission.chainLabel || "Contracts"),
            label: String(profileSnapshot.availableBaseMission.label || "Unknown contract"),
            xpReward: Math.max(0, Number(profileSnapshot.availableBaseMission.xpReward) || 0),
            baseId:
              typeof profileSnapshot.availableBaseMission.baseId === "string"
                ? profileSnapshot.availableBaseMission.baseId
                : null,
            baseName:
              typeof profileSnapshot.availableBaseMission.baseName === "string"
                ? profileSnapshot.availableBaseMission.baseName
                : null
          }
        : null
  };
  if (!nextProfile.discoveredBases.includes(STARTER_BASE_ID)) {
    nextProfile.discoveredBases.unshift(STARTER_BASE_ID);
  }

  careerState.profile = nextProfile;
  localProfile.profileId = nextProfile.id;
  persistProfile(localProfile);

  if (message) {
    setCareerStatus(message, tone);
  } else if (nextProfile.level > previousLevel) {
    setCareerStatus(`Promoted to ${nextProfile.title}.`, "success");
  } else if (nextProfile.stats.missionsCompleted > previousCompletedMissions) {
    setCareerStatus("Contract completed. New assignment unlocked.", "success");
  }
  if (audioState.profileSfxReady) {
    if (nextProfile.level > previousLevel) {
      playMilestoneSound("promotion");
    } else if (nextProfile.stats.missionsCompleted > previousCompletedMissions) {
      playMilestoneSound("mission");
    }

    const asteroidDelta = Math.max(
      0,
      nextProfile.stats.asteroidsDestroyed - previousAsteroidsDestroyed
    );
    const asteroidBurstCount = Math.min(asteroidDelta, 3);
    for (let i = 0; i < asteroidBurstCount; i += 1) {
      window.setTimeout(() => {
        playAsteroidBreakSound();
      }, i * 55);
    }
  }
  audioState.profileSfxReady = true;

  updateCareerPanel();
}

function updateBaseVisuals(nowMs) {
  const states = Array.from(baseVisuals.values());
  for (let i = 0; i < states.length; i += 1) {
    const state = states[i];
    const baseState = state.state;
    if (!baseState) {
      continue;
    }
    const pulse = 0.5 + 0.5 * Math.sin(nowMs * 0.0025 + state.pulseSeed);
    if (state.glow?.material) {
      const baseGlowOpacity = baseState.discovered
        ? 0.04
        : baseState.missionTarget
          ? 0.05
          : 0.02;
      const pulseGlowOpacity = baseState.discovered
        ? 0.04
        : baseState.missionTarget
          ? 0.05
          : 0.02;
      state.glow.material.opacity = baseGlowOpacity + pulse * pulseGlowOpacity;
    }
    if (state.depositRing?.material) {
      const baseOpacity = baseState.docked
        ? 0.28
        : baseState.isHome
          ? 0.18
          : baseState.discovered
            ? 0.12
            : baseState.missionTarget
              ? 0.09
              : 0.05;
      state.depositRing.material.opacity = baseOpacity + pulse * 0.06;
    }
  }
}

async function copyTextToClipboard(text) {
  const safeText = String(text || "");
  if (!safeText) {
    return false;
  }

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(safeText);
      return true;
    } catch (_error) {
      // Fall back to selection-based copy below.
    }
  }

  const fallbackInput = document.createElement("textarea");
  fallbackInput.value = safeText;
  fallbackInput.setAttribute("readonly", "true");
  fallbackInput.style.position = "fixed";
  fallbackInput.style.opacity = "0";
  fallbackInput.style.pointerEvents = "none";
  fallbackInput.style.left = "-9999px";
  document.body.appendChild(fallbackInput);
  fallbackInput.focus();
  fallbackInput.select();
  fallbackInput.setSelectionRange(0, safeText.length);
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (_error) {
    copied = false;
  }
  document.body.removeChild(fallbackInput);
  return copied;
}

function formatStatusSeconds(ms) {
  return `${Math.max(0, Math.ceil(ms / 1000))}s`;
}

function renderStatusRows(rows) {
  statusPanel.replaceChildren();
  statusPanel.style.display =
    rows.length > 0 && !flightState.preflightVisible && flightState.serverConnected
      ? "block"
      : "none";
  if (rows.length === 0) {
    return;
  }

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    const progress = THREE.MathUtils.clamp(
      row.totalMs > 0 ? row.remainingMs / row.totalMs : 0,
      0,
      1
    );

    const rowElement = document.createElement("div");
    if (i > 0) {
      rowElement.style.marginTop = "6px";
    }

    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.alignItems = "center";
    header.style.justifyContent = "space-between";
    header.style.gap = "8px";

    const label = document.createElement("span");
    label.textContent = row.label;
    label.style.color = "#e7f6ff";

    const time = document.createElement("span");
    time.textContent = formatStatusSeconds(row.remainingMs);
    time.style.color = row.color;

    header.append(label, time);

    const track = document.createElement("div");
    track.style.marginTop = "3px";
    track.style.height = "4px";
    track.style.borderRadius = "999px";
    track.style.background = "rgba(255, 255, 255, 0.08)";
    track.style.overflow = "hidden";

    const fill = document.createElement("div");
    fill.style.width = `${Math.max(4, progress * 100)}%`;
    fill.style.height = "100%";
    fill.style.borderRadius = "999px";
    fill.style.background = row.color;
    fill.style.opacity = "0.9";

    track.appendChild(fill);
    rowElement.append(header, track);
    statusPanel.appendChild(rowElement);
  }
}

function updateHud() {
  hudPanel.style.display =
    !flightState.preflightVisible && flightState.serverConnected ? "block" : "none";
  const serverStatus = flightState.serverConnected
    ? t("ui.connected")
    : t("ui.disconnected");
  const magnetEffect = getEffect(flightState.activeEffects, "magnet");
  const pickupRadius =
    Number(magnetEffect?.data?.pickupRadius) ||
    (magnetEffect ? MAGNET_PICKUP_RADIUS : BONUS_PICKUP_RADIUS);
  const hullText = `H ${Math.round(flightState.hull)}`;
  const shieldText =
    flightState.shieldCharges > 0 ? `SHD ${flightState.shieldCharges}` : "SHD 0";

  const lines = [
    `SPD ${serverVelocity.length().toFixed(1)} · ${hullText} · ${shieldText} · C ${flightState.cargo} · S ${flightState.score} · ${serverStatus}`
  ];
  if (magnetEffect || pickupRadius > BONUS_PICKUP_RADIUS) {
    lines.push(t("ui.pickup", { radius: pickupRadius.toFixed(1) }));
  }
  if (flightState.respawnMs > 0) {
    lines.push(
      t("ui.respawnSafe", { seconds: Math.ceil(flightState.respawnMs / 1000) })
    );
  }
  hudPanel.textContent = lines.join("\n");

  const statusRows = [];
  for (let i = 0; i < flightState.activeEffects.length; i += 1) {
    const effect = flightState.activeEffects[i];
    const effectLabel =
      effect.type === "shield" && flightState.shieldCharges > 0
        ? `${translateEffectLabel("shield")} x${flightState.shieldCharges}`
        : translateEffectLabel(effect.type);
    statusRows.push({
      label: effectLabel,
      remainingMs: effect.remainingMs,
      totalMs: effect.durationMs || EFFECT_DURATION_MS[effect.type] || 1,
      color: EVENT_BAR_COLORS[effect.type] || "#bce9ff"
    });
  }
  if (flightState.cometActive) {
    statusRows.push({
      label: currentLanguage === "ru" ? "Комета" : currentLanguage === "es" ? "Cometa" : "Comet",
      remainingMs: flightState.cometRemainingMs,
      totalMs: flightState.cometDurationMs || COMET_EVENT_ACTIVE_MS,
      color: EVENT_BAR_COLORS.comet
    });
  }
  if (flightState.anomalyActive) {
    statusRows.push({
      label: currentLanguage === "ru" ? "Аномалия" : currentLanguage === "es" ? "Anomalía" : "Anomaly",
      remainingMs: flightState.anomalyTtlMs,
      totalMs: flightState.anomalyDurationMs || ANOMALY_LIFETIME_MS,
      color: EVENT_BAR_COLORS.anomaly
    });
  }
  renderStatusRows(statusRows);
}

function updatePlayersPanel() {
  const sortedIds = Array.from(playerStatsById.keys()).sort();
  if (
    sortedIds.length <= 1 ||
    flightState.preflightVisible ||
    !flightState.serverConnected ||
    careerState.panelExpanded
  ) {
    playersPanel.style.display = "none";
    return;
  }

  const lines = [t("ui.pilotsCount", { count: sortedIds.length })];
  for (let i = 0; i < sortedIds.length; i += 1) {
    const id = sortedIds[i];
    const stats = playerStatsById.get(id);
    const youLabel = stats.isYou ? t("ui.you") : stats.isPartyMember ? t("ui.party") : "";
    const shipLabel = getShipLabel(stats.shipId);
    lines.push(
      `L${stats.level} ${stats.name} · ${shipLabel}${youLabel ? ` · ${youLabel}` : ""}`
    );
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
  const homeBase =
    careerState.bases.items?.[careerState.profile.homeBaseId] ||
    careerState.bases.items?.[STARTER_BASE_ID] ||
    null;
  homeLabel.textContent = `${formatBaseName(homeBase, t("ui.home").toUpperCase())} ${Math.round(distance)}u`;
  homeMarker.style.display = "block";
}

function getActiveBaseMissionTarget() {
  const bases = Object.values(careerState.bases.items || {});
  for (let i = 0; i < bases.length; i += 1) {
    const base = bases[i];
    if (base?.missionTarget && base.pos) {
      return base;
    }
  }
  return null;
}

function updateMissionMarker() {
  const targetBase = getActiveBaseMissionTarget();
  if (!targetBase?.pos) {
    missionMarker.style.display = "none";
    return;
  }

  const missionWorldPoint = projectedMission.set(
    Number(targetBase.pos.x) || 0,
    Number(targetBase.pos.y) || 0,
    Number(targetBase.pos.z) || 0
  );
  const distance = ship.position.distanceTo(missionWorldPoint);
  if (distance > HOME_MARKER_RADIUS) {
    missionMarker.style.display = "none";
    return;
  }

  projectedMission.copy(missionWorldPoint).project(camera);
  if (
    !Number.isFinite(projectedMission.x) ||
    !Number.isFinite(projectedMission.y) ||
    !Number.isFinite(projectedMission.z)
  ) {
    missionMarker.style.display = "none";
    return;
  }

  let markerX = projectedMission.x;
  let markerY = projectedMission.y;
  if (projectedMission.z < 0) {
    markerX = -markerX;
    markerY = -markerY;
  }

  const marginX = 0.88;
  const marginY = 0.8;
  const offscreen =
    projectedMission.z <= 0 ||
    projectedMission.z >= 1 ||
    Math.abs(markerX) > marginX ||
    Math.abs(markerY) > marginY;

  if (offscreen) {
    const absX = Math.abs(markerX) || 0.0001;
    const absY = Math.abs(markerY) || 0.0001;
    const edgeScale = Math.min(marginX / absX, marginY / absY);
    markerX *= edgeScale;
    markerY *= edgeScale;

    const angleRad = Math.atan2(markerY, markerX);
    missionArrow.textContent = "▲";
    missionArrow.style.transform = `rotate(${angleRad + Math.PI / 2}rad)`;
  } else {
    missionArrow.textContent = "◆";
    missionArrow.style.transform = "none";
  }

  const screenX = (markerX * 0.5 + 0.5) * window.innerWidth;
  const screenY = (-markerY * 0.5 + 0.5) * window.innerHeight;
  missionMarker.style.left = `${screenX}px`;
  missionMarker.style.top = `${screenY}px`;
  missionLabel.textContent = `${t("ui.objective").toUpperCase()} · ${formatBaseName(targetBase)} ${Math.round(distance)}u`;
  missionMarker.style.display = "block";
}

function projectScannerPoint(worldPosition, maxRadiusPx) {
  scannerInverseQuaternion.copy(ship.quaternion).invert();
  scannerLocalVector
    .copy(worldPosition)
    .sub(ship.position)
    .applyQuaternion(scannerInverseQuaternion);

  const pxPerUnit = maxRadiusPx / SCANNER_RANGE;
  let x = scannerLocalVector.x * pxPerUnit;
  let y = -scannerLocalVector.y * pxPerUnit;
  const length = Math.hypot(x, y);
  if (length > maxRadiusPx && length > 1e-6) {
    const scale = maxRadiusPx / length;
    x *= scale;
    y *= scale;
  }

  return {
    x,
    y,
    front: scannerLocalVector.z <= 0,
    distance: scannerLocalVector.length()
  };
}

function drawScannerDot(ctx, cx, cy, projection, options = {}) {
  const color = options.color || "#ffffff";
  const radius = options.radius || 4;
  const alpha =
    options.alpha ??
    THREE.MathUtils.clamp(
      1 - projection.distance / (SCANNER_RANGE * 1.35),
      0.35,
      0.95
    );
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(cx + projection.x, cy + projection.y, radius, 0, Math.PI * 2);
  if (projection.front) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  ctx.restore();
}

function drawScannerDiamond(ctx, cx, cy, projection, color) {
  const x = cx + projection.x;
  const y = cy + projection.y;
  ctx.save();
  ctx.globalAlpha = projection.front ? 0.95 : 0.6;
  ctx.beginPath();
  ctx.moveTo(x, y - 5);
  ctx.lineTo(x + 5, y);
  ctx.lineTo(x, y + 5);
  ctx.lineTo(x - 5, y);
  ctx.closePath();
  if (projection.front) {
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  ctx.restore();
}

function updateScanner() {
  const visible = !flightState.preflightVisible && flightState.serverConnected;
  scannerPanel.style.display = visible ? "block" : "none";
  if (!visible || !scannerContext) {
    return;
  }

  const ctx = scannerContext;
  const width = scannerCanvas.width;
  const height = scannerCanvas.height;
  const cx = width * 0.5;
  const cy = height * 0.5;
  const radius = 104;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(5, 11, 18, 0.78)";
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(127, 180, 220, 0.24)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(127, 180, 220, 0.16)";
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.66, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - radius, cy);
  ctx.lineTo(cx + radius, cy);
  ctx.moveTo(cx, cy - radius);
  ctx.lineTo(cx, cy + radius);
  ctx.stroke();

  ctx.fillStyle = "#eaf8ff";
  ctx.beginPath();
  ctx.arc(cx, cy, 3, 0, Math.PI * 2);
  ctx.fill();

  drawScannerDiamond(
    ctx,
    cx,
    cy,
    projectScannerPoint(HOME_POINT, radius - 6),
    "#8fdcff"
  );

  const bases = Object.values(careerState.bases.items || {});
  const missionTargetBase = bases.find((base) => base?.missionTarget && base.pos) || null;
  if (missionTargetBase) {
    drawScannerDiamond(
      ctx,
      cx,
      cy,
      projectScannerPoint(
        new THREE.Vector3(
          Number(missionTargetBase.pos.x) || 0,
          Number(missionTargetBase.pos.y) || 0,
          Number(missionTargetBase.pos.z) || 0
        ),
        radius - 8
      ),
      "#ffcf94"
    );
  }
  for (let i = 0; i < bases.length; i += 1) {
    const base = bases[i];
    if (
      !base?.discovered ||
      base.id === careerState.profile.homeBaseId ||
      base.id === missionTargetBase?.id ||
      !base.pos
    ) {
      continue;
    }
    drawScannerDot(
      ctx,
      cx,
      cy,
      projectScannerPoint(
        new THREE.Vector3(
          Number(base.pos.x) || 0,
          Number(base.pos.y) || 0,
          Number(base.pos.z) || 0
        ),
        radius - 8
      ),
      {
        color: base.docked ? "#c7f7ff" : "#6ebeff",
        radius: base.docked ? 4.6 : 3.6
      }
    );
  }

  const hotspotStates = Array.from(hotspotVisuals.values());
  for (let i = 0; i < hotspotStates.length; i += 1) {
    drawScannerDot(
      ctx,
      cx,
      cy,
      projectScannerPoint(hotspotStates[i].mesh.position, radius - 8),
      { color: "#74b7ff", radius: 4.5 }
    );
  }

  if (anomalyVisual) {
    drawScannerDot(
      ctx,
      cx,
      cy,
      projectScannerPoint(anomalyVisual.position, radius - 8),
      { color: "#bb9dff", radius: 4.5 }
    );
  }

  const remoteStates = Array.from(remotePlayers.values());
  for (let i = 0; i < remoteStates.length; i += 1) {
    const remoteState = remoteStates[i];
    if (!remoteState.ship.visible) {
      continue;
    }
    drawScannerDot(
      ctx,
      cx,
      cy,
      projectScannerPoint(remoteState.ship.position, radius - 10),
      {
        color: remoteState.labelTone === "party" ? "#98f0bf" : "#f1f6ff",
        radius: remoteState.labelTone === "party" ? 4.5 : 3.8,
        alpha: remoteState.jammed ? 0.28 : undefined
      }
    );
  }
}

function updateImpactOverlay() {
  if (
    flightState.preflightVisible ||
    !flightState.serverConnected ||
    flightState.impactFlashMs <= 0
  ) {
    impactOverlay.style.opacity = "0";
    return;
  }

  const alpha = THREE.MathUtils.clamp(flightState.impactFlashMs / 650, 0, 1);
  if (flightState.lastImpactType === "respawn") {
    impactOverlay.style.background =
      "radial-gradient(circle at center, rgba(139, 223, 255, 0.14), rgba(139, 223, 255, 0) 48%)";
    impactOverlay.style.opacity = `${alpha * 0.65}`;
    return;
  }

  if (flightState.shieldCharges > 0 || flightState.lastImpactType === "shield") {
    impactOverlay.style.background =
      "radial-gradient(circle at center, rgba(132, 206, 255, 0.16), rgba(132, 206, 255, 0) 44%)";
    impactOverlay.style.opacity = `${alpha * 0.72}`;
    return;
  }

  impactOverlay.style.background =
    "radial-gradient(circle at center, rgba(255, 120, 120, 0.16), rgba(255, 120, 120, 0) 44%)";
  impactOverlay.style.opacity = `${alpha * 0.82}`;
}

function updateServerStatus(connected) {
  flightState.serverConnected = connected;
}

let socket;
let lastFireSentAt = 0;
let inputStreamAccumulatorMs = 0;

function sendInputState() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    return;
  }

  nextInputSequence += 1;
  const clientTimeMs = performance.now();
  const keys = cloneInputState(inputKeys);
  pendingInputs.push({
    seq: nextInputSequence,
    clientTimeMs,
    keys
  });
  while (pendingInputs.length > LOCAL_PENDING_INPUT_BUFFER_SIZE) {
    pendingInputs.shift();
  }

  socket.send(
    JSON.stringify({
      type: "input",
      seq: nextInputSequence,
      clientTimeMs,
      keys
    })
  );
}

function shouldStreamInputs() {
  return Boolean(
    socket &&
      socket.readyState === WebSocket.OPEN &&
      authState.authenticated &&
      !flightState.preflightVisible
  );
}

function updateInputStreaming(dt) {
  if (!shouldStreamInputs()) {
    inputStreamAccumulatorMs = 0;
    return;
  }

  inputStreamAccumulatorMs += Math.max(0, dt) * 1000;
  while (inputStreamAccumulatorMs >= INPUT_STREAM_INTERVAL_MS) {
    inputStreamAccumulatorMs -= INPUT_STREAM_INTERVAL_MS;
    sendInputState();
  }
}

function sendFire() {
  if (!socket || socket.readyState !== WebSocket.OPEN || flightState.preflightVisible) {
    return;
  }
  const now = Date.now();
  if (now - lastFireSentAt < 120) {
    return;
  }
  lastFireSentAt = now;
  void ensureAudioUnlocked().then((ready) => {
    if (ready) {
      playBlasterSound();
    }
  });
  socket.send(JSON.stringify({ type: "fire" }));
}

function syncLocalProfileFromSnapshot(playerState, profileState = null) {
  const authoritativeName = sanitizeProfileName(playerState?.name, localProfile.name);
  const authoritativeShipId = normalizeShipId(playerState?.shipId);
  flightState.playerName = authoritativeName;
  flightState.shipId = authoritativeShipId;
  applyShipProfile(ship, authoritativeShipId, authoritativeName, "self", {
    level: careerState.profile.level,
    badgeTier: careerState.profile.badgeTier
  });

  const profileId = normalizeProfileId(profileState?.id);
  if (profileId) {
    localProfile.profileId = profileId;
  }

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
  applyShipProfile(ship, localProfile.shipId, localProfile.name, "self", {
    level: careerState.profile.level,
    badgeTier: careerState.profile.badgeTier
  });
}

function launchSession() {
  applyPreflightSelection();
  pendingDisconnectMessage = "Ready to enter the sector.";
  const validation = buildAuthRequestPayload(false);
  if (!validation.ok) {
    setLaunchStatus(validation.message, validation.tone || "error");
    setLaunchBusy(false);
    return;
  }
  authState.launchRequested = true;
  setLaunchStatus("Connecting to sector...", "neutral");
  setLaunchBusy(true);
  clearMovementInputs();
  allowAutoReconnect = true;
  if (socket && socket.readyState === WebSocket.OPEN) {
    sendAuthRequest(false);
    return;
  }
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
  const angularVel = playerState?.angularVel || {};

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
    ),
    angularVel: {
      yaw: Number(angularVel.yaw) || 0,
      pitch: Number(angularVel.pitch) || 0,
      roll: Number(angularVel.roll) || 0
    },
    keys: cloneInputState(playerState?.keys || {}),
    lastInputSeq: Math.max(0, Math.floor(Number(playerState?.lastInputSeq) || 0)),
    lastInputClientTimeMs: Math.max(
      0,
      Number(playerState?.lastInputClientTimeMs) || 0
    ),
    initialized: true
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
  const futureDeltaMs = renderTime - latest.t;
  if (futureDeltaMs > 0) {
    const extrapolationSeconds =
      Math.min(futureDeltaMs, REMOTE_EXTRAPOLATION_LIMIT_MS) / 1000;
    outPos.copy(latest.pos).addScaledVector(latest.vel, extrapolationSeconds);
    outQuat.copy(latest.quat);
    applyAngularVelocityToQuaternion(outQuat, latest.angularVel, extrapolationSeconds);
    outVel.copy(latest.vel);
    outQuat.normalize();
    return "extrapolated";
  }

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
    level: 1,
    badgeTier: 1,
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

function clearResourceVisuals() {
  const resourceIds = Array.from(resourceVisuals.keys());
  for (let i = 0; i < resourceIds.length; i += 1) {
    const resourceVisual = resourceVisuals.get(resourceIds[i]);
    if (resourceVisual) {
      resourceGroup.remove(resourceVisual.mesh);
    }
    resourceVisuals.delete(resourceIds[i]);
  }
}

function clearAsteroidVisuals() {
  const asteroidIds = Array.from(asteroidVisuals.keys());
  for (let i = 0; i < asteroidIds.length; i += 1) {
    const asteroidVisual = asteroidVisuals.get(asteroidIds[i]);
    if (asteroidVisual) {
      asteroidGroup.remove(asteroidVisual.mesh);
    }
    asteroidVisuals.delete(asteroidIds[i]);
  }
}

function clearProjectileVisuals() {
  const projectileIds = Array.from(projectileVisuals.keys());
  for (let i = 0; i < projectileIds.length; i += 1) {
    const projectileVisual = projectileVisuals.get(projectileIds[i]);
    if (projectileVisual) {
      projectileGroup.remove(projectileVisual.mesh);
    }
    projectileVisuals.delete(projectileIds[i]);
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
  flightState.cometDurationMs = Math.max(
    1,
    Number(cometState?.durationMs) || COMET_EVENT_ACTIVE_MS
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

function syncResourcesFromSnapshot(resourcesById) {
  const snapshotResources = resourcesById || {};
  const seenResourceIds = new Set();
  const resourceIds = Object.keys(snapshotResources);

  for (let i = 0; i < resourceIds.length; i += 1) {
    const resourceId = resourceIds[i];
    const resourceState = snapshotResources[resourceId] || {};
    const pos = resourceState.pos || {};
    seenResourceIds.add(resourceId);

    let resourceVisual = resourceVisuals.get(resourceId);
    if (!resourceVisual) {
      const mesh = createResourceMesh(resourceState.kind, resourceState.effectType);
      resourceGroup.add(mesh);
      resourceVisual = {
        mesh,
        kind: resourceState.kind || "ore",
        effectType: resourceState.effectType || null,
        baseY: Number(pos.y) || 0,
        bobPhase: Math.random() * Math.PI * 2
      };
      resourceVisuals.set(resourceId, resourceVisual);
    }

    resourceVisual.baseY = Number(pos.y) || 0;
    resourceVisual.mesh.position.set(
      Number(pos.x) || 0,
      resourceVisual.baseY,
      Number(pos.z) || 0
    );
  }

  const existingIds = Array.from(resourceVisuals.keys());
  for (let i = 0; i < existingIds.length; i += 1) {
    const resourceId = existingIds[i];
    if (seenResourceIds.has(resourceId)) {
      continue;
    }
    const resourceVisual = resourceVisuals.get(resourceId);
    if (resourceVisual) {
      resourceGroup.remove(resourceVisual.mesh);
    }
    resourceVisuals.delete(resourceId);
  }
}

function syncAsteroidsFromSnapshot(asteroidsById) {
  const snapshotAsteroids = asteroidsById || {};
  const seenAsteroidIds = new Set();
  const asteroidIds = Object.keys(snapshotAsteroids);

  for (let i = 0; i < asteroidIds.length; i += 1) {
    const asteroidId = asteroidIds[i];
    const asteroidState = snapshotAsteroids[asteroidId] || {};
    const pos = asteroidState.pos || {};
    seenAsteroidIds.add(asteroidId);

    let asteroidVisual = asteroidVisuals.get(asteroidId);
    if (!asteroidVisual) {
      const mesh = createAsteroidMesh(Number(asteroidState.shapeSeed) || 0);
      asteroidGroup.add(mesh);
      asteroidVisual = {
        mesh,
        radius: Math.max(1, Number(asteroidState.radius) || 1),
        spin: new THREE.Vector3(0, 0, 0),
        destroyFxMs: 0
      };
      asteroidVisuals.set(asteroidId, asteroidVisual);
    }

    asteroidVisual.radius = Math.max(1, Number(asteroidState.radius) || asteroidVisual.radius);
    asteroidVisual.spin.set(
      Number(asteroidState.spin?.x) || 0,
      Number(asteroidState.spin?.y) || 0,
      Number(asteroidState.spin?.z) || 0
    );
    asteroidVisual.destroyFxMs = Math.max(0, Number(asteroidState.destroyFxMs) || 0);
    asteroidVisual.mesh.position.set(
      Number(pos.x) || 0,
      Number(pos.y) || 0,
      Number(pos.z) || 0
    );
    asteroidVisual.mesh.scale.setScalar(asteroidVisual.radius);
  }

  const existingIds = Array.from(asteroidVisuals.keys());
  for (let i = 0; i < existingIds.length; i += 1) {
    const asteroidId = existingIds[i];
    if (seenAsteroidIds.has(asteroidId)) {
      continue;
    }
    const asteroidVisual = asteroidVisuals.get(asteroidId);
    if (asteroidVisual) {
      asteroidGroup.remove(asteroidVisual.mesh);
    }
    asteroidVisuals.delete(asteroidId);
  }
}

function syncProjectilesFromSnapshot(projectilesById) {
  const snapshotProjectiles = projectilesById || {};
  const seenProjectileIds = new Set();
  const projectileIds = Object.keys(snapshotProjectiles);

  for (let i = 0; i < projectileIds.length; i += 1) {
    const projectileId = projectileIds[i];
    const projectileState = snapshotProjectiles[projectileId] || {};
    const pos = projectileState.pos || {};
    const dir = projectileState.dir || {};
    seenProjectileIds.add(projectileId);

    let projectileVisual = projectileVisuals.get(projectileId);
    if (!projectileVisual) {
      const mesh = createProjectileMesh();
      projectileGroup.add(mesh);
      projectileVisual = {
        mesh,
        ttlMs: 0
      };
      projectileVisuals.set(projectileId, projectileVisual);
    }

    projectileVisual.ttlMs = Math.max(0, Number(projectileState.ttlMs) || 0);
    projectileVisual.mesh.position.set(
      Number(pos.x) || 0,
      Number(pos.y) || 0,
      Number(pos.z) || 0
    );
    forwardVector.set(
      Number(dir.x) || 0,
      Number(dir.y) || 0,
      Number(dir.z) || -1
    );
    if (forwardVector.lengthSq() <= 1e-6) {
      forwardVector.set(0, 0, -1);
    }
    forwardVector.normalize();
    projectileVisual.mesh.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      forwardVector.clone().negate()
    );
  }

  const existingIds = Array.from(projectileVisuals.keys());
  for (let i = 0; i < existingIds.length; i += 1) {
    const projectileId = existingIds[i];
    if (seenProjectileIds.has(projectileId)) {
      continue;
    }
    const projectileVisual = projectileVisuals.get(projectileId);
    if (projectileVisual) {
      projectileGroup.remove(projectileVisual.mesh);
    }
    projectileVisuals.delete(projectileId);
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

function updateResourceVisuals(nowMs, dt) {
  const entries = Array.from(resourceVisuals.values());
  for (let i = 0; i < entries.length; i += 1) {
    const visual = entries[i];
    visual.mesh.rotation.y += dt * (visual.kind === "effect" ? 1.2 : 0.8);
    visual.mesh.position.y =
      visual.baseY + Math.sin(nowMs * 0.0035 + visual.bobPhase) * 0.18;
    const halo = visual.mesh.userData.halo;
    const core = visual.mesh.userData.core;
    if (halo?.material) {
      halo.material.opacity = 0.07 + 0.05 * (0.5 + 0.5 * Math.sin(nowMs * 0.005 + visual.bobPhase));
    }
    if (core?.material && "emissiveIntensity" in core.material) {
      core.material.emissiveIntensity =
        visual.kind === "effect"
          ? 0.5 + 0.18 * (0.5 + 0.5 * Math.sin(nowMs * 0.007))
          : 0.42 + 0.12 * (0.5 + 0.5 * Math.sin(nowMs * 0.006));
    }
  }
}

function updateAsteroidVisuals(nowMs, dt) {
  const entries = Array.from(asteroidVisuals.values());
  for (let i = 0; i < entries.length; i += 1) {
    const visual = entries[i];
    visual.mesh.rotation.x += visual.spin.x * dt;
    visual.mesh.rotation.y += visual.spin.y * dt;
    visual.mesh.rotation.z += visual.spin.z * dt;
    const halo = visual.mesh.userData.halo;
    const core = visual.mesh.userData.core;
    if (visual.destroyFxMs > 0) {
      const alpha = THREE.MathUtils.clamp(visual.destroyFxMs / 900, 0, 1);
      visual.mesh.scale.setScalar(visual.radius * (1 + (1 - alpha) * 0.45));
      if (halo?.material) {
        halo.material.opacity = 0.08 + (1 - alpha) * 0.22;
      }
      if (core?.material) {
        core.material.transparent = true;
        core.material.opacity = alpha;
      }
      visual.destroyFxMs = Math.max(0, visual.destroyFxMs - dt * 1000);
      continue;
    }

    visual.mesh.scale.setScalar(visual.radius);
    if (halo?.material) {
      halo.material.opacity = 0.035 + 0.02 * (0.5 + 0.5 * Math.sin(nowMs * 0.0018));
    }
    if (core?.material) {
      core.material.transparent = false;
      core.material.opacity = 1;
    }
  }
}

function updateProjectileVisuals(nowMs) {
  const entries = Array.from(projectileVisuals.values());
  for (let i = 0; i < entries.length; i += 1) {
    const visual = entries[i];
    const glow = visual.mesh.userData.glow;
    if (glow?.material) {
      glow.material.opacity = 0.1 + 0.09 * (0.5 + 0.5 * Math.sin(nowMs * 0.018));
    }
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
  let nextTurnoverMs = 0;
  let nextTurnoverDurationMs = HOTSPOT_DEFAULT_DURATION_MS;

  for (let i = 0; i < hotspotIds.length; i += 1) {
    const hotspotId = hotspotIds[i];
    const hotspotState = snapshotHotspots[hotspotId] || {};
    const pos = hotspotState.pos || {};
    const x = Number(pos.x) || 0;
    const y = Number(pos.y) || 0;
    const z = Number(pos.z) || 0;
    const radius = Math.max(1, Number(hotspotState.radius) || 1);
    const ttlMs = Math.max(0, Number(hotspotState.ttlMs) || 0);
    const durationMs = Math.max(
      1,
      Number(hotspotState.durationMs) || HOTSPOT_DEFAULT_DURATION_MS
    );
    seenHotspotIds.add(hotspotId);
    if (
      nextTurnoverMs === 0 ||
      (ttlMs > 0 && ttlMs < nextTurnoverMs)
    ) {
      nextTurnoverMs = ttlMs;
      nextTurnoverDurationMs = durationMs;
    }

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
    hotspotVisual.durationMs = durationMs;
    hotspotVisual.radius = radius;
    hotspotVisual.mesh.position.set(x, y + 0.03, z);
  }

  flightState.hotspotShiftRemainingMs = nextTurnoverMs;
  flightState.hotspotShiftCycleMs = nextTurnoverDurationMs;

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
  const durationMs = Math.max(
    1,
    Number(state.durationMs) || ANOMALY_LIFETIME_MS
  );
  const pos = state.pos || {};

  flightState.anomalyActive = active;
  flightState.anomalyTtlMs = ttlMs;
  flightState.anomalyDurationMs = durationMs;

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
      level: Math.max(1, Math.floor(Number(state.level) || 1)),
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
    remoteState.level = Math.max(1, Math.floor(Number(remotePlayerState.level) || 1));
    remoteState.badgeTier = Math.max(
      1,
      Math.floor(Number(remotePlayerState.badgeTier) || 1)
    );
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
      remoteState.labelTone,
      {
        level: remoteState.level,
        badgeTier: remoteState.badgeTier
      }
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

function clearPendingInputs(beforeOrAtSeq = Number.POSITIVE_INFINITY) {
  if (!Number.isFinite(beforeOrAtSeq)) {
    pendingInputs.length = 0;
    return;
  }
  while (pendingInputs.length > 0 && pendingInputs[0].seq <= beforeOrAtSeq) {
    pendingInputs.shift();
  }
}

function resetLocalPredictionState(resetSequence = false) {
  authoritativeState.initialized = false;
  predictedState.initialized = false;
  reconciledState.initialized = false;
  controlState.localVisualInitialized = false;
  controlState.cameraOrientationInitialized = false;
  authoritativeState.lastInputSeq = 0;
  authoritativeState.lastInputClientTimeMs = 0;
  predictedState.lastInputSeq = 0;
  predictedState.lastInputClientTimeMs = 0;
  reconciledState.lastInputSeq = 0;
  reconciledState.lastInputClientTimeMs = 0;
  clearPendingInputs();
  inputStreamAccumulatorMs = 0;
  if (resetSequence) {
    nextInputSequence = 0;
  }
}

function replayPendingInputsFrom(state, startClientTimeMs, baseKeys, endClientTimeMs) {
  let activeKeys = cloneInputState(baseKeys || inputKeys);
  let cursorMs =
    Number.isFinite(startClientTimeMs) && startClientTimeMs > 0
      ? startClientTimeMs
      : endClientTimeMs;

  for (let i = 0; i < pendingInputs.length; i += 1) {
    const inputEvent = pendingInputs[i];
    const eventTimeMs = Math.max(cursorMs, Number(inputEvent.clientTimeMs) || cursorMs);
    const segmentDt = Math.max(0, (eventTimeMs - cursorMs) / 1000);
    if (segmentDt > 0) {
      simulateMovementState(state, activeKeys, segmentDt);
    }
    activeKeys = cloneInputState(inputEvent.keys);
    cursorMs = eventTimeMs;
  }

  const tailDt = Math.max(0, (endClientTimeMs - cursorMs) / 1000);
  if (tailDt > 0) {
    simulateMovementState(state, activeKeys, tailDt);
  }

  state.keys = cloneInputState(activeKeys);
  state.initialized = true;
}

function syncLocalShipVisual(hard = false, dt = 0) {
  if (!predictedState.initialized) {
    return;
  }

  const referencePosition = controlState.localVisualInitialized ? localRenderPosition : ship.position;
  const referenceQuaternion = controlState.localVisualInitialized
    ? localRenderQuaternion
    : ship.quaternion;
  const positionError = referencePosition.distanceTo(predictedState.pos);
  const rotationError = getQuaternionAngleDelta(referenceQuaternion, predictedState.quat);
  const dynamicSnapDistance = Math.max(
    LOCAL_RENDER_SNAP_DISTANCE,
    predictedState.vel.length() * 0.14
  );

  if (
    hard ||
    !controlState.localVisualInitialized ||
    positionError >= dynamicSnapDistance ||
    rotationError >= LOCAL_RENDER_SNAP_ANGLE
  ) {
    localRenderPosition.copy(predictedState.pos);
    localRenderQuaternion.copy(predictedState.quat);
    ship.position.copy(localRenderPosition);
    ship.quaternion.copy(localRenderQuaternion);
    controlState.localVisualInitialized = true;
    return;
  }

  const posAlpha = 1 - Math.exp(-LOCAL_RENDER_POSITION_DAMPING * dt);
  const rotAlpha = 1 - Math.exp(-LOCAL_RENDER_ROTATION_DAMPING * dt);
  localRenderPosition.lerp(predictedState.pos, posAlpha);
  localRenderQuaternion.slerp(predictedState.quat, rotAlpha);
  localRenderQuaternion.normalize();
  ship.position.copy(localRenderPosition);
  ship.quaternion.copy(localRenderQuaternion);
}

function reconcileLocalPrediction(authoritativeSnapshot) {
  const nowMs = performance.now();
  copyMovementState(authoritativeState, authoritativeSnapshot);
  clearPendingInputs(authoritativeState.lastInputSeq);
  copyMovementState(reconciledState, authoritativeState);
  replayPendingInputsFrom(
    reconciledState,
    authoritativeState.lastInputClientTimeMs,
    authoritativeState.keys,
    nowMs
  );

  if (!predictedState.initialized) {
    copyMovementState(predictedState, reconciledState);
    syncLocalShipVisual(true);
    serverVelocity.copy(predictedState.vel);
    return;
  }

  const positionError = predictedState.pos.distanceTo(reconciledState.pos);
  const rotationError = getQuaternionAngleDelta(
    predictedState.quat,
    reconciledState.quat
  );

  if (
    positionError >= LOCAL_RECONCILE_SNAP_DISTANCE ||
    rotationError >= LOCAL_RECONCILE_SNAP_ANGLE
  ) {
    copyMovementState(predictedState, reconciledState);
    syncLocalShipVisual(true);
    serverVelocity.copy(predictedState.vel);
    return;
  }

  if (
    positionError <= LOCAL_RECONCILE_POSITION_DEADZONE &&
    rotationError <= LOCAL_RECONCILE_ROTATION_DEADZONE
  ) {
    predictedState.lastInputSeq = reconciledState.lastInputSeq;
    predictedState.lastInputClientTimeMs = reconciledState.lastInputClientTimeMs;
    predictedState.keys = cloneInputState(reconciledState.keys);
    predictedState.initialized = true;
    return;
  }

  predictedState.pos.lerp(
    reconciledState.pos,
    LOCAL_RECONCILE_POSITION_BLEND
  );
  predictedState.quat.slerp(
    reconciledState.quat,
    LOCAL_RECONCILE_ROTATION_BLEND
  );
  predictedState.quat.normalize();
  predictedState.vel.lerp(
    reconciledState.vel,
    LOCAL_RECONCILE_VELOCITY_BLEND
  );
  predictedState.angularVel.yaw = THREE.MathUtils.lerp(
    predictedState.angularVel.yaw,
    reconciledState.angularVel.yaw,
    LOCAL_RECONCILE_ANGULAR_BLEND
  );
  predictedState.angularVel.pitch = THREE.MathUtils.lerp(
    predictedState.angularVel.pitch,
    reconciledState.angularVel.pitch,
    LOCAL_RECONCILE_ANGULAR_BLEND
  );
  predictedState.angularVel.roll = THREE.MathUtils.lerp(
    predictedState.angularVel.roll,
    reconciledState.angularVel.roll,
    LOCAL_RECONCILE_ANGULAR_BLEND
  );
  predictedState.keys = cloneInputState(reconciledState.keys);
  predictedState.lastInputSeq = reconciledState.lastInputSeq;
  predictedState.lastInputClientTimeMs = reconciledState.lastInputClientTimeMs;
  predictedState.initialized = true;
}

function advanceLocalPrediction(dt) {
  if (!predictedState.initialized) {
    return;
  }
  simulateMovementState(predictedState, inputKeys, dt);
  predictedState.keys = cloneInputState(inputKeys);
  serverVelocity.copy(predictedState.vel);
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
  const nextMouseYaw =
    controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE
      ? THREE.MathUtils.clamp(Number(mouseLookState.normalizedX) || 0, -1, 1)
      : 0;
  const nextMousePitch =
    controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE
      ? THREE.MathUtils.clamp(Number(mouseLookState.normalizedY) || 0, -1, 1)
      : 0;
  const next = {
    w: physicalPressed.thrustForward,
    s: physicalPressed.thrustBackward,
    a: physicalPressed.yawLeft,
    d: physicalPressed.yawRight,
    q: physicalPressed.rollLeft,
    e: physicalPressed.rollRight,
    up: physicalPressed.pitchUp,
    down: physicalPressed.pitchDown,
    lookYaw: nextMouseYaw,
    lookPitch: nextMousePitch,
    shift: physicalPressed.afterburner,
    space: physicalPressed.brake
  };

  let changed = false;
  const inputFields = Object.keys(inputKeys);
  for (let i = 0; i < inputFields.length; i += 1) {
    const field = inputFields[i];
    const currentValue = inputKeys[field];
    const nextValue = next[field];
    if (
      typeof currentValue === "number" ||
      typeof nextValue === "number"
    ) {
      if (Math.abs((Number(currentValue) || 0) - (Number(nextValue) || 0)) < 0.0005) {
        continue;
      }
    } else if (currentValue === nextValue) {
      continue;
    }

    inputKeys[field] = nextValue;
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
    audioState.profileSfxReady = false;
    audioState.baseSfxReady = false;
    audioState.worldSfxReady = false;
    resetLocalPredictionState(true);
    serverVelocity.set(0, 0, 0);
    clearRemotePlayers();
    clearPlayerStats();
    clearBonusVisuals();
    clearResourceVisuals();
    clearAsteroidVisuals();
    clearProjectileVisuals();
    clearEffectPickupVisuals();
    clearHotspotVisuals();
    clearAnomalyVisual();
    clearCometVisual();
    clearBaseVisuals();
    flightState.partyCode = null;
    flightState.partyRole = "solo";
    flightState.partyLeaderId = null;
    flightState.partyStatusText = "Create or join a party.";
    flightState.partyStatusTone = "neutral";
    flightState.cometActive = false;
    flightState.cometRemainingMs = 0;
    flightState.cometDurationMs = COMET_EVENT_ACTIVE_MS;
    flightState.anomalyActive = false;
    flightState.anomalyTtlMs = 0;
    flightState.anomalyDurationMs = ANOMALY_LIFETIME_MS;
    flightState.hotspotShiftRemainingMs = 0;
    flightState.hotspotShiftCycleMs = HOTSPOT_DEFAULT_DURATION_MS;
    flightState.hull = 100;
    flightState.shieldCharges = 0;
    flightState.respawnMs = 0;
    flightState.impactFlashMs = 0;
    flightState.lastImpactType = null;
    flightState.activeEffects = [];
    flightState.pingTargetBonusIds = new Set();
    careerState.bases = {
      currentBaseId: STARTER_BASE_ID,
      items: {}
    };
    authState.authenticated = false;
    setCareerStatus("Syncing profile...", "neutral");
    setLaunchStatus("Connected. Authenticating...", "neutral");
    setLaunchBusy(true);
    updatePartyPanel();
    updateCareerPanel();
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
      flightState.roomId =
        typeof message.roomId === "string" ? message.roomId : flightState.roomId;
      syncRoomContext(message.room);
      flightState.roomStatusText =
        flightState.roomKind === "private"
          ? "Private room active."
          : "Public world active.";
      flightState.roomStatusTone = "neutral";
      sendAuthRequest(!flightState.preflightVisible);
      updatePartyPanel();
      updateCareerPanel();
      return;
    }

    if (message.type === "auth_state") {
      const success = message.authenticated === true;
      if (!success) {
        if (
          message.code === "session_expired" ||
          message.code === "session_revoked" ||
          message.code === "signed_out"
        ) {
          clearAuthSession();
          clearAuthPasswordFields();
          setAuthMode("login");
        }
        authState.authenticated = false;
        authState.launchRequested = false;
        setLaunchBusy(false);
        setLaunchStatus(
          typeof message.message === "string" && message.message.length > 0
            ? message.message
            : "Authentication failed.",
          "error"
        );
        if (!flightState.preflightVisible) {
          allowAutoReconnect = false;
          showPreflight(
            typeof message.message === "string" && message.message.length > 0
              ? message.message
              : "Sign in before entering the sector."
          );
        }
        return;
      }

      authState.authenticated = true;
      authState.launchRequested = false;
      authState.accountUsername =
        typeof message.username === "string" && message.username.length > 0
          ? message.username
          : authState.accountUsername;
      authState.username = authState.accountUsername || authState.username;
      if (typeof message.sessionToken === "string" && message.sessionToken.length > 0) {
        authState.sessionToken = message.sessionToken;
      }
      persistAuthState();
      clearAuthPasswordFields();
      signOutButton.style.display = authState.sessionToken ? "inline-flex" : "none";
      if (message.profile && typeof message.profile === "object") {
        syncProfileSnapshot(message.profile, message.message || null, "success");
      } else {
        setCareerStatus(
          typeof message.message === "string" && message.message.length > 0
            ? message.message
            : "Authenticated.",
          "success"
        );
      }
      setLaunchStatus(
        typeof message.message === "string" && message.message.length > 0
          ? message.message
          : "Authentication complete.",
        "success"
      );
      setLaunchBusy(false);
      updateAuthPanel();
      hidePreflight();
      dismissControlsHintLater();
      sendInputState();
      updatePartyPanel();
      updateCareerPanel();
      return;
    }

    if (message.type === "room_state") {
      syncRoomContext(message.room);
      flightState.roomStatusText =
        typeof message.message === "string" && message.message.length > 0
          ? message.message
          : flightState.roomKind === "private"
            ? "Private room active."
            : "Public world active.";
      flightState.roomStatusTone = "success";
      joinRoomInput.value = "";
      resetLocalPredictionState();
      serverVelocity.set(0, 0, 0);
      playFeedbackSound("confirm");
      updatePartyPanel();
      return;
    }

    if (message.type === "room_error") {
      flightState.roomStatusText =
        typeof message.message === "string" && message.message.length > 0
          ? message.message
          : "Room action failed.";
      flightState.roomStatusTone = "error";
      flightState.partyPanelExpanded = true;
      playFeedbackSound("error");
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
      flightState.roomId =
        typeof message.roomId === "string" ? message.roomId : flightState.roomId;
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
        resetLocalPredictionState();
        serverVelocity.set(0, 0, 0);
        flightState.partyPanelExpanded = false;
      }
      if (flightState.partyRole !== "solo") {
        joinPartyInput.value = "";
      }
      playFeedbackSound("confirm");
      updatePartyPanel();
      return;
    }

    if (message.type === "party_error") {
      flightState.partyStatusText =
        typeof message.message === "string" && message.message.length > 0
          ? message.message
          : "Party action failed.";
      flightState.partyStatusTone = "error";
      playFeedbackSound("error");
      updatePartyPanel();
      return;
    }

    if (message.type === "profile_state") {
      if (message.profile && typeof message.profile === "object") {
        syncProfileSnapshot(message.profile, message.message || null, "success");
      } else if (typeof message.message === "string" && message.message.length > 0) {
        setCareerStatus(message.message, "success");
        updateCareerPanel();
      }
      return;
    }

    if (message.type === "base_state") {
      const discoveredBases = Array.isArray(message.discoveredBases)
        ? message.discoveredBases.filter((value) => typeof value === "string")
        : careerState.profile.discoveredBases;
      careerState.profile = {
        ...careerState.profile,
        discoveredBases,
        homeBaseId:
          typeof message.homeBaseId === "string"
            ? message.homeBaseId
            : careerState.profile.homeBaseId
      };
      if (typeof message.message === "string" && message.message.length > 0) {
        setCareerStatus(message.message, "success");
        playFeedbackSound("confirm");
      }
      updateCareerPanel();
      return;
    }

    if (message.type === "base_error") {
      setCareerStatus(
        typeof message.message === "string" && message.message.length > 0
          ? message.message
          : "Base operation failed.",
        "error"
      );
      playFeedbackSound("error");
      updateCareerPanel();
      return;
    }

    if (message.type === "snapshot") {
      if (typeof message.you === "string") {
        flightState.playerId = message.you;
      }
      const previousCargo = flightState.cargo;
      const previousScore = flightState.score;
      const previousEffects = new Set(flightState.activeEffects.map((effect) => effect.type));
      const previousRoomId = flightState.roomId;
      const incomingRoomId =
        typeof message.roomId === "string" ? message.roomId : null;
      syncRoomContext(message.room);
      if (incomingRoomId && incomingRoomId !== previousRoomId) {
        resetLocalPredictionState();
        serverVelocity.set(0, 0, 0);
      }
      flightState.roomId = incomingRoomId || flightState.roomId;

      const players = message.players || {};
      syncProfileSnapshot(message.profile || null);
      syncBasesFromSnapshot(message.bases || null);
      syncBonusesFromSnapshot(message.bonuses || {});
      syncResourcesFromSnapshot(message.resources || {});
      syncAsteroidsFromSnapshot(message.asteroids || {});
      syncProjectilesFromSnapshot(message.projectiles || {});
      syncEffectPickupsFromSnapshot(message.effectPickups || {});
      syncHotspotsFromSnapshot(message.hotspots || {});
      syncAnomalyFromSnapshot(message.anomaly || {});
      syncCometFromSnapshot(message.comet || {});
      syncPlayerStatsFromSnapshot(players, flightState.playerId);
      const myPlayer = players[flightState.playerId];
      if (!myPlayer) {
        return;
      }

      syncLocalProfileFromSnapshot(myPlayer, message.profile || null);
      flightState.cargo = Math.max(0, Number(myPlayer.cargo) || 0);
      flightState.score = Math.max(0, Number(myPlayer.score) || 0);
      flightState.hull = THREE.MathUtils.clamp(
        Number(myPlayer.hull) || 0,
        0,
        100
      );
      flightState.shieldCharges = Math.max(
        0,
        Math.floor(Number(myPlayer.shieldCharges) || 0)
      );
      flightState.respawnMs = Math.max(0, Number(myPlayer.respawnMs) || 0);
      flightState.impactFlashMs = Math.max(
        0,
        Number(myPlayer.impactFlashMs) || 0
      );
      flightState.lastImpactType =
        typeof myPlayer.lastImpactType === "string" ? myPlayer.lastImpactType : null;
      flightState.partyLeaderId =
        typeof myPlayer.partyLeaderId === "string" ? myPlayer.partyLeaderId : null;
      const effects = parseEffects(myPlayer.effects);
      flightState.activeEffects = effects;
      const pingEffect = effects.find((effect) => effect.type === "ping") || null;
      const pingTargetIds = Array.isArray(pingEffect?.data?.targetBonusIds)
        ? pingEffect.data.targetBonusIds
        : [];
      flightState.pingTargetBonusIds = new Set(pingTargetIds);
      if (audioState.worldSfxReady) {
        if (flightState.cargo > previousCargo) {
          playPickupSound("loot");
        }
        if (flightState.score > previousScore) {
          playPickupSound("deposit");
        }
        for (let i = 0; i < effects.length; i += 1) {
          if (!previousEffects.has(effects[i].type)) {
            playPickupSound("effect");
            break;
          }
        }
      }
      audioState.worldSfxReady = true;

      const snapshotTimelineTime = performance.now();
      reconcileLocalPrediction(
        parseSnapshotPlayerState(snapshotTimelineTime, myPlayer)
      );
      syncRemotePlayersFromSnapshot(
        snapshotTimelineTime,
        players,
        flightState.playerId,
        myPlayer
      );
      updatePartyPanel();
      updateCareerPanel();
    }
  });

  socket.addEventListener("close", () => {
    updateServerStatus(false);
    audioState.profileSfxReady = false;
    audioState.baseSfxReady = false;
    audioState.worldSfxReady = false;
    authState.authenticated = false;
    updateAuthPanel();
    socket = null;
    resetLocalPredictionState(true);
    clearRemotePlayers();
    clearPlayerStats();
    clearBonusVisuals();
    clearResourceVisuals();
    clearAsteroidVisuals();
    clearProjectileVisuals();
    clearEffectPickupVisuals();
    clearHotspotVisuals();
    clearAnomalyVisual();
    clearCometVisual();
    clearBaseVisuals();
    flightState.partyCode = null;
    flightState.partyRole = "solo";
    flightState.partyLeaderId = null;
    flightState.partyPanelExpanded = false;
    flightState.roomId = null;
    flightState.roomKind = "public";
    flightState.roomCode = null;
    flightState.roomOwnerId = null;
    flightState.partyStatusText = "Disconnected. Reconnecting...";
    flightState.partyStatusTone = "error";
    flightState.roomStatusText = "Public world unavailable.";
    flightState.roomStatusTone = "error";
    flightState.cometActive = false;
    flightState.cometRemainingMs = 0;
    flightState.cometDurationMs = COMET_EVENT_ACTIVE_MS;
    flightState.anomalyActive = false;
    flightState.anomalyTtlMs = 0;
    flightState.anomalyDurationMs = ANOMALY_LIFETIME_MS;
    flightState.hotspotShiftRemainingMs = 0;
    flightState.hotspotShiftCycleMs = HOTSPOT_DEFAULT_DURATION_MS;
    flightState.hull = 100;
    flightState.shieldCharges = 0;
    flightState.respawnMs = 0;
    flightState.impactFlashMs = 0;
    flightState.lastImpactType = null;
    flightState.activeEffects = [];
    flightState.pingTargetBonusIds = new Set();
    careerState.bases = {
      currentBaseId: STARTER_BASE_ID,
      items: {}
    };
    setCareerStatus("Connection lost. Progress will resume on reconnect.", "error");
    updatePartyPanel();
    updateCareerPanel();
    if (allowAutoReconnect) {
      window.setTimeout(connectToServer, 1500);
      return;
    }
    showPreflight(pendingDisconnectMessage);
  });

  socket.addEventListener("error", () => {
    updateServerStatus(false);
    audioState.profileSfxReady = false;
    audioState.baseSfxReady = false;
    audioState.worldSfxReady = false;
    authState.authenticated = false;
    updateAuthPanel();
    if (flightState.preflightVisible) {
      allowAutoReconnect = false;
    }
    flightState.partyStatusText = "Connection error.";
    flightState.partyStatusTone = "error";
    flightState.roomStatusText = "Room services unavailable.";
    flightState.roomStatusTone = "error";
    setLaunchStatus("Connection failed. Check server and launch again.", "error");
    setCareerStatus("Profile services unavailable.", "error");
    updatePartyPanel();
    updateCareerPanel();
  });
}

function isTextInputFocused() {
  const activeElement = document.activeElement;
  if (
    activeElement instanceof HTMLInputElement ||
    activeElement instanceof HTMLSelectElement ||
    activeElement instanceof HTMLTextAreaElement
  ) {
    return true;
  }
  if (activeElement instanceof HTMLElement && activeElement.isContentEditable) {
    return true;
  }
  return (
    activeElement === joinPartyInput ||
    activeElement === joinRoomInput ||
    activeElement === accountUsernameInput ||
    activeElement === accountPasswordInput ||
    activeElement === accountConfirmInput ||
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

function sendRoomCreate() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    flightState.roomStatusText = "Server is disconnected.";
    flightState.roomStatusTone = "error";
    updatePartyPanel();
    return;
  }

  flightState.roomStatusText = "Creating private room...";
  flightState.roomStatusTone = "neutral";
  flightState.partyPanelExpanded = true;
  updatePartyPanel();
  socket.send(JSON.stringify({ type: "room_create" }));
}

function sendRoomJoin() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    flightState.roomStatusText = "Server is disconnected.";
    flightState.roomStatusTone = "error";
    updatePartyPanel();
    return;
  }

  const code = joinRoomInput.value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);
  joinRoomInput.value = code;

  if (code.length !== 6) {
    flightState.roomStatusText = "Enter a 6-character room code.";
    flightState.roomStatusTone = "error";
    updatePartyPanel();
    return;
  }

  flightState.roomStatusText = `Joining room ${code}...`;
  flightState.roomStatusTone = "neutral";
  flightState.partyPanelExpanded = true;
  updatePartyPanel();
  socket.send(JSON.stringify({ type: "room_join", code }));
}

function sendReturnToPublicRoom() {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    flightState.roomStatusText = "Server is disconnected.";
    flightState.roomStatusTone = "error";
    updatePartyPanel();
    return;
  }

  flightState.roomStatusText = "Returning to public world...";
  flightState.roomStatusTone = "neutral";
  flightState.partyPanelExpanded = true;
  updatePartyPanel();
  socket.send(JSON.stringify({ type: "room_leave_public" }));
}

async function copyRoomCode() {
  const roomCode =
    flightState.roomKind === "private" && flightState.roomCode
      ? flightState.roomCode
      : "";
  if (!roomCode) {
    flightState.roomStatusText = "No private room code to copy.";
    flightState.roomStatusTone = "error";
    updatePartyPanel();
    return;
  }

  const copied = await copyTextToClipboard(roomCode);
  flightState.roomStatusText = copied
    ? `Copied room code ${roomCode}.`
    : `Could not copy ${roomCode}.`;
  flightState.roomStatusTone = copied ? "success" : "error";
  playFeedbackSound(copied ? "confirm" : "error");
  flightState.partyPanelExpanded = true;
  updatePartyPanel();
}

async function copyPartyCode() {
  const partyCode =
    typeof flightState.partyCode === "string" && flightState.partyCode.length > 0
      ? flightState.partyCode
      : "";
  if (!partyCode) {
    flightState.partyStatusText = "No party code to copy.";
    flightState.partyStatusTone = "error";
    updatePartyPanel();
    return;
  }

  const copied = await copyTextToClipboard(partyCode);
  flightState.partyStatusText = copied
    ? `Copied party code ${partyCode}.`
    : `Could not copy party code ${partyCode}.`;
  flightState.partyStatusTone = copied ? "success" : "error";
  playFeedbackSound(copied ? "confirm" : "error");
  flightState.partyPanelExpanded = true;
  updatePartyPanel();
}

window.addEventListener(
  "pointerdown",
  () => {
    void ensureAudioUnlocked();
  },
  { capture: true }
);

window.addEventListener(
  "keydown",
  () => {
    void ensureAudioUnlocked();
  },
  { capture: true }
);

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const button = target.closest("button");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }
  void ensureAudioUnlocked().then((ready) => {
    if (ready) {
      playUiSound(buttonSoundKind(button.textContent));
    }
  });
});

document.addEventListener("visibilitychange", () => {
  setAudioHidden(document.hidden);
  if (document.hidden) {
    clearMovementInputs();
  }
});

createPartyButton.addEventListener("click", () => {
  sendPartyCreate();
});

joinPartyButton.addEventListener("click", () => {
  sendPartyJoin();
});

createRoomButton.addEventListener("click", () => {
  sendRoomCreate();
});

joinRoomButton.addEventListener("click", () => {
  sendRoomJoin();
});

publicRoomButton.addEventListener("click", () => {
  sendReturnToPublicRoom();
});

copyRoomButton.addEventListener("click", () => {
  void copyRoomCode();
});

copyPartyButton.addEventListener("click", () => {
  void copyPartyCode();
});

careerPanel.addEventListener("pointerdown", () => {
  careerState.isInteracting = true;
});

window.addEventListener("pointerup", () => {
  if (!careerState.isInteracting) {
    return;
  }
  careerState.isInteracting = false;
});

window.addEventListener("pointercancel", () => {
  if (!careerState.isInteracting) {
    return;
  }
  careerState.isInteracting = false;
});

joinPartyInput.addEventListener("input", () => {
  joinPartyInput.value = joinPartyInput.value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);
});

joinRoomInput.addEventListener("input", () => {
  joinRoomInput.value = joinRoomInput.value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);
});

joinPartyInput.addEventListener("focus", () => {
  clearMovementInputs();
});

joinRoomInput.addEventListener("focus", () => {
  clearMovementInputs();
});

resumeModeButton.addEventListener("click", () => {
  setAuthMode("resume");
  setLaunchStatus(
    authState.sessionToken
      ? `Ready to resume ${authState.username}.`
      : "Saved session not available.",
    authState.sessionToken ? "neutral" : "error"
  );
});

loginModeButton.addEventListener("click", () => {
  setAuthMode("login");
  setLaunchStatus("Enter account password to sign in.", "neutral");
});

resetModeButton.addEventListener("click", () => {
  setAuthMode("reset");
  setLaunchStatus("Choose a new password for this account.", "neutral");
});

registerModeButton.addEventListener("click", () => {
  setAuthMode("register");
  setLaunchStatus("Create a persistent account for this pilot.", "neutral");
});

signOutButton.addEventListener("click", () => {
  forgetSavedAccount();
});

togglePasswordVisibilityButton.addEventListener("click", () => {
  const nextVisible = accountPasswordInput.type !== "text";
  setPasswordVisibility(nextVisible);
});

accountUsernameInput.addEventListener("focus", () => {
  handleAuthFieldFocus();
});

accountUsernameInput.addEventListener("input", () => {
  handleAccountTypingSound();
  accountUsernameInput.value = sanitizeAccountUsernameDraft(accountUsernameInput.value);
  authState.username = accountUsernameInput.value;
  if (authState.mode === "resume" && authState.username !== preferredAuth.username) {
    setAuthMode("login");
  }
  persistAuthState();
});

accountUsernameInput.addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.key === "Enter") {
    event.preventDefault();
    launchSession();
  }
});

accountPasswordInput.addEventListener("focus", () => {
  handleAuthFieldFocus();
});

accountPasswordInput.addEventListener("input", () => {
  handleAccountTypingSound();
});

accountPasswordInput.addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.key === "Enter") {
    event.preventDefault();
    launchSession();
  }
});

accountConfirmInput.addEventListener("focus", () => {
  handleAuthFieldFocus();
});

accountConfirmInput.addEventListener("input", () => {
  handleAccountTypingSound();
});

accountConfirmInput.addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.key === "Enter") {
    event.preventDefault();
    launchSession();
  }
});

generatePasswordButton.addEventListener("click", () => {
  const generated = generateStrongPassword();
  accountPasswordInput.value = generated;
  accountConfirmInput.value = generated;
  setAuthMode(authState.mode === "reset" ? "reset" : "register");
  accountHint.textContent = localizeRuntimeText(
    "Generated a strong password. Store it safely before launch."
  );
  setLaunchStatus("Strong password generated and ready to use.", "success");
  void ensureAudioUnlocked().then((ready) => {
    if (ready) {
      playUiSound("confirm");
    }
  });
  void copyTextToClipboard(generated).then((copied) => {
    if (copied) {
      setLaunchStatus("Strong password generated and copied to clipboard.", "success");
    }
  });
});

joinPartyInput.addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.key === "Enter") {
    event.preventDefault();
    sendPartyJoin();
  }
});

joinRoomInput.addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.key === "Enter") {
    event.preventDefault();
    sendRoomJoin();
  }
});

profileNameInput.addEventListener("focus", () => {
  clearMovementInputs();
});

profileNameInput.addEventListener("input", () => {
  void ensureAudioUnlocked().then((ready) => {
    if (ready) {
      playTypingSound();
    }
  });
  profileNameInput.value = sanitizeProfileNameDraft(profileNameInput.value);
  localProfile.name = profileNameInput.value;
  persistProfile(localProfile);
  applyShipProfile(
    ship,
    normalizeShipId(profileShipSelect.value),
    localProfile.name,
    "self",
    {
      level: careerState.profile.level,
      badgeTier: careerState.profile.badgeTier
    }
  );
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
  void ensureAudioUnlocked().then((ready) => {
    if (ready) {
      playUiSound("click");
    }
  });
  localProfile.shipId = normalizeShipId(profileShipSelect.value);
  profileShipSelect.value = localProfile.shipId;
  persistProfile(localProfile);
  applyShipProfile(ship, localProfile.shipId, localProfile.name, "self", {
    level: careerState.profile.level,
    badgeTier: careerState.profile.badgeTier
  });
});

launchButton.addEventListener("click", () => {
  launchSession();
});

hangarButton.addEventListener("click", () => {
  returnToHangar("Choose your pilot and relaunch when ready.");
});

partyToggleButton.addEventListener("click", () => {
  flightState.partyPanelExpanded = !flightState.partyPanelExpanded;
  updatePartyPanel();
});

careerToggleButton.addEventListener("click", () => {
  careerState.panelExpanded = !careerState.panelExpanded;
  persistCareerUi();
  updateCareerPanel();
  updatePlayersPanel();
});

partyCollapseButton.addEventListener("click", () => {
  flightState.partyPanelExpanded = false;
  updatePartyPanel();
});

settingsToggleButton.addEventListener("click", () => {
  if (
    document.pointerLockElement === renderer.domElement &&
    typeof document.exitPointerLock === "function"
  ) {
    document.exitPointerLock();
  }
  settingsState.panelExpanded = !settingsState.panelExpanded;
  settingsState.rebindingAction = null;
  persistSettingsState();
  updateSettingsPanel();
});

languageToggleButton.addEventListener("click", () => {
  languageState.panelExpanded = !languageState.panelExpanded;
  updateLanguageUi();
});

document.addEventListener("pointerdown", (event) => {
  if (isInteractiveUiTarget(event.target)) {
    clearMovementInputs();
  }
  if (!languageState.panelExpanded) {
    return;
  }
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  if (target === languageToggleButton || languageToggleButton.contains(target)) {
    return;
  }
  if (target === languagePanel || languagePanel.contains(target)) {
    return;
  }
  languageState.panelExpanded = false;
  updateLanguageUi();
});

controlModeButton.addEventListener("click", () => {
  setFlightControlMode(
    controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE
      ? FLIGHT_CONTROL_MODE_KEYS
      : FLIGHT_CONTROL_MODE_MOUSE
  );
});

updatePartyPanel();
updateCareerPanel();
updateSettingsPanel();
updateControlModeUi();
updateLocalizedUi();

window.addEventListener("keydown", (event) => {
  if (handleSettingsRebind(event)) {
    return;
  }
  if (event.metaKey || event.ctrlKey) {
    clearMovementInputs();
    return;
  }
  if (isTextInputFocused()) {
    return;
  }
  const boundAction = settingsState.bindingCodeMap[event.code] || null;
  if (boundAction === "toggleFlightMode") {
    event.preventDefault();
    setFlightControlMode(
      controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE
        ? FLIGHT_CONTROL_MODE_KEYS
        : FLIGHT_CONTROL_MODE_MOUSE
    );
    return;
  }
  if (event.code === "Escape" && controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE) {
    event.preventDefault();
    if (
      document.pointerLockElement === renderer.domElement &&
      typeof document.exitPointerLock === "function"
    ) {
      document.exitPointerLock();
    }
    setFlightControlMode(FLIGHT_CONTROL_MODE_KEYS);
    setLaunchStatus("Mouse flight released. Keyboard flight active.", "neutral");
    return;
  }
  if (boundAction === "fire") {
    event.preventDefault();
    sendFire();
    return;
  }
  if (!boundAction || !Object.prototype.hasOwnProperty.call(physicalPressed, boundAction)) {
    return;
  }

  event.preventDefault();
  if (physicalPressed[boundAction] === true) {
    return;
  }

  physicalPressed[boundAction] = true;
  if (recomputeInputState()) {
    sendInputState();
  }
});

window.addEventListener("keyup", (event) => {
  if (event.key === "Meta" || event.key === "Control") {
    clearMovementInputs();
    return;
  }
  if (settingsState.rebindingAction) {
    event.preventDefault();
    return;
  }
  if (isTextInputFocused()) {
    return;
  }
  const boundAction = settingsState.bindingCodeMap[event.code] || null;
  if (!boundAction || !Object.prototype.hasOwnProperty.call(physicalPressed, boundAction)) {
    return;
  }

  event.preventDefault();
  if (physicalPressed[boundAction] === false) {
    return;
  }

  physicalPressed[boundAction] = false;
  if (recomputeInputState()) {
    sendInputState();
  }
});

window.addEventListener("blur", () => {
  let changed = false;
  for (let i = 0; i < controlKeyActions.length; i += 1) {
    const actionId = controlKeyActions[i];
    if (physicalPressed[actionId] === false) {
      continue;
    }

    physicalPressed[actionId] = false;
    changed = true;
  }

  if (changed && recomputeInputState()) {
    sendInputState();
  }
});

renderer.domElement.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || flightState.preflightVisible) {
    return;
  }
  if (controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE) {
    if (!mouseLookState.pointerLocked) {
      requestMouseFlightPointerLock();
      applyMouseFlightPointer(event.clientX, event.clientY);
      return;
    }
    applyMouseFlightDelta(event.movementX || 0, event.movementY || 0);
  }
  sendFire();
});

renderer.domElement.addEventListener("pointermove", (event) => {
  if (controlState.flightMode !== FLIGHT_CONTROL_MODE_MOUSE) {
    return;
  }
  if (mouseLookState.pointerLocked) {
    applyMouseFlightDelta(event.movementX || 0, event.movementY || 0);
    return;
  }
  applyMouseFlightPointer(event.clientX, event.clientY);
});

renderer.domElement.addEventListener("pointerleave", () => {
  if (
    controlState.flightMode !== FLIGHT_CONTROL_MODE_MOUSE ||
    mouseLookState.pointerLocked
  ) {
    return;
  }
  clearMouseFlightState();
  if (recomputeInputState()) {
    inputStreamAccumulatorMs = INPUT_STREAM_INTERVAL_MS;
  }
});

document.addEventListener("pointerlockchange", () => {
  const locked = document.pointerLockElement === renderer.domElement;
  mouseLookState.pointerLocked = locked;
  if (!locked) {
    clearMouseFlightState();
    if (recomputeInputState()) {
      inputStreamAccumulatorMs = INPUT_STREAM_INTERVAL_MS;
    }
    if (
      controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE &&
      !flightState.preflightVisible
    ) {
      controlState.flightMode = FLIGHT_CONTROL_MODE_KEYS;
      persistControlState(controlState, settingsState);
      updateControlModeUi();
      setLaunchStatus("Mouse flight released. Keyboard flight active.", "neutral");
    }
  }
  updateControlModeUi();
});

showPreflight();
applyPreflightSelection();

const clock = new THREE.Clock();

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const nowMs = Date.now();
  const timelineNowMs = performance.now();
  if (updateMouseFlightSteering(dt)) {
    inputStreamAccumulatorMs = INPUT_STREAM_INTERVAL_MS;
  }
  advanceLocalPrediction(dt);
  updateInputStreaming(dt);
  syncLocalShipVisual(false, dt);
  applyRemotePlayersInterpolation(timelineNowMs, dt);

  shipForwardVector.copy(localForward).applyQuaternion(ship.quaternion).normalize();
  shipUpVector.copy(LOCAL_UP_AXIS).applyQuaternion(ship.quaternion).normalize();

  const cameraSnapAngle =
    controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE
      ? CAMERA_MOUSE_SNAP_ANGLE
      : CAMERA_ORIENTATION_SNAP_ANGLE;
  if (controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE) {
    cameraDesiredForward.copy(shipForwardVector);
    const referenceVelocity = serverVelocity.lengthSq() > 0.25 ? serverVelocity : predictedState.vel;
    if (referenceVelocity.lengthSq() > 4) {
      cameraVelocityDirection.copy(referenceVelocity).normalize();
      const velocityBlend = THREE.MathUtils.clamp(referenceVelocity.length() / 24, 0.35, 0.78);
      cameraDesiredForward.lerp(cameraVelocityDirection, velocityBlend).normalize();
    }
    // Space camera should not recover toward a world "up" when crossing verticals.
    // Build the camera frame from ship-up projected onto the plane orthogonal to desired forward.
    cameraReferenceUp.copy(shipUpVector);
    if (Math.abs(cameraDesiredForward.dot(cameraReferenceUp)) > 0.995) {
      cameraReferenceUp
        .set(0, 1, 0)
        .applyQuaternion(cameraFollowQuaternion)
        .normalize();
    }
    cameraDesiredRight
      .crossVectors(cameraDesiredForward, cameraReferenceUp)
      .normalize();
    if (cameraDesiredRight.lengthSq() < 1e-6) {
      cameraDesiredRight.set(1, 0, 0).applyQuaternion(cameraFollowQuaternion).normalize();
    }
    cameraDesiredUp
      .crossVectors(cameraDesiredRight, cameraDesiredForward)
      .normalize();
    cameraLookMatrix.lookAt(cameraOrigin, cameraDesiredForward, cameraDesiredUp);
    cameraDesiredQuaternion.setFromRotationMatrix(cameraLookMatrix);
  } else {
    cameraDesiredQuaternion.copy(ship.quaternion);
  }
  if (
    !controlState.cameraOrientationInitialized ||
    cameraFollowQuaternion.angleTo(cameraDesiredQuaternion) > cameraSnapAngle
  ) {
    cameraFollowQuaternion.copy(cameraDesiredQuaternion);
    controlState.cameraOrientationInitialized = true;
  } else {
    const cameraLookDamping =
      controlState.flightMode === FLIGHT_CONTROL_MODE_MOUSE
        ? CAMERA_MOUSE_LOOK_DAMPING
        : CAMERA_LOOK_DAMPING;
    cameraFollowQuaternion.slerp(
      cameraDesiredQuaternion,
      1 - Math.exp(-cameraLookDamping * dt)
    );
  }

  forwardVector.copy(localForward).applyQuaternion(cameraFollowQuaternion).normalize();
  cameraUpVector.copy(LOCAL_UP_AXIS).applyQuaternion(cameraFollowQuaternion).normalize();

  cameraOffset.set(0, 2.8, 8.2).applyQuaternion(cameraFollowQuaternion);
  cameraTargetPosition.copy(ship.position).add(cameraOffset);
  camera.position.lerp(cameraTargetPosition, 1 - Math.exp(-6.5 * dt));
  cameraLookTarget.copy(ship.position).addScaledVector(forwardVector, CAMERA_LOOK_DISTANCE);
  camera.up.copy(cameraUpVector);
  camera.lookAt(cameraLookTarget);
  updateMouseAimMarker();

  stationBeacon.scale.setScalar(0.96 + 0.04 * Math.sin(nowMs * 0.004));
  stationGlow.material.opacity = 0.05 + 0.03 * (0.5 + 0.5 * Math.sin(nowMs * 0.0032));
  depositZone.material.opacity = 0.26 + 0.12 * Math.sin(nowMs * 0.004);
  updateBaseVisuals(nowMs);
  updateBonusVisuals(nowMs, dt);
  updateResourceVisuals(nowMs, dt);
  updateAsteroidVisuals(nowMs, dt);
  updateProjectileVisuals(nowMs);
  updateEffectPickupVisuals(nowMs, dt);
  updateHotspotVisuals(nowMs);
  updateAnomalyVisual(nowMs);
  updateCometVisual(nowMs, dt);
  updateMagnetRangeIndicator(nowMs);
  updateMusicPlayback(nowMs);
  updateEngineHum();

  updateStarLayers(camera.position);
  updateNearFieldStars(dt);
  updateHomeMarker();
  updateMissionMarker();
  updateHud();
  updatePlayersPanel();
  flushCareerPanelIfNeeded();
  updateScanner();
  updateImpactOverlay();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
