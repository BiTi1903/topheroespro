#include <bits/stdc++.h>
using namespace std;
constexpr float pi = 3.14159265f, tau = pi * 2;
float T, flash, fade = 1;
float sq(float x) {
  return x * x;
}
float sat(float t) {
  return min(1.f, max(t, 0.f));
}
float sm(float t) {
  t = sat(t);
  return t * t * (3 - 2 * t);
}
float S(float a, float b, float t = T) {
  return sm((t - a) / (b - a));
}
float bell(float t, float r) {
  return expf(-sq((T - t) / r));
}
float wind(float a, float b, float f = .32) {
  return S(a, a + f) * S(b, b - f);
}
unsigned seed;
float rnd() {
  seed = seed * 1664525u + 1013904223u;
  return (seed >> 8) / 16777216.f;
}
float rr(float a, float b) {
  return a + (b - a) * rnd();
}
struct V {
  float x, y, z;
  V(float X = 0, float Y = 0, float Z = 0) : x(X), y(Y), z(Z) {}
  V operator+(V a) const { return {x + a.x, y + a.y, z + a.z}; }
  V operator-(V a) const { return {x - a.x, y - a.y, z - a.z}; }
  V operator*(float a) const { return {x * a, y * a, z * a}; }
  V operator*(V a) const { return {x * a.x, y * a.y, z * a.z}; }
  float dot(V a) const { return x * a.x + y * a.y + z * a.z; }
  V cross(V a) const { return {y * a.z - z * a.y, z * a.x - x * a.z, x * a.y - y * a.x}; }
  float len() const { return sqrtf(dot(*this)); }
  V n() const { return *this * (1.f / max(1e-8f, len())); }
};
const V X(1, 0, 0), Y(0, 1, 0), Z(0, 0, 1);
V mix(V a, V b, float t) {
  return a + (b - a) * t;
}
V color(int c) {
  return V(c >> 16 & 255, c >> 8 & 255, c & 255);
}
V radial(float a) {
  return X * cosf(a) + Z * sinf(a);
}
struct B {
  V o, x = X, y = Y, z = Z;
  V v(V p) const { return x * p.x + y * p.y + z * p.z; }
  V operator()(V p) const { return o + v(p); }
  B move(V a) const { return {(*this)(a), x, y, z}; }
  B scale(float a) const { return {o, x * a, y * a, z * a}; }
  B yaw(float a) const { return {o, x * cosf(a) - z * sinf(a), y, z * cosf(a) + x * sinf(a)}; }
  B pitch(float a) const { return {o, x, y * cosf(a) + z * sinf(a), z * cosf(a) - y * sinf(a)}; }
  B roll(float a) const { return {o, x * cosf(a) + y * sinf(a), y * cosf(a) - x * sinf(a), z}; }
};
struct Pt {
  float x, y, d;
  V c;
};
struct Light {
  V pos, c;
  float radius;
};
struct Flare {
  Pt p;
  float r;
  V c;
  int kind;
};
vector<Light> lights;
vector<Flare> fx;
int W, H;
float focal, range, air = 0.042;
V cam, rightV, upV, view, sky, white(255, 255, 255), sun = V(-.48, .83, .35).n(), sunset;
vector<V> img;
vector<float> depth;
vector<unsigned char> out;
unsigned char face[6][512 * 512 * 4];
void camera(V focus, float width, float yaw, float angle, float lens = 1.24, float shake = 0) {
  rightV = V(cosf(yaw), 0, -sinf(yaw));
  view = V(-sinf(yaw) * cosf(angle), -sinf(angle), -cosf(yaw) * cosf(angle));
  upV = rightV.cross(view);
  range = width * lens;
  focal = W * lens;
  cam = focus - view * range + rightV * (shake * .64f * sinf(T * 43)) + upV * (shake * .71f * cosf(T * 34));
}
#ifdef EXPORT_CAST
void emitTriangle(Pt a, Pt b, Pt c, int material);
#endif
Pt project(V p, V c = {}) {
#ifdef EXPORT_CAST
  return {p.x, p.y, p.z, c};
#endif
  p = p - cam;
  float d = view.dot(p);
  float s = focal / max(.05f, d);
  return {W * .5f + rightV.dot(p) * s, H * .5f - upV.dot(p) * s, d, c};
}
bool visible(V p, float r) {
#ifdef EXPORT_CAST
  return true;
#endif
  Pt q = project(p);
  float rad = r * 1.5 * focal / max(.1f, q.d);
  return q.d + r > .2 && q.x > -rad && q.y > -rad && q.x < W + rad && q.y < H + rad;
}
void init(int w) {
  W = w;
  H = W * 9 / 16;
  img.resize(W * H);
  depth.resize(W * H);
  out.resize(W * H * 3);
  for (int i = 0; i < 3; i++) {
    ifstream f("face" + to_string(i), ios::binary);
    f.read((char *)face[i], sizeof face[i]);
    assert(f);
  }
}
void begin() {
  fx.clear();
  lights.clear();
  flash = 0;
  fade = 1;
  seed = 489;
  sky = color(0x97ddf1);
  sunset = V(1.08, 1.02, .94);
  fill(depth.begin(), depth.end(), 1e5);
  for (int y = 0; y < H; y++)
    fill_n(&img[y * W], W, mix(color(0x5db4e7), color(0xfff6d0), sat(y * 1.5f / H)));
}
// Triangle rasterizer with vertex lighting, optional projected portrait UVs.
template <bool textured = false> void tri(Pt a, Pt b, Pt c, int id = 0) {
#ifdef EXPORT_CAST
  emitTriangle(a, b, c, textured ? id : -1);
  return;
#endif
  if (min({a.d, b.d, c.d}) < .08)
    return;
  int l = max(0, (int)min({a.x, b.x, c.x})), r = min(W - 1, (int)max({a.x, b.x, c.x}));
  int t = max(0, (int)min({a.y, b.y, c.y})), u = min(H - 1, (int)max({a.y, b.y, c.y}));
  if (l > r || t > u)
    return;
  float ax = b.x - a.x, ay = b.y - a.y, bx = c.x - a.x, by = c.y - a.y, det = ax * by - ay * bx;
  if (abs(det) < .008)
    return;
  a.d = 1 / a.d;
  b.d = 1 / b.d;
  c.d = 1 / c.d;
  float dx = by / det, dy = -bx / det, ex = -ay / det, ey = ax / det;
  for (int j = t; j <= u; j++) {
    float f = (l + .5f - a.x) * dx + (j + .5f - a.y) * dy, g = (l + .5f - a.x) * ex + (j + .5f - a.y) * ey;
    const float f0 = f, g0 = g;
#pragma omp simd private(f, g)
    for (int i = l; i <= r; i++) {
      f = f0 + (i - l) * dx;
      g = g0 + (i - l) * ex;
      if (f < 0 || g < 0 || f + g > 1.00001f)
        continue;
      int k = j * W + i;
      float z = 1 / (a.d + (b.d - a.d) * f + (c.d - a.d) * g);
      if (z >= depth[k])
        continue;
      V v = a.c + (b.c - a.c) * f + (c.c - a.c) * g;
      if constexpr (textured) {
        int x = clamp((int)v.x, 0, 511), y = clamp((int)v.y, 0, 511);
        auto p = face[id] + 4 * (x + y * 512);
        if (p[3] < 128)
          continue;
        auto tex = [](const unsigned char *q) { return V(q[0], q[1], q[2]); };
        int dx = x < 511 ? 4 : 0, dy = y < 511 ? 2048 : 0;
        v = mix(mix(tex(p), tex(p + dx), v.x - x), mix(tex(p + dy), tex(p + dy + dx), v.x - x), v.y - y) *
            v.z;
      }
      depth[k] = z;
      img[k] = v;
    }
  }
}
void quad(Pt a, Pt b, Pt c, Pt d) {
  tri(a, b, c);
  tri(c, d, a);
}
void flat(V a, V b, V c, V d, V col) {
  quad(project(a, col), project(b, col), project(c, col), project(d, col));
}
void glow(V p, float size, int col, float power = 1, int kind = 0) {
  Pt q = project(p);
  if (q.d > .2 && power > .002)
    fx.push_back({q, size * focal / q.d, color(col) * power, kind});
}
void light(V p, int c, float radius, float k = 1) {
  lights.push_back({p, color(c) * k, radius});
}
V lit(V p, V n, V c, float gloss = 0) {
  float k = n.dot(sun), f = sat(.54f + .5f * k);
  V a = c * (V(.47, .51, .61) + sunset * (.59f * f + .085f * sm((k - .1f) * 10)));
  if (gloss) {
    float h = sat(n.dot((sun - view).n()));
    float h4 = sq(sq(h));
    a = a + V(255, 235, 183) * (gloss * sq(sq(h4)) * 1.15f);
  }
  float edge = sq(1.f - sat(-n.dot(view)));
  a = a + V(255, 223, 146) * (edge * sat(n.y + .16f) * .32f);
  for (const auto &l : lights) {
    V v = l.pos - p;
    float d = v.dot(v) / (l.radius * l.radius);
    if (d < 1)
      a = a + l.c * (sq(1 - d) * (.24f + .76f * sat(n.dot(v.n()))));
  }
  float fog = sat((view.dot(p - cam) - range - 2) * air);
  return mix(a, sky, fog * .87f);
}
int detail = 1;
void ball(V o, V r, int col, B b = {}, float gloss = 0, int n = 10, int m = 6) {
  if (!visible(o, max({r.x, r.y, r.z})))
    return;
  if (detail == 0 && n == 10) {
    n = 7;
    m = 4;
  }
  Pt rows[2][42];
  V c = color(col);
  for (int j = 0; j <= m; j++) {
    float a = pi * (float(j) / m - .5f), v = sinf(a), u = cosf(a);
    Pt *row = rows[j % 2], *old = rows[1 - j % 2];
    for (int i = 0; i <= n; i++) {
      V normal = radial(tau * i / n) * u + Y * v;
      V p = o + b.v(normal * r), N = b.v(normal).n();
      row[i] = project(p, col < 0 ? c : lit(p, N, c, gloss));
      if (i && j)
        quad(row[i - 1], row[i], old[i], old[i - 1]);
    }
  }
}
void orb(V o, float r, int col, float g = 0, int n = 9) {
  ball(o, {r, r, r}, col, {}, g, n, n / 2 + 1);
}
void tube(V a, V b, float r, float s, int col, int n = 8, float g = 0) {
  V mid = (a + b) * .5f;
  if (!visible(mid, (a - b).len() * .55f + max(r, s)))
    return;
  V dir = (b - a).n(), x = dir.cross(abs(dir.z) < .93 ? Z : X).n(), y = dir.cross(x);
  V c = color(col);
  auto pc = project(a, col < 0 ? c : lit(a, dir * (-1), c, g)),
       qc = project(b, col < 0 ? c : lit(b, dir, c, g));
  Pt p, q;
  for (int i = 0; i <= n; i++) {
    float angle = i * tau / n;
    V v = x * cosf(angle) + y * sinf(angle),
      l = col < 0 ? c : lit(mid, (v + dir * ((r - s) / max(.001f, (b - a).len()))).n(), c, g);
    auto e = project(a + v * r, l), f = project(b + v * s, l);
    if (i) {
      quad(p, e, f, q);
      if (r > 0)
        tri(pc, p, e);
      if (s > 0)
        tri(qc, q, f);
    }
    p = e;
    q = f;
  }
}
void box(B b, V r, int col, float gloss = 0) {
  V c = color(col), axes[] = {b.x * r.x, b.y * r.y, b.z * r.z};
  for (int i = 0; i < 3; i++) {
    V n = axes[i], x = axes[(i + 1) % 3], y = axes[(i + 2) % 3];
    if (n.dot(cam - b.o) < 0)
      n = n * (-1);
    V a = b.o + n, l = col < 0 ? c : lit(a, n.n(), c, gloss);
    flat(a - x - y, a - x + y, a + x + y, a + x - y, l);
  }
}
void ring(B b, float rad, float w, int col, int n = 52, float start = 0, float end = tau) {
  Pt p, q;
  V c = color(col);
  for (int i = 0; i <= n; i++) {
    V v = radial(start + (end - start) * i / n);
    auto a = project(b(v * (rad - w)), c), d = project(b(v * (rad + w)), c);
    if (i)
      quad(p, q, d, a);
    p = a;
    q = d;
  }
}
void shadow(V p, float r, float s, float power = .6f) {
  Pt a = project(p);
  if (a.d < .1 || !visible(p, max(r, s)))
    return;
  auto x = project(p + X * r), y = project(p + Z * s);
  float ax = x.x - a.x, ay = x.y - a.y, bx = y.x - a.x, by = y.y - a.y, D = ax * by - ay * bx;
  if (abs(D) < .001 || a.d < .65f)
    return;
  float w = abs(ax) + abs(bx), h = abs(ay) + abs(by);
  for (int j = max(0, int(a.y - h)); j <= min(H - 1, int(a.y + h)); j++)
    for (int i = max(0, int(a.x - w)); i <= min(W - 1, int(a.x + w)); i++) {
      float u = ((i - a.x) * by - (j - a.y) * bx) / D, v = ((j - a.y) * ax - (i - a.x) * ay) / D;
      float d = 1 - u * u - v * v;
      int k = i + j * W;
      if (d > 0 && abs(depth[k] - a.d) < max(r, s) + .1f)
        img[k] = img[k] * (V(1, 1, 1) - V(1, .88, .59) * (power * d * d));
    }
}
void finish() {
  for (auto &g : fx) {
    float r = g.r;
    Pt p = g.p;
    if (r < .2 || p.x < -r || p.x >= W + r || p.y < -r || p.y >= H + r)
      continue;
    if (p.d > depth[clamp(int(p.y), 0, H - 1) * W + clamp(int(p.x), 0, W - 1)] +
                  max(.25f, r * p.d / focal * .45f))
      continue;
    for (int y = max(0, int(p.y - r)); y <= min(H - 1, int(p.y + r)); y++) {
      float v = (y - p.y) / r;
      for (int x = max(0, int(p.x - r)); x <= min(W - 1, int(p.x + r)); x++) {
        int k = y * W + x;
        float u = (x - p.x) / r, d = u * u + v * v;
        if (d >= 1)
          continue;
        if (g.kind == 2) {
          if (depth[k] > p.d - .122f)
            img[k] = mix(img[k], V(239, 199, 139), g.c.x * sq(1 - d));
          continue;
        }
        float f = sq(1 - d) / (1 + 18 * d);
        if (g.kind == 1)
          f += sq(sat(1 - abs(u * v) * 60 - sqrtf(d))) * 2;
        img[k] = img[k] + g.c * (.47f * f);
      }
    }
  }
  const float invRange = 1.f / range, exposure = .46f * flash;
  for (int j = 0; j < H; j++) {
    const float line = 1.f - .082f * sq(j * 2.f / H - 1);
    const int stride = (j && j + 1 < H) ? W : 0;
#pragma omp simd
    for (int i = 0; i < W; i++) {
      const int k = j * W + i, off = i > 0 && i + 1 < W;
      V c = img[k];
      const float d = depth[k], delta = max(max(depth[k - off], depth[k + off]),
                                            max(depth[k - stride], depth[k + stride])) -
                                        d;
      float edge = sat((delta - .045f * d * invRange) * 6) * .43f * sat(1.4f - d * invRange * .55f);
      float v = line - .082f * sq(i * 2.f / W - 1);
      // Filmic shoulder, linear below 235. Keep the color ratios for glints.
      float hi = max(235.f, max(c.x, max(c.y, c.z))), peak = hi - 235.f;
      float mixWhite = peak / (peak + 135.f);
      float k0 = v * (1 - edge);
      c = c * (235.f / hi * (1 - mixWhite) * k0 * fade) + white * ((mixWhite * k0 + exposure) * fade);
      out[k * 3] = clamp(int(c.x), 0, 255);
      out[k * 3 + 1] = clamp(int(c.y), 0, 255);
      out[k * 3 + 2] = clamp(int(c.z), 0, 255);
    }
  }
}
