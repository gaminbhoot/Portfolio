// The cartoon look: flat bands of light with pen hatching in the shade, and black lines found in a second image
// that holds the normal, the number and the depth at each pixel.
import * as T from 'three';

const HEAD = `
uniform float uDot;
`;
const SHADE = `
  float lum = dot(reflectedLight.directDiffuse, vec3(1.)) / max(dot(diffuseColor.rgb, vec3(1.)), 1e-3);
  float fw = max(fwidth(lum), .012);
  float day = smoothstep(.1 - fw, .1 + fw, lum), noon = smoothstep(.62 - fw, .62 + fw, lum);
  vec3 base = diffuseColor.rgb, shade = base * vec3(.62, .5, .47);
  float d = (gl_FragCoord.x + gl_FragCoord.y) / uDot;
  float hatch = smoothstep(.62, .8, abs(fract(d / 7.) - .5) * 2.);
  shade = mix(shade, base * vec3(.3, .2, .17), hatch * .5);
  vec3 col = mix(shade, base * .9, day);
  col = mix(col, mix(base, vec3(1., .95, .8), .06), noon);
  #if NUM_DIR_LIGHTS > 0 && !defined(USE_MAP)
    vec3 hv = normalize(directionalLights[0].direction + normalize(vViewPosition));
    float gl = dot(normal, hv), gw = max(fwidth(gl), .002);
    col = mix(col, vec3(1., .98, .9), smoothstep(.985 - gw, .985 + gw, gl) * day * .5);
  #endif
  outgoingLight = col;
  #include <opaque_fragment>`;
const shared = { uDot: { value: 1 } };

export function toon(options = {}) {
  const m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, ...options });
  m.onBeforeCompile = (s) => {
    s.uniforms.uDot = shared.uDot;
    s.fragmentShader = HEAD + s.fragmentShader.replace('#include <opaque_fragment>', SHADE);
  };
  return m;
}

const gMaterial = new T.ShaderMaterial({
  side: T.DoubleSide,
  vertexShader: `attribute float aid; varying float vId, vZ; varying vec3 vN;
    void main() { vId = aid; vN = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); vZ = -p.z; gl_Position = projectionMatrix * p; }`,
  fragmentShader: `varying float vId, vZ; varying vec3 vN;
    void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n.xy, floor(vId + .5), vZ); }`,
});

export class Ink {
  constructor(renderer) {
    this.r = renderer;
    this.target = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
    this.pen = new T.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      uniforms: { g: { value: this.target.texture }, px: { value: new T.Vector2() }, dpr: { value: 1 }, near: { value: 10 }, color: { value: new T.Color('#1f1209') } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `uniform sampler2D g; uniform vec2 px; uniform float dpr, near; uniform vec3 color; varying vec2 vUv;
        vec4 at(vec2 o) { vec4 t = texture2D(g, vUv + o * px); if (t.b == 0.) t.a = 400.; return t; }
        void main() {
          vec4 c = at(vec2(0.)); float thick = 0., thin = 0., zMin = c.a;
          float zNear = min(min(c.a, at(vec2(2., 0.) * dpr).a), min(at(vec2(-2., 0.) * dpr).a, min(at(vec2(0., 2.) * dpr).a, at(vec2(0., -2.) * dpr).a)));
          float bold = clamp(.75 + near / zNear * 1.05, 1., 1.8); // far things get a finer pen
          float wob = 1. + .16 * sin(vUv.x * 37. + sin(vUv.y * 29.) * 3.);       // the pen is not a machine
          vec4 A[8], B[8]; 
          for (int i = 0; i < 8; i++) { float a = float(i) * .3927 + .2; vec2 o = vec2(cos(a), sin(a)) * bold * wob * dpr; A[i] = at(o); B[i] = at(-o); zMin = min(zMin, min(A[i].a, B[i].a)); }
          for (int i = 0; i < 8; i++) {
            float bend = abs(A[i].a + B[i].a - 2. * c.a) / zMin;
            if (bend > .055) thick += 1.;
          }
          float any = abs(c.b); for (int i = 0; i < 8; i++) any += abs(A[i].b) + abs(B[i].b);
          if (any == 0.) discard; // bare paper: nothing to draw here
          float r = clamp(near / zMin * 1.5, .75, 1.45) * dpr;
          for (int i = 0; i < 8; i++) {
            float a = float(i) * .7854; vec4 s = at(vec2(cos(a), sin(a)) * r);
            if (s.b != c.b) thin += 1.;
            else if (c.b != 0.) {
              vec3 n = vec3(c.rg, sqrt(max(0., 1. - dot(c.rg, c.rg)))), m = vec3(s.rg, sqrt(max(0., 1. - dot(s.rg, s.rg))));
              if (dot(n, m) < (c.b > 0. ? .72 : .5)) thin += .8;
            }
          }
          float a = max(clamp(thick / 2.2, 0., 1.), clamp(thin / 2.6, 0., 1.) * clamp(near / zMin * 1.7, .45, 1.));
          gl_FragColor = vec4(color, a);
          #include <colorspace_fragment>
        }`,
    });
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2), this.pen);
    this.quad.frustumCulled = false;
    this.page = new T.Scene().add(this.quad);
    this.eye = new T.Camera();
  }
  size(w, h, dpr) {
    this.target.setSize(w * dpr, h * dpr);
    this.pen.uniforms.px.value.set(1 / (w * dpr), 1 / (h * dpr));
    this.pen.uniforms.dpr.value = shared.uDot.value = dpr;
  }
  // Layer 0 gets ink, layer 1 (the map) does not.
  draw(scene, camera, near) {
    const r = this.r;
    this.pen.uniforms.near.value = near;
    camera.layers.enableAll(); r.setRenderTarget(null); r.autoClear = true; r.render(scene, camera);
    camera.layers.set(0); scene.overrideMaterial = gMaterial;
    r.setRenderTarget(this.target); r.render(scene, camera);
    scene.overrideMaterial = null;
    r.setRenderTarget(null); r.autoClear = false; r.render(this.page, this.eye); r.autoClear = true;
  }
}
