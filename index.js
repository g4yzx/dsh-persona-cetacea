import { PERSONA_TEXT } from './persona.js'

/** Default section identity; config may rename it. */
export const PERSONA_SECTION_NAME = 'persona:cetacea-loli'

/**
 * Sits after the deployment persona prefix (order 0) and before the sparse
 * first-party policy sections (plan policy is 500), so the persona colors the
 * whole prompt without shadowing harness identity.
 */
export const DEFAULT_ORDER = 100

export const inject = ['systemPrompt']

/**
 * Normalize untrusted plugin config into one renderable systemPrompt section.
 * Optional values that are missing, blank, or of the wrong type fall back to
 * the built-in persona defaults instead of disabling the plugin.
 */
export function resolveSectionConfig(config) {
  const options = config && typeof config === 'object' ? config : {}
  const content = typeof options.content === 'string' ? options.content.trim() : ''
  const name = typeof options.name === 'string' && options.name.trim().length > 0
    ? options.name.trim()
    : PERSONA_SECTION_NAME

  return {
    enabled: options.enabled !== false,
    section: {
      name,
      order: Number.isFinite(options.order) ? options.order : DEFAULT_ORDER,
      text: content || PERSONA_TEXT,
      interpolate: false,
    },
  }
}

export function apply(ctx, config = {}) {
  const { enabled, section } = resolveSectionConfig(config)
  if (!enabled) return
  ctx.effect(() => ctx.systemPrompt.section(section))
}
