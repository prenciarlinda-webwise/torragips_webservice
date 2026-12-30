// What a Google Tag Manager container ID looks like. Used by src/lib/required-env.mjs, which
// stops a production build on a bad value, and by components/GoogleTagManager.tsx. Plain
// JavaScript, because the build check (scripts/check-env.mjs) runs in Node before Next does.

export const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/

/**
 * @param {unknown} value
 * @returns {value is string}
 */
export function isValidGtmId(value) {
  return typeof value === 'string' && GTM_ID_PATTERN.test(value) && !/^GTM-X+$/.test(value)
}
