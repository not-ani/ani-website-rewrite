// Run after `bun run build` with `node scripts/check-delivery.mjs`.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

function checkPage(path) {
  const html = readFileSync(`dist/${path}index.html`, 'utf8')
  assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"/, `${path} blocks on CSS`)
  assert.doesNotMatch(html, /<astro-island\b/, `${path} needs hydration`)
  assert.doesNotMatch(html, /<(?:img|script)\b[^>]*\bsrc="https?:/, `${path} needs another origin`)
  console.log(`/${path}  ${gzipSync(html).length} bytes of compressed HTML`)
  return html
}

assert.match(checkPage(''), /<details\b[^>]*\bopen/)
for (const page of readdirSync('dist/writing')) checkPage(`writing/${page}/`)
for (const route of ['stories/', 'stories/3d/', 'stories/classic/']) {
  const html = checkPage(route)
  for (const id of ['ocw', 'enkode']) assert.ok(html.includes(`id="${id}"`))
  if (route !== 'stories/classic/') {
    assert.match(html, /<img[^>]+src="data:image\//, 'Missing inline fallback')
    assert.doesNotMatch(html, /<(script|link)[^>]*\/scene\.[^"]+\.js/, '3D must load on demand')
  }
}
