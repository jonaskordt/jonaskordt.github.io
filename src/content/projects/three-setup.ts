import * as THREE from "three";

// The colors of all projects were picked without color management, which
// three.js enables by default since r152. Keep it off to preserve their look.
THREE.ColorManagement.enabled = false;

export const createWebGLRenderer = (
  parameters: THREE.WebGLRendererParameters,
) => {
  const renderer = new THREE.WebGLRenderer(parameters);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(window.devicePixelRatio);
  return renderer;
};

/**
 * Converts a light intensity from the legacy units, which three.js removed in
 * r165, to the current physical units.
 */
export const legacyIntensity = (intensity: number) => intensity * Math.PI;
