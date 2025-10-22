import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100)
camera.position.set(3, 3, 5)
scene.add(camera)

const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
document.body.appendChild(renderer.domElement)

const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true

// Material
const material = new THREE.MeshStandardMaterial({ metalness: 0.7, roughness: 0.2 })

// Objects
const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), material)
sphere.castShadow = true
sphere.position.y = 0.5
scene.add(sphere)

const plane = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), material)
plane.rotation.x = -Math.PI * 0.5
plane.receiveShadow = true
scene.add(plane)

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.4)
directionalLight.position.set(2, 2, -1)
directionalLight.castShadow = true
directionalLight.shadow.mapSize.width = 1024
directionalLight.shadow.mapSize.height = 1024
directionalLight.shadow.camera.near = 1
directionalLight.shadow.camera.far = 6
scene.add(directionalLight)

const spotLight = new THREE.SpotLight(0xffffff, 0.4, 10, Math.PI * 0.3)
spotLight.castShadow = true
spotLight.position.set(0, 2, 2)
scene.add(spotLight, spotLight.target)

const pointLight = new THREE.PointLight(0xffffff, 0.3)
pointLight.position.set(-1, 1, 0)
pointLight.castShadow = true
scene.add(pointLight)

// Helpers
/*scene.add(
  new THREE.CameraHelper(directionalLight.shadow.camera),
  new THREE.CameraHelper(spotLight.shadow.camera),
  new THREE.CameraHelper(pointLight.shadow.camera)
)*/

// Animation
const clock = new THREE.Clock()
function animate() {
  const elapsed = clock.getElapsedTime()
  sphere.position.x = Math.cos(elapsed) * 1.5
  sphere.position.z = Math.sin(elapsed) * 1.5
  sphere.position.y = Math.abs(Math.sin(elapsed * 3))
  controls.update()
  renderer.render(scene, camera)
  requestAnimationFrame(animate)
}
animate()
