#include "core.h"
#include "contact.h"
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
#include "portrait.h"
void pattern(B b, float w, float h, int id, V a, V d, V c, V e) {
  Pt q = project(b({-w, h, 0}), a), r = project(b({w, h, 0}), d), s = project(b({w, -h, 0}), c),
     t = project(b({-w, -h, 0}), e);
  tri<true>(q, r, s, id);
  tri<true>(s, t, q, id);
}
void hat(B h, int id, float gait) {
  int c = id == 1 ? 0x99172a : 0x345ca4;
  B b = h.move({0, .553, -.033}).roll(id == 1 ? .055 : .192).pitch(-.16 + gait * .018);
  brim(b, id, gait);
  strand(b,
         {{0, -.02, 0},
          {-.063, .238, 0},
          {-.201, .455, -.036},
          {-.44, .642, -.1},
          {-.687, .582, -.121},
          {-.794, .317, -.185},
          {-.992, .27, -.22},
          {-1.13, .443 + .058 * gait, -.255}},
         .486, c);
  tube(b({0, .014, 0}), b({-.073, .36, 0}), .674, .48, c, 36, .14);
  tube(b({-.023, .077, 0}), b({-.061, .234, 0}), .661, .587, id == 1 ? 0x6c1629 : 0x81baf0, 48);
  for (float u : {.072f, .226f}) {
    float r = .708 - .466 * u;
    tube(b({-u * .267, u, 0}), b({-(u + .031) * .267, u + .031, 0}), r, r - .013, gold, 48, .52);
  }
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
    gem(b.move({0, .258, .718}), .192, gold);
    gem(b.move({0, .258, .802}), .128, 0xe7321d);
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
  faceMesh(h, id);
  if (id == 2) {
    B lens = h.move({.268, -.069, .612}).yaw(.317).pitch(.068);
    ring(lens.pitch(.5 * pi), .213, .026, brass, 36);
    ring(lens.move({0, 0, .012}).pitch(.5 * pi), .216, .014, lemon, 36);
    for (float t : {-.33f, .77f, 1.79f, 2.84f})
      gem(lens.move({.219 * cosf(t), .219 * sinf(t), .012}), .033, gold);
  }
  coiffure(h, id, gait);
  if (id)
    hat(h, id, gait);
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
  // A stride has a short ground contact and a continuous airborne arc.
  const float breath = sinf(T * 3.28f + id), shift = sinf(gait - .48f) * run;
  float walk = sinf(gait) * run, bob = run * (.061f - .055f * cosf(2 * gait - .36f)) + .026f * breath,
        sc = id == 0   ? 1
             : id == 1 ? .84
                       : .87;
  B root = B{pos}.yaw(yaw).scale(size * sc);
  float swing = T < 42 ? strike : 0;
  float brace = id ? 0 : guardHit(), absorb = id ? 0 : landing(), kick = castKick(id);
  float set = id ? 0 : wind(10.24, 10.951, .181) + wind(17.027, 17.78, .23) + wind(28.733, 29.83, .347);
  float sink = .109 * set + .084 * brace + .161 * absorb;
  B b = root.move({.046 * shift, bob - .119 * strike - sink, -.115 * brace - .053 * kick})
            .roll(.049 * shift + .014 * breath - .054 * strike)
            .yaw(.13 * walk + .153 * raise - .243 * strike)
            .pitch(.127 * run + .284 * strike - .117 * brace + .12 * absorb - .101 * kick - .129 * raise + .016 * breath);
  int cloth = id == 0   ? 0x186a81
              : id == 1 ? red
                        : azure,
      trim = id == 0   ? ivory
             : id == 1 ? 0xa10b21
                       : 0x405caa;
  int armor = !id ? 0xb88244 : cloth, boot = id == 1 ? 0xb7242b : dark;
  for (float s : {-1.f, 1.f}) {
    float step = walk * s, lift = sq(sat(.16f + .84f * cosf(gait) * s)) * run;
    V k = root({.255 * s, .43 + .21 * lift, step * .23 + .105 + .141 * lift + .66 * sink - s * .133 * set}),
      foot = root({(.285 - .071 * run) * s, .163 + .245 * lift, step * .445 - s * (.214 * set + .103 * absorb)});
    if ((T >= 9 && T < 20) || (T >= 25 && T < 42))
      shadow({foot.x, .04, foot.z}, .497, .274, .63f * sat(1.23 - foot.y * 2.3));
    B shoe = root.pitch(-step * .237 + .227 * lift);
    ball(foot + shoe.z * .066 - shoe.y * .098, {.196, .069, .284}, 0x291f32, shoe, .045, 16, 8);
    ball(foot + shoe.z * .075 - shoe.y * .066, {.198, .056, .28}, id == 2 ? 0x7772ae : 0xbe7537, shoe, .19,
         16, 8);
    tube(b({s * .21, .716, 0}), k, .18, .15, !id ? 0x64341d : 0x35223a);
    tube(k, foot, .172, .145, boot, 10);
    ball(foot + shoe.z * .064, {.188, .139, .264}, boot, shoe, .08, 16, 9);
    tube(k, k - Y * .12, .182, .203, id == 2 ? 0x30253e : gold, 9, .4);
    if (!id || id == 1) {
      tube(k, foot, .177, .161, id ? 0xb11927 : 0x946130, 10, .26);
      gem(B{k + root.z * .174, root.x, root.y, root.z}, .101, id ? gold : brass);
      ball(foot + shoe.z * .096, {.19, .133, .235}, id ? 0xb51824 : brass, shoe, .22, 16, 9);
    }
    if (!id)
      ball(foot + shoe.z * .12, {.186, .115, .191}, brass, shoe, .38, 16, 9);
  }
  // Flared mantle, flexible scalloped hem.
  for (int i = 0; i < 36; i++) {
    float a = pi * (i / 36.f - .5f), d = a + pi / 36;
    auto hem = [&](float u, float v) {
      return b({sinf(u) * (.395f + .61f * v) + v * v * .161 * sin(T * 4.7 - v * 3.6 + id),
                1.355f + .098 * v * v * sinf(T * 6.7 + u * 2.34 - v * 4.6) -
                    v * (1.05f - .17f * run - .72 * sink - .13 * kick + .091f * cosf(u * 6)),
                -cosf(u) * (.298f + .5f * v) -
                    v * (.54 * run + .25 * brace + .26 * absorb + .13 * sinf(T * 5 + u * 2 - v * 3.5) + .13 * strike)});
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
      elbow = b({s * .62, 1 - .026 * run + .32 * raise + .06 * s * shift, .104 - shift * s * .167});
    V hand = b({s * (.832 - .15 * strike + (id == 1 ? .25 * raise : 0)),
                .872 + .65 * raise + id * .068 + .13 * run + (id ? 0 : .342 * swing + .35 * absorb), .32 - shift * s * .334 + .48 * strike});
    tube(shoulder, elbow, .152, .135, dark);
    tube(elbow, hand, .17, .145, armor, 9, .31);
    B grip = B{hand, b.x, b.y, b.z}.pitch(.124 * shift + .42 * strike).roll(-s * .18);
    int glove = id == 1 ? 0x9f2036 : id == 0 ? 0x57372e : 0x332541;
    ball(hand, {.146, .177, .14}, glove, grip, .06, 14, 9);
    for (int finger = 0; finger < 4; finger++) {
      float t = finger - 1.5f;
      ball(grip({s * .025, t * .071, .098 - .009 * t * t}), {.136f - .012f * abs(t), .05, .084}, glove,
           grip, .096, 12, 8);
    }
    ball(grip({-.102 * s, .071, .096}), {.071, .066, .124}, glove, grip.roll(.33 * s).pitch(.36), .089, 12,
         8);
    ball(shoulder, {id ? .22f : .324f, id ? .18f : .28f, .292}, armor, b, .43);
    tube(shoulder - b.y * .08, shoulder - b.y * .02, id ? .24 : .347, id ? .235 : .34, lemon, 10, .37);
    V cuff = mix(elbow, hand, .76);
    tube(cuff, mix(cuff, hand, .32), .159, .169, id == 2 ? 0x4a3640 : gold, 10, .34);
    if (id != 2) {
      B mount = b;
      mount.o = shoulder;
      B plate = mount.move({s * .09, .046, 0}).roll(-s * .332);
      ball(plate.o, {.344, .107, .329}, gold, plate, .394, 20, 10);
      ball(plate({0, .05, 0}), {.319, .151, .309}, id ? 0xb5192b : 0xb57c3b, plate, .27, 20, 12);
      ball(plate({0, .105, 0}), {.277, .13, .259}, id ? 0xd32339 : 0xd3984a, plate, .261, 18, 10);
      for (int j = 0; j < 3; j++)
        ball(plate({s * .311 * cos(j * .63), -.007, .319 * sin(j * .63)}), {.045, .041, .051}, lemon, plate,
             .468);
      gem(mount.move({s * .02, .052, .298}), .099, gold);
    }
    if (!id && s < 0) {
      B v = b.move({-.738, 1.01 + .36 * raise + .368 * swing + .252 * absorb, .48 - walk * s * .23 + .44 * strike + .273 * set - .087 * brace})
                .yaw(-.56 + .383 * set)
                .pitch(-.15 + .38 * strike - .077 * brace);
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
      v = v.pitch(.14 - 1.01 * raise + (T < 42 ? 1.461 : 1.82) * strike).roll(-.217);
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
        strand(b,
               {{0, .801, .436},
                {side * .16, .834, .409},
                {side * .319, .757, .328},
                {side * .412, .528, .286}},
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
  // The neck counters shoulder rotation, keeping the eyes on the action.
  head(b.move({0, 1.926 + .012 * breath, .023})
           .yaw(-.292 * sin(yaw) - .117 * shift + .041 * sinf(2.23 * T + id) + .136 * strike - .074 * raise)
           .roll(-.038 * walk + .023 * sinf(2.87 * T + id))
           .pitch(-.121 + .066 * brace + .035 * kick - .107 * run - .102 * strike + .035 * shift + .062 * raise - .026 * breath),
       id, sinf(gait - .73f) * run + .272 * strike);
}
