// Named spells share the same world-space targets and contact times as the combat rig.
void aegis(V lead, float start, float contact, float end, float radius) {
  if (T <= start || T >= end)
    return;
  float k = wind(start, end, .26f), pulse = bell(contact, .124f);
  V center = lead + V(.878 + .25 * k + .12 * pulse, 1.292, .031);
  B field = B{center}.yaw(pi * .5f);
  // Six plates unfold to form the shield. Hold open at the point of impact.
  for (int i = 0; i < 6; i++) {
    float a = (i + .5) * pi / 3 + .57 * (1 - k), u = sin(a), v = cos(a);
    float reach = radius * k * (.69 + .11 * pulse);
    B panel = field.roll(-a).move({0, reach, .113 * (1 - k)});
    float r = radius * k * .343;
    V prev;
    for (int j = 0; j <= 6; j++) {
      float w = j * pi / 3;
      V p = panel({r * cosf(w), r * sinf(w), -.236f * k * sinf(w)});
      if (j)
        tube(p, prev, .018 * k, .018 * k, shine(j % 2 ? 0xffd053 : 0xfff6b8), 6);
      prev = p;
    }
    gem(panel.move({0, 0, .008}), r * .36, i % 2 ? lemon : cyan);
    glow(panel.o, .43 * k, 0xe8ffff, .418 + .443 * pulse, 1);
    V side = field({reach * v, reach * u, .088});
    if (i % 2 == 0)
      glow(side, .319, lemon, .49 * pulse);
  }
  ring(field.pitch(pi * .5), radius * k * .415, .039 * k, shine(0xffe79a), 32);
  B core = field.move({0, 0, .153}).roll(.785);
  box(core, {.271 * k, .271 * k, .046 * k}, gold, .55);
  box(core.move({0, 0, .061 * k}), {.201 * k, .201 * k, .052 * k}, shine(0x6affff));
  glow(center + X * .21, .88 * k, lemon, .49 + .21 * pulse);
}
// A flapping firebird unfurls from the caster's hands, then folds into the hit.
void phoenix(V caster, V target, float start, float contact) {
  float t = (T - start) / (contact - start);
  if (t < -.18 || t > 1.48)
    return;
  float phase = sat(t);
  auto at = [&](float f) {
    return mix(caster, target, f) + Y * (2.43 * sin(pi * f)) +
           Z * (.21 * sin(tau * f) - .422 * sin(pi * f));
  };
  float scale = sm((t + .18) / .37) * sm((1.094 - t) / .225);
  if (scale > .012) {
    V p = at(phase), forward = (at(phase + .01) - at(phase - .01)).n();
    V lateral = Y.cross(forward).n();
    B body = B{p, lateral, forward.cross(lateral), forward}.scale(scale);
    float beat = .25 + .69 * cos(phase * tau * 1.63 - .74);
    for (float side : {-1.f, 1.f}) {
      B wing = body.move({side * .087, .035, 0}).roll(side * beat);
      for (int i = 0; i < 6; i++) {
        float f = i / 5.f;
        V a = wing({side * .09, 0, .214 - .433 * f});
        V b = wing({side * (.92 - .47 * f), .34 - .32 * f, .13 - .58 * f});
        V tip = wing({side * (1.64 - .781 * f), .645 - .68 * f, -.463 - .494 * f});
        int col = i % 2 ? 0xff7b0c : 0xff4206;
        tube(a, b, .145 * scale, .154 * scale, shine(col), 8);
        tube(b, tip, .163 * scale, 0, shine(col), 8);
        tube(b + Y * .062 * scale, tip, .073 * scale, 0, shine(0xffd441), 7);
        glow(tip, .23 * scale, 0xff6a0e, .78);
      }
      tube(body({0, .124, .397}), body({side * .168, .431, .096}), .083 * scale, 0, shine(0xffb816));
    }
    ball(p, {.193, .226, .458}, shine(0xffba26), body, .15, 14, 10);
    orb(body({0, .144, .38}), .18 * scale, shine(0xffea61));
    tube(body({0, .11, .456}), body({0, .06, .702}), .12 * scale, 0, shine(0xffffc6));
    for (float side : {-1.f, 1.f})
      orb(body({.125 * side, .179, .462}), .047 * scale, 0x8c2020);
    glow(p, .92 * scale, 0xff930d, .721);
  }
  for (int k = -1; k <= 1; k++) {
    V prev;
    for (int i = 0; i <= 16; i++) {
      float f = i / 16.f, r = .101 * sm((t + .1) * 5) * (1 - .947 * f) * sm((1.47 - t) * 2.37);
      V q = at(sat(t - .47 * f)) + V(0, .154 * f * sin(4 * f + 9 * t + k), .442 * f * k);
      if (i && r > .003)
        tube(prev, q, r + .005, r, shine(k ? 0xff4e0a : 0xffe852), 6);
      prev = q;
    }
  }
  impact(target, contact, 0xff5406, 1.22);
}
// Astrologer's star chart: five orbiting crystals connected by a pentagram.
// Their paths converge onto a single target, with a small time offset per star.
void zodiac(V source, V target, float start, float contact) {
  if (T < start || T > contact + .397)
    return;
  float charge = S(start, start + .477), release = S(contact - .64, contact);
  float r = (.309 + .716 * charge) * (1 - .62 * release);
  B orbit = B{source}.yaw(1.147 * wind(14.26, 15.79)).pitch(-.314).roll((T - start) * .67);
  V pos[5];
  for (int i = 0; i < 5; i++) {
    float a = i * tau / 5;
    float u = S(contact - .672 + i * .041, contact - .114 + i * .037);
    V startP = orbit({r * sinf(a), r * cosf(a), .08});
    pos[i] = mix(startP, target, u) + V(0, 1.61 * sin(pi * u), .743 * cos(a) * sin(pi * u));
    float w = charge * (1 - S(contact - .116 + i * .037, contact + .178 + i * .037));
    if (w > .01) {
      B star = B{pos[i]}.roll(-.474 + .873 * sin(T * 4.23 + i));
      gem(star, w * .177, shine(0xe2ffff));
      gem(star.roll(pi / 2), w * .134, shine(0x66dcff));
      ring(star.pitch(pi / 2), w * .234, .023 * w, 0x3a98ed, 18);
      glow(pos[i], .69 * w, 0x42caff, .67, 1);
      if (u > 0)
        tube(pos[i], mix(pos[i], startP, .27 * u), .059 * w, .002, shine(0x77ecff), 6);
    }
  }
  float link = charge * (1 - S(contact - .704, contact - .379));
  if (link > .034) {
    for (int i = 0; i < 5; i++)
      tube(pos[i], pos[(i + 2) % 5], .015 * link, .015 * link, shine(0x88ddff), 5);
    ring(orbit.pitch(pi / 2), r + .02, .024 * link, shine(0x418de9));
  }
}
void spiralFire(V target, float contact) {
  if (T < contact - .16 || T > contact + 1.53)
    return;
  float f = T - contact;
  for (int i = 0; i < 2; i++) {
    V prev;
    for (int j = 0; j <= 42; j++) {
      float u = j / 42.f, age = f - .29 * u;
      float scale = sm((age + .159) * 2.88) * sm((1.19 - age) * 2.62);
      float a = age * 9.1 + pi * i + u * tau * 1.42f;
      V p = target + radial(a) * ((1.364 + .796 * u) * scale) +
            Y * (.256 + u * 3.66 * scale + 1.86 * sm((age - .78) * 2.1));
      float w = scale * (.041 + .142 * (1 - u));
      if (j && w > .009) {
        tube(prev, p, w, w * .976, shine(j % 7 < 2 ? 0xffb316 : 0xff5006), 7);
        if (j % 2 == 0)
          glow(p, .647 * scale, 0xff6505, .98);
        if (j % 3 == 0)
          tube(p, p + (Y + radial(a) * .43) * (.467 * scale), w * 1.03, .002, shine(0xffba13), 6);
      }
      prev = p;
    }
  }
}
// The finishing blow sends interlocking gold crests across the arena floor.
void judgment(V lead, V target, float contact) {
  if (T < contact - 1.69 || T > contact + 1.193)
    return;
  float k = wind(contact - 1.69, contact + .074, .421);
  float age = T - contact;
  if (k > .018) {
    for (float s : {-1.f, 1.f}) {
      B wing = B{lead + V(-.491, 1.685, 0)}.yaw(1.095).roll(.474 * s);
      for (int i = 0; i < 5; i++) {
        float u = i / 4.f;
        V p = wing({s * (.16 + .414 * u), u * .417, -.232});
        V joint = wing({s * (.651 + .275 * u) * k, .314 + .325 * u, -.54 * k});
        V tip = wing({s * (1.12 + .919 * u) * k, (u * 1.23 - .44) * k, -1.034 * k});
        tube(p, joint, .072 * k, .141 * k, shine(0xffc230), 6);
        tube(joint, tip, .14 * k, .004, shine(0xffe788), 6);
        glow(joint, .411 * k, lemon, .53);
      }
    }
  }
  if (age < 0)
    return;
  for (int j = 0; j < 8; j++) {
    float a = tau * j / 8;
    for (int i = 0; i < 4; i++) {
      float u = age - .082 * i, r = .84 + .96 * i;
      float y = sm(u * 8.31) * sm((.779 - u) * 3.18);
      if (y < .01)
        continue;
      V q = target + radial(a) * r;
      tube(q, q + (Y * (1.871 - .24 * i) + radial(a) * .459) * y, .236 * y, .006,
           shine(i % 2 ? 0xffad39 : 0xffeb90), 5);
      glow(q + Y * .32, .631 * y, lemon, .68);
    }
  }
}
