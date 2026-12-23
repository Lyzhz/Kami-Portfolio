/** Most drips and loose drops the shader will ever draw at once. */
export const MAX_DRIPS = 9;
export const MAX_DROPS = 20;

export const vertex = /* glsl */ `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

/**
 * The panel as one distance field, in CSS pixels with y pointing down:
 * a rounded box that swells outwards in slow lobes, melted together with the
 * drips and drops placed by the scene. The paint only ever grows out of the
 * box, so the content inside always sits on solid purple.
 */
export const fragment = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform vec2 uSize;
uniform vec2 uCenter;
uniform vec2 uHalf;
uniform float uRadius;
uniform vec3 uSwell;            // how far the lobes reach: sides, top, bottom
uniform float uScale;           // 1 on desktop, smaller on phones
uniform float uTime;
uniform vec3 uPointer;          // x, y, strength
uniform vec3 uBrand;
uniform vec4 uDrips[${MAX_DRIPS}];     // x, tip y, tip radius, root radius
uniform vec3 uDrops[${MAX_DROPS}];     // x, y, radius

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 spin(vec2 cell, float t) {
  float h = hash(cell);
  float a = h * 6.2831 + t * (0.55 + h * 0.9);
  return vec2(cos(a), sin(a));
}

// Gradient noise whose gradients rotate over time, so it churns like liquid
// instead of sliding past like a texture.
float flow(vec2 p, float t) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(spin(i, t), f);
  float b = dot(spin(i + vec2(1.0, 0.0), t), f - vec2(1.0, 0.0));
  float c = dot(spin(i + vec2(0.0, 1.0), t), f - vec2(0.0, 1.0));
  float d = dot(spin(i + vec2(1.0, 1.0), t), f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 1.5;
}

float melt(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float drip(vec2 p, vec4 s, float top) {
  float h = clamp((p.y - top) / max(s.y - top, 1.0), 0.0, 1.0);
  vec2 axis = vec2(s.x, mix(top, s.y, h));
  return length(p - axis) - mix(s.w, s.z, sqrt(h));
}

float paint(vec2 p, float base) {
  float edge = clamp((abs(p.y) - uHalf.y + 90.0) / 90.0, 0.0, 1.0);
  edge = edge * edge * (3.0 - 2.0 * edge);
  float swell = mix(uSwell.x, p.y < 0.0 ? uSwell.y : uSwell.z, edge);

  // Folding the noise gives fat round lobes with tight creases between them,
  // which is what makes it read as thick paint and not as a wavy line.
  float f = 0.0062 / uScale;
  float big = flow(p * f, uTime * 0.42);
  float small = flow(p * f * 2.1 + 17.0, uTime * 0.6);
  float lobes = sqrt(big * big + 0.006) * 1.35 + small * 0.22;
  // Smooth floor, so the rim never flattens back onto the straight box.
  lobes = 0.5 * (lobes + sqrt(lobes * lobes + 0.03));
  float d = base - swell * (1.0 - exp(-lobes * 1.7));

  if (p.y > uHalf.y - 60.0) {
    float top = uHalf.y - 24.0 * uScale;
    for (int i = 0; i < ${MAX_DRIPS}; i++) {
      if (uDrips[i].z <= 0.0) break;
      d = melt(d, drip(p, uDrips[i], top), 34.0 * uScale);
    }
  }
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (uDrops[i].z <= 0.0) continue;
    d = melt(d, length(p - uDrops[i].xy) - uDrops[i].z, 20.0 * uScale);
  }

  // The paint reaches for the pointer when it passes near the rim.
  if (uPointer.z > 0.01) {
    float finger = length(p - uPointer.xy) - 26.0 * uScale * uPointer.z;
    d = melt(d, finger, 90.0 * uScale * uPointer.z);
  }
  return d;
}

void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uSize - uCenter;
  float base = box(p, uHalf, uRadius);
  float d = base > -70.0 ? paint(p, base) : base;

  float px = clamp(fwidth(d), 0.4, 1.6);
  float alpha = smoothstep(px * 0.75, -px * 0.75, d);

  float depth = -d / uScale;

  // Slow marbling. It only goes darker than the brand purple, so text on top
  // never loses contrast.
  vec2 q = p * 0.0030 / uScale;
  vec2 pull = (p - uPointer.xy) * exp(-dot(p - uPointer.xy, p - uPointer.xy) / 42000.0);
  q += pull * 0.004 * uPointer.z;
  float w = flow(q, uTime * 0.30);
  float v = flow(q * 1.25 + vec2(w * 1.7, -w * 1.3) + 5.0, uTime * 0.36);
  vec3 deep = uBrand * vec3(0.74, 0.70, 0.80);
  float vein = smoothstep(0.02, 0.34, v) * 0.55 + smoothstep(0.30, 0.42, v) * 0.35;
  vec3 color = mix(uBrand, deep, vein);

  // Thickness: shade under the lower rim, a wet highlight along the upper one.
  // Only the rim needs the surface direction, so only the rim pays for it.
  if (depth > -2.0 && depth < 24.0) {
    const float e = 1.5;
    vec2 ex = p + vec2(e, 0.0);
    vec2 ey = p + vec2(0.0, e);
    vec2 n = normalize(vec2(paint(ex, box(ex, uHalf, uRadius)), paint(ey, box(ey, uHalf, uRadius))) - d + 1e-5);
    float facing = dot(n, vec2(-0.56, -0.83));
    float shade = (1.0 - smoothstep(0.0, 24.0, depth)) * smoothstep(0.0, 0.9, -facing);
    color = mix(color, uBrand * 0.58, shade * 0.55);
    float band = smoothstep(3.6, 6.0, depth) * (1.0 - smoothstep(7.5, 11.0, depth));
    float broken = smoothstep(-0.12, 0.16, flow(p * 0.011 / uScale + 40.0, uTime * 0.35));
    float gloss = band * smoothstep(0.35, 0.85, facing) * broken;
    color = mix(color, vec3(0.80, 0.75, 0.97), gloss * 0.66);
  }

  outColor = vec4(color * alpha, alpha);
}
`;
