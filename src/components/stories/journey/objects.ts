import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

type Point = [number, number, number]
type Paint = string | T.Material
export const orange = '#fa641f'
const ivory = '#fff1d7'
const dark = '#393637'

export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent.add(g)
  g.position.set(x, y, z)
  return g
}

const materials = new Map<string, T.MeshStandardMaterial>()
function mesh(parent: T.Object3D, shape: T.BufferGeometry, point: Point, paint: Paint) {
  if (typeof paint === 'string') {
    if (!materials.has(paint)) materials.set(paint, new T.MeshStandardMaterial({ color: paint }))
    paint = materials.get(paint)!
  }
  const obj = new T.Mesh(shape, paint)
  obj.position.set(...point)
  obj.castShadow = obj.receiveShadow = true
  parent.add(obj)
  return obj
}

export function box(parent: T.Object3D, size: Point, point: Point, paint: Paint, radius = 0.04) {
  return mesh(parent, new RoundedBoxGeometry(...size, radius > 0.08 ? 4 : 1, radius), point, paint)
}

export function texture(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d')!)
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  return map
}

export function label(parent: T.Object3D, width: number, height: number, point: Point, map: T.Texture) {
  const material = new T.MeshStandardMaterial({ map, transparent: true, depthWrite: false })
  const obj = mesh(parent, new T.PlaneGeometry(width, height), point, material)
  obj.castShadow = false
  return obj
}

function wire(parent: T.Object3D, points: Point[], radius = 0.028, paint = '#968777') {
  const path = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)))
  mesh(parent, new T.TubeGeometry(path, 48, radius, 8), [0, 0, 0], paint)
}

const shadow = texture(128, 128, c => {
  const gradient = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, '#512d17aa')
  gradient.addColorStop(0.48, '#61382255')
  gradient.addColorStop(1, '#65452b00')
  c.fillStyle = gradient
  c.fillRect(0, 0, 128, 128)
})

export function contact(parent: T.Object3D, width: number, depth: number, x = 0, z = 0) {
  const shade = new T.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false })
  const patch = mesh(parent, new T.PlaneGeometry(width, depth), [x, 0.003, z], shade)
  patch.castShadow = patch.receiveShadow = false
  patch.rotation.x = -Math.PI / 2
  return patch
}

