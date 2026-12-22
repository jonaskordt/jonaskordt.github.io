import * as THREE from "three";

/**
 * Sorts transparent objects by the distance of their origin to the camera.
 *
 * This was the default of three.js before it started to sort by the center of
 * the bounding spheres. All plane parts share the same origin, so the new
 * default would hide the artifacts "Default transparency" is meant to show.
 */
export const createTransparentSort = (camera: THREE.Camera) => {
  const origin = new THREE.Vector3();
  const getDepth = ({ object }: THREE.RenderItem) =>
    origin.setFromMatrixPosition(object.matrixWorld).project(camera).z;

  return (a: THREE.RenderItem, b: THREE.RenderItem) =>
    a.groupOrder - b.groupOrder ||
    a.renderOrder - b.renderOrder ||
    getDepth(b) - getDepth(a) ||
    a.id - b.id;
};
