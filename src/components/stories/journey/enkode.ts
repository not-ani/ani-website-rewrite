import * as T from 'three'
import { box, contact, group, label, orange, texture } from './objects'
import type { SceneName } from './shots'

const { smoothstep, lerp } = T.MathUtils
const cream = '#fff0cf'
const mint = '#8aefc3'
const coral = '#ff8b59'
const ink = '#182e35'
const teal = '#358e82'
const pi = Math.PI

function keyboard(body: T.Group) {
  contact(body, 6.3, 4.8)
  box(body, [4.36, .16, 2.98], [0, .09, 0], '#205859', .08)
  box(body, [4.42, .24, 3], [0, .2, 0], teal, .11)
  box(body, [4.07, .04, 1.65], [0, .32, -.31], ink)
  const keys = group(body, 0, .37, -.31)
  const rows = ['1234567890-+', 'QWERTYUIOP[]', 'ASDFGHJKL↵', '↑ZXCVBNM,.↑', '⌘          ◀']
  for (const [r, row] of rows.entries()) {
    const offset = [0, 0, .24, .14, 0][r]
    const y = (r - 2) * .315
    for (const [i, char] of [...row].entries()) {
      if (char === ' ' && i !== 1) continue
      const extra = char === ' ' ? 9 : char === '↵' ? 1.53 : char === '↑' && i === 10 ? .72 : 0
      const x = (i + offset + extra / 2 - 5.5) * .33
      const color = char === '↵' || (r === 0 && !i) ? orange : r > 3 || char === '↑' ? '#92ccba' : cream
      box(keys, [.297 + extra * .33, .115, .27], [x, 0, y], color, .04)
    }
  }
  const letters = texture(1200, 475, c => {
    c.fillStyle = '#384344'
    c.textAlign = 'center'
    c.font = 'bold 40px monospace'
    rows.forEach((row, r) => [...row].forEach((char, i) => {
      const offset = [0, 0, .24, .14, 0][r]
      const extra = char === '↵' ? .765 : char === '↑' && i === 10 ? .36 : 0
      c.fillText(char, (i + .5 + offset + extra) * 100, (r + .5) * 95 + 13)
    }))
  })
  label(keys, 3.96, 1.575, [0, .059, 0], letters).rotation.x = -pi / 2
  box(body, [1.49, .025, .74], [0, .32, .98], '#21595a')
  box(body, [1.42, .025, .68], [0, .332, .98], '#68aa9d')
  for (const x of [-1.5, 1.5]) {
    box(body, [.85, .5, .32], [x, .48, -1.4], '#236461', .11)
    for (let i = 0; i < 7; i++) {
      box(body, [.045, .014, .34], [x + (i - 3) * .105, .319, 1.02], '#205655')
    }
  }
  box(body, [.19, .045, .02], [1.7, .19, 1.5], new T.MeshBasicMaterial({color: mint}))
}

function display(lid: T.Group) {
  box(lid, [4.42, 2.96, .24], [0, 1.48, 0], teal, .12)
  box(lid, [4.28, 2.81, .11], [0, 1.48, .092], '#a3cbbb', .055)
  box(lid, [4.02, 2.49, .08], [0, 1.525, .14], ink, .04)
  box(lid, [.09, .07, .02], [0, 2.824, .15], ink)
  const cover = group(lid, 0, 1.48, -.122)
  cover.rotation.y = pi
  cover.rotation.z = pi
  const sticker = texture(1080, 670, c => {
    c.translate(540, 325)
    c.rotate(-.07)
    c.fillStyle = cream
    c.beginPath()
    c.roundRect(-340, -97, 680, 194, 35)
    c.fill()
    c.fillStyle = ink
    c.font = 'bold 125px monospace'
    c.textAlign = 'center'
    c.fillText('enkode', 78, 42)
    c.fillStyle = orange
    for (const [y, row] of ['#     ', ' #    ', '  #   ', ' #    ', '#  ###'].entries()) {
      for (const [x, ch] of [...row].entries()) if (ch === '#') c.fillRect(-300 + x * 21, -55 + y * 21, 22, 22)
    }
  })
  label(cover, 4.1, 2.55, [0, 0, 0], sticker)
  for (const [i, color] of [orange, '#ffbb42', cream].entries()) {
    box(cover, [.14, .58, .012], [1.34 + i * .14, -.97, 0], color, .005)
  }
  const panel = group(lid, 0, 1.525, .185)
  const map = texture(960, 576, () => {})
  panel.add(new T.Mesh(new T.PlaneGeometry(3.84, 2.304), new T.MeshBasicMaterial({map})))
  const c = (map.image as HTMLCanvasElement).getContext('2d')!
  return { panel, c, map }
}

