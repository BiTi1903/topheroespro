import * as THREE from "three";
import type { SeasonId } from "@/data/seasons";

export interface BuiltCastle {
  group: THREE.Group;
  update: (elapsed: number) => void;
}

/** Procedural subtle stone bump/color canvas texture for PBR depth */
function createStoneTexture(baseHex: string, mortarHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = mortarHex;
    ctx.lineWidth = 2;
    const rows = 8;
    const rh = 256 / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
      const cols = 4;
      const cw = 256 / cols;
      const offset = (r % 2) * (cw / 2);
      for (let c = -1; c <= cols; c++) {
        const x = c * cw + offset;
        ctx.fillStyle = r % 2 === c % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";
        ctx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + rh);
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Faithful 3D PBR architectural model of the uploaded S1 Reference Citadel
 * (Octagonal moat fortress, 4 corner bastions with twin front flames & twin back crystals,
 *  inner village, dark rocky crag with 16 radial white-stone buttresses,
 *  circular colonnade drum, vivid teal-and-gold royal palace, and central crown spire).
 */
export function buildS1ReferenceCastle(detailLevel: "full" | "overview" = "full"): BuiltCastle {
  const group = new THREE.Group();
  group.name = "castle-s1";

  const stoneTex = createStoneTexture("#dfd9c8", "#b9b19e");

  // PBR Materials matched to reference image
  const matStone = new THREE.MeshStandardMaterial({
    color: 0xe2dccb,
    map: stoneTex,
    roughness: 0.72,
    metalness: 0.06,
  });
  const matStoneDark = new THREE.MeshStandardMaterial({
    color: 0xb5aea0,
    roughness: 0.82,
    metalness: 0.05,
  });
  const matRock = new THREE.MeshStandardMaterial({
    color: 0x3b3d44,
    roughness: 0.92,
    metalness: 0.04,
  });
  const matTealRoof = new THREE.MeshStandardMaterial({
    color: 0x1d8294,
    roughness: 0.38,
    metalness: 0.22,
  });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xf0c252,
    emissive: 0x6b4508,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.72,
  });
  const matSlate = new THREE.MeshStandardMaterial({
    color: 0x565a66,
    roughness: 0.78,
    metalness: 0.1,
  });
  const matGrass = new THREE.MeshStandardMaterial({
    color: 0x739c58,
    roughness: 0.9,
    metalness: 0.0,
  });
  const matMoat = new THREE.MeshStandardMaterial({
    color: 0x26a9dc,
    emissive: 0x0b5878,
    emissiveIntensity: 0.45,
    roughness: 0.18,
    metalness: 0.15,
  });
  const matFoam = new THREE.MeshBasicMaterial({
    color: 0xe6faff,
    transparent: true,
    opacity: 0.72,
  });
  const matCrystal = new THREE.MeshStandardMaterial({
    color: 0xdffbff,
    emissive: 0x6be0ff,
    emissiveIntensity: 1.15,
    roughness: 0.12,
    metalness: 0.2,
  });
  const matFlame = new THREE.MeshBasicMaterial({
    color: 0xffa629,
  });
  const matFlameCore = new THREE.MeshBasicMaterial({
    color: 0xfff3b0,
  });
  const matRedCarpet = new THREE.MeshStandardMaterial({
    color: 0xa63128,
    roughness: 0.85,
  });
  const matGateGlow = new THREE.MeshBasicMaterial({
    color: 0xffd26a,
  });

  const animatedCrystals: THREE.Object3D[] = [];
  const animatedFlames: THREE.Object3D[] = [];
  let crownRing: THREE.Object3D | null = null;
  let moatFoamRing: THREE.Object3D | null = null;

  // 1. OUTER ROCKY SHORE + TURQUOISE MOAT RING
  const shore = new THREE.Mesh(new THREE.CylinderGeometry(16.6, 17.6, 0.9, 12), matRock);
  shore.position.y = 0.25;
  shore.receiveShadow = true;
  group.add(shore);

  const moat = new THREE.Mesh(new THREE.CylinderGeometry(15.8, 16.0, 0.95, 16), matMoat);
  moat.position.y = 0.35;
  group.add(moat);

  const foamGeo = new THREE.RingGeometry(13.6, 14.35, 24);
  const foam = new THREE.Mesh(foamGeo, matFoam);
  foam.rotation.x = -Math.PI / 2;
  foam.position.y = 0.85;
  moatFoamRing = foam;
  group.add(foam);

  // Inner grassy island floor
  const innerTerrace = new THREE.Mesh(new THREE.CylinderGeometry(13.6, 14.2, 1.3, 8), matGrass);
  innerTerrace.position.y = 0.85;
  innerTerrace.rotation.y = Math.PI / 8;
  innerTerrace.receiveShadow = true;
  group.add(innerTerrace);

  // 2. OCTAGONAL OUTER CURTAIN WALLS + CRENELLATIONS + CORNER SPIRELETS
  const wallR = 13.1;
  const sides = 8;
  for (let i = 0; i < sides; i++) {
    const a1 = (i / sides) * Math.PI * 2 + Math.PI / 8;
    const a2 = ((i + 1) / sides) * Math.PI * 2 + Math.PI / 8;
    const x1 = Math.cos(a1) * wallR;
    const z1 = Math.sin(a1) * wallR;
    const x2 = Math.cos(a2) * wallR;
    const z2 = Math.sin(a2) * wallR;
    const mx = (x1 + x2) / 2;
    const mz = (z1 + z2) / 2;
    const segLen = Math.hypot(x2 - x1, z2 - z1);
    const angle = Math.atan2(z2 - z1, x2 - x1);

    const wall = new THREE.Mesh(new THREE.BoxGeometry(segLen, 3.0, 1.25), matStone);
    wall.position.set(mx, 2.5, mz);
    wall.rotation.y = -angle;
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);

    // Battlement merlons along top of each wall segment
    const merlonCount = detailLevel === "full" ? 5 : 3;
    for (let m = 0; m < merlonCount; m++) {
      const f = (m + 0.5) / merlonCount - 0.5;
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 1.35), matStone);
      merlon.position.set(
        mx + Math.cos(angle) * f * (segLen - 1.2),
        4.3,
        mz + Math.sin(angle) * f * (segLen - 1.2)
      );
      merlon.rotation.y = -angle;
      merlon.castShadow = true;
      group.add(merlon);
    }

    // Pointed conical corner spirelet at each outer wall vertex
    const cornerPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.98, 4.0, 6), matStone);
    cornerPillar.position.set(x1, 3.0, z1);
    cornerPillar.castShadow = true;
    group.add(cornerPillar);

    const cornerSpire = new THREE.Mesh(new THREE.ConeGeometry(0.92, 2.3, 6), matStoneDark);
    cornerSpire.position.set(x1, 6.1, z1);
    cornerSpire.castShadow = true;
    group.add(cornerSpire);
  }

  // Front Grand Gatehouse Entrance (center front z = +13.1, facing approaching player!)
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 0, 13.0);

  const gateBlock = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.2, 2.4), matStone);
  gateBlock.position.y = 3.6;
  gateBlock.castShadow = true;
  gateBlock.receiveShadow = true;
  gateGroup.add(gateBlock);

  const gateArchTrim = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.6, 2.6), matGold);
  gateArchTrim.position.y = 2.8;
  gateGroup.add(gateArchTrim);

  const gatePortal = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.1, 2.75), matGateGlow);
  gatePortal.position.y = 2.55;
  gateGroup.add(gatePortal);

  // Portcullis vertical bars across the glowing gate
  for (let b = -1.0; b <= 1.01; b += 0.5) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.8, 0.14), matRock);
    bar.position.set(b, 2.7, 1.4);
    gateGroup.add(bar);
  }

  // Front stone bridge with red royal carpet crossing the moat
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.65, 4.6), matStone);
  bridge.position.set(0, 0.95, 2.5);
  bridge.receiveShadow = true;
  gateGroup.add(bridge);

  const carpet = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.72, 4.7), matRedCarpet);
  carpet.position.set(0, 0.96, 2.5);
  gateGroup.add(carpet);

  group.add(gateGroup);

  // 3. FOUR ICONIC CORNER BASTION TOWERS
  // 3A. Front-Left & Front-Right Golden Flame Bastions
  const flamePositions: [number, number][] = [
    [-9.8, 9.2],
    [9.8, 9.2],
  ];
  flamePositions.forEach(([fx, fz]) => {
    const tGroup = new THREE.Group();
    tGroup.position.set(fx, 0, fz);

    const base = new THREE.Mesh(new THREE.BoxGeometry(3.7, 5.6, 3.7), matStone);
    base.position.y = 3.8;
    base.castShadow = true;
    base.receiveShadow = true;
    tGroup.add(base);

    const goldCrown = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.05, 4.0), matGold);
    goldCrown.position.y = 7.0;
    tGroup.add(goldCrown);

    // Side glowing flame braziers
    const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.4, 7), matFlame);
    flameOuter.position.y = 8.6;
    tGroup.add(flameOuter);
    animatedFlames.push(flameOuter);

    const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.5, 6), matFlameCore);
    flameInner.position.y = 8.3;
    tGroup.add(flameInner);

    // Side red gate accent on outer diagonal
    const sideCarpet = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.45, 2.6), matRedCarpet);
    sideCarpet.position.set(fx > 0 ? 1.8 : -1.8, 1.1, 1.8);
    sideCarpet.rotation.y = fx > 0 ? -Math.PI / 4 : Math.PI / 4;
    tGroup.add(sideCarpet);

    group.add(tGroup);
  });

  // 3B. Back-Left & Back-Right Crystal Bastions (Large Floating Cyan Diamonds!)
  const crystalPositions: [number, number][] = [
    [-10.4, -7.8],
    [10.4, -7.8],
  ];
  crystalPositions.forEach(([cx, cz]) => {
    const cGroup = new THREE.Group();
    cGroup.position.set(cx, 0, cz);

    const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.7, 7.6, 8), matStone);
    tower.position.y = 4.8;
    tower.castShadow = true;
    tower.receiveShadow = true;
    cGroup.add(tower);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.55, 0.85, 8), matStoneDark);
    rim.position.y = 8.8;
    cGroup.add(rim);

    // Floating glowing octahedral diamond crystal
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(1.85, 0), matCrystal);
    diamond.position.y = 11.6;
    diamond.scale.set(1.0, 1.25, 1.0);
    cGroup.add(diamond);
    animatedCrystals.push(diamond);

    group.add(cGroup);
  });

  // 4. INNER MEDIEVAL COURTYARD HOUSES (dark slate roofs around the crag)
  if (detailLevel === "full") {
    const houseCount = 14;
    for (let h = 0; h < houseCount; h++) {
      const ang = (h / houseCount) * Math.PI * 2;
      // Leave clear courtyard avenue directly in front of grand gate
      if (Math.sin(ang) > 0.72 && Math.abs(Math.cos(ang)) < 0.35) continue;
      const hr = 10.1 + (h % 2) * 0.9;
      const hx = Math.cos(ang) * hr;
      const hz = Math.sin(ang) * hr;

      const house = new THREE.Group();
      house.position.set(hx, 1.5, hz);
      house.rotation.y = -ang;

      const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 2.0), matStoneDark);
      body.position.y = 0.7;
      body.castShadow = true;
      house.add(body);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.45, 1.15, 4), matSlate);
      roof.position.y = 1.95;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      house.add(roof);

      group.add(house);
    }
  }

  // 5. CENTRAL DARK ROCKY CRAG + 16 SLOPED WHITE-STONE RADIAL BUTTRESS RIBS
  const crag = new THREE.Mesh(new THREE.CylinderGeometry(7.6, 9.2, 5.4, 12), matRock);
  crag.position.y = 4.2;
  crag.castShadow = true;
  crag.receiveShadow = true;
  group.add(crag);

  const buttressCount = 16;
  for (let b = 0; b < buttressCount; b++) {
    const ang = (b / buttressCount) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.8, 2.2), matStone);
    rib.position.set(Math.cos(ang) * 8.1, 4.1, Math.sin(ang) * 8.1);
    rib.rotation.y = -ang + Math.PI / 2;
    rib.rotation.x = 0.24;
    rib.castShadow = true;
    rib.receiveShadow = true;
    group.add(rib);
  }

  // 6. UPPER CIRCULAR COLONNADE DRUM + GOLDEN CORNICE
  const drumBase = new THREE.Mesh(new THREE.CylinderGeometry(7.4, 7.8, 3.6, 20), matStone);
  drumBase.position.y = 8.4;
  drumBase.castShadow = true;
  drumBase.receiveShadow = true;
  group.add(drumBase);

  const drumGoldTrim = new THREE.Mesh(new THREE.TorusGeometry(7.48, 0.24, 8, 28), matGold);
  drumGoldTrim.rotation.x = Math.PI / 2;
  drumGoldTrim.position.y = 10.15;
  group.add(drumGoldTrim);

  // Colonnade pillars around upper drum
  const pillarCount = detailLevel === "full" ? 18 : 10;
  for (let p = 0; p < pillarCount; p++) {
    const ang = (p / pillarCount) * Math.PI * 2;
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 3.2, 6), matStone);
    pil.position.set(Math.cos(ang) * 7.55, 8.4, Math.sin(ang) * 7.55);
    group.add(pil);
  }

  // Wide Golden Grand Staircase facing front (z+)
  for (let s = 0; s < 5; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(3.4 - s * 0.2, 0.55, 1.3), matGold);
    step.position.set(0, 7.1 + s * 0.62, 7.6 - s * 0.52);
    step.castShadow = true;
    group.add(step);
  }

  // 7. ROYAL TEAL-AND-GOLD PALACE KEEP AT THE SUMMIT
  const palaceBase = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.0, 2.4, 12), matStone);
  palaceBase.position.y = 11.2;
  palaceBase.castShadow = true;
  group.add(palaceBase);

  // Vivid Teal-Turquoise Gabled Roofs with Golden Ridge Trim (signature silhouette!)
  const mainTealRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 4.4, 6), matTealRoof);
  mainTealRoof.position.y = 14.3;
  mainTealRoof.castShadow = true;
  group.add(mainTealRoof);

  // Cross-gables in vivid teal + gold framing
  for (const rotY of [0, Math.PI / 2]) {
    const gable = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.1, 2.6), matTealRoof);
    gable.position.y = 12.8;
    gable.rotation.y = rotY;
    gable.castShadow = true;
    group.add(gable);

    const goldRidge = new THREE.Mesh(new THREE.BoxGeometry(7.05, 0.28, 0.35), matGold);
    goldRidge.position.y = 13.95;
    goldRidge.rotation.y = rotY;
    group.add(goldRidge);
  }

  // 4 Slender White-Stone Flanking Minarets with Small Cyan Finials
  const minaretOffsets: [number, number][] = [
    [-4.6, 2.2],
    [4.6, 2.2],
    [-4.2, -3.2],
    [4.2, -3.2],
  ];
  minaretOffsets.forEach(([mx, mz]) => {
    const min = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 6.8, 8), matStone);
    min.position.set(mx, 13.4, mz);
    min.castShadow = true;
    group.add(min);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.76, 1.8, 8), matTealRoof);
    cap.position.set(mx, 17.6, mz);
    group.add(cap);

    const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), matCrystal);
    finial.position.set(mx, 19.0, mz);
    group.add(finial);
  });

  // 8. CENTRAL TALL WHITE-AND-GOLD SPIRE + FLOATING CELESTIAL CROWN RING
  const centralSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.35, 8.2, 8), matStone);
  centralSpire.position.y = 16.5;
  centralSpire.castShadow = true;
  group.add(centralSpire);

  const spireGoldCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.85, 8), matGold);
  spireGoldCollar.position.y = 19.5;
  group.add(spireGoldCollar);

  const spireTip = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.8, 8), matGold);
  spireTip.position.y = 21.8;
  group.add(spireTip);

  // Floating glowing celestial crown halo at apex
  const haloGroup = new THREE.Group();
  haloGroup.position.y = 24.1;
  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.16, 10, 24), matCrystal);
  haloGroup.add(haloRing);
  const haloCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), matGold);
  haloGroup.add(haloCore);
  crownRing = haloGroup;
  group.add(haloGroup);

  // 9. SUBTLE TRANSLUCENT TURQUOISE PROTECTIVE ENERGY DOME (iconic reference aura)
  const domeMat = new THREE.MeshBasicMaterial({
    color: 0x62d9f5,
    transparent: true,
    opacity: detailLevel === "full" ? 0.085 : 0.12,
    side: THREE.FrontSide,
    depthWrite: false,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(17.2, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), domeMat);
  dome.position.y = 0.6;
  group.add(dome);

  const update = (elapsed: number) => {
    for (let i = 0; i < animatedCrystals.length; i++) {
      animatedCrystals[i].rotation.y = elapsed * 0.9 + i;
      animatedCrystals[i].position.y = 11.6 + Math.sin(elapsed * 2.1 + i) * 0.32;
    }
    for (let i = 0; i < animatedFlames.length; i++) {
      const s = 0.92 + Math.sin(elapsed * 7.5 + i * 2.1) * 0.14;
      animatedFlames[i].scale.set(1, s, 1);
    }
    if (crownRing) {
      crownRing.rotation.y = elapsed * 0.7;
      crownRing.position.y = 24.1 + Math.sin(elapsed * 1.8) * 0.25;
    }
    if (moatFoamRing) {
      const pulse = 1 + Math.sin(elapsed * 1.5) * 0.015;
      moatFoamRing.scale.set(pulse, pulse, 1);
    }
  };

  return { group, update };
}

