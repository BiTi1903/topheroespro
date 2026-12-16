#include "kingdom.h"

// A frame is staged in world space. All hits, trails and recoil share the same event time.
struct Unit {
  V p;
  float yaw, run, lift, strike;
  void play(int id) const {
    shadow({p.x, .062, p.z}, 1.24, .83, .66f / (1 + .68f * p.y));
    shadow({p.x + .42f, .066, p.z - .24f}, 1.72, 1.14, .329f / (1 + .7f * p.y));
    hero(p, yaw, id, T * 11.76f + id * 2, run, lift, strike);
    if (run > .06 && p.y < .35)
      for (int i = 0; i < 5; i++) {
        float a = fmodf(2.1 * T + .2 * i, 1);
        V q = V(p.x, .094, p.z) + V(-1.48 * a, .21 * a, .29 * cos(i * 2));
        ball(q, {.185 * a, .107 * a, .142 * a}, 0xe9be87, {}, 0, 6, 4);
      }
  }
};
void departure() {
  float a = S(0, 4.4);
  bool intro = T < 4.4;
  float x = -4.12 + 2.55 * (T - .56);
  if (!intro)
    x = 5.672 + 3.07 * (T - 4.4);
  if (intro) {
    camera({-3.38 + 7.028 * a, 1.579 + .624 * S(2.4, 0), .14},
           12.33 - 1.817 * S(.77, 2.25) + 3.62 * S(2.23, 4.4), 1.344 - .189 * T, .174 + .268 * a);
    light({-3.61, 1.683, 0}, 0x24beff, 4.25, .528);
    fade = S(0, .38);
    flash = bell(.728, .116) * .222;
  } else {
    float t = (T - 4.4) / 4.6;
    camera({x - .36, 1.67 + 1.52 * sinf(pi * t), -1.7f - 2.08f * sinf(pi * t)},
           29.65 + 13.2 * sinf(pi * t) - 5.8 * t, -.677 + .941 * t, .601 + .368 * sinf(pi * t), 1.157);
  }
  field(x, intro ? 1 : 0);
  if (intro)
    portal();
  for (int i = 0; i < 3; i++) {
    float u = x - (i == 1   ? 2.07
                   : i == 2 ? 3.525
                            : 0),
          z = (i == 1   ? 1.49
               : i == 2 ? -1.55
                        : 0) *
              S(-4.1, -.43, u);
    float size = intro ? S(-4.15, -3.66, u) : 1;
    if (size < .01)
      continue;
    V p{u, .043, z};
    if (size >= 1)
      Unit{p, intro ? 1.169f : 1.426f, 1, 0, 0}.play(i);
    else
      hero(p, 1.169, i, T * 11.76 + i * 2, 1, 0, 0, size);
  }
  // The pack is visible ahead of the party before the cut.
  if (!intro)
    for (int i = 0; i < 5; i++) {
      V p{29.f + 1.15f * i + (9 - T) * 2, .025f, (i == 0 ? 0 : i % 2 ? 1.69 : -1.79)};
      wolf(p, T * 13.8 + i, .894, -1.39);
    }
}

