import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type Stage = { reset(): void; zoom(amount: number): void; dispose(): void };

function release(root: T.Object3D) {
  root.traverse((child) => {
    if (!(child instanceof T.Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const mat of materials) {
      mat.map?.dispose();
      mat.dispose();
    }
  });
}

export function createStage(host: HTMLDivElement, file: string, finish: (ok: boolean) => void): Stage {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  const canvas = renderer.domElement;
  host.appendChild(canvas);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 1, .05, 50);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.minPolarAngle = .38;
  controls.maxPolarAngle = Math.PI * .54;
  controls.minDistance = 3.3;
  controls.maxDistance = 15;
  controls.rotateSpeed = .7;
  controls.zoomSpeed = .75;
  let disposed = false;
  let distance = 7.5;
  const target = new T.Vector3(0, 1.32, 0);
  let portraitHeight = target.y + .98;
  const render = () => {
    // As the camera moves in, shift the orbit pivot from the torso to the face.
    const closeUp = T.MathUtils.clamp((distance - controls.getDistance()) / (distance - controls.minDistance), 0, 1);
    const height = T.MathUtils.lerp(target.y, portraitHeight, closeUp);
    camera.position.y += height - controls.target.y;
    controls.target.y = height;
    renderer.render(scene, camera);
  };
  const reset = () => {
    controls.target.copy(target);
    camera.position.copy(target).add(new T.Vector3(-.27, .185, 1).normalize().multiplyScalar(distance));
    controls.update();
    render();
  };
  const resize = () => {
    const w = Math.max(host.clientWidth, 1), h = Math.max(host.clientHeight, 1);
    renderer.setPixelRatio(T.MathUtils.clamp(window.devicePixelRatio, 1.5, 2.25));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    distance = Math.max(8.04, 6.01 / camera.aspect);
    controls.maxDistance = distance * 1.54;
    reset();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  controls.addEventListener("change", render);
  resize();

  function plinth(radius: number, height: number, top: number, tint: number) {
    const disk = new T.Mesh(new T.CylinderGeometry(radius, radius + .032, height, 88),
      new T.MeshStandardMaterial({ color: tint, metalness: .28, roughness: .48 }));
    disk.position.y = top - height / 2;
    scene.add(disk);
  }
  plinth(1.37, .098, -.112, 0x172c46);
  plinth(1.342, .046, -.066, 0xd49b50);
  plinth(1.305, .06, -.006, 0x345071);
  for (const r of [.984, 1.181, 1.24]) {
    const band = new T.Mesh(new T.TorusGeometry(r, .009, 8, 88), new T.MeshBasicMaterial({ color: 0xe6bc79 }));
    band.rotation.x = -Math.PI / 2;
    band.position.y = -.005;
    scene.add(band);
  }
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    const diamond = new T.Mesh(new T.OctahedronGeometry(i % 4 ? .039 : .077), new T.MeshBasicMaterial({ color: 0xe9c78c }));
    diamond.position.set(1.08 * Math.sin(a), -.006, 1.08 * Math.cos(a));
    diamond.rotation.y = a;
    diamond.scale.y = .17;
    scene.add(diamond);
  }
  const shadow = new T.Mesh(new T.CircleGeometry(.8, 64), new T.MeshBasicMaterial({ color: 0x101d30, transparent: true, opacity: .54 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.y = .67;
  scene.add(shadow);
  const sun = new T.DirectionalLight(0xffe8ca, 2.24);
  sun.position.set(-2, 4, 3);
  scene.add(sun, new T.HemisphereLight(0xdaf3ff, 0x716991, 1.62));

  new GLTFLoader().load(file, ({ scene: model }) => {
    if (disposed) { release(model); return; }
    const bounds = new T.Box3().setFromObject(model);
    const scale = 3.06 / (bounds.max.y - bounds.min.y);
    model.scale.setScalar(scale);
    model.position.y = -bounds.min.y * scale;
    // The seated cast stores the eye level in unscaled scene coordinates.
    if (Number.isFinite(model.userData.portraitY)) {
      portraitHeight = model.userData.portraitY * scale + model.position.y;
    }
    scene.add(model);
    render();
    finish(true);
  }, undefined, () => { if (!disposed) finish(false); });

  return {
    reset,
    zoom(amount) {
      camera.position.sub(controls.target).divideScalar(amount).add(controls.target);
      controls.update();
    },
    dispose() {
      disposed = true;
      observer.disconnect();
      controls.removeEventListener("change", render);
      controls.dispose();
      release(scene);
      renderer.dispose();
      canvas.remove();
    },
  };
}
