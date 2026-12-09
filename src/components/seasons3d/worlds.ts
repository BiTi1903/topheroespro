import * as THREE from "three";
import type { SeasonId } from "@/data/seasons";
import type { StationType } from "@/data/seasons3d";
import { buildSeasonCastle, type CastleBuildResult } from "./castles";
import {
  createSandTextures,
  createRockTextures,
  createBarkTextures,
  createCactusTextures,
  createStoneMasonryTextures,
  createCobbleRoadTextures,
  createWoodTextures,
  createIceTextures,
  createWoodPlankTextures,
  createMarbleRoadTextures,
  createOceanWaterMaterial,
  createCloudSeaMaterial,
  createGlowSpriteTexture,
  createSkyDome,
} from "./textures";

export interface OverviewCastleEntry {
  id: SeasonId;
  group: THREE.Group;
  anchor: THREE.Vector3;
  flyTarget: THREE.Vector3;
}

export interface OverviewWorld {
  root: THREE.Group;
  castles: OverviewCastleEntry[];
  update: (elapsed: number) => void;
  dispose: () => void;
}

export interface StationEntry {
  type: StationType;
  t: number;
  labelAnchor: THREE.Vector3;
  hitGroup: THREE.Group;
}

export interface SeasonJourneyWorld {
  root: THREE.Group;
  skyColor: number;
  fogColor: number;
  fogDensity: number;
  stations: StationEntry[];
  getCameraPose: (
    t: number,
    yawOffset: number,
    pitchOffset: number
  ) => {
    pos: THREE.Vector3;
    lookAt: THREE.Vector3;
  };
  update: (elapsed: number) => void;
  dispose: () => void;
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      m.geometry?.dispose();
      if (Array.isArray(m.material)) {
        m.material.forEach((mat) => mat.dispose());
      } else {
        m.material?.dispose();
      }
    }
  });
}

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Helper: Build a smooth organically tapered 3D tube along a CatmullRomCurve3
 */
function createTaperedTube(
  points: THREE.Vector3[],
  rStart: number,
  rEnd: number,
  tubularSegs: number,
  radialSegs: number
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 1.0, radialSegs, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const ringSize = radialSegs + 1;
  const center = new THREE.Vector3();
  const v = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    const radius = THREE.MathUtils.lerp(rStart, rEnd, Math.pow(t, 0.85));
    curve.getPointAt(t, center);
    for (let j = 0; j < ringSize; j++) {
      const idx = i * ringSize + j;
      v.fromBufferAttribute(pos, idx);
      v.sub(center).multiplyScalar(radius).add(center);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Drifting atmospheric particles (golden desert dust, snow, twilight fireflies, ocean mist, stardust)
 */
function createAtmosphericParticles(
  count: number,
  colorHex: string,
  spreadX: number,
  spreadY: number,
  spreadZ: number,
  size: number,
  zOffset = 0
): { points: THREE.Points; update: (elapsed: number) => void } {
  const rand = seededRand(count * 31 + 7);
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rand() - 0.5) * spreadX;
    positions[i * 3 + 1] = 1.2 + rand() * spreadY;
    positions[i * 3 + 2] = zOffset + (rand() - 0.5) * spreadZ;
    phases[i] = rand() * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const glowTex = createGlowSpriteTexture(colorHex, "rgba(255,255,255,0)");
  const mat = new THREE.PointsMaterial({
    size,
    map: glowTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  return {
    points,
    update: (elapsed: number) => {
      const posAttr = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const ph = phases[i];
        posAttr.setX(i, posAttr.getX(i) + Math.sin(elapsed * 0.65 + ph) * 0.016);
        posAttr.setY(i, posAttr.getY(i) + Math.cos(elapsed * 0.45 + ph) * 0.009);
      }
      posAttr.needsUpdate = true;
    },
  };
}

/**
 * High-Detail Sculpted Saguaro Cactus (organic curved J-bend TubeGeometry arms + pleated cactus NormalMap)
 */
function createSaguaroCactus(mat: THREE.Material, scale = 1, arms = 2, seed = 1): THREE.Group {
  const g = new THREE.Group();
  const r = seededRand(seed);
  const h = (4.2 + r() * 1.4) * scale;
  const trunkR = 0.42 * scale;

  // Slightly organic curved main trunk
  const trunkPts = [
    new THREE.Vector3(0, -0.2, 0),
    new THREE.Vector3((r() - 0.5) * 0.14 * scale, h * 0.35, (r() - 0.5) * 0.14 * scale),
    new THREE.Vector3((r() - 0.5) * 0.18 * scale, h * 0.7, (r() - 0.5) * 0.16 * scale),
    new THREE.Vector3(0, h, 0),
  ];
  const trunk = new THREE.Mesh(createTaperedTube(trunkPts, trunkR * 1.08, trunkR * 0.86, 12, 12), mat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  g.add(trunk);

  const topCap = new THREE.Mesh(new THREE.SphereGeometry(trunkR * 0.86, 12, 8), mat);
  topCap.position.set(0, h, 0);
  topCap.castShadow = true;
  g.add(topCap);

  // Organic J-curved side arms
  const addCurvedArm = (angleY: number, startH: number, reach: number, rise: number) => {
    const dirX = Math.cos(angleY);
    const dirZ = Math.sin(angleY);
    const armPts = [
      new THREE.Vector3(dirX * trunkR * 0.4, startH, dirZ * trunkR * 0.4),
      new THREE.Vector3(dirX * reach * 0.72, startH - 0.08 * scale, dirZ * reach * 0.72),
      new THREE.Vector3(dirX * reach, startH + rise * 0.28, dirZ * reach),
      new THREE.Vector3(dirX * reach * 1.02, startH + rise, dirZ * reach * 1.02),
    ];
    const armR = trunkR * 0.72;
    const armMesh = new THREE.Mesh(createTaperedTube(armPts, armR * 0.92, armR * 0.78, 10, 10), mat);
    armMesh.castShadow = true;
    armMesh.receiveShadow = true;
    g.add(armMesh);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(armR * 0.78, 10, 7), mat);
    tip.position.copy(armPts[3]);
    tip.castShadow = true;
    g.add(tip);
  };

  if (arms >= 1) {
    addCurvedArm(0.2 + r() * 0.6, h * (0.42 + r() * 0.14), (1.25 + r() * 0.35) * scale, (1.45 + r() * 0.6) * scale);
  }
  if (arms >= 2) {
    addCurvedArm(Math.PI + (r() - 0.5) * 0.8, h * (0.54 + r() * 0.14), (1.15 + r() * 0.35) * scale, (1.2 + r() * 0.55) * scale);
  }
  if (arms >= 3) {
    addCurvedArm(Math.PI * 0.5 + (r() - 0.5) * 0.5, h * 0.36, 1.05 * scale, 1.0 * scale);
  }

  return g;
}

/**
 * Desert Agave / Yucca Spiky Rosette (layered curved blades for rich ground-level flora!)
 */
function createDesertAgave(mat: THREE.Material, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const bladeGeo = new THREE.ConeGeometry(0.16 * scale, 1.35 * scale, 4);
  bladeGeo.translate(0, 0.65 * scale, 0);

  const rings = [
    { count: 8, tilt: 1.08, s: 1.05 },
    { count: 7, tilt: 0.68, s: 0.88 },
    { count: 5, tilt: 0.32, s: 0.68 },
  ];

  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2 + ring.tilt;
      const blade = new THREE.Mesh(bladeGeo, mat);
      blade.rotation.order = "YXZ";
      blade.rotation.y = a;
      blade.rotation.x = ring.tilt;
      blade.scale.set(1, ring.s, 0.42);
      blade.castShadow = true;
      blade.receiveShadow = true;
      g.add(blade);
    }
  }
  return g;
}

/**
 * Dry Desert Scrub Bush (branching woody twigs clustered beside boulders)
 */
function createDesertScrub(mat: THREE.Material, scale = 1, seed = 1): THREE.Group {
  const g = new THREE.Group();
  const r = seededRand(seed);
  const twigs = 9;
  for (let i = 0; i < twigs; i++) {
    const a = (i / twigs) * Math.PI * 2 + r() * 0.5;
    const tilt = 0.38 + r() * 0.65;
    const len = (0.75 + r() * 0.65) * scale;
    const pts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(Math.cos(a) * len * 0.55 * Math.sin(tilt), len * 0.58 * Math.cos(tilt * 0.7), Math.sin(a) * len * 0.55 * Math.sin(tilt)),
      new THREE.Vector3(Math.cos(a) * len * Math.sin(tilt), len * Math.cos(tilt * 0.6), Math.sin(a) * len * Math.sin(tilt)),
    ];
    const mesh = new THREE.Mesh(createTaperedTube(pts, 0.06 * scale, 0.015 * scale, 5, 5), mat);
    mesh.castShadow = true;
    g.add(mesh);
  }
  return g;
}

