const LAMP_CONFIG = {
  anchorTop: 0,
  ropeLength: 280,
  cordVisualJoinOffset: 10,
  cordVisualScale: 1.05,
  bulbWidth: 70,
  bulbHeight: 92,
  swingRange: 0.5,
  swingSpeed: 0.9,
  attachXRatio: 0.5,
  attachY: 4,
}

let animationFrameId = 0
let resizeHandler = null

function cleanupLampScene() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = 0
  }

  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
    resizeHandler = null
  }

  const existingLamp = document.getElementById('lamp-overlay')
  if (existingLamp) existingLamp.remove()
}

function createLampOverlay() {
  const lamp = document.createElement('div')
  lamp.id = 'lamp-overlay'
  lamp.className = 'lamp-overlay'
  lamp.innerHTML = `
    <div class="lamp-overlay__darkness"></div>
    <div class="lamp-overlay__group">
      <div class="lamp-overlay__cord"></div>
      <div class="lamp-overlay__bulb">
        <img class="lamp-overlay__bulb-image" src="/img/ampolleta.png" alt="" />
      </div>
    </div>
    <div class="lamp-overlay__glow"></div>
  `
  return lamp
}

export function initSwingingLamp() {
  cleanupLampScene()

  let viewportWidth = window.innerWidth

  const lamp = createLampOverlay()
  document.body.appendChild(lamp)

  const groupEl = lamp.querySelector('.lamp-overlay__group')
  const cordEl = lamp.querySelector('.lamp-overlay__cord')
  const bulbEl = lamp.querySelector('.lamp-overlay__bulb')
  const glowEl = lamp.querySelector('.lamp-overlay__glow')
  if (!groupEl || !cordEl || !bulbEl || !glowEl) return

  const attachX = LAMP_CONFIG.bulbWidth * LAMP_CONFIG.attachXRatio

  resizeHandler = () => {
    viewportWidth = window.innerWidth
  }
  window.addEventListener('resize', resizeHandler)

  const start = performance.now()
  const animate = (now) => {
    const elapsedSeconds = (now - start) * 0.001
    const angle = Math.sin(elapsedSeconds * LAMP_CONFIG.swingSpeed) * LAMP_CONFIG.swingRange
    const angleDeg = (angle * 180) / Math.PI
    const anchorX = viewportWidth * 0.5

    groupEl.style.left = `${anchorX}px`
    groupEl.style.top = `${LAMP_CONFIG.anchorTop}px`
    groupEl.style.transform = `rotate(${angleDeg}deg)`

    const cordVisualLength =
      (LAMP_CONFIG.ropeLength + LAMP_CONFIG.cordVisualJoinOffset) * LAMP_CONFIG.cordVisualScale
    cordEl.style.left = '0px'
    cordEl.style.top = '0px'
    cordEl.style.height = `${cordVisualLength}px`

    bulbEl.style.left = `${-attachX}px`
    bulbEl.style.top = `${LAMP_CONFIG.ropeLength - LAMP_CONFIG.attachY}px`
    bulbEl.style.transformOrigin = `${attachX}px ${LAMP_CONFIG.attachY}px`
    bulbEl.style.transform = 'none'
    bulbEl.style.width = `${LAMP_CONFIG.bulbWidth}px`
    bulbEl.style.height = `${LAMP_CONFIG.bulbHeight}px`

    const bulbRect = bulbEl.getBoundingClientRect()
    const lightX = bulbRect.left + bulbRect.width * 0.5
    const lightY = bulbRect.top + bulbRect.height * 0.5

    lamp.style.setProperty('--light-x', `${lightX}px`)
    lamp.style.setProperty('--light-y', `${lightY}px`)

    glowEl.style.left = `${lightX}px`
    glowEl.style.top = `${lightY}px`
    glowEl.style.transform = 'translate(-50%, -50%)'

    animationFrameId = requestAnimationFrame(animate)
  }

  animationFrameId = requestAnimationFrame(animate)
}
