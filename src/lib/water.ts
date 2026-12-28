import * as THREE from 'three'

/**
 * Piscina vista de cima.
 * 1. Uma simulação de ondas roda na GPU, numa textura pequena (altura em R, velocidade em G).
 * 2. O shader final usa a inclinação dessa superfície para distorcer o fundo da piscina,
 *    onde o nome do parque está pintado.
 */
const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

const simulation = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D state;
  uniform vec2 texel;
  uniform vec4 drop;      // xy em uv, z raio, w força
  uniform float aspect;
  uniform float advance;  // 1 = passo da simulação, 0 = só pinta a gota
  void main() {
    vec2 s = texture2D(state, vUv).rg;
    if (advance > 0.5) {
      float avg = 0.25 * (
        texture2D(state, vUv + vec2(texel.x, 0.0)).r + texture2D(state, vUv - vec2(texel.x, 0.0)).r +
        texture2D(state, vUv + vec2(0.0, texel.y)).r + texture2D(state, vUv - vec2(0.0, texel.y)).r);
      s.g = (s.g + (avg - s.r) * 1.7) * 0.986;
      s.r = (s.r + s.g) * 0.998;
    }
    float d = length((vUv - drop.xy) * vec2(aspect, 1.0)) / max(drop.z, 0.0001);
    s.r += drop.w * smoothstep(1.0, 0.0, d);
    gl_FragColor = vec4(clamp(s, -2.0, 2.0), 0.0, 1.0);
  }
`

const surface = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D state;
  uniform sampler2D ground;
  uniform vec2 texel;
  uniform float aspect;
  uniform float time;

  // cáusticas: a rede de luz no fundo da piscina
  float caustic(vec2 p, float t) {
    p = mod(p * 6.28318, 6.28318) - 250.0;
    vec2 i = p;
    float c = 1.0;
    for (int n = 0; n < 4; n++) {
      float k = t * (1.0 - 3.5 / float(n + 1));
      i = p + vec2(cos(k - i.x) + sin(k + i.y), sin(k - i.y) + cos(k + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + k) / 0.005), p.y / (cos(i.y + k) / 0.005)));
    }
    c = 1.17 - pow(c / 4.0, 1.4);
    return pow(abs(c), 8.0);
  }

  void main() {
    vec2 p = vUv * vec2(aspect, 1.0);
    vec2 slope = vec2(
      texture2D(state, vUv + vec2(texel.x, 0.0)).r - texture2D(state, vUv - vec2(texel.x, 0.0)).r,
      texture2D(state, vUv + vec2(0.0, texel.y)).r - texture2D(state, vUv - vec2(0.0, texel.y)).r);

    // balanço permanente, para a água nunca parecer vidro
    vec2 sway = vec2(
      cos(p.x * 9.0 + time * 1.1 + sin(p.y * 5.0 + time * 0.6)),
      cos(p.y * 11.0 - time * 0.9 + sin(p.x * 6.0 - time * 0.7))) * 0.028;
    vec2 n = slope + sway;

    vec3 color = texture2D(ground, clamp(vUv - n * vec2(0.10 / aspect, 0.10), 0.001, 0.999)).rgb;
    float light = clamp(caustic(p * 0.85 + n * 0.12, time * 0.45 + 20.0), 0.0, 1.0);
    color += vec3(0.75, 0.95, 1.0) * light * 0.34;

    float facing = dot(normalize(vec3(-slope * 5.0, 1.0)), normalize(vec3(-0.45, 0.55, 0.9)));
    float rest = 0.7845;
    color += vec3(1.0, 0.98, 0.9) * smoothstep(0.90, 1.0, facing) * 0.55;
    color *= 1.0 + clamp(facing - rest, -0.35, 0.2) * 0.7;
    gl_FragColor = vec4(color, 1.0);
  }
`

function paintGround(canvas: HTMLCanvasElement, w: number, h: number, ratio: number, lines: string[], compact: boolean) {
  canvas.width = Math.round(w * ratio)
  canvas.height = Math.round(h * ratio)
  const c = canvas.getContext('2d')!
  c.scale(ratio, ratio)
  const base = c.createLinearGradient(0, 0, 0, h)
  base.addColorStop(0, '#4fd0f4')
  base.addColorStop(1, '#22b0e6')
  c.fillStyle = base
  c.fillRect(0, 0, w, h)

  // azulejos com pequenas variações de tom
  const tile = w < 700 ? 26 : 38
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let y = 0; y < h; y += tile)
    for (let x = 0; x < w; x += tile) {
      const r = random()
      c.fillStyle = r > 0.5 ? `rgba(255,255,255,${(r - 0.5) * 0.2})` : `rgba(1,62,127,${(0.5 - r) * 0.16})`
      c.fillRect(x, y, tile - 1.5, tile - 1.5)
    }

  // o nome, pintado no fundo
  c.font = '100px "Bagel Fat One"'
  const widest = Math.max(...lines.map((line) => c.measureText(line).width))
  const size = Math.min(((w * 0.9) / widest) * 100, h * (compact ? 0.21 : 0.36))
  c.font = `${size}px "Bagel Fat One"`
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#013e7f'
  const middle = h * (compact ? (w < 700 ? 0.25 : 0.285) : w < 700 ? 0.38 : 0.43)
  lines.forEach((line, i) => c.fillText(line, w / 2, middle + (i - 0.5) * size * 0.88))
}

