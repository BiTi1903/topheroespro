import * as THREE from "three";
import type { SeasonId } from "@/data/seasons";
import {
  createStoneMasonryTextures,
  createRoofTileTextures,
  createGlowSpriteTexture,
  createFresnelDomeMaterial,
} from "./textures";

export interface CastleBuildResult {
  group: THREE.Group;
  update: (elapsed: number) => void;
}

// Helper to enable shadows on all meshes in a group
function enableShadows(obj: THREE.Object3D) {
  obj.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      if (mesh.material instanceof THREE.ShaderMaterial) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });
}

/**
 * Faithful 3D PBR Architectural Model of the S1 Reference Citadel
 * (Matches public/images/seasons/s1-castle-ref.png with carved masonry PBR,
 * scalloped teal roof tiles, glowing flame/crystal sprites, and Fresnel energy dome)
 */
export function buildS1ReferenceCastle(scale = 1): CastleBuildResult {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  // Procedural PBR textures
  const limestoneTex = createStoneMasonryTextures("#e2d9c6", "#8c816d", 3, 2);
  const darkRockTex = createStoneMasonryTextures("#4a494d", "#242428", 4, 3);
  const tealRoofTex = createRoofTileTextures("#1d93a1", "#0c4b56", 4);
  const slateRoofTex = createRoofTileTextures("#435869", "#24323d", 3);

  const cyanGlowTex = createGlowSpriteTexture("rgba(220,255,255,1)", "rgba(56,226,255,0.45)");
  const goldGlowTex = createGlowSpriteTexture("rgba(255,250,210,1)", "rgba(255,168,38,0.5)");

  // PBR Materials
  const moatWaterMat = new THREE.MeshStandardMaterial({
    color: 0x2ec8d6,
    emissive: 0x0b4c57,
    emissiveIntensity: 0.45,
    roughness: 0.14,
    metalness: 0.35,
  });

  const limestoneMat = new THREE.MeshStandardMaterial({
    map: limestoneTex.map,
    normalMap: limestoneTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.7,
    metalness: 0.06,
  });

  const brightStoneMat = new THREE.MeshStandardMaterial({
    color: 0xf4eee0,
    map: limestoneTex.map,
    normalMap: limestoneTex.normalMap,
    normalScale: new THREE.Vector2(0.65, 0.65),
    roughness: 0.6,
    metalness: 0.08,
  });

  const darkCragMat = new THREE.MeshStandardMaterial({
    map: darkRockTex.map,
    normalMap: darkRockTex.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughness: 0.86,
    metalness: 0.05,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf2c14e,
    emissive: 0x5c3c08,
    emissiveIntensity: 0.22,
    roughness: 0.28,
    metalness: 0.85,
  });

  const tealRoofMat = new THREE.MeshStandardMaterial({
    map: tealRoofTex.map,
    normalMap: tealRoofTex.normalMap,
    normalScale: new THREE.Vector2(0.8, 0.8),
    roughness: 0.34,
    metalness: 0.28,
  });

  const slateRoofMat = new THREE.MeshStandardMaterial({
    map: slateRoofTex.map,
    normalMap: slateRoofTex.normalMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughness: 0.5,
    metalness: 0.16,
  });

  const warmWindowMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xffa732,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0x9ef9ff,
    emissive: 0x2ad9ff,
    emissiveIntensity: 1.35,
    roughness: 0.08,
    metalness: 0.2,
  });

  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xffd25a,
    emissive: 0xff7b1c,
    emissiveIntensity: 1.65,
    roughness: 0.2,
  });

  // 1. Octagonal turquoise moat + carved outer stone curb
  const moatRim = new THREE.Mesh(new THREE.CylinderGeometry(16.6, 17.6, 1.3, 8), limestoneMat);
  moatRim.position.y = 0.55;
  moatRim.rotation.y = Math.PI / 8;
  root.add(moatRim);

  const moatWater = new THREE.Mesh(new THREE.CylinderGeometry(15.6, 15.6, 0.9, 8), moatWaterMat);
  moatWater.position.y = 0.82;
  moatWater.rotation.y = Math.PI / 8;
  root.add(moatWater);

  // Inner courtyard plinth
  const courtyard = new THREE.Mesh(new THREE.CylinderGeometry(13.2, 13.8, 1.8, 8), limestoneMat);
  courtyard.position.y = 1.45;
  courtyard.rotation.y = Math.PI / 8;
  root.add(courtyard);

  // 2. Outer octagonal crenellated perimeter walls + main arched gate facing +Z
  const wallRadius = 12.6;
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const isGateSide = i === 0; // +Z front gate
    const wallLen = isGateSide ? 9.6 : 10.4;
    const wallGroup = new THREE.Group();
    wallGroup.rotation.y = angle;

    if (isGateSide) {
      // Split wall around arched main gate
      for (const side of [-1, 1]) {
        const seg = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.3, 1.6), limestoneMat);
        seg.position.set(side * 3.5, 3.6, wallRadius - 0.5);
        wallGroup.add(seg);
      }
      // Grand arched gatehouse
      const gateArch = new THREE.Mesh(new THREE.BoxGeometry(4.4, 5.2, 2.3), brightStoneMat);
      gateArch.position.set(0, 4.5, wallRadius - 0.35);
      wallGroup.add(gateArch);

      // Gate top gold pediment
      const gateCrown = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.5, 4), tealRoofMat);
      gateCrown.position.set(0, 7.75, wallRadius - 0.35);
      gateCrown.rotation.y = Math.PI / 4;
      wallGroup.add(gateCrown);

      const gateGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.35, 2.55), goldMat);
      gateGoldTrim.position.set(0, 7.05, wallRadius - 0.35);
      wallGroup.add(gateGoldTrim);

      // Deep dark gate portal + glowing warm inner archway
      const portalDark = new THREE.Mesh(
        new THREE.BoxGeometry(2.4, 3.4, 2.5),
        new THREE.MeshStandardMaterial({ color: 0x161210, roughness: 0.95 })
      );
      portalDark.position.set(0, 3.4, wallRadius - 0.35);
      wallGroup.add(portalDark);

      const portalGlow = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.7, 0.25), warmWindowMat);
      portalGlow.position.set(0, 3.2, wallRadius - 1.1);
      wallGroup.add(portalGlow);

      // Stone bridge across the turquoise moat
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.75, 5.8), brightStoneMat);
      bridge.position.set(0, 1.45, wallRadius + 2.8);
      wallGroup.add(bridge);
      for (const side of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.15, 5.6), limestoneMat);
        rail.position.set(side * 1.95, 2.1, wallRadius + 2.8);
        wallGroup.add(rail);
      }
    } else {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(wallLen, 3.3, 1.55), limestoneMat);
      wall.position.set(0, 3.6, wallRadius - 0.5);
      wallGroup.add(wall);

      // Crenellations along wall top
      for (let m = -3; m <= 3; m++) {
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.75, 1.65), brightStoneMat);
        merlon.position.set(m * 1.45, 5.55, wallRadius - 0.5);
        wallGroup.add(merlon);
      }
    }
    root.add(wallGroup);
  }

  // 3. Corner Bastion Towers:
  //    - 2 Front Golden Flame Towers (left/right of gate)
  //    - 2 Rear Tall Floating Cyan Crystal Towers
  //    - 4 Side Watchtowers
  const animatedCrystals: THREE.Object3D[] = [];
  const animatedFlames: THREE.Object3D[] = [];

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const tx = Math.sin(angle) * 12.6;
    const tz = Math.cos(angle) * 12.6;

    const isFrontFlame = i === 0 || i === 7;
    const isBackCrystal = i === 3 || i === 4;
    const towerH = isBackCrystal ? 9.8 : isFrontFlame ? 7.6 : 6.4;
    const towerR = isBackCrystal ? 2.15 : isFrontFlame ? 2.05 : 1.65;

    const tower = new THREE.Group();
    tower.position.set(tx, 1.8, tz);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(towerR * 0.92, towerR * 1.08, towerH, 8), limestoneMat);
    shaft.position.y = towerH / 2;
    tower.add(shaft);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(towerR * 1.15, towerR * 1.02, 0.95, 8), brightStoneMat);
    collar.position.y = towerH + 0.35;
    tower.add(collar);

    const goldRing = new THREE.Mesh(new THREE.TorusGeometry(towerR * 1.05, 0.14, 8, 16), goldMat);
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = towerH - 0.25;
    tower.add(goldRing);

    // Warm tower window facing outward
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.25, 0.22), warmWindowMat);
    win.position.set(Math.sin(angle) * towerR * 0.94, towerH * 0.62, Math.cos(angle) * towerR * 0.94);
    win.rotation.y = angle;
    tower.add(win);

    if (isFrontFlame) {
      // Golden brazier bowl + flame + warm glow sprite
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 0.85, 0.75, 8), goldMat);
      bowl.position.y = towerH + 1.05;
      tower.add(bowl);

      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.4, 7), flameMat);
      flame.position.y = towerH + 2.45;
      tower.add(flame);
      animatedFlames.push(flame);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: goldGlowTex,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        })
      );
      glow.position.y = towerH + 2.5;
      glow.scale.set(4.5, 4.5, 1);
      tower.add(glow);
      animatedFlames.push(glow);
    } else if (isBackCrystal) {
      // Tall floating cyan crystal + soft cyan aura
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.55, 0), crystalMat);
      crystal.scale.set(0.72, 1.65, 0.72);
      crystal.position.y = towerH + 3.1;
      tower.add(crystal);
      animatedCrystals.push(crystal);

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: cyanGlowTex,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        })
      );
      glow.position.y = towerH + 3.1;
      glow.scale.set(6.2, 6.2, 1);
      tower.add(glow);
      animatedCrystals.push(glow);
    } else {
      // Teal pointed roof + gold finial
      const roof = new THREE.Mesh(new THREE.ConeGeometry(towerR * 1.15, 2.9, 8), tealRoofMat);
      roof.position.y = towerH + 2.25;
      tower.add(roof);

      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), goldMat);
      finial.position.y = towerH + 3.8;
      tower.add(finial);
    }

    root.add(tower);
  }

  // 4. Inner village houses (between outer wall & central rock crag)
  const houseCount = 12;
  for (let i = 0; i < houseCount; i++) {
    const a = (i / houseCount) * Math.PI * 2 + 0.25;
    if (Math.abs(Math.sin(a)) < 0.24 && Math.cos(a) > 0) continue; // keep gate plaza clear
    const hx = Math.sin(a) * 9.6;
    const hz = Math.cos(a) * 9.6;
    const house = new THREE.Group();
    house.position.set(hx, 2.35, hz);
    house.rotation.y = a;

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.5, 1.45), limestoneMat);
    body.position.y = 0.75;
    house.add(body);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.25, 4), slateRoofMat);
    roof.position.y = 2.1;
    roof.rotation.y = Math.PI / 4;
    house.add(roof);

    const hWin = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.4, 0.1), warmWindowMat);
    hWin.position.set(0, 0.85, 0.74);
    house.add(hWin);

    root.add(house);
  }

  // 5. Central Dark Rocky Crag + 16 Sloped White-Stone Radial Buttresses
  const crag = new THREE.Mesh(new THREE.CylinderGeometry(6.8, 8.6, 5.4, 16), darkCragMat);
  crag.position.y = 4.9;
  root.add(crag);

  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.82, 5.9, 2.15), brightStoneMat);
    buttress.position.set(Math.sin(a) * 7.55, 5.05, Math.cos(a) * 7.55);
    buttress.rotation.y = a;
    buttress.rotation.x = -0.22;
    root.add(buttress);
  }

  // 6. Upper Circular Colonnade Drum + Golden Gallery
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.75, 3.5, 24), brightStoneMat);
  drum.position.y = 9.25;
  root.add(drum);

  const drumRim = new THREE.Mesh(new THREE.TorusGeometry(6.55, 0.24, 10, 32), goldMat);
  drumRim.rotation.x = Math.PI / 2;
  drumRim.position.y = 11.0;
  root.add(drumRim);

  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 3.2, 8), limestoneMat);
    pillar.position.set(Math.sin(a) * 6.65, 9.25, Math.cos(a) * 6.65);
    root.add(pillar);

    if (i % 2 === 0) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.35, 0.18), warmWindowMat);
      win.position.set(Math.sin(a) * 6.45, 9.2, Math.cos(a) * 6.45);
      win.rotation.y = a;
      root.add(win);
    }
  }

  // 7. Vivid Teal-and-Gold Royal Palace + Central Crown Halo Spire
  const palaceBase = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 5.2, 2.6, 12), brightStoneMat);
  palaceBase.position.y = 12.2;
  root.add(palaceBase);

  const palaceDome = new THREE.Mesh(
    new THREE.SphereGeometry(4.85, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
    tealRoofMat
  );
  palaceDome.position.y = 13.3;
  root.add(palaceDome);

  // 4 Gabled Teal Dormer Wings with gold trim
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const wing = new THREE.Group();
    wing.rotation.y = a;
    const gable = new THREE.Mesh(new THREE.ConeGeometry(2.1, 2.8, 4), tealRoofMat);
    gable.position.set(0, 14.3, 4.1);
    gable.rotation.y = Math.PI / 4;
    wing.add(gable);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.25, 0.4), goldMat);
    trim.position.set(0, 13.0, 4.9);
    wing.add(trim);
    root.add(wing);
  }

  // Central Spire & Celestial Halo Ring
  const spireShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.45, 5.8, 12), brightStoneMat);
  spireShaft.position.y = 17.4;
  root.add(spireShaft);

  const spireTip = new THREE.Mesh(new THREE.ConeGeometry(0.95, 3.1, 10), goldMat);
  spireTip.position.y = 21.6;
  root.add(spireTip);

  const crownHalo = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.2, 10, 28), goldMat);
  crownHalo.position.y = 24.4;
  root.add(crownHalo);
  animatedCrystals.push(crownHalo);

  const crownCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), crystalMat);
  crownCore.position.y = 24.4;
  root.add(crownCore);
  animatedCrystals.push(crownCore);

  const crownGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: cyanGlowTex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    })
  );
  crownGlow.position.y = 24.4;
  crownGlow.scale.set(6.5, 6.5, 1);
  root.add(crownGlow);

  // 8. Translucent Fresnel Cyan Protective Dome (like Top Heroes in-game shield)
  const domeMat = createFresnelDomeMaterial("#6ef2ff", 0.46);
  const shieldDome = new THREE.Mesh(
    new THREE.SphereGeometry(18.6, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.58),
    domeMat
  );
  shieldDome.position.y = 0.6;
  root.add(shieldDome);

  enableShadows(root);

  return {
    group: root,
    update: (elapsed: number) => {
      domeMat.uniforms.uTime.value = elapsed;
      moatWaterMat.emissiveIntensity = 0.4 + Math.sin(elapsed * 2.2) * 0.12;
      for (let i = 0; i < animatedCrystals.length; i++) {
        const obj = animatedCrystals[i];
        if (obj instanceof THREE.Mesh) {
          obj.rotation.y = elapsed * 0.9 + i;
        }
        obj.position.y += Math.sin(elapsed * 2.4 + i) * 0.004;
      }
      for (let i = 0; i < animatedFlames.length; i++) {
        const f = animatedFlames[i];
        const flicker = 0.92 + Math.sin(elapsed * 9.5 + i * 2.1) * 0.11;
        f.scale.y = f instanceof THREE.Sprite ? 4.5 * flicker : flicker;
      }
    },
  };
}

