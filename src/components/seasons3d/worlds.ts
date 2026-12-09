import * as THREE from "three";
import type { SeasonId } from "@/data/seasons";
import { DEFAULT_STATIONS, type StationType } from "@/data/seasons3d";
import { buildSeasonCastle, type BuiltCastle } from "./castles";

export interface WorldLabelAnchor {
  id: string;
  position: THREE.Vector3;
  hitGroup: THREE.Object3D;
}

export interface OverviewWorld {
  root: THREE.Group;
  castles: { id: SeasonId; anchor: THREE.Vector3; group: THREE.Group; flyTarget: THREE.Vector3 }[];
  update: (elapsed: number) => void;
  dispose: () => void;
}

export interface Station3DHandle {
  type: StationType;
  t: number;
  labelAnchor: THREE.Vector3;
  hitGroup: THREE.Group;
  glowRing: THREE.Mesh;
}

export interface SeasonJourneyWorld {
  root: THREE.Group;
  curve: THREE.CatmullRomCurve3;
  castlePosition: THREE.Vector3;
  stations: Station3DHandle[];
  skyColor: number;
  fogColor: number;
  fogDensity: number;
  getCameraPose: (t: number, yawOffset: number, pitchOffset: number) => {
    pos: THREE.Vector3;
    lookAt: THREE.Vector3;
  };
  update: (elapsed: number) => void;
  dispose: () => void;
}

/** Procedural wind-rippled sand texture (color + bump) for S1 desert dunes */
function createSandRippleTexture(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const b = document.createElement("canvas");
  b.width = 512;
  b.height = 512;
  const bctx = b.getContext("2d");

  if (ctx && bctx) {
    ctx.fillStyle = "#dfb881";
    ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = "#808080";
    bctx.fillRect(0, 0, 512, 512);

    for (let y = 0; y < 512; y += 8) {
      const wave = Math.sin(y * 0.14) * 14;
      const g = ctx.createLinearGradient(0, y, 0, y + 8);
      g.addColorStop(0, "rgba(176, 114, 58, 0.24)");
      g.addColorStop(0.5, "rgba(252, 228, 184, 0.26)");
      g.addColorStop(1, "rgba(162, 102, 48, 0.18)");
      ctx.fillStyle = g;
      ctx.fillRect(0, y + (wave % 4), 512, 8);

      const bg = bctx.createLinearGradient(0, y, 0, y + 8);
      bg.addColorStop(0, "#505050");
      bg.addColorStop(0.5, "#d8d8d8");
      bg.addColorStop(1, "#585858");
      bctx.fillStyle = bg;
      bctx.fillRect(0, y, 512, 8);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(18, 22);
  map.colorSpace = THREE.SRGBColorSpace;

  const bump = new THREE.CanvasTexture(b);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(18, 22);
  return { map, bump };
}

function disposeGroup(group: THREE.Object3D) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        for (const val of Object.values(m)) {
          if (val instanceof THREE.Texture) val.dispose();
        }
        m.dispose();
      });
    }
  });
}

function tagInteractive(obj: THREE.Object3D, key: string, value: string) {
  obj.traverse((child) => {
    child.userData[key] = value;
  });
}