/**
 * Hyper-Detailed Gnarled Ancient Dry World Tree (tapered CatmullRom spline trunk, 8 serpentine roots, multi-tier forked limbs & twigs!)
 */
function createAncientDryTree(barkMat: THREE.Material): THREE.Group {
  const tree = new THREE.Group();

  // Twisted, deeply furrowed main trunk
  const trunkPts = [
    new THREE.Vector3(0, -0.5, 0),
    new THREE.Vector3(0.45, 2.4, -0.25),
    new THREE.Vector3(-0.3, 5.5, 0.3),
    new THREE.Vector3(0.25, 8.6, -0.1),
  ];
  const trunk = new THREE.Mesh(createTaperedTube(trunkPts, 2.05, 0.85, 16, 12), barkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // 8 Serpentine gnarled roots snaking outward over the sand dune
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + (i % 2) * 0.18;
    const len = 4.5 + (i % 3) * 1.45;
    const arch = 1.15 + (i % 2) * 0.55;
    const bend = (i % 2 === 0 ? 1 : -1) * 0.45;
    const rPts = [
      new THREE.Vector3(Math.cos(a) * 1.1, 1.45, Math.sin(a) * 1.1),
      new THREE.Vector3(Math.cos(a + bend * 0.3) * len * 0.48, arch, Math.sin(a + bend * 0.3) * len * 0.48),
      new THREE.Vector3(Math.cos(a + bend * 0.6) * len * 0.82, 0.35, Math.sin(a + bend * 0.6) * len * 0.82),
      new THREE.Vector3(Math.cos(a + bend * 0.7) * len, -0.65, Math.sin(a + bend * 0.7) * len),
    ];
    const rootMesh = new THREE.Mesh(createTaperedTube(rPts, 0.72, 0.12, 10, 7), barkMat);
    rootMesh.castShadow = true;
    rootMesh.receiveShadow = true;
    tree.add(rootMesh);
  }

  // Major crooked canopy boughs + forked secondary & tertiary twigs
  const limbs: Array<{ pts: THREE.Vector3[]; r0: number; r1: number; sub?: THREE.Vector3[] }> = [
    {
      pts: [
        new THREE.Vector3(0.1, 7.6, -0.1),
        new THREE.Vector3(-2.1, 9.6, 0.8),
        new THREE.Vector3(-4.6, 11.4, 1.2),
        new THREE.Vector3(-6.2, 12.1, 1.9),
      ],
      r0: 0.62,
      r1: 0.08,
      sub: [new THREE.Vector3(-2.6, 9.9, 0.9), new THREE.Vector3(-3.8, 12.2, -0.6), new THREE.Vector3(-4.5, 13.5, -1.2)],
    },
    {
      pts: [
        new THREE.Vector3(0.2, 7.9, -0.1),
        new THREE.Vector3(2.4, 9.4, -0.9),
        new THREE.Vector3(5.0, 10.9, -1.5),
        new THREE.Vector3(6.6, 11.6, -0.8),
      ],
      r0: 0.58,
      r1: 0.08,
      sub: [new THREE.Vector3(3.1, 9.8, -1.1), new THREE.Vector3(4.2, 12.1, 0.5), new THREE.Vector3(5.1, 13.1, 1.2)],
    },
    {
      pts: [
        new THREE.Vector3(0.15, 8.2, 0.0),
        new THREE.Vector3(0.4, 10.6, 2.2),
        new THREE.Vector3(-0.6, 12.4, 4.1),
        new THREE.Vector3(-1.4, 13.1, 5.2),
      ],
      r0: 0.48,
      r1: 0.07,
      sub: [new THREE.Vector3(0.1, 11.1, 2.7), new THREE.Vector3(1.8, 12.9, 3.3), new THREE.Vector3(2.6, 13.8, 3.9)],
    },
    {
      pts: [
        new THREE.Vector3(0.1, 8.1, -0.2),
        new THREE.Vector3(-0.8, 10.4, -2.3),
        new THREE.Vector3(-0.2, 12.6, -4.3),
        new THREE.Vector3(0.9, 13.5, -5.3),
      ],
      r0: 0.46,
      r1: 0.07,
      sub: [new THREE.Vector3(-0.6, 11.2, -3.1), new THREE.Vector3(-2.5, 12.8, -3.9), new THREE.Vector3(-3.4, 13.7, -4.4)],
    },
    {
      pts: [
        new THREE.Vector3(0.2, 8.4, -0.1),
        new THREE.Vector3(-0.4, 11.4, 0.3),
        new THREE.Vector3(0.5, 14.1, -0.4),
      ],
      r0: 0.38,
      r1: 0.06,
    },
  ];

  for (const l of limbs) {
    const bough = new THREE.Mesh(createTaperedTube(l.pts, l.r0, l.r1, 12, 8), barkMat);
    bough.castShadow = true;
    tree.add(bough);
    if (l.sub) {
      const twig = new THREE.Mesh(createTaperedTube(l.sub, l.r0 * 0.55, 0.05, 8, 6), barkMat);
      twig.castShadow = true;
      tree.add(twig);
    }
  }

  return tree;
}

/**
 * Half-buried desert caravan wagon wheel (roadside storytelling detail!)
 */
function createBrokenWagonWheel(woodMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.11, 8, 18), woodMat);
  rim.castShadow = true;
  g.add(rim);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.32, 10), woodMat);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 2.2, 6), woodMat);
    spoke.rotation.z = a;
    spoke.castShadow = true;
    g.add(spoke);
  }
  return g;
}

/**
 * 1. OVERVIEW WORLD (/mua-giai): Epic Fantasy Twilight Sea & 5 Sculpted Realm Islands
 */
export function buildOverviewWorld(): OverviewWorld {
  const root = new THREE.Group();
  const castleEntries: OverviewCastleEntry[] = [];
  const castles: CastleBuildResult[] = [];

  const sky = createSkyDome({
    zenithColor: "#0c1630",
    midColor: "#1d3158",
    horizonColor: "#c47d4e",
    sunColor: "#ffd27d",
    sunDirection: new THREE.Vector3(0.45, 0.18, -0.88),
    cloudTint: "#566c92",
    cloudDensity: 0.54,
    starIntensity: 0.9,
  });
  root.add(sky.mesh);

  // Mystical reflective sea plane
  const seaMat = new THREE.MeshStandardMaterial({
    color: 0x0e1d36,
    emissive: 0x071224,
    emissiveIntensity: 0.55,
    roughness: 0.2,
    metalness: 0.65,
  });
  const seaPlane = new THREE.Mesh(new THREE.CircleGeometry(240, 48), seaMat);
  seaPlane.rotation.x = -Math.PI / 2;
  seaPlane.position.y = -2.8;
  seaPlane.receiveShadow = true;
  root.add(seaPlane);

  const compassRing = new THREE.Mesh(
    new THREE.RingGeometry(33.5, 34.4, 64),
    new THREE.MeshBasicMaterial({
      color: 0xf0c268,
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
    })
  );
  compassRing.rotation.x = -Math.PI / 2;
  compassRing.position.y = -2.55;
  root.add(compassRing);

  const layout: Array<{ id: SeasonId; x: number; z: number; islandColor: number; rimColor: number }> = [
    { id: "s1", x: -25, z: 16, islandColor: 0xd4a465, rimColor: 0x2ec8d6 },
    { id: "s2", x: -13.5, z: -2, islandColor: 0xbad9eb, rimColor: 0x5ca4d6 },
    { id: "s3", x: 0, z: -12, islandColor: 0x3b2c4e, rimColor: 0xf4bb72 },
    { id: "s4", x: 13.5, z: -2, islandColor: 0x1a6870, rimColor: 0x5ae2dc },
    { id: "s5", x: 25, z: 16, islandColor: 0xede8dc, rimColor: 0xf5d47a },
  ];

  const rockTex = createRockTextures("#948c7e", 3);

  for (const item of layout) {
    const islandGroup = new THREE.Group();
    islandGroup.position.set(item.x, 0, item.z);

    const islandTop = new THREE.Mesh(
      new THREE.CylinderGeometry(8.2, 9.6, 2.0, 14),
      new THREE.MeshStandardMaterial({
        color: item.islandColor,
        map: rockTex.map,
        normalMap: rockTex.normalMap,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: 0.78,
        metalness: 0.08,
      })
    );
    islandTop.position.y = -1.1;
    islandTop.receiveShadow = true;
    islandTop.castShadow = true;
    islandGroup.add(islandTop);

    const cliffBase = new THREE.Mesh(
      new THREE.CylinderGeometry(9.4, 7.2, 2.2, 10),
      new THREE.MeshStandardMaterial({
        color: 0x2b2d38,
        normalMap: rockTex.normalMap,
        roughness: 0.9,
      })
    );
    cliffBase.position.y = -2.9;
    islandGroup.add(cliffBase);

    const waterRing = new THREE.Mesh(
      new THREE.RingGeometry(9.4, 10.7, 28),
      new THREE.MeshBasicMaterial({
        color: item.rimColor,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
      })
    );
    waterRing.rotation.x = -Math.PI / 2;
    waterRing.position.y = -2.45;
    islandGroup.add(waterRing);

    const castle = buildSeasonCastle(item.id, 0.37);
    castle.group.position.y = -0.1;
    castle.group.rotation.y = Math.atan2(-item.x, 58 - item.z) * 0.45;
    islandGroup.add(castle.group);
    castles.push(castle);

    islandGroup.traverse((child) => {
      child.userData = { ...child.userData, castleId: item.id };
    });

    root.add(islandGroup);

    castleEntries.push({
      id: item.id,
      group: islandGroup,
      anchor: new THREE.Vector3(item.x, 11.4, item.z),
      flyTarget: new THREE.Vector3(item.x * 0.85, 8.5, item.z + 18),
    });
  }

  const dust = createAtmosphericParticles(200, "rgba(255,232,168,1)", 95, 28, 70, 0.85, 0);
  root.add(dust.points);

  return {
    root,
    castles: castleEntries,
    update: (elapsed: number) => {
      sky.uniforms.uTime.value = elapsed;
      dust.update(elapsed);
      castles.forEach((c, idx) => c.update(elapsed + idx * 0.6));
    },
    dispose: () => disposeObject(root),
  };
}

