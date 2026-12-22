import * as THREE from "three";

import { createWebGLRenderer } from "../../three-setup";

export const createRenderer: (
  canvas: HTMLCanvasElement,
) => THREE.WebGLRenderer = (canvas: HTMLCanvasElement) => {
  return createWebGLRenderer({ alpha: true, canvas });
};
