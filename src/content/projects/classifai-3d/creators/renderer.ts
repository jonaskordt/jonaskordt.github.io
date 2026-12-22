import { createWebGLRenderer } from "../../three-setup";

export const createRenderer = (canvas: HTMLCanvasElement) => {
  const renderer = createWebGLRenderer({ alpha: true, canvas });
  renderer.xr.enabled = true;
  return renderer;
};
