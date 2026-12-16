// Face coordinates are angles on a continuous skull. Front-facing portrait
// landmarks are transferred separately on the near and far sides to undo the
// three-quarter perspective in the original character icons.
struct Portrait {
  float cx, leftEye, rightEye, leftY, rightY, chinX, lipY;
  int skin;
};
constexpr Portrait icons[] = {{239, 214, 256, 266, 266, 232, 289, 0xffcea9},
                              {292, 269, 306, 212, 216, 291, 232, 0xffc6bb},
                              {254, 226, 282, 199, 200, 255, 232, 0xffd0ba}};
void prepareSkin(int id) {
  static bool ready[3] = {};
  if (ready[id])
    return;
  ready[id] = true;
  const auto &m = icons[id];
  auto tex = [&](int x, int y) {
    auto p = &face[id][4 * (512 * y + x)];
    return V(p[0], p[1], p[2]);
  };
  // Preserve the source pupils, eyebrows, nose, mouth and monocle. Feather
  // the old jaw outline and illustrated hair out before skinning the mesh.
  for (int j = 0; j < 512; j++)
    for (int i = 0; i < 512; i++) {
      float u = (i - 255.5f) / 255.5f, v = (255.5f - j) / 255.5f, a = abs(u);
      float d = u < 0 ? m.cx - m.leftEye : m.rightEye - m.cx;
      float t = S(-.192f, -.31f, v);
      float mid = m.cx + (m.chinX - m.cx) * t;
      float px = mid + u * ((1 - t) * d / .39f + t * (id == 0 ? 53 : id == 1 ? 44 : 74));
      float eye = m.leftY + (m.rightY - m.leftY) * S(-.46, .46, u);
      float py = eye - v * (v > 0 ? (id == 2 ? 82 : 57) : (m.lipY - eye) / .41);
      if (u > 0 && id == 0)
        px -= 1.31 * S(.46, .65, u) * (1 - t);
      if (u > 0 && id == 1)
        px -= 1.95 * S(.424, .71, u) * (1 - t);
      int x = floorf(px), y = floorf(py);
      V ink =
          mix(mix(tex(x, y), tex(x + 1, y), px - x), mix(tex(x, y + 1), tex(x + 1, y + 1), px - x), py - y);
      float bound = id == 2 ? (u > 0 ? .796 : .696) : id == 1 ? .681 : .704;
      float width = bound - .093f * S(.19, .464, v) - .313f * S(-.26, -.68, v);
      float blend = S(width + .042, width - .044, a) * S(id == 2 ? .59 : .45, .315, v) * S(-.525, -.463, v);
      if (id == 1)
        blend *= 1 - S(.13, .285, v) * S(.202, .004, a);
      if (id == 0)
        blend *= S(.605, .34, v);
      if (id < 2) {
        blend *= S((id == 0 ? .64f : .67f), .553f, a);
        blend *= 1 - S(.296, .419, a) * S(-.13, -.245, v);
        if (id == 0 && u < 0)
          blend *= 1 - S(.345, .496, a) * S(-.095, -.246, v);
        if (id == 0 && u < 0 && v > -.128)
          blend = max(blend, S(.714, .62, a) * S(-.15, -.047, v) * S(.344, .277, v));
        if (id == 0 && u > 0)
          blend *= 1 - S(.39, .56, u) * S(-.081, -.23, v);
        if (id == 1 && u > 0)
          blend = max(blend, S(.694, .609, a) * S(-.228, -.126, v) * S(.329, .271, v));
        if (id == 1 && u < 0)
          blend = max(blend, S(.743, .647, a) * S(-.221, -.041, v) * S(.397, .296, v));
        if (id == 1 && u > 0)
          blend *= 1 - S(.303, .525, u) * S(-.147, -.229, v);
      } else
        blend *= 1 - S(.223, .428, a) * S(-.219, -.422, v);
      V skin = color(m.skin);
      // Preserve the illustrated eye detail at close focal lengths.
      V detail = ink - (tex(x - 1, y) + tex(x + 2, y) + tex(x, y - 1) + tex(x, y + 2)) * .25;
      V hue = mix(skin, ink + detail * .147, blend);
      hue = V(clamp(hue.x, 0.f, 255.f), clamp(hue.y, 0.f, 255.f), clamp(hue.z, 0.f, 255.f));
      hue = hue * V(1, 1 - .092 * expf(-sq((a - .585) / .243) - sq((v + .223) / .116)), 1);
      unsigned char *dst = &face[3 + id][(j * 512 + i) * 4];
      dst[0] = sat(hue.x / 255) * 255 + .5f;
      dst[1] = sat(hue.y / 255) * 255 + .5f;
      dst[2] = sat(hue.z / 255) * 255 + .5f;
      dst[3] = 255;
    }
}
// Cheekbones, recessed eye sockets and a tapered lower jaw are modeled
// in local space. The profile is independent of the camera direction.
V skull(float a, float b, int id) {
  const float u = sinf(a), v = sinf(b), w = cosf(a), r = cosf(b);
  float chin = S(-.22, -.97, v);
  float x = (id ? .654f : .669f) * r * u * (1 - .147 * chin);
  float y = (v > 0 ? .707 : .545) * v;
  float z = r * w * .654f + .049 * chin;
  float nose = expf(-sq(u / .093) - sq((v + .298) / .088));
  float ridge = expf(-sq(u / .084) - sq((v + .175) / .222));
  float cheek = expf(-sq((abs(u) - .445) / .287) - sq((v + .327) / .176));
  float socket = expf(-sq((abs(u) - .41) / .262) - sq((v + .059) / .131));
  z += S(.04, .69, w) *
       (.047 * nose + .027 * ridge + .035 * cheek - .019 * socket + .051 * u * u + .059 * chin);
  return {x, y, z};
}
void faceMesh(B b, int id) {
  prepareSkin(id);
  const int slices = 64, rows = 48;
  Pt row[2][slices + 1];
  for (int j = 0; j <= rows; j++) {
    auto &cur = row[j % 2], &prev = row[1 - j % 2];
    const float lat = pi * (float(j) / rows - .5f);
    for (int i = 0; i <= slices; i++) {
      float lon = (float(i) / slices - .5f) * pi;
      float u = sinf(lon), v = sinf(lat);
      V p = b(skull(lon, lat, id));
      V normal = (skull(lon + .004, lat, id) - skull(lon - .004, lat, id))
                     .cross(skull(lon, lat + .004, id) - skull(lon, lat - .004, id));
      V n = b.v(normal).n();
      float light = .855 + .176f * sat(.29f + .75f * n.dot(sun)) + .054f * sat(-n.dot(view));
      float ao = 1 - .216 * sq(u) - .13 * S(.17, .525, v) - .133 * S(-.41, -.98, v);
      for (const auto &l : lights)
        light += .129f * sq(sat(1 - sq((p - l.pos).len() / l.radius))) * sat(n.dot((l.pos - p).n()));
      cur[i] = project(p, {255.5f * (1 + u * .917f), 255.5f * (1 - (v + .105f) * .864f), light * ao});
      if (i && j) {
        tri<true>(prev[i - 1], prev[i], cur[i], id + 3);
        tri<true>(prev[i - 1], cur[i], cur[i - 1], id + 3);
      }
    }
  }
}
// Swept, lens-shaped locks with a soft ridge. Thickness and tips follow
// the head frame, including when a character turns or ducks.
void lockOfHair(B b, initializer_list<V> pts, V outward, float width, float thick, int tint) {
  const int count = pts.size(), steps = (count - 1) * 5, n = 16;
  auto path = [&](float t) {
    int i = min(int(t), count - 2);
    auto pick = [&](int j) { return pts.begin()[clamp(j, 0, count - 1)]; };
    V a = pick(i - 1), c = pick(i), d = pick(i + 1), e = pick(i + 2);
    t -= i;
    return c + ((d - a) + (a * 2 - c * 5 + d * 4 - e + (c * 3 - d * 3 + e - a) * t) * t) * (.5 * t);
  };
  Pt ring[2][n + 1];
  V side;
  for (int j = 0; j <= steps; j++) {
    float u = j * .2f, t = float(j) / steps;
    V p = path(u), dir = (path(min(u + .035f, count - 1.f)) - path(max(u - .035f, 0.f))).n();
    if (j == 0)
      side = outward.cross(dir).n();
    V normal = dir.cross(side).n();
    side = normal.cross(dir).n();
    float radius = (.38f + .62f * sm(t * 4.6f)) * (1 - .997f * powf(t, 2.37f));
    auto &cur = ring[j % 2];
    auto &prev = ring[1 - j % 2];
    for (int i = 0; i <= n; i++) {
      float ang = i * tau / n, s = sinf(ang), r = cosf(ang);
      V q = b(p + (side * (width * s) + normal * (thick * r)) * radius);
      V norm = b.v(side * (thick / width * s) + normal * r + dir * (.42 * t * t)).n();
      float ridge = .72 + .24f * sat(r) + .087f * sat(r) * cosf(3 * ang - .73 * t);
      V pigment = color(tint) * (ridge * (.83 + .16 * sm(t * 3))) +
                  color(0xffe8cf) * (.065f * sat(r) * expf(-sq((t - .442 + s * .08) / .099)));
      cur[i] = project(q, lit(q, norm, pigment, .116));
      if (i && j)
        quad(prev[i - 1], prev[i], cur[i], cur[i - 1]);
    }
  }
}
void coiffure(B h, int id, float gait) {
  const int hair = id == 0 ? 0xa37655 : id == 1 ? 0x301726 : 0x7775aa;
  const int mid = id == 0 ? 0xd19b6f : id == 1 ? 0x432132 : 0x9c9bda;
  const int hi = id == 0 ? 0xe4b88d : id == 1 ? 0x552939 : 0xc5c2f1;
  float sway = .044 * sinf(3.57 * T + id) + .057 * gait;
  ball(h({0, .114, -.158}), {.728, .75, .676}, hair, h, .044, 32, 20);
  for (float s : {-1.f, 1.f}) {
    // Cupped ears and articulated jewelry are independent of the portrait.
    B ear = h.move({s * .603, -.118, .145}).yaw(.56 * s).roll(-s * .243);
    ball(ear.o, {.126, .158, .079}, id ? 0xf1ab93 : 0xeaa281, ear, .02, 18, 12);
    ball(ear({0, .013, .044}), {.082, .104, .041}, 0xb05a4a, ear, 0, 16, 10);
    ball(ear({.015 * s, -.033, .062}), {.057, .068, .036}, 0xf3a68b, ear, 0, 14, 10);
    if (id) {
      B e = ear.move({0, -.12, .064}).roll(.26 * s).pitch(sway * 2);
      ball(e.o, {.051, .055, .046}, gold, e, .51);
      if (id == 2) {
        ring(e.move({0, -.093, 0}).pitch(pi * .5), .088, .037, gold, 24);
        gem(e.move({0, -.179, .012}), .044, lemon);
      } else {
        gem(e.move({0, -.092, .008}), .094, gold);
        gem(e.move({0, -.092, .06}), .054, 0xff480c);
      }
    }
    lockOfHair(h,
               {{.24 * s, .48, .21},
                {.528 * s, .345, .306},
                {.586 * s, .117, .34},
                {.555 * s, -.098, .344},
                {.44 * s, -.267, .441}},
               {s * .67, .05, .82}, .119, .098, mid);
    if (id) {
      for (int i = 0; i < 3; i++) {
        float w = i * .14;
        lockOfHair(h,
                   {{.38 * s, .35, -.19},
                    {(.59 - w) * s, .021, -.34 - w},
                    {(.573 - w) * s, -.394, -.413 - w},
                    {(.774 - w) * s, -.744, -.621 - w + sway},
                    {(.73 - w) * s, -1.108, -.898 - w + sway},
                    {(.518 - w) * s, -1.233 + sway, -1.011 - w}},
                   {s, .4, .27}, .255, .2, i == 0 ? mid : hair);
      }
      lockOfHair(h,
                 {{s * .535, .46, .11},
                  {s * .633, .09, .017},
                  {s * .728, -.153, -.032},
                  {s * .884, -.199 + sway, -.134},
                  {s * .966, -.074 + sway, -.25}},
                 {s, .1, .81}, .133, .104, hi);
      lockOfHair(h,
                 {{s * .593, .19, -.06},
                  {s * .701, -.134, -.07},
                  {s * .75, -.365, -.278},
                  {s * .926, -.456, -.428},
                  {s * .959, -.338 + sway, -.57}},
                 {s, .1, .81}, .172, .132, mid);
    }
  }
  if (id) {
    for (int j = -1; j <= 1; j++) {
      float a = j * .198f;
      lockOfHair(h,
                 {{a, .495, -.35},
                  {a * 1.262, .153, -.694},
                  {a, -.396, -.735},
                  {a * 1.377, -.884, -.825 + sway},
                  {a * 1.58, -1.157 + sway, -.993},
                  {a * 1.24 - .09, -1.398 + sway, -.845}},
                 {0, .187, -1}, .229, .16, j ? mid : hair);
    }
  }
  if (!id) {
    // Short hair is combed around the skull from crown to nape.
    for (int i = -5; i <= 5; i++) {
      float a = i * .321, c = cosf(a), s = sinf(a);
      lockOfHair(h,
                 {{.27 * s, .583, -.32 * c},
                  {s * .57, .46, -.55 * c - .152},
                  {s * .682, .133, -.643 * c - .17},
                  {s * .66, -.158, -.579 * c - .23},
                  {s * .593 - .07, -.401 + .056 * cosf(5 * a), -.531 * c - .239}},
                 {s, .42, -c}, .173, .113, i % 2 ? mid : hair);
    }
    for (int i = -2; i <= 2; i++) {
      float a = i * .373;
      lockOfHair(h,
                 {{.293, .48, .14},
                  {.204, .733, .26 * a},
                  {.244 * a, .813, -.304},
                  {.626 * a - .15, .578, -.653 + .311 * a * a},
                  {.745 * a - .21, .317, -.801 + .288 * a * a}},
                 {a * .461, .952, -.42}, .176, .113, i % 2 ? mid : hi);
    }
    for (float s : {-1.f, 1.f}) {
      lockOfHair(h,
                 {{.19, .553, .154},
                  {s * .498, .509, .093},
                  {s * .64, .303, .057},
                  {s * .725, .114, -.161},
                  {s * .785, .079, -.389}},
                 {s, .426, .183}, .191, .124, mid);
    }
    lockOfHair(h,
               {{.11, .648, .138},
                {.281, .681, .327},
                {.137, .682, .529},
                {-.19, .482, .597},
                {-.476, .344, .474},
                {-.797, .223, .264}},
               {0, .65, 1}, .183, .119, hi);
    lockOfHair(h,
               {{.19, .612, -.06},
                {.102, .76, .138},
                {-.214, .671, .331},
                {-.542, .471, .35},
                {-.837, .336, .153}},
               {-.22, .86, .61}, .185, .115, 0xd7a778);
    lockOfHair(h,
               {{.286, .489, .158},
                {.28, .754, .142},
                {.093, .896, .093},
                {-.147, .923, .023},
                {-.245, .988, -.03}},
               {.25, .38, .99}, .142, .082, hi);
    lockOfHair(h,
               {{.216, .412, .303},
                {.429, .514, .443},
                {.611, .342, .413},
                {.674, .125, .364},
                {.522, -.155, .403}},
               {.57, .38, .97}, .181, .114, hi);
    lockOfHair(h,
               {{.118, .525, .338},
                {.147, .507, .578},
                {-.046, .367, .683},
                {-.269, .294, .642},
                {-.53, .281, .54},
                {-.704, .366, .421}},
               {.4, .57, .9}, .111, .076, 0xeac097);
    lockOfHair(h, {{-.174, .51, .246}, {-.48, .354, .326}, {-.687, .191, .216}, {-.838, .133, .003}},
               {-.67, .12, 1}, .111, .088, hi);
  } else {
    lockOfHair(h,
               {{-.173, .47, .199},
                {-.31, .394, .462},
                {-.471, .203, .492},
                {-.656, .143, .387},
                {-.828, .208 + sway * .43, .21}},
               {-.411, .27, .96}, .146, .104, mid);
    lockOfHair(h,
               {{-.182, .4, .356},
                {-.318, .306, .562},
                {-.473, .143, .516},
                {-.645, .068, .404},
                {-.774, .132, .369}},
               {-.43, .33, .98}, .098, .075, hi);
    if (id == 1) {
      lockOfHair(h,
                 {{-.264, .478, .237},
                  {-.113, .446, .533},
                  {.05, .318, .624},
                  {.03, .192, .65},
                  {-.102, .142, .664}},
                 {-.15, .21, .96}, .108, .076, mid);
    }
    lockOfHair(h,
               {{-.269, .417, .398},
                {-.156, .522, .551},
                {.026, .409, .641},
                {.32, .221, .584},
                {.576, .151, .511},
                {.797, .205 + sway, .347}},
               {.31, .53, .91}, .163, .112, hi);
    lockOfHair(h,
               {{-.114, .478, .324},
                {.175, .474, .552},
                {.432, .301, .467},
                {.694, .234, .421},
                {.765, .346 + sway, .326}},
               {.3, .4, .96}, .15, .101, mid);
  }
}
// The brim is a curved ring of fabric with separate lining and piping.
void brim(B b, int id, float sway) {
  constexpr int n = 64;
  Pt rings[2][n + 1];
  float rad[] = {.32, .683, .87, 1.013, 1.04, 1.043, 1.037, 1.015, .872, .643, .32};
  float dy[] = {-.022, -.026, -.027, -.025, -.014, .005, .023, .04, .044, .071, .087};
  for (int j = 0; j <= 10; j++) {
    auto &cur = rings[j % 2];
    auto &prev = rings[1 - j % 2];
    for (int i = 0; i <= n; i++) {
      float a = tau * i / n, u = cosf(a), v = sinf(a);
      float wave = id == 1 ? .19 * u * u + .131 * u - .121 * v + .038 * sinf(3 * a + 1)
                           : .147 * u * u + .078 * u - .127 * v;
      float w = sm((rad[j] - .54) / .515);
      float r = rad[j] * (1 + w * (id == 1 ? .119 : .081));
      V p = b({u * r, dy[j] + (wave + sway * .047) * w, v * r * .903});
      bool edge = j >= 4 && j <= 6;
      V N = b.v(edge ? radial(a) : V(-u * .36 * w, 1, v * .413 * w) * (j > 5 ? 1 : -1)).n();
      int tint = edge    ? (id == 1 ? 0xffc759 : 0x98e2ff)
                 : j < 4 ? (id == 1 ? 0x64182e : 0x212859)
                         : (id == 1 ? 0xb82a34 : 0x3f71cc);
      cur[i] = project(p, lit(p, N, color(tint), edge ? .47 : .106));
      if (i && j)
        quad(prev[i - 1], prev[i], cur[i], cur[i - 1]);
    }
  }
}
