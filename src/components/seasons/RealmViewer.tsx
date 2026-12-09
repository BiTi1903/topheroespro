"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { fortress } from "./realmModel";
import { useLanguage } from "@/context/LanguageContext";

export default function RealmViewer({ realm }: { realm: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const { t } = useLanguage();
  useEffect(() => {
    const el = host.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    const canvas = renderer.domElement;
    el.appendChild(canvas);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    const scene = new T.Scene();
    const atlas = realm === "atlas";
    const season = Number(realm.slice(1)) - 1;
    const camera = new T.PerspectiveCamera(38, 1, 0.1, 130);
    const distance = atlas ? 29 : 16;
    camera.position.set(distance * 0.46, distance * 0.54, distance);
    scene.add(new T.HemisphereLight(0xfff5e1, 0x8584a9, 2));
    const sunlight = new T.DirectionalLight(0xffedcc, 2.6);
    sunlight.position.set(-5, 9, 6);
    scene.add(sunlight);
    const rim = new T.DirectionalLight(0x8bbdff, 2);
    rim.position.set(5, 4, -6);
    scene.add(rim);
    const models: T.Group[] = [];
    for (const i of atlas ? [0, 1, 2, 3, 4] : [season]) {
      const model = fortress(i);
      if (atlas) {
        const a = (i * Math.PI * 2) / 5;
        model.scale.setScalar(0.64);
        model.position.set(Math.sin(a) * 7, Math.cos(a) * 0.7, Math.cos(a) * 6);
      }
      scene.add(model);
      models.push(model);
    }
    if (atlas || season === 2) {
      const points = [];
      for (let i = 0; i < 1000; i++) {
        const a = i * 2.39996,
          y = 1 - (2 * (i + 0.5)) / 1000,
          r = Math.sqrt(1 - y * y);
        points.push(50 * r * Math.cos(a), 50 * y, 50 * r * Math.sin(a));
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
      scene.add(
        new T.Points(g, new T.PointsMaterial({ color: 0xffe6ca, size: 0.1 })),
      );
    }
    const controls = new OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.minDistance = distance * 0.55;
    controls.maxDistance = distance * 1.65;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.51;
    controls.target.set(0, 1, 0);
    controls.update();
    function draw() {
      renderer.render(scene, camera);
    }
    controls.addEventListener("change", draw);
    function resize() {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.zoom = Math.min(1, camera.aspect * 1.45);
      camera.setViewOffset(
        w,
        h,
        w > 680 ? -w * 0.2 : 0,
        w > 680 ? h * 0.06 : h * 0.19,
        w,
        h,
      );
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      draw();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    const ray = new T.Raycaster();
    const start = new T.Vector2();
    let dragging = false;
    function down(e: PointerEvent) {
      if (!e.isPrimary) {
        dragging = true;
        return;
      }
      start.set(e.clientX, e.clientY);
      dragging = false;
    }
    function move(e: PointerEvent) {
      if (start.distanceTo(new T.Vector2(e.clientX, e.clientY)) > 5)
        dragging = true;
    }
    function up(e: PointerEvent) {
      if (dragging || !e.isPrimary || e.button !== 0) return;
      const box = canvas.getBoundingClientRect();
      ray.setFromCamera(
        new T.Vector2(
          ((e.clientX - box.left) / box.width) * 2 - 1,
          1 - ((e.clientY - box.top) / box.height) * 2,
        ),
        camera,
      );
      const hit = ray.intersectObjects(models, true)[0];
      if (!hit) return;
      if (atlas) router.push("/seasons/s" + hit.object.parent!.userData.season);
      else window.location.hash = "noi-dung-mua";
    }
    const lost = () => setReady(false);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    setReady(true);
    return () => {
      observer.disconnect();
      controls.dispose();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh || obj instanceof T.Points) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [realm, router]);
  return (
    <>
      <div
        ref={host}
        className="realm-model"
        data-ready={ready}
        aria-hidden="true"
      />
      {ready && (
        <span className="realm-model-hint">
          {t(
            "Drag to orbit · Scroll or pinch to zoom",
            "Kéo để xoay · Cuộn hoặc chụm để thu phóng",
          )}
        </span>
      )}
    </>
  );
}
