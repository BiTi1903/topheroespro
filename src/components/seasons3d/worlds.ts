import * as THREE from "three";
import type { SeasonId } from "@/data/seasons";
import type { StationType } from "@/data/seasons3d";
import { buildSeasonCastle, type CastleBuildResult } from "./castles";
import {
  createSandTextures,
  createStoneMasonryTextures,
  createCobbleRoadTextures,
  createWoodTextures,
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
 * Create drifting atmospheric particle field (desert dust, snow, twilight embers, stardust)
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
    positions[i * 3 + 1] = 1.5 + rand() * spreadY;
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
        posAttr.setX(i, posAttr.getX(i) + Math.sin(elapsed * 0.6 + ph) * 0.015);
        posAttr.setY(i, posAttr.getY(i) + Math.cos(elapsed * 0.45 + ph) * 0.008);
      }
      posAttr.needsUpdate = true;
    },
  };
}

/**
 * Create a sculpted 3D Saguaro Cactus (rounded capsule trunk + curved side arms, NOT a green pipe!)
 */
function createSaguaroCactus(mat: THREE.Material, scale = 1, hasTwoArms = true): THREE.Group {
  const g = new THREE.Group();
  const h = 4.6 * scale;
  const r = 0.42 * scale;

  // Main trunk with rounded dome top
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r * 1.05, h, 9), mat);
  trunk.position.y = h * 0.5;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  g.add(trunk);

  const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 0.92, 9, 6), mat);
  cap.position.y = h;
  cap.castShadow = true;
  g.add(cap);

  // Right arm (horizontal elbow + vertical rise + dome cap)
  const addArm = (side: number, armHeight: number, armRise: number) => {
    const ar = r * 0.72;
    const horiz = new THREE.Mesh(new THREE.CylinderGeometry(ar, ar, 1.15 * scale, 8), mat);
    horiz.rotation.z = Math.PI / 2;
    horiz.position.set(side * 0.68 * scale, armHeight, 0);
    horiz.castShadow = true;
    g.add(horiz);

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(ar * 1.02, 8, 6), mat);
    elbow.position.set(side * 1.24 * scale, armHeight, 0);
    g.add(elbow);

    const vert = new THREE.Mesh(new THREE.CylinderGeometry(ar * 0.92, ar, armRise, 8), mat);
    vert.position.set(side * 1.24 * scale, armHeight + armRise * 0.5, 0);
    vert.castShadow = true;
    g.add(vert);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(ar * 0.92, 8, 6), mat);
    tip.position.set(side * 1.24 * scale, armHeight + armRise, 0);
    g.add(tip);
  };

  addArm(1, h * 0.48, h * 0.34);
  if (hasTwoArms) {
    addArm(-1, h * 0.62, h * 0.28);
  }
  return g;
}

/**
 * Create a sculpted gnarled Ancient Dry World Tree with flared buttress roots
 */
function createAncientDryTree(woodMat: THREE.Material): THREE.Group {
  const tree = new THREE.Group();

  // Twisted tapered main trunk
  const lowerTrunk = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 2.1, 6.2, 9), woodMat);
  lowerTrunk.position.y = 2.8;
  lowerTrunk.rotation.z = 0.08;
  lowerTrunk.castShadow = true;
  lowerTrunk.receiveShadow = true;
  tree.add(lowerTrunk);

  const upperTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 1.15, 5.2, 8), woodMat);
  upperTrunk.position.set(-0.35, 7.6, 0.15);
  upperTrunk.rotation.z = -0.1;
  upperTrunk.castShadow = true;
  tree.add(upperTrunk);

  // 6 Gnarled protruding buttress roots gripping the dune
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const rootLen = 4.2 + (i % 2) * 1.4;
    const rootMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.65, rootLen, 7), woodMat);
    rootMesh.position.set(Math.sin(a) * 2.1, 0.55, Math.cos(a) * 2.1);
    rootMesh.rotation.order = "YXZ";
    rootMesh.rotation.y = a;
    rootMesh.rotation.x = 1.18;
    rootMesh.castShadow = true;
    rootMesh.receiveShadow = true;
    tree.add(rootMesh);
  }

  // Multi-tiered forked dry canopy branches
  const branchSpecs = [
    { pos: [-1.8, 9.6, 0.4], rot: [0.35, 0.2, 0.72], len: 5.2, rTop: 0.12, rBot: 0.48 },
    { pos: [1.9, 9.2, -0.5], rot: [-0.32, -0.4, -0.68], len: 5.5, rTop: 0.14, rBot: 0.5 },
    { pos: [0.3, 10.6, 1.7], rot: [0.75, 0.15, -0.18], len: 4.4, rTop: 0.1, rBot: 0.38 },
    { pos: [-0.9, 10.4, -1.6], rot: [-0.72, 0.1, 0.24], len: 4.6, rTop: 0.1, rBot: 0.4 },
    { pos: [-3.4, 11.2, 1.0], rot: [0.22, 0.3, 1.05], len: 3.1, rTop: 0.08, rBot: 0.22 },
    { pos: [3.6, 10.8, -1.2], rot: [-0.25, -0.2, -1.02], len: 3.2, rTop: 0.08, rBot: 0.24 },
  ];

  for (const b of branchSpecs) {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(b.rTop, b.rBot, b.len, 7), woodMat);
    br.position.set(b.pos[0], b.pos[1], b.pos[2]);
    br.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
    br.castShadow = true;
    tree.add(br);
  }

  return tree;
}

