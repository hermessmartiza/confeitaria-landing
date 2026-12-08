import test from 'node:test'
import assert from 'node:assert/strict'
import { FESTIVAL, festivalDemoLink } from './festivalContent.js'

test('founder demo directs only to WhatsApp with configured number and no automatic send', () => {
  const demo = new URL(festivalDemoLink('5500000000000'))
  assert.equal(demo.origin, 'https://wa.me')
  assert.equal(demo.pathname, '/5500000000000')
  assert.equal(demo.searchParams.get('text'), FESTIVAL.message)
})

test('missing or malformed configuration leaves just the existing plans CTA', () => {
  for (const number of [null, undefined, '', 5500000000000, 'https://example.invalid', '55/abc', '+5500000000000']) {
    assert.equal(festivalDemoLink(number), null)
  }
})
