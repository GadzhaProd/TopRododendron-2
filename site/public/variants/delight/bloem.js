// A flower truss that opens: the real cut-out photo of a variety, folded into a ball and unfolded from its heart outwards.
// The petals do not open all at once (a slow wave round the truss), and the last frame is the photo itself, untouched.
// WebGL2, no library; it draws only while something moves. Without WebGL2 the pictures under the canvas stay as they are.
(() => {
  const VERT = `#version 300 es
  in vec2 a; uniform vec2 uView; uniform vec4 uBox; uniform float uTilt; out vec2 p;
  void main() {
    p = a * 1.3;
    float c = cos(uTilt), s = sin(uTilt);
    vec2 d = p * uBox.zw; d = vec2(d.x * c - d.y * s, d.x * s + d.y * c);
    vec2 px = uBox.xy + d;
    gl_Position = vec4(px.x / uView.x * 2. - 1., 1. - px.y / uView.y * 2., 0., 1.);
  }`;
  const FRAG = `#version 300 es
  precision highp float;
  in vec2 p; out vec4 o; uniform sampler2D uTex; uniform float uOpen, uSeed, uShade; uniform vec3 uCast;
  void main() {
    vec2 at = p - vec2(0., uShade * .05);
    float r = length(at), t = atan(at.y, at.x);
    // each side of the truss has its own moment
    float wave = .5 + .24 * sin(t * 4. + uSeed) + .22 * sin(t * 7. - uSeed * 1.7);
    float k = smoothstep(0., 1., clamp(uOpen * 1.34 - .34 * wave, 0., 1.));
    float R = mix(.4, 1., k), q = r / R;
    // the heart keeps its size, the outer petals come out from under it
    float from = mix(q * R * mix(1.15, 1., k), q, smoothstep(0., 1., min(q, 1.)));
    float turn = t + (1. - k) * .55 * (1. - .55 * min(q, 1.));
    vec2 uv = .5 + .5 * from * vec2(cos(turn), sin(turn));
    if (uShade > .5) {
      // the soft shadow on what stands behind; past the edge of the picture it runs out
      float a = 0.;
      for (int i = 0; i < 7; i++) {
        float g = float(i) * 2.4;
        vec2 u = uv + .075 * sqrt((float(i) + .5) / 7.) * vec2(cos(g), sin(g));
        a += textureLod(uTex, clamp(u, 0., 1.), 2.5).a * (1. - smoothstep(0., .03, length(max(abs(u - .5) - .5, 0.))));
      }
      a *= .24 / 7.;
      o = vec4(uCast * a, a);
      return;
    }
    // read first, cut off after: a lookup behind a branch draws stray lines along the picture's edge in Safari
    vec4 c = texture(uTex, uv);
    vec2 in01 = step(vec2(0.), uv) * step(uv, vec2(1.));
    c *= in01.x * in01.y;
    vec3 rgb = c.a > 0. ? c.rgb / c.a : c.rgb;
    // still folded: deeper of colour, and its shaded side warm (a white truss has pink buds), never grey
    rgb = mix(pow(rgb, vec3(1.3)) * (1. - vec3(.2, .4, .34) * smoothstep(.3, 1., q)), rgb, k);
    o = vec4(rgb * c.a, c.a);
  }`;

  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  /** items: { src, x, y, w, ratio (height / width), tilt }, in CSS px of the canvas; `x`, `y` is the middle of the open truss */
  window.Bloem = async function Bloem(canvas, items, { speed = 4.4, close = 8 } = {}) {
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    const shader = (type, text) => { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    const u = n => gl.getUniformLocation(prog, n);
    const at = { view: u('uView'), box: u('uBox'), tilt: u('uTilt'), open: u('uOpen'), seed: u('uSeed'), shade: u('uShade'), cast: u('uCast') };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, 'a');
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform3f(at.cast, 0.2, 0.13, 0.16);

    const flowers = await Promise.all(items.map(async (item, i) => {
      const img = await load(item.src);
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return { ...item, tex, seed: 1.3 + i * 2.1, now: 0, v: 0, to: 0, wait: 0 };
    }));

    let w = 0, h = 0, frame = 0, last = 0, onRest = null;
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(at.view, w, h);
      for (const f of flowers) {
        if (f.now < 0.002) continue;
        const half = f.w / 2, tall = half * f.ratio;
        // a closed ball comes up from behind the edge and stays on it; while it opens it grows up to its place
        const bud = h + tall * (0.5 - 0.72 * smooth(0, 0.42, f.now));
        const y = bud + (f.y - bud) * smooth(0.22, 1, f.now);
        gl.bindTexture(gl.TEXTURE_2D, f.tex);
        gl.uniform4f(at.box, f.x, y, half, tall);
        gl.uniform1f(at.tilt, (f.tilt || 0) * Math.PI / 180);
        gl.uniform1f(at.open, smooth(0.2, 1, f.now));
        gl.uniform1f(at.seed, f.seed);
        gl.uniform1f(at.shade, 1);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.uniform1f(at.shade, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
    const step = time => {
      const dt = Math.min(0.034, (time - last) / 1000 || 0.016);
      last = time;
      let busy = false;
      for (const f of flowers) {
        if (f.wait > 0) { f.wait -= dt; busy = true; continue; }
        // a critically damped spring: it can turn round half-way without a jump, and it never overshoots
        const s = f.to > f.now ? speed : close;
        f.v += (s * s * (f.to - f.now) - 2 * s * f.v) * dt;
        f.now += f.v * dt;
        if (Math.abs(f.to - f.now) < 0.0015 && Math.abs(f.v) < 0.01) { f.now = f.to; f.v = 0; } else busy = true;
      }
      draw();
      frame = busy ? requestAnimationFrame(step) : 0;
      if (!busy && onRest) onRest();
    };
    const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } };
    const size = () => {
      const box = canvas.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      w = box.width; h = box.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      draw();
    };
    size();
    return {
      flowers, draw, size,
      /** open (1) or close (0) one truss, after `wait` seconds */
      set(i, to, wait = 0) { const f = flowers[i]; if (f.to === to) return; f.to = to; f.wait = wait; wake(); },
      /** without motion: at once */
      jump(values) { flowers.forEach((f, i) => { f.now = f.to = values[i]; f.v = 0; f.wait = 0; }); draw(); },
      place(items) { items.forEach((it, i) => Object.assign(flowers[i], it)); size(); },
      rest(fn) { onRest = fn; },
    };
  };
})();
