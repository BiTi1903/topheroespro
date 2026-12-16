// Localized debris in world space. Height and loss of energy survive camera cuts.
void dust(V p, float time, float power, float drift = 0) {
  if (T < time || T > time + 1.34f) return;
  seed = int(time * 1777);
  p.y = .045;
  for (int i = 0; i < 23; i++) {
    float a = i * 2.4f, t = T - time - rr(0, .094), life = rr(.46, 1.21);
    V speed = (radial(a) * rr(.38, 1.62) + X * drift) * power;
    float r = rr(.165, .433) * power, lift = rr(.11, .48);
    if (t <= 0 || t > life) continue;
    float k = t / life, h = 1 - sq(1 - k);
    V q = p + speed * (.166 + h) + Y * (.054 + lift * h * power);
    Pt screen = project(q);
    if (screen.d > .4f) {
      float opacity = .58 * S(0, .13, k) * (1 - k);
      fx.push_back({screen, r * (.48f + h) * focal / screen.d, {opacity, 0, 0}, 2});
    }
  }
}
void scrape(V p, float time, float distance, float span) {
  if (T < time || T > time + 3.6) return;
  float f = coast(time, time + span);
  for (float s : {-1.f, 1.f}) {
    V a = p + V(.06 * s, .035, s * .291), b = a - X * (distance * f);
    float width = .063 * S(time + 3.56, time + 2.4);
    tube(a, b, .004, width, 0x946442, 6);
    for (int j = 0; j < 4; j++)
      dust(a - X * (distance * (1 - sq(1 - .25 * j))), time + span * j * .25, .49, -.92);
  }
}
// Surface marks stay on the ground. Faint embers contract after the heat dissipates.
void scorch(V p, float time, float scale) {
  if (T < time || T > time + 4) return;
  p.y = .038;
  float f = S(time, time + .266) * S(time + 4, time + 2.36);
  shadow(p, scale * f * 1.48, scale * f * 1.22, .66);
  seed = int(655 * time);
  for (int j = 0; j < 17; j++) {
    V q = p + radial(j * 2.4) * (scale * rr(.351, .871));
    float r = scale * rr(.034, .087) * f * S(time + 1.72, time + .321);
    if (r < .004) continue;
    ball(q, {2 * r, .021, r}, shine(j % 3 ? 0xef5a15 : 0xffba37), B{q}.yaw(j));
    glow(q, 4 * r, 0xff5712, .6);
  }
  dust(p, time + .081, scale * .711, .56);
}
void rebound(V p, float at, int col, float power) {
  float t = T - at;
  if (t < 0 || t > .73) return;
  seed = int(at * 1113);
  for (int i = 0; i < 24; i++) {
    V v = V(rr(.2, 1.22), rr(-1.2, 1.34), rr(-1, 1)).n() * rr(2.64, 7.7) * power;
    V q = p + v * t - Y * (7.73 * t * t);
    if (q.y < .062) continue;
    float r = (.031 + .021 * (i % 2)) * (1 - t / .73) * power;
    tube(q - (v - Y * (15.46 * t)) * .041, q, .003, r, shine(i % 3 ? col : ivory), 5);
  }
}
// Each wolf has a hit pause, folds its front paws and tumbles before dissolving.
void struckWolf(V p, int i, float gait, float run, float size, float death, int tint, float flinch = 0) {
  const float t = T - death;
  if (t >= .91) return;
  const float hit = impulse(death, .087), lift = S(.032, .101, t);
  const float travel = coast(death + .041, death + .814);
  float land = death + .569, bounce = flight(land, land + .2);
  float base = p.y, distance = i == 4 ? 2.84 : 1.871 + i * .037;
  p.x += distance * travel;
  p.z += (i % 2 ? .32 : -.31) * travel;
  p.y = .028 + base * S(.552, .133, t) + (i == 2 ? .52 : .897) * flight(death + .041, land) + .148 * bounce;
  float fold = min(1.f, flinch + hit + .81f * lift);
  float turn = S(.048, .669, t);
  float pitch = -.268 * flinch - .451 * hit - .357 * lift + .568 * turn + .105 * bounce;
  wolf(p, gait, size * S(.867, .57, t), -1.481 + (i % 2 ? 1 : -1) * .63 * turn,
       run * (1 - fold), pitch, fold, (i % 2 ? 1 : -1) * 1.381 * turn);
  sparks(p + Y * .64, t - .565, tint, 2.45, 18, .358);
  dust(p, land, .681, .553);
}

// Split flagstones at the point of contact. Grow secondary branches behind the travelling wave.
void fracture(V p, float at, float reach) {
  if (T <= at || T >= at + 8) return;
  float k = coast(at, at + .448), tail = S(at + 7.96, at + 6.29);
  p.y = .029;
  seed = int(at * 592);
  for (int i = 0; i < 11; i++) {
    float a = tau * (i + rr(.12, .86)) / 11, l = rr(.55, 1.18) * reach;
    V last = p + radial(a) * (.071 * l);
    for (int j = 0; j < 6; j++) {
      float f = sat(k * 6 - j);
      V end = p + radial(a + rr(-.15, .15)) * (l * (.2 + j * .16));
      V w = radial(a + pi / 2) * (.024 * tail * (1 - .13 * j) * reach);
      if (f > 0) {
        V q = mix(last, end, f);
        flat(last - w, last + w, q + w * .72, q - w * .72, color(0x613c31));
        V edge = Y * .002 + w * 1.38;
        flat(last + w, last + edge, q + edge * .72, q + w * .72, color(0xf9d4aa));
        if (j == 2 || j == 4)
          tube(q, q + radial(a + (i % 2 ? .78 : -.63)) * (.17 * l * f), w.len() * .65, .001, 0x613c31, 4);
      }
      last = end;
    }
  }
}
void rubble(V center, float at, float scale) {
  float t = T - at;
  if (t <= 0 || t > 5.42) return;
  seed = int(at * 2191);
  for (int i = 0; i < 34; i++) {
    float a = tau * rnd(), h = rr(.11, 1.12) * scale, r = rr(.036, .154) * scale;
    float speed = rr(1.3, 4.21) * scale, duration = sqrtf(h) * .671f;
    float age = t / duration, bounce = flight(0, 1, age) + .164 * flight(1, 1.41, age) + .023 * flight(1.41, 1.56, age);
    float drift = min(1.f, age) + .213 * coast(1, 1.65, age);
    r *= S(at + 5.42, at + 3.55);
    V q = center + radial(a) * (scale * .344 + speed * duration * drift);
    q.y = .027 + r * .724 + h * bounce;
    shadow({q.x, .027, q.z}, 2 * r, 1.45 * r, .58 / (1 + 4 * bounce));
    B chip = B{q}.pitch(a + drift * 5).yaw(i + drift * 8);
    box(chip, V(1, .59, 1.17) * r, i % 2 ? 0xa56950 : 0xce9671);
    box(chip.move({0, r * .621, 0}), V(1, .095, 1.17) * r, 0xecc397);
  }
  dust(center, at, scale * 1.658);
}