/**
 * 2. JOURNEY WORLD (/seasons/s1..s5): High-Detail PBR 128x128 Terrain, Vertex Color Blending,
 *    Sculpted Spline Trees & Cacti, Rock+Scree Formations, Bespoke Sky Domes & Castle Finale
 */
export function buildSeasonJourneyWorld(seasonId: SeasonId): SeasonJourneyWorld {
  const root = new THREE.Group();
  const rand = seededRand(seasonId.charCodeAt(1) * 97 + 13);

  // 1. Bespoke Cinematic Atmospheric Sky Dome for ALL 5 SEASONS!
  const skyConfigs: Record<SeasonId, Parameters<typeof createSkyDome>[0]> = {
    s1: {
      zenithColor: "#2d6094",
      midColor: "#cc9a62",
      horizonColor: "#f7d49a",
      sunColor: "#ffe4a0",
      sunDirection: new THREE.Vector3(0.58, 0.36, -0.72),
      cloudTint: "#f7e0b8",
      cloudDensity: 0.48,
      starIntensity: 0,
    },
    s2: {
      zenithColor: "#0d2240",
      midColor: "#2c5f8a",
      horizonColor: "#c8e9fa",
      sunColor: "#e6f7ff",
      sunDirection: new THREE.Vector3(0.42, 0.28, -0.86),
      cloudTint: "#cde8f7",
      cloudDensity: 0.56,
      starIntensity: 0.45,
      auroraIntensity: 0.85, // Shimmering arctic aurora ribbons!
    },
    s3: {
      zenithColor: "#0e0c24",
      midColor: "#3e2654",
      horizonColor: "#f0944d",
      sunColor: "#ffbc66",
      sunDirection: new THREE.Vector3(0.28, 0.14, -0.95),
      cloudTint: "#7a4e73",
      cloudDensity: 0.58,
      starIntensity: 1.0, // Twinkling twilight stars!
    },
    s4: {
      zenithColor: "#0e2b3b",
      midColor: "#1f5e6e",
      horizonColor: "#9ee0dc",
      sunColor: "#dcfaf5",
      sunDirection: new THREE.Vector3(-0.42, 0.3, -0.85),
      cloudTint: "#6da4ab",
      cloudDensity: 0.72,
      starIntensity: 0,
    },
    s5: {
      zenithColor: "#3b7ab8",
      midColor: "#a2cde8",
      horizonColor: "#fff1d6",
      sunColor: "#ffe5a3",
      sunDirection: new THREE.Vector3(0.48, 0.34, -0.81),
      cloudTint: "#ffffff",
      cloudDensity: 0.7,
      starIntensity: 0,
    },
  };
  const sky = createSkyDome(skyConfigs[seasonId]);
  root.add(sky.mesh);

  // Winding S-curve road X(z) from z=118 -> z=0
  const roadX = (z: number): number => {
    const u = THREE.MathUtils.clamp(z / 118, 0, 1);
    return Math.sin(u * Math.PI * 1.65) * 11.5 * Math.pow(u, 0.72);
  };

  const heightAt = (x: number, z: number): number => {
    // S4 (Ocean) & S5 (Cloud Sea): player walks on an elevated pier/skybridge over open ocean / cloud sea!
    if (seasonId === "s4") {
      const gentleArch = Math.exp(-Math.pow((z - 58) / 36, 2)) * 1.2;
      return 2.1 + gentleArch;
    }
    if (seasonId === "s5") {
      const skyArch = Math.exp(-Math.pow((z - 60) / 34, 2)) * 2.8;
      return 3.2 + skyArch;
    }

    const rx = roadX(z);
    const distRoad = Math.abs(x - rx);
    const flatPlaza = THREE.MathUtils.smoothstep(z, 8, 28);

    const ridge = Math.exp(-Math.pow((z - 58) / 24, 2)) * (seasonId === "s2" ? 3.2 : 5.2);
    const startSlope = Math.exp(-Math.pow((z - 112) / 26, 2)) * 1.4;

    if (seasonId === "s2") {
      // S2: Frozen Glacial Gorge — flat icy river road flanked by steep towering glacial canyon walls!
      const gorgeWall =
        Math.pow(THREE.MathUtils.smoothstep(distRoad, 4.6, 26), 1.35) * 16.5 * flatPlaza +
        Math.sin(x * 0.14 + z * 0.08) * 1.8 * THREE.MathUtils.smoothstep(distRoad, 5.5, 18) * flatPlaza;
      return (ridge + gorgeWall) * flatPlaza;
    }

    // S1 (Desert Dunes) & S3 (Dark Twilight Hills)
    const sideDune =
      (Math.sin(x * 0.075 + z * 0.045) * 3.4 +
        Math.cos(x * 0.048 - z * 0.065) * 2.5 +
        Math.sin(x * 0.16 - z * 0.12) * 0.65) *
      THREE.MathUtils.smoothstep(distRoad, 4.2, 20) *
      flatPlaza;

    const roadShoulder = Math.min(distRoad * 0.055, 1.55) * flatPlaza;
    return (ridge + startSlope + sideDune + roadShoulder) * flatPlaza;
  };

  // Animated shader surfaces for S4 (Ocean) and S5 (Cloud Sea)
  let oceanMat: THREE.ShaderMaterial | null = null;
  let cloudSeaMat: THREE.ShaderMaterial | null = null;
  const sandTex = createSandTextures(26);
  const iceTex = createIceTextures(4, 22);
  const cobbleTex = createCobbleRoadTextures(2, 16);
  const pierWoodTex = createWoodPlankTextures(1, 28);
  const marbleRoadTex = createMarbleRoadTextures(2, 20);

  // 2. Biome-Specific Ground / Ocean / Cloud Sea
  if (seasonId === "s4") {
    // S4: Infinite Animated Stormy Ocean surging beneath the pier & seawall!
    oceanMat = createOceanWaterMaterial();
    const oceanGeo = new THREE.PlaneGeometry(360, 360, 96, 96);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    oceanMesh.position.set(0, 0.0, 46);
    root.add(oceanMesh);
  } else if (seasonId === "s5") {
    // S5: Infinite Billowing Sunlit Cloud-Sea + Volumetric 3D Fluffy Cloud Clusters!
    cloudSeaMat = createCloudSeaMaterial();
    const cloudFloorGeo = new THREE.PlaneGeometry(380, 380, 84, 84);
    cloudFloorGeo.rotateX(-Math.PI / 2);
    const cloudFloor = new THREE.Mesh(cloudFloorGeo, cloudSeaMat);
    cloudFloor.position.set(0, -6.5, 46);
    root.add(cloudFloor);

    // 65 fluffy 3D sunlit cloud puffs floating beneath & around the skybridge
    const puffGeo = new THREE.SphereGeometry(1, 10, 8);
    const puffMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdcebf7,
      emissiveIntensity: 0.35,
      roughness: 0.95,
    });
    const cloudInst = new THREE.InstancedMesh(puffGeo, puffMat, 195);
    const cDummy = new THREE.Object3D();
    let cIdx = 0;
    for (let c = 0; c < 65; c++) {
      const cz = -20 + rand() * 165;
      const cx = (rand() - 0.5) * 140;
      const cy = -5.5 + rand() * 5.2;
      // 3 overlapping puffs per cloud cluster
      for (let p = 0; p < 3; p++) {
        const s = 3.2 + rand() * 4.8;
        cDummy.position.set(cx + (p - 1) * s * 0.75, cy + (p === 1 ? 0.9 : 0), cz + (rand() - 0.5) * 3);
        cDummy.scale.set(s * 1.45, s * 0.58, s * 1.15);
        cDummy.updateMatrix();
        cloudInst.setMatrixAt(cIdx++, cDummy.matrix);
      }
    }
    cloudInst.instanceMatrix.needsUpdate = true;
    root.add(cloudInst);
  } else {
    // S1 (Desert), S2 (Frozen Ice Gorge), S3 (Dark Night Terrain): 128x128 PBR Heightfield
    const terrainGeo = new THREE.PlaneGeometry(240, 240, 128, 128);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(posAttr.count * 3);

    const biomePalettes: Record<"s1" | "s2" | "s3", { crest: THREE.Color; valley: THREE.Color; roadEdge: THREE.Color }> = {
      s1: {
        crest: new THREE.Color(0xffe7c2),
        valley: new THREE.Color(0xc48b56),
        roadEdge: new THREE.Color(0xab7946),
      },
      s2: {
        crest: new THREE.Color(0xf4fbff),
        valley: new THREE.Color(0x6da7cc),
        roadEdge: new THREE.Color(0x88c8eb),
      },
      s3: {
        crest: new THREE.Color(0x302442),
        valley: new THREE.Color(0x130e21),
        roadEdge: new THREE.Color(0x211933),
      },
    };
    const pal = biomePalettes[seasonId];
    const tmpCol = new THREE.Color();

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i) + 46;
      const y = heightAt(x, z);
      posAttr.setZ(i, z);
      posAttr.setY(i, y);

      const hNorm = THREE.MathUtils.clamp((y + 2.0) / (seasonId === "s2" ? 16.0 : 10.0), 0, 1);
      const distRoad = Math.abs(x - roadX(z));
      const roadBlend = 1 - THREE.MathUtils.smoothstep(distRoad, 2.2, 7.5);

      tmpCol.lerpColors(pal.valley, pal.crest, hNorm);
      tmpCol.lerp(pal.roadEdge, roadBlend * 0.55);
      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;
    }
    terrainGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat =
      seasonId === "s2"
        ? new THREE.MeshStandardMaterial({
            vertexColors: true,
            map: iceTex.map,
            normalMap: iceTex.normalMap,
            normalScale: new THREE.Vector2(1.0, 1.0),
            roughness: 0.34,
            metalness: 0.16,
          })
        : new THREE.MeshStandardMaterial({
            vertexColors: true,
            map: sandTex.map,
            normalMap: sandTex.normalMap,
            normalScale: new THREE.Vector2(1.15, 1.15),
            roughnessMap: sandTex.roughnessMap,
            roughness: seasonId === "s3" ? 0.94 : 0.9,
            metalness: 0.04,
          });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.receiveShadow = true;
    root.add(terrainMesh);
  }

  // 3. Continuous Road / Ice Glacier / Night Stone / Ocean Pier / Cloud Skybridge Ribbon
  const buildRoadRibbon = (
    zStart: number,
    zEnd: number,
    halfWidth: number,
    segments: number,
    mat: THREE.Material,
    yLift = 0.09,
    thickness = 0
  ) => {
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= segments; i++) {
      const f = i / segments;
      const z = THREE.MathUtils.lerp(zStart, zEnd, f);
      const cx = roadX(z);
      const dz = 0.5;
      const dx = roadX(z + dz) - roadX(z - dz);
      const len = Math.hypot(dx, dz * 2) || 1;
      const nx = (dz * 2) / len;
      const nz = -dx / len;

      const lx = cx - nx * halfWidth;
      const lz = z - nz * halfWidth;
      const rx = cx + nx * halfWidth;
      const rz = z + nz * halfWidth;

      const ly = heightAt(lx, lz) + yLift;
      const ry = heightAt(rx, rz) + yLift;
      positions.push(lx, ly, lz);
      positions.push(rx, ry, rz);

      uvs.push(0, f);
      uvs.push(1, f);

      if (i < segments) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    if (thickness > 0) mesh.castShadow = true;
    return mesh;
  };

  const ruinStoneTex = createStoneMasonryTextures(
    seasonId === "s2" ? "#b7d7eb" : seasonId === "s3" ? "#433a57" : seasonId === "s5" ? "#f2efe6" : "#c9a87e",
    seasonId === "s2" ? "#5a7c96" : seasonId === "s3" ? "#1c162b" : seasonId === "s5" ? "#b8c3ce" : "#7d6040",
    2,
    2
  );
  const ruinStoneMat = new THREE.MeshStandardMaterial({
    map: ruinStoneTex.map,
    normalMap: ruinStoneTex.normalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughness: seasonId === "s2" ? 0.35 : 0.82,
  });

  const woodTex = createWoodTextures("#5a3b22", 2);
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    normalMap: woodTex.normalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughness: 0.86,
  });

  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xf0c256,
    emissive: 0x5c3e08,
    emissiveIntensity: 0.25,
    roughness: 0.26,
    metalness: 0.86,
  });

  const warmGlowTex = createGlowSpriteTexture("rgba(255,248,210,1)", "rgba(255,152,32,0.5)");
  const stationFlames: THREE.Object3D[] = [];

  if (seasonId === "s1") {
    // S1: Sandy caravan track with twin wheel ruts -> Flagstone royal causeway
    const dirtTrackMat = new THREE.MeshStandardMaterial({
      color: 0xa17242,
      map: sandTex.map,
      normalMap: sandTex.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.94,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    root.add(buildRoadRibbon(122, 42, 2.55, 72, dirtTrackMat, 0.08));

    const rutMat = new THREE.MeshStandardMaterial({
      color: 0x704923,
      roughness: 0.96,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    for (const offset of [-1.05, 1.05]) {
      const rutPos: number[] = [];
      const rutIdx: number[] = [];
      const segs = 64;
      for (let i = 0; i <= segs; i++) {
        const z = THREE.MathUtils.lerp(120, 44, i / segs);
        const cx = roadX(z) + offset;
        rutPos.push(cx - 0.17, heightAt(cx - 0.17, z) + 0.11, z);
        rutPos.push(cx + 0.17, heightAt(cx + 0.17, z) + 0.11, z);
        if (i < segs) {
          const a = i * 2;
          rutIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      const rGeo = new THREE.BufferGeometry();
      rGeo.setAttribute("position", new THREE.Float32BufferAttribute(rutPos, 3));
      rGeo.setIndex(rutIdx);
      rGeo.computeVertexNormals();
      const rMesh = new THREE.Mesh(rGeo, rutMat);
      rMesh.receiveShadow = true;
      root.add(rMesh);
    }

    const cobbleMat = new THREE.MeshStandardMaterial({
      map: cobbleTex.map,
      normalMap: cobbleTex.normalMap,
      normalScale: new THREE.Vector2(1.25, 1.25),
      roughness: 0.8,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    root.add(buildRoadRibbon(44, 13, 2.85, 42, cobbleMat, 0.1));
  } else if (seasonId === "s2") {
    // S2: Glossy Cracked Glacial Ice River Road!
    const glacierRoadMat = new THREE.MeshStandardMaterial({
      color: 0xdaf4ff,
      map: iceTex.map,
      normalMap: iceTex.normalMap,
      normalScale: new THREE.Vector2(1.3, 1.3),
      roughness: 0.14,
      metalness: 0.28,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    root.add(buildRoadRibbon(122, 13, 3.2, 86, glacierRoadMat, 0.12));

    // Glowing ember braziers & smoldering ember rocks along the frozen path ("Tro Tàn Từ Hỏa Đông")
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0xff6b24,
      emissive: 0xff4500,
      emissiveIntensity: 2.2,
      roughness: 0.4,
    });
    for (let ez = 108; ez >= 20; ez -= 18) {
      const side = (ez / 18) % 2 === 0 ? 1 : -1;
      const ex = roadX(ez) + side * 4.2;
      const ey = heightAt(ex, ez);
      const emberRock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 1), emberMat);
      emberRock.position.set(ex, ey + 0.35, ez);
      root.add(emberRock);

      const eGlow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: warmGlowTex,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.8,
          depthWrite: false,
        })
      );
      eGlow.position.set(ex, ey + 0.75, ez);
      eGlow.scale.set(2.4, 2.4, 1);
      root.add(eGlow);
      stationFlames.push(eGlow);
    }
  } else if (seasonId === "s3") {
    // S3: Dark Moonlit Night Stone Road illuminated by Amber Iron Lanterns!
    const nightStoneMat = new THREE.MeshStandardMaterial({
      color: 0x4b4261,
      map: cobbleTex.map,
      normalMap: cobbleTex.normalMap,
      normalScale: new THREE.Vector2(1.3, 1.3),
      roughness: 0.78,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    root.add(buildRoadRibbon(122, 13, 2.95, 86, nightStoneMat, 0.1));

    // Wrought-iron amber lanterns lighting the dark night road all the way to the castle!
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x1c1824, roughness: 0.5, metalness: 0.7 });
    const lanternOrbMat = new THREE.MeshStandardMaterial({
      color: 0xffe49e,
      emissive: 0xff9b26,
      emissiveIntensity: 2.5,
    });
    for (let lz = 110; lz >= 22; lz -= 16) {
      for (const side of [-1, 1]) {
        if ((lz / 16) % 2 === 0 && side === 1) continue; // alternate sides for natural twilight rhythm
        const lx = roadX(lz) + side * 3.7;
        const ly = heightAt(lx, lz);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 3.8, 6), ironMat);
        post.position.set(lx, ly + 1.9, lz);
        root.add(post);

        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 0.08), ironMat);
        arm.position.set(lx - side * 0.35, ly + 3.65, lz);
        root.add(arm);

        const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), lanternOrbMat);
        orb.position.set(lx - side * 0.7, ly + 3.35, lz);
        root.add(orb);

        const glow = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: warmGlowTex,
            blending: THREE.AdditiveBlending,
            transparent: true,
            opacity: 0.95,
            depthWrite: false,
          })
        );
        glow.position.copy(orb.position);
        glow.scale.set(3.2, 3.2, 1);
        root.add(glow);
        stationFlames.push(glow);

        // Real warm point light illuminating the dark stone road in the night!
        if (lz === 110 || lz === 78 || lz === 46) {
          const pl = new THREE.PointLight(0xffa63d, 6.5, 24, 1.4);
          pl.position.set(lx - side * 0.7, ly + 3.2, lz);
          root.add(pl);
        }
      }
    }
  } else if (seasonId === "s4") {
    // S4: Elevated Wet Wooden Pier & Stone Seawall Bridge directly OVER THE OCEAN!
    const pierMat = new THREE.MeshStandardMaterial({
      map: pierWoodTex.map,
      normalMap: pierWoodTex.normalMap,
      normalScale: new THREE.Vector2(1.25, 1.25),
      roughness: 0.48, // damp wet sea wood
      metalness: 0.12,
      side: THREE.DoubleSide,
    });
    root.add(buildRoadRibbon(122, 42, 2.85, 72, pierMat, 0.0, 0.3));

    const seawallMat = new THREE.MeshStandardMaterial({
      color: 0x5c7c82,
      map: cobbleTex.map,
      normalMap: cobbleTex.normalMap,
      normalScale: new THREE.Vector2(1.3, 1.3),
      roughness: 0.42, // wet sea-sprayed stone
      metalness: 0.18,
      side: THREE.DoubleSide,
    });
    root.add(buildRoadRibbon(42, 11, 3.1, 36, seawallMat, 0.04, 0.4));

    // Wooden dock pilings plunging into the waves + storm bollards along the pier
    for (let pz = 118; pz >= 16; pz -= 6.5) {
      for (const side of [-1, 1]) {
        const px = roadX(pz) + side * 2.95;
        const py = heightAt(px, pz);
        const piling = new THREE.Mesh(
          new THREE.CylinderGeometry(0.26, 0.3, py + 4.2, 8),
          pz > 42 ? woodMat : ruinStoneMat
        );
        piling.position.set(px, py * 0.5 - 1.2, pz);
        piling.castShadow = true;
        root.add(piling);
      }
    }
  } else if (seasonId === "s5") {
    // S5: Elevated White-Marble & Gold-Inlay Skybridge floating ABOVE THE CLOUD SEA!
    const marbleMat = new THREE.MeshStandardMaterial({
      map: marbleRoadTex.map,
      normalMap: marbleRoadTex.normalMap,
      normalScale: new THREE.Vector2(0.95, 0.95),
      roughness: 0.32,
      metalness: 0.15,
      side: THREE.DoubleSide,
    });
    root.add(buildRoadRibbon(122, 11, 3.1, 88, marbleMat, 0.0, 0.4));

    // Carved white-marble bridge balustrades & golden sky-pillars along both sides
    for (let mz = 116; mz >= 16; mz -= 7.5) {
      for (const side of [-1, 1]) {
        const mx = roadX(mz) + side * 3.2;
        const my = heightAt(mx, mz);
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 2.2, 10), ruinStoneMat);
        pillar.position.set(mx, my + 0.9, mz);
        pillar.castShadow = true;
        root.add(pillar);

        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), goldTrimMat);
        cap.position.set(mx, my + 2.15, mz);
        root.add(cap);
      }
    }
  }

  // Carved stone curbing stones flanking the causeway (S1/S3)
  if (seasonId === "s1" || seasonId === "s3") {
    for (let cz = 43; cz >= 15; cz -= 2.8) {
      for (const side of [-1, 1]) {
        const cx = roadX(cz) + side * 3.05;
        const cy = heightAt(cx, cz);
        const curb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 2.3), ruinStoneMat);
        curb.position.set(cx, cy + 0.18, cz);
        curb.rotation.y = Math.atan2(roadX(cz - 1) - roadX(cz + 1), -2) + (rand() - 0.5) * 0.08;
        curb.castShadow = true;
        curb.receiveShadow = true;
        root.add(curb);
      }
    }
  }

  // 4. Distant Horizon Landmarks (Mesas for S1/S2/S3, Sea Stacks for S4, Floating Sky-Islands for S5)
  const rockTex = createRockTextures(
    seasonId === "s1"
      ? "#b57444"
      : seasonId === "s2"
      ? "#7fa8c7"
      : seasonId === "s3"
      ? "#2a203b"
      : seasonId === "s4"
      ? "#2b4f57"
      : "#d4e2ec",
    3
  );
  const mesaMat = new THREE.MeshStandardMaterial({
    map: rockTex.map,
    normalMap: rockTex.normalMap,
    normalScale: new THREE.Vector2(1.1, 1.1),
    roughness: 0.92,
  });

  if (seasonId === "s5") {
    // S5: Distant floating sky-islands suspended in the dawn clouds!
    for (let i = 0; i < 14; i++) {
      const angle = (i / 14) * Math.PI * 2;
      const dist = 68 + rand() * 85;
      const ix = Math.sin(angle) * dist;
      const iz = 46 + Math.cos(angle) * dist;
      const iy = 2 + rand() * 18;
      const ir = 5 + rand() * 9;
      const island = new THREE.Group();
      island.position.set(ix, iy, iz);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(ir, ir * 0.85, 2.2, 8), ruinStoneMat);
      island.add(top);
      const under = new THREE.Mesh(new THREE.ConeGeometry(ir * 0.85, ir * 1.4, 7), mesaMat);
      under.rotation.x = Math.PI;
      under.position.y = -ir * 0.7 - 1.1;
      island.add(under);
      root.add(island);
    }
  } else {
    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2;
      const dist = seasonId === "s4" ? 85 + rand() * 75 : 142 + rand() * 38;
      const mx = Math.sin(angle) * dist;
      const mz = 46 + Math.cos(angle) * dist;
      const mh = seasonId === "s4" ? 14 + rand() * 24 : 20 + rand() * 28;
      const mrTop = seasonId === "s4" ? 3 + rand() * 6 : 9 + rand() * 14;
      const mrBot = mrTop * (1.6 + rand() * 0.45);

      const baseTier = new THREE.Mesh(new THREE.CylinderGeometry(mrBot * 0.78, mrBot, mh * 0.52, 9), mesaMat);
      baseTier.position.set(mx, mh * 0.24 - 2, mz);
      baseTier.rotation.y = rand() * Math.PI;
      root.add(baseTier);

      const upperTier = new THREE.Mesh(new THREE.CylinderGeometry(mrTop, mrBot * 0.74, mh * 0.54, 8), mesaMat);
      upperTier.position.set(mx + (rand() - 0.5) * 4, mh * 0.68 - 2, mz + (rand() - 0.5) * 4);
      upperTier.rotation.y = rand() * Math.PI;
      root.add(upperTier);
    }
  }

  // 5. Finale Citadel at (0, castleY, -4) + Supporting Sea-Island (S4) or Floating Sky-Island (S5)
  const castleY = seasonId === "s4" ? 1.8 : seasonId === "s5" ? 3.2 : -0.35;
  const castle = buildSeasonCastle(seasonId, 1.0);
  castle.group.position.set(0, castleY, -4);
  root.add(castle.group);

  if (seasonId === "s4" || seasonId === "s5") {
    // Grand Island Platform under the S4 Coastal Fortress or S5 Floating Cloud Citadel
    const foundation = new THREE.Mesh(
      new THREE.CylinderGeometry(17.5, seasonId === "s5" ? 5.5 : 22.0, seasonId === "s5" ? 14.0 : 6.0, 12),
      mesaMat
    );
    foundation.position.set(0, castleY - (seasonId === "s5" ? 7.2 : 3.0), -4);
    root.add(foundation);
  }

  // Helper: add a wooden dock platform (S4) or floating sky-island deck (S5) under each of the 3 stations!
  const addStationPlatform = (x: number, y: number, z: number) => {
    if (seasonId === "s4") {
      const dock = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.8, 3.8, 10), mesaMat);
      dock.position.set(x, y - 1.95, z);
      dock.receiveShadow = true;
      root.add(dock);
    } else if (seasonId === "s5") {
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(5.4, 4.8, 1.4, 10), ruinStoneMat);
      deck.position.set(x, y - 0.75, z);
      deck.receiveShadow = true;
      root.add(deck);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(4.8, 7.5, 8), mesaMat);
      cone.rotation.x = Math.PI;
      cone.position.set(x, y - 5.2, z);
      root.add(cone);
    }
  };

  // 6. Three Richly Detailed Interactive 3D Station Landmarks
  const barkTex = createBarkTextures(seasonId === "s3" ? "#261f33" : "#5a3f28", 2, 4);
  const barkMat = new THREE.MeshStandardMaterial({
    map: barkTex.map,
    normalMap: barkTex.normalMap,
    normalScale: new THREE.Vector2(1.35, 1.35),
    roughness: 0.92,
  });

  // --- STATION 1: Đầu đường · Trại nghỉ + Bàn bản đồ + Sổ mở + Đèn lồng ---
  const st1Z = 96;
  const st1X = roadX(st1Z) - 5.9;
  const st1Y = heightAt(st1X, st1Z);
  addStationPlatform(st1X, st1Y, st1Z);
  const campGroup = new THREE.Group();
  campGroup.position.set(st1X, st1Y, st1Z);
  campGroup.rotation.y = 0.48;

  for (const [px, pz] of [
    [-2.4, -1.7],
    [2.4, -1.7],
    [-2.4, 1.7],
    [2.4, 1.7],
  ]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.7, 8), woodMat);
    post.position.set(px, 1.85, pz);
    post.castShadow = true;
    campGroup.add(post);
  }

  // Draped linen desert canopy with realistic curved sag
  const canopyGeo = new THREE.PlaneGeometry(5.6, 4.2, 12, 10);
  canopyGeo.rotateX(-Math.PI / 2);
  const cPos = canopyGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < cPos.count; i++) {
    const cx = cPos.getX(i);
    const cz = cPos.getZ(i);
    const sag = -0.38 * (1 - Math.pow(cx / 2.8, 2)) * (1 - Math.pow(cz / 2.1, 2));
    cPos.setY(i, 3.6 + sag);
  }
  canopyGeo.computeVertexNormals();
  const canopy = new THREE.Mesh(
    canopyGeo,
    new THREE.MeshStandardMaterial({ color: 0xebd9b7, roughness: 0.9, side: THREE.DoubleSide })
  );
  canopy.castShadow = true;
  canopy.receiveShadow = true;
  campGroup.add(canopy);

  // Decorative crimson valance trim along canopy front
  const valance = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 0.28, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x9c3626, roughness: 0.85 })
  );
  valance.position.set(0, 3.45, 2.05);
  campGroup.add(valance);

  // Timber map table + parchment + open glowing handbook
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.16, 1.55), woodMat);
  tableTop.position.set(0, 1.18, 0);
  tableTop.castShadow = true;
  campGroup.add(tableTop);
  for (const [lx, lz] of [
    [-1.05, -0.58],
    [1.05, -0.58],
    [-1.05, 0.58],
    [1.05, 0.58],
  ]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.14), woodMat);
    leg.position.set(lx, 0.58, lz);
    campGroup.add(leg);
  }

  const parchment = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 0.04, 1.08),
    new THREE.MeshStandardMaterial({ color: 0xf5e5c0, roughness: 0.85 })
  );
  parchment.position.set(-0.15, 1.28, 0);
  campGroup.add(parchment);

  const openBook = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.13, 0.66),
    new THREE.MeshStandardMaterial({
      color: 0xfff8df,
      emissive: 0xffc864,
      emissiveIntensity: 0.5,
      roughness: 0.5,
    })
  );
  openBook.position.set(0.35, 1.35, 0.1);
  openBook.rotation.y = -0.22;
  campGroup.add(openBook);

  // Glowing hanging desert lantern + real warm PointLight
  const lantern = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshStandardMaterial({ color: 0xffe8a3, emissive: 0xffa62b, emissiveIntensity: 2.2 })
  );
  lantern.position.set(2.1, 2.75, 1.45);
  campGroup.add(lantern);

  const campLight = new THREE.PointLight(0xffb44d, 4.5, 16, 1.6);
  campLight.position.set(1.6, 2.5, 1.2);
  campGroup.add(campLight);

  const lanternGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: warmGlowTex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    })
  );
  lanternGlow.position.copy(lantern.position);
  lanternGlow.scale.set(2.6, 2.6, 1);
  campGroup.add(lanternGlow);
  stationFlames.push(lanternGlow);

  // Supply crates + wooden barrel beside the camp
  const crate1 = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), woodMat);
  crate1.position.set(-1.75, 0.42, 0.85);
  crate1.rotation.y = 0.35;
  crate1.castShadow = true;
  campGroup.add(crate1);

  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 1.05, 10), woodMat);
  barrel.position.set(-1.95, 0.52, -0.35);
  barrel.castShadow = true;
  campGroup.add(barrel);

  // Half-buried caravan wagon wheel right near the road start (S1 desert only)
  const wheelX = roadX(104) + 4.4;
  const wheelZ = 104;
  if (seasonId === "s1") {
    const wheel = createBrokenWagonWheel(woodMat);
    wheel.position.set(wheelX, heightAt(wheelX, wheelZ) + 0.35, wheelZ);
    wheel.rotation.set(0.55, -0.65, 0.25);
    root.add(wheel);
  }

  campGroup.traverse((c) => {
    c.userData = { ...c.userData, stationType: "guide" as StationType };
  });
  root.add(campGroup);

  // --- STATION 2: Giữa đường · Cây cổ thụ khô spline + Phế tích cát vùi + Khung tranh thật ---
  const st2Z = 56;
  const st2X = roadX(st2Z) + 6.4;
  const st2Y = heightAt(st2X, st2Z);
  addStationPlatform(st2X, st2Y, st2Z);

  const treeX = roadX(59) - 9.4;
  const treeY = heightAt(treeX, 59);
  if (seasonId === "s1" || seasonId === "s3") {
    const ancientTree = createAncientDryTree(barkMat);
    ancientTree.position.set(treeX, treeY - 0.35, 59);
    ancientTree.scale.setScalar(1.28);
    root.add(ancientTree);
  }

  const galleryGroup = new THREE.Group();
  galleryGroup.position.set(st2X, st2Y, st2Z);
  galleryGroup.rotation.y = -0.52;

  // Fluted sandstone ruin pillars + toppled lintel block
  const col1 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.76, 5.2, 12), ruinStoneMat);
  col1.position.set(-2.5, 2.4, -1.2);
  col1.rotation.z = 0.08;
  col1.castShadow = true;
  galleryGroup.add(col1);

  const col1Cap = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.45, 1.75), ruinStoneMat);
  col1Cap.position.set(-2.7, 5.0, -1.2);
  col1Cap.rotation.z = 0.08;
  galleryGroup.add(col1Cap);

  const col2 = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.74, 3.6, 12), ruinStoneMat);
  col2.position.set(2.6, 1.6, -1.6);
  col2.rotation.z = -0.14;
  col2.castShadow = true;
  galleryGroup.add(col2);

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.75, 1.15), ruinStoneMat);
  lintel.position.set(1.4, 0.25, -2.6);
  lintel.rotation.set(0.18, 0.4, -0.12);
  lintel.castShadow = true;
  galleryGroup.add(lintel);

  // Wooden A-frame artist easel displaying actual season artwork
  for (const sx of [-1.1, 1.1]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.8, 0.14), woodMat);
    leg.position.set(sx, 1.85, 0);
    leg.rotation.x = -0.12;
    leg.castShadow = true;
    galleryGroup.add(leg);
  }
  const backLeg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.6, 0.14), woodMat);
  backLeg.position.set(0, 1.75, -1.05);
  backLeg.rotation.x = 0.32;
  galleryGroup.add(backLeg);

  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(3.48, 2.28, 0.18), goldTrimMat);
  frameOuter.position.set(0, 2.35, 0.12);
  frameOuter.rotation.x = -0.12;
  frameOuter.castShadow = true;
  galleryGroup.add(frameOuter);

  const artTex = new THREE.TextureLoader().load(`/images/seasons/${seasonId}.webp`);
  artTex.colorSpace = THREE.SRGBColorSpace;
  const painting = new THREE.Mesh(
    new THREE.PlaneGeometry(3.18, 1.98),
    new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.42 })
  );
  painting.position.set(0, 2.35, 0.23);
  painting.rotation.x = -0.12;
  galleryGroup.add(painting);

  galleryGroup.traverse((c) => {
    c.userData = { ...c.userData, stationType: "gallery" as StationType };
  });
  root.add(galleryGroup);

  // --- STATION 3: Cuối đường · Bia đá huy hiệu + Đuốc + Cờ hiệu trước cổng thành ---
  const st3Z = 18.5;
  const st3X = 6.2;
  const st3Y = heightAt(st3X, st3Z);
  addStationPlatform(st3X, st3Y, st3Z);

  const steleGroup = new THREE.Group();
  steleGroup.position.set(st3X, st3Y, st3Z);
  steleGroup.rotation.y = -0.35;

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.68, 1.9), ruinStoneMat);
  plinth.position.y = 0.34;
  plinth.castShadow = true;
  steleGroup.add(plinth);

  const monolith = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 3.85, 0.65),
    new THREE.MeshStandardMaterial({
      color: 0x2c2b33,
      map: ruinStoneTex.map,
      normalMap: ruinStoneTex.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughness: 0.52,
      metalness: 0.25,
    })
  );
  monolith.position.y = 2.48;
  monolith.castShadow = true;
  steleGroup.add(monolith);

  const runeFrame = new THREE.Mesh(new THREE.BoxGeometry(2.06, 4.0, 0.45), goldTrimMat);
  runeFrame.position.y = 2.48;
  steleGroup.add(runeFrame);

  const crest = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.55, 0),
    new THREE.MeshStandardMaterial({
      color: 0x9cf7ff,
      emissive: 0x27d8ff,
      emissiveIntensity: 1.5,
      roughness: 0.14,
    })
  );
  crest.position.set(0, 5.0, 0);
  steleGroup.add(crest);
  stationFlames.push(crest);

  steleGroup.traverse((c) => {
    c.userData = { ...c.userData, stationType: "details" as StationType };
  });
  root.add(steleGroup);

  // Torch braziers with real PointLights & fluttering war banners along causeway
  const bannerMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0xa83828 : 0x285a84,
    roughness: 0.78,
    side: THREE.DoubleSide,
  });

  for (const bz of [36, 28, 20]) {
    for (const side of [-1, 1]) {
      const bx = roadX(bz) + side * 4.05;
      const by = heightAt(bx, bz);

      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 3.1, 8), ruinStoneMat);
      pillar.position.set(bx, by + 1.55, bz);
      pillar.castShadow = true;
      root.add(pillar);

      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.28, 0.42, 8), goldTrimMat);
      bowl.position.set(bx, by + 3.22, bz);
      root.add(bowl);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: warmGlowTex,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
        })
      );
      glow.position.set(bx, by + 3.78, bz);
      glow.scale.set(2.6, 2.6, 1);
      root.add(glow);
      stationFlames.push(glow);

      if (bz === 20) {
        const torchLight = new THREE.PointLight(0xffa43b, 4.0, 18, 1.5);
        torchLight.position.set(bx, by + 3.9, bz);
        root.add(torchLight);
      }

      if (bz === 28) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 6.4, 6), woodMat);
        pole.position.set(bx + side * 1.15, by + 3.2, bz - 0.5);
        root.add(pole);

        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 2.9), bannerMat);
        cloth.position.set(bx + side * 1.15, by + 4.5, bz - 0.4);
        cloth.rotation.y = side * 0.25;
        root.add(cloth);
      }
    }
  }

  // 7. Dense Natural Flora & Stratified Rock Clusters (strictly outside road & station clear zones!)
  const cactusTex = createCactusTextures();
  const cactusMat = new THREE.MeshStandardMaterial({
    map: cactusTex.map,
    normalMap: cactusTex.normalMap,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughness: 0.78,
    metalness: 0.02,
  });

  const agaveMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0x4f7848 : 0x56827c,
    roughness: 0.72,
  });

  const scrubMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0x7d6542 : 0x5c6870,
    roughness: 0.94,
  });

  const boulderMat = new THREE.MeshStandardMaterial({
    map: rockTex.map,
    normalMap: rockTex.normalMap,
    normalScale: new THREE.Vector2(1.35, 1.35),
    roughness: 0.88,
  });

  const iceCrystalMat = new THREE.MeshStandardMaterial({
    color: 0xa6e5ff,
    emissive: 0x1a567a,
    emissiveIntensity: 0.35,
    roughness: 0.12,
    metalness: 0.22,
  });

  const clearZones = [
    { x: st1X, z: st1Z, r: 9.8 },
    { x: st2X, z: st2Z, r: 9.8 },
    { x: st3X, z: st3Z, r: 8.8 },
    { x: treeX, z: 59, r: 9.2 },
    { x: wheelX, z: wheelZ, r: 4.5 },
  ];

  const isClearForProp = (x: number, z: number, minRoadDist = 5.4): boolean => {
    if (z < 20) return false;
    if (Math.abs(x - roadX(z)) < minRoadDist) return false;
    for (const cz of clearZones) {
      if (Math.hypot(x - cz.x, z - cz.z) < cz.r) return false;
    }
    return true;
  };

  // Sculpted curved Saguaro Cacti (S1), Glacial Ice Spires (S2), or Dark Twisted Night Trees (S3)
  if (seasonId === "s1" || seasonId === "s2" || seasonId === "s3") {
    let placedPrimary = 0;
    for (let tries = 0; tries < 260 && placedPrimary < 32; tries++) {
      const z = 24 + rand() * 98;
      const side = rand() > 0.5 ? 1 : -1;
      const x = roadX(z) + side * (6.5 + rand() * 38);
      if (!isClearForProp(x, z, 6.0)) continue;
      const y = heightAt(x, z);

      if (seasonId === "s1") {
        const s = 0.65 + rand() * 0.65;
        const arms = rand() > 0.65 ? 3 : rand() > 0.25 ? 2 : 1;
        const cactus = createSaguaroCactus(cactusMat, s, arms, tries * 17 + 5);
        cactus.position.set(x, y - 0.12, z);
        cactus.rotation.y = rand() * Math.PI * 2;
        root.add(cactus);
      } else if (seasonId === "s2") {
        // Faceted glacial ice crystal clusters jutting from frozen canyon banks
        const spire = new THREE.Mesh(
          new THREE.ConeGeometry(0.95 + rand() * 0.9, 4.2 + rand() * 4.8, 5),
          iceCrystalMat
        );
        spire.position.set(x, y + 1.8, z);
        spire.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
        spire.castShadow = true;
        root.add(spire);
      } else {
        const tree = createAncientDryTree(barkMat);
        tree.position.set(x, y - 0.2, z);
        tree.scale.setScalar(0.35 + rand() * 0.28);
        tree.rotation.y = rand() * Math.PI * 2;
        root.add(tree);
      }
      placedPrimary++;
    }

    // Dense Desert Agave rosettes & Dry Scrub bushes (S1 & S3)
    if (seasonId === "s1" || seasonId === "s3") {
      let placedFlora = 0;
      for (let tries = 0; tries < 240 && placedFlora < 44; tries++) {
        const z = 24 + rand() * 98;
        const side = rand() > 0.5 ? 1 : -1;
        const x = roadX(z) + side * (3.9 + rand() * 26);
        if (!isClearForProp(x, z, 3.8)) continue;
        const y = heightAt(x, z);

        if (seasonId === "s1" && tries % 2 === 0) {
          const agave = createDesertAgave(agaveMat, 0.72 + rand() * 0.55);
          agave.position.set(x, y - 0.05, z);
          agave.rotation.y = rand() * Math.PI * 2;
          root.add(agave);
        } else {
          const scrub = createDesertScrub(scrubMat, 0.75 + rand() * 0.7, tries * 11 + 3);
          scrub.position.set(x, y - 0.05, z);
          scrub.rotation.y = rand() * Math.PI * 2;
          root.add(scrub);
        }
        placedFlora++;
      }
    }

    // Multi-Rock Stratified Outcrops + Nested Scree Pebbles (S1 Desert, S2 Ice/Snow Rocks, S3 Obsidian Crags)
    const rockGeo = new THREE.DodecahedronGeometry(1.15, 2);
    const rPos = rockGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < rPos.count; i++) {
      const vx = rPos.getX(i);
      const vy = rPos.getY(i) * 0.62;
      const vz = rPos.getZ(i);
      const strata = 0.8 + (Math.sin(vy * 5.2 + vx * 2.1) * 0.5 + 0.5) * 0.35;
      const crag = 0.88 + (Math.cos(vx * 3.4 - vz * 2.9) * 0.5 + 0.5) * 0.24;
      rPos.setXYZ(i, vx * strata * crag, vy * crag, vz * strata * crag);
    }
    rockGeo.computeVertexNormals();

    const maxRockInstances = 180;
    const rockInstanced = new THREE.InstancedMesh(rockGeo, boulderMat, maxRockInstances);
    rockInstanced.castShadow = true;
    rockInstanced.receiveShadow = true;
    const dummy = new THREE.Object3D();
    let rockIdx = 0;

    for (let tries = 0; tries < 240 && rockIdx < maxRockInstances - 5; tries++) {
      const z = 22 + rand() * 102;
      const side = rand() > 0.5 ? 1 : -1;
      const x = roadX(z) + side * (4.6 + rand() * 42);
      if (!isClearForProp(x, z, 4.4)) continue;

      const mainScale = 0.85 + rand() * 1.85;
      const y = heightAt(x, z);
      dummy.position.set(x, y - 0.15, z);
      dummy.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
      dummy.scale.set(mainScale * 1.35, mainScale * 0.8, mainScale);
      dummy.updateMatrix();
      rockInstanced.setMatrixAt(rockIdx++, dummy.matrix);

      for (let k = 0; k < 3 && rockIdx < maxRockInstances; k++) {
        const ka = rand() * Math.PI * 2;
        const kd = mainScale * (0.9 + rand() * 1.15);
        const kx = x + Math.cos(ka) * kd;
        const kz = z + Math.sin(ka) * kd;
        const ks = mainScale * (0.24 + rand() * 0.34);
        dummy.position.set(kx, heightAt(kx, kz) - 0.05, kz);
        dummy.rotation.set(rand(), rand() * Math.PI * 2, rand());
        dummy.scale.set(ks * 1.2, ks * 0.72, ks);
        dummy.updateMatrix();
        rockInstanced.setMatrixAt(rockIdx++, dummy.matrix);
      }
    }
    rockInstanced.count = rockIdx;
    rockInstanced.instanceMatrix.needsUpdate = true;
    root.add(rockInstanced);
  }

  // 8. Atmospheric Particles
  const particleColor =
    seasonId === "s1"
      ? "rgba(255,226,160,1)"
      : seasonId === "s2"
      ? "rgba(235,250,255,1)"
      : seasonId === "s3"
      ? "rgba(255,186,88,1)"
      : seasonId === "s4"
      ? "rgba(215,252,250,1)"
      : "rgba(255,248,225,1)";
  const dust = createAtmosphericParticles(seasonId === "s2" || seasonId === "s3" ? 260 : 180, particleColor, 85, 24, 130, seasonId === "s2" ? 0.62 : 0.76, 58);
  root.add(dust.points);

  // Station anchors
  const stations: StationEntry[] = [
    {
      type: "guide",
      t: 0.16,
      labelAnchor: new THREE.Vector3(st1X, st1Y + 4.8, st1Z),
      hitGroup: campGroup,
    },
    {
      type: "gallery",
      t: 0.52,
      labelAnchor: new THREE.Vector3(st2X, st2Y + 4.9, st2Z),
      hitGroup: galleryGroup,
    },
    {
      type: "details",
      t: 0.88,
      labelAnchor: new THREE.Vector3(st3X, st3Y + 5.7, st3Z),
      hitGroup: steleGroup,
    },
  ];

  // Camera path: Start (z=116) -> Midway ridge (z=68) -> Finale commanding gate framing (z=31)
  const getCameraPose = (t: number, yawOffset: number, pitchOffset: number) => {
    const clampedT = THREE.MathUtils.clamp(t, 0, 1);
    const z = THREE.MathUtils.lerp(116, 31, clampedT);
    const x = roadX(z);
    const groundY = heightAt(x, z);

    const finaleLift = THREE.MathUtils.smoothstep(clampedT, 0.72, 1.0) * 11.5;
    const eyeY = groundY + 4.1 + finaleLift;

    const lookZ = THREE.MathUtils.lerp(z - 22, -4, THREE.MathUtils.smoothstep(clampedT, 0.45, 0.98));
    const lookX = THREE.MathUtils.lerp(roadX(Math.max(0, z - 22)), 0, THREE.MathUtils.smoothstep(clampedT, 0.45, 0.98));
    const lookY = THREE.MathUtils.lerp(
      heightAt(lookX, Math.max(0, lookZ)) + 3.2,
      castleY + 9.2,
      THREE.MathUtils.smoothstep(clampedT, 0.55, 1.0)
    );

    const pos = new THREE.Vector3(x, eyeY, z);
    const baseDir = new THREE.Vector3(lookX - pos.x, lookY - pos.y, lookZ - pos.z).normalize();
    baseDir.applyAxisAngle(new THREE.Vector3(0, 1, 0), yawOffset);
    baseDir.y = THREE.MathUtils.clamp(baseDir.y + pitchOffset, -0.55, 0.45);
    baseDir.normalize();

    return {
      pos,
      lookAt: pos.clone().addScaledVector(baseDir, 28),
    };
  };

  const atmosphere: Record<SeasonId, { sky: number; fog: number; density: number }> = {
    s1: { sky: 0xe6be84, fog: 0xe6c38d, density: 0.0044 },
    s2: { sky: 0xb6daf0, fog: 0xc2e2f5, density: 0.0048 },
    s3: { sky: 0x0d0a1c, fog: 0x151029, density: 0.0072 }, // Deep mysterious night fog!
    s4: { sky: 0x164452, fog: 0x3b7680, density: 0.0045 },
    s5: { sky: 0xdbe9f2, fog: 0xf4f1e6, density: 0.0032 },
  };
  const atmo = atmosphere[seasonId];

  return {
    root,
    skyColor: atmo.sky,
    fogColor: atmo.fog,
    fogDensity: atmo.density,
    stations,
    getCameraPose,
    update: (elapsed: number) => {
      sky.uniforms.uTime.value = elapsed;
      if (oceanMat) oceanMat.uniforms.uTime.value = elapsed;
      if (cloudSeaMat) cloudSeaMat.uniforms.uTime.value = elapsed;
      castle.update(elapsed);
      dust.update(elapsed);
      for (let i = 0; i < stationFlames.length; i++) {
        const obj = stationFlames[i];
        if (obj instanceof THREE.Sprite) {
          const s = 2.45 + Math.sin(elapsed * 8.5 + i * 1.9) * 0.25;
          obj.scale.set(s, s, 1);
        } else {
          obj.rotation.y = elapsed * 1.2;
        }
      }
    },
    dispose: () => disposeObject(root),
  };
}
