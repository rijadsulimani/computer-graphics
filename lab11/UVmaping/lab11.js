
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


const loader = new THREE.TextureLoader();
const texture = loader.load('dice_unwrap.png');

const geometry = new THREE.BoxGeometry(1,1,1);

// homework
const UVs = [
    // +X (pink - 2)
    0.5, 0.66, 0.75, 0.66,
    0.5, 0.33, 0.75, 0.33,

    // -X (green - 4)
    0.0, 0.66, 0.25, 0.66,
    0.0, 0.33, 0.25, 0.33,

    // +Y (blue - 6)
    0.25, 1.0, 0.5, 1.0,
    0.25, 0.66, 0.5, 0.66,

    // -Y (red - 5)
    0.25, 0.33, 0.5, 0.33,
    0.25, 0.0, 0.5, 0.0,

    // +Z (purple - 3)
    0.25, 0.66, 0.5, 0.66,
    0.25, 0.33, 0.5, 0.33,

    // -Z (white - 1)
    0.75, 0.66, 1.0, 0.66,
    0.75, 0.33, 1.0, 0.33
];

geometry.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2));

const material = new THREE.MeshBasicMaterial({map: texture});
const cube = new THREE.Mesh(geometry,material);
scene.add(cube);

const controls = new OrbitControls(camera, renderer.domElement);

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();
