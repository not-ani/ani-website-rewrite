import * as T from 'three'
import { box, contact, group, label, orange, texture } from './objects'

const cream = '#fff6dd'
const paper = '#fffdf4'
const teal = '#31736f'

export function book(parent: T.Object3D, color: string, subject?: string) {
  const volume = group(parent)
  box(volume, [2.25, 0.065, 2.94], [0, 0.04, 0], color)
  box(volume, [2.14, 0.29, 2.79], [-0.013, 0.21, 0], cream)
  box(volume, [0.1, 0.41, 2.94], [-1.075, 0.21, 0], color)
  const hinge = group(volume, -1.125, 0.36)
  box(hinge, [2.25, 0.065, 2.94], [1.125, 0.033, 0], color)
  for (const z of [-1.14, 1.14]) {
    box(volume, [0.01, 0.33, 0.043], [-1.125, 0.21, z], cream)
  }
  if (subject) {
    const spine = texture(640, 72, c => {
      c.fillStyle = cream
      c.font = 'bold 48px Georgia'
      c.textAlign = 'center'
      c.fillText(subject, 320, 55)
    })
    label(volume, 2.12, .245, [-1.131, .21, 0], spine).rotation.y = -Math.PI / 2
  }
  return { volume, hinge }
}

function page(title: string, side: 'left' | 'right') {
  return texture(512, 680, c => {
    c.fillStyle = paper
    c.fillRect(0, 0, 512, 680)
    c.fillStyle = '#314141'
    c.font = 'bold 54px Georgia'
    c.fillText(title, 44, 96)
    c.fillStyle = '#aba89a'
    for (let i = 0; i < 6; i++) c.fillRect(44, 145 + i * 26, i === 5 ? 230 : 408, 6)
    c.translate(249, 460)
    c.lineWidth = 2
    c.strokeStyle = '#d3d0bf'
    for (let i = -6; i <= 6; i++) {
      c.beginPath()
      c.moveTo(i * 30, -150); c.lineTo(i * 30, 150)
      c.moveTo(-180, i * 24); c.lineTo(180, i * 24)
      c.stroke()
    }
    c.strokeStyle = '#334847'
    c.lineWidth = 4
    c.beginPath()
    c.moveTo(0, -150); c.lineTo(0, 150)
    c.moveTo(-180, 0); c.lineTo(180, 0)
    c.stroke()
    c.beginPath()
    c.lineWidth = 9
    c.strokeStyle = side === 'left' ? teal : orange
    for (let i = -172; i <= 172; i++) {
      c.lineTo(i, side === 'left' ? 95 * Math.sin(i / 40) : 92 - i * i / 140)
    }
    c.stroke()
  })
}

export function textbook(parent: T.Object3D) {
  const { volume, hinge } = book(parent, '#ef5a25')
  const cover = texture(512, 680, c => {
    c.fillStyle = cream
    c.font = 'bold 156px Georgia'
    c.fillText('OCW', 35, 192)
    c.fillRect(35, 232, 438, 6)
    c.font = '36px Georgia'
    c.fillText('OpenCourseWare', 35, 296)
    c.translate(140, 364)
    c.scale(8, 8)
    c.fillRect(2, 1, 26, 25)
    c.fillRect(5, 26, 20, 3)
    c.fillRect(3, 29, 24, 2)
    for (const [x,y,w,h] of [[5,4,20,16],[6,22,2,2],[16,22,8,2]]) c.clearRect(x,y,w,h)
    for (const [x,y,w,h] of [[10,8,2,4],[18,8,2,4],[9,13,2,2],[11,15,8,2],[19,13,2,2]]) c.fillRect(x,y,w,h)
  })
  const ocw = label(hinge, 2.14, 2.79, [1.125, .069, 0], cover)
  ocw.rotation.x = -Math.PI / 2
  const tutoring = label(hinge, 2.24, 2.92, [1.125, .072, 0], texture(512, 680, c => {
    c.fillStyle = '#803127'
    c.fillRect(0, 0, 512, 680)
    c.fillStyle = cream
    c.textAlign = 'center'
    c.font = 'bold 32px monospace'
    c.fillText('SUMMER COURSE', 256, 58)
    c.font = 'bold 72px Georgia'
    c.fillText('Tutoring', 256, 138)
    c.fillRect(50, 170, 412, 3)
    c.fillRect(50, 543, 412, 3)
    c.font = 'italic 42px Georgia'
    c.fillText('Placement exam prep', 256, 617)
  }))
  tutoring.rotation.x = -Math.PI / 2
  label(hinge, 2.14, 2.79, [1.125, -0.005, 0], page('Functions', 'left')).rotation.set(Math.PI / 2, 0, Math.PI)
  label(volume, 2.12, 2.78, [0, 0.36, 0], page('Precalculus', 'right')).rotation.x = -Math.PI / 2
  const band = box(volume, [0.17, 0.013, 0.66], [0.62, 0.21, 1.61], '#ef5a25')
  band.rotation.x = 0.23
  const tag = group(volume)
  box(tag, [1.92, .055, 1.23], [0,0,0], '#fff0bd')
  function ticket(text: string, ink: string) {
    return texture(520, 326, c => {
      c.fillStyle = c.strokeStyle = ink
      c.lineWidth = 4
      c.strokeRect(12, 12, 496, 302)
      c.textAlign = 'center'
      c.font = 'bold 32px monospace'
      c.fillText('PRECALCULUS', 260, 78)
      c.font = 'bold 140px Georgia'
      c.fillText(text, 260, 240)
    })
  }
  label(tag, 1.9, 1.2, [0,.03,0], ticket('$$$', '#7d3724')).rotation.x = -Math.PI / 2
  label(tag, 1.9, 1.2, [0,-.03,0], ticket('FREE', '#127658')).rotation.set(Math.PI / 2, 0, Math.PI)
  const cross = group(tag, -.6,.05,.32)
  box(cross, [1.39,.02,.069], [.695,0,0], '#e53913')
  cross.rotation.y = .32
  const question = group(volume)
  box(question, [1.74,.048,1.68], [0,0,0], '#ffca55')
  label(question, 1.5, 1.5, [0,.03,0], texture(384,384, c => {
    c.fillStyle = '#3a2c21'
    c.font = 'italic bold 338px Georgia'
    c.textAlign = 'center'
    c.fillText('?', 186, 310)
  })).rotation.x = -Math.PI / 2
  contact(volume, 3.5, 4.2)
  return { volume, hinge, tag, cross, question, ocw, tutoring }
}
