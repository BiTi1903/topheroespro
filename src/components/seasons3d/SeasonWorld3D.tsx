"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  FastForward,
  MoveHorizontal,
  Mouse,
  Sparkles,
} from "lucide-react";
import { SEASONS_DATA, type SeasonId } from "@/data/seasons";
import { getSeasonWorldContent, type StationType } from "@/data/seasons3d";
import {
  buildOverviewWorld,
  buildSeasonJourneyWorld,
  type OverviewWorld,
  type SeasonJourneyWorld,
} from "./worlds";
import { createFantasyEnvironmentMap } from "./textures";
import StationModal from "./StationModal";
import { useLanguage } from "@/context/LanguageContext";

interface ProjectedLabel {
  id: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  visible: boolean;
  near?: boolean;
  stationType?: StationType;
  seasonId?: SeasonId;
}

interface SeasonWorld3DProps {
  initialSeason?: SeasonId;
}

export default function SeasonWorld3D({ initialSeason }: SeasonWorld3DProps) {
  const router = useRouter();
  const { lang, t } = useLanguage();

  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"overview" | "journey">(initialSeason ? "journey" : "overview");
  const [activeSeason, setActiveSeason] = useState<SeasonId | null>(initialSeason ?? null);
  const [transitionTarget, setTransitionTarget] = useState<SeasonId | null>(null);
  const [openStation, setOpenStation] = useState<StationType | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [webglError, setWebglError] = useState<string | null>(null);

  // Mutable refs for 60fps Three.js loop without React re-render overhead
  const stateRef = useRef({
    mode: initialSeason ? ("journey" as const) : ("overview" as const),
    season: initialSeason ?? (null as SeasonId | null),
    targetT: 0.02,
    currentT: 0.02,
    targetYaw: 0,
    currentYaw: 0,
    targetPitch: 0,
    currentPitch: 0,
    modalOpen: false,
    flyFromPos: new THREE.Vector3(),
    flyFromLook: new THREE.Vector3(),
    flyToPos: new THREE.Vector3(),
    flyToLook: new THREE.Vector3(),
    flySeason: null as SeasonId | null,
    flyProgress: 1,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragMoved: false,
    touchStartY: 0,
    touchStartX: 0,
    lang: "vi" as "vi" | "en",
  });

  useEffect(() => {
    stateRef.current.modalOpen = openStation !== null;
  }, [openStation]);

  useEffect(() => {
    stateRef.current.lang = lang;
  }, [lang]);

  // Sync if route prop changes
  useEffect(() => {
    if (initialSeason) {
      stateRef.current.mode = "journey";
      stateRef.current.season = initialSeason;
      stateRef.current.targetT = 0.02;
      stateRef.current.currentT = 0.02;
      stateRef.current.targetYaw = 0;
      stateRef.current.currentYaw = 0;
      stateRef.current.targetPitch = 0;
      stateRef.current.currentPitch = 0;
      stateRef.current.flyProgress = 1;
      stateRef.current.flySeason = null;
      setMode("journey");
      setActiveSeason(initialSeason);
      setTransitionTarget(null);
      setOpenStation(null);
      setProgress(0.02);
    } else {
      stateRef.current.mode = "overview";
      stateRef.current.season = null;
      stateRef.current.flyProgress = 1;
      stateRef.current.flySeason = null;
      setMode("overview");
      setActiveSeason(null);
      setTransitionTarget(null);
      setOpenStation(null);
    }
  }, [initialSeason]);

  // Imperative actions exposed to React buttons
  const enterSeasonRef = useRef<(id: SeasonId, instant?: boolean) => void>(() => {});
  const skipTransitionRef = useRef<() => void>(() => {});

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      setWebglError("Trình duyệt hiện chưa hỗ trợ WebGL 3D.");
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const warmEnv = createFantasyEnvironmentMap(renderer, true);
    const coolEnv = createFantasyEnvironmentMap(renderer, false);

    const camera = new THREE.PerspectiveCamera(
      48,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.5,
      600
    );

    // Oblique Sun Light + Warm/Cool Hemisphere Fill + Rim Backlight
    const hemiLight = new THREE.HemisphereLight(0xfff4dc, 0x3b3552, 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffe9c2, 2.35);
    sunLight.position.set(55, 62, 48);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 240;
    const d = 88;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0003;
    sunLight.shadow.normalBias = 0.03;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x7cc8ff, 0.72);
    rimLight.position.set(-45, 32, -50);
    scene.add(rimLight);

    let overviewWorld: OverviewWorld | null = null;
    let journeyWorld: SeasonJourneyWorld | null = null;

    const loadOverview = () => {
      if (journeyWorld) {
        scene.remove(journeyWorld.root);
        journeyWorld.dispose();
        journeyWorld = null;
      }
      if (!overviewWorld) {
        overviewWorld = buildOverviewWorld();
        scene.add(overviewWorld.root);
      }
      scene.environment = coolEnv;
      scene.background = new THREE.Color(0x0d172e);
      scene.fog = new THREE.FogExp2(0x162442, 0.0028);
      sunLight.position.set(42, 48, 36);
      sunLight.color.setHex(0xffdfad);
      sunLight.intensity = 2.15;
    };

    const loadJourney = (seasonId: SeasonId) => {
      if (overviewWorld) {
        scene.remove(overviewWorld.root);
        overviewWorld.dispose();
        overviewWorld = null;
      }
      if (journeyWorld) {
        scene.remove(journeyWorld.root);
        journeyWorld.dispose();
        journeyWorld = null;
      }
      journeyWorld = buildSeasonJourneyWorld(seasonId);
      scene.add(journeyWorld.root);
      scene.environment = seasonId === "s1" || seasonId === "s5" ? warmEnv : coolEnv;
      scene.background = new THREE.Color(journeyWorld.skyColor);
      scene.fog = new THREE.FogExp2(journeyWorld.fogColor, journeyWorld.fogDensity);
      if (seasonId === "s1") {
        hemiLight.color.setHex(0xfff4dc);
        hemiLight.groundColor.setHex(0x6b4b2a);
        hemiLight.intensity = 0.88;
        sunLight.position.set(62, 36, 42);
        sunLight.color.setHex(0xffe2ad);
        sunLight.intensity = 2.4;
      } else if (seasonId === "s2") {
        hemiLight.color.setHex(0xd4f0ff);
        hemiLight.groundColor.setHex(0x3a6485);
        hemiLight.intensity = 0.92;
        sunLight.position.set(48, 46, 38);
        sunLight.color.setHex(0xdcf4ff);
        sunLight.intensity = 2.15;
      } else if (seasonId === "s3") {
        // S3: True Dark Moonlit Night so amber road lanterns & castle glow dramatically!
        hemiLight.color.setHex(0x4b427a);
        hemiLight.groundColor.setHex(0x100c1c);
        hemiLight.intensity = 0.42;
        sunLight.position.set(-40, 28, -32);
        sunLight.color.setHex(0x9a88d4);
        sunLight.intensity = 0.72;
      } else if (seasonId === "s4") {
        hemiLight.color.setHex(0xb8e6e8);
        hemiLight.groundColor.setHex(0x123c47);
        hemiLight.intensity = 0.85;
        sunLight.position.set(-48, 44, -36);
        sunLight.color.setHex(0xd8f6f2);
        sunLight.intensity = 1.95;
      } else {
        // S5: Bright luminous golden dawn above the cloud sea
        hemiLight.color.setHex(0xfffaf0);
        hemiLight.groundColor.setHex(0xb8cde0);
        hemiLight.intensity = 1.05;
        sunLight.position.set(52, 54, 44);
        sunLight.color.setHex(0xfff0cc);
        sunLight.intensity = 2.25;
      }
    };

    // Initial mount
    if (stateRef.current.mode === "journey" && stateRef.current.season) {
      loadJourney(stateRef.current.season);
    } else {
      loadOverview();
    }

    const completeEnterSeason = (id: SeasonId) => {
      stateRef.current.mode = "journey";
      stateRef.current.season = id;
      stateRef.current.flySeason = null;
      stateRef.current.flyProgress = 1;
      stateRef.current.targetT = 0.02;
      stateRef.current.currentT = 0.02;
      stateRef.current.targetYaw = 0;
      stateRef.current.currentYaw = 0;
      stateRef.current.targetPitch = 0;
      stateRef.current.currentPitch = 0;
      loadJourney(id);
      setMode("journey");
      setActiveSeason(id);
      setTransitionTarget(null);
      setProgress(0.02);
      router.push(`/seasons/${id}`);
    };

    enterSeasonRef.current = (id: SeasonId, instant = false) => {
      if (instant || reducedMotion || !overviewWorld) {
        completeEnterSeason(id);
        return;
      }
      const targetCastle = overviewWorld.castles.find((c) => c.id === id);
      if (!targetCastle) {
        completeEnterSeason(id);
        return;
      }
      stateRef.current.flyFromPos.copy(camera.position);
      stateRef.current.flyFromLook.set(0, 6, 4);
      stateRef.current.flyToPos.copy(targetCastle.flyTarget);
      stateRef.current.flyToLook.copy(targetCastle.group.position).add(new THREE.Vector3(0, 5, 0));
      stateRef.current.flySeason = id;
      stateRef.current.flyProgress = 0;
      setTransitionTarget(id);
    };

    skipTransitionRef.current = () => {
      if (stateRef.current.flySeason) {
        completeEnterSeason(stateRef.current.flySeason);
      }
    };

    // Raycaster for direct 3D mesh clicks (castles & 3 stations)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const handleCanvasClick = (clientX: number, clientY: number) => {
      if (stateRef.current.modalOpen) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      if (stateRef.current.mode === "overview" && overviewWorld && !stateRef.current.flySeason) {
        const hits = raycaster.intersectObjects(overviewWorld.root.children, true);
        const castleHit = hits.find((h) => h.object.userData?.castleId);
        if (castleHit) {
          const id = castleHit.object.userData.castleId as SeasonId;
          enterSeasonRef.current(id, false);
        }
      } else if (stateRef.current.mode === "journey" && journeyWorld) {
        const hits = raycaster.intersectObjects(
          journeyWorld.stations.map((s) => s.hitGroup),
          true
        );
        const stHit = hits.find((h) => h.object.userData?.stationType);
        if (stHit) {
          setOpenStation(stHit.object.userData.stationType as StationType);
        }
      }
    };

    // Desktop Wheel -> travel along road; Drag -> look around
    const onWheel = (e: WheelEvent) => {
      if (stateRef.current.modalOpen || stateRef.current.mode !== "journey") return;
      e.preventDefault();
      const delta = e.deltaY * 0.00052;
      stateRef.current.targetT = THREE.MathUtils.clamp(stateRef.current.targetT + delta, 0, 1);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (stateRef.current.modalOpen) return;
      stateRef.current.dragging = true;
      stateRef.current.dragMoved = false;
      stateRef.current.dragStartX = e.clientX;
      stateRef.current.dragStartY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!stateRef.current.dragging || stateRef.current.modalOpen) return;
      const dx = e.clientX - stateRef.current.dragStartX;
      const dy = e.clientY - stateRef.current.dragStartY;
      if (Math.hypot(dx, dy) > 5) stateRef.current.dragMoved = true;

      if (stateRef.current.mode === "journey" && e.pointerType === "mouse") {
        stateRef.current.targetYaw = THREE.MathUtils.clamp(
          stateRef.current.targetYaw - dx * 0.0032,
          -0.62,
          0.62
        );
        stateRef.current.targetPitch = THREE.MathUtils.clamp(
          stateRef.current.targetPitch - dy * 0.0018,
          -0.18,
          0.24
        );
        stateRef.current.dragStartX = e.clientX;
        stateRef.current.dragStartY = e.clientY;
      } else if (stateRef.current.mode === "overview" && e.pointerType === "mouse") {
        stateRef.current.targetYaw = THREE.MathUtils.clamp(
          stateRef.current.targetYaw + dx * 0.0022,
          -0.38,
          0.38
        );
        stateRef.current.dragStartX = e.clientX;
        stateRef.current.dragStartY = e.clientY;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (stateRef.current.dragging && !stateRef.current.dragMoved) {
        handleCanvasClick(e.clientX, e.clientY);
      }
      stateRef.current.dragging = false;
    };

    // Mobile vertical touch swipe -> travel along road
    const onTouchStart = (e: TouchEvent) => {
      if (stateRef.current.modalOpen || e.touches.length !== 1) return;
      stateRef.current.touchStartY = e.touches[0].clientY;
      stateRef.current.touchStartX = e.touches[0].clientX;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (stateRef.current.modalOpen || stateRef.current.mode !== "journey" || e.touches.length !== 1) return;
      const curY = e.touches[0].clientY;
      const dy = stateRef.current.touchStartY - curY;
      if (Math.abs(dy) > 2) {
        e.preventDefault();
        stateRef.current.targetT = THREE.MathUtils.clamp(stateRef.current.targetT + dy * 0.0014, 0, 1);
        stateRef.current.touchStartY = curY;
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener("wheel", onWheel, { passive: false });
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("touchstart", onTouchStart, { passive: true });
    dom.addEventListener("touchmove", onTouchMove, { passive: false });

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation & 3D->2D label projection loop with compositor-friendly pacing
    const clock = new THREE.Clock();
    let rafId = 0;
    let frameCount = 0;
    let lastRenderTime = 0;
    const tempVec = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      // Give browser compositor breathing room (~30fps cap) so clicks, scrolls & screenshots stay snappy even on software WebGL
      if (now - lastRenderTime < 32) return;
      lastRenderTime = now;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const isMobile = w < 640;

      if (st.mode === "overview" && overviewWorld) {
        overviewWorld.update(elapsed);

        if (st.flySeason && st.flyProgress < 1) {
          st.flyProgress = Math.min(1, st.flyProgress + dt * 0.85);
          const ease = 1 - Math.pow(1 - st.flyProgress, 3);
          camera.position.lerpVectors(st.flyFromPos, st.flyToPos, ease);
          const curLook = new THREE.Vector3().lerpVectors(st.flyFromLook, st.flyToLook, ease);
          camera.lookAt(curLook);
          if (st.flyProgress >= 1) {
            completeEnterSeason(st.flySeason);
          }
        } else {
          // Wide panoramic framing showing ALL 5 castles clearly even on 360px-390px portrait mobile!
          st.currentYaw += (st.targetYaw - st.currentYaw) * 0.07;
          const baseZ = isMobile ? 148 : 78;
          const baseY = isMobile ? 60 : 30;
          camera.position.set(
            Math.sin(st.currentYaw) * 24,
            baseY + Math.sin(elapsed * 0.4) * (reducedMotion ? 0 : 0.4),
            baseZ
          );
          camera.lookAt(0, 5.5, 4);
        }

        // Update 3D-pinned labels every 4th rendered frame
        if (frameCount % 4 === 0) {
          const padX = isMobile ? 38 : 88;
          const nextLabels: ProjectedLabel[] = overviewWorld.castles.map((c, idx) => {
            const data = SEASONS_DATA.find((s) => s.id === c.id)!;
            tempVec.copy(c.anchor).project(camera);
            const rawX = (tempVec.x * 0.5 + 0.5) * w;
            const rawY = (-tempVec.y * 0.5 + 0.5) * h;
            // Stagger vertical offset slightly on narrow mobile so S2/S3/S4/S5 never overlap
            const mobileStaggerY = isMobile ? (idx % 2 === 0 ? 12 : -22) : 0;
            return {
              id: c.id,
              seasonId: c.id,
              title: data.code,
              subtitle: isMobile ? "" : st.lang === "vi" ? data.nameVi : data.nameEn,
              x: THREE.MathUtils.clamp(rawX, padX, Math.max(padX, w - padX)),
              y: THREE.MathUtils.clamp(rawY + mobileStaggerY, 136, Math.max(136, h - 24)),
              visible: tempVec.z < 1,
            };
          });
          setLabels(nextLabels);
        }
      } else if (st.mode === "journey" && journeyWorld && st.season) {
        journeyWorld.update(elapsed);

        // Smooth camera travel along path (frozen while modal is open!)
        if (!st.modalOpen) {
          const lerpRate = reducedMotion ? 0.45 : 0.14;
          st.currentT += (st.targetT - st.currentT) * lerpRate;
          st.currentYaw += (st.targetYaw - st.currentYaw) * 0.14;
          st.currentPitch += (st.targetPitch - st.currentPitch) * 0.14;
        }

        const pose = journeyWorld.getCameraPose(st.currentT, st.currentYaw, st.currentPitch);
        camera.position.copy(pose.pos);
        camera.lookAt(pose.lookAt);

        if (frameCount % 4 === 0) {
          setProgress(st.currentT);
          const worldContent = getSeasonWorldContent(st.season);
          const padX = isMobile ? 64 : 90;
          const nextLabels: ProjectedLabel[] = journeyWorld.stations.map((s) => {
            const meta = worldContent.stations.find((m) => m.type === s.type)!;
            tempVec.copy(s.labelAnchor).project(camera);
            const distT = Math.abs(st.currentT - s.t);
            const inFront = tempVec.z < 1 && tempVec.z > -1;
            const onScreen =
              tempVec.x > -0.96 && tempVec.x < 0.96 && tempVec.y > -0.88 && tempVec.y < 0.88;
            const rawX = (tempVec.x * 0.5 + 0.5) * w;
            const rawY = (-tempVec.y * 0.5 + 0.5) * h;
            return {
              id: s.type,
              stationType: s.type,
              title: st.lang === "vi" ? meta.labelVi : meta.labelEn,
              subtitle: st.lang === "vi" ? meta.segmentVi : meta.segmentEn,
              x: THREE.MathUtils.clamp(rawX, padX, Math.max(padX, w - padX)),
              y: THREE.MathUtils.clamp(rawY, 132, Math.max(132, h - 108)),
              visible: inFront && onScreen,
              near: distT < 0.18,
            };
          });
          setLabels(nextLabels);
        }
      }

      frameCount++;
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("wheel", onWheel);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("touchstart", onTouchStart);
      dom.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
      overviewWorld?.dispose();
      journeyWorld?.dispose();
      warmEnv.dispose();
      coolEnv.dispose();
      renderer.dispose();
    };
  }, [router]);

  // Quick station navigation helpers
  const currentContent = activeSeason ? getSeasonWorldContent(activeSeason) : null;
  const stationStops = currentContent ? [0.02, ...currentContent.stations.map((s) => s.t), 1.0] : [0, 1];

  const jumpStation = (dir: -1 | 1) => {
    const cur = stateRef.current.targetT;
    if (dir === 1) {
      const next = stationStops.find((v) => v > cur + 0.03) ?? 1.0;
      stateRef.current.targetT = next;
    } else {
      const prev = [...stationStops].reverse().find((v) => v < cur - 0.03) ?? 0.02;
      stateRef.current.targetT = prev;
    }
    stateRef.current.targetYaw = 0;
    stateRef.current.targetPitch = 0;
  };

  const currentSegmentLabel =
    currentContent &&
    (progress < 0.34
      ? lang === "vi"
        ? currentContent.stations[0].segmentVi
        : currentContent.stations[0].segmentEn
      : progress < 0.7
        ? lang === "vi"
          ? currentContent.stations[1].segmentVi
          : currentContent.stations[1].segmentEn
        : lang === "vi"
          ? currentContent.stations[2].segmentVi
          : currentContent.stations[2].segmentEn);

  return (
    <div className="season-scope relative h-[100svh] w-full overflow-hidden bg-[#11172a] select-none">
      {/* Full-Screen WebGL 3D World Canvas */}
      <div ref={containerRef} className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing" />

      {webglError && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#11172a] p-6 text-center text-white">
          <p>{webglError}</p>
        </div>
      )}

      {/* 3D-Projected Floating Interactive Labels (Pinned to Castles or Stations in 3D Space) */}
      {!openStation && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {labels.map((lbl) => {
            if (!lbl.visible) return null;
            const isOverview = mode === "overview";
            return (
              <button
                key={lbl.id}
                type="button"
                onClick={() => {
                  if (isOverview && lbl.seasonId) {
                    enterSeasonRef.current(lbl.seasonId, false);
                  } else if (!isOverview && lbl.stationType) {
                    setOpenStation(lbl.stationType);
                  }
                }}
                style={{
                  left: `${lbl.x}px`,
                  top: `${lbl.y}px`,
                  transform: "translate(-50%, -100%)",
                }}
                className={`pointer-events-auto absolute flex flex-col items-center rounded-xl border px-3 py-1.5 text-center backdrop-blur-md transition-all cursor-pointer ${
                  isOverview
                    ? "border-amber-200/60 bg-[#121629]/82 text-white shadow-lg hover:scale-105 hover:border-amber-300 hover:bg-[#1c213d]"
                    : lbl.near
                      ? "scale-105 border-amber-300 bg-[#1a1529]/92 text-amber-100 shadow-[0_0_24px_rgba(244,187,114,0.55)]"
                      : "border-white/35 bg-[#121629]/70 text-white/90 hover:border-amber-200 hover:bg-[#1a1529]/90"
                }`}
              >
                <span className="flex items-center gap-1 text-xs font-bold tracking-wider text-amber-300">
                  {lbl.near && <Sparkles className="h-3 w-3" />}
                  {lbl.title}
                </span>
                {lbl.subtitle && (
                  <span className="max-w-[135px] truncate text-[11px] font-medium text-white/95 sm:max-w-[175px]">
                    {lbl.subtitle}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* TOP-LEFT HUD OVERLAY */}
      <div className="pointer-events-none absolute left-4 right-4 top-20 z-20 flex flex-wrap items-start justify-between gap-3 sm:left-6 sm:right-6">
        {mode === "overview" ? (
          <div className="pointer-events-auto max-w-md rounded-2xl border border-amber-200/30 bg-[#0e1324]/78 px-4 py-3 text-white backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Compass className="h-4 w-4" />
              <span>{t("3D Season Atlas · S1–S5", "Bản Đồ 3D Năm Mùa Giải · S1–S5")}</span>
            </div>
            <h1 className="season-heading mt-1 text-xl sm:text-2xl">
              {t("Choose a Citadel to Enter", "Chọn Tòa Thành Để Bước Vào Mùa")}
            </h1>
            <p className="mt-1 text-xs text-white/80">
              {t(
                "Click any 3D castle or its floating label to fly into its realm.",
                "Bấm trực tiếp vào thân thành 3D hoặc nhãn mùa để bay vào hành trình."
              )}
            </p>
          </div>
        ) : (
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => router.push("/mua-giai")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-[#111526]/82 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md transition hover:border-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t("5 Castles Map", "Về bản đồ 5 thành")}</span>
            </button>

            {currentContent && (
              <div className="rounded-xl border border-amber-200/35 bg-[#111526]/82 px-3.5 py-2 text-white backdrop-blur-md">
                <span className="text-xs font-bold text-amber-300">{currentContent.code}</span>
                <span className="mx-1.5 text-white/40">·</span>
                <span className="season-heading text-sm">{lang === "vi" ? currentContent.nameVi : currentContent.nameEn}</span>
              </div>
            )}
          </div>
        )}

        {/* Skip Fly-in Transition Button */}
        {transitionTarget && (
          <button
            type="button"
            onClick={() => skipTransitionRef.current()}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-300 px-4 py-2 text-xs font-bold text-[#1f1506] shadow-lg transition hover:bg-amber-200 cursor-pointer"
          >
            <FastForward className="h-4 w-4" />
            <span>{t("Skip transition", "Bỏ qua chuyển cảnh")}</span>
          </button>
        )}
      </div>

      {/* BOTTOM JOURNEY CONTROLS HUD (Journey Mode) */}
      {mode === "journey" && currentContent && (
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-col items-center gap-2.5 sm:inset-x-6 sm:bottom-6">
          {/* Control Hints */}
          <div className="hidden items-center gap-4 rounded-full border border-white/15 bg-[#0e1324]/72 px-4 py-1.5 text-[11px] font-medium text-white/85 backdrop-blur-md sm:inline-flex">
            <span className="inline-flex items-center gap-1.5">
              <Mouse className="h-3.5 w-3.5 text-amber-300" />
              {t("Scroll to move along road", "Cuộn chuột để tiến / lùi")}
            </span>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-1.5">
              <MoveHorizontal className="h-3.5 w-3.5 text-amber-300" />
              {t("Drag horizontally to look around", "Kéo ngang để nhìn quanh")}
            </span>
          </div>

          {/* Station Navigation Bar + Road Progress */}
          <div className="pointer-events-auto flex w-full max-w-2xl items-center justify-between gap-2 rounded-2xl border border-amber-200/30 bg-[#0e1324]/86 px-3 py-2.5 text-white shadow-xl backdrop-blur-md sm:px-4">
            <button
              type="button"
              onClick={() => jumpStation(-1)}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold transition hover:border-amber-300 hover:bg-amber-300/20 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{t("Prev", "Trạm trước")}</span>
            </button>

            <div className="min-w-0 flex-1 px-2 text-center">
              <div className="truncate text-xs font-bold text-amber-200">{currentSegmentLabel}</div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-200 transition-all duration-150"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => jumpStation(1)}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-amber-300/60 bg-amber-300 px-3 py-2 text-xs font-bold text-[#1f1506] transition hover:bg-amber-200 cursor-pointer"
            >
              <span>{t("Next", "Trạm tiếp")}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Station Content Modal (Opens ONLY on station click; camera stays frozen!) */}
      {openStation && activeSeason && (
        <StationModal
          seasonId={activeSeason}
          stationType={openStation}
          onClose={() => setOpenStation(null)}
        />
      )}
    </div>
  );
}
