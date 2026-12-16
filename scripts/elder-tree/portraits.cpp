#include "cast.h"
int main() {
  init(1600);
  for (int i = 0; i < 3; i++) {
    begin();
    T = .352;
    camera({0, i ? 1.568 : 1.854, 0}, 3.561, -.284, .164, 2.91);
    for (auto &c : img)
      c = mix(color(0x123252), c, .149);
    hero({0, 0, 0}, 0, i, 0);
    finish();
    fwrite(out.data(), 1, out.size(), stdout);
  }
}
