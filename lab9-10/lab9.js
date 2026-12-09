
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcccccc);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(7, 6, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = true;
renderer.toneMapping = THREE.NoToneMapping;
document.body.appendChild(renderer.domElement);


const controls = new OrbitControls(camera, renderer.domElement);

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: 0x453e3e, side: THREE.DoubleSide })
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x9a4f4f, roughness: 0.35 })
);
sphere.castShadow = true;
sphere.receiveShadow = true;
sphere.position.set(-3, 1.3, 0);

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({ color: 0x60382f, roughness: 0.5 })
);
cube.castShadow = true;
cube.receiveShadow = true;
cube.position.set(0, 1.3, 1);

const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.8, 0.3, 120, 16),
    new THREE.MeshStandardMaterial({ color: 0xe9e14b, roughness: 0.4 })
);
torus.castShadow = true;
torus.receiveShadow = true;
torus.position.set(3, 1.5, 0);

scene.add(sphere, cube, torus);


const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 2);
dirLight.castShadow = true;
dirLight.position.set(6, 9, 5);
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
dirLight.shadow.bias = -0.0001;
scene.add(dirLight);

const pointLight = new THREE.PointLight(0xff0000, 7);
pointLight.position.set(-4, 2, 2);
scene.add(pointLight);

const pointHelper = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 8),
    new THREE.MeshStandardMaterial({ color: 0xff8844 })
);
scene.add(pointHelper);


const spotLight = new THREE.SpotLight(0x0000ff, 100);
spotLight.position.set(-6, 8, -4);
spotLight.angle = Math.PI / 6;
spotLight.penumbra = 0.2;
spotLight.castShadow = true;
spotLight.shadow.mapSize.width = 1024;
spotLight.shadow.mapSize.height = 1024;
spotLight.shadow.bias = -0.0001;
spotLight.target.position.set(0, 0, 0);
scene.add(spotLight);
scene.add(spotLight.target);

const spotHelper = new THREE.CameraHelper(spotLight.shadow.camera);
scene.add(spotHelper);


const geo = new THREE.SphereGeometry(1, 24, 16);

const flatSphere = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
        color: 0x3ecf8e,
        flatShading: true
    })
);
flatSphere.castShadow = true;
flatSphere.receiveShadow = true;
flatSphere.position.set(-3, 1, 4);

const lamberSphere = new THREE.Mesh(
    geo,
    new THREE.MeshLambertMaterial({ color: 0x3ecf8e })
);
lamberSphere.castShadow = true;
lamberSphere.receiveShadow = true;
lamberSphere.position.set(0, 1, 4);

const phongSphere = new THREE.Mesh(
    geo,
    new THREE.MeshPhongMaterial({
        color: 0x3ecf8e,
        specular: 0xffffff,
        shininess: 60
    })
);
phongSphere.castShadow = true;
phongSphere.receiveShadow = true;
phongSphere.position.set(3, 1, 4);

scene.add(flatSphere, lamberSphere, phongSphere);


// Light controls

const panel = document.createElement('div');

panel.style.position = 'absolute';
panel.style.top = '10px';
panel.style.left = '10px';
panel.style.padding = '12px';
panel.style.background = 'rgba(255,255,255,0.9)';
panel.style.color = 'black';
panel.style.fontFamily = 'Arial';
panel.style.fontSize = '13px';
panel.style.width = '220px';
panel.style.maxHeight = '90vh';
panel.style.overflowY = 'auto';

panel.innerHTML = `
    <h3>Studio Lights</h3>

    <h4>Ambient Light</h4>
    <label>Intensity</label>
    <input type="range" id="ambientIntensity" min="0" max="2" step="0.1" value="0.5">

    <h4>Directional Light</h4>
    <label>Intensity</label>
    <input type="range" id="dirIntensity" min="0" max="5" step="0.1" value="2">
    <label>Position X</label>
    <input type="range" id="dirX" min="-10" max="10" step="0.5" value="6">
    <label>Position Y</label>
    <input type="range" id="dirY" min="1" max="15" step="0.5" value="9">
    <label>Position Z</label>
    <input type="range" id="dirZ" min="-10" max="10" step="0.5" value="5">

    <h4>Point Light</h4>
    <label>Intensity</label>
    <input type="range" id="pointIntensity" min="0" max="20" step="0.5" value="7">
    <label>Position X</label>
    <input type="range" id="pointX" min="-10" max="10" step="0.5" value="-4">
    <label>Position Y</label>
    <input type="range" id="pointY" min="0" max="10" step="0.5" value="2">
    <label>Position Z</label>
    <input type="range" id="pointZ" min="-10" max="10" step="0.5" value="2">

    <h4>Spot Light</h4>
    <label>Intensity</label>
    <input type="range" id="spotIntensity" min="0" max="150" step="1" value="100">
    <label>Cone Angle</label>
    <input type="range" id="spotAngle" min="5" max="60" step="1" value="30">
`;

document.body.appendChild(panel);


// Update lights from the controls

document.getElementById('ambientIntensity').oninput = (e) => {
    ambientLight.intensity = Number(e.target.value);
};

document.getElementById('dirIntensity').oninput = (e) => {
    dirLight.intensity = Number(e.target.value);
};

document.getElementById('dirX').oninput = (e) => {
    dirLight.position.x = Number(e.target.value);
};

document.getElementById('dirY').oninput = (e) => {
    dirLight.position.y = Number(e.target.value);
};

document.getElementById('dirZ').oninput = (e) => {
    dirLight.position.z = Number(e.target.value);
};

document.getElementById('pointIntensity').oninput = (e) => {
    pointLight.intensity = Number(e.target.value);
};

document.getElementById('pointX').oninput = (e) => {
    pointLight.position.x = Number(e.target.value);
};

document.getElementById('pointY').oninput = (e) => {
    pointLight.position.y = Number(e.target.value);
};

document.getElementById('pointZ').oninput = (e) => {
    pointLight.position.z = Number(e.target.value);
};

document.getElementById('spotIntensity').oninput = (e) => {
    spotLight.intensity = Number(e.target.value);
};

document.getElementById('spotAngle').oninput = (e) => {
    spotLight.angle = THREE.MathUtils.degToRad(Number(e.target.value));
};


// Animation

function animate() {
    requestAnimationFrame(animate);

    controls.update();

    pointHelper.position.copy(pointLight.position);

    spotHelper.update();

    renderer.render(scene, camera);
}

animate();


window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});
