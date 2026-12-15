import type { SceneName } from './shots'
import type { createScene } from './scene'

const canvas = document.querySelector<HTMLCanvasElement>('.journey canvas')!
const poster = document.querySelector<HTMLImageElement>('.stage img')!
const desk = poster.src
const loadScene = document.querySelector<HTMLButtonElement>('.load-scene')!
const controls = document.querySelector<HTMLElement>('.controls')!
const previous = controls.querySelector<HTMLButtonElement>('.prev')!
const next = controls.querySelector<HTMLButtonElement>('.next')!
const cue = controls.querySelector<HTMLElement>('.cue')!
const counter = controls.querySelector<HTMLElement>('.current')!
const total = controls.querySelector<HTMLElement>('.total')!
const marks = controls.querySelectorAll('i')
const firstStory = document.querySelector<HTMLElement>('[data-story]')?.dataset.story
const stops = Array.from(document.querySelectorAll<HTMLElement>('.passage'), (el) => ({
  el,
  scene: el.dataset.scene as SceneName,
  story: el.parentElement?.dataset.story ?? firstStory,
  top: 0, center: 0
}))
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const count = (n: number) => String(n).padStart(2, '0')
let draw: ReturnType<typeof createScene> | undefined
let current = -1
let frame = 0
let previousPose = -1

let posterStory: string | undefined
function showPoster() {
  const story = stops[current].el.parentElement?.dataset.story ?? 'intro'
  if (story === posterStory) return
  posterStory = story
  poster.src = poster.dataset[story] ?? desk
}
poster.addEventListener('error', () => {
  if (poster.src !== desk) poster.src = desk
})

function select(index: number) {
  current = index
  const stop = stops[index]
  if (!canvas.classList.contains('ready')) showPoster()
  const first = index === 0
  const last = index === stops.length - 1
  const nextStory = !last && stops[index + 1].story !== stop.story
  previous.hidden = first
  cue.textContent = first ? 'Scroll to read' : last ? 'Start over' : nextStory ? 'Next story' : ''
  next.setAttribute('aria-label', first ? 'Read the first story' : last ? 'Start over' : nextStory ? 'Next story' : 'Next passage')
  next.querySelector('svg')!.style.transform = last ? 'rotate(180deg)' : ''
  const start = stops.findIndex(s => s.story === stop.story)
  counter.textContent = count(index - start + 1)
  total.textContent = count(stops.filter(s => s.story === stop.story).length)
  marks.forEach((mark, i) => {
    mark.hidden = stops[i].story !== stop.story
    mark.classList.toggle('on', i <= index)
    mark.classList.toggle('active', i === index)
  })
  document.querySelector('.passage[data-active]')?.removeAttribute('data-active')
  stop.el.setAttribute('data-active', '')
  document.documentElement.dataset.theme = stop.el.dataset.tone || ''
}

// Keep the text in normal document flow. Only the illustration eases into
// its resting pose when the reader pauses between two passages.
let pose = 0
let destination = 0
let lastFrame = 0
let settleTimer: number

function render(now: number) {
  frame = 0
  if (!draw) return
  const elapsed = now - lastFrame
  lastFrame = now
  const remaining = destination - pose
  if (motion.matches || Math.abs(remaining) > 1 || Math.abs(remaining) < .004) {
    pose = destination
  } else {
    pose += remaining * (1 - Math.exp(-elapsed / 55))
    schedule()
  }
  if (pose === previousPose) return
  const i = Math.floor(pose)
  try {
    if (!draw(stops[i].scene, (stops[i + 1] ?? stops[i]).scene, pose - i)) return
  } catch {
    fallback()
    return
  }
  canvas.classList.add('ready')
  previousPose = pose
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(render)
}

function followScroll() {
  const y = window.scrollY
  const i = stops.reduce((index, stop, n) => stop.center <= y ? n : index, 0)
  const a = stops[i], b = stops[i + 1]
  const offset = b ? Math.max(0, (y - a.center) / (b.center - a.center)) : 0
  const active = Math.round(i + offset)
  if (active !== current) select(active)
  const phase = Math.min(1, Math.max(0, (offset - .18) / .64))
  destination = motion.matches ? active : i + phase
  window.clearTimeout(settleTimer)
  if (destination !== active) {
    settleTimer = window.setTimeout(() => {
      destination = current
      schedule()
    }, 120)
  }
  schedule()
}

function measure() {
  const manuscript = document.querySelector<HTMLElement>('.manuscript')!
  const style = getComputedStyle(manuscript)
  const top = parseFloat(style.paddingTop)
  const bottom = parseFloat(style.paddingBottom)
  const available = window.innerHeight - top - bottom
  for (const stop of stops) {
    const rect = stop.el.getBoundingClientRect()
    stop.top = rect.top + window.scrollY - top
    stop.center = stop.top + (rect.height - available) / 2
  }
  previousPose = -1
  followScroll()
}

function go(index: number) {
  if (!stops[index]) return
  const instant = motion.matches || Math.abs(index - current) > 1
  window.scrollTo({ top: stops[index].top, behavior: instant ? 'instant' : 'smooth' })
}

previous.addEventListener('click', () => go(current - 1))
next.addEventListener('click', () => go((current + 1) % stops.length))
window.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector(':popover-open')) return
  if (e.key === 'ArrowLeft') go(current - 1)
  if (e.key === 'ArrowRight') go(current + 1)
})
const observer = new ResizeObserver(measure)
for (const { el } of stops) observer.observe(el)
observer.observe(canvas)
window.addEventListener('scroll', followScroll, { passive: true })
window.addEventListener('resize', measure)
window.addEventListener('pageshow', measure)
motion.addEventListener('change', measure)
measure()
controls.hidden = false

function fallback() {
  draw = undefined
  canvas.classList.remove('ready')
  showPoster()
  loadScene.textContent = 'Retry 3D'
  loadScene.hidden = false
  loadScene.onclick = () => location.reload()
}

async function enableScene() {
  loadScene.hidden = true
  try {
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
    if (!context) return
    const { createScene } = await import('./scene')
    if (context.isContextLost()) return fallback()
    draw = createScene(canvas)
    canvas.addEventListener('webglcontextlost', () => {
      canvas.classList.remove('ready')
      showPoster()
    })
    canvas.addEventListener('webglcontextrestored', measure)
    measure()
  } catch {
    fallback()
  }
}

const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
const limited = connection?.saveData || ['slow-2g', '2g'].includes(connection?.effectiveType ?? '')
if (limited && !location.pathname.startsWith('/stories/3d')) {
  loadScene.hidden = false
  loadScene.onclick = () => {
    loadScene.closest('nav')?.hidePopover()
    void enableScene()
  }
} else {
  void enableScene()
}