// ============================================================================
// 1. OVERVIEW ATLAS WORLD (/mua-giai — ALL 5 CASTLES IN A 3D ARC)
// ============================================================================
export function buildOverviewWorld(): OverviewWorld {
  const root = new THREE.Group();
  root.name = "overview-world";

  // Subtle panoramic terrain sea beneath the 5 realms
  const seaMat = new THREE.MeshStandardMaterial({
    color: 0x162238,
    roughness: 0.65,
    metalness: 0.25,
  });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), seaMat);
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -1.2;
  sea.receiveShadow = true;
  root.add(sea);

  // Subtle glowing golden arc connecting the 5 realms
  const arcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-26, 0.3, 18),
    new THREE.Vector3(-15, 0.4, 2),
    new THREE.Vector3(0, 0.8, -14),
    new THREE.Vector3(15, 0.4, 2),
    new THREE.Vector3(26, 4.6, 18),
  ]);
  const arcGeo = new THREE.TubeGeometry(arcCurve, 48, 0.24, 6, false);
  const arcMat = new THREE.MeshBasicMaterial({ color: 0xf4c96b, transparent: true, opacity: 0.55 });
  root.add(new THREE.Mesh(arcGeo, arcMat));

  // Arrange S1-S5 in a compact, deep horseshoe arc so all 5 silhouettes & labels fit on 360px-1440px!
  const layout: {
    id: SeasonId;
    pos: [number, number, number];
    scale: number;
    islandColor: number;
    rotY: number;
  }[] = [
    { id: "s1", pos: [-26, 0, 18], scale: 0.54, islandColor: 0xd9a86c, rotY: 0.35 },
    { id: "s2", pos: [-14, 0.4, 1], scale: 0.48, islandColor: 0xbce3f7, rotY: 0.2 },
    { id: "s3", pos: [0, 0.8, -15], scale: 0.52, islandColor: 0x382c4d, rotY: 0.0 },
    { id: "s4", pos: [14, 0.3, 1], scale: 0.48, islandColor: 0x1e6b78, rotY: -0.2 },
    { id: "s5", pos: [26, 4.2, 18], scale: 0.5, islandColor: 0xf6f3ea, rotY: -0.35 },
  ];

  const builtCastles: BuiltCastle[] = [];
  const castlesMeta: OverviewWorld["castles"] = [];

  for (const item of layout) {
    const holder = new THREE.Group();
    holder.position.set(...item.pos);

    // Sculpted biome island base
    const island = new THREE.Mesh(
      new THREE.CylinderGeometry(11.5, 13.5, 2.2, 12),
      new THREE.MeshStandardMaterial({ color: item.islandColor, roughness: 0.88 })
    );
    island.position.y = -0.5;
    island.receiveShadow = true;
    holder.add(island);

    // Clouds under S5 floating island
    if (item.id === "s5") {
      const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
      for (let c = 0; c < 6; c++) {
        const ang = (c / 6) * Math.PI * 2;
        const puff = new THREE.Mesh(new THREE.SphereGeometry(3.4, 12, 10), cloudMat);
        puff.scale.set(1.4, 0.55, 1.2);
        puff.position.set(Math.cos(ang) * 7.5, -2.1, Math.sin(ang) * 7.5);
        holder.add(puff);
      }
    }

    const built = buildSeasonCastle(item.id, "overview");
    built.group.scale.setScalar(item.scale);
    built.group.rotation.y = item.rotY;
    built.group.position.y = 0.55;
    holder.add(built.group);

    tagInteractive(holder, "castleId", item.id);
    root.add(holder);
    builtCastles.push(built);

    castlesMeta.push({
      id: item.id,
      anchor: new THREE.Vector3(item.pos[0], item.pos[1] + (item.id === "s1" ? 17.5 : 15.8), item.pos[2]),
      group: holder,
      flyTarget: new THREE.Vector3(item.pos[0], item.pos[1] + 5.5, item.pos[2] + 15),
    });
  }

  return {
    root,
    castles: castlesMeta,
    update: (elapsed) => {
      for (const c of builtCastles) c.update(elapsed);
    },
    dispose: () => disposeGroup(root),
  };
}

