
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import GUI from 'three/addons/libs/lil-gui.module.min.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcccccc);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.5,
    100
);
camera.position.set(0, 4, 10);

const renderer = new THREE.WebGLRenderer({
    antialias: true
    // logarithmicDepthBuffer: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Grid floor
const grid = new THREE.GridHelper(100, 30);
grid.position.y = 0;
scene.add(grid);

// Orbit controls
const control = new OrbitControls(camera, renderer.domElement);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

const directionalLight = new THREE.DirectionalLight(0xffffff, 2.5);
directionalLight.position.set(5, 8, 4);
scene.add(directionalLight);

// Cubes
const colors = [
    0x00ff00,
    0xffff00,
    0x8000ff,
    0xff8800
];

for (let i = 0; i < 4; i++) {
    const cube = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 1.5, 1.5),
        new THREE.MeshStandardMaterial({ color: colors[i] })
    );

    cube.position.set((i - 1.5) * 2, 0.75, -i * 3);
    scene.add(cube);
}

// Two almost overlapping vertical planes
const planeA = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 6),
    new THREE.MeshStandardMaterial({
        color: 0xff0000,
        side: THREE.DoubleSide
    })
);

const planeB = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 6),
    new THREE.MeshStandardMaterial({
        color: 0x0000ff,
        side: THREE.DoubleSide
    })
);

planeA.position.set(0, 3, -8);
planeB.position.set(0, 3, -8.001);

scene.add(planeA, planeB);

// Depth material
const depthMaterial = new THREE.MeshDepthMaterial();
scene.overrideMaterial = depthMaterial;

// GUI settings
const settings = {
    near: camera.near,
    far: camera.far,
    depth: true
};

// Apply camera values
function applyPlane() {
    camera.near = settings.near;
    camera.far = settings.far;
    camera.updateProjectionMatrix();
}

// GUI
const gui = new GUI();

gui.add(settings, 'near', 0.01, 10, 0.01).onChange(() => {
    applyPlane();
});

gui.add(settings, 'far', 10, 10000, 1).onChange(() => {
    applyPlane();
});

gui.add(settings, 'depth').onChange((value) => {
    scene.overrideMaterial = value ? depthMaterial : null;
});

function animate() {
    requestAnimationFrame(animate);

    control.update();
    renderer.render(scene, camera);
}

animate();
