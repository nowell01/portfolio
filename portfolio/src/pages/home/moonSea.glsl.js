/* One triangle that covers the whole canvas; everything is drawn per pixel. */
export const vertexShader = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

/*
  A camera just above the water, looking at the horizon.
  - Screen space: x from the canvas centre, y from the horizon, both in
    canvas heights. The sky is painted directly in these units.
  - Water: each ray is marched to a wave surface, then shaded with the sky it
    reflects. Waves too small for a pixel are dropped from the normal and
    counted as roughness instead, so the distance stays calm, not noisy.
*/
export const fragmentShader = `
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uHorizon;  /* from the bottom, 0 to 1 */
uniform vec2 uMoon;       /* centre, in screen space */
uniform float uMoonRadius;
uniform vec2 uLook;      /* eased pointer offset */

const float FOCAL = 1.15;
const float CAMERA = 1.5;
const float SWELL = 0.42; /* highest crest above the still surface */

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.3;
    amp *= 0.5;
  }
  return sum;
}

/* ---------- Sky ---------- */

vec3 skyGradient(vec2 p) {
  float h = max(p.y, 0.0);
  float near = exp(-2.2 * pow(abs(p.x - uMoon.x), 1.5));
  vec3 color = vec3(0.004, 0.008, 0.024);
  color = mix(color, vec3(0.010, 0.026, 0.085), exp(-h * 2.6));
  color = mix(color, vec3(0.035, 0.085, 0.230), exp(-h * 6.0) * (0.50 + 0.50 * near));
  color = mix(color, vec3(0.110, 0.220, 0.460), exp(-h * 15.0) * (0.30 + 0.70 * near));
  return color;
}

vec3 moonGlow(vec2 p) {
  float d = length(p - uMoon);
  return vec3(0.30, 0.46, 0.85) * (0.50 * exp(-max(d - uMoonRadius, 0.0) * 13.0) + 0.09 * exp(-d * 3.0));
}

vec3 sky(vec2 p) {
  vec3 color = skyGradient(p) + moonGlow(p);

  /* Stars, only where the sky is dark */
  vec2 cell = p * 95.0;
  vec2 id = floor(cell);
  float seed = hash(id);
  float star = smoothstep(0.10, 0.0, length(fract(cell) - 0.5 - 0.3 * (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5)));
  float twinkle = 0.75 + 0.25 * sin(uTime * 1.3 + seed * 900.0);
  color += vec3(0.80, 0.90, 1.10) * star * step(0.955, seed) * smoothstep(0.05, 0.32, p.y) * (0.15 + 0.7 * hash(id + 1.7)) * twinkle;

  /* Full moon: dark seas, a little crater grain, softer toward the rim */
  float d = length(p - uMoon);
  float edge = 1.5 / uResolution.y;
  float disc = smoothstep(uMoonRadius + edge, uMoonRadius - edge, d);
  if (disc > 0.0) {
    vec2 q = (p - uMoon) / uMoonRadius;
    float r2 = min(dot(q, q), 1.0);
    vec2 globe = q * (1.0 + 0.25 * r2);
    float seas = smoothstep(0.40, 0.62, fbm(globe * 1.5 + vec2(3.7, 8.2)));
    float grain = fbm(globe * 7.0 + 21.0);
    vec3 face = mix(vec3(2.30, 2.22, 2.05), vec3(0.72, 0.84, 1.08), seas * 0.8);
    face *= (0.72 + 0.56 * grain) * (0.62 + 0.38 * sqrt(1.0 - r2));
    color = mix(color, face, disc);
  }

  /* Long, thin clouds, flattened toward the horizon and lit by the moon */
  float h = max(p.y, 0.0);
  vec2 q = vec2(p.x * 1.7 / (0.30 + h), 1.9 / (0.16 + h)) + vec2(uTime * 0.008, 0.0);
  float body = fbm(q + 0.8 * fbm(q * 0.7 + 4.0));
  float below = fbm(q + vec2(0.0, 0.35) + 0.8 * fbm(q * 0.7 + 4.0));
  float cloud = smoothstep(0.50, 0.78, body) * smoothstep(0.015, 0.09, h) * smoothstep(0.62, 0.22, h);
  float lit = clamp(0.35 + (body - below) * 3.2, 0.0, 1.0);
  float near = exp(-1.7 * length((p - uMoon) * vec2(1.0, 1.5)));
  vec3 shade = mix(vec3(0.010, 0.020, 0.052), vec3(0.035, 0.065, 0.150), near);
  vec3 light = mix(vec3(0.050, 0.090, 0.200), vec3(0.420, 0.560, 0.880), near);
  color = mix(color, mix(shade, light, lit), cloud * mix(0.82, 0.40, disc));

  return color;
}

/* ---------- Waves ---------- */

/* Sharp crests, wide troughs. Height for marching: the large waves only. */
float waveHeight(vec2 p) {
  float angle = 0.35;
  float freq = 0.75;
  float amp = 0.17;
  float sum = 0.0;
  for (int i = 0; i < 6; i++) {
    vec2 dir = vec2(sin(angle), cos(angle));
    float phase = dot(dir, p) * freq + uTime * sqrt(freq) * 0.85 + float(i) * 1.9;
    float wave = exp(sin(phase) - 1.0);
    sum += amp * wave;
    p -= dir * wave * cos(phase) * amp * 0.45;
    angle += 2.39996; /* golden angle: no two waves line up */
    freq *= 1.42;
    amp *= 0.70;
  }
  return sum;
}

/* xy: surface slope. z: variance of the slopes too fine to draw here. */
vec3 waveSlope(vec2 p, vec2 footprint) {
  float angle = 0.35;
  float freq = 0.75;
  float amp = 0.17;
  vec2 slope = vec2(0.0);
  float hidden = 0.0;
  vec2 ripple = vec2(noise(p * 1.3 + uTime * 0.12), noise(p * 3.1 - uTime * 0.16)) * exp(-footprint.y * 2.0);
  for (int i = 0; i < 15; i++) {
    vec2 dir = vec2(sin(angle), cos(angle));
    float phase = dot(dir, p) * freq + uTime * sqrt(freq) * 0.85 + float(i) * 1.9;
    if (i > 5) phase += ripple.x * 5.0 + ripple.y * float(i - 5) * 1.3; /* bends the ripples, so they never form a weave */
    float wave = exp(sin(phase) - 1.0);
    float slopeAmp = amp * freq;
    float blur = freq * length(dir * footprint);
    float keep = exp(-blur * blur * 0.35);
    slope += dir * wave * cos(phase) * slopeAmp * keep;
    hidden += (1.0 - keep * keep) * slopeAmp * slopeAmp * 0.12;
    p -= dir * wave * cos(phase) * amp * 0.45;
    angle += 2.39996; /* golden angle: no two waves line up */
    freq *= 1.42;
    amp *= i < 5 ? 0.70 : 0.655;
  }
  return vec3(slope, hidden);
}

vec3 sea(vec2 p) {
  vec3 ray = normalize(vec3(p.x, p.y, FOCAL));
  vec3 eye = vec3(uLook.x * 0.25, CAMERA, uTime * 0.10);

  /* March between the highest crest and the lowest trough */
  float down = max(-ray.y, 0.0004);
  float start = (CAMERA - SWELL) / down;
  float stride = SWELL / down / 18.0;
  float t = start;
  float gap = 0.0;
  float lastGap = 0.0;
  if (start < 70.0) {
    for (int i = 0; i < 19; i++) {
      vec3 at = eye + ray * t;
      gap = at.y - waveHeight(at.xz);
      if (gap < 0.0) break;
      lastGap = gap;
      t += stride;
    }
    if (gap < 0.0) t -= stride * gap / min(gap - lastGap, -0.0001);
  } else {
    t = (CAMERA - 0.2) / down;
  }

  vec3 at = eye + ray * t;
  float across = t / (uResolution.y * FOCAL);
  vec3 wave = waveSlope(at.xz, vec2(across, min(across / down, 400.0)));
  vec3 normal = normalize(vec3(-wave.x, 1.0, -wave.y));
  float rough = wave.z;

  /* Sky reflection, by viewing angle */
  float facing = max(dot(normal, -ray), 0.0);
  float fresnel = 0.03 + 0.97 * pow(1.0 - facing, 5.0);
  fresnel = mix(fresnel, 0.62, smoothstep(0.0, 0.10, rough) * 0.6);
  vec3 bounce = reflect(ray, normal);
  bounce.y = abs(bounce.y) + sqrt(rough) * 0.55;
  vec2 mirror = bounce.xy / max(bounce.z, 0.25) * FOCAL;
  vec3 reflected = skyGradient(mirror) + moonGlow(mirror) * 0.8;

  /* Water body: light passes through the crests that face the moon */
  float height = clamp(at.y / SWELL, 0.0, 1.0);
  float toward = exp(-1.4 * abs(p.x - uMoon.x));
  vec3 body = mix(vec3(0.003, 0.009, 0.026), vec3(0.012, 0.048, 0.110), height * height);
  body += vec3(0.040, 0.130, 0.240) * pow(height, 3.0) * toward * 0.55;
  vec3 color = mix(body, reflected, fresnel);

  /* Moon glitter: how many facets here point the moon at the eye */
  vec3 toMoon = normalize(vec3(uMoon.x, uMoon.y * 0.55, FOCAL));
  vec3 halfway = normalize(toMoon - ray);
  vec2 miss = -halfway.xz / halfway.y - wave.xy;
  float spread = 0.0035 + rough * 0.9;
  float glint = exp(-dot(miss, miss) / (2.0 * spread)) * 0.012 / spread;
  color += vec3(1.05, 1.28, 1.70) * min(glint, 1.6);

  /* Haze over the last stretch before the horizon */
  vec3 haze = skyGradient(vec2(p.x, 0.012)) + moonGlow(vec2(p.x, 0.0));
  color = mix(color, haze * 0.85, 0.9 * exp(p.y * 75.0));

  return color;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x - 0.5 * uResolution.x, gl_FragCoord.y) / uResolution.y;
  p.y -= uHorizon;
  p += vec2(uLook.x * 0.012, uLook.y * -0.006);

  vec3 color = p.y > 0.0 ? sky(p) : sea(p);

  /* Fade into the page: black behind the header and at the bottom edge */
  float v = gl_FragCoord.y / uResolution.y;
  color *= smoothstep(0.0, 0.20, v);

  color = 1.0 - exp(-color * 1.45);
  color = pow(color, vec3(1.0 / 1.45));
  color = mix(vec3(0.0196, 0.0353, 0.0863), color, smoothstep(0.0, 0.14, v));
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0; /* hides banding */
  gl_FragColor = vec4(color, 1.0);
}
`;
