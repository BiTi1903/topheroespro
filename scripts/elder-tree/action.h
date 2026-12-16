#include "world.h"
void sparks(V p, float age, int col, float speed = 4, int count = 55, float life = 1.2) {
  if (age < 0 || age >= life)
    return;
  seed = 3245;
  for (int i = 0; i < count; i++) {
    float a = rnd() * tau, s = rr(.34, 1), u = age / life;
    V v = (radial(a) * rr(.3, 1) + Y * rr(.16, 1.43)) * speed * s;
    V q = p + v * age - Y * (age * age * 4.6);
    if (q.y < 0)
      continue;
    V back = q - (v - Y * (age * 9.2)) * (.046 * (1 - u));
    tube(back, q, .004, .036 * (1 - u), shine(i % 3 ? col : 0xfffcd3), 4);
    glow(q, .37 * (1 - u), col, 1.35, 1);
  }
}
void seal(V p, float r, float spin, int col) {
  if (r < .03)
    return;
  B b = B{p}.yaw(spin);
  ring(b, r, .02 * r, col);
  ring(b, r * .9, .006 * r, 0xfff4b2);
  for (int i = 0; i < 12; i++) {
    B d = b.yaw(i * pi / 6);
    ring(d, r * .66, .011 * r, col, 10, .04, .47);
    B e = d.move({0, 0, r * .79}).yaw(pi / 4);
    box(e, {.04 * r, .012, .04 * r}, shine(0xfffbd4));
    glow(e.o, .29 * r, col, .77);
    if (!(i % 2))
      tube(d({0, 0, r * .61}), d.yaw(2 * pi / 3)({0, 0, r * .61}), .013 * r, .013 * r, shine(col), 4);
  }
}
void shock(V p, float age, int col, float r) {
  float t = age / .82;
  if (t <= 0 || t > 1)
    return;
  float k = r * sqrtf(t);
  ring(B{p}, k, .12 * (1 - t), col, 82);
  ring(B{p}, k * .84, .056 * (1 - t), 0xfff4bf, 82);
  for (int i = 0; i < 29; i++) {
    float a = i * tau / 29;
    glow(p + radial(a) * k, .19 * r, col, .68 * (1 - t));
  }
}
void hit(V p, float start, int col, float power = 1) {
  float dt = T - start;
  if (dt < 0 || dt > 1.4)
    return;
  flash += .06 * bell(start, .071) * power;
  glow(p + Y * .66, 3.67 * power, col, 1.1 * bell(start + .15, .25));
  glow(p + Y * .72, 1.93 * power, 0xfff8c2, 1.24 * bell(start + .087, .18), 1);
  sparks(p + Y * .46, dt, col, 7 * power, 106, 1.4);
  shock(p + Y * .088, dt, col, 4.5 * power);
}
void wolf(V p, float gait, float size, float yaw) {
  if (size < .04)
    return;
  shadow({p.x, 0, p.z}, 1.57 * size, .8 * size);
  B b = B{p}.yaw(yaw).scale(size);
  int fur = 0x493b4b, coat = 0x281f32;
  float bob = .16 * abs(sinf(gait));
  for (float s : {-1.f, 1.f})
    for (float j : {-1.f, 1.f}) {
      float k = gait + s * .87 + j * 1.14;
      V hip = b({s * .31, .71 + bob, j * .56}),
        paw = b({s * .32, .122 + max(0.f, sinf(k)) * .24, j * .57 + .42 * cosf(k)});
      tube(hip, paw, .18 * size, .1 * size, coat);
      ball(paw, {.153, .12, .211}, 0xe6d7cc, b);
    }
  b = b.move({0, bob, 0});
  ball(b({0, .8, 0}), {.467, .467, .96}, fur, b);
  B h = b.move({0, 1.01, .76}).pitch(-.09 + .09 * cosf(gait));
  ball(h.o, {.545, .556, .592}, coat, h);
  ball(h({0, -.16, .432}), {.359, .245, .42}, ivory, h);
  ball(h({0, -.079, .815}), {.186, .107, .106}, dark, h);
  for (float s : {-1.f, 1.f}) {
    tube(h({s * .312, .325, -.07}), h({s * .469, .82, -.16}), .222 * size, 0, fur);
    V eye = h({s * .242, .1, .524});
    ball(eye, {.111, .058, .039}, shine(0xff4f17), h.roll(.27 * s));
    glow(eye, .29, 0xff4a0a, .83);
    tube(h({s * .195, -.224, .716}), h({s * .24, -.441, .76}), .09 * size, .017 * size, ivory);
    for (int i = 0; i < 4; i++)
      tube(h({s * .416, .18 - i * .12, 0}), h({s * .68, -i * .125, -.35}), .178 * size, 0,
           i % 2 ? fur : ivory);
  }
  strand(b, {{0, .77, -.63}, {.12, .936, -1.25}, {.24 * sinf(gait), 1.32, -1.57}, {.21, 1.47, -1.44}},
         .2 * size, ivory);
}
void ogre(V p, float gait, float amount, float attack, float size, float lean) {
  if (size < .025)
    return;
  shadow({p.x, 0, p.z}, 2.18 * min(1.f, size), 1.5 * min(1.f, size), .68);
  B f = B{p}.yaw(-1.115).scale(size);
  B b = f.move({0, .1 * abs(sinf(gait)) * amount - .36 * attack, 0}).pitch(.32 * attack - lean);
  int skin = 0x616180, plate = 0x423442, bone = 0xc8b69a;
  for (float s : {-1.f, 1.f}) {
    V knee = f({s * .56, .54, .148}),
      paw = f({s * .58, .213 + .26 * max(0.f, s * cosf(gait)) * amount, .54 * s * sinf(gait) * amount});
    tube(b({s * .39, 1.084, 0}), knee, .396 * size, .318 * size, plate);
    tube(knee, paw, .273 * size, .246 * size, skin);
    ball(paw, {.38, .236, .48}, skin, f);
    for (int i = -1; i <= 1; i++)
      tube(paw + f.z * .31 + f.x * (i * .196), paw + f.z * .572 + f.x * (i * .19), .106 * size, .014 * size,
           ivory);
  }
  tube(b({0, .77, 0}), b({0, 2.335, 0}), .657 * size, 1.068 * size, plate, 11, .18);
  for (int i = 0; i < 3; i++)
    tube(b({0, 1.23 + i * .27, 0}), b({0, 1.47 + i * .27, 0}), (.83 + .08 * i) * size, (.93 + .08 * i) * size,
         i == 0 ? 0x90322a : 0x60403b, 10);
  box(b.move({0, 1.273, .89}), {.287, .189, .09}, gold);
  for (float s : {-1.f, 1.f}) {
    V joint = b({s * 1.016, 2.22, 0}), elbow = b({s * 1.32, 1.57 + .4 * lean, .195}),
      fist = b({s * 1.31, 1.23 + 1.52 * lean + .32 * attack, .67 + attack * .47});
    tube(joint, elbow, .423 * size, .376 * size, skin);
    tube(elbow, fist, .413 * size, .301 * size, plate, 9, .27);
    orb(fist, .368 * size, skin);
    ball(joint, {.617, .582, .648}, plate, b, .34);
    for (int i = -1; i <= 1; i++) {
      float k = i * .81;
      tube(joint + b.v({s * .45, .36 * cosf(k), .36 * sinf(k)}),
           joint + b.v({s * .91, .95 * cosf(k), .92 * sinf(k)}), .171 * size, 0, bone, 6, .35);
    }
    if (s < 0) {
      B v = b;
      v.o = fist;
      v = v.pitch(.64 - lean * 1.36 + 1.324 * attack);
      tube(v({0, -.74, 0}), v({0, 1.925, 0}), .11 * size, .157 * size, bark);
      box(v.move({0, 1.37, 0}), {.28, .705, .331}, 0x453646);
      for (float i : {.72f, 1.19f, 1.72f, 2.04f}) {
        box(v.move({0, i, 0}), {.307, .069, .36}, steel, .4);
        tube(v({0, i, .31}), v({0, i, .636}), .125 * size, 0, bone);
      }
    }
  }
  B h = b.move({0, 2.91, .22}).pitch(-.13);
  ball(h.o, {.887, .837, .78}, skin, h);
  box(h.move({0, -.258, .436}), {.61, .256, .42}, 0x56506a);
  box(h.move({0, -.27, .858}), {.47, .036, .017}, dark);
  for (float s : {-1.f, 1.f}) {
    tube(h({s * .746, 0, 0}), h({s * 1.2, .256, -.094}), .224 * size, .034 * size, skin);
    tube(h({s * .45, -.391, .88}), h({s * .514, -.039, .967}), .104 * size, .006 * size, ivory);
    V eye = h({s * .314, .12, .734});
    ball(eye, {.196, .102, .044}, shine(0xffbd4e), h);
    glow(eye, .482, 0xff4312, 1.064);
    box(h.move({s * .306, .269, .795}).roll(.38 * s), {.34, .079, .083}, 0x2b1c2a);
  }
  for (int i = -2; i <= 3; i++)
    tube(h({0, .64, i * .185}), h({0, 1.32 - .092 * abs(i), i * .252 - .474}), .29 * size, .016 * size,
         i % 2 ? 0xfa5520 : 0xce2e10, 8);
}
void treasure(V pos, float open, float size) {
  if (size < .01)
    return;
  shadow(pos, 1.89, 1.29);
  B b = B{pos}.yaw(-.42).scale(size);
  box(b.move({0, .48, 0}), {1, .464, .619}, navy);
  box(b.move({0, .94, 0}), {.947, .033, .584}, shine(0xffe399));
  B lid = b.move({0, .937, -.608}).pitch(-1.9 * open).move({0, 0, .61});
  box(lid.move({0, .174, 0}), {1, .18, .615}, teal);
  box(lid.move({0, .389, 0}), {1, .084, .476}, azure);
  for (float s : {-1.f, 1.f}) {
    box(b.move({s * .787, .52, 0}), {.102, .5, .661}, gold, .46);
    box(lid.move({s * .787, .199, 0}), {.101, .231, .649}, gold, .48);
    box(lid.move({s * .787, .433, 0}), {.101, .07, .499}, lemon);
    box(b.move({0, .52 + s * .38, 0}), {1.035, .064, .667}, 0x60bee9, .47);
  }
  box(b.move({0, .78, .69}).roll(.785), {.268, .268, .078}, gold);
  gem(b.move({0, .78, .76}), .156, shine(cyan));
  glow(b({0, .78, .9}), .66, 0x2defff, 1);
  for (int i = 0; i < 40; i++) {
    float age = T - 44.42f - i * .014f;
    if (age < 0 || age > 1.73)
      continue;
    V q = b({.334 * cos(i * 9), .96, 0}) + radial(43 * i) * (age * 2.126) +
          Y * (age * (4.82 + 2.645 * sinf(i)) - 5 * age * age);
    if (q.y < .056)
      continue;
    V v = radial(i + age * 10) * .036;
    tube(q - v, q + v, .139, .139, gold, 10, .9);
    glow(q, .396, 0xffb135, 1.4, 1);
  }
}
void heart(V p, float s) {
  if (s < .01)
    return;
  B b = B{p}.yaw(T * 2.63).scale(s);
  gem(b, .394 * s, 0x00efb1);
  for (float a : {.46f, -.46f})
    ring(b.roll(a).move({0, 0, 0}), .67, .018, lemon, 60);
  glow(p, s * 1.98, 0x1effc6, 1.27);
  glow(p + Y * (.136 * s) + Z * (.265 * s), s * .76, 0xffffb1, 1.3, 1);
  for (int i = 0; i < 24; i++) {
    float a = i * 3.7 + T * 1.9;
    glow(b(radial(a) * (.53 + .31 * sinf(i * 4)) + Y * (.91 * sinf(a * .8))), .12 * s, 0x84fff6, 1.64, 1);
  }
}
