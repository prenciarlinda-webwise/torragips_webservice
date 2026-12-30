// The environment variables a production build cannot do without, checked in one place by
// scripts/check-env.mjs, which runs before every `npm run build`. A missing or malformed one
// ships a site that looks fine and is broken where nobody is looking (no tracking, forms
// that send nothing, a dashboard nobody can sign in to), so the build stops instead. It
// names every variable that is wrong, not only the first.
//
// A variable the code reads must be in one of the two lists below; tests/required-env.test.ts
// fails when a new one is read and not classified.

import { isValidGtmId } from './gtm-id.mjs'

/**
 * @typedef {object} RequiredVar
 * @property {string} name
 * @property {(value: unknown) => boolean} isValid
 * @property {string} expected What a good value looks like, for the error message.
 * @property {string} why What breaks without it, for the error message.
 */

// This machine: the name, any name under .localhost, the loopback addresses and the
// "any address" placeholders. A page built with one of these calls the visitor's own
// computer.
/** @param {string} name As URL.hostname gives it: lower case, IPv6 in square brackets. */
function isThisMachine(name) {
  const hostname = name.replace(/\.$/, '')
  return (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    /^127(\.\d{1,3}){3}$/.test(hostname) ||
    hostname === '0.0.0.0' ||
    hostname === '[::1]' ||
    hostname === '[::]'
  )
}

/**
 * The address the dashboard reaches its API at: where the Django backend answers /api/...
 * It is put in front of paths that start with a slash, so it must not end in one. Only
 * https is taken: the site is served over https, and a browser refuses to call http from
 * such a page. An address on this machine is what local development uses and is never
 * right in a production build.
 * @param {unknown} value
 * @returns {value is string}
 */
export function isValidApiUrl(value) {
  if (typeof value !== 'string' || value === '' || /[\s,]/.test(value) || value.endsWith('/')) return false
  let url
  try {
    url = new URL(value)
  } catch {
    return false
  }
  if (url.protocol !== 'https:') return false
  if (url.username || url.password || url.search || url.hash || value.includes('?') || value.includes('#')) return false
  return !isThisMachine(url.hostname)
}

/**
 * A Google reCAPTCHA key: 40 characters that start with 6L. The site key and the secret key
 * of a reCAPTCHA site look alike, and so do the keys of a v2 and a v3 site, so the check
 * cannot tell them apart. The one that belongs here is the site key of the v2 checkbox site
 * whose secret key is set in the Formspree form.
 * @param {unknown} value
 * @returns {value is string}
 */
export function isValidRecaptchaSiteKey(value) {
  return typeof value === 'string' && /^6L[A-Za-z0-9_-]{38}$/.test(value)
}

/** @type {RequiredVar[]} */
export const REQUIRED_ENV = [
  {
    name: 'NEXT_PUBLIC_GTM_ID',
    isValid: isValidGtmId,
    expected: 'a Google Tag Manager container ID (GTM- followed by capital letters and digits)',
    why: 'a site built without it has no tracking',
  },
  {
    name: 'NEXT_PUBLIC_API_URL',
    isValid: isValidApiUrl,
    expected: 'the https address of the dashboard API, not on localhost and without a slash at the end',
    why: 'without it the dashboard calls an address on the visitor\'s own computer and nobody can sign in',
  },
  {
    name: 'NEXT_PUBLIC_RECAPTCHA_SITE_KEY',
    isValid: isValidRecaptchaSiteKey,
    expected: 'a Google reCAPTCHA site key (40 characters, starting with 6L)',
    why: 'without it the quote form and the job application form cannot show the "not a robot" check, and nothing is sent without its answer',
  },
]

// Read by the code but safe to leave unset. Each one says why. There is none today.
/** @type {Record<string, string>} */
export const OPTIONAL_ENV = {}

/**
 * @param {Record<string, string | undefined>} env
 * @param {RequiredVar[]} [required]
 * @returns {string[]} One line per required variable that is missing or malformed.
 */
export function envProblems(env, required = REQUIRED_ENV) {
  return required
    .filter((v) => !v.isValid(env[v.name]))
    .map((v) => {
      const value = env[v.name]
      const got = value === undefined || value === '' ? 'it is not set' : `it is set to "${String(value)}"`
      return `${v.name} must be ${v.expected}, but ${got} (${v.why})`
    })
}

/**
 * Throws when any required variable is missing or malformed.
 * @param {Record<string, string | undefined>} env
 * @param {RequiredVar[]} [required]
 */
export function assertRequiredEnv(env, required = REQUIRED_ENV) {
  const problems = envProblems(env, required)
  if (problems.length === 0) return
  throw new Error(
    `The production build stops here: ${problems.length} required environment variable${problems.length === 1 ? ' is' : 's are'} missing or malformed.\n` +
      problems.map((p) => `  - ${p}`).join('\n') +
      '\nSet them where the site is built: in the environment of the build command on the server (or the Environment variables of a hosting panel), or in a file named .env.local next to package.json. The names are listed in .env.example.',
  )
}