function drawPage(c: CanvasRenderingContext2D, scene: SceneName) {
  function line(text: string, x: number, y: number, size: number, color = cream) {
    c.fillStyle = color
    c.font = 'bold ' + size + 'px monospace'
    c.fillText(text, x, y)
  }
  function heading(title: string) {
    line('>_', 25, 69, 52, coral)
    line(title, 125, 69, 48)
    c.fillStyle = '#426063'
    c.fillRect(25, 103, 910, 4)
  }
  switch (scene) {
    case 'classroom':
      heading('Computer Science')
      for (let i = 0; i < 8; i++) {
        const x = 97 + i % 4 * 221
        const y = 155 + Math.floor(i / 4) * 217
        c.fillStyle = [cream, mint, coral][i % 3]
        c.fillRect(x + 32, y, 64, 16)
        c.fillRect(x + 16, y + 16, 96, 64)
        c.fillRect(x + 32, y + 80, 64, 16)
        c.fillRect(x + 16, y + 112, 96, 16)
        c.fillRect(x, y + 128, 128, 32)
        c.fillStyle = ink
        for (const offset of [40, 72]) c.fillRect(x + offset, y + 38, 16, 22)
      }
      break
    case 'handoff':
      heading('One assignment')
      break
    case 'shutdown':
      c.textAlign = 'center'
      c.strokeStyle = coral
      c.lineWidth = 24
      c.lineCap = 'round'
      c.beginPath()
      c.arc(480, 169, 98, -.3 * pi, 1.3 * pi)
      c.moveTo(480, 48)
      c.lineTo(480, 167)
      c.stroke()
      line('Replit', 480, 405, 103)
      line('Teams for Education', 480, 503, 62)
      break
    case 'newProject':
      c.textAlign = 'center'
      line('> enkode_', 480, 335, 135, mint)
      break
    case 'workspace':
      heading('Starter files')
      break
    case 'editor':
      heading('main.py')
      line('def greet(name):', 28, 218, 66, coral)
      line('  print("Hi", name)', 28, 323, 65)
      line('▶ Run', 28, 508, 68, mint)
      line('Submit ↑', 570, 508, 68)
      break
    case 'tests':
      heading('Test results')
      line('Input     Expected', 40, 202, 59)
      line('Sam       Hi Sam', 40, 309, 58, mint)
      line('Alex      Hi Alex', 40, 410, 58, mint)
      line('Ari       Hi Ari', 40, 511, 58, mint)
      for (const y of [309, 410, 511]) line('✓', 850, y, 64, mint)
      break
    case 'history':
      heading('Edit history')
      line('  def greet(name):', 18, 222, 66)
      line('−   print("Hi Sam")', 18, 345, 64, coral)
      line('+   print("Hi", name)', 18, 467, 64, mint)
      break
    case 'testBuilder':
      heading('Suggested tests')
      line('[✓]  One name', 40, 232, 63, mint)
      line('[✓]  Two words', 40, 362, 63, mint)
      line('[ ]  Empty input', 40, 492, 63)
      break
    case 'teacher':
      heading('Submissions')
      break
    case 'feedback':
      heading('Test failed')
      line('Input      Alex', 30, 225, 68)
      line('Expected   Hi Alex', 30, 355, 68, mint)
      line('Actual     Hi Sam', 30, 485, 68, coral)
      break
    case 'hello':
      c.textAlign = 'center'
      line('Hello, world!', 480, 287, 103, mint)
      line('>_', 480, 420, 90, coral)
      break
  }
}

function runButton(panel: T.Group) {
  const button = group(panel)
  box(button, [2.64, 1.14, .25], [0, 0, .14], '#a13e1e', .12)
  box(button, [2.64, 1.14, .23], [0, .06, .29], orange, .11)
  const face = texture(640, 240, c => {
    c.fillStyle = cream
    c.beginPath()
    c.moveTo(65, 51)
    c.lineTo(175, 120)
    c.lineTo(65, 189)
    c.fill()
    c.font = 'bold 180px monospace'
    c.fillText('Run', 223, 182)
  })
  label(button, 2.56, .96, [0, .06, .41], face)
  return button
}

function stackLayers(panel: T.Group) {
  const layers = [
    ['frontend', 'Editor', 'Next.js + Monaco', coral],
    ['backend', 'Backend', 'Convex', '#a4c5eb'],
    ['sandbox', 'Sandbox', 'Piston', mint],
  ] as const
  return layers.map(([scene, title, technology, color], i) => {
    const layer = group(panel, 0, (1 - i) * .76)
    box(layer, [3.72, .67, .14], [0, 0, 0], color, .065)
    const face = texture(920, 156, c => {
      c.fillStyle = ink
      c.font = 'bold 52px monospace'
      c.fillText(title, 28, 95)
      c.textAlign = 'right'
      c.fillText(technology, 884, 95)
    })
    label(layer, 3.68, .624, [0, 0, .072], face)
    return { scene, layer }
  })
}

function windows(panel: T.Group) {
  return ['Assign', 'Code', 'Run'].map((title, i) => {
    const frame = group(panel)
    box(frame, [1.67, 1.21, .09], [0, 0, 0], '#f4e6ce')
    const contents = texture(480, 340, c => {
      c.fillStyle = [coral, '#90b8dd', '#72c4ab'][i]
      c.fillRect(0, 0, 480, 61)
      c.fillStyle = ink
      for (const x of [20, 52, 84]) c.fillRect(x, 21, 17, 17)
      c.font = 'bold 74px monospace'
      c.fillText(title, 35, 166)
      c.fillStyle = '#85918c'
      for (let row = 0; row < 3; row++) c.fillRect(36, 207 + row * 39, row === 2 ? 235 : 388, 16)
    })
    label(frame, 1.61, 1.15, [0, 0, .046], contents)
    return frame
  })
}

