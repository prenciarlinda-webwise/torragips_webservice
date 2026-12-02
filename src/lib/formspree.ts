// Shared delivery for the quote form and the job application form.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/myewrlep';

// Google reCAPTCHA v3 SITE key (the public one; safe to ship in the page).
// The matching SECRET key goes into Formspree (form settings > CAPTCHA > Custom reCAPTCHA),
// never into this repo. Leave empty only while CAPTCHA is disabled in Formspree.
const RECAPTCHA_SITE_KEY = '';

type Grecaptcha = {
  ready: (cb: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

let recaptchaLoading: Promise<Grecaptcha> | null = null;

// Loaded on first submit, not on page load, so it costs nothing for visitors who never use a form.
function loadRecaptcha(): Promise<Grecaptcha> {
  if (!recaptchaLoading) {
    recaptchaLoading = new Promise<Grecaptcha>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      script.async = true;
      script.onload = () => {
        const grecaptcha = (window as unknown as { grecaptcha?: Grecaptcha }).grecaptcha;
        if (!grecaptcha) return reject(new Error('reCAPTCHA did not initialise'));
        grecaptcha.ready(() => resolve(grecaptcha));
      };
      script.onerror = () => {
        recaptchaLoading = null; // allow a retry on the next submit
        reject(new Error('reCAPTCHA failed to load'));
      };
      document.head.appendChild(script);
    });
  }
  return recaptchaLoading;
}

// Sends one submission. Throws if Formspree does not accept it.
export async function submitToFormspree(fields: Record<string, string>, action: string): Promise<void> {
  const body: Record<string, string> = { ...fields };

  if (RECAPTCHA_SITE_KEY) {
    const grecaptcha = await loadRecaptcha();
    body['g-recaptcha-response'] = await grecaptcha.execute(RECAPTCHA_SITE_KEY, { action });
  }

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    throw new Error(detail?.error || `Formspree responded ${response.status}`);
  }
}
