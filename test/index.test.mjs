import assert from 'node:assert/strict'
import test from 'node:test'

import {
  apply,
  DEFAULT_ORDER,
  PERSONA_SECTION_NAME,
  resolveSectionConfig,
} from '../index.js'
import { PERSONA_TEXT } from '../persona.js'

function createHarness() {
  const sections = []
  const effects = []
  const ctx = {
    systemPrompt: {
      section(section) {
        sections.push(section)
        return () => {}
      },
    },
    effect(callback) {
      effects.push(callback())
    },
  }
  return { ctx, sections, effects }
}

test('default config resolves to the built-in persona section', () => {
  const resolved = resolveSectionConfig()
  assert.equal(resolved.enabled, true)
  assert.deepEqual(resolved.section, {
    name: PERSONA_SECTION_NAME,
    order: DEFAULT_ORDER,
    text: PERSONA_TEXT,
    interpolate: false,
  })
})

test('apply registers one section through ctx.effect and preserves its disposer', () => {
  const { ctx, sections, effects } = createHarness()
  let disposed = false
  ctx.systemPrompt.section = (section) => {
    sections.push(section)
    return () => { disposed = true }
  }

  apply(ctx)

  assert.equal(sections.length, 1)
  assert.equal(sections[0].name, PERSONA_SECTION_NAME)
  assert.equal(sections[0].interpolate, false)
  assert.equal(effects.length, 1)
  assert.equal(typeof effects[0], 'function')
  effects[0]()
  assert.equal(disposed, true)
})

test('enabled: false registers nothing and creates no effect', () => {
  const { ctx, sections, effects } = createHarness()
  assert.equal(resolveSectionConfig({ enabled: false }).enabled, false)
  apply(ctx, { enabled: false })
  assert.equal(sections.length, 0)
  assert.equal(effects.length, 0)
})

test('custom name, order, and content are trimmed and registered', () => {
  const { ctx, sections } = createHarness()
  apply(ctx, {
    name: '  persona:custom  ',
    order: -5,
    content: '  你是自定义人格。  ',
  })

  assert.equal(sections.length, 1)
  assert.deepEqual(sections[0], {
    name: 'persona:custom',
    order: -5,
    text: '你是自定义人格。',
    interpolate: false,
  })
})

test('blank or mistyped optional values fall back to defaults', () => {
  for (const config of [
    {},
    null,
    'not-an-object',
    { content: '   ', name: '   ', order: Number.NaN },
    { content: 42, name: 42, order: '100' },
    { content: {}, name: [], order: Number.POSITIVE_INFINITY },
  ]) {
    const resolved = resolveSectionConfig(config)
    assert.equal(resolved.enabled, true)
    assert.equal(resolved.section.name, PERSONA_SECTION_NAME)
    assert.equal(resolved.section.order, DEFAULT_ORDER)
    assert.equal(resolved.section.text, PERSONA_TEXT)
  }
})

test('only literal false disables the plugin', () => {
  assert.equal(resolveSectionConfig({ enabled: 0 }).enabled, true)
  assert.equal(resolveSectionConfig({ enabled: 'false' }).enabled, true)
  assert.equal(resolveSectionConfig({ enabled: null }).enabled, true)
})

test('frozen config objects are not mutated', () => {
  const config = Object.freeze({ name: '  frozen  ', order: 7, content: '  text  ' })
  const resolved = resolveSectionConfig(config)
  assert.equal(resolved.section.name, 'frozen')
  assert.equal(resolved.section.order, 7)
  assert.equal(resolved.section.text, 'text')
  assert.deepEqual(config, { name: '  frozen  ', order: 7, content: '  text  ' })
})
