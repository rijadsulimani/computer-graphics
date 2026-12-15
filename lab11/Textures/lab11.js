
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

scene.add(new THREE.AmbientLight(0x202020, 5));

const dirLight = new THREE.DirectionalLight(0xffffff, 3);
dirLight.position.set(5, 0, 5);
scene.add(dirLight);

const loader = new THREE.TextureLoader();
const earthTexture = loader.load('earth.jpg');
const boxTexture = loader.load('boxTexture.jpg');

const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
const earthMaterial = new THREE.MeshStandardMaterial({ map: earthTexture });

const earth = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(earth);

const boxGeometry = new THREE.BoxGeometry(1.5,1.5,1.5);
const boxMaterial = new THREE.MeshStandardMaterial({ map: boxTexture });

const box = new THREE.Mesh(boxGeometry,boxMaterial);
box.position.x = 3;
scene.add(box);

const controls = new OrbitControls(camera, renderer.domElement);

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();
