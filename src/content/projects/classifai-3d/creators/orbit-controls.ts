import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export const createOrbitControls = (
  camera: THREE.Camera,
  canvas: HTMLCanvasElement,
  target: THREE.Vector3,
) => {
  const controls = new OrbitControls(camera, canvas.parentElement);

  controls.target = target;

  return controls;
};
