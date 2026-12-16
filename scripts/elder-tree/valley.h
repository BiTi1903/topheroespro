// Landmarks stay in world coordinates through the two tracking shots.
constexpr float citadelX = 54;
float brook(V p, bool city) {
  if (city)
    return abs(p.x - 6 + .25f * sinf(p.z * .62f)) - 5.65f;
  float north = abs(p.z + 12.4f + 1.52f * sinf(p.x * .28f)) - 3.4f;
  float east = abs(p.x - 37.5f + .76f * sinf(p.z * .41f)) - 4.2f;
  return min({north, east, abs(p.x - 12.f + .66f * cosf(p.z * .65f)) - 3.43f});
}
void windmill(V p, float s, float yaw) {
  if (!visible(p + Y * (s * 2.9), s * 5.3))
    return;
  B f = B{p}.yaw(yaw).scale(s);
  shadow(p, 2.5 * s, 2 * s, .52);
  tube(p, f({0, 3.92, 0}), 1.37 * s, .86 * s, 0xffe7b8, 14);
  for (float a : {.12f, 1.75f, 3.78f}) {
    float w = (1.48 - .13 * a) * s;
    tube(f({0, a, 0}), f({0, a + .18, 0}), w, w, bark, 14);
  }
  for (int j = 0; j < 10; j++) {
    B b = f.yaw(tau * j / 10);
    box(b.move({0, 3.07, .94}), {.068, .85, .08}, bark);
    box(b.move({.34, 2.58, .989}), {.12, .28, .071}, teal);
    box(b.move({0, 1.11, 1.236}), {.13, .32, .077}, teal);
  }
  for (int j = 0; j < 4; j++) {
    float r = 1.376 - j * .324;
    tube(f({0, 3.96 + j * .405, 0}), f({0, 4.46 + j * .405, 0}), s * r, s * (r - .398),
         j % 2 ? 0xc73f26 : 0xe95f27, 14);
  }
  gem(f.move({0, 5.7, 0}), .257 * s, gold);
  auto spin = f.move({0, 3.42, 1.174}).roll(T * .61 + p.x);
  for (int j = 0; j < 4; j++) {
    B b = spin.roll(j * pi / 2);
    box(b.move({0, 1.62, 0}), {.06, 1.66, .07}, bark);
    box(b.move({.28, 2.13, .017}), {.282, 1.091, .028}, 0xfff3d3);
    for (int k = 0; k < 6; k++)
      box(b.move({.237, 1.11 + k * .41, .054}), {.332, .026, .038}, k == 4 ? red : copper);
  }
  ball(spin.o, {.313, .313, .311}, brass, spin, .28);
}
void pine(V p, float r, int pal) {
  if (!visible(p + Y * 2 * r, 3.6 * r))
    return;
  shadow(p + X * r, r * 2.3, r * 1.32, .36);
  tube(p, p + Y * r * 2, .21 * r, .17 * r, 0x633f29, 6);
  for (int k = 0; k < 4; k++) {
    V q = p + Y * ((.71 + k * .91) * r);
    tube(q, q + Y * 2.1 * r, (1.37 - .188 * k) * r, 0,
         pal ? 0x13746d + 0x071103 * k : 0x235d52 + 0x051008 * k, 9);
  }
}
void village(V p, float s, float angle, int roof) {
  if (!visible(p + Y * s, s * 3.3))
    return;
  B b = B{p}.yaw(angle).scale(s);
  shadow(p, 2.5 * s, 2.2 * s, .5);
  box(b.move({0, .811, 0}), {1.37, .84, 1.09}, 0xffe2b2);
  for (float d : {-1.f, 1.f}) {
    box(b.move({0, 2.09, d * .642}).pitch(d * .689), {1.647, .129, .911}, roof);
    box(b.move({d * 1.28, .82, 1.08}), {.113, .93, .08}, bark);
    box(b.move({d * .824, .959, 1.089}), {.217, .28, .032}, teal);
    box(b.move({d * .824, .959, 1.12}), {.021, .28, .031}, gold);
    box(b.move({d * 1.38, 1.545, 0}).pitch(.785), {.027, .788, .788}, bark);
  }
  box(b.move({0, .627, 1.094}), {.326, .662, .044}, bark);
  box(b.move({.69, 2.373, -.538}), {.21, .69, .178}, 0xb5573b);
}
void cataract(V p, float width, float h) {
  if (!visible(p + Y * h * .5, h + width))
    return;
  for (int i = 0; i < 18; i++) {
    float x = width * (i / 17.f - .5), dy = 1 - fmodf(T * .89 + i * .389, 1);
    V a = p + X * x + Z * (.11 * cos(i * 2.045));
    box(B{a + Y * h * .48}, {width / 31, h * .53, .131}, i % 3 ? 0x68d3eb : 0x8be6fa);
    box(B{a + Y * (h * dy) + Z * .161}, {width / 53, .53, .026}, 0xaef4ff);
    orb(a + Z * .168 + Y * (.122 + .092 * cosf(i + T * 7)), .32, 0xdcfdff, 0, 7);
  }
}
void tower(V, float, float, float, int);
// Boats are downstream from the entrance, leaving a clear approach to the gate.
void harbor() {
  for (float s : {-1.f, 1.f}) {
    for (int i = 0; i < 2; i++) {
      V p{6.36 + 2.12 * cosf(i * pi), .11 + .052 * cosf(T * 3 + i),
          s * (11.94 + i * 10.89 + .669 * sinf(T * .55 + i))};
      if (!visible(p, 6))
        continue;
      B boat = B{p}.yaw(.15 + .278 * s).roll(.037 * cosf(T * 2));
      for (int k = 0; k < 3; k++)
        ball(boat({0, .153 * k, 0}), {.624 + .09 * k, .194, 1.988 + .16 * k}, k == 1 ? gold : bark, boat, 0,
             14, 4);
      tube(p, p + Y * 3.827, .063, .053, bark);
      for (int k = 0; k < 8; k++) {
        auto sail = [&](float u, float z) {
          return boat({.417 * sinf(pi * u), .577 + 2.763 * u, z * (1.275 - .71 * u)});
        };
        auto a = sail(k * .125, -1), b = sail(k * .125, 1), c = sail((k + 1) * .125, 1),
             d = sail((k + 1) * .125, -1);
        flat(a, b, c, d, color(k == 1 || k == 6 ? 0xd8402b : 0xffeece));
      }
      for (int k = 0; k < 3; k++)
        ring(B{{p.x, .013, p.z}}, 1.18 + .45 * k + .061 * sinf(4 * T + k), .017, 0x6bdad4);
    }
    for (int i = 0; i < 6; i++) {
      V p{14.38 + 3.343 * i, 0, s * (14.167 + .643 * cosf(i * 2.17))};
      village(p, 1.032, -pi * .5 + .137 * i, (i % 3) ? 0x267086 : 0xf76a42);
    }
  }
}
void horizon(float x, bool city) {
  seed = 531;
  if (city) {
    harbor();
    return;
  }
  for (int k = 0; k < 65; k++) {
    float t = k * 2.39996f, r = rr(40, 79), h = rr(7, 25), w = rr(6, 12);
    V p = V(city ? 19 : 27, -2, 0) + radial(t) * r;
    if (!city && abs(p.z) < 23)
      continue;
    if (!visible(p + Y * h * .5, h + w))
      continue;
    if (!city && p.z > -31 && p.z < 32)
      continue;
    tube(p, p + Y * h, w, w * .043, 0x316486, 8);
    tube(p + Y * h * .699, p + Y * h * 1.016, w * .352, w * .04, 0xc4edff, 8);
  }
  for (int i = -7; i < 25; i++) {
    seed = 6790 + i * 129;
    float h = rr(3, 6), w = 2.437;
    V p(i * 4.56, -.5, -18.4 + 1.349 * cosf(i * 1.4));
    if (!visible(p + Y * 4, 12))
      continue;
    tube(p, p + Y * h, w * 1.342, w * 1.13, 0x536379, 9);
    tube(p + Y * h * .94, p + Y * (h + .34), w * 1.138, w * 1.144, 0x5ea057, 9);
    for (int j = -1; j <= 1; j++)
      pine(p + V(j * 1.48, h + .237, -.718 + j * j * .8), .59 + .17 * cos(i * 2 + j), j == 0);
    if (i == 2 || i == 8 || i == 13)
      cataract(p + V(0, .431, 2.851), 2.6, h - .092);
  }
  for (int i = -6; i <= 17; i++) {
    V p(i * 5.2, 0, -22.7);
    if (!visible(p + Y * 5, 9))
      continue;
    tube(p, p + Y * 8, .95, .53, 0xbd946c, 9);
    box(B{p + V(2.6, 8.3, 0)}, {2.635, .39, .74}, 0xd59961);
    box(B{p + V(2.6, 8.73, 0)}, {2.635, .124, .925}, 0xf9cf8f);
    for (int j = 0; j < 10; j++) {
      float a = pi * (j + .5) / 10;
      box(B{p + V(2.6 + 2.61 * cosf(a), 5.44 + 2.548 * sinf(a), 0)}.roll(a), {.37, .427, .658},
          j % 2 ? 0xddac75 : 0xecbb88);
    }
  }
  // Crofts and orchards flank the bridge approaches.
  for (float a : {-1.f, 19.f, 30.f, 46.f, 64.f}) {
    windmill({a, 0, -6.44}, a == 19 ? 1.18 : .873, .16);
    for (int k = 0; k < 2; k++) {
      float u = a + 3.53 + k * 2.571;
      if ((a == 30 && k) || a == 46 || a == 64)
        continue;
      if (brook({u, 0, -6}, false) > .5)
        village({u, 0, -6.69}, .84, -.32 + .28 * k, k ? 0xc4382a : 0x1193a4);
    }
  }
  if (x > -.1f) {
    for (int i = 0; i < 14; i++) {
      V p(31 + i, .01, 2.575);
      box(B{{p.x, .005, 0}}, {.494, .052, 2.725}, i % 2 ? 0xcd8952 : 0xe4a567);
      for (float s : {-1.f, 1.f}) {
        V o = p * V(1, 1, s);
        if (i % 2 == 0 || i == 13) {
          box(B{o + Y * .356}, {.119, .514, .126}, 0x744132);
          box(B{o + Y * .85}, {.183, .117, .177}, brass, .13);
        }
        box(B{o + Y * .562}, {.546, .062, .089}, 0xce8042);
      }
    }
  }
  if (x > 6)
    for (const float a : {44.3f, 62.6f})
      for (const float s : {-1.f, 1.f})
        tower({a, 0, s * (s > 0 ? 8.94 : 5.89)}, 1.056, 4.5, 0, a > 50);
}
void arena() {
  if (!visible({citadelX, 0, 0}, 11))
    return;
  B b = {{citadelX, -.008, 0}};
  // Concentric flagstones are cut as individual wedges.
  for (int j = 0; j < 6; j++) {
    const int count = 10 + 6 * j;
    for (int i = 0; i < count; i++) {
      float angle0 = tau * (i + j * .383) / count, angle1 = angle0 + tau / count;
      V a = radial(angle0), c = radial(angle1);
      float r = j * 1.28, s = r + 1.28;
      V col = mix(color(0xbf9681), color(0xf6d299), .44 + .08 * sinf(i * 39 + j * 8));
      auto f = [&](V o) {
        V p = b(o), k = col;
        for (auto &l : lights)
          k = k + l.c * (.53 * sq(sat(1 - (l.pos - p).dot(l.pos - p) / sq(l.radius))));
        return project(p, k);
      };
      quad(f(a * r), f(a * s), f(c * s), f(c * r));
      V d = radial(angle0 + .008);
      flat(b(a * r + Y * .004), b(a * s + Y * .004), b(d * s + Y * .004), b(d * r + Y * .004), col * .819);
    }
  }
  b.o.y = .009;
  for (float r : {2.56f, 3.84f, 5.12f, 6.4f, 7.6f})
    ring(b, r, .019, 0x9f765a, 100);
  for (float r : {5.248f, 6.247f})
    ring(b, r, .045, 0xffdf99, 100);
  for (int i = 0; i < 32; i++) {
    B d = b.yaw(i * tau / 32).move({0, .005, 5.74});
    box(d.yaw(pi * .25), {.213, .003, .213}, 0x9b542a);
    box(d.move(Y * .005).yaw(pi * .25), {.159, .003, .159}, 0xffda77);
  }
  for (int i = 0; i < 11; i++) {
    float a = pi * (i + 1) / 12;
    B z = b.yaw(-a + pi * .5).move({0, 0, -8.08});
    float h = 1.07 + 2.971 * (i % 3 == 2);
    for (int j = 0; j < 4; j++)
      box(z.move({0, h * (j + .5) * .25, 0}), {.511, .126 * h, .528}, j % 2 ? 0xb86e48 : 0xcf9363);
    box(z.move({0, h, 0}), {.648, .186, .64}, 0xf4b270);
    if (i % 3 == 2) {
      for (int k = 0; k < 14; k++) {
        auto flag = [&](int n, float s) {
          float u = n / 14.f;
          return z(
              {s * (.4 - .294 * S(.76, 1, u)), h - 2.578 * u, .691 + .294 * u * sinf(6 * T - u * 7 + i)});
        };
        flat(flag(k, -1), flag(k + 1, -1), flag(k + 1, 1), flag(k, 1),
             color(k == 1 || k == 11 ? gold : 0xa02730));
      }
      gem(z.move({0, h + .602, 0}), .465, 0xff731b);
    }
  }
}
