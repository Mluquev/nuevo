import * as THREE from 'three';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const scene = new THREE.Scene();
//scene.background = new THREE.Color(0x87ceeb); // Cielo azul

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 8;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);

// Iluminación
const ambientLight = new THREE.AmbientLight(0xFFD900, 0.6);
//scene.add(ambientLight);

const pointLight = new THREE.PointLight( 0xC9A8FF, 100, );
pointLight.position.set( 5, 5, 5 );
scene.add( pointLight );
const sphereSize = 3;
const pointLightHelper = new THREE.PointLightHelper( pointLight, sphereSize );
scene.add( pointLightHelper );

const spotLight = new THREE.SpotLight( 0x00FFE6, 200);
spotLight.position.set( 20, 20, 20 );
scene.add( spotLight );
const spotLightHelper = new THREE.SpotLightHelper( spotLight );
scene.add( spotLightHelper );

// Cubo simple que reemplaza la rosa voxelizada
const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshPhongMaterial({ color: 0x00A6FF, shininess: 100 })
);
scene.add(cube);
cube.position.x=5;
const cube1 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshPhongMaterial({ color: 0xFF78D4, shininess: 100 })
);
scene.add(cube1);



cube.castShadow = true;
cube.receiveShadow = true;
scene.add(cube);

// Animar rotación del cubo
function animate(time) {
    controls.update();
  cube.rotation.x = Math.sin(time / 600) * 0.3;
  cube.rotation.y = time / 600;
   cube1.rotation.x = Math.sin(time / 600) * 0.3;
  cube1.rotation.y = time / 600;

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// Ajustar al redimensionar ventana
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

console.log("hola")