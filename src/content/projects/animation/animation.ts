import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { CanvasController } from "../canvas-controller";
import { createWebGLRenderer, legacyIntensity } from "../three-setup";
import { animationControls } from "./animation.controls";
import { cubeMap } from "./cubeMap";
import { RotatingMesh } from "./rotating-mesh";

// A decay of 0 keeps the intensity independent of the distance.
const createSpotLight = () =>
  new THREE.SpotLight(0xffffff, legacyIntensity(1), 0, Math.PI / 3, 0, 0);

export class Animation extends CanvasController {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;

  private cameraControls: OrbitControls;

  private toruses: RotatingMesh[] = [];

  private animationStartTime = 0;

  constructor(
    canvas: HTMLCanvasElement,
    onArActiveChange: (arActive: boolean) => void,
  ) {
    super(canvas, onArActiveChange);

    this.controls = animationControls;

    this.renderer = createWebGLRenderer({
      canvas,
      antialias: true,
    });

    const cubeTexture = new THREE.CubeTextureLoader().load(
      cubeMap,
      this.startAnimation,
    );
    cubeTexture.colorSpace = THREE.NoColorSpace;
    this.scene.background = cubeTexture;

    this.camera = new THREE.PerspectiveCamera(
      30,
      canvas.width / canvas.height,
      0.01,
      1000,
    );
    this.camera.position.set(-8, 0, 100);
    this.camera.lookAt(0, 0, 0);

    this.cameraControls = new OrbitControls(this.camera, this.canvas);

    const torusGeometry = new THREE.TorusGeometry(10, 1, 50, 100);
    const phongMaterial = new THREE.MeshPhongMaterial({
      color: "#ffcc33",
      shininess: 95,
      emissive: "#886633",
      specular: "#aaaaaa",
      reflectivity: 0.9,
      envMap: cubeTexture,
    });

    for (let i = 0; i < 11; i++) {
      const torus = new RotatingMesh(torusGeometry, phongMaterial);

      torus.position.setZ(10 * (i - 5));

      this.toruses.push(torus);
    }
    this.scene.add(...this.toruses);

    this.scene.add(new THREE.AmbientLight("white", legacyIntensity(0.1)));

    let spotLight = createSpotLight();
    spotLight.position.set(2, 17, 84);
    this.scene.add(spotLight);
    spotLight = createSpotLight();
    spotLight.position.set(-74, 17, -41);
    this.scene.add(spotLight);
    spotLight = createSpotLight();
    spotLight.position.set(74, 17, -41);
    this.scene.add(spotLight);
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
    this.render();
  }

  private startAnimation = () => {
    if (this.disposed) return;

    this.render();
    this.animationStartTime = performance.now();
    this.renderer.setAnimationLoop(this.animate);
  };

  private animate = () => {
    const time = performance.now();
    const startDelta = time - this.animationStartTime;

    this.toruses.forEach((torus, index) => {
      if (index <= startDelta / 100) torus.tick(time);
    });
    this.render();
  };

  private render = () => {
    this.renderer.render(this.scene, this.camera);
  };
}
