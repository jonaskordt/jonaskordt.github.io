import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { CanvasController } from "../canvas-controller";
import { createWebGLRenderer } from "../three-setup";
import { sphereDotsControls } from "./sphere-dots.controls";
import { SubdividedOctahedron } from "./subdivided-octahedron";

export class SphereDots extends CanvasController {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;

  private cameraControls: OrbitControls;

  private geometry = new THREE.BufferGeometry();
  private oct = new SubdividedOctahedron();

  private renderDirty = true;

  constructor(
    canvas: HTMLCanvasElement,
    onArActiveChange: (arActive: boolean) => void,
  ) {
    super(canvas, onArActiveChange);

    this.controls = sphereDotsControls(this);

    this.renderer = createWebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });

    this.camera = new THREE.PerspectiveCamera(
      30,
      canvas.width / canvas.height,
      0.01,
      1000,
    );
    this.camera.position.set(1.5, 2.5, 3);
    this.camera.lookAt(0, 0, 0);

    this.cameraControls = new OrbitControls(this.camera, this.canvas);
    this.cameraControls.addEventListener("change", this.render);

    const material = new THREE.PointsMaterial({
      color: "darkred",
      size: 0.02,
    });
    this.scene.add(new THREE.Points(this.geometry, material));

    this.setPointAmount(2048);

    this.renderer.setAnimationLoop(this.animate);
  }

  public dispose(): void {
    super.dispose();
    this.cameraControls.dispose();
    this.renderer.setAnimationLoop(null);
    this.renderer.dispose();
  }

  protected resizeCanvas(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;

    this.renderer.setSize(parent.clientWidth, parent.clientHeight);
    this.camera.aspect = this.canvas.width / this.canvas.height;
    this.camera.updateProjectionMatrix();
    this.forceRender();
  }

  private animate = () => {
    if (this.renderDirty) {
      this.forceRender();
    }
  };

  private render = () => {
    this.renderDirty = true;
  };

  private forceRender = () => {
    this.renderDirty = false;

    this.renderer.render(this.scene, this.camera);
  };

  public setPointAmount = (amount: number) => {
    const vertices: number[] = [];

    for (let i = 0; i < amount; i++) {
      const point = this.oct.getSubdivisionPoint(i);

      vertices.push(point.x, point.y, point.z);
    }

    this.geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3),
    );

    this.render();
  };
}
