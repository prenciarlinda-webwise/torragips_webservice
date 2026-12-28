// Shared delivery for the quote form and the job application form.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/myewrlep';

// Google reCAPTCHA v2 ("I'm not a robot" checkbox) SITE key: the public one, safe to ship in the page.
// The matching SECRET key goes into Formspree (form settings > CAPTCHA > Custom reCAPTCHA),
// never into this repo.
export const RECAPTCHA_SITE_KEY = '6LeviT0uAAAAAPMqfER_oUVHgB-luprLFJsqSpu8';

export type Grecaptcha = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      size?: 'normal' | 'compact';
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    }
  ) => number;
};

const ONLOAD = '__torraRecaptchaReady';
let recaptchaLoading: Promise<Grecaptcha> | null = null;

// Loaded the first time a form shows its checkbox, not on page load,
// so it costs nothing for visitors who never use a form.
export function loadRecaptcha(locale: string): Promise<Grecaptcha> {
  if (!recaptchaLoading) {
    recaptchaLoading = new Promise<Grecaptcha>((resolve, reject) => {
      const w = window as unknown as Record<string, unknown> & { grecaptcha?: Grecaptcha };
      w[ONLOAD] = () => {
        if (w.grecaptcha) resolve(w.grecaptcha);
        else reject(new Error('reCAPTCHA did not initialise'));
      };
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=explicit&onload=${ONLOAD}&hl=${locale}`;
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        recaptchaLoading = null; // allow a retry
        reject(new Error('reCAPTCHA failed to load'));
      };
      document.head.appendChild(script);
    });
  }
  return recaptchaLoading;
}

// Sends one submission. `captchaToken` is what the checkbox returned; each token works once.
// Resolves only when Formspree confirms the submission: a 2xx status and `ok: true` in the
// JSON body. Anything else throws (as does a network error), so the form shows its error
// message and no lead is counted.
export async function submitToFormspree(fields: Record<string, string>, captchaToken: string): Promise<void> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...fields, 'g-recaptcha-response': captchaToken }),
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
