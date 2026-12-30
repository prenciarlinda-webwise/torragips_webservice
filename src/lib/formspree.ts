// Shared delivery for the quote form and the job application form.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/myewrlep';

// The name Formspree looks for the answer of the "not a robot" check under. Formspree
// verifies it with the secret key of the reCAPTCHA site, which is set in the form's settings
// at Formspree and never in this repo. The checkbox itself is
// components/forms/RecaptchaCheckbox.tsx.
export const RECAPTCHA_FIELD = 'g-recaptcha-response';

// Sends one submission. `captchaAnswer` is what the checkbox returned; each answer works once.
// Resolves only when Formspree confirms the submission: a 2xx status and `ok: true` in the
// JSON body. Anything else throws (as does a network error), so the form shows its error
// message and no lead is counted.
export async function submitToFormspree(fields: Record<string, string>, captchaAnswer: string): Promise<void> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...fields, [RECAPTCHA_FIELD]: captchaAnswer }),
  });

  const detail: unknown = await response.json().catch(() => null);
  const body = typeof detail === 'object' && detail !== null ? (detail as { ok?: unknown; error?: unknown }) : null;

  if (!response.ok) {
    throw new Error(typeof body?.error === 'string' && body.error ? body.error : `Formspree responded ${response.status}`);
  }
  if (body?.ok !== true) {
    throw new Error('Formspree did not confirm the submission');
  }
}