// ============================================================================
// 2. SEASON JOURNEY WORLD (S1 COMPLETE DESERT ROAD + S2–S5 DISTINCT REALMS)
// ============================================================================
function buildInteractiveStationMesh(
  type: StationType,
  seasonId: SeasonId,
  accentHex: number
): { group: THREE.Group; glowRing: THREE.Mesh } {
  const group = new THREE.Group();

  const matWood = new THREE.MeshStandardMaterial({ color: 0x734926, roughness: 0.85 });
  const matCloth = new THREE.MeshStandardMaterial({ color: 0xe8d4ae, roughness: 0.9, side: THREE.DoubleSide });
  const matStone = new THREE.MeshStandardMaterial({ color: 0xcab999, roughness: 0.78 });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xf4c454,
    emissive: 0x6b4506,
    emissiveIntensity: 0.4,
    roughness: 0.3,
    metalness: 0.7,
  });
  const matAccent = new THREE.MeshBasicMaterial({
    color: accentHex,
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide,
  });

  // Glowing interactive ground ring (lights up when player approaches)
  const glowRing = new THREE.Mesh(new THREE.RingGeometry(1.85, 2.35, 32), matAccent);
  glowRing.rotation.x = -Math.PI / 2;
  glowRing.position.y = 0.08;
  group.add(glowRing);

  if (type === "guide") {
    // TRẠM 1: Rest Camp Canopy + Map Table + Open Book Mesh
    for (const [px, pz] of [
      [-1.5, -1.2],
      [1.5, -1.2],
      [-1.5, 1.2],
      [1.5, 1.2],
    ]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.0, 6), matWood);
      post.position.set(px, 1.5, pz);
      post.castShadow = true;
      group.add(post);
    }
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.12, 2.9), matCloth);
    canopy.position.set(0, 2.95, 0);
    canopy.rotation.x = 0.1;
    canopy.castShadow = true;
    group.add(canopy);

    // Map table
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 1.15), matWood);
    tableTop.position.set(0, 1.05, 0);
    tableTop.castShadow = true;
    group.add(tableTop);
    const tableLeg = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 0.8), matWood);
    tableLeg.position.set(0, 0.5, 0);
    group.add(tableLeg);

    // Open book mesh resting on map table
    const pageL = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.06, 0.62),
      new THREE.MeshStandardMaterial({ color: 0xfff8e6, roughness: 0.6 })
    );
    pageL.position.set(-0.24, 1.18, 0);
    pageL.rotation.z = 0.14;
    group.add(pageL);

    const pageR = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.06, 0.62),
      new THREE.MeshStandardMaterial({ color: 0xfff4d6, roughness: 0.6 })
    );
    pageR.position.set(0.24, 1.18, 0);
    pageR.rotation.z = -0.14;
    group.add(pageR);

    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.64), matGold);
    spine.position.set(0, 1.14, 0);
    group.add(spine);
  } else if (type === "gallery") {
    // TRẠM 2: Wooden Easel & Framed Season Painting beside Ruins
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.75, 0.18), matWood);
    frame.position.set(0, 2.1, 0);
    frame.rotation.x = -0.12;
    frame.castShadow = true;
    group.add(frame);

    const paintingTex = new THREE.TextureLoader().load(`/images/seasons/${seasonId}.webp`);
    paintingTex.colorSpace = THREE.SRGBColorSpace;
    const canvasMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.18, 1.44),
      new THREE.MeshStandardMaterial({ map: paintingTex, roughness: 0.45 })
    );
    canvasMesh.position.set(0, 2.1, 0.11);
    canvasMesh.rotation.x = -0.12;
    group.add(canvasMesh);

    // Easel legs
    for (const [lx, lz, rz] of [
      [-0.85, 0.1, 0.14],
      [0.85, 0.1, -0.14],
      [0, -0.65, 0],
    ]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 2.6, 6), matWood);
      leg.position.set(lx, 1.25, lz);
      leg.rotation.z = rz;
      leg.castShadow = true;
      group.add(leg);
    }

    // Half-buried sandstone ruin pillar beside the easel
    const ruin = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 2.4, 8), matStone);
    ruin.position.set(-2.0, 1.0, -0.6);
    ruin.rotation.z = 0.28;
    ruin.castShadow = true;
    group.add(ruin);
  } else {
    // TRẠM 3: Carved Stone Stele & Golden Heraldic Crest before the Gate
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 1.3), matStone);
    plinth.position.y = 0.25;
    plinth.receiveShadow = true;
    group.add(plinth);

    const stele = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.0, 0.48), matStone);
    stele.position.y = 1.95;
    stele.castShadow = true;
    group.add(stele);

    const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), matGold);
    crest.position.set(0, 2.35, 0.34);
    crest.scale.set(0.95, 1.2, 0.4);
    group.add(crest);

    const crown = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 0.62), matGold);
    crown.position.y = 3.55;
    group.add(crown);
  }

  tagInteractive(group, "stationType", type);
  return { group, glowRing };
}

