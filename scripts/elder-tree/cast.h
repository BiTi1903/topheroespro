#include "core.h"
const int gold = 0xfab54a, lemon = 0xffdf78, copper = 0xa75826, brass = 0xdb882d, dark = 0x382536,
          steel = 0x617296, ivory = 0xfff0d3, red = 0xd12538, navy = 0x263779, azure = 0x3875dc;
int shine(int c) {
  return c - 0x1000000;
}
void gem(B b, float r, int c) {
  tube(b.o - b.y * (r * 1.38), b.o, r * .04, r, c, 6, .7);
  tube(b.o, b.o + b.y * (r * 1.38), r, 0, c, 6, .7);
}
void strand(B b, initializer_list<V> curve, float radius, int col) {
  // Catmull-Rom sections share vertices and tangents, even across hair bends.
  const int count = curve.size(), steps = (count - 1) * 5, n = 12;
  auto path = [&](float k) {
    int i = min(count - 2, int(k));
    float t = k - i;
    auto point = [&](int j) { return b(curve.begin()[clamp(j, 0, count - 1)]); };
    V a = point(i - 1), c = point(i), d = point(i + 1), e = point(i + 2);
    return c + ((d - a) + (a * 2 - c * 5 + d * 4 - e + (c * 3 - d * 3 + e - a) * t) * t) * (.5 * t);
  };
  Pt rows[2][n + 1];
  V across;
  for (int j = 0; j <= steps; j++) {
    float k = j * .2f, t = float(j) / steps;
    V p = path(k), dir = (path(min(k + .025f, count - 1.f)) - path(max(k - .025f, 0.f))).n();
    if (!j)
      across = dir.cross(abs(dir.z) > .93f ? X : Z).n();
    V up = dir.cross(across).n();
    across = up.cross(dir).n();
    auto &prev = rows[1 - j % 2], &row = rows[j % 2];
    for (int i = 0; i <= n; i++) {
      V norm = across * cosf(tau * i / n) + up * sinf(tau * i / n);
      V pos = p + norm * (radius * (1 - .985f * t * t) * (.66f + .34f * sm(t * 5)));
      row[i] = project(pos, lit(pos, (norm + dir * (t * .25f)).n(), color(col), .178));
      if (i && j)
        quad(row[i - 1], row[i], prev[i], prev[i - 1]);
      if (!j && i)
        tri(row[i - 1], row[i], project(p, color(col) * .65f));
    }
  }
}
void faceMesh(B b, int id) {
  const float uv[][4] = {{233, 267, 47, 40}, {282, 215, 39, 34}, {254, 202, 55, 54}};
  auto f = uv[id];
  Pt row[2][24];
  for (int j = 0; j <= 14; j++) {
    float v = (j - 7) / 7.f, lat = v * 1.08;
    for (int i = 0; i <= 20; i++) {
      float u = (i - 10) / 10.f, lon = u * 1.29;
      V p = b({.575f * sinf(lon) * cosf(lat), .532f * sinf(lat), .584f * cosf(lat) * cosf(lon)});
      Pt pt = project(p, {f[0] + u * f[2] * (1 - .23f * v * v), f[1] - v * f[3], 1.04f - .21f * u * u});
      auto &cur = row[j % 2], &prev = row[1 - j % 2];
      cur[i] = pt;
      if (j && i) {
        tri<true>(prev[i - 1], prev[i], cur[i], id);
        tri<true>(prev[i - 1], cur[i], cur[i - 1], id);
      }
    }
  }
}
void pattern(B b, float w, float h, int id, V a, V d, V c, V e) {
  Pt q = project(b({-w, h, 0}), a), r = project(b({w, h, 0}), d), s = project(b({w, -h, 0}), c),
     t = project(b({-w, -h, 0}), e);
  tri<true>(q, r, s, id);
  tri<true>(s, t, q, id);
}
void hat(B h, int id, float gait) {
  int c = id == 1 ? 0x99172a : 0x345ca4, d = id == 1 ? 0x631527 : 0x233576;
  B b = h.move({0, .46, 0}).roll(id == 1 ? .07 : .24).pitch(-.26);
  tube(b({0, -.028, 0}), b.o, 1.02, 1.04, id == 1 ? 0x48182a : 0x1a3258, 42, .08);
  tube(b({0, -.014, 0}), b({0, .025, 0}), 1.047, 1.051, id == 1 ? gold : 0x8fcafd, 42, .3);
  tube(b.o, b({0, .045, 0}), 1.038, 1.01, d, 42);
  strand(b,
         {{0, 0, 0},
          {-.06, .256, 0},
          {-.206, .528, 0},
          {-.51, .79, 0},
          {-.75, .45, -.04},
          {-.88, .369, -.068},
          {-1, .595, -.11}},
         .48, c);
  tube(b({0, 0, 0}), b({-.085, .32, 0}), .64, .46, c, 24, .09);
  tube(b({0, .07, 0}), b({-.04, .23, 0}), .642, .576, id == 1 ? 0x731d25 : 0x95cafa, 32);
  for (float u : {.065f, .218f})
    tube(b({-u * .19f, u, 0}), b({-u * .19f, u + .038f, 0}), .679 - .45 * u, .665 - .45 * u, gold, 20, .5);
  V pin = b({0, .185, .615});

  if (id == 1) {
    strand(b,
           {{-.21, .21, .37},
            {-.52, .71, .21},
            {-.91, 1, .1},
            {-1.22, .98 + gait * .06, 0},
            {-1.33, .73 + gait * .12, 0}},
           .18, 0xeb2b27);
    strand(b, {{-.16, .21, .52}, {-.54, .67, .42}, {-.84, .89, .31}, {-1.22, .97 + gait * .06, .19}}, .046,
           gold);
    strand(b, {{.02, .18, .56}, {.23, .18, .54}, {.41, .35, .49}}, .06, gold);
  } else {
    orb(pin, .127, 0x31cfdb, .45);
  }
  if (id == 1) {
    for (float s : {-1.f, 1.f}) {
      strand(b,
             {{s * .055, .192, .719}, {s * .254, .17, .635}, {s * .42, .247, .531}, {s * .519, .415, .316}},
             .046, gold);
    }
    gem(b.move({0, .233, .718}), .148, gold);
    gem(b.move({0, .232, .79}), .093, 0xe7321d);
    strand(b, {{-.11, .15, .55}, {-.46, .57, .48}, {-.82, .61, .44}, {-1.14, .46, .33}}, .127, 0x3c1a29);
    strand(b,
           {{-.19, .2, .5},
            {-.38, .78, .31},
            {-.69, .96, .29},
            {-1.1, .96, .18},
            {-1.33, .65 + gait * .12, .036}},
           .132, 0xe52f31);
  } else {
    orb(b({-.137, .196, .652}), .18, brass, .46, 16);
    orb(b({-.145, .194, .731}), .135, 0x14dacf, .46, 16);
  }
}
void head(B h, int id, float gait) {
  int hair = id == 0 ? 0xb28560 : id == 1 ? 0x362131 : 0x9c9ac7;
  int shineHair = id == 0 ? 0xe8bd92 : id == 1 ? 0x56283b : 0xd0ccf7;
  ball(h({0, .035, -.13}), {.66, .63, .58}, hair, h, .12, 16, 10);
  ball(h.o, {.56, .51, .56}, 0xffcca5, h, 0, 16, 10);
  faceMesh(h, id);
  for (float s : {-1.f, 1.f}) {
    orb(h({s * .544, -.1, .12}), .114, 0xffb08c);
    if (id) {
      orb(h({s * .595, -.24, .19}), .08, gold, .5);
      strand(h,
             {{s * .45, .12, -.23},
              {s * .57, -.35, -.3},
              {s * .47, -.73, -.5},
              {s * .69, -1 + gait * .06, -.72},
              {s * .58, -1.27, -.86}},
             .248, hair);
      strand(h, {{s * .48, .02, -.04}, {s * .64, -.29, -.07}, {s * .81, -.36, -.08}, {s * .875, -.25, -.09}},
             .145, shineHair);
    }
    strand(h, {{s * .36, .35, .28}, {s * .53, .18, .22}, {s * .55, -.07, .225}, {s * .47, -.31, .32}}, .112,
           hair);
  }
  if (!id) {
    for (int i = 0; i < 7; i++) {
      float u = (i - 3) / 3.f;
      strand(h,
             {{.17 + .21 * u, .38, -.32},
              {.43 * u, .26, -.57 + .22 * u * u},
              {u * .51, .016, -.62 + .21 * u * u},
              {u * .64 - .08, -.289, -.67 + .286 * u * u}},
             .21, i % 2 ? 0xc49268 : 0xb88458);
    }
    for (int i = 0; i < 5; i++) {

      strand(h,
             {{.19, .31, .12 - i * .13},
              {-.15, .55, .08 - i * .14},
              {-.53, .41, .05 - i * .14},
              {-.74, .18 + i * .034, -.02 - i * .12}},
             .134, i % 2 ? hair : shineHair);
    }
    for (int i = 0; i < 4; i++) {
      float z = .42 - i * .22;
      strand(h,
             {{.27, .29, z},
              {.14, .531 + .03 * i, z},
              {-.19, .46, z + .055},
              {-.51, .26, z + .044},
              {-.79, .23 + .04 * i, z}},
             .192, i % 2 ? hair : shineHair);
    }
    strand(h, {{.36, .25, .19}, {.58, .36, .17}, {.73, .24, .185}, {.66, -.092, .28}}, .151, shineHair);
    strand(h, {{.18, .48, .1}, {.27, .628, .03}, {-.15, .731, .015}}, .163, shineHair);
    strand(h,
           {{.22, .45, .06},
            {.38, .61, .173},
            {.18, .76, .18},
            {-.13, .63, .41},
            {-.39, .425, .56},
            {-.73, .32, .437}},
           .117, 0xd5a77d);
    strand(h, {{.38, .39, .196}, {.56, .34, .2}, {.686, .213, .28}, {.67, -.063, .35}, {.567, -.215, .41}},
           .134, 0xd9b389);
  } else {
    strand(h, {{-.14, .514, .26}, {.14, .407, .461}, {.4, .207, .462}, {.66, .14, .345}, {.81, .26, .24}},
           .127, shineHair);
    strand(h, {{-.12, .48, .38}, {-.32, .26, .46}, {-.49, .09, .4}, {-.714, .07, .26}}, .144, hair);
    if (id == 1) {
      for (float s : {-1.f, 1.f}) {
        strand(h, {{.12 * s, .44, .34}, {s * .28, .21, .515}, {s * .469, .102, .406}, {s * .62, .189, .32}},
               .092, 0x341827);
        strand(h,
               {{s * .48, -.04, -.16},
                {s * .52, -.49, -.38},
                {s * .633, -.694, -.64},
                {s * .646, -1.104, -.952},
                {s * .84, -1.18, -1.026}},
               .246, 0x321b27);
        gem(h.move({.56 * s, -.318, .19}), .072, 0xff6c09);
      }
    }
    hat(h, id, gait);
  }
}
void ember(V p, float r, int id) {
  int c = id == 1 ? 0xff5a13 : 0x2ddfff;
  glow(p, 1.1 * r, c, .76);
  orb(p, .18 * r, shine(id == 1 ? 0xffed83 : 0x86fbff));
  for (int i = 0; i < 9; i++) {
    float k = fmodf(T * 1.85f + i * .117f, 1.f), a = i * 4 + T * 3;
    V q = p + (radial(a) * (.18f * (1 - k)) + Y * (k * .58)) * r;
    orb(q, r * (.12 * (1 - k) + .016), shine(k > .5 ? c : id == 1 ? 0xffb423 : 0xdaffff), 0, 6);
    glow(q, r * .26, c, .8);
  }
}
void hero(V pos, float yaw, int id, float gait, float run = 0, float raise = 0, float strike = 0,
          float size = 1) {
  if (size < .01 || !visible(pos + Y * 1.3, 2.8))
    return;
  float walk = sinf(gait) * run, bob = (.14 * abs(walk) + .03 * sinf(T * 3.4 + id)),
        sc = id == 0   ? 1
             : id == 1 ? .84
                       : .87;
  B root = B{pos}.yaw(yaw).scale(size * sc);
  B b = root.move(Y * (bob - .125 * strike)).roll(.06 * walk).pitch(.1 * run + .28 * strike - .11 * raise);
  int cloth = id == 0   ? 0x186a81
              : id == 1 ? red
                        : azure,
      trim = id == 0   ? ivory
             : id == 1 ? 0xa10b21
                       : 0x405caa;
  int armor = !id ? 0xb88244 : cloth, boot = id == 1 ? 0xb7242b : dark;
  for (float s : {-1.f, 1.f}) {
    float step = walk * s, lift = max(0.f, cosf(gait) * s) * run;
    V k = root({.255 * s, .43 + .21 * lift, step * .23 + .095}),
      foot = root({.32 * s, .148 + .225 * lift, step * .498});
    tube(b({s * .21, .716, 0}), k, .18, .15, !id ? 0x64341d : 0x35223a);
    tube(k, foot, .172, .145, boot, 10);
    ball(foot + root.z * .064, {.188, .139, .264}, boot, root, .08);
    tube(k, k - Y * .12, .182, .203, id == 2 ? 0x30253e : gold, 9, .4);
    if (!id || id == 1) {
      tube(k, foot, .177, .161, id ? 0xb11927 : 0x946130, 10, .26);
      gem(B{k + root.z * .174, root.x, root.y, root.z}, .101, id ? gold : brass);
      ball(foot + root.z * .096, {.19, .133, .235}, id ? 0xb51824 : brass, root, .22);
    }
    if (!id)
      ball(foot + root.z * .12, {.186, .115, .191}, brass, root, .38);
  }
  // Flared mantle, flexible scalloped hem.
  for (int i = 0; i < 18; i++) {
    float a = pi * (i / 18.f - .5f), d = a + pi / 18;
    auto hem = [&](float u, float v) {
      return b({sinf(u) * (.395f + .61f * v), 1.355f - v * (1.05f - .17f * run + .091f * cosf(u * 6)),
                -cosf(u) * (.298f + .5f * v) - v * (.54 * run + .12 * sinf(T * 5 + u * 2))});
    };
    for (int j = 0; j < 4; j++) {
      V p = hem(a, j * .25), q = hem(d, j * .25), r = hem(d, (j + 1) * .25), s = hem(a, (j + 1) * .25);
      flat(p, q, r, s, color(cloth) * (.76 + .2 * cosf(a * 6) + .15 * j));
      if (j == 3)
        tube(r, s, .026, .026, gold, 5);
    }
  }
  float sca = sc * size;
  tube(b({0, .74, 0}), b({0, 1.365, 0}), .328 * sca, .474 * sca, armor, 24, .22);
  tube(b({0, .88, 0}), b({0, .55, 0}), .346 * sca, (id ? .56 : .446) * sca, trim, 24);
  tube(b({0, .585, 0}), b({0, .53, 0}), (id ? .56 : .451) * sca, (id ? .585 : .46) * sca,
       id == 2 ? 0xdbdfee : gold, 24, .44);
  tube(b({0, .75, 0}), b({0, .875, 0}), .38 * sca, .386 * sca, dark, 24);
  tube(b({0, 1.22, 0}), b({0, 1.4, 0}), .451 * sca, .53 * sca,
       id == 0   ? ivory
       : id == 1 ? 0x830e1f
                 : navy,
       24);
  for (float s : {-1.f, 1.f}) {
    V shoulder = b({s * .46, 1.253, 0}),
      elbow = b({s * .62, 1 - .026 * run + .32 * raise, .104 - walk * s * .185});
    V hand = b({s * (.832 - .15 * strike + (id == 1 ? .25 * raise : 0)),
                .872 + .65 * raise + id * .068 + .13 * run, .32 - walk * s * .428 + .41 * strike});
    tube(shoulder, elbow, .152, .135, dark);
    tube(elbow, hand, .17, .145, armor, 9, .31);
    orb(hand, .157, id == 1 ? 0x962332 : dark, 0, 14);
    ball(shoulder, {id ? .22f : .324f, id ? .18f : .28f, .292}, armor, b, .43);
    tube(shoulder - b.y * .08, shoulder - b.y * .02, id ? .24 : .347, id ? .235 : .34, lemon, 10, .37);
    V cuff = mix(elbow, hand, .76);
    tube(cuff, mix(cuff, hand, .32), .159, .169, id == 2 ? 0x4a3640 : gold, 10, .34);
    if (id != 2) {
      B mount = b;
      mount.o = shoulder;
      box(mount.move({s * .084, .055, 0}).roll(-s * .34), {.279, .087, .287}, id ? 0xb5172b : 0xb57c3b, .27);
      box(mount.move({s * .082, .016, 0}).roll(-s * .34), {.294, .041, .299}, gold, .4);
      gem(mount.move({s * .02, .052, .298}), .099, gold);
    }
    if (!id && s < 0) {
      B v = b.move({-.738, 1.01 + .36 * raise, .48 - walk * s * .23 + .44 * strike})
                .yaw(-.56)
                .pitch(-.15 + .38 * strike);
      box(v, {.508, .609, .123}, copper);
      box(v.move({0, 0, .061}), {.478, .571, .124}, gold, .5);
      box(v.move({0, 0, .152}), {.402, .48, .06}, ivory);
      for (float sign : {-1.f, 1.f}) {
        box(v.move({sign * .207, .194, .231}).roll(sign * .56), {.246, .064, .029}, 0x8d5522, .21);
        box(v.move({sign * .207, .216, .248}).roll(sign * .56), {.242, .061, .032}, gold, .35);
        box(v.move({sign * .128, .06, .244}).roll(sign * .98), {.168, .055, .032}, brass, .29);
      }
      box(v.move({0, .097, .255}).roll(.7854), {.193, .193, .031}, copper);
      box(v.move({0, .097, .268}).roll(.7854), {.171, .171, .034}, gold, .32);
      gem(v.move({0, .11, .31}), .125, 0x14cbdc);
      box(v.move({0, -.553, .226}), {.43, .055, .036}, gold, .28);
      gem(v.move({0, -.558, .265}), .128, gold);
    }
    if (!id && s > 0) {
      B v = b;
      v.o = hand;
      v = v.pitch(.14 - 1.01 * raise + 1.82 * strike).roll(-.217);
      v = v.yaw(-.35);
      tube(v({0, -.464, 0}), v({0, .98, 0}), .055, .064, dark);
      for (float a : {-.46f, .456f, 1.002f})
        tube(v({0, a, 0}), v({0, a + .072, 0}), .106, .115, gold, 10, .5);
      box(v.move({0, .787, 0}), {.278, .267, .414}, brass, .23);
      for (float u : {-.413f, .413f})
        box(v.move({0, .787, u}), {.321, .313, .068}, gold, .55);
      for (float sign : {-1.f, 1.f}) {
        B plate = v.move({.281 * sign, .787, 0}).yaw(sign * pi / 2);
        pattern(plate, .41, .26, 0, {341, 233, 1.12}, {435, 254, 1.1}, {400, 337, 1.15}, {315, 311, 1.1});
      }
      box(v.move({0, .787, .49}).roll(.7854), {.175, .175, .025}, copper);
      box(v.move({0, .787, .52}).roll(.7854), {.119, .119, .02}, lemon, .3);
    }
    if (id == 1)
      ember(hand + Y * (.252 + .04 * sinf(7 * T)), .736 + .46 * raise, 1);
    if (id == 2 && s > 0) {
      B v = b;
      v.o = hand;
      v = v.pitch(.04 - .56 * raise + 1.18 * strike).roll(-.17);
      tube(v({0, -.878, 0}), v({0, .93, 0}), .045, .063, dark);
      for (float y : {-.85f, .53f, .79f})
        tube(v({0, y, 0}), v({0, y + .14, 0}), .112, .075, gold, 9, .44);
      V p = v({0, 1.088, 0});
      ring(v.move({0, 1.088, 0}).pitch(pi / 2), .33, .052, lemon);
      orb(p, .247, 0x0fbee2, .7, 14);
      glow(p, .7, 0x2adaff, .86);
      glow(p + Z * .195 + Y * .056, .226, 0xdcffff, 1.2, 1);
      gem(v.move({0, 1.49, 0}), .084, gold);
    }
  }
  for (float side : {-1.f, 1.f}) {
    if (!id) {
      strand(b,
             {{side * .42, 1.37, .19},
              {side * .315, 1.313, .412},
              {side * .112, 1.286, .479},
              {-side * .27, 1.356, .427}},
             .089, ivory);
      box(b.move({side * .151, 1.081, .407}).roll(side * .476), {.184, .073, .039}, gold, .27);
      box(b.move({side * .114, .64, .436}).roll(side * .036), {.128, .191, .032}, gold, .34);
      box(b.move({side * .098, .652, .461}).roll(side * .036), {.115, .167, .033}, ivory);
    } else {
      strand(b,
             {{side * .405, 1.295, .231},
              {side * .286, 1.234, .391},
              {side * .163, 1.187, .459},
              {0, 1.047, .494}},
             .046, id == 1 ? gold : 0xefca7d);
      if (id == 1) {
        strand(
            b,
            {{0, .801, .436}, {side * .16, .834, .409}, {side * .319, .757, .328}, {side * .412, .528, .286}},
            .047, gold);
        strand(b,
               {{side * .421, 1.267, .25},
                {side * .587, 1.368, .319},
                {side * .765, 1.27, .334},
                {side * .901, 1.274, .241}},
               .048, gold);
      } else {
        box(b.move({side * .173, .665, .451}), {.085, .143, .034}, 0xaac6ea);
        box(b.move({side * .067, .665, .46}), {.061, .141, .035}, 0xeff6ff);
      }
    }
  }
  gem(b.move({0, 1.155, .506}), .116, gold);
  gem(b.move({0, 1.155, .569}), .078, id == 1 ? 0xe51c16 : 0x1ec9ed);
  gem(b.move({0, .803, .521}), .114, gold);
  gem(b.move({0, .803, .577}), .078, id == 1 ? 0xe51c16 : id == 2 ? brass : 0x11d6dc);
  head(b.move({0, 1.856, 0})
           .yaw(-.26 * sin(yaw) + .09 * sinf(gait) * run)
           .pitch(-.21 - .13 * run + .13 * strike),
       id, walk);
}
