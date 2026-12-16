// Damped impulse with no pre-impact movement. Response peaks after "rise".
float impulse(float at, float rise) {
  float t = (T - at) / rise;
  return t <= 0 || t > 10 ? 0 : t * expf(1 - t);
}
float flight(float start, float end, float now = T) {
  float t = sat((now - start) / (end - start));
  return 4 * t * (1 - t);
}
float coast(float start, float end, float now = T) {
  return 1 - sq(1 - sat((now - start) / (end - start)));
}
// The same pulses drive the support leg, shoulders, shield and trailing cloth.
float guardHit() {
  return impulse(10.499, .077) + impulse(17.263, .083) + 1.23 * impulse(29.237, .091);
}
float landing() {
  return impulse(18.574, .083) + impulse(34.687, .09) + impulse(39.368, .101);
}
float castKick(int id) {
  float f = 0;
  if (id == 1)
    for (float t : {11.911f, 12.773f, 13.43f, 30.067f, 30.18f, 35.942f, 36.059f, 36.176f})
      f += impulse(t, .064);
  if (id == 2)
    for (float t : {15.37f, 31.602f, 36.661f, 36.755f, 36.849f})
      f += impulse(t, .071);
  return min(1.41f, f);
}