export type Water = {
  /** Perturba a superfície. Posição e raio em pixels do canvas. */
  drop: (x: number, y: number, radius: number, strength: number) => void
  dispose: () => void
}

export function createWater(canvas: HTMLCanvasElement, still: boolean, lines: string[], compact: boolean): Water {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  const camera = new THREE.Camera()
  const scene = new THREE.Scene()
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
  quad.frustumCulled = false
  scene.add(quad)

  const makeTarget = () =>
    new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false })
  let front = makeTarget()
  let back = makeTarget()

  const groundCanvas = document.createElement('canvas')
  let ground = new THREE.CanvasTexture(groundCanvas)
  const texel = new THREE.Vector2()

  const simulate = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: simulation,
    uniforms: {
      state: { value: null },
      texel: { value: texel },
      drop: { value: new THREE.Vector4() },
      aspect: { value: 1 },
      advance: { value: 1 },
    },
  })
  const shade = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: surface,
    uniforms: {
      state: { value: null },
      ground: { value: ground },
      texel: { value: texel },
      aspect: { value: 1 },
      time: { value: 0 },
    },
  })

  let width = 0
  let height = 0
  let drops: [number, number, number, number][] = []

  const pass = (advance: number, drop?: [number, number, number, number]) => {
    simulate.uniforms.state.value = front.texture
    simulate.uniforms.advance.value = advance
    if (drop) simulate.uniforms.drop.value.set(...drop)
    else simulate.uniforms.drop.value.set(0, 0, 1, 0)
    quad.material = simulate
    renderer.setRenderTarget(back)
    renderer.render(scene, camera)
    ;[front, back] = [back, front]
  }

  const present = () => {
    shade.uniforms.state.value = front.texture
    quad.material = shade
    renderer.setRenderTarget(null)
    renderer.render(scene, camera)
  }

  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h || (w === width && h === height)) return
    width = w
    height = h
    const ratio = Math.min(devicePixelRatio, w < 700 ? 1.5 : 1.75)
    renderer.setPixelRatio(ratio)
    renderer.setSize(w, h, false)
    // simulação em baixa resolução: barata e com ondas do tamanho certo
    const cell = w < 700 ? 3 : 5
    const sw = Math.round(w / cell)
    const sh = Math.round(h / cell)
    texel.set(1 / sw, 1 / sh)
    for (const target of [front, back]) {
      target.setSize(sw, sh)
      renderer.setRenderTarget(target)
      renderer.clear()
    }
    simulate.uniforms.aspect.value = shade.uniforms.aspect.value = w / h
    paintGround(groundCanvas, w, h, ratio, lines, compact)
    // o tamanho de uma textura já enviada é fixo, então criamos outra
    ground.dispose()
    ground = new THREE.CanvasTexture(groundCanvas)
    ground.generateMipmaps = false
    ground.minFilter = THREE.LinearFilter
    shade.uniforms.ground.value = ground
    if (still) present()
  }

  let last = 0
  let debt = 0
  const frame = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now
    // passo fixo de 60 Hz: a onda tem a mesma velocidade em telas de 60 ou 144 Hz
    debt += delta * 60
    for (const drop of drops) pass(0, drop)
    drops = []
    for (; debt >= 1; debt--) pass(1)
    shade.uniforms.time.value += delta
    present()
  }

  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting && !still ? frame : null)
  })
  io.observe(canvas)
  present()

  return {
    drop(x, y, radius, strength) {
      if (!still && drops.length < 24) drops.push([x / width, 1 - y / height, radius / height, strength])
    },
    dispose() {
      ro.disconnect()
      io.disconnect()
      renderer.setAnimationLoop(null)
      front.dispose()
      back.dispose()
      ground.dispose()
      simulate.dispose()
      shade.dispose()
      quad.geometry.dispose()
      renderer.dispose()
    },
  }
}
