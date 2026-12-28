// Google Tag Manager container ID check, shared by next.config.mjs (which fails the
// production build on a bad value) and the tests. A missing ID would ship a site with no
// tracking at all and nothing to say so, which is why it stops the build.

export const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/

/**
 * @param {unknown} value
 * @returns {value is string}
 */
export function isValidGtmId(value) {
  return typeof value === 'string' && GTM_ID_PATTERN.test(value) && !/^GTM-X+$/.test(value)
}

/**
 * @param {unknown} value The value of NEXT_PUBLIC_GTM_ID.
 * @returns {string} The validated container ID.
 */
export function assertGtmId(value) {
  if (isValidGtmId(value)) return value
  const got = value === undefined || value === '' ? 'it is not set' : `it is set to "${String(value)}"`
  throw new Error(
    `NEXT_PUBLIC_GTM_ID must be a Google Tag Manager container ID (GTM- followed by capital letters and digits), but ${got}. ` +
      'Set it in the build environment (hosting panel, CI variables, or .env.local for a local build). ' +
      'The build stops here because a site built without it has no tracking.',
  )
}
