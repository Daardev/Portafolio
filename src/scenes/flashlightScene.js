import * as THREE from 'three'

export function initSwingingLamp() {
  const existingCanvas = document.getElementById('lamp-light-canvas')
  const existingLamp = document.getElementById('lamp-overlay')
  if (existingCanvas) existingCanvas.remove()
  if (existingLamp) existingLamp.remove()

  let viewportWidth = window.innerWidth
  let viewportHeight = window.innerHeight

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.domElement.className = 'lamp-light-canvas'
  renderer.domElement.id = 'lamp-light-canvas'
  renderer.domElement.setAttribute('aria-hidden', 'true')
  renderer.domElement.style.position = 'fixed'
  renderer.domElement.style.top = '0px'
  renderer.domElement.style.left = '0px'
  document.body.appendChild(renderer.domElement)

  const lamp = document.createElement('div')
  lamp.id = 'lamp-overlay'
  lamp.className = 'lamp-overlay'
  lamp.style.position = 'fixed'
  lamp.style.top = '0px'
  lamp.style.left = '0px'
  lamp.innerHTML = `
    <div class="lamp-overlay__group">
      <div class="lamp-overlay__cord"></div>
      <div class="lamp-overlay__bulb">
        <img class="lamp-overlay__bulb-image" src="/img/ampolleta.png" alt="" />
      </div>
    </div>
    <div class="lamp-overlay__glow"></div>
  `
  document.body.appendChild(lamp)

  const groupEl = lamp.querySelector('.lamp-overlay__group')
  const cordEl = lamp.querySelector('.lamp-overlay__cord')
  const bulbEl = lamp.querySelector('.lamp-overlay__bulb')
  const glowEl = lamp.querySelector('.lamp-overlay__glow')

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

  const uniforms = {
    u_lightPos: { value: new THREE.Vector2(viewportWidth * 0.5, viewportHeight * 0.5) },
    u_resolution: { value: new THREE.Vector2(viewportWidth, viewportHeight) },
    u_radius: { value: 170.0 },
    u_softness: { value: 400.0 },
    u_darkness: { value: 0.98 },
  }

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms,
    vertexShader: `
      void main() {
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec2 u_lightPos;
      uniform vec2 u_resolution;
      uniform float u_radius;
      uniform float u_softness;
      uniform float u_darkness;

      float hash21(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 p = gl_FragCoord.xy / u_resolution;
        vec2 light = u_lightPos / u_resolution;
        vec2 delta = p - light;
        delta.x *= u_resolution.x / u_resolution.y;
        float dist = length(delta) * u_resolution.y;
        float core = exp(-pow(dist / u_radius, 2.0) * 2.0);
        float haloA = exp(-pow(dist / (u_radius + u_softness * 0.85), 2.0) * 1.15);
        float intensity = clamp(core * 1.28 + haloA * 0.92, 0.0, 1.0);

        float alpha = u_darkness - intensity * 1.2;
        float dither = (hash21(gl_FragCoord.xy) - 0.5) * 0.008;
        alpha += dither;
        vec3 tint = vec3(0.02, 0.02, 0.02);
        gl_FragColor = vec4(tint, clamp(alpha, 0.0, 0.98));
      }
    `,
  })

  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material))

  const anchorTop = 8
  const ropeLength = 280
  const cordVisualJoinOffset = 10
  const cordVisualScale = 1.05
  const bulbWidth = 70
  const bulbHeight = 92
  const swingRange = 0.5
  const swingSpeed = 0.9

  const attachX = bulbWidth * 0.5
  const attachY = 4

  const onResize = () => {
    viewportWidth = window.innerWidth
    viewportHeight = window.innerHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(viewportWidth, viewportHeight)
    const dpr = renderer.getPixelRatio()
    uniforms.u_resolution.value.set(viewportWidth * dpr, viewportHeight * dpr)
  }

  window.addEventListener('resize', onResize)
  window.addEventListener(
    'scroll',
    () => {
      renderer.domElement.style.top = '0px'
      renderer.domElement.style.left = '0px'
      lamp.style.top = '0px'
      lamp.style.left = '0px'
    },
    { passive: true }
  )

  const clock = new THREE.Clock()
  renderer.setAnimationLoop(() => {
    const t = clock.getElapsedTime()
    const angle = Math.sin(t * swingSpeed) * swingRange
    const angleDeg = THREE.MathUtils.radToDeg(angle)

    const anchorX = viewportWidth * 0.5
    const ropeEndX = anchorX + Math.sin(angle) * ropeLength
    const ropeEndY = anchorTop + Math.cos(angle) * ropeLength

    let lightX = ropeEndX
    let lightY = ropeEndY + bulbHeight * 0.5

    if (groupEl && cordEl && bulbEl && glowEl) {
      groupEl.style.left = `${anchorX}px`
      groupEl.style.top = `${anchorTop}px`
      groupEl.style.transform = `rotate(${angleDeg}deg)`

      cordEl.style.left = '0px'
      cordEl.style.top = '0px'
      const cordVisualLength = (ropeLength + cordVisualJoinOffset) * cordVisualScale
      cordEl.style.height = `${cordVisualLength}px`

      bulbEl.style.left = `${-attachX}px`
      bulbEl.style.top = `${ropeLength - attachY}px`
      bulbEl.style.transformOrigin = `${attachX}px ${attachY}px`
      bulbEl.style.transform = 'none'
      bulbEl.style.width = `${bulbWidth}px`
      bulbEl.style.height = `${bulbHeight}px`

      // Use rendered DOM position to keep light perfectly synced with the bulb.
      const bulbRect = bulbEl.getBoundingClientRect()
      lightX = bulbRect.left + bulbRect.width * 0.5
      lightY = bulbRect.top + bulbRect.height * 0.5

      glowEl.style.left = `${lightX}px`
      glowEl.style.top = `${lightY}px`
      glowEl.style.transform = 'translate(-50%, -50%)'
    }

    const dpr = renderer.getPixelRatio()
    uniforms.u_resolution.value.set(viewportWidth * dpr, viewportHeight * dpr)
    uniforms.u_lightPos.value.set(lightX * dpr, (viewportHeight - lightY) * dpr)

    renderer.render(scene, camera)
  })
}