/**
 * Distinct 3D PBR replaceable template castles for S2–S5
 * (Ready to swap with custom GLB/glTF models via GLTFLoader as user provides reference photos).
 */
export function buildSeasonCastle(seasonId: SeasonId, detailLevel: "full" | "overview" = "full"): BuiltCastle {
  if (seasonId === "s1") {
    return buildS1ReferenceCastle(detailLevel);
  }

  const group = new THREE.Group();
  group.name = `castle-${seasonId}`;

  const palettes: Record<
    Exclude<SeasonId, "s1">,
    { wall: number; roof: number; accent: number; glow: number; base: number }
  > = {
    s2: { wall: 0x3b6e91, roof: 0xdff5ff, accent: 0x8ad8ff, glow: 0xff7b29, base: 0x102b46 },
    s3: { wall: 0x2a2442, roof: 0x4b3861, accent: 0xf4bb72, glow: 0xffa845, base: 0x161428 },
    s4: { wall: 0x265e6d, roof: 0x123e4f, accent: 0x7ce6e0, glow: 0xffc864, base: 0x0c2b38 },
    s5: { wall: 0xf4f0e4, roof: 0xe3be67, accent: 0xfff5d1, glow: 0xffdf80, base: 0x9cb4c7 },
  };

  const p = palettes[seasonId];
  const matWall = new THREE.MeshStandardMaterial({ color: p.wall, roughness: 0.72, metalness: 0.1 });
  const matRoof = new THREE.MeshStandardMaterial({ color: p.roof, roughness: 0.35, metalness: 0.28 });
  const matAccent = new THREE.MeshStandardMaterial({
    color: p.accent,
    emissive: p.accent,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.5,
  });
  const matGlow = new THREE.MeshBasicMaterial({ color: p.glow });
  const matBase = new THREE.MeshStandardMaterial({ color: p.base, roughness: 0.88 });

  // Island/Foundation plinth
  const base = new THREE.Mesh(new THREE.CylinderGeometry(12.8, 14.5, 2.4, 8), matBase);
  base.position.y = 1.0;
  base.receiveShadow = true;
  group.add(base);

  // Outer curtain walls
  const outer = new THREE.Mesh(new THREE.CylinderGeometry(10.6, 11.2, 4.2, 8), matWall);
  outer.position.y = 4.0;
  outer.castShadow = true;
  outer.receiveShadow = true;
  group.add(outer);

  // Front gatehouse + glowing portal
  const gate = new THREE.Mesh(new THREE.BoxGeometry(4.8, 5.2, 3.2), matWall);
  gate.position.set(0, 4.6, 10.4);
  gate.castShadow = true;
  group.add(gate);

  const portal = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.0, 3.4), matGlow);
  portal.position.set(0, 3.6, 10.4);
  group.add(portal);

  // 4 corner towers
  const corners: [number, number][] = [
    [-8.2, 6.8],
    [8.2, 6.8],
    [-8.2, -6.8],
    [8.2, -6.8],
  ];
  corners.forEach(([tx, tz]) => {
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.1, 8.8, 8), matWall);
    tower.position.set(tx, 6.2, tz);
    tower.castShadow = true;
    group.add(tower);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.25, 4.2, 8), matRoof);
    roof.position.set(tx, 12.6, tz);
    roof.castShadow = true;
    group.add(roof);
  });

  // Central keep + spire
  const keep = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 6.0, 7.2, 8), matWall);
  keep.position.y = 9.0;
  keep.castShadow = true;
  group.add(keep);

  const spire = new THREE.Mesh(new THREE.ConeGeometry(5.8, 8.8, 8), matRoof);
  spire.position.y = 16.8;
  spire.castShadow = true;
  group.add(spire);

  // Floating emblem crystal above spire
  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(1.35, 0), matAccent);
  orb.position.y = 22.8;
  group.add(orb);

  // Season-specific accent flourish
  if (seasonId === "s2") {
    // Razor ice crystal shards jutting around frozen fortress
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const shard = new THREE.Mesh(new THREE.ConeGeometry(1.4, 7.5, 5), matAccent);
      shard.position.set(Math.cos(a) * 11.4, 5.2, Math.sin(a) * 11.4);
      shard.rotation.z = Math.cos(a) * 0.35;
      shard.rotation.x = Math.sin(a) * 0.35;
      group.add(shard);
    }
  } else if (seasonId === "s5") {
    // Underside floating rock cone for cloud-sea island
    const under = new THREE.Mesh(new THREE.ConeGeometry(13.5, 9.0, 8), matBase);
    under.rotation.x = Math.PI;
    under.position.y = -4.2;
    group.add(under);
  }

  const update = (elapsed: number) => {
    orb.rotation.y = elapsed * 0.85;
    orb.position.y = 22.8 + Math.sin(elapsed * 1.9) * 0.35;
  };

  return { group, update };
}
