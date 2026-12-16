#include "cast.h"
const int bark = 0x814128, teal = 0x087994, cyan = 0x4effff;
void tree(V p, float s, int pal = 0) {
  if (!visible(p + Y * (s * 1.75), s * 2.7))
    return;
  shadow(p + X * s, s * 3.4, s * 2, .47);
  shadow(p, s * 1.1, s * 1.1, .47);
  tube(p, p + Y * (s * 2), s * .38, s * .15, bark, 7);
  for (int i = 0; i < 5; i++) {
    V r = radial(i * tau / 5 + .36);
    tube(p + Y * (.45 * s), p + r * (.73 * s), .22 * s, .072 * s, bark, 5);
    tube(p + Y * (1.06 * s), p + (r * .99 + Y * 2.27) * s, .142 * s, .068 * s, bark, 5);
  }
  int leaf[][4] = {{0x147456, 0x309553, 0x7bbd48, 0xbddd4b},
                   {0x135147, 0x187858, 0x239864, 0x67bb5a},
                   {0xa73132, 0xe16028, 0xff9b32, 0xffcf56},
                   {0x59255f, 0x863686, 0xbc50ac, 0xff90c7}};
  for (int i = 0; i < 10; i++) {
    float a = i * 2.4f + p.x, dy = i * .164;
    V u = p + (radial(a) * (1.06f - i * .078f) + Y * (1.98 + dy)) * s;
    ball(u, {1.018f * s, .93f * s, 1.04f * s}, leaf[pal][i / 3], {}, 0, 8, 5);
    if (i > 4)
      for (int j = -1; j < 2; j++) {
        V c = u + (radial(a + .46 * j) * .738 + Y * .39) * s;
        orb(c, .356 * s, leaf[pal][min(3, i / 3 + 1)], 0, 6);
      }
  }
}
void rock(V p, float s) {
  shadow(p, s * 1.5, s * 1.3, .37);
  ball(p, {s, .78 * s, .92 * s}, 0x83989b, B{}.roll(s), 0, 6, 4);
  ball(p + Y * (s * .5), {s * .76, s * .38, s * .77}, 0x99b19f, B{}.roll(s * .35), 0, 6, 3);
}
#include "valley.h"
void field(float focus, int mode = 0) {
  bool portal = mode == 1, city = mode == 2;
  detail = 0;
  float grassY = -.04;
  air = city ? .018 : portal ? .032 : .017;
  sky = color(city ? 0xffe4b9 : portal ? 0x9275c8 : 0x9edbea);
  int lo = floor(focus - 69), hi = ceil(focus + (city ? 92 : 69));
  seed = 451;
  // Meadow patchwork, brooks and a cart path.
  for (int i = lo; i < hi; i++)
    for (int j = city ? -72 : -52; j <= (city ? 72 : 43); j++) {
      V p(i, grassY, j);
      if (!visible(p, 2))
        continue;
      auto surface = [&](V u) {
        float h = cosf(u.x * .67f + u.z * .238f) + sinf(u.z * 1.27f + u.x * .64f);
        float water = brook(u, city);
        float ripple = sinf(T * 2 + u.x * .64 + u.z * 2.15);
        V pool = mix(color(0x0d739e), color(0x3ee5d2), sat(1.06 + water * .283)) * (1 + .042 * ripple);
        V meadow = mix(color(0x40924f), color(0xa9d748), .49 + h * .196);
        if (!city && u.x > 31)
          meadow = mix(meadow, color(0xd68432), .37f);
        V c = mix(pool, meadow, S(-.274, .34, water)) + V(69, 58, 39) * sq(sat(1 - abs(water) * 1.41));
        if (portal)
          c = c * V(.49, .64, .86);
        return c * (.935 + .038 * sinf(u.x * .707 + u.z * .49));
      };
      auto ground = [&](V u) {
        V v = surface(u);
        for (auto &l : lights) {
          float k = sat(1 - (u - l.pos).dot(u - l.pos) / sq(l.radius));
          v = v + l.c * (k * k * .62);
        }
        return project(u, mix(v, sky, sat((view.dot(u - cam) - range - 6) * air)));
      };
      quad(ground(p), ground(p + X), ground(p + X + Z), ground(p + Z));
      if (brook(p + V(.5, 0, .5), city) < -.424) {
        V c = surface(p);

        float k = sinf(5 * i + j * 35 + T * 3);
        V a = p + V(.37, .008, .46 + .365 * k);
        if (k > .03)
          flat(a - X * .405, a + X * .47, a + X * .38 + Z * .076, a - X * .3 + Z * .087,
               mix(c, white, k * .46));
        if (k > .977)
          glow(a, .26, 0xbfffff, 1.13, 1);
      }
    }
  for (int i = lo * 2; i < hi * 2; i++) {
    seed = unsigned(i * 23 + 99);
    float x = i * .5;
    if (!city && x > 47.45 && x < 60)
      continue;
    if (!visible({x, 0, 0}, 4))
      continue;
    auto road = [&](float a, int s) {
      return V(a, -.012,
               s * (city ? 2.55f : 1.95f + .44f * sinf(.37f * a)) + .38f * sinf(.789f * a) +
                   .15f * cosf(2 * a));
    };
    auto p = road(x, -1), q = road(x + .5, -1), r = road(x + .5, 1), d = road(x, 1);
    V c = color(portal ? 0x58637a : 0xe2b46d) * (.98 + .024 * cosf(i * .65));
    for (auto &l : lights) {
      float k = sat(1 - (V(x, 0, 0) - l.pos).dot(V(x, 0, 0) - l.pos) / (l.radius * l.radius));
      c = c + l.c * (k * k * .9);
    }
    flat(p, q, r, d, c);
    for (int j = 0; j < 5; j++) {
      V a = mix(p, d, rnd()) + Y * .002;
      if (abs(a.z) > 1.24 || rnd() < .3)
        flat(a, a + X * .19, a + X * .21 + Z * .127, a + Z * .096, c * (j % 2 ? .85 : 1.1));
    }
  }
  if (!portal) {
    float x = city ? 6 : 12, w = city ? 6.5 : 4.3;
    for (int i = -int(w * 2) - 1; i <= int(w * 2) + 1; i++) {
      box(B{{x + i * .5, .002, 0}}, {.244, .036, 2.66 + .055 * cos(i)},
          city ? (i % 2 ? 0xceb794 : 0xd5c3a4) : (i % 2 ? 0xb86c37 : 0xc98144));
      if (!city)
        for (float s : {1.f, -1.f})
          orb({x + i * .5, .04, s * 2.17}, .06, steel, 0, 5);
    }
    for (float s : {-1.f, 1.f}) {
      float z = s * 2.58;
      for (int i = 0; i <= 6; i++) {
        float f = x - w + i * w / 3;
        box(B{{f, .38, z}}, {.146, .53, .146}, city ? ivory : bark);
        box(B{{f, .85, z}}, {.17, .088, .17}, city ? gold : 0xf2bb63);
        if (city)
          gem(B{{f, 1.11, z}}, .16, 0x45e3fa);
        if (i == 6)
          break;
        if (city)
          box(B{{f + w / 6, .46, z}}, {w / 6, .11, .1}, gold);
        else
          for (int j = 0; j < 4; j++)
            tube({f + j * w / 12, .7 - .18 * sin(j * pi / 4), z},
                 {f + (j + 1) * w / 12, .7 - .18 * sin((j + 1) * pi / 4), z}, .049, .049, 0xe8b264, 5);
      }
    }
  }
  horizon(focus, city);
  if (!city)
    arena();
  seed = 12;
  for (int i = 0; i < 9600; i++) {
    float x = rr(-13, 76), z = rr(-9.5, 14), u = rnd(), s = rr(.46, 1.26);
    V p(x, 0, z);
    if (!visible(p, 1) || abs(z) < 2.62 || abs(x - (city ? 6 : 12)) < (city ? 6.8 : 4.38) ||
        brook(p, city) < .32 || (!city && (p - V(citadelX, 0, 0)).len() < 7.94))
      continue;
    if (city && x > 10)
      continue;
    if (u < .024)
      rock(p, .67 * s);
    else if (u < .064) {
      for (int j = 0; j < 4; j++)
        orb(p + radial(j * 2.4) * (.33 * s) + Y * (.14 * s), .367 * s, j % 2 ? 0x478b38 : 0x62aa3a, 0, 6);
    } else {
      for (int j = 0; j < 3; j++) {
        V a = p + X * (.077 * j),
          b = a + V(.09 * (j - 1) + .036 * sinf(T * 3 + x), (.25 - .06 * abs(j - 1)) * s, 0);
        V c = color((j + i) % 3 ? 0x9cd941 : 0x30814e);
        tri(project(a, c), project(a + X * .077, c), project(b, c * 1.24f));
        if (u < .24 && j == 1)
          orb(b, .086 * s, i % 4 == 0 ? 0xf97a8f : i % 4 == 1 ? 0xffd348 : 0xfff7c5, 0, 5);
      }
    }
  }
  if (portal)
    for (int i = -3; i <= 3; i++)
      tree({-10, 0, i * 2.73}, 1.68 + .35 * cos(i * 2), i % 2 ? 3 : 1);
  if (city) {
    seed = 42;
    for (int j = 0; j < 74; j++) {
      float x = rr(12, 82), z = rr(-62, 62), r = rr(5, 13), h = rr(6, 21);
      if (x - r < 34 && abs(z) - r < 14)
        continue;
      ball({x, -4, z}, {r, h, r}, j % 2 ? 0x298778 : 0x467995, {}, 0, 9, 7);
    }
    for (int j = 0; j < 178; j++) {
      float x = rr(12, 56), z = rr(-38, 38), s = rr(.81, 2.1);
      if (abs(z) > 15 || x > 35)
        tree({x, 0, z}, s, j % 7 == 0 ? 2 : j % 2);
    }
  }
  seed = 328;
  for (int i = 0; i < 235; i++) {
    float x = rr(-18, 76), z = rr(-26, 21), s = rr(.63, 1.55);
    if (city)
      continue;
    if (abs(z) < (z > 0 ? 9 : 4.55) || abs(x - (city ? 6 : 12)) < 4.6 || (!city && z < -8.56 && z > -13))
      continue;
    if (brook({x, 0, z}, false) < .55 || z > 0 || z < -10 || (x > 45 && x < 63) || (x > -3 && x < 7) ||
        (x > 16 && x < 26) || (x > 28 && x < 35))
      continue;
    tree({x, 0, z}, s, portal ? i % 2 ? 3 : 1 : x > 30 && i % 3 ? 2 : i % 2);
  }
  if (!portal && !city) {
    for (int i = 0; i < 135; i++) {
      seed = 71 * i + 92;
      float u = rr(-7, 74), v = rr(9, 20), s = rr(.54, 1.04);
      if (brook({u, 0, v}, false) < .64 || cam.y < 10 || v > cam.z - 4)
        continue;
      if (i % 2)
        pine({u, 0, v}, s, i % 3);
      else
        tree({u, 0, v}, s, u > 35 ? 2 : 1);
    }
  }
  for (int i = 0; i < 122; i++) {
    float x = rr(-9, 71), z = rr(-8, 7), y = .6 + 2 * sinf(T * .72f + i * 4);
    if (y > 0)
      glow({x + sinf(i + T), y, z}, .166 + .093 * sinf(i + 4 * T), portal ? 0x57efff : 0xfff577, .85, 1);
  }
  detail = 1;
}
void portal() {
  B b = B{{-4, 2.21, 0}}.yaw(pi * .5);
  for (int j = 0; j < 3; j++)
    tube({-4, j * .12 - .1, 0}, {-4, j * .12 + .021, 0}, 2.85 - j * .3, 2.78 - j * .3, 0x345370, 12);
  for (int i = 0; i < 18; i++) {
    float a = tau * i / 18;
    auto f = b.roll(a).move({0, 2.32, 0});
    box(f, {.392, i == 0 ? .66 : .32, .414}, i % 2 ? 0x354961 : 0x587986);
    box(f.move({0, -.267, .42}), {.37, .029, .022}, shine(0x36fbff));
    if (i % 3 == 0) {
      box(f.move({0, .07, .44}).roll(.785), {.282, .282, .083}, 0x147383);
      gem(f.move({0, .07, .57}), .176, shine(cyan));
      glow(f({0, 0, .76}), .9, 0x25edff, 1);
    }
  }
  for (float s : {-1.f, 1.f}) {
    for (int i = 0; i < 3; i++)
      gem(b.move({s * (i - 1) * .48, 2.82 + (i == 1 ? .56 : 0), 0}).roll(.47 * (1 - i) * s),
          i == 1 ? .64 : .412, 0x15dcea);
    for (int i = 0; i < 4; i++) {
      B c = b.move({s * (2.36 + i * .27), -1.8 + .13 * i, .276 * i}).roll(-s * .27 * i);
      gem(c, .34 + .22 * sinf(i), 0x17d9e8);
      glow(c.o, .81, 0x228eff, .91);
    }
  }
  auto disk = b.pitch(pi / 2);
  for (int i = 0; i < 58; i++) {
    float a = i * tau / 58;
    auto pt = [&](int n, float angle) {
      float r = n * 2.11 / 34;
      float v = .52 + .35 * cosf(angle * 3 + r * 7 - T * 5) + .13 * sinf(angle * 6 + r * 11 - T * 8);
      V c = mix(color(0x2546cb), color(0x09faff), v);
      return project(disk(radial(angle) * r), mix(c, white, sat(1 - r * 2) + sat((r - 1.85) * 3)));
    };
    for (int j = 0; j < 34; j++)
      quad(pt(j, a), pt(j + 1, a), pt(j + 1, a + tau / 58), pt(j, a + tau / 58));
  }
  seed = 42;
  for (int i = 0; i < 148; i++) {
    float u = fmodf(T * .54 + rnd(), 1), a = i * 12.1 + u * 4;
    V p = b({cosf(a) * (2 + u), sinf(a) * (2 + u), u * 1.75});
    glow(p, .17, cyan, 1.6 * (1 - u), 1);
  }
  glow(b({0, 0, .55}), 4.3, 0x24c9ff, .58);
  glow(b({0, 3.45, .54}), 1.24, 0x91faff, 1.85, 1);
}