/** Sculpted 3D Ancient Dry World Tree with protruding roots for S1 Midway */
function buildDryAncientTree(): THREE.Group {
  const tree = new THREE.Group();
  const bark = new THREE.MeshStandardMaterial({ color: 0x4b2c1a, roughness: 0.94 });

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 1.45, 7.8, 8), bark);
  trunk.position.y = 3.8;
  trunk.rotation.z = 0.14;
  trunk.castShadow = true;
  tree.add(trunk);

  // Gnarled branches
  const branches: [number, number, number, number, number, number][] = [
    [-1.4, 6.8, 0.3, 0.5, 4.6, 0.72],
    [1.6, 6.4, -0.4, 0.45, 4.2, -0.68],
    [0.2, 7.6, 1.1, 0.38, 3.8, 0.35],
    [-2.4, 8.2, -0.5, 0.28, 3.2, 1.05],
  ];
  branches.forEach(([x, y, z, r, h, rz]) => {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r, h, 6), bark);
    br.position.set(x, y, z);
    br.rotation.z = rz;
    br.castShadow = true;
    tree.add(br);
  });

  // Protruding surface roots gripping the sand ridge
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const rootCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.8, 1.4, Math.sin(a) * 0.8),
      new THREE.Vector3(Math.cos(a) * 2.8, 0.55, Math.sin(a) * 2.8),
      new THREE.Vector3(Math.cos(a) * 5.2, -0.35, Math.sin(a) * 5.2),
    ]);
    const rMesh = new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 12, 0.26, 6, false), bark);
    rMesh.castShadow = true;
    tree.add(rMesh);
  }

  return tree;
}

