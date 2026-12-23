import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { it } from 'node:test'

const landing = readFileSync('src/components/landing/Landing.jsx', 'utf8')
const css = readFileSync('src/components/landing/site.module.css', 'utf8')
it('uses bounded, cancellable hero parallax with capability and motion gates', () => {
  for (const text of ['prefers-reduced-motion: reduce', '(pointer: fine)', 'requestAnimationFrame', 'cancelAnimationFrame', "removeEventListener('pointermove'", "removeEventListener('scroll'", "removeProperty('--tilt-x')", 'Math.max(-1, Math.min(1']) assert.ok(landing.includes(text), text)
  assert.match(css, /rotateX\(var\(--tilt-x, 0deg\)\)/)
  assert.match(css, /prefers-reduced-motion: no-preference/)
  assert.ok(!landing.includes('liveDot'))
  assert.ok(landing.includes('Sample plan'))
})
it('uses local low-opacity grain on a gradient without blocking pointer input', () => {
  assert.match(css, /linear-gradient\(145deg/)
  assert.match(css, /background: url\('\/surface-grain.svg'\); opacity: .035/)
  assert.match(css, /\.poster::after\s*\{[^}]*pointer-events: none/)
  const grain = readFileSync('public/surface-grain.svg', 'utf8')
  assert.ok(grain.includes('stitchTiles="stitch"'))
  assert.ok(!grain.includes('<script'))
})
it('staggers one-shot data reveals rather than simulating a live data feed', () => {
  assert.ok(css.includes('var(--block-delay, 0ms)'))
  assert.ok(css.includes('.hero h1 { animation: arrive 600ms'))
  assert.ok(css.includes('.heroActions { animation: arrive 500ms 220ms'))
  const global = readFileSync('src/app/globals.css', 'utf8')
  assert.match(global, /prefers-reduced-motion: no-preference\)\s*\{\s*\.bauhaus-workspace \[data-block-id\]/)
  assert.ok(!css.includes('infinite'))
  assert.ok(!landing.includes('Not another list to manage.'))
})
