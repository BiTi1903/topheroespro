#include "kingdom.h"
float runX() {
  if (T < 5)
    return -4.1 + 2.48 * (T - .65);
  if (T < 10)
    return 6.68 + (T - 5) * 2.84;
  if (T < 30)
    return 20.88 + 1.12 * S(10, 10.84) + 1.68 * S(22.32, 23.18) - 1.12 * S(23.37, 24.27) +
           2.75 * S(25.77, 27.43);
  if (T < 35.5)
    return 25.31 + 3.09 * S(30, 31.84);
  return -1 + (T - 35.5) * 3.412 - 2.67 * S(39, 40.43);
}
void frame() {
  begin();
  float x = runX();
  bool intro = T < 5, city = T >= 35.5;
  float blast = bell(15.18, .146) + bell(18.54, .18) + bell(21, .149) + bell(23.39, .179) + bell(27.31, .237);
  float power = S(41.32, 44.62);
  V chest{30, 0, 0};
  V crystal = city ? mix({x + 1, 2.6 + .18 * sin(6 * T), 0}, {20.2, 7.9, 0}, S(39.36, 41.58))
                   : V(30, 1.04 + 2.64 * S(32.51, 33.88) + .14 * sin(7 * T), 0);
  V fire{19.94 + 5.65 * S(14.34, 15.18), 2.85 + 1.22 * sinf(pi * S(14.34, 15.18)) - 2.23 * S(14.44, 15.18),
         1.6};
  if (intro) {
    camera({-3.4 + 7.41 * S(.2, 5), 1.508 + 1.06 * S(2.22, 0), .16}, 12.9 - 1.45 * S(.6, 2) + 2.3 * S(2, 5),
           1.42 - .16 * T, .16 + .058 * T);
    light({-3.16, 1.72, 0}, 0x11ccff, 5.5, .75);
    sky = color(0x906eca);
    fade = S(0, .46);
    flash = bell(.86, .143) * .37 + bell(5, .157) * .74;
  } else if (T < 10) {
    float a = (T - 5) * .2;
    camera({x - .53, 1, 0}, 17.6 + 5.1 * sinf(pi * a), .52 - .48 * a, .52 + .362 * sinf(pi * a), 1.53);
    flash = bell(5, .157) * .74;
  } else if (T < 13) {
    float a = (T - 10) / 3;
    camera({23.71, 1, 0}, 16.47 - 4.3 * a, -.44 + .44 * a, .68 - .31 * a);
  } else if (T < 14.58)
    camera({19.81, 1.78, 1.6}, 7.71 - 1.47 * S(13, 14.46), .652 + .37 * S(13, 14.52), .296);
  else if (T < 16.5)
    camera({22.47 + 1.17 * S(14.6, 16), 1.43, .44}, 14.59, -.23 + .31 * (T - 14.58), .41, 1.26, .16 * blast);
  else if (T < 17.86)
    camera({19.23, 1.93, -1.61}, 7.9, .647 + .066 * (T - 16.5), .34);
  else if (T < 20)
    camera({22.83, 1, -.41}, 15.27, .16 + .24 * (T - 18), .716, 1.34, .165 * blast);
  else if (T < 22.32)
    camera({26.7, 2.01, 0}, 10.4, -1.12 + .67 * S(20, 22.32), .185 + .2 * S(20, 22.32), 1.22, .17 * blast);
  else if (T < 25)
    camera({24.64, 1.63, 0}, 12.9 - 2.4 * S(22, 24), -.36 + .58 * S(22, 25), .35, 1.32, .217 * blast);
  else if (T < 26.92)
    camera({23.62, 1.84 + 2.2 * S(25.74, 26.86), .2}, 9.8 + .72 * S(25.6, 27), .69 - .56 * S(25, 27), .216);
  else if (T < 30)
    camera({25.47, 1.49, .1}, 14.48 + 2.1 * S(26.91, 28.5), -.02 - .6 * S(27, 30), .57 + .185 * S(27, 30),
           1.22, .244 * blast);
  else if (T < 32.1)
    camera({28.34, 1, 0}, 12.46 - 2.15 * S(30, 32.1), .16 + .52 * S(30, 32), .46);
  else if (T < 35.5)
    camera({29.89, 1.42 + 1.14 * S(32.62, 34.4), 0}, 8.73 + 2.14 * S(32.5, 35.5), -.32 + .42 * S(32.1, 35.5),
           .36 - .204 * S(32.1, 35.5));
  else if (T < 39.4)
    camera({x + .89, 1.47, 0}, 13.4 + 2.4 * S(36, 39.4), -.07 - 1.09 * S(35.4, 39.4),
           .46 - .22 * S(36, 39.4));
  else {
    float lift = S(39.4, 45.66);
    camera({13.08 + 8.3 * lift, 2.07 + 6.54 * lift, 1.9 * S(44, 47)}, 14.6 + 36 * lift,
           -1.93 + .68 * S(39.4, 48), .18 + .304 * lift, 1.38);
    air = .019;
    fade = S(48, 47.28);
  }
  if (T >= 12.85 && T < 16.4)
    light(fire, 0xff6815, 5, wind(13, 16.32) * .94);
  if (T >= 16.5 && T < 20)
    light({20 + 6 * S(17.57, 18.41), 1.98, -1.54}, 0x4cbfff, 5, .89 * wind(16.5, 20));
  if (T >= 25 && T < 29)
    light({x, 1, 0}, 0xffb53c, 5.4, .84 * wind(25, 28.8));
  if (T >= 32 && T < 42)
    light(crystal, 0x33ff98, 5.2, .67 * S(32.32, 33));
  if (city)
    sky = color(0xffdfac);
  field(x, intro ? 1 : city ? 2 : 0);
  if (intro)
    portal();
  if (city)
    castle(power);
  if (T >= 10 && T < 20) {
    for (int j = 0; j < 3; j++) {
      float start = 10 + j * .24, die = !j ? 15.18 : 18.46 + j * .075;
      float r = 1 - S(die, die + .65), move = S(start, start + 1.9);
      V p{(j == 2 ? 27 : 25.5) + 7.6 * (1 - move) + 1.817 * (1 - r) - .867 * bell(14.96, .29),
          .82 * sin(pi * r),
          j == 0   ? 1.51
          : j == 1 ? -1.77
                   : -.08};
      wolf(p, (T - start) * 14 - 12 * max(0.f, T - start - 1.9f), r, -1.225);
      hit({p.x, 0, p.z}, die, j ? 0x61ddff : 0xff6e10);
    }
  }
  if (T >= 20 && T < 29) {
    float r = 1 - S(27.47, 28.6), leap = (1 - S(20.25, 21)) * 6;
    float move = S(22.29, 23.32);
    V p{27.45 - 1.56 * move + 1.47 * S(23.46, 24.53) + 2 * (1 - r), leap + sin(pi * r), 0};
    ogre(p, T * 11, wind(22.29, 23.47), .85 * bell(21.067, .15) + wind(23.11, 23.97, .28), 1.14 * r,
         wind(21.86, 23.33, .37) + .37 * bell(23.76, .32) + .66 * (1 - r));
    hit({27.42, 0, 0}, 21, 0xff9442, .64);
    hit({24.77, 0, 0}, 23.39, 0x51eaff, .79);
  }
  if (T >= 29.55 && T < 35.5)
    treasure(chest, S(32.29, 32.87), S(29.55, 29.99));
  if (T < 41.12)
    for (int i = 0; i < 3; i++) {
      float delay = i == 0 ? 0 : i == 1 ? 2.12 : 2.92;
      float z = i == 1 ? 1.81 : i == 2 ? -1.82 : 0;
      if (intro)
        z *= S(-4, 0, x - delay) * (i == 2 ? 1.28 : 1);
      float a = i ? x - delay : x;
      if (i && T >= 10 && T < 30)
        a = 20.88 + 1.12 * S(10, 10.84) - delay + .14 * sin(T * 4) + 3.31 * S(28, 30);
      if (i && T >= 30 && T < 35.5)
        a += .62 * S(30, 32);
      if (city)
        a = min(a, 15.64f - delay);
      float leap = !i ? 2.35 * wind(25.74, 27.31, .63) : 0;
      float yaw = city ? 1.55 : intro ? 1.175 : 1.372;
      if (i == 2)
        yaw -= .38 * wind(16.15, 17.95);
      if (!city && T >= 10)
        yaw += -.48 * wind(12.9, 14.68) + .18 * wind(16.5, 18) + (!i ? tau * S(25.88, 26.927) : 0);
      float run = 1 - S(10.16, 10.96) + (!i ? wind(22.32, 23.22) + wind(25.45, 26.53) : wind(28, 30)) +
                  wind(29.7, 32) + wind(35.15, 40.41);
      float raise = !i ? wind(22.34, 23.62, .26) * .52 + wind(24.91, 27.18, .34) + .57 * wind(31.7, 32.79)
                    : i == 1 ? wind(12.87, 14.69, .39)
                             : wind(16.38, 18.13, .34);
      float hitNow = !i       ? wind(27.03, 28.31, .24) + bell(32.36, .19)
                     : i == 1 ? wind(14.21, 15.06, .25)
                              : wind(17.53, 18.58, .29);
      float size = intro ? S(-4.05, -3.51, a) : 1;
      if (size < .01)
        continue;
      V p(a, .039 + leap, z);
      shadow({a, .056, z}, 1.274, .876, .75 - .16 * leap);
      hero(p, yaw, i, T * 10.3 + i * 2, run, raise, hitNow, size);
      if (run > .01)
        for (int j = 0; j < 6; j++) {
          float d = fmodf(T * 1.6 + j / 6.f, 1.f);
          glow({a - d * 2, .1 + d * .21, z + .27 * sin(j * 9)}, .584, 0xffda84, run * .32 * (1 - d));
        }
    }
  if (T >= 13 && T < 15.21) {
    seal({19.88, .051, 1.81}, 1.55 * wind(13, 15), T, 0xff7626);
    for (int j = 0; j < 31; j++) {
      float v = S(14.34, 15.18, T - j * .012);
      float r = wind(13, 15.38, .65) * (1 - j / 33.f);
      V p{19.94 + 5.65 * v, 2.85 + 1.22 * sinf(pi * v) - 2.23 * S(14.44, 15.18, T - j * .012), 1.6};
      orb(p, .516 * r, shine(j ? 0xff7016 : 0xffdb6a), 0, 8);
      glow(p, r * 1.63, 0xff4a09, .218);
      glow(p + radial(j * 2.478 + T * 9) * r * .85 + Y * (r * .765 * cosf(T * 8 + j * .558)), .315 * r,
           0xffb82b, 1.73, 1);
    }
  }
  if (T >= 16.42 && T < 19.7) {
    float v = S(17.55, 18.5);
    V f{20.03 + v * 6.14, 3.17 - 2.91 * v, -1.63 + v * .72};
    seal({19.04, .045, -1.86}, 1.89 * wind(16.43, 18.53), T, 0x4febff);
    for (int i = 0; i < 22; i++) {
      float k = T * 4 + i * tau / 22;
      V p = f + radial(k) * (.668 + v * 1.35) + Y * (.57 * sinf(k * 3));
      glow(p, .83, 0x45dfff, 1.16 * wind(16.42, 19));
      if (i % 4 == 0 && T < 18.52)
        gem(B{p}.roll(-k), .152 * wind(16.42, 18.54), 0x4bebff);
    }
    for (int i = 0; i < 27; i++) {
      float k = i * 2.4;
      V p = V(26, 0, -1) + radial(k) * (.55 + .41 * (i % 6));
      float h = wind(18.28 + .013 * i, 19.65, .26);
      if (h > .01)
        tube(p, p + (radial(k) * .52 + Y * (1.4 + .62 * cos(i))) * h, .35 * h, 0, i % 2 ? 0x30e3ff : 0x98ffff,
             5, .42);
    }
  }
  if (T > 22.6 && T < 24.61) {
    B q = B{{24.64, 1.34, 0}}.roll(1.45);
    float r = 1.68 * wind(22.62, 24.43);
    ring(q, r, .034, cyan);
    ring(q, r * .83, .015, cyan);
    for (int i = 0; i < 20; i++)
      glow(q(radial(i * tau / 20 + T * 3) * r), .85, 0x37dfff, .74 * r);
  }
  if (T > 25 && T < 29.14) {
    seal({25.72, .052, 0}, 3.287 * wind(25, 29, .83), T * 1.5, 0xffc23a);
    float k = S(25.83, 27.26);
    for (int j = 0; j < 47; j++) {
      float a = tau * k - j * .042;
      V p = V(x, 1.89 + 2.18 * wind(25.74, 27.31, .64), 0) + radial(a) * 1.727 + Y * (.58 * cos(2 * a));
      glow(p, .85, 0xffab11, .619 * wind(25.83, 27.39) * sq(1 - j / 48.f));
    }
    hit({26.68, 0, 0}, 27.31, 0xffb522, 1.4);
    for (int j = 0; j < 19; j++) {
      float a = j * 2.41;
      V p = V(26.36, .08, 0) + radial(a) * (1.62 + j * .147);
      float h = wind(27.39 + j * .021, 28.86, .24);
      if (h > .01)
        tube(p, p + (radial(a) * .751 + Y * (.79 + .5 * cos(j))) * h, .42 * h, .18 * h, 0x924d2d, 5);
    }
  }
  if (T > 32.25) {
    sparks({30, 1.32, 0}, T - 32.4, 0xffcf38, 3.68, 122, 1.7);
    heart(crystal, wind(32.46, 41.89, .49) * (.91 + .1 * cos(6 * T)));
    flash += bell(32.61, .145) * .46 + bell(35.5, .21) * .95 + bell(41.66, .39) * .76;
    if (T > 41.3) {
      sparks({20, 8, 0}, T - 41.56, 0xffee75, 6, 142, 2.4);
      glow({20, 8, 0}, 10, 0x5cfff3, 1.36 * bell(42, 1.35));
    }
  }
  finish();
}
int main(int argc, char **argv) {
  if (argc < 3 || (string(argv[2]) == "film" && argc != 5) || atoi(argv[1]) <= 0) {
    cerr << "Usage: quest WIDTH SECONDS... or quest WIDTH film START_FRAME END_FRAME\n";
    return 1;
  }
  init(atoi(argv[1]));
  auto draw = []() {
    frame();
    fwrite(out.data(), 1, out.size(), stdout);
  };
  if (string(argv[2]) == "film") {
    for (int i = atoi(argv[3]); i < atoi(argv[4]); i++) {
      T = i / 30.f;
      draw();
    }
  } else
    for (int i = 2; i < argc; i++) {
      T = atof(argv[i]);
      draw();
    }
}