// A short contact burst leaves the silhouette visible throughout the collision.
void impact(V p, float time, int color, float power = 1) {
  float u = T - time;
  if (u < 0 || u > .85)
    return;
  sparks(p, u, color, 5.4 * power, 43, .79);
  glow(p, 1.82 * power, color, 1.56 * bell(time + .038, .108), 1);
  shock({p.x, .093, p.z}, u, color, 1.76 * power);
  if (u < .233)
    for (int j = 0; j < 11; j++) {
      float a = j * 2.4;
      V ray = rightV * cosf(a) + upV * sinf(a);
      float f = power * min(1.f, u * 16 + .26f);
      V tip = p + ray * (f * (.632 + .4f * cosf(j * 3.1)));
      tube(mix(p, tip, u / .233), tip, .055f * (1 - u / .233f), .001, shine(j % 2 ? color : 0xfffeca), 4);
    }
}
void arc(V center, float age, int color, float rad = 1.72, float pitch = .26) {
  if (age < 0 || age > .41)
    return;
  float a = age / .41;
  B q = B{center}.pitch(pitch).roll(.17);
  for (int j = 0; j < 22; j++) {
    float t = j / 22.f, k = sin(pi * t) * sin(pi * sqrtf(a));
    float b = .825 - a * 2.61 + t * 1.52;
    V p = q(radial(b) * rad);
    ring(q, rad, .109 * k, color, 3, b, b + .074);
    ring(q, rad + .049 * k, .038 * k, 0xffffd6, 3, b, b + .074);
    glow(p, .391, color, k * .61);
  }
}
void shot(V start, V target, float a, float b, int col, float r, float rise) {
  if (T < a - .24 || T > b + .43)
    return;
  float t = (T - a) / (b - a);
  if (t < 1.184) {
    float size = r * S(a - .24, a) * S(b + .087, b);
    auto position = [&](float u) {
      u = sat(u);
      return mix(start, target, u) + Y * (rise * sinf(pi * u));
    };
    V q = position(t);
    for (int j = 0; j < 14; j++) {
      float u = j / 14.f;
      V f = position(t - .637 * u);
      float w = size * (1 - u);
      if (w < .003)
        continue;
      if (j)
        tube(position(t - .637 * (u - .072)), f, w * 1.04, w * .77, shine(j < 5 ? 0xfff1b4 : col), 9);
      if (j % 2 == 0)
        glow(f, w * 2.49, col, .71);
      if (j > 2)
        glow(f + radial(T * 7 + j) * r * 1.53 + Y * (r * cosf(j * .418 + T * 7)), w * .765, col, 1.72, 1);
    }
    orb(q, size, shine(col), 0, 14);
    orb(q + Z * (size * .43) + Y * (size * .27), size * .685, shine(0xfff9df), 0, 10);
    glow(q, size * 3.61, col, .91);
    shadow({q.x, .057, q.z}, .373, .238, .23);
  }
  impact(target, b, col, r * 3.11);
}
void frost(V p, float at, float size) {
  float u = T - at;
  if (u < -.24 || u > 1.52)
    return;
  for (int i = 0; i < 14; i++) {
    float a = i * 2.4;
    V t = p + radial(a) * (size * (.522 + .083 * (i % 7)));
    float f = wind(at - .164 + .012 * i, at + 1.43 - .009 * i, .233) * size;
    if (f < .015)
      continue;
    V end = t + (radial(a) * .41 + Y * (1.54 + .65 * cos(i))) * f;
    tube(t, end, .229 * f, 0, i % 2 ? 0x3292ef : 0x78edff, 5, .32);
    if (i % 2 == 0)
      glow(end, .42 * f, 0x88faff, .973, 1);
  }
}
#include "skills.h"
void packBattle() {
  const int flame = 0xff5718, ice = 0x36cdff;
  float recoil = bell(10.52, .15) + bell(11.18, .14) + bell(17.246, .124) + bell(18.58, .16);
  float approach = S(9, 10.26), advance = S(10.878, 11.27), charge = S(17.96, 18.57);
  float x = 19.794 + 2.134 * approach + .686 * advance - .441 * wind(10.44, 11.17, .187) -
            1.241 * wind(17.2, 18.42, .286) + 1.953 * charge + 2.539 * S(19.28, 20.1);
  V v{x, .071 + 1.14 * sinf(pi * charge), .14f + .363f * advance + .928f * wind(12.904, 14.612, .644)};
  V mage{17.73 + 2.334 * approach + .92 * S(13.84, 15) + 3.84 * S(18.8, 20.23), .044, 1.66};
  V star{16.27 + 3.721 * S(9, 10.78) + .74 * S(14.14, 15.721) + 3.22 * S(18.77, 20.14), .055, -1.842};
  if (T < 10.06)
    camera({23.91, 1.302, .33}, 18.55 - 3.81 * S(9, 10.23), -.38 + .263 * approach, .671 - .33 * approach);
  else if (T < 11.72)
    camera({23.103, 1.432, .113}, 9.12 + 1.63 * S(11.2, 11.81), -.116 + .275 * S(10, 11.75),
           .207 + .119 * S(10, 11.812), 1.27, .094 * recoil);
  else if (T < 14.5)
    camera({22.981, 1.423, .503}, 14.373 + 1.33 * sinf((T - 11.72) * 1.129), .423 - .698 * S(11.72, 14.6),
           .394 + .247 * S(11.72, 14.6), 1.345, .068 * bell(13.99, .156));
  else if (T < 15.43)
    camera({20.901, 1.945, -2.327}, 7.411, 1.32 + .225 * S(14.5, 15.5), .46);
  else if (T < 16.81)
    camera({23.326, 1.372, -.9}, 15.499, .227 - .524 * S(15.35, 16.83), .598);
  else
    camera({23.128 + 2.152 * charge, 1.522, .601},
           12.711 - 1.532 * S(16.82, 17.637) + 6.731 * S(18.443, 20), -.248 + .643 * S(16.83, 19.99),
           .314 + .398 * S(18.41, 19.94), 1.295, .108 * recoil);
  light({20.419, 1.472, 1.653}, flame, 3.654, .57 * wind(11.525, 14.1));
  light({21, 2, -1.747}, ice, 4, .59 * wind(14.29, 16.297));
  field(x);
  // Two flankers, a direct charge, and a final pounce after the ice spell.
  const float death[] = {11.185, 12.546, 15.965, 14.026, 18.574};
  for (int i = 0; i < 5; i++) {
    float d = death[i], f = S(d, d + .714);
    if (f >= 1)
      continue;
    float k = 29 + i * 1.15;
    V p;
    if (i == 0)
      p = {k - 4.09 * S(8.98, 9.987) - .972 * S(10, 10.53) + .578 * S(10.527, 10.876) -
               .299 * S(11, 11.196),
           .585 * wind(10.01, 10.846, .317), .477 * S(9, 10.32)};
    if (i == 1)
      p = {k - 5.749 * S(9.813, 11.89) - 1.491 * S(11.72, 12.565), .626 * wind(12.14, 12.848, .292), 2.146};
    if (i == 2)
      p = {k - 5.814 * S(9, 11.817) - 2.33 * S(13.33, 15.994), 0, -2.146};
    if (i == 3)
      p = {k - 4.47 * S(9, 12.24) - 2.699 * S(12.26, 13.35) + .872 * S(13.35, 13.714) -
               .454 * S(13.7, 14.01),
           .39 * bell(13.54, .15), 1.78};
    if (i == 4)
      p = {k - 5.412 * S(9, 12.66) - 3.45 * S(15.373, 17.25) + 2.666 * S(17.25, 17.928),
           .857 * wind(16.679, 17.66, .414), -1.731 + 2.187 * S(15.79, 17.29)};
    float size = (i == 4 ? 1.16 : .924) * (1 - S(d + .324, d + .754));
    p = p + V(f * (i == 4 ? 3.76 : 2.545), .045 + 1.53 * sinf(pi * f), .412 * f);
    wolf(p, T * 12.88 + i, size, -1.361 + f * 2.353);
    sparks(p + Y * .71, T - d - .21, i == 2 ? ice : gold, 3, 28, .63);
  }
  float run = .443 * (bell(13.231, .195) + bell(14.298, .211)) + S(10.22, 9.7) + wind(10.86, 11.415, .16) +
              wind(17.82, 18.44, .213) + S(19.34, 19.74);
  float raise = wind(10.084, 11.292, .19) + .73 * wind(17.029, 18.571, .184);
  float punch = wind(11.01, 11.594, .174) + wind(18.364, 19.126, .184);
  float f1 = bell(11.906, .176) + bell(12.777, .15) + bell(13.485, .163);
  Unit{v, 1.278f + .139f * raise + tau * S(18.032, 18.49), run, raise, punch}.play(0);
  Unit{mage, 1.185f - .339f * wind(11.54, 14.244), S(10.26, 9.71) + S(18.68, 19.17),
       wind(11.55, 13.73, .24) * (1 - f1 * .82f), f1}
      .play(1);
  Unit{star, 1.354f - .113f * wind(14.274, 15.661), S(10.82, 10.123) + S(18.66, 19.17), wind(14, 15.582),
       wind(15.272, 15.987, .221)}
      .play(2);
  aegis(v, 10.091, 10.499, 10.92, 1.205);
  impact({22.86, 1.413, .514}, 10.499, cyan, .724);
  arc({22.56, 1.285, .413}, T - 11.056, gold, 1.754, 1.03);
  impact({23.59, .876, .492}, 11.184, lemon, 1.07);
  seal(mage, .986 * wind(11.513, 14.075), T * 1.54, flame);
  shot(mage + V(.598, 1.514, .435), {22.811, 1.627, 2.14}, 11.911, 12.546, flame, .283, .63);
  shot(mage + V(.418, 1.859, -.341), {24.89, 1.054, 1.78}, 12.773, 13.344, flame, .288, .713);
  phoenix(mage + V(.693, 1.47, .314), {25.18, 1.199, 1.78}, 13.43, 14.026);
  seal(star, 1.51 * wind(14.216, 15.966), -T * 2, ice);
  zodiac(star + V(.788, 2.617, -1.131), {23.287, 1.12, -1.966}, 14.447, 15.965);
  impact({23.287, 1.12, -1.966}, 15.965, ice, 1.014);
  frost({23.333, .084, -1.87}, 15.988, 1.12);
  if (T > 16.977 && T < 17.95) {
    float r = 1.319 * wind(16.982, 17.943, .233);
    seal(B{v}.move({1.16, 1.217, 0}).o, .7 * r, T, cyan);
    for (int i = 0; i < 2; i++)
      ring(B{v + V(1.156, 1.225, .023)}.roll(1.539), r * (1 - i * .124), .026, cyan);
  }
  aegis(v, 16.942, 17.263, 17.866, 1.268);
  impact({22.898, 1.43, .559}, 17.263, cyan, .94);
  arc({24.841, 1.462, .417}, T - 18.434, 0xffac25, 2.137, .503);
  impact({25.867, 1.423, .446}, 18.574, lemon, 1.262);
}
void crossing() {
  float a = (T - 20) / 5;
  float x = 26.97 + 4.57 * (T - 20);
  if (T < 22.34)
    camera({x + .86, 1.54, -.244}, 16.71 + 7.493 * S(20, 22.41), .59 - .812 * S(19.99, 22.44),
           .238 + .104 * a);
  else
    camera({x + 1.83, 1.95, -1.69}, 40.13 + 7.596 * sinf(pi * a) - 15 * S(23.28, 25.01),
           -.79 + .52 * S(22.34, 25.32), .941 - .38 * S(23.13, 25.59), 1.13);
  field(x);
  for (int i = 0; i < 3; i++) {
    V p{x - (i == 0 ? 0 : i == 1 ? 2.37 : 3.54), .068f, i == 0 ? .118 : i == 1 ? 1.614 : -1.623};
    p.y += .334 * bell(21.25 + i * .41, .277);
    Unit{p, 1.429f, 1, 0, 0}.play(i);
  }
  if (T > 22.34)
    for (int i = 0; i < 2; i++)
      wolf({58.78f + i, .061f, i ? 2.67 : -2.83}, T * 3 + i, .963, -1.354f);
}
// Debris traces a ballistic path out of the boss's impact point.
void debris(V center, float at, float scale) {
  float t = T - at;
  if (t < 0 || t > 1.33)
    return;
  seed = 324;
  for (int i = 0; i < 45; i++) {
    float a = tau * rnd(), speed = rr(2.1, 7.72), radius = rr(.045, .154);
    float height = t * (speed - 7.61 * t);
    if (height < 0)
      continue;
    V q = center + radial(a) * (scale * (.71 + speed * t)) + Y * (scale * height + .08);
    box(B{q}.pitch(a + t * 5).yaw(i + t * 8), V(1, .65, 1.1) * radius * scale, i % 2 ? 0x8c5241 : 0xbd8863);
  }
}
void warning(V p, float from, float at, float rad) {
  if (T < from || T > at + .127)
    return;
  float f = S(from, at), r = rad * wind(from, at + .127, .134);
  if (r < .044)
    return;
  B b = B{p + Y * .05}.yaw(T * .83);
  ring(b, r, .034, 0xef4114, 68);
  ring(b, r * (1 - f * .723), .072, 0xff7433, 68);
  for (int i = 0; i < 10; i++)
    ring(b, r * .909, .085, 0xf93b1d, 7, i * tau * .1, i * tau * .1 + .38);
}
void bossBattle() {
  int fire = 0xff5616, ice = 0x43d0ff;
  float slam = bell(26.445, .164) + bell(29.237, .131) + bell(34.55, .194) + bell(39.368, .21);
  float step = S(25., 26.08), lunge = S(27.916, 29.24), back = S(29.23, 29.86);
  float push = S(31.094, 32.247), leap = S(33.876, 34.55), finish = S(38.313, 39.355);
  float knighthop = sin(pi * finish);
  float x = 49.82 + 1.843 * step + .757 * S(28.16, 28.927) - 1.563 * back + 2.474 * push -
            1.113 * S(34.138, 34.83) + 1.776 * finish + .927 * S(40.37, 42);
  float collapse = S(39.41, 40.68);
  float bruteX = 56.96 - 1.1 * step - 1.18 * lunge + .47 * back + .511 * S(30.43, 30.922) + .83 * push -
                 1.46 * leap + 1.234 * S(36.16, 37.07) + 3.05 * collapse;
  V foe{bruteX, 8.337 * (1 - S(25.409, 26.445)) + 2.68 * sin(pi * leap) + .739 * sin(pi * collapse), -.255};
  V lead{x, .077 + 2.311 * knighthop + .37 * sinf(pi * back), .444 + 1.72 * wind(34.02, 35.656, .445)};
  V mage{47.45 + 2.328 * step - .61 * wind(28.564, 30.436) + 1.767 * push + .424 * S(35.62, 37.41) +
             2.214 * S(40, 42),
         .064, 2.269 + .814 * wind(33.444, 36.538)};
  V star{46.28 + 3.122 * step + 2.115 * push + 1.417 * S(35.06, 37.22) + 2.426 * S(39.905, 42), .064,
         -2.236 - .748 * wind(33.716, 36.911)};
  if (T < 26.79)
    camera({54.93, 2.169, 0}, 18.83 - 4.346 * S(25, 26.7), -.422 + .767 * S(25, 26.84),
           .561 - .313 * S(25.047, 26.79), 1.29, .143 * slam);
  else if (T < 27.985)
    camera({55.462, 2.84, -.173}, 10.887 - 2.117 * S(26.79, 27.96), -.849 + .449 * S(26.79, 27.98), .147);
  else if (T < 30.038)
    camera({53.43 - .41 * back, 2.017, .181}, 12.102 - .78 * wind(28, 29.647, .46), -.22 + .333 * S(28, 30),
           .311, 1.391, .165 * slam);
  else if (T < 31.72)
    camera({52.213, 1.66, .756}, 16.27, -.086 + .24 * S(30, 31.66), .549);
  else if (T < 33.515)
    camera({53.861, 1.764, -.355}, 16.676 - 1.651 * push, -.291 + .598 * S(31.664, 33.554),
           .692 - .314 * push);
  else if (T < 35.68)
    camera({54.417, 1.988, .236}, 17.524 + 6.223 * S(33.567, 34.41) - 3.316 * S(34.689, 35.78),
           .54 - .898 * S(33.48, 35.71), .725 + .346 * wind(33.532, 35.69, .701), 1.215, .173 * slam);
  else if (T < 37.734)
    camera({54.34, 1.962, .24}, 15.09, -.331 + .432 * S(35.669, 37.745), .466 - .176 * S(35.669, 37.724));
  else if (T < 38.474)
    camera({52.381, 1.847, .418}, 9.161 - .591 * S(37.734, 38.474), .471 - .162 * S(37.734, 38.474), .328);
  else if (T < 40.227)
    camera({54.153 + 2.863 * finish, 2.066 + .84 * knighthop, .1}, 12.96 + 2.313 * collapse,
           .26 - .704 * S(38.46, 40.232), .257 + .283 * finish, 1.291, .187 * slam);
  else
    camera({55.816, 1.398, .105}, 17.121 - .966 * S(40.235, 42), -.375 + .48 * S(40.215, 42), .611);
  float attack = wind(26.318, 27.17, .166) * .84 + wind(29.018, 29.819, .221) + wind(34.34, 35.31, .217);
  float lean = .526 * wind(27.444, 29.244, .296) + .42 * wind(33.289, 34.52, .384) +
               .218 * bell(30.499, .19) + .167 * bell(32.45, .163) + .287 * bell(36.447, .204) +
               .251 * bell(37.33, .274) + .986 * collapse;
  light({55.5, 1.43, .69}, fire, 5.1, .54 * bell(30.479, .291) + .6 * bell(36.47, .229));
  light({55.5, 1.76, -.88}, ice, 5.42, .59 * bell(32.411, .302) + .69 * bell(37.231, .279));
  light(lead + Y * 1.47, 0xffc83b, 4.61, .667 * wind(37.464, 39.943, .412));
  field(x);
  warning({55.87, .048, -.254}, 25.05, 26.445, 2.313);
  warning({52.829, .048, .214}, 33.39, 34.55, 3.08);
  if (T >= 25.415 && T < 40.718) {
    ogre(foe, T * 11.56, wind(27.887, 29.17, .21), attack, 1.193 * (1 - S(39.994, 40.669)), lean);
  }
  for (int i = 0; i < 2; i++) {
    float die = i ? 30.452 : 32.014;
    if (T > die + .67)
      continue;
    float move = S(26.38, 28.938), f = S(die, die + .663);
    float u = 58.78 + i - 6.19 * move - .608 * S(29.737, die) + 2.657 * f;
    V p{u, .058 + .646 * bell(die - .01, .238) + 1.13 * sinf(pi * f), i ? 2.674f : -2.812f};
    wolf(p, T * 3 + max(0.f, T - 26.341f) * 9 + i, .963 * (1 - S(die + .205, die + .653)),
         -1.354 + 2.335 * f);
    if (!i)
      frost({51.989, .066, -2.817}, die, .83);
    impact({i ? 53.01f : 51.975f, 1.198, p.z}, die, i ? fire : ice, .91);
  }
  float run = S(26.047, 25.496) + wind(28.167, 28.998) + wind(31.036, 32.285) + wind(33.969, 34.818) +
              wind(38.027, 38.951) + S(40.79, 41.334);
  float raise = wind(28.233, 29.57, .33) + wind(31.68, 32.518, .21) + wind(37.676, 39.24, .418);
  float strike = .46 * wind(29.116, 29.874, .197) + wind(32.288, 32.806, .146) + wind(39.12, 40.138, .192);
  float runM = S(26.064, 25.67) + wind(31.073, 32.348) + wind(35.346, 37.061) + S(39.846, 40.628);
  float fireRaised = wind(29.31, 30.36) + wind(35.246, 36.216);
  float iceRaised = wind(30.684, 31.841) + wind(35.713, 37.076);
  Unit{lead, 1.328f + tau * S(38.391, 39.143) - .384f * wind(34.25, 36.72), run, raise, strike}.play(0);
  Unit{mage, 1.675f - .48f * fireRaised, runM, fireRaised,
       wind(29.952, 30.77, .185) + wind(35.894, 36.666, .182)}
      .play(1);
  Unit{star, 1.171f - .185f * iceRaised, runM, iceRaised,
       wind(31.525, 32.225, .148) + wind(36.846, 37.664, .184)}
      .play(2);
  for (auto a : {26.445f, 29.237f, 34.55f, 39.368f}) {
    V p = a < 27   ? V(55.852, .074, -.282)
          : a < 31 ? V(52.95, .074, .57)
          : a < 36 ? V(52.872, .074, .049)
                   : V(56.513, .074, .106);
    if (a != 29.237f) {
      hit(p, a, a < 36 ? 0xff7539 : lemon, a < 36 ? .841 : 1.09);
      debris(p, a, a < 36 ? .8 : 1.147);
    }
  }
  aegis(lead, 28.321, 29.237, 29.884, 1.627);
  if (T > 28.319 && T < 29.911) {
    float f = 1.657 * wind(28.371, 29.893, .359);
    B shield = B{lead + V(1.067, 1.313, .036)}.roll(1.528);
    for (int i = 0; i < 3; i++)
      ring(shield, f * (1 - i * .122), .023, i == 1 ? ivory : cyan);
    arc({54.972, 2.516, -.421}, T - 28.975, 0xff6937, 2.188, 1.464);
    impact({53.071, 1.188, .474}, 29.237, cyan, 1.436);
  }
  shot(mage + V(.862, 1.726, .162), {52.998, 1.214, 2.691}, 30.067, 30.452, fire, .337, .534);
  shot(mage + V(.663, 1.563, -.203), {54.932, 2.23, -.016}, 30.18, 30.694, fire, .302, 1.233);
  spiralFire({55.284, .063, -.255}, 30.694);
  shot(star + V(.706, 2.31, .116), {51.981, 1.323, -2.814}, 31.602, 32.014, ice, .316, .431);
  arc({53.414, 1.49, .31}, T - 32.274, gold, 1.967, 1.011);
  impact({55.008, 1.541, .223}, 32.457, lemon, 1.113);
  if (T > 34.461 && T < 35.664)
    for (int j = 0; j < 24; j++) {
      float a = j * 2.4;
      V p = V(53.331, .071, .436) + radial(a) * (2.105 + .339 * cosf(j));
      float r = wind(34.542 + .011 * j, 35.664, .172);
      if (r > .016)
        tube(p, p + (radial(a) * .551 + Y * (.629 + .51 * cosf(j))) * r, .303 * r, .084 * r, 0x9e5a39, 6);
    }
  seal(mage, 1.27 * wind(35.44, 36.497), T, fire);
  seal(star, 1.36 * wind(35.768, 37.23), -T, ice);
  for (int i = 0; i < 3; i++) {
    shot(mage + V(.69, 1.684, .19), {54.353 + .31 * i, 1.582 + .695 * i, .36}, 35.942 + i * .117,
         36.382 + i * .132, fire, .264, .922 + .197 * i);
    shot(star + V(.63, 2.47, .22), {55.35 + .282 * i, 1.769 + .457 * i, -.793}, 36.661 + i * .094,
         37.147 + i * .106, ice, .24, 1.167);
  }
  zodiac(star + V(.611, 2.732, -.61), {56.35, 1.831, -.386}, 35.767, 37.226);
  frost({56.357, .077, -.351}, 37.128, 1.361);
  seal(lead, 1.362 * wind(37.542, 38.64), T * 2, lemon);
  if (T >= 38.447 && T < 39.428) {
    float s = S(38.446, 39.365);
    for (int j = 0; j < 32; j++) {
      float a = tau * s - .064 * j;
      V p = lead + Y * (1.537 + .662 * sinf(a)) + radial(a) * 1.52;
      glow(p, .617, lemon, (1 - j / 32.f) * .83, 1);
    }
  }
  judgment(lead, {56.513, .067, .106}, 39.368);
  arc({54.147, 1.777, .38}, T - 39.132, lemon, 2.187, 1.029);
  impact({55.947, 1.326, .14}, 39.367, lemon, 1.276);
  sparks({58.74, 1.3, .04}, T - 40.143, 0xffc25c, 4.671, 95, 1.241);
  treasure({59.14, .059, .116}, 0, S(41.014, 41.623));
}
