// Checks the question bank. Run with: node --test
import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { existsSync, readFileSync } from 'node:fs'

const file = name => new URL(`../${name}`, import.meta.url)
const context = { window: {} }
vm.runInNewContext(readFileSync(file('questions.js'), 'utf8'), context)
const bank = context.window.QUESTIONS
const count = (list, value) => list.filter(x => x === value).length

test('there are 15 questions with unique ids', () => {
  assert.equal(bank.length, 15)
  assert.equal(new Set(bank.map(q => q.id)).size, 15)
})

test('the domains are split 5, 4, 3 and 3', () => {
  const domains = bank.map(q => q.domain)
  assert.deepEqual(['D1', 'D2', 'D3', 'D4'].map(d => count(domains, d)), [5, 4, 3, 3])
})

for (const q of bank) {
  test(`question ${q.id} is complete`, () => {
    assert.match(q.ref, /^https:\/\/docs\.aws\.amazon\.com\//)
    assert.ok(q.stem.en.length > 0)
    assert.equal(q.stem.en.length, q.stem.es.length)
    const correct = q.options.filter(o => o.ok).length
    // One correct answer among four options, or two among five
    assert.deepEqual([correct, q.options.length], correct === 1 ? [1, 4] : [2, 5])
    assert.equal(new Set(q.options.map(o => o.en)).size, q.options.length)
    for (const o of q.options) for (const text of [o.en, o.es, o.why.en, o.why.es]) assert.ok(text?.trim())
  })
}

test('every file the service worker saves exists', () => {
  const list = /FILES = \[(.*?)\]/.exec(readFileSync(file('sw.js'), 'utf8'))[1]
  for (const [, name] of list.matchAll(/'(.*?)'/g)) assert.ok(existsSync(file(name)), name)
})
