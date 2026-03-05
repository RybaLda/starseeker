import * as THREE from "three";

const appRoot = document.createElement("div");
appRoot.style.position = "fixed";
appRoot.style.inset = "0";
document.body.style.margin = "0";
document.body.style.background = "#000";
document.body.appendChild(appRoot);

const statusLabel = document.createElement("div");
statusLabel.textContent = "server: disconnected";
statusLabel.style.position = "fixed";
statusLabel.style.top = "12px";
statusLabel.style.left = "12px";
statusLabel.style.padding = "6px 10px";
statusLabel.style.fontFamily = "monospace";
statusLabel.style.fontSize = "12px";
statusLabel.style.color = "#d9f7ff";
statusLabel.style.background = "rgba(12, 23, 34, 0.7)";
statusLabel.style.border = "1px solid rgba(130, 182, 225, 0.45)";
statusLabel.style.borderRadius = "6px";
statusLabel.style.zIndex = "10";
document.body.appendChild(statusLabel);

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
  200
);
camera.position.set(0, 1.8, 6.5);

const light = new THREE.DirectionalLight(0xffffff, 1.2);
light.position.set(4, 7, 2);
scene.add(light);
scene.add(new THREE.AmbientLight(0x556677, 0.6));

const starCount = 800;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i += 1) {
  const index = i * 3;
  starPositions[index] = (Math.random() - 0.5) * 120;
  starPositions[index + 1] = (Math.random() - 0.5) * 120;
  starPositions[index + 2] = (Math.random() - 0.5) * 120;
}

const starsGeometry = new THREE.BufferGeometry();
starsGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(starPositions, 3)
);

const starsMaterial = new THREE.PointsMaterial({
  color: 0xb8e9ff,
  size: 0.18,
  sizeAttenuation: true
});
const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

const marker = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1, 0),
  new THREE.MeshStandardMaterial({
    color: 0x58c7ff,
    flatShading: true
  })
);
scene.add(marker);

const markerRing = new THREE.Mesh(
  new THREE.TorusGeometry(1.7, 0.06, 12, 36),
  new THREE.MeshStandardMaterial({
    color: 0x204f79,
    flatShading: true
  })
);
markerRing.rotation.x = Math.PI / 2;
scene.add(markerRing);

function updateServerStatus(connected) {
  if (connected) {
    statusLabel.textContent = "server: connected";
    statusLabel.style.color = "#8ff3c5";
    return;
  }

  statusLabel.textContent = "server: disconnected";
  statusLabel.style.color = "#ffd7d7";
}

let socket;

function connectToServer() {
  socket = new WebSocket("ws://localhost:8081");

  socket.addEventListener("open", () => {
    updateServerStatus(true);
  });

  socket.addEventListener("close", () => {
    updateServerStatus(false);
    window.setTimeout(connectToServer, 1500);
  });

  socket.addEventListener("error", () => {
    updateServerStatus(false);
  });
}

connectToServer();

function animate() {
  marker.rotation.y += 0.008;
  marker.rotation.x += 0.003;
  markerRing.rotation.z += 0.004;
  stars.rotation.y += 0.0002;
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