/**
 * 1. OVERVIEW WORLD (/mua-giai): Epic Fantasy Twilight Sea & 5 Sculpted Realm Islands
 */
export function buildOverviewWorld(): OverviewWorld {
  const root = new THREE.Group();
  const castleEntries: OverviewCastleEntry[] = [];
  const castles: CastleBuildResult[] = [];

  // Atmospheric Fantasy Twilight Sky Dome (replaces empty black void!)
  const sky = createSkyDome({
    zenithColor: "#0c1630",
    midColor: "#1d3158",
    horizonColor: "#b8794c",
    sunColor: "#ffcf7a",
    sunDirection: new THREE.Vector3(0.45, 0.18, -0.88),
    cloudTint: "#506488",
    cloudDensity: 0.52,
    starIntensity: 0.85,
  });
  root.add(sky.mesh);

  // Mystical reflective sea / cloud-mist ocean plane below the 5 islands
  const seaMat = new THREE.MeshStandardMaterial({
    color: 0x0e1d36,
    emissive: 0x071224,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.62,
  });
  const seaPlane = new THREE.Mesh(new THREE.CircleGeometry(240, 48), seaMat);
  seaPlane.rotation.x = -Math.PI / 2;
  seaPlane.position.y = -2.8;
  seaPlane.receiveShadow = true;
  root.add(seaPlane);

  // Subtle glowing arcane compass ring on the sea beneath the 5 realms
  const compassRing = new THREE.Mesh(
    new THREE.RingGeometry(33.5, 34.4, 64),
    new THREE.MeshBasicMaterial({
      color: 0xf0c268,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
    })
  );
  compassRing.rotation.x = -Math.PI / 2;
  compassRing.position.y = -2.55;
  root.add(compassRing);

  // Compact horseshoe arc so all 5 castles fit cleanly on both desktop and mobile
  const layout: Array<{ id: SeasonId; x: number; z: number; islandColor: number; rimColor: number }> = [
    { id: "s1", x: -25, z: 16, islandColor: 0xd4a465, rimColor: 0x2ec8d6 },
    { id: "s2", x: -13.5, z: -2, islandColor: 0xbad9eb, rimColor: 0x5ca4d6 },
    { id: "s3", x: 0, z: -12, islandColor: 0x3b2c4e, rimColor: 0xf4bb72 },
    { id: "s4", x: 13.5, z: -2, islandColor: 0x1a6870, rimColor: 0x5ae2dc },
    { id: "s5", x: 25, z: 16, islandColor: 0xede8dc, rimColor: 0xf5d47a },
  ];

  const stoneTex = createStoneMasonryTextures("#9c9588", "#504a42", 4, 2);

  for (const item of layout) {
    const islandGroup = new THREE.Group();
    islandGroup.position.set(item.x, 0, item.z);

    // Sculpted layered biome island with rocky cliff underside
    const islandTop = new THREE.Mesh(
      new THREE.CylinderGeometry(8.2, 9.6, 2.0, 12),
      new THREE.MeshStandardMaterial({
        color: item.islandColor,
        map: stoneTex.map,
        bumpMap: stoneTex.bumpMap,
        bumpScale: 0.14,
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
        roughness: 0.9,
      })
    );
    cliffBase.position.y = -2.9;
    islandGroup.add(cliffBase);

    // Glowing water / arcane aura ring around each island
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

    // Castle mesh on top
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

  // Golden floating stardust particles
  const dust = createAtmosphericParticles(180, "rgba(255,232,168,1)", 95, 28, 70, 0.85, 0);
  root.add(dust.points);

  return {
    root,
    castles: castleEntries,
    update: (elapsed: number) => {
      sky.uniforms.uTime.value = elapsed;
      dust.update(elapsed);
      castles.forEach((c, idx) => {
        c.update(elapsed + idx * 0.6);
      });
    },
    dispose: () => disposeObject(root),
  };
}

/**
 * 2. JOURNEY WORLD (/seasons/s1..s5): Full-screen sculpted 3D road, PBR terrain, sky dome, mesas, 3 landmarks & castle finale
 */
export function buildSeasonJourneyWorld(seasonId: SeasonId): SeasonJourneyWorld {
  const root = new THREE.Group();
  const rand = seededRand(seasonId.charCodeAt(1) * 97 + 13);

  // 1. Atmospheric Sky Dome per season
  const skyConfigs: Record<SeasonId, Parameters<typeof createSkyDome>[0]> = {
    s1: {
      zenithColor: "#356696",
      midColor: "#cc9d66",
      horizonColor: "#f7d49a",
      sunColor: "#ffe29e",
      sunDirection: new THREE.Vector3(0.58, 0.36, -0.72),
      cloudTint: "#f7e0b8",
      cloudDensity: 0.48,
      starIntensity: 0,
    },
    s2: {
      zenithColor: "#142a46",
      midColor: "#3c6d94",
      horizonColor: "#cfe8f8",
      sunColor: "#e6f6ff",
      sunDirection: new THREE.Vector3(0.42, 0.34, -0.84),
      cloudTint: "#d4ecfa",
      cloudDensity: 0.62,
      starIntensity: 0.15,
    },
    s3: {
      zenithColor: "#121028",
      midColor: "#3c2952",
      horizonColor: "#e89852",
      sunColor: "#ffba66",
      sunDirection: new THREE.Vector3(0.32, 0.16, -0.93),
      cloudTint: "#6e4b6e",
      cloudDensity: 0.55,
      starIntensity: 0.9,
    },
    s4: {
      zenithColor: "#123242",
      midColor: "#266470",
      horizonColor: "#9fd6d4",
      sunColor: "#d9f8f4",
      sunDirection: new THREE.Vector3(-0.45, 0.32, -0.83),
      cloudTint: "#6da1a8",
      cloudDensity: 0.72,
      starIntensity: 0,
    },
    s5: {
      zenithColor: "#5e95c4",
      midColor: "#b8d6eb",
      horizonColor: "#fff4df",
      sunColor: "#ffe9b0",
      sunDirection: new THREE.Vector3(0.48, 0.38, -0.79),
      cloudTint: "#ffffff",
      cloudDensity: 0.68,
      starIntensity: 0,
    },
  };
  const sky = createSkyDome(skyConfigs[seasonId]);
  root.add(sky.mesh);

  // Winding S-curve road X(z) from z=118 (start) -> z=0 (castle gate)
  const roadX = (z: number): number => {
    const u = THREE.MathUtils.clamp(z / 118, 0, 1);
    return Math.sin(u * Math.PI * 1.65) * 11.5 * Math.pow(u, 0.72);
  };

  // Sculpted heightfield Y(x, z): gentle start valley, scenic dune ridge at midway (z≈58), flat grand plaza near castle (z<22)
  const heightAt = (x: number, z: number): number => {
    const rx = roadX(z);
    const distRoad = Math.abs(x - rx);
    const flatPlaza = THREE.MathUtils.smoothstep(z, 8, 28);

    // Midway ridge climb so castle reveals dramatically as player crests z≈58
    const ridge = Math.exp(-Math.pow((z - 58) / 24, 2)) * 5.2;
    const startSlope = Math.exp(-Math.pow((z - 112) / 26, 2)) * 1.4;

    // Natural side dunes framing the valley
    const sideDune =
      (Math.sin(x * 0.075 + z * 0.045) * 3.2 + Math.cos(x * 0.048 - z * 0.065) * 2.4) *
      THREE.MathUtils.smoothstep(distRoad, 4.2, 20) *
      flatPlaza;

    // Slight banking along road edges
    const roadShoulder = Math.min(distRoad * 0.05, 1.4) * flatPlaza;

    return (ridge + startSlope + sideDune + roadShoulder) * flatPlaza;
  };

  // 2. Sculpted PBR Terrain Mesh (80x80 with sand albedo + wind-ripple bump map)
  const terrainGeo = new THREE.PlaneGeometry(240, 240, 80, 80);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i) + 46;
    posAttr.setZ(i, z);
    posAttr.setY(i, heightAt(x, z));
  }
  terrainGeo.computeVertexNormals();

  const sandTex = createSandTextures(24);
  const biomeTint: Record<SeasonId, number> = {
    s1: 0xffffff,
    s2: 0xd6ecfa,
    s3: 0x625075,
    s4: 0x6c9296,
    s5: 0xf7f5ee,
  };

  const terrainMat = new THREE.MeshStandardMaterial({
    color: biomeTint[seasonId],
    map: sandTex.map,
    bumpMap: sandTex.bumpMap,
    bumpScale: 0.45,
    roughness: seasonId === "s2" ? 0.55 : 0.88,
    metalness: 0.03,
  });
  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  root.add(terrainMesh);

  // 3. Continuous Terrain-Conforming Road Ribbon (tracks -> cobblestone causeway)
  const buildRoadRibbon = (
    zStart: number,
    zEnd: number,
    halfWidth: number,
    segments: number,
    mat: THREE.Material,
    yLift = 0.09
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

      positions.push(lx, heightAt(lx, lz) + yLift, lz);
      positions.push(rx, heightAt(rx, rz) + yLift, rz);

      uvs.push(0, f);
      uvs.push(1, f);

      if (i < segments) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    return mesh;
  };

  // Dirt/sand caravan track from start (z=122) to midway (z=42)
  const dirtTrackMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0x9c6e3d : 0x5c6876,
    bumpMap: sandTex.bumpMap,
    bumpScale: 0.25,
    roughness: 0.94,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  root.add(buildRoadRibbon(122, 42, 2.35, 64, dirtTrackMat, 0.08));

  // Twin cart wheel ruts along the sandy section
  const rutMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0x734d27 : 0x3f4954,
    roughness: 0.96,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  for (const offset of [-1.05, 1.05]) {
    const rutPos: number[] = [];
    const rutIdx: number[] = [];
    const segs = 56;
    for (let i = 0; i <= segs; i++) {
      const z = THREE.MathUtils.lerp(120, 44, i / segs);
      const cx = roadX(z) + offset;
      rutPos.push(cx - 0.16, heightAt(cx - 0.16, z) + 0.11, z);
      rutPos.push(cx + 0.16, heightAt(cx + 0.16, z) + 0.11, z);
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

  // Flagstone / cobblestone royal causeway from midway (z=44) straight to the castle bridge (z=13)
  const cobbleTex = createCobbleRoadTextures(2, 14);
  const cobbleMat = new THREE.MeshStandardMaterial({
    map: cobbleTex.map,
    bumpMap: cobbleTex.bumpMap,
    bumpScale: 0.28,
    roughness: 0.82,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  root.add(buildRoadRibbon(44, 13, 2.7, 36, cobbleMat, 0.1));

  // 4. Distant Monumental Mesas / Mountains ringing the horizon
  const mesaMat = new THREE.MeshStandardMaterial({
    color:
      seasonId === "s1"
        ? 0xb87b4b
        : seasonId === "s2"
        ? 0x7da4c2
        : seasonId === "s3"
        ? 0x2d2140
        : seasonId === "s4"
        ? 0x25535c
        : 0xd9e4ec,
    roughness: 0.92,
  });

  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const dist = 148 + rand() * 34;
    const mx = Math.sin(angle) * dist;
    const mz = 46 + Math.cos(angle) * dist;
    const mh = 18 + rand() * 26;
    const mrTop = 10 + rand() * 14;
    const mrBot = mrTop * (1.55 + rand() * 0.4);
    const mesa = new THREE.Mesh(new THREE.CylinderGeometry(mrTop, mrBot, mh, 7), mesaMat);
    mesa.position.set(mx, mh * 0.42 - 2, mz);
    mesa.rotation.y = rand() * Math.PI;
    root.add(mesa);
  }

  // 5. Build the Finale Citadel at (0, 0, -4) facing +Z toward the player!
  const castle = buildSeasonCastle(seasonId, 1.0);
  castle.group.position.set(0, -0.35, -4);
  root.add(castle.group);

  // 6. Three Interactive 3D Station Landmarks (with clear-zone coordinates)
  const woodTex = createWoodTextures("#614025", 2);
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex.map,
    bumpMap: woodTex.bumpMap,
    bumpScale: 0.25,
    roughness: 0.86,
  });

  const ruinStoneTex = createStoneMasonryTextures("#c7a67d", "#7d6040", 2, 2);
  const ruinStoneMat = new THREE.MeshStandardMaterial({
    map: ruinStoneTex.map,
    bumpMap: ruinStoneTex.bumpMap,
    bumpScale: 0.25,
    roughness: 0.84,
  });

  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xf0c256,
    emissive: 0x5c3e08,
    emissiveIntensity: 0.25,
    roughness: 0.28,
    metalness: 0.85,
  });

  const warmGlowTex = createGlowSpriteTexture("rgba(255,248,210,1)", "rgba(255,152,32,0.5)");
  const stationFlames: THREE.Object3D[] = [];

  // --- STATION 1: Đầu đường · Trại nghỉ sa mạc + Bàn bản đồ + Cuốn sổ mở (Cẩm nang mùa) ---
  const st1Z = 96;
  const st1X = roadX(st1Z) - 5.8;
  const st1Y = heightAt(st1X, st1Z);
  const campGroup = new THREE.Group();
  campGroup.position.set(st1X, st1Y, st1Z);
  campGroup.rotation.y = 0.48;

  // Wooden corner posts
  for (const [px, pz] of [
    [-2.4, -1.7],
    [2.4, -1.7],
    [-2.4, 1.7],
    [2.4, 1.7],
  ]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.6, 8), woodMat);
    post.position.set(px, 1.8, pz);
    post.castShadow = true;
    campGroup.add(post);
  }

  // Draped linen desert canopy with realistic curved sag
  const canopyGeo = new THREE.PlaneGeometry(5.5, 4.1, 10, 8);
  canopyGeo.rotateX(-Math.PI / 2);
  const cPos = canopyGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < cPos.count; i++) {
    const cx = cPos.getX(i);
    const cz = cPos.getZ(i);
    const sag = -0.35 * (1 - Math.pow(cx / 2.75, 2)) * (1 - Math.pow(cz / 2.05, 2));
    cPos.setY(i, 3.55 + sag);
  }
  canopyGeo.computeVertexNormals();
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0xe8d5b5,
    roughness: 0.9,
    side: THREE.DoubleSide,
  });
  const canopy = new THREE.Mesh(canopyGeo, canopyMat);
  canopy.castShadow = true;
  canopy.receiveShadow = true;
  campGroup.add(canopy);

  // Timber map table + open tome
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 1.5), woodMat);
  tableTop.position.set(0, 1.18, 0);
  tableTop.castShadow = true;
  campGroup.add(tableTop);
  for (const [lx, lz] of [
    [-1.0, -0.55],
    [1.0, -0.55],
    [-1.0, 0.55],
    [1.0, 0.55],
  ]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.14), woodMat);
    leg.position.set(lx, 0.58, lz);
    campGroup.add(leg);
  }

  // Parchment map + open glowing golden handbook
  const parchment = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.04, 1.05),
    new THREE.MeshStandardMaterial({ color: 0xf4e3be, roughness: 0.85 })
  );
  parchment.position.set(-0.15, 1.28, 0);
  campGroup.add(parchment);

  const openBook = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.12, 0.65),
    new THREE.MeshStandardMaterial({
      color: 0xfff6dc,
      emissive: 0xffc864,
      emissiveIntensity: 0.45,
      roughness: 0.55,
    })
  );
  openBook.position.set(0.35, 1.34, 0.1);
  openBook.rotation.y = -0.22;
  campGroup.add(openBook);

  // Glowing hanging desert lantern
  const lantern = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshStandardMaterial({ color: 0xffe8a3, emissive: 0xffa62b, emissiveIntensity: 2.0 })
  );
  lantern.position.set(2.1, 2.75, 1.45);
  campGroup.add(lantern);

  const lanternGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: warmGlowTex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
  );
  lanternGlow.position.copy(lantern.position);
  lanternGlow.scale.set(2.6, 2.6, 1);
  campGroup.add(lanternGlow);
  stationFlames.push(lanternGlow);

  // Wooden supply crate beside table
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), woodMat);
  crate.position.set(-1.75, 0.42, 0.85);
  crate.rotation.y = 0.35;
  crate.castShadow = true;
  campGroup.add(crate);

  campGroup.traverse((c) => {
    c.userData = { ...c.userData, stationType: "guide" as StationType };
  });
  root.add(campGroup);

  // --- STATION 2: Giữa đường · Cây cổ thụ khô + Phế tích cát vùi + Khung tranh (Hình ảnh mùa) ---
  const st2Z = 56;
  const st2X = roadX(st2Z) + 6.4;
  const st2Y = heightAt(st2X, st2Z);

  // Sculpted ancient dry World Tree on the opposite ridge
  const treeX = roadX(59) - 9.2;
  const treeY = heightAt(treeX, 59);
  const ancientTree = createAncientDryTree(woodMat);
  ancientTree.position.set(treeX, treeY - 0.3, 59);
  ancientTree.scale.setScalar(1.25);
  root.add(ancientTree);

  // Sand-buried stone ruin archway + wooden gallery easel
  const galleryGroup = new THREE.Group();
  galleryGroup.position.set(st2X, st2Y, st2Z);
  galleryGroup.rotation.y = -0.52;

  // Broken sandstone columns
  const col1 = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.78, 5.2, 8), ruinStoneMat);
  col1.position.set(-2.4, 2.4, -1.2);
  col1.rotation.z = 0.09;
  col1.castShadow = true;
  galleryGroup.add(col1);

  const col2 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.75, 3.6, 8), ruinStoneMat);
  col2.position.set(2.5, 1.6, -1.6);
  col2.rotation.z = -0.14;
  col2.castShadow = true;
  galleryGroup.add(col2);

  // Wooden A-frame artist easel displaying the real season artwork!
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

  // Gold-framed canvas showing actual /images/seasons/sX.webp artwork
  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(3.45, 2.25, 0.18), goldTrimMat);
  frameOuter.position.set(0, 2.35, 0.12);
  frameOuter.rotation.x = -0.12;
  frameOuter.castShadow = true;
  galleryGroup.add(frameOuter);

  const artTex = new THREE.TextureLoader().load(`/images/seasons/${seasonId}.webp`);
  artTex.colorSpace = THREE.SRGBColorSpace;
  const painting = new THREE.Mesh(
    new THREE.PlaneGeometry(3.15, 1.95),
    new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.45 })
  );
  painting.position.set(0, 2.35, 0.23);
  painting.rotation.x = -0.12;
  galleryGroup.add(painting);

  galleryGroup.traverse((c) => {
    c.userData = { ...c.userData, stationType: "gallery" as StationType };
  });
  root.add(galleryGroup);

  // --- STATION 3: Cuối đường · Bia đá huy hiệu + Cờ hiệu + Đuốc dẫn cổng (Chi tiết mùa) ---
  const st3Z = 18.5;
  const st3X = 6.2;
  const st3Y = heightAt(st3X, st3Z);

  const steleGroup = new THREE.Group();
  steleGroup.position.set(st3X, st3Y, st3Z);
  steleGroup.rotation.y = -0.35;

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 1.8), ruinStoneMat);
  plinth.position.y = 0.32;
  plinth.castShadow = true;
  steleGroup.add(plinth);

  const monolith = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 3.8, 0.65),
    new THREE.MeshStandardMaterial({
      color: 0x2c2b33,
      map: ruinStoneTex.map,
      bumpMap: ruinStoneTex.bumpMap,
      bumpScale: 0.22,
      roughness: 0.55,
      metalness: 0.25,
    })
  );
  monolith.position.y = 2.45;
  monolith.castShadow = true;
  steleGroup.add(monolith);

  const runeFrame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 3.95, 0.45), goldTrimMat);
  runeFrame.position.y = 2.45;
  steleGroup.add(runeFrame);

  const crest = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.55, 0),
    new THREE.MeshStandardMaterial({
      color: 0x9cf7ff,
      emissive: 0x27d8ff,
      emissiveIntensity: 1.4,
      roughness: 0.15,
    })
  );
  crest.position.set(0, 4.95, 0);
  steleGroup.add(crest);
  stationFlames.push(crest);

  steleGroup.traverse((c) => {
    c.userData = { ...c.userData, stationType: "details" as StationType };
  });
  root.add(steleGroup);

  // Torch braziers & war banners lining the stone causeway leading to the castle gate
  const bannerMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0xa83828 : 0x285a84,
    roughness: 0.78,
    side: THREE.DoubleSide,
  });

  for (const bz of [36, 28, 20]) {
    for (const side of [-1, 1]) {
      const bx = roadX(bz) + side * 3.85;
      const by = heightAt(bx, bz);

      // Stone torch pillar
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 3.1, 7), ruinStoneMat);
      pillar.position.set(bx, by + 1.55, bz);
      pillar.castShadow = true;
      root.add(pillar);

      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.28, 0.4, 8), goldTrimMat);
      bowl.position.set(bx, by + 3.2, bz);
      root.add(bowl);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: warmGlowTex,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        })
      );
      glow.position.set(bx, by + 3.75, bz);
      glow.scale.set(2.5, 2.5, 1);
      root.add(glow);
      stationFlames.push(glow);

      // Tall war banner behind alternate torches
      if (bz === 28) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 6.2, 6), woodMat);
        pole.position.set(bx + side * 1.1, by + 3.1, bz - 0.5);
        root.add(pole);

        const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.8), bannerMat);
        cloth.position.set(bx + side * 1.1, by + 4.4, bz - 0.4);
        cloth.rotation.y = side * 0.25;
        root.add(cloth);
      }
    }
  }

  // 7. Real Sculpted Saguaro Cacti & Stratified Desert Boulders (strictly outside road & station clear zones!)
  const cactusMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0x3b6e3c : seasonId === "s2" ? 0x6c8ca3 : 0x355748,
    roughness: 0.82,
    metalness: 0.02,
  });

  const rockMat = new THREE.MeshStandardMaterial({
    color: seasonId === "s1" ? 0xa3683b : seasonId === "s2" ? 0x8eaac2 : 0x5c5369,
    map: ruinStoneTex.map,
    bumpMap: ruinStoneTex.bumpMap,
    bumpScale: 0.35,
    roughness: 0.9,
  });

  const clearZones = [
    { x: st1X, z: st1Z, r: 9.5 },
    { x: st2X, z: st2Z, r: 9.5 },
    { x: st3X, z: st3Z, r: 8.5 },
    { x: treeX, z: 59, r: 8.5 },
  ];

  const isClearForProp = (x: number, z: number): boolean => {
    if (z < 20) return false; // keep castle moat & plaza clean
    if (Math.abs(x - roadX(z)) < 5.6) return false; // keep road wide open
    for (const cz of clearZones) {
      if (Math.hypot(x - cz.x, z - cz.z) < cz.r) return false;
    }
    return true;
  };

  // Place 34 sculpted Saguaro cacti (S1) or biome spires
  let placedCacti = 0;
  for (let tries = 0; tries < 240 && placedCacti < 34; tries++) {
    const z = 24 + rand() * 98;
    const side = rand() > 0.5 ? 1 : -1;
    const x = roadX(z) + side * (6.8 + rand() * 38);
    if (!isClearForProp(x, z)) continue;

    const y = heightAt(x, z);
    const s = 0.68 + rand() * 0.65;
    const cactus = createSaguaroCactus(cactusMat, s, rand() > 0.32);
    cactus.position.set(x, y - 0.15, z);
    cactus.rotation.y = rand() * Math.PI * 2;
    root.add(cactus);
    placedCacti++;
  }

  // Instanced stratified sandstone boulders (48 rocks)
  const rockGeo = new THREE.DodecahedronGeometry(1.15, 1);
  const rPos = rockGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < rPos.count; i++) {
    const vx = rPos.getX(i);
    const vy = rPos.getY(i) * 0.65; // flatter natural sandstone strata
    const vz = rPos.getZ(i);
    const n = 0.82 + (Math.sin(vx * 3.1 + vz * 2.7) * 0.5 + 0.5) * 0.34;
    rPos.setXYZ(i, vx * n, vy * n, vz * n);
  }
  rockGeo.computeVertexNormals();

  const rockCount = 48;
  const rockInstanced = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  rockInstanced.castShadow = true;
  rockInstanced.receiveShadow = true;
  const dummy = new THREE.Object3D();
  let placedRocks = 0;
  for (let tries = 0; tries < 300 && placedRocks < rockCount; tries++) {
    const z = 22 + rand() * 102;
    const side = rand() > 0.5 ? 1 : -1;
    const x = roadX(z) + side * (5.2 + rand() * 44);
    if (!isClearForProp(x, z)) continue;
    const y = heightAt(x, z);
    dummy.position.set(x, y - 0.1, z);
    dummy.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
    const sc = 0.7 + rand() * 1.9;
    dummy.scale.set(sc * 1.2, sc * 0.85, sc);
    dummy.updateMatrix();
    rockInstanced.setMatrixAt(placedRocks, dummy.matrix);
    placedRocks++;
  }
  rockInstanced.count = placedRocks;
  rockInstanced.instanceMatrix.needsUpdate = true;
  root.add(rockInstanced);

  // 8. Atmospheric drifting dust / snow / ember particles
  const particleColor =
    seasonId === "s1"
      ? "rgba(255,226,160,1)"
      : seasonId === "s2"
      ? "rgba(230,248,255,1)"
      : seasonId === "s3"
      ? "rgba(255,190,104,1)"
      : "rgba(220,255,250,1)";
  const dust = createAtmosphericParticles(160, particleColor, 85, 22, 130, 0.72, 58);
  root.add(dust.points);

  // Station anchor definitions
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

  // Camera path: Start (z=116) -> Midway ridge (z=68) -> Finale grand gate framing (z=31, elevated to show full moat & palace!)
  const getCameraPose = (t: number, yawOffset: number, pitchOffset: number) => {
    const clampedT = THREE.MathUtils.clamp(t, 0, 1);
    const z = THREE.MathUtils.lerp(116, 31, clampedT);
    const x = roadX(z);
    const groundY = heightAt(x, z);

    // Rise smoothly near the finale so camera frames the S1 citadel from the same commanding angle as the reference photo
    const finaleLift = THREE.MathUtils.smoothstep(clampedT, 0.72, 1.0) * 11.5;
    const eyeY = groundY + 4.1 + finaleLift;

    const lookZ = THREE.MathUtils.lerp(z - 22, -4, THREE.MathUtils.smoothstep(clampedT, 0.45, 0.98));
    const lookX = THREE.MathUtils.lerp(roadX(Math.max(0, z - 22)), 0, THREE.MathUtils.smoothstep(clampedT, 0.45, 0.98));
    const lookY = THREE.MathUtils.lerp(
      heightAt(lookX, Math.max(0, lookZ)) + 3.2,
      9.2,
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
    s1: { sky: 0xe6be84, fog: 0xe6c38d, density: 0.0046 },
    s2: { sky: 0xbad9ec, fog: 0xc2def0, density: 0.0048 },
    s3: { sky: 0x1e1836, fog: 0x2c2046, density: 0.0052 },
    s4: { sky: 0x1c4b58, fog: 0x3b7680, density: 0.005 },
    s5: { sky: 0xdbe9f2, fog: 0xeaf2f7, density: 0.0038 },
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
      castle.update(elapsed);
      dust.update(elapsed);
      for (let i = 0; i < stationFlames.length; i++) {
        const obj = stationFlames[i];
        if (obj instanceof THREE.Sprite) {
          const s = 2.4 + Math.sin(elapsed * 8.5 + i * 1.9) * 0.25;
          obj.scale.set(s, s, 1);
        } else {
          obj.rotation.y = elapsed * 1.2;
        }
      }
    },
    dispose: () => disposeObject(root),
  };
}
