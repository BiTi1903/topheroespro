#include "finale.h"
void frame() {
  begin();
  if (T < 9)
    departure();
  else if (T < 20)
    packBattle();
  else if (T < 25)
    crossing();
  else if (T < 42)
    bossBattle();
  else
    returnHome();
  finish();
}
int main(int argc, char **argv) {
  if (argc < 3 || (string(argv[2]) == "film" && argc != 5) || atoi(argv[1]) <= 0) {
    cerr << "Usage: quest WIDTH SECONDS... or quest WIDTH film START_FRAME END_FRAME\n";
    return 1;
  }
  init(atoi(argv[1]));
  auto draw = []() {
    frame();
    fwrite(out.data(), 1, out.size(), stdout);
  };
  if (string(argv[2]) == "film") {
    for (int i = atoi(argv[3]); i < atoi(argv[4]); i++) {
      T = i / 60.f;
      draw();
    }
  } else
    for (int i = 2; i < argc; i++) {
      T = atof(argv[i]);
      draw();
    }
}
