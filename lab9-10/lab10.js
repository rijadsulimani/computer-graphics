
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcccccc);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / 2 / window.innerHeight,
    0.1,
    100
);

camera.position.set(7, 6, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.autoClear = false;
document.body.appendChild(renderer.domElement);


const controls = new OrbitControls(camera, renderer.domElement);

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({ color: 0x453e3e, side: THREE.DoubleSide })
);

ground.rotation.x = -Math.PI / 2;
scene.add(ground);

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x9a4f4f, roughness: 0.35 })
);
sphere.position.set(-3, 1.3, 0);

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({ color: 0x60382f, roughness: 0.5 })
);
cube.position.set(0, 1.3, 1);

const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.8, 0.3, 120, 16),
    new THREE.MeshStandardMaterial({ color: 0xe9e14b, roughness: 0.4 })
);
torus.position.set(3, 1.5, 0);

scene.add(sphere, cube, torus);


// Two PointLights

const light1 = new THREE.PointLight(0xffffff, 80);
light1.position.set(-2, 4, 2);
scene.add(light1);

const light2 = new THREE.PointLight(0xffffff, 80);
light2.position.set(2, 4, 2);
scene.add(light2);


const pointHelper = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 8),
    new THREE.MeshStandardMaterial({ color: 0xff8844 })
);
pointHelper.position.copy(light1.position);
scene.add(pointHelper);

const pointHelper2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 8),
    new THREE.MeshStandardMaterial({ color: 0x4488ff })
);
pointHelper2.position.copy(light2.position);
scene.add(pointHelper2);


// HSV material

const hsvSphere = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0xff0000, roughness: 0.3 })
);
hsvSphere.position.set(0, 2, -4);
scene.add(hsvSphere);


// HSV to RGB conversion

function HSVtoRGB(h, s, v) {

    let r, g, b;

    let i = Math.floor(h * 6);
    let f = h * 6 - i;

    let p = v * (1 - s);
    let q = v * (1 - f * s);
    let t = v * (1 - (1 - f) * s);

    switch (i % 6) {

        case 0:
            r = v;
            g = t;
            b = p;
            break;

        case 1:
            r = q;
            g = v;
            b = p;
            break;

        case 2:
            r = p;
            g = v;
            b = t;
            break;

        case 3:
            r = p;
            g = q;
            b = v;
            break;

        case 4:
            r = t;
            g = p;
            b = v;
            break;

        case 5:
            r = v;
            g = p;
            b = q;
            break;
    }

    return new THREE.Color(r, g, b);
}


// Controls panel

const panel = document.createElement('div');

panel.style.position = 'absolute';
panel.style.top = '10px';
panel.style.left = '10px';
panel.style.padding = '12px';
panel.style.background = 'rgba(255,255,255,0.9)';
panel.style.color = 'black';
panel.style.fontFamily = 'Arial';
panel.style.fontSize = '13px';
panel.style.width = '230px';
panel.style.maxHeight = '90vh';
panel.style.overflowY = 'auto';

panel.innerHTML = `
    <h3>Color Management</h3>

    <label>
        <input type="checkbox" id="colorManagement" checked>
        Enable Color Management
    </label>

    <h3>Tone Mapping</h3>

    <label>Tone Mapping</label>
    <select id="toneMapping">
        <option value="none">No Tone Mapping</option>
        <option value="reinhard">Reinhard</option>
        <option value="aces">ACES Filmic</option>
    </select>

    <br><br>

    <label>Exposure</label>
    <input type="range" id="exposure" min="0.1" max="3" step="0.1" value="1">

    <h3>Light Intensity</h3>

    <label>Light 1</label>
    <input type="range" id="light1Intensity" min="0" max="150" step="1" value="80">

    <label>Light 2</label>
    <input type="range" id="light2Intensity" min="0" max="150" step="1" value="80">

    <h3>HSV Color Picker</h3>

    <label>Hue (H)</label>
    <input type="range" id="hue" min="0" max="360" step="1" value="0">

    <label>Saturation (S)</label>
    <input type="range" id="saturation" min="0" max="100" step="1" value="100">

    <label>Value (V)</label>
    <input type="range" id="value" min="0" max="100" step="1" value="100">
`;

document.body.appendChild(panel);


// Color Management control

document.getElementById('colorManagement').onchange = (e) => {
    THREE.ColorManagement.enabled = e.target.checked;
};


// Tone Mapping control

document.getElementById('toneMapping').onchange = (e) => {

    if (e.target.value === 'none') {
        renderer.toneMapping = THREE.NoToneMapping;
    }

    if (e.target.value === 'reinhard') {
        renderer.toneMapping = THREE.ReinhardToneMapping;
    }

    if (e.target.value === 'aces') {
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
    }
};


// Exposure control

document.getElementById('exposure').oninput = (e) => {
    renderer.toneMappingExposure = Number(e.target.value);
};


// Light intensity controls

document.getElementById('light1Intensity').oninput = (e) => {
    light1.intensity = Number(e.target.value);
};

document.getElementById('light2Intensity').oninput = (e) => {
    light2.intensity = Number(e.target.value);
};


// HSV controls

function updateHSV() {

    const h = Number(document.getElementById('hue').value) / 360;
    const s = Number(document.getElementById('saturation').value) / 100;
    const v = Number(document.getElementById('value').value) / 100;

    const color = HSVtoRGB(h, s, v);

    hsvSphere.material.color.copy(color);
}

document.getElementById('hue').oninput = updateHSV;
document.getElementById('saturation').oninput = updateHSV;
document.getElementById('value').oninput = updateHSV;


// Animation and color space comparison

function animate() {

    requestAnimationFrame(animate);

    controls.update();

    pointHelper.position.copy(light1.position);
    pointHelper2.position.copy(light2.position);

    const width = window.innerWidth;
    const height = window.innerHeight;
    const halfWidth = Math.floor(width / 2);

    renderer.setScissorTest(true);
    renderer.clear();

    // Left side - sRGB

    renderer.setViewport(0, 0, halfWidth, height);
    renderer.setScissor(0, 0, halfWidth, height);

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.render(scene, camera);


    // Right side - Linear sRGB

    renderer.setViewport(halfWidth, 0, width - halfWidth, height);
    renderer.setScissor(halfWidth, 0, width - halfWidth, height);

    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

    renderer.render(scene, camera);

    renderer.setScissorTest(false);

    // Restore default color space

    renderer.outputColorSpace = THREE.SRGBColorSpace;
}

animate();


window.addEventListener('resize', () => {

    camera.aspect = (window.innerWidth / 2) / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});
