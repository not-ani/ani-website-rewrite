import * as T from 'three'
import { shot, type SceneName } from './shots'
import { computer, cup, group } from './objects'
import { book, textbook } from './books'
import { laptop } from './enkode'

const { lerp, smoothstep } = T.MathUtils
const pi = Math.PI

export function createScene(canvas: HTMLCanvasElement) {
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 75)
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  const sun = new T.DirectionalLight('#fff9ea', 2.13)
  sun.position.set(-3, 9, 4)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.radius = 12
  sun.shadow.normalBias = 0.013
  Object.assign(sun.shadow.camera, { left: -6, right: 6, bottom: -6, top: 6, far: 24 })
  const rim = new T.DirectionalLight('#fff2df', 1.45)
  rim.position.set(2, 3, -5)
  const floor = new T.Mesh(new T.PlaneGeometry(80, 80), new T.ShadowMaterial({ color: 0x60422e, opacity: 0.085 }))
  floor.rotation.x = -pi / 2
  floor.receiveShadow = true
  scene.add(sun, rim, new T.HemisphereLight('#fbfdff', '#f2d5be', 1.67), floor)

  const stage = canvas.parentElement!
  const desk = group(scene)
  const { face, terminal, projects, extras, mac, website, network, partners } = computer(desk)
  const stack = group(scene)
  const mug = cup(stack)
  const subjects = ['Calculus', 'Algebra', 'Geometry', 'Physics', 'English', 'Biology', 'Chemistry']
  const library = ['#27706c', '#de8a1c', '#6483ae', '#cc5944', '#344963', '#b88015', '#619179']
    .map((color, index) => book(stack, color, subjects[index]).volume)
  const { volume, hinge, tag, cross, question, ocw, tutoring } = textbook(scene)
  const classroom = group(scene)
  let updateLaptop: ReturnType<typeof laptop> | undefined
  let width = 0, height = 0

  return (from: SceneName, to: SceneName, position: number) => {
    if (renderer.getContext().isContextLost()) return false
    const a = shot(from), b = shot(to)
    const t = smoothstep(position, 0, 1)
    const mix = (v: number, w: number) => lerp(v, w, t)
    const flag = (key: Exclude<keyof typeof a, 'camera' | 'stack'>) =>
      mix(Number(!!a[key]), Number(!!b[key]))
    const [span, elevation, orbit, focus] = a.camera.map((n, j) => mix(n, b.camera[j]))
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      width = canvas.clientWidth
      height = canvas.clientHeight
      renderer.setSize(width, height, false)
    }
    camera.aspect = width / height
    const frame = Math.max(span / camera.aspect, span * 0.90)
    const distance = 15
    camera.fov = 360 / pi * Math.atan(frame / (2 * distance))
    camera.position.setFromSphericalCoords(distance, (90 - elevation) * pi / 180, orbit * pi / 180)
    camera.position.y += focus
    camera.lookAt(0, focus, 0)
    camera.updateProjectionMatrix()

    const enter = smoothstep(flag('laptop'), .4, 1)
    classroom.visible = enter > 0
    if (classroom.visible) {
      updateLaptop ??= laptop(classroom)
      classroom.scale.setScalar(enter)
      classroom.rotation.y = (1 - enter) * -.7
      updateLaptop(from, to, t, flag('lid'))
    }

    const computerIn = flag('desk')
    const studyDesk = mix(Number(!!(a.book && a.desk)), Number(!!(b.book && b.desk)))
    desk.visible = computerIn > 0
    desk.position.set((1 - computerIn) * 7.5 - .42 * (1 - studyDesk), 0, 0)
    mac.position.z = -.54 + .55 * (1 - studyDesk)
    extras.visible = studyDesk > 0
    extras.position.z = (1 - studyDesk) * 6
    const reach = flag('network')
    network.visible = reach > .12
    network.scale.setScalar(smoothstep(reach, .12, .4))
    partners.forEach((branch, i) => {
      const start = .38 + i * .13
      branch.scale.setScalar(smoothstep(reach, start, start + .23))
    })
    const code = network.visible ? 0 : flag('code')
    website.visible = flag('site') > .5
    const folders = flag('projects')
    projects.visible = folders > .36
    projects.children.forEach((folder, i) => {
      folder.scale.setScalar(smoothstep(folders, .36 + i * .2, .8 + i * .2))
    })
    face.scale.setScalar(1 - smoothstep(folders, 0, .36))
    face.visible = code <= .01 && !website.visible && !network.visible && !projects.visible
    terminal.children.forEach((row, index) => {
      row.scale.x = smoothstep(code, index / 9, (index + 3) / 9)
      row.visible = row.scale.x > 0
    })

    // Run the same two phases in reverse when the stack gives way to an open book.
    const stackSize = a.open ? b.stack : b.open ? a.stack : 0
    const towardStack = a.open ? position : 1 - position
    const open = stackSize ? 1 - smoothstep(towardStack, 0, .48) : flag('open')
    const spread = flag('scattered')
    const bookX = -2.76 * studyDesk + 1.125 * open - (1 - flag('book')) * 7
    volume.visible = flag('book') > 0
    volume.position.set(bookX, 0, -.13 * studyDesk)
    volume.rotation.y = stackSize
      ? 1.63 * smoothstep(towardStack, .18, .65)
      : mix(a.stack ? 1.63 : 0, b.stack ? 1.63 : 0)
    hinge.rotation.z = pi * open
    const ask = flag('question')
    question.visible = ask > 0
    question.position.y = .4 + (1 - ask) * 1.2
    question.rotation.y = -.16 - .6 * (1 - ask)
    question.scale.setScalar(ask)

    const ticket = flag('ticket')
    const flip = flag('free')
    const freeSide = a.free && !b.ticket ? 1 : flip
    tutoring.visible = ticket > .1 && freeSide < .5
    ocw.visible = !tutoring.visible
    const lifted = mix(Number(from === 'idea'), Number(to === 'idea'))
    tag.visible = ticket > 0
    tag.position.y = .52 + (1 - ticket) * 2 + lifted * 1.3 + flip * .65 + Math.sin(flip * pi) * .68
    tag.position.z = .07 * (1 - lifted)
    tag.rotation.set(.04 + lifted * .74 + flip * .25, .075 - flip * .29, freeSide * pi)
    tag.scale.setScalar(ticket * (.92 + .4 * lifted + .33 * flip))
    cross.scale.x = flag('strike')
    cross.visible = cross.scale.x > .01

    // Keep the mug and books together as the camera moves in on the folders.
    const intro = from === 'desk' && to === 'projects'
    stack.position.set(bookX, 0, -.13 * studyDesk)
    stack.visible = !!(a.stack || b.stack)
    const quantity = intro ? a.stack ?? 0 : mix(a.stack ?? 0, b.stack ?? 0)
    library.forEach((item, index) => {
      if (index >= Math.max(a.stack ?? 0, b.stack ?? 0)) {
        item.visible = false
        return
      }
      // Stagger the arrivals only after the cover is flat.
      const start = stackSize ? .5 + .25 * index / Math.max(1, stackSize - 1) : 0
      const placed = stackSize
        ? smoothstep(towardStack, start, start + .25)
        : smoothstep(quantity, index, index + 1)
      item.visible = placed > 0
      const side = index % 2 ? 1 : -1
      const fanned = spread * (index - 3)
      item.position.set(side * .064 + .47 * fanned, .43 * (index + 1) + 4.2 * (1 - placed) + .17 * spread * index, .34 * spread * side)
      item.rotation.y = 1.55 + Math.sin(index * 2.3) * .18 + fanned * .21
      item.rotation.z = .13 * spread * side
      item.scale.setScalar(.6 + .4 * placed)
    })
    mug.visible = studyDesk > 0
    mug.position.set(-.18, 1.295 + (intro ? 0 : (1 - studyDesk) * 6), 0)
    mug.rotation.y = .17
    renderer.render(scene, camera)

    // Project the lip of the moving mug into the overlay, including mobile top padding.
    stage.classList.toggle('warm', studyDesk > .98)
    if (studyDesk > .98) {
      const lip = mug.localToWorld(new T.Vector3(0, 1.02, 0)).project(camera)
      stage.style.setProperty('--steam-x', `${(1 + lip.x) * width / 2}px`)
      stage.style.setProperty('--steam-y', `${(1 + lip.y) * height / 2}px`)
      stage.style.setProperty('--steam-width', `${Math.min(width, height / .9) * .085}px`)
    }
    return true
  }
}
