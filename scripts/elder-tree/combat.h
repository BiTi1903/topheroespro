#include "kingdom.h"
#include "response.h"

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
  sparks(p, u, color, 4.1 * power, 21, .57);
  glow(p, 1.82 * power, color, 1.06 * bell(time + .025, .064), 1);
  if (p.y < .52) shock({p.x, .093, p.z}, u, color, 1.76 * power);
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
  float recoil = impulse(10.499, .059) + impulse(11.185, .057) + impulse(17.263, .054) + impulse(18.574, .072);
  float approach = S(9, 10.26), advance = S(10.869, 11.185), charge = S(17.96, 18.574);
  float slide = .447 * coast(10.499, 10.815) * S(11.212, 10.845)
              + .846 * coast(17.263, 17.676) * S(18.564, 17.948);
  float x = 19.794 + 2.134 * approach + .686 * advance - slide + 1.953 * charge + 2.539 * S(19.28, 20.1);
  V v{x, .036 + 1.107 * flight(18.055, 18.574), .14f + .363f * advance - .78f * wind(11.65, 14.612, .644)};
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
  light(v + V(1.36, 1.22, .159), 0x49dafa, 2.845, .49 * guardHit());
  for (auto event : {V(23.41, 12.546, 2.737), V(24.89, 13.344, 1.78), V(25.18, 14.026, 1.78)})
    light({event.x, 1.33, event.z}, flame, 3.277, .836 * impulse(event.y, .078));
  field(x);
  scrape({21.928, 0, .17}, 10.499, .447, .316);
  scrape({22.614, 0, .5}, 17.263, .846, .413);
  dust({24.55, 0, .51}, 18.574, .936, .47);
  scorch({23.61, 0, 2.737}, 12.546, .881);
  scorch({25.31, 0, 1.78}, 14.026, 1.28);
  // Contact is measured from the snout, not from the centre of the wolf.
  const float death[] = {11.185, 12.546, 15.965, 14.026, 18.574};
  for (int i = 0; i < 5; i++) {
    float d = death[i];
    if (T > d + .92) continue;
    float k = 29 + i * 1.15, run = 1, flinch = 0;
    V p;
    if (i == 0) {
      p = {k - 3.521 * S(8.98, 10.092) - .999 * S(10.038, 10.499)
                + 1.097 * coast(10.529, 10.96) - .13 * S(11, 11.18),
           .527 * flight(10.143, 10.803), .286 * S(9, 10.32)};
      flinch = impulse(10.499, .091);
      run = S(10.679, 10.216);
    }
    if (i == 1) {
      p = {k - 4.935 * S(9.813, 11.89) - 1.049 * S(11.72, 12.546),
           .579 * flight(12.193, 12.802), 1.69 + 1.047 * S(9, 11.47)};
      run = S(12.617, 12.125);
    }
    if (i == 2) {
      p = {k - 5.133 * S(9, 11.817) - 2.33 * S(13.33, 15.965), 0, -1.79 - .356 * S(9, 11)};
      run = S(11.878, 11.107) + wind(13.33, 15.92, .47);
    }
    if (i == 3) {
      p = {k - 4.47 * S(9, 12.24) - 2.699 * S(12.26, 13.344) + .926 * coast(13.367, 13.776)
               - .278 * S(13.77, 14.01), .349 * flight(13.377, 13.82), 1.78};
      flinch = impulse(13.344, .117);
      run = S(13.47, 13.261);
    }
    if (i == 4) {
      p = {k - 5.412 * S(9, 12.66) - 2.63 * S(15.373, 17.263) + 2.296 * coast(17.289, 17.941),
           .76 * flight(16.829, 17.738), -1.731 + 2.182 * S(15.79, 17.263)};
      flinch = impulse(17.263, .106);
      run = S(12.674, 11.732) + wind(15.373, 17.283, .375);
    }
    struckWolf(p, i, T * 12.88 + i, run, i == 4 ? 1.16 : .924, d, i == 2 ? ice : gold, flinch);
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
  impact({22.996, 1.484, .381}, 10.499, cyan, .682);
  rebound({22.996, 1.484, .381}, 10.499, cyan, .681);
  arc({22.56, 1.285, .413}, T - 11.056, gold, 1.754, 1.03);
  impact({24.27, 1.026, .492}, 11.184, lemon, 1.07);
  seal(mage, .986 * wind(11.513, 14.075), T * 1.54, flame);
  shot(mage + V(.598, 1.514, .435), {23.41, 1.627, 2.737}, 11.911, 12.546, flame, .283, .63);
  shot(mage + V(.418, 1.859, -.341), {24.89, 1.054, 1.78}, 12.773, 13.344, flame, .288, .713);
  phoenix(mage + V(.693, 1.47, .314), {25.18, 1.199, 1.78}, 13.43, 14.026);
  seal(star, 1.51 * wind(14.216, 15.966), -T * 2, ice);
  zodiac(star + V(.788, 2.617, -1.131), {23.417, 1.12, -1.966}, 14.447, 15.965);
  impact({23.417, 1.12, -1.966}, 15.965, ice, 1.014);
  frost({23.333, .084, -1.87}, 15.988, 1.12);
  if (T > 16.977 && T < 17.95) {
    float r = 1.319 * wind(16.982, 17.943, .233);
    seal(B{v}.move({1.16, 1.217, 0}).o, .7 * r, T, cyan);
    for (int i = 0; i < 2; i++)
      ring(B{v + V(1.156, 1.225, .023)}.roll(1.539), r * (1 - i * .124), .026, cyan);
  }
  aegis(v, 16.942, 17.263, 17.866, 1.268);
  impact({23.679, 1.57, .559}, 17.263, cyan, .801);
  rebound({23.679, 1.57, .559}, 17.263, cyan, .816);
  arc({24.841, 1.462, .417}, T - 18.434, 0xffac25, 2.137, .503);
  impact({26.447, 1.213, .446}, 18.574, lemon, 1.262);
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
  float slam = impulse(26.445, .041) + impulse(29.237, .037) + impulse(34.55, .055)
             + impulse(39.368, .042) + .594 * impulse(40.136, .061);
  float step = S(25., 26.08), lunge = S(27.916, 29.219), back = coast(29.237, 29.768);
  float push = S(31.094, 32.247), leap = S(33.876, 34.55), finish = S(38.313, 39.355);
  float knighthop = flight(38.436, 39.368);
  float x = 49.82 + 1.843 * step + .757 * S(28.16, 28.927) - 1.563 * back + 2.474 * push -
            1.113 * S(34.138, 34.727) + 1.776 * finish + .927 * S(40.37, 42);
  float collapse = coast(39.426, 40.136);
  float bruteX = 56.96 - 1.1 * step - .179 * lunge + .46 * back + .43 * coast(30.714, 31.198)
               + .683 * coast(32.478, 33.011) - 1.633 * leap + 1.174 * S(36.415, 37.36) + 1.456 * collapse;
  float drop = 8.337 * (1 - sq(sat((T - 25.409) / 1.036)));
  V foe{bruteX, drop + 2.69 * flight(33.876, 34.55) + .68 * flight(39.42, 40.136) +
              .112 * flight(40.136, 40.39), -.255};
  V lead{x, .047 + 2.311 * knighthop + .61 * flight(34.178, 34.687),
         .444 + 2.831 * wind(34.033, 35.836, .492)};
  V mage{47.45 + 2.328 * step - .61 * wind(28.564, 30.436) + 1.767 * push + .424 * S(35.62, 37.41) +
             2.214 * S(40, 42) - 1.552 * wind(33.447, 36.679, .883),
         .064, 2.269 + 1.923 * wind(33.444, 36.193, .829)};
  V star{46.28 + 3.122 * step + 2.115 * push + 1.417 * S(35.06, 37.22) + 2.426 * S(39.905, 42), .064,
         -2.236 - 1.224 * wind(33.716, 36.911, .648)};
  if (T < 26.79)
    camera({54.93, 2.169, 0}, 18.83 - 4.346 * S(25, 26.7), -.422 + .767 * S(25, 26.84),
           .561 - .313 * S(25.047, 26.79), 1.29, .143 * slam);
  else if (T < 27.985)
    camera({55.462, 2.84, -.173}, 10.887 - 2.117 * S(26.79, 27.96), -.849 + .449 * S(26.79, 27.98), .147);
  else if (T < 30.038)
    camera({53.791 - .41 * back, 2.017, .181}, 12.852 - .61 * wind(28, 29.647, .46), -.275 + .213 * S(28, 30),
           .311, 1.391, .165 * slam);
  else if (T < 31.72)
    camera({52.692, 2.299, .13}, 17.69, -.086 + .24 * S(30, 31.66), .549);
  else if (T < 33.515)
    camera({53.861, 2.302, -.313}, 17.181 - 1.651 * push, -.291 + .598 * S(31.664, 33.554),
           .692 - .314 * push);
  else if (T < 35.68)
    camera({53.667, 2.22, .394}, 16.995 + 3.327 * S(33.567, 34.41) - 3.37 * S(34.689, 35.78),
           .54 - .898 * S(33.48, 35.71), .701 + .184 * wind(33.532, 35.69, .701), 1.215, .173 * slam);
  else if (T < 37.734)
    camera({53.776, 1.964, .451}, 18.446, -.331 + .432 * S(35.669, 37.745), .466 - .176 * S(35.669, 37.724));
  else if (T < 38.474)
    camera({52.381, 1.847, .418}, 9.161 - .591 * S(37.734, 38.474), .471 - .162 * S(37.734, 38.474), .328);
  else if (T < 40.227)
    camera({54.153 + 2.969 * finish + .867 * collapse, 2.066 + .84 * knighthop + .50 * collapse, .1 - 1.023 * collapse}, 12.96 + 4.113 * collapse,
           .26 - .704 * S(38.46, 40.232), .257 + .283 * finish, 1.291, .187 * slam);
  else
    camera({56.22, 1.713, -.395}, 17.121 - .966 * S(40.235, 42), -.375 + .48 * S(40.215, 42), .556);
  float attack = wind(26.298, 27.171, .179) * .84 + wind(29.014, 29.82, .215) + wind(34.325, 35.327, .22);
  float lean = .388 * wind(27.444, 29.238, .334) + .331 * wind(33.292, 34.538, .38)
             + .204 * impulse(29.237, .153) + .146 * impulse(30.694, .26)
             + .115 * impulse(32.457, .193) + .173 * wind(37.124, 39.612, .394) + .318 * collapse;
  light({53.496, 1.665, .497}, 0x4edfff, 3.33, .687 * guardHit());
  light({56.125, 1.429, .554}, fire, 4.384, .61 * wind(30.503, 31.986) + .53 * wind(36.278, 36.856, .214));
  light({55.5, 1.76, -.88}, ice, 4.74, .62 * wind(37.056, 37.87, .201));
  light({52, 1.2, -2.816}, ice, 3.53, .55 * impulse(32.014, .084));
  light(lead + Y * 1.47, 0xffc83b, 4.61, .667 * wind(37.464, 39.943, .412));
  field(x);
  scrape({52.42, 0, .444}, 29.237, 1.563, .531);
  dust({52.224, 0, 3.275}, 34.687, .79, -.587);
  dust({54.007, 0, .455}, 39.368, .863, .083);
  dust({59.94, 0, -.753}, 40.136, 1.293, .345);
  for (auto at : {26.445f, 34.55f, 39.368f}) {
    V point = at < 27 ? V(55.86, 0, -.255) : at < 35 ? V(52.829, 0, .214) : V(56.513, 0, .106);
    fracture(point, at, at < 27 ? 2.22 : 3.04);
    rubble(point, at, at < 27 ? .917 : 1.145);
    if (at < 36) {
      sparks(point, T - at, 0xffba4c, 3.85, 23, .638);
      dust(point, at + .104, 1.134);
    } else
      hit(point + Y * .074, at, lemon, .774);
  }
  scorch({53.011, 0, 2.988}, 30.452, .971);
  scorch({56.34, 0, -.269}, 30.694, 1.862);
  scorch({54.849, 0, .516}, 36.382, 1.271);
  warning({55.87, .048, -.254}, 25.05, 26.445, 2.313);
  warning({52.829, .048, .214}, 33.39, 34.55, 3.08);
  if (T >= 25.415 && T < 40.718) {
    ogre(foe, T * 11.56, wind(27.887, 29.17, .21), attack, 1.193 * (1 - S(40.294, 40.714)), lean);
  }
  for (int i = 0; i < 2; i++) {
    float die = i ? 30.452 : 32.014;
    if (T > die + .92) continue;
    float move = S(26.38, 28.939), rush = S(29.707, die);
    float u = 58.78 + i - (i ? 4.44 : 5.22) * move - (i ? 1.654 : .856) * rush;
    V p{u, .59 * flight(die - .311, die + .264), i ? 2.674f + .512f * move : -2.812f};
    float sprint = wind(26.383, 28.987, .419) + wind(29.707, die + .13, .242);
    struckWolf(p, i, T * 12 + i, sprint, .963, die, i ? fire : ice);
    if (!i)
      frost({51.989, .066, -2.817}, die, .83);
  }
  float run = S(26.047, 25.496) + wind(28.167, 28.998) + wind(31.036, 32.285) + wind(33.969, 34.818) +
              wind(38.027, 38.951) + S(40.79, 41.334);
  float raise = wind(28.233, 29.57, .33) + wind(31.68, 32.518, .21) + wind(37.676, 39.24, .418);
  float strike = .46 * wind(29.116, 29.874, .197) + wind(32.288, 32.806, .146) + wind(39.12, 40.138, .192);
  float runM = S(26.064, 25.67) + .674 * wind(33.431, 34.316, .23) + wind(31.073, 32.348) + wind(35.346, 37.061) + S(39.846, 40.628);
  float fireRaised = wind(29.31, 30.36) + wind(35.246, 36.216);
  float iceRaised = wind(30.684, 31.841) + wind(35.713, 37.076);
  Unit{lead, 1.328f + tau * S(38.391, 39.143) - .384f * wind(34.25, 36.72), run, raise, strike}.play(0);
  Unit{mage, 1.675f - .48f * fireRaised, runM, fireRaised,
       wind(29.952, 30.77, .185) + wind(35.894, 36.666, .182)}
      .play(1);
  Unit{star, 1.171f - .185f * iceRaised, runM, iceRaised,
       wind(31.525, 32.225, .148) + wind(36.846, 37.664, .184)}
      .play(2);
  aegis(lead, 28.321, 29.237, 29.884, 1.627);
  if (T > 28.319 && T < 29.911) {
    float f = 1.657 * wind(28.371, 29.893, .359);
    B shield = B{lead + V(1.067, 1.313, .036)}.roll(1.528);
    for (int i = 0; i < 3; i++)
      ring(shield, f * (1 - i * .122), .023, i == 1 ? ivory : cyan);
    impact({53.556, 1.497, .479}, 29.237, cyan, .949);
    rebound({53.556, 1.497, .479}, 29.237, cyan, 1.125);
  }
  shot(mage + V(.862, 1.726, .162), {53.013, 1.412, 3.181}, 30.067, 30.452, fire, .337, .534);
  shot(mage + V(.663, 1.563, -.203), {55.156, 2.23, -.016}, 30.18, 30.694, fire, .302, 1.233);
  spiralFire({56.52, .063, -.255}, 30.694);
  shot(star + V(.706, 2.31, .116), {52.035, 1.323, -2.814}, 31.602, 32.014, ice, .316, .431);
  arc({53.414, 1.49, .31}, T - 32.274, gold, 1.967, 1.011);
  impact({55.271, 1.441, .223}, 32.457, lemon, 1.113);
  seal(mage, 1.27 * wind(35.44, 36.497), T, fire);
  seal(star, 1.36 * wind(35.768, 37.23), -T, ice);
  for (int i = 0; i < 3; i++) {
    shot(mage + V(.69, 1.684, .19), {54.615 + .29 * i, 1.582 + .695 * i, .36}, 35.942 + i * .117,
         36.382 + i * .132, fire, .264, .922 + .197 * i);
    shot(star + V(.63, 2.47, .22), {55.394 + .229 * i, 1.769 + .457 * i, -.793}, 36.661 + i * .094,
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
  sparks({59.418, 1.3, .04}, T - 40.28, 0xffc25c, 4.671, 95, 1.241);
  treasure({59.14, .059, .116}, 0, S(41.014, 41.623));
}