export function computer(parent: T.Object3D) {
  const mac = group(parent, 0.42, 0, -0.54)
  const back = group(mac)
  const front = group(mac)
  contact(mac, 5.3, 4.1)
  box(mac, [2.88, 0.25, 2.05], [0, 0.14, 0], '#a89c84', 0.1)
  box(back, [3.07, 3.71, 2.18], [0, 2.04, -0.09], '#e0d1b5', 0.23)
  box(front, [3.18, 3.79, 0.58], [0, 2.02, 0.94], ivory, 0.18)
  for (let i = 0; i < 10; i++) {
    box(back, [0.012, 0.45, 0.065], [1.538, 3.32, -0.84 + i * 0.14], '#897868')
  }

  // A recessed bezel frames the screen. Rounded layers give the glass a soft edge.
  box(front, [2.74, 2.32, 0.35], [0, 2.43, 1.092], '#beaf96', 0.17)
  box(front, [2.61, 2.18, 0.36], [0, 2.43, 1.119], '#6f6559', 0.18)
  box(front, [2.52, 2.09, 0.42], [0, 2.43, 1.14],
    new T.MeshStandardMaterial({ color: '#182930', roughness: 0.31 }), 0.21)

  const face = group(front, 0, 2.42, 1.358)
  const glow = new T.MeshBasicMaterial({ color: '#fff1bd' })
  for (const x of [-0.36, 0.36]) box(face, [0.115, 0.29, 0.02], [x, 0.19, 0], glow)
  for (const [x, y, w] of [[0, -0.4, 0.7], [-0.4, -0.29, 0.13], [0.4, -0.29, 0.13],
    [-0.51, -0.18, 0.12], [0.51, -0.18, 0.12]]) {
    box(face, [w, 0.12, 0.02], [x, y, 0], glow)
  }
  const terminal = group(front, 0, 2.43, 1.36)
  const lines = ['#ef8655', '#b5d8c6', '#fff1bd', '#b5d8c6', '#ef8655', '#fff1bd', '#ef8655']
  lines.forEach((color, i) => {
    const line = group(terminal, -1.02 + [0, 0.2, 0.4, 0.4, 0.2, 0.2, 0][i], 0.68 - i * 0.22)
    const w = [1.6, 1.24, 0.99, 1.35, 0.8, 1.5, 0.55][i]
    box(line, [w, 0.085, 0.02], [w / 2, 0, 0], new T.MeshBasicMaterial({ color }))
  })
  box(front, [1.19, 0.105, 0.06], [0.62, 0.73, 1.224], dark)
  box(front, [0.15, 0.045, 0.055], [1.118, 0.53, 1.227], orange)
  box(front, [0.3, 0.3, 0.05], [-1.05, 0.71, 1.23], orange)
  const note = group(front, 1.18, 3.48, 1.41)
  note.rotation.z = -0.15
  note.rotation.x = -0.14
  box(note, [0.71, 0.71, 0.02], [0, 0, 0], '#ff9a33')
  for (let i = 0; i < 3; i++) {
    box(note, [i === 2 ? 0.22 : 0.46, 0.017, 0.01],
      [i === 2 ? -0.12 : 0, 0.13 - i * 0.12, 0.012], '#964618')
  }

  const projects = group(front, 0, 2.43, 1.37)
  for (const [i, title] of ['OCW', 'Enkode'].entries()) {
    const folder = group(projects, (i - .5) * 1.07, .06)
    const color = new T.MeshBasicMaterial({ color: i ? '#81d7bb' : '#ff9955' })
    box(folder, [.77, .49, .03], [0, .05, 0], color)
    box(folder, [.33, .12, .03], [-.22, .31, 0], color)
    label(folder, 1, .28, [0, -.47, .01], texture(300, 84, c => {
      c.textAlign = 'center'
      c.fillStyle = ivory
      c.font = 'bold 68px monospace'
      c.fillText(title, 150, 66)
    }))
  }
  const website = label(front, 2.12, 1.64, [0,2.43,1.37], texture(640, 490, c => {
    c.fillStyle = '#ff8742'
    c.fillRect(20, 30, 600, 72)
    c.fillStyle = '#17272b'
    c.font = 'bold 42px monospace'
    c.fillText('OCW', 39, 82)
    c.fillStyle = '#fff6df'
    c.font = 'bold 54px Georgia'
    c.fillText('Precalculus', 32, 181)
    c.font = '33px monospace'
    ;['01  Functions', '02  Polynomials', '03  Trigonometry'].forEach((title, i) => {
      c.fillStyle = i === 0 ? '#a6f4cf' : '#fff6df'
      c.fillText(title, 34, 262 + i * 76)
      c.fillText('→', 555, 262 + i * 76)
    })
  }))
  const network = group(front, 0, 2.43, 1.37)
  const school = texture(144, 144, c => {
    const rows = [
      '      oooo  ',
      '      ooo   ',
      '     oo     ',
      '    oooo    ',
      '   oooooo   ',
      '  oooooooo  ',
      ' oooooooooo ',
      '  ########  ',
      '  # #  # #  ',
      '  # #  # #  ',
      '  ###  ###  ',
      ' ########## ',
    ]
    rows.forEach((row, y) => [...row].forEach((pixel, x) => {
      if (pixel === ' ') return
      c.fillStyle = pixel === 'o' ? '#ff8742' : ivory
      c.fillRect(x * 12, y * 12, 12, 12)
    }))
  })
  label(network, .66, .66, [0, 0, 0], school)
  const partners = [[-.79, .55], [.79, .55], [-.79, -.55], [.79, -.55]].map(([x, y]) => {
    const branch = group(network)
    label(branch, .49, .49, [x, y, 0], school)
    for (const t of [.43, .57, .71]) {
      box(branch, [.047, .047, .01], [x * t, y * t, 0], '#8decc4')
    }
    return branch
  })
  const extras = group(parent)
  const keys = group(extras, 0.13, 0, 1.78)
  contact(keys, 5.7, 1.95)
  box(keys, [3.86, 0.19, 1.37], [0, 0.11, 0], '#e5d6bb', 0.09)
  box(keys, [3.63, 0.035, 1.15], [0, 0.204, 0], '#887860')
  for (let row = 0; row < 4; row++) {
    for (let i = 0; i < 13; i++) {
      if (row === 3 && i > 3 && i < 10) continue
      const space = row === 3 && i === 3
      const color = (i === 0 && row === 0) || (row === 2 && i === 12) ? orange :
        (i === 0 || i === 12 || (row === 3 && !space)) ? '#bcae96' : ivory
      box(keys, [space ? 1.875 : 0.239, 0.146, 0.231],
        [space ? 0 : (i - 6) * 0.274, 0.265, (row - 1.5) * 0.275], color, 0.034)
    }
  }
  wire(extras, [[-1.46, 0.12, 1.25], [-1.65, 0.05, 0.98], [-1.46, 0.048, 0.65], [-0.94, 0.048, 0.28]])
  const mouse = group(extras, 2.61, 0, 1.33)
  mouse.rotation.y = -0.09
  contact(mouse, 1.3, 1.5)
  box(mouse, [0.72, 0.32, 1.03], [0, 0.17, 0], ivory, 0.15)
  box(mouse, [0.54, 0.075, 0.32], [0, 0.324, -0.2], '#bfb098')
  wire(extras, [[2.64, 0.14, 0.91], [2.97, 0.06, 0.36], [3.31, 0.04, -0.08],
    [3.12, 0.04, -0.63], [2.37, 0.04, -0.8], [1.6, 0.075, -0.71]])
  return { face, terminal, projects, website, network, partners, extras, mac }
}

export function cup(parent: T.Object3D) {
  const mug = group(parent)
  const glaze = new T.MeshStandardMaterial({ color: orange, roughness: 0.35 })
  const profile = [[0, 0], [0.45, 0], [0.50, 0.03], [0.54, 0.12], [0.56, 1.02],
    [0.54, 1.045], [0.49, 1.045], [0.48, 1.02], [0.47, 0.1], [0, 0.1]]
  mesh(mug, new T.LatheGeometry(profile.map(([x, y]) => new T.Vector2(x, y)), 48), [0, 0, 0], glaze)
  mesh(mug, new T.CylinderGeometry(0.485, 0.485, 0.02, 48), [0, 0.934, 0], '#442112')
  mesh(mug, new T.TorusGeometry(0.32, 0.096, 16, 32), [-0.57, 0.52, 0], glaze)
  contact(mug, 1.65, 1.6)
  return mug
}
