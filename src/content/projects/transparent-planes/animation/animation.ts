import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export const animate = (
  cameraControls: OrbitControls,
  renderDirty: boolean,
  forceRender: () => void,
) => {
  cameraControls.update();

  if (renderDirty) forceRender();
};

export const forceRender = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
) => {
  renderer.render(scene, camera);
};