function clock(panel: T.Group) {
  const dial = group(panel, 0, 0, .04)
  const rim = new T.Mesh(new T.CylinderGeometry(1.03, 1.03, .08, 64), new T.MeshStandardMaterial({color: cream}))
  rim.rotation.x = pi / 2
  dial.add(rim)
  for (let i = 0; i < 12; i++) {
    const tick = group(dial)
    tick.rotation.z = i * pi / 6
    box(tick, [.051, i % 3 ? .09 : .18, .02], [0, .86, .05], ink)
  }
  const hour = group(dial)
  const minute = group(dial)
  box(hour, [.095, .6, .05], [0, .24, .09], ink)
  box(minute, [.066, .84, .04], [0, .3, .15], orange)
  box(dial, [.17, .17, .09], [0, 0, .2], orange, .08)
  return { dial, hour, minute }
}

export function laptop(parent: T.Group) {
  const body = group(parent)
  keyboard(body)
  const lid = group(body, 0, .64, -1.46)
  const { panel, map, c } = display(lid)
  const frames = windows(panel)
  const button = runButton(panel)
  const layers = stackLayers(panel)
  const check = texture(128, 100, c => {
    c.lineWidth = 18
    c.strokeStyle = '#10654f'
    c.beginPath()
    c.moveTo(16, 46)
    c.lineTo(51, 82)
    c.lineTo(112, 15)
    c.stroke()
  })
  const papers = Array.from({ length: 30 }, (_, i) => {
    const page = group(panel, (i % 6 - 2.5) * .58, .52 - Math.floor(i / 6) * .35, .04)
    box(page, [.41, .283, .05], [0, 0, 0], cream)
    const lines = group(page)
    box(lines, [.23, .045, .01], [-.035, .051, .028], i % 4 ? teal : orange)
    box(lines, [.15, .037, .01], [-.075, -.047, .028], ink)
    const mark = label(page, .28, .22, [0, 0, .03], check)
    return { page, lines, mark }
  })
  const { dial, minute, hour } = clock(panel)
  let lastPage = ''
  return (from: SceneName, to: SceneName, t: number, opened: number) => {
    body.position.z = 1.1 * opened
    lid.rotation.x = lerp(pi / 2, -.195, opened)
    const weight = (test: (name: SceneName) => boolean) => lerp(+test(from), +test(to), t)
    const spread = weight(name => name === 'clutter' || name === 'alternatives')
    const show = weight(name => name === 'handoff') + spread
    frames.forEach((frame, i) => {
      const enter = smoothstep(show, i * .09, .8 + i * .09)
      frame.visible = enter > 0
      frame.scale.setScalar(enter * (.69 + spread * .65))
      frame.position.set(
        (i - 1) * (1.22 + .11 * spread) * enter,
        -.21 + spread * [.88, -.22, .15][i],
        .08 + spread * (.25 + i * .48)
      )
      frame.rotation.z = spread * [.19, -.13, .09][i]
    })
    const run = smoothstep(weight(name => name === 'runButton'), .5, 1)
    button.visible = run > 0
    button.scale.setScalar(run)
    button.position.z = run * .7
    const stack = weight(name => layers.some(item => item.scene === name))
    layers.forEach(({ scene, layer }, i) => {
      const show = smoothstep(stack, .28 + i * .12, .76 + i * .12)
      const active = weight(name => name === scene)
      layer.visible = show > 0
      layer.scale.setScalar(show * (.9 + .17 * active))
      layer.position.z = .09 + active * .81
    })
    const graded = weight(name => name === 'teacher')
    const count = smoothstep(weight(name => name === 'workspace') + graded, .5, 1)
    papers.forEach(({ page, lines, mark }, i) => {
      const appear = smoothstep(count, i / 40, (i + 11) / 40)
      page.visible = appear > 0
      lines.visible = graded === 0
      mark.visible = !lines.visible
      page.scale.setScalar(appear)
      page.position.z = .04 + (1 - appear) * .7
    })
    const time = smoothstep(weight(name => name === 'hours'), .55, 1)
    dial.visible = time > 0
    dial.scale.setScalar(time)
    minute.rotation.z = time * 20 * pi
    hour.rotation.z = (time * 10 - 6) * pi / 6

    // Clear the old text before the next set of objects comes off the screen.
    const name = t < .5 ? from : to
    const opacity = smoothstep(Math.abs(t - .5), .12, .34)
    const page = [name, opacity].join()
    if (page === lastPage) return
    lastPage = page
    c.fillStyle = ink
    c.fillRect(0, 0, 960, 576)
    c.save()
    c.globalAlpha = opacity
    drawPage(c, name)
    c.restore()
    map.needsUpdate = true
  }
}
