#include "action.h"
void tower(V p, float w, float h, float age, int index) {
  if (!visible(p + Y * (h * .6), h))
    return;
  shadow(p + X * w, 2.5 * w, 2 * w, .53);
  int cream = 0xffefc6, roof = index % 2 ? 0x087887 : 0x1466a3;
  tube(p, p + Y * h, w, w * .845, cream, 12);
  for (int j = 0; j < 4; j++) {
    float y = h * j * .32, r = w * (1.055 - .03 * j);
    tube(p + Y * y, p + Y * (y + .125), r, r, 0xeeb460, 12, .38);
    if (j == 3)
      break;
    for (int i = 0; i < 10; i++) {
      B b = B{p + Y * (y + h * .163)}.yaw(i * tau / 10);
      box(b.move({0, 0, w * (.922 - j * .043)}), {.119 * w, .084 * h, .088 * w}, 0xa45f33);
      box(b.move({0, 0, w * (.954 - j * .043)}), {.079 * w, .067 * h, .089 * w},
          age > i * .08 ? shine(0xfff58f) : navy);
    }
  }
  V k = p + Y * h;
  for (int j = 0; j < 4; j++) {
    float f = w * (1.26 - .279 * j);
    tube(k, k + Y * (w * .61), f, f - w * .355, roof, 12, .17);
    tube(k - Y * .072, k, f, f + .018, gold, 12, .48);
    k = k + Y * (w * .605);
  }
  tube(k, k + Y * (1.19 * w), w * .16, 0, gold, 8, .67);
  gem(B{k + Y * (.41 * w)}, .189 * w, 0x59f5ff);
  if (index % 2) {
    for (int i = 0; i < 10; i++) {
      auto flag = [&](float v, float y) {
        return k + V(.16 * sinf(T * 5 + v * 5), .914 - y + .061 * cosf(T * 4 + v * 6), v * 1.18) * w;
      };
      flat(flag(i * .1, 0), flag(i * .1 + .1, 0), flag(i * .1 + .1, .46 - i * .03),
           flag(i * .1, .46 - i * .03), color(i == 1 ? gold : 0x1382bc));
    }
  }
  if (age > 0)
    glow(k, .846 * w, 0xffe599, .67 + .42 * sinf(index * 2 + T * 3), 1);
}
void castle(float power) {
  detail = 0;
  int cream = 0xffebc0;
  B city = {{22, 0, 0}};
  for (int i = 0; i < 3; i++) {
    tube(city({0, -.22 + i * .53, 0}), city({0, .32 + i * .53, 0}), 11.6 - 1.8 * i, 11.45 - 1.8 * i, cream,
         32);
    tube(city({0, .22 + i * .53, 0}), city({0, .33 + i * .53, 0}), 11.6 - 1.8 * i, 11.58 - 1.8 * i, gold, 32,
         .3);
  }
  for (float s : {-1.f, 1.f}) {
    for (int j = 0; j < 9; j++) {
      float z = (3 + j) * s;
      box(B{{13, 1.5, z}}, {.845, 1.6, .502}, cream);
      box(B{{13, 2.77, z}}, {.96, .105, .51}, gold);
      box(B{{13, 3.36, z}}, {.713, .323, .34}, 0xffdfae);
      if (j % 2 == 0)
        box(B{{12.13, 1.894, z}}, {.035, .794, .34}, teal);
    }
    for (int j = 0; j < 6; j++) {
      tower({13.1 + 3.49 * j, 0, s * (10.41 + .73 * cosf(j))}, 1.287, 3.72 + 1.67 * (j % 2), power, j);
      tower({16.24 + 2.46 * j, 1, s * (6.3 + .74 * sin(j * 3.655))}, 1.21, 3.8 + 2 * (j % 3), power, j + 1);
    }
    tower({12.6, 0, s * 3.26}, 1.214, 4.23, power, 1);
    tower({26.62, 1.5, s * 4.16}, 1.83, 8.46, power, 1);
  }
  tower({29, 1.4, 0}, 2.52, 11.01, power, 2);
  for (int j = 0; j < 19; j++) {
    float a = pi * (j + .5) / 19;
    box(B{{12.73, 2.07 + 2.425 * sinf(a), 2.425 * cosf(a)}}.pitch(-a), {.74, .21, .44}, j % 2 ? cream : gold,
        .34);
  }
  for (float s : {-1.f, 1.f}) {
    B g = B{{12.68, 0, 2.135 * s}}.yaw(-s * 1.47 * S(49.5, 52.5));
    box(g.move({0, 1.46, -s * 1.067}), {.18, 1.5, 1.067}, bark);
    for (float f : {.45f, 2.5f})
      box(g.move({0, f, -s * 1.066}), {.233, .115, 1.066}, gold, .24);
  }
  gem(B{{11.88, 4.32, 0}}, .462, gold);
  glow({11.52, 4.63, 0}, 1.55, 0xffc057, 1.34, 1);
  // The tree at the heart of the citadel.
  V p(21, 1.31, 0);
  tube(p, p + Y * 5, 1.56, .72, 0x763721, 12);
  seed = 946;
  for (int j = 0; j < 18; j++) {
    V dir = radial(j * 2.4);
    V a = p + Y * rr(2.3, 4.8), e = a + dir * rr(2.8, 5.9) + Y * rr(2.7, 4.4);
    V mid = mix(a, e, .52) - Y * .85;
    tube(a, mid, .67, .429, bark);
    tube(mid, e, .49, .16, bark);
    tube(p + Y * 2, p + dir * 3.5, .69, .12, bark);
    V suc = e + Y * (power * 1.62);
    float scale = (.06 + 1.72 * S(.016 * j, .58 + .016 * j, power));
    ball(suc, {scale * 1.48, scale, scale * 1.24}, j % 3 ? 0x2ca678 : 0x84d548);
    ball(suc + Y * (scale * .71), {scale, scale * .82, scale}, j % 2 ? 0xffb022 : 0xffcd43);
    if (power > 0)
      glow(suc + dir * scale, scale * .873, 0xffed8a, 1.34, 1);
  }
  if (power > .01) {
    for (int i = 0; i < 286; i++) {
      float a = T * .39 + i * 2.4, r = rr(1, 11), y = fmodf((T - 53) * rr(1.82, 3.8) + i * .313, 14);
      V v = city(radial(a) * r + Y * y);
      glow(v, .31, 0xffe473, 2 * power, 1);
    }
    float r = 17.8 * power;
    for (int i = 0; i < 4; i++)
      ring(B{city.o + Y * (.29 + i * .104)}, r - .22 * i, .052, 0x56ffff, 128);
    V norm = view * (-1);
    B f = {city.o, rightV, norm, upV};
    ring(f, r, .077, 0x80fbff, 184);
    for (int i = 0; i < 92; i++) {
      float a = i * tau / 92;
      V v = f(radial(a) * r);
      if (v.y > .04)
        glow(v, 2.72, 0x65eeff, .68);
    }
  }
  detail = 1;
}