export function buildSeasonJourneyWorld(seasonId: SeasonId): SeasonJourneyWorld {
  const root = new THREE.Group();
  root.name = `journey-${seasonId}`;

  const envConfig: Record<
    SeasonId,
    { sky: number; fog: number; density: number; ground: number; accent: number; road: number }
  > = {
    s1: { sky: 0xe6be8a, fog: 0xe2b67d, density: 0.0052, ground: 0xdcb47b, accent: 0xf4b942, road: 0xb88c58 },
    s2: { sky: 0x204769, fog: 0x285678, density: 0.0055, ground: 0xdaf0fc, accent: 0x7ce0ff, road: 0x9ecae3 },
    s3: { sky: 0x241d3b, fog: 0x292042, density: 0.0058, ground: 0x221d33, accent: 0xf4bb72, road: 0x3b3152 },
    s4: { sky: 0x165263, fog: 0x1b6070, density: 0.0054, ground: 0x124757, accent: 0x7be8e3, road: 0x456069 },
    s5: { sky: 0xd9e8f2, fog: 0xeaf1f5, density: 0.0046, ground: 0xf7f5ee, accent: 0xe3b859, road: 0xdad3c4 },
  };
  const cfg = envConfig[seasonId];

  // Height function for undulating 3D dunes / biome terrain
  const terrainHeight = (x: number, z: number): number => {
    // Keep castle plateau flat near z = -12
    const castleDist = Math.hypot(x, z + 12);
    const plateauBlend = THREE.MathUtils.smoothstep(castleDist, 18, 36);

    if (seasonId === "s1") {
      // S1 Desert Dunes: starts low in hollow (z=118), climbs over central sand ridge (z=58), descends to stone causeway
      const ridge = Math.exp(-Math.pow((z - 58) / 26, 2)) * 6.8;
      const sideDunes =
        Math.sin(x * 0.065 + z * 0.03) * 3.2 +
        Math.cos(x * 0.04 - z * 0.045) * 2.4;
      const roadFlatten = 1 - Math.exp(-Math.pow(x / 10.5, 2)) * 0.65;
      return (ridge + sideDunes * roadFlatten) * plateauBlend;
    }
    if (seasonId === "s2") {
      // Ice Gorge: deep valley along road, tall glacial walls on sides
      const canyon = Math.min(18, Math.pow(Math.abs(x) / 14, 1.8) * 6.5);
      const bridgeHump = Math.exp(-Math.pow((z - 55) / 22, 2)) * 4.5;
      return (canyon + bridgeHump) * plateauBlend;
    }
    if (seasonId === "s4") {
      // Coastal Ocean + raised seawall causeway
      const isRoad = Math.exp(-Math.pow(x / 7.5, 2));
      return (isRoad * 2.2 - 1.2) * plateauBlend;
    }
    if (seasonId === "s5") {
      // Floating Cloud Sea below an elevated bridge
      return -8.5 * plateauBlend;
    }
    // S3 Twilight gentle rocky rise
    const hill = Math.exp(-Math.pow((z - 56) / 28, 2)) * 5.2 + Math.sin(x * 0.05) * 2.2;
    return hill * plateauBlend;
  };

  // 1. SCULPTED 3D TERRAIN MESH (64x64 for silky 60fps even on software WebGL)
  const terrainGeo = new THREE.PlaneGeometry(240, 240, 64, 64);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i) + 45;
    posAttr.setZ(i, vz);
    posAttr.setY(i, terrainHeight(vx, vz));
  }
  terrainGeo.computeVertexNormals();

  let terrainMat: THREE.MeshStandardMaterial;
  if (seasonId === "s1") {
    const sandTex = createSandRippleTexture();
    terrainMat = new THREE.MeshStandardMaterial({
      color: 0xe6c38d,
      map: sandTex.map,
      bumpMap: sandTex.bump,
      bumpScale: 0.45,
      roughness: 0.92,
      metalness: 0.02,
    });
  } else {
    terrainMat = new THREE.MeshStandardMaterial({
      color: cfg.ground,
      roughness: seasonId === "s4" ? 0.25 : 0.88,
      metalness: seasonId === "s4" ? 0.2 : 0.04,
    });
  }

  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = true;
  root.add(terrain);

  // 2. WINDING 3D JOURNEY SPLINE (from Start hollow -> Mid Dune Ridge -> Stone Causeway -> Castle Gate)
  const curvePts: THREE.Vector3[] = [
    new THREE.Vector3(-8, terrainHeight(-8, 118) + 2.2, 118),
    new THREE.Vector3(-4, terrainHeight(-4, 96) + 2.2, 96),
    new THREE.Vector3(5, terrainHeight(5, 74) + 2.4, 74),
    new THREE.Vector3(1.5, terrainHeight(1.5, 56) + 2.8, 56), // Dune ridge crest!
    new THREE.Vector3(-2.5, terrainHeight(-2.5, 38) + 2.3, 38),
    new THREE.Vector3(0, terrainHeight(0, 22) + 2.6, 22),
    new THREE.Vector3(0, 3.6, 13), // Final approach directly in front of the Castle Gate
  ];
  const curve = new THREE.CatmullRomCurve3(curvePts);

  // 3. ROAD MESH: Desert Wheel Ruts (Start-Mid) -> Paved Stone Causeway (End)
  const roadSamples = 64;
  const matPaving = new THREE.MeshStandardMaterial({ color: 0xc8bba2, roughness: 0.8 });
  const matRut = new THREE.MeshStandardMaterial({ color: 0x9b6a3c, roughness: 0.96 });

  for (let i = 0; i < roadSamples; i++) {
    const t = i / (roadSamples - 1);
    const pt = curve.getPoint(t);
    const tang = curve.getTangent(t);
    const yaw = Math.atan2(tang.x, tang.z);
    const groundY = seasonId === "s5" ? pt.y - 2.1 : terrainHeight(pt.x, pt.z);

    if (seasonId === "s1" && t < 0.64) {
      // Cart wheel ruts on sand
      for (const side of [-1.25, 1.25]) {
        const rut = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 2.3), matRut);
        rut.position.set(pt.x + Math.cos(yaw) * side, groundY + 0.04, pt.z - Math.sin(yaw) * side);
        rut.rotation.y = yaw;
        rut.receiveShadow = true;
        root.add(rut);
      }
    } else {
      // Paved Stone Causeway / Sky Bridge
      const slab = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.32, 2.4), matPaving);
      slab.position.set(pt.x, groundY + 0.14, pt.z);
      slab.rotation.y = yaw;
      slab.receiveShadow = true;
      slab.castShadow = seasonId === "s5";
      root.add(slab);
    }
  }

  // 4. TARGET CASTLE AT END OF ROAD (z = -12)
  const castlePosition = new THREE.Vector3(0, 0, -12);
  const castle = buildSeasonCastle(seasonId, "full");
  castle.group.position.copy(castlePosition);
  root.add(castle.group);

  // 5. CEREMONIAL BANNERS & TORCHES ALONG FINAL CAUSEWAY (t = 0.68 -> 0.94)
  const matPole = new THREE.MeshStandardMaterial({ color: 0x5c3c20, roughness: 0.8 });
  const matBanner = new THREE.MeshStandardMaterial({ color: seasonId === "s1" ? 0xa63128 : cfg.accent, side: THREE.DoubleSide });
  const matTorchFire = new THREE.MeshBasicMaterial({ color: 0xffa629 });
  const causewayFlames: THREE.Object3D[] = [];

  for (const t of [0.68, 0.76, 0.84, 0.92]) {
    const pt = curve.getPoint(t);
    const gy = seasonId === "s5" ? pt.y - 2.1 : terrainHeight(pt.x, pt.z);
    for (const side of [-3.6, 3.6]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.4, 6), matPole);
      pole.position.set(pt.x + side, gy + 2.2, pt.z);
      pole.castShadow = true;
      root.add(pole);

      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.8), matBanner);
      cloth.position.set(pt.x + side, gy + 3.2, pt.z + 0.1);
      root.add(cloth);

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.72, 6), matTorchFire);
      flame.position.set(pt.x + side, gy + 4.65, pt.z);
      root.add(flame);
      causewayFlames.push(flame);
    }
  }

  // 6. GPU INSTANCED ENVIRONMENT PROPS (Cacti / Rocks / Ice Shards / Clouds)
  const dummy = new THREE.Object3D();
  if (seasonId === "s1") {
    // 6A. Instanced Multi-Size Cacti (140)
    const cactusGeo = new THREE.CylinderGeometry(0.28, 0.34, 2.8, 7);
    const cactusMat = new THREE.MeshStandardMaterial({ color: 0x4b7843, roughness: 0.88 });
    const cactusInst = new THREE.InstancedMesh(cactusGeo, cactusMat, 140);
    cactusInst.castShadow = true;
    cactusInst.receiveShadow = true;

    let idx = 0;
    for (let i = 0; i < 140; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      // Place some close to road (foreground parallax!) and others across dunes
      const distFromRoad = i < 40 ? 4.2 + (i % 5) * 1.4 : 11 + ((i * 17) % 68);
      const z = 115 - ((i * 7.3) % 102);
      const x = side * distFromRoad + Math.sin(z * 0.05) * 4;
      const y = terrainHeight(x, z);
      const s = 0.55 + ((i * 13) % 10) * 0.11;
      dummy.position.set(x, y + s * 1.3, z);
      dummy.scale.set(s, s, s);
      dummy.rotation.set(0, i * 1.1, (i % 3 - 1) * 0.06);
      dummy.updateMatrix();
      cactusInst.setMatrixAt(idx++, dummy.matrix);
    }
    cactusInst.instanceMatrix.needsUpdate = true;
    root.add(cactusInst);

    // 6B. Instanced Sandstone Rocks (180)
    const rockGeo = new THREE.DodecahedronGeometry(0.75, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xa87447, roughness: 0.94 });
    const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, 180);
    rockInst.castShadow = true;
    rockInst.receiveShadow = true;

    for (let i = 0; i < 180; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const distFromRoad = 3.8 + ((i * 19) % 72);
      const z = 120 - ((i * 6.7) % 115);
      const x = side * distFromRoad;
      const y = terrainHeight(x, z);
      const sx = 0.5 + (i % 7) * 0.35;
      const sy = 0.35 + (i % 5) * 0.22;
      dummy.position.set(x, y + sy * 0.3, z);
      dummy.scale.set(sx, sy, sx * 0.85);
      dummy.rotation.set(i * 0.5, i * 0.8, 0);
      dummy.updateMatrix();
      rockInst.setMatrixAt(i, dummy.matrix);
    }
    rockInst.instanceMatrix.needsUpdate = true;
    root.add(rockInst);

    // 6C. Ancient Dry World Tree right beside the Midway Dune Ridge (Segment 2!)
    const midPt = curve.getPoint(0.49);
    const dryTree = buildDryAncientTree();
    dryTree.position.set(midPt.x - 6.8, terrainHeight(midPt.x - 6.8, midPt.z) - 0.3, midPt.z - 2.5);
    root.add(dryTree);
  } else {
    // Biome-specific Instanced Props for S2 (ice shards), S3 (monoliths), S4 (sea rocks), S5 (clouds)
    const propGeo =
      seasonId === "s2"
        ? new THREE.ConeGeometry(0.85, 4.2, 5)
        : seasonId === "s5"
          ? new THREE.SphereGeometry(4.2, 10, 8)
          : new THREE.DodecahedronGeometry(1.1, 0);
    const propMat = new THREE.MeshStandardMaterial({
      color: seasonId === "s2" ? 0x9be2ff : seasonId === "s5" ? 0xffffff : 0x3b4454,
      roughness: seasonId === "s2" ? 0.25 : 0.9,
    });
    const inst = new THREE.InstancedMesh(propGeo, propMat, 90);
    for (let i = 0; i < 90; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (6 + ((i * 17) % 58));
      const z = 115 - ((i * 11) % 110);
      const y = seasonId === "s5" ? -6.5 + (i % 4) * 1.4 : terrainHeight(x, z);
      const s = seasonId === "s5" ? 1.2 + (i % 4) * 0.5 : 0.7 + (i % 5) * 0.35;
      dummy.position.set(x, y + (seasonId === "s2" ? s * 1.4 : 0), z);
      dummy.scale.set(s, seasonId === "s5" ? s * 0.42 : s, s);
      dummy.rotation.set(0, i, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
    root.add(inst);
  }

  // 7. THREE TRUE 3D INTERACTIVE STATION MESHES
  const stationMetaList = DEFAULT_STATIONS[seasonId];
  const stations: Station3DHandle[] = [];

  stationMetaList.forEach((meta, idx) => {
    const pt = curve.getPoint(meta.t);
    const sideOffset = idx === 0 ? -5.0 : idx === 1 ? 5.2 : 6.2;
    const sx = idx === 2 ? 6.4 : pt.x + sideOffset;
    const sz = idx === 2 ? 8.5 : pt.z;
    const sy = seasonId === "s5" ? pt.y - 2.1 : terrainHeight(sx, sz);

    const { group: stGroup, glowRing } = buildInteractiveStationMesh(meta.type, seasonId, cfg.accent);
    stGroup.position.set(sx, sy, sz);
    // Angle slightly toward approaching traveler
    stGroup.rotation.y = sideOffset > 0 ? -0.55 : 0.55;
    root.add(stGroup);

    stations.push({
      type: meta.type,
      t: meta.t,
      labelAnchor: new THREE.Vector3(sx, sy + 4.2, sz),
      hitGroup: stGroup,
      glowRing,
    });
  });

  // Camera pose solver: keeps horizon stable, rises gently near end to frame the full S1 Reference Citadel!
  const getCameraPose = (t: number, yawOffset: number, pitchOffset: number) => {
    const clampedT = THREE.MathUtils.clamp(t, 0, 1);
    const pos = curve.getPoint(clampedT);

    // Near the finale (t > 0.72), smoothly elevate slightly so the player sees the iconic 3/4 reference view of the S1 Citadel!
    const finaleBlend = THREE.MathUtils.smoothstep(clampedT, 0.72, 1.0);
    pos.y += finaleBlend * 13.5;
    pos.z += finaleBlend * 16.0;

    // Default forward target blends from road tangent -> directly onto the Castle's central palace
    const aheadT = Math.min(1, clampedT + 0.08);
    const roadTarget = curve.getPoint(aheadT);
    roadTarget.y += 1.2;

    const castleFocus = new THREE.Vector3(0, 8.8, -10.5);
    const baseLook = roadTarget.lerp(castleFocus, THREE.MathUtils.smoothstep(clampedT, 0.42, 0.92));

    // Apply clamped user look-around yaw/pitch around the camera position
    const dir = baseLook.clone().sub(pos);
    const dist = Math.max(8, dir.length());
    dir.normalize();
    dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), yawOffset);
    dir.y = THREE.MathUtils.clamp(dir.y + pitchOffset, -0.42, 0.45);
    dir.normalize();

    return {
      pos,
      lookAt: pos.clone().addScaledVector(dir, dist),
    };
  };

  return {
    root,
    curve,
    castlePosition,
    stations,
    skyColor: cfg.sky,
    fogColor: cfg.fog,
    fogDensity: cfg.density,
    getCameraPose,
    update: (elapsed) => {
      castle.update(elapsed);
      for (let i = 0; i < causewayFlames.length; i++) {
        causewayFlames[i].scale.y = 0.88 + Math.sin(elapsed * 8 + i * 1.7) * 0.18;
      }
      for (let i = 0; i < stations.length; i++) {
        const pulse = 1 + Math.sin(elapsed * 2.4 + i) * 0.06;
        stations[i].glowRing.scale.set(pulse, pulse, 1);
      }
    },
    dispose: () => disposeGroup(root),
  };
}
