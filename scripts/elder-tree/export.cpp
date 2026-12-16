// Export exactly the triangles submitted by the film rig before projection.
#define EXPORT_CAST
#include "cast.h"
map<int, vector<Pt>> buffers;
void emitTriangle(Pt a, Pt b, Pt c, int material) {
  static_assert(sizeof(Pt) == 6 * sizeof(float));
  auto &batch = buffers[material];
  batch.push_back(a);
  batch.push_back(b);
  batch.push_back(c);
}
int main() {
  init(64);
  for (int i = 0; i < 3; i++) {
    begin();
    T = .352;
    air = 0;
    camera({0, 1.65, 0}, 6.2, 0, .16);
    buffers.clear();
    hero({0, 0, 0}, 0, i, 0, 0, 0, 0, 1);
    for (const auto &[mat, points] : buffers) {
      const string key = to_string(i) + "_" + to_string(mat);
      ofstream f(key + ".raw", ios::binary);
      f.write((const char *)points.data(), points.size() * sizeof(Pt));
      if (mat >= 0) {
        ofstream texture(key + ".rgba", ios::binary);
        texture.write((const char *)face[mat], sizeof(face[mat]));
      }
    }
  }
}