/**
 * Rich multi-tiered PBR template castles for S2–S5 (easily swappable when reference photos arrive)
 */
export function buildSeasonCastle(seasonId: SeasonId, scale = 1): CastleBuildResult {
  if (seasonId === "s1") {
    return buildS1ReferenceCastle(scale);
  }

  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const themes: Record<
    Exclude<SeasonId, "s1">,
    {
      stone: string;
      mortar: string;
      roof: string;
      roofDark: string;
      trim: number;
      glowInner: string;
      glowOuter: string;
      emissive: number;
      water?: number;
    }
  > = {
    s2: {
      stone: "#b8d6ea",
      mortar: "#5b7d96",
      roof: "#316891",
      roofDark: "#193a54",
      trim: 0x9de6ff,
      glowInner: "rgba(255,215,150,1)",
      glowOuter: "rgba(255,104,36,0.55)",
      emissive: 0xff6e2b, // Tro Tàn ember core behind ice gate
    },
    s3: {
      stone: "#453a5c",
      mortar: "#201830",
      roof: "#261b3d",
      roofDark: "#120c20",
      trim: 0xf4bb72,
      glowInner: "rgba(255,235,175,1)",
      glowOuter: "rgba(244,162,64,0.55)",
      emissive: 0xf5ab42,
    },
    s4: {
      stone: "#486a76",
      mortar: "#213840",
      roof: "#177f86",
      roofDark: "#0c474c",
      trim: 0x9ef0eb,
      glowInner: "rgba(220,255,250,1)",
      glowOuter: "rgba(42,216,210,0.55)",
      emissive: 0x4ef0e8,
      water: 0x127882,
    },
    s5: {
      stone: "#f4f1e8",
      mortar: "#b7c4d0",
      roof: "#e8b954",
      roofDark: "#9b7222",
      trim: 0xf8d778,
      glowInner: "rgba(255,252,230,1)",
      glowOuter: "rgba(255,210,104,0.55)",
      emissive: 0xffe48f,
    },
  };

  const t = themes[seasonId];
  const stoneTex = createStoneMasonryTextures(t.stone, t.mortar, 3, 2);
  const roofTex = createRoofTileTextures(t.roof, t.roofDark, 4);
  const glowTex = createGlowSpriteTexture(t.glowInner, t.glowOuter);

  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex.map,
    normalMap: stoneTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: seasonId === "s2" ? 0.34 : 0.7,
    metalness: seasonId === "s2" ? 0.25 : 0.08,
  });

  const roofMat = new THREE.MeshStandardMaterial({
    map: roofTex.map,
    normalMap: roofTex.normalMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughness: 0.36,
    metalness: seasonId === "s5" ? 0.65 : 0.25,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: t.trim,
    roughness: 0.3,
    metalness: 0.75,
  });

  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xfff3d4,
    emissive: t.emissive,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  });

  // Base fortress terrace
  const base = new THREE.Mesh(new THREE.CylinderGeometry(12.2, 13.4, 2.4, 8), stoneMat);
  base.position.y = 1.2;
  base.rotation.y = Math.PI / 8;
  root.add(base);

  // Outer crenellated curtain wall
  const curtain = new THREE.Mesh(new THREE.CylinderGeometry(10.6, 11.2, 4.2, 8), stoneMat);
  curtain.position.y = 4.2;
  curtain.rotation.y = Math.PI / 8;
  root.add(curtain);

  // Front Gatehouse facing +Z
  const gatehouse = new THREE.Mesh(new THREE.BoxGeometry(5.2, 6.0, 3.2), stoneMat);
  gatehouse.position.set(0, 4.8, 10.2);
  root.add(gatehouse);

  const gatePortal = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.6, 3.4), glowMat);
  gatePortal.position.set(0, 3.5, 10.25);
  root.add(gatePortal);

  const gateRoof = new THREE.Mesh(new THREE.ConeGeometry(3.5, 2.4, 4), roofMat);
  gateRoof.position.set(0, 8.9, 10.2);
  gateRoof.rotation.y = Math.PI / 4;
  root.add(gateRoof);

  // 4 Tall Corner Spires
  const cornerAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (const a of cornerAngles) {
    const cx = Math.sin(a) * 10.5;
    const cz = Math.cos(a) * 10.5;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.05, 9.6, 8), stoneMat);
    shaft.position.set(cx, 6.2, cz);
    root.add(shaft);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.16, 8, 16), trimMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(cx, 10.7, cz);
    root.add(ring);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(2.25, 4.8, 8), roofMat);
    spire.position.set(cx, 13.4, cz);
    root.add(spire);
  }

  // Central Citadel Keep
  const keepLower = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.5, 7.2, 12), stoneMat);
  keepLower.position.y = 8.4;
  root.add(keepLower);

  const keepTrim = new THREE.Mesh(new THREE.TorusGeometry(6.0, 0.24, 10, 24), trimMat);
  keepTrim.rotation.x = Math.PI / 2;
  keepTrim.position.y = 12.0;
  root.add(keepTrim);

  const keepRoof = new THREE.Mesh(new THREE.ConeGeometry(6.4, 7.6, 12), roofMat);
  keepRoof.position.y = 15.8;
  root.add(keepRoof);

  // Floating beacon crystal + glowing halo sprite
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(1.45, 0), glowMat);
  beacon.position.y = 21.2;
  root.add(beacon);

  const beaconGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    })
  );
  beaconGlow.position.y = 21.2;
  beaconGlow.scale.set(7.5, 7.5, 1);
  root.add(beaconGlow);

  enableShadows(root);

  return {
    group: root,
    update: (elapsed: number) => {
      beacon.rotation.y = elapsed * 0.9;
      beacon.position.y = 21.2 + Math.sin(elapsed * 2.2) * 0.35;
      beaconGlow.position.y = beacon.position.y;
    },
  };
}
