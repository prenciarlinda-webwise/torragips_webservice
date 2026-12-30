// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import { COMPANY } from '@/lib/constants';
import en from '@/messages/en.json';
import sq from '@/messages/sq.json';

// The two forms of the site, both delivered by Formspree and both with the "not a robot" box
// (Google reCAPTCHA v2), whose answer Formspree asks for:
//   - the quote request, on the hero, the contact pages and in the popup: `estimate`;
//   - the job application, on the contact pages: `careers`.
// A form is counted once, when Formspree confirms it, and at no other moment. No request
// leaves these tests: fetch is a mock, Google's widget is a stand-in, the site key is made up.

const TYPED = {
  name: 'Testy McTestface',
  phone: '069 000 1234',
  message: 'Tavan i varur ne sallon, rreth 40 m2, Rruga e Testit 7',
};
const SITE_KEY = '6LcAbCdEfGhIjKlMnOpQrStUvWxYz0123456789a';
const CAPTCHA_FIELD = 'g-recaptcha-response';
const TOKEN = 'answer-from-google';

type Win = { dataLayer?: unknown[]; grecaptcha?: unknown };
const win = window as unknown as Win;
const layer = () => win.dataLayer ?? [];

const answer = (status: number, body: unknown) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => {
    if (body === undefined) throw new SyntaxError('Unexpected end of JSON input');
    return body;
  },
});
const SUCCESS = () => answer(200, { ok: true, next: '/thanks' });

// Stands in for Google's widget: the answer is empty until the visitor passes the check
// (`tick`) and emptied again by reset.
function recaptchaStub() {
  const answers: string[] = [];
  return {
    ready: (callback: () => void) => callback(),
    render: vi.fn((_container: HTMLElement, _parameters: { sitekey: string; size: string }) => answers.push('') - 1),
    getResponse: (id: number) => answers[id],
    reset: vi.fn((id: number) => {
      answers[id] = '';
    }),
    tick: (token = TOKEN) => {
      answers[answers.length - 1] = token;
    },
  };
}
const scripts = () => [...document.head.querySelectorAll<HTMLScriptElement>('script')];

const MESSAGES = { sq, en };
type Locale = keyof typeof MESSAGES;

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  win.dataLayer = [];
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  // The forms log a failed delivery to the console. Keep the test output readable.
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetModules();
  window.history.replaceState(null, '', '/');
  delete win.dataLayer;
  delete win.grecaptcha;
  scripts().forEach((script) => script.remove());
});

function fill(form: HTMLFormElement, values: Record<string, string>) {
  for (const [field, value] of Object.entries(values)) {
    const input = form.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`[name="${field}"]`);
    if (!input) throw new Error(`The form has no field named "${field}"`);
    fireEvent.change(input, { target: { value } });
  }
}

const FORMS = {
  estimate: {
    load: async () => (await import('@/components/forms/ContactForm')).default,
    fill: (form: HTMLFormElement) => fill(form, { ...TYPED, service: 'gypsum' }),
    chosen: ['gypsum'],
    text: {
      sq: { done: sq.contact.form.successMessage as string | RegExp, failed: /Kërkesa nuk u dërgua/ },
      en: { done: en.contact.form.successMessage as string | RegExp, failed: /Your request was not sent/ },
    },
  },
  careers: {
    load: async () => (await import('@/components/forms/JobApplyForm')).default,
    fill: (form: HTMLFormElement) => {
      fill(form, { nationality: 'albanian' });
      fill(form, { ...TYPED, trade: 'painting' });
    },
    chosen: ['painting', 'albanian'],
    text: {
      sq: { done: /Aplikimi u dërgua/ as string | RegExp, failed: /Ndodhi një gabim/ },
      en: { done: /Application sent/ as string | RegExp, failed: /An error occurred/ },
    },
  },
};
type Name = keyof typeof FORMS;
const UNTICKED = { sq: /Shënoni kutinë “Nuk jam robot”/, en: /Tick the “I’m not a robot” box/ };

type Setup = {
  siteKey?: string;
  // Google's script is on the page already. Without it the form has to load the script.
  loaded?: boolean;
  props?: { inPopup?: boolean };
};

// The checkbox reads its site key when its module loads, so each test sets the variable first
// and then loads fresh copies.
async function mount(name: Name, locale: Locale, { siteKey = SITE_KEY, loaded = true, props = {} }: Setup = {}) {
  vi.stubEnv('NEXT_PUBLIC_RECAPTCHA_SITE_KEY', siteKey);
  vi.resetModules();
  const recaptcha = recaptchaStub();
  if (loaded) win.grecaptcha = recaptcha;
  const Form = await FORMS[name].load();
  const { container } = render(
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="Europe/Tirane">
      <Form {...props} />
    </NextIntlClientProvider>
  );
  const form = () => container.querySelector('form')!;
  const touch = () => fireEvent.focus(form().querySelector('input, select')!);
  // Filled in the way a visitor does it: the first touch asks for the box.
  const open = async (boxes = 1) => {
    touch();
    if (loaded && siteKey) await waitFor(() => expect(recaptcha.render).toHaveBeenCalledTimes(boxes));
    FORMS[name].fill(form());
    return form();
  };
  const openAndTick = async (boxes = 1) => {
    const el = await open(boxes);
    recaptcha.tick();
    return el;
  };
  return { form, touch, open, openAndTick, recaptcha };
}
const sent = (call = 0) => JSON.parse(fetchMock.mock.calls[call][1].body as string) as Record<string, string>;

const CASES = (Object.keys(FORMS) as Name[]).flatMap((name) => (['sq', 'en'] as const).map((locale) => [name, locale] as const));

describe.each(CASES)('the %s form (%s)', (name, locale) => {
  const text = FORMS[name].text[locale];
  const LEAD = { event: 'form_success', form_name: name, lead_type: 'form' };
  const ready = async () => (await mount(name, locale)).openAndTick();

  it('pushes exactly one form_success after Formspree confirms', async () => {
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(await ready());
    await screen.findByText(text.done);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe('https://formspree.io/f/myewrlep');
    expect(layer()).toStrictEqual([LEAD]);
  });

  it.each([
    ['a server error', () => Promise.resolve(answer(500, { ok: false, error: 'Server error' }))],
    ['an error status with a body that says ok', () => Promise.resolve(answer(500, { ok: true }))],
    ['a rejected CAPTCHA', () => Promise.resolve(answer(400, { ok: false, error: 'Please complete the reCAPTCHA' }))],
    ['a 2xx answer that does not say ok', () => Promise.resolve(answer(200, { ok: false }))],
    ['a 2xx answer without the ok field', () => Promise.resolve(answer(200, { next: '/thanks' }))],
    ['a 2xx answer with an empty body', () => Promise.resolve(answer(200, undefined))],
    ['a 2xx answer that is not an object', () => Promise.resolve(answer(200, 'ok'))],
    ['a network failure', () => Promise.reject(new TypeError('Failed to fetch'))],
  ])('pushes nothing after %s', async (_label, respond) => {
    fetchMock.mockImplementation(respond);
    fireEvent.submit(await ready());
    await screen.findByText(text.failed);
    expect(screen.queryByText(text.done)).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(layer()).toStrictEqual([]);
  });

  it('sends and counts once when submitted twice in a row', async () => {
    let release!: (value: unknown) => void;
    fetchMock.mockReturnValue(new Promise((resolve) => (release = resolve)));
    const form = await ready();
    // Both in one go, before React has drawn the disabled button.
    act(() => {
      form.requestSubmit();
      form.requestSubmit();
    });
    fireEvent.submit(form);
    fireEvent.click(form.querySelector('button[type="submit"]')!);
    expect(layer()).toStrictEqual([]);
    release(SUCCESS());
    await screen.findByText(text.done);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(layer()).toStrictEqual([LEAD]);
  });

  it('pushes nothing while the visitor only types', async () => {
    await ready();
    expect(layer()).toStrictEqual([]);
  });

  it('sends and pushes nothing for a bot that fills the hidden field', async () => {
    const form = await ready();
    fill(form, { company: 'Spam Ltd' });
    fireEvent.submit(form);
    await screen.findByText(text.done);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(layer()).toStrictEqual([]);
  });

  it('still shows success when the dataLayer is blocked', async () => {
    win.dataLayer = { push: () => { throw new Error('blocked'); } } as unknown as unknown[];
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(await ready());
    await screen.findByText(text.done);
  });

  it('puts nothing the visitor typed or chose into the dataLayer', async () => {
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(await ready());
    await screen.findByText(text.done);
    // The details did reach Formspree...
    expect(Object.values(sent())).toEqual(expect.arrayContaining(Object.values(TYPED)));
    // ...and none of them reached GTM.
    const pushed = JSON.stringify(layer());
    for (const value of [...Object.values(TYPED), ...FORMS[name].chosen, TOKEN]) expect(pushed).not.toContain(value);
  });

  it('sends the path of the page and nothing about where the visitor came from', async () => {
    window.history.replaceState(null, '', '/kontakt/?utm_source=google&gclid=abc123#forma');
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(await ready());
    await screen.findByText(text.done);
    expect(sent().page).toBe('/kontakt/');
    expect(fetchMock.mock.calls[0][1].body).not.toMatch(/utm_|gclid|abc123|referrer/);
  });

  describe('the "not a robot" box', () => {
    it('sends the answer in g-recaptcha-response', async () => {
      fetchMock.mockResolvedValue(SUCCESS());
      fireEvent.submit(await ready());
      await screen.findByText(text.done);
      expect(sent()[CAPTCHA_FIELD]).toBe(TOKEN);
    });

    it('sends nothing while it is unticked, and asks for the tick', async () => {
      const { open, recaptcha } = await mount(name, locale);
      const form = await open();
      fireEvent.submit(form);
      await screen.findByText(UNTICKED[locale]);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(layer()).toStrictEqual([]);
      // Ticked after the reminder, the same form goes out.
      fetchMock.mockResolvedValue(SUCCESS());
      recaptcha.tick();
      fireEvent.submit(form);
      await screen.findByText(text.done);
      expect(layer()).toStrictEqual([LEAD]);
    });

    it('is reset after a failed send, and a retry with a new tick counts once', async () => {
      fetchMock.mockResolvedValueOnce(answer(500, { ok: false })).mockResolvedValueOnce(SUCCESS());
      const { openAndTick, recaptcha } = await mount(name, locale);
      const form = await openAndTick();
      fireEvent.submit(form);
      await screen.findByText(text.failed);
      expect(recaptcha.reset).toHaveBeenCalledTimes(1);
      // The spent answer is not sent again.
      fireEvent.submit(form);
      await screen.findByText(UNTICKED[locale]);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      recaptcha.tick('second-answer');
      fireEvent.submit(form);
      await screen.findByText(text.done);
      expect(sent(1)[CAPTCHA_FIELD]).toBe('second-answer');
      expect(layer()).toStrictEqual([LEAD]);
    });

    it('loads no Google script on page view, and one on the first touch', async () => {
      const { form, touch, recaptcha } = await mount(name, locale, { loaded: false });
      await act(async () => {});
      expect(scripts()).toHaveLength(0);
      touch();
      fireEvent.pointerEnter(form());
      expect(scripts().map((script) => script.src)).toEqual([
        `https://www.google.com/recaptcha/api.js?render=explicit&hl=${locale}`,
      ]);
      win.grecaptcha = recaptcha;
      fireEvent.load(scripts()[0]);
      await waitFor(() => expect(recaptcha.render).toHaveBeenCalledTimes(1));
      // jsdom gives every element a width of 0, so this is the narrow case.
      expect(recaptcha.render.mock.calls[0][1]).toEqual({ sitekey: SITE_KEY, size: 'compact' });
    });

    it('is loaded by the pointer entering the form too', async () => {
      const { form } = await mount(name, locale, { loaded: false });
      fireEvent.pointerEnter(form());
      expect(scripts()).toHaveLength(1);
    });

    it('takes the standard size where there is room for it', async () => {
      const width = vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(304);
      const { open, recaptcha } = await mount(name, locale);
      await open();
      expect(recaptcha.render.mock.calls[0][1].size).toBe('normal');
      width.mockRestore();
    });

    it('shows the error and sends nothing when the script does not load, then tries again', async () => {
      const { open, recaptcha } = await mount(name, locale, { loaded: false });
      const form = await open();
      await act(async () => void fireEvent.error(scripts()[0]));
      fireEvent.submit(form);
      await screen.findByText(text.failed);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(layer()).toStrictEqual([]);
      // The failed submit asked for the script once more; this time it arrives.
      await waitFor(() => expect(scripts()).toHaveLength(1));
      win.grecaptcha = recaptcha;
      fireEvent.load(scripts()[0]);
      await waitFor(() => expect(recaptcha.render).toHaveBeenCalledTimes(1));
      recaptcha.tick();
      fetchMock.mockResolvedValue(SUCCESS());
      fireEvent.submit(form);
      await screen.findByText(text.done);
      expect(layer()).toStrictEqual([LEAD]);
    });

    it('treats a script that never answers as one that did not load', async () => {
      const { form, touch } = await mount(name, locale, { loaded: false });
      vi.useFakeTimers();
      touch();
      FORMS[name].fill(form());
      await act(async () => void (await vi.advanceTimersByTimeAsync(10_000)));
      vi.useRealTimers();
      fireEvent.submit(form());
      await screen.findByText(text.failed);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it('shows the error, loads nothing and sends nothing when the site key is missing', async () => {
      const { open } = await mount(name, locale, { siteKey: '', loaded: false });
      fireEvent.submit(await open());
      await screen.findByText(text.failed);
      expect(scripts()).toHaveLength(0);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(layer()).toStrictEqual([]);
    });
  });
});

describe.each(['sq', 'en'] as const)('only on the quote request form (%s)', (locale) => {
  const text = FORMS.estimate.text[locale];
  const LEAD = { event: 'form_success', form_name: 'estimate', lead_type: 'form' };

  it('counts a second request sent from the same form as a second lead', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(SUCCESS()));
    const { openAndTick } = await mount('estimate', locale);
    fireEvent.submit(await openAndTick());
    await screen.findByText(text.done);
    fireEvent.click(screen.getByText(locale === 'sq' ? 'Dërgo një kërkesë tjetër' : 'Send another request'));
    fireEvent.submit(await openAndTick(2));
    await screen.findByText(text.done);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(layer()).toStrictEqual([LEAD, LEAD]);
  });

  it('draws the box at once in the popup, which the visitor has just opened', async () => {
    const { recaptcha } = await mount('estimate', locale, { props: { inPopup: true } });
    await waitFor(() => expect(recaptcha.render).toHaveBeenCalledTimes(1));
  });

  describe('after a failed delivery', () => {
    const whatsapp = locale === 'sq' ? 'Dërgo në WhatsApp' : 'Send via WhatsApp';
    // jsdom cannot open a new tab. The link is real; only the navigation is stopped here.
    const stay = (e: Event) => e.preventDefault();
    beforeEach(() => document.addEventListener('click', stay));
    afterEach(() => document.removeEventListener('click', stay));

    const fail = async () => {
      fetchMock.mockResolvedValue(answer(500, { ok: false }));
      const form = await (await mount('estimate', locale)).openAndTick();
      expect(screen.queryByText(whatsapp)).toBeNull();
      fireEvent.submit(form);
      await screen.findByText(text.failed);
      return form;
    };

    it('offers a plain WhatsApp link with the details, pushes nothing for it and claims nothing was sent', async () => {
      await fail();
      const link = screen.getByText(whatsapp).closest('a')!;
      expect(link.getAttribute('href')).toMatch(new RegExp(`^https://wa\\.me/${COMPANY.whatsapp.slice(1)}\\?text=`));
      expect(link.getAttribute('data-track-location')).toBe('form');
      expect(decodeURIComponent(link.getAttribute('href')!)).toContain(TYPED.name);
      fireEvent.click(link);
      fireEvent.click(link);
      expect(layer()).toStrictEqual([]);
      expect(screen.queryByText(text.done)).toBeNull();
    });

    it('offers the phone number as a tracked link inside the form', async () => {
      const call = (await fail()).querySelector('a[href^="tel:"]')!;
      expect(call.getAttribute('href')).toBe(`tel:${COMPANY.phoneE164}`);
      expect(call.getAttribute('data-track-location')).toBe('form');
      fireEvent.click(call);
      expect(layer()).toStrictEqual([]);
    });
  });
});

it('never sends an application from a foreign national', async () => {
  const { openAndTick, form } = await mount('careers', 'en');
  await openAndTick();
  fill(form(), { nationality: 'other' });
  fireEvent.submit(form());
  await act(async () => {});
  expect(screen.getByRole('alert').textContent).toMatch(/We do not hire foreign nationals/);
  expect(fetchMock).not.toHaveBeenCalled();
  expect(layer()).toStrictEqual([]);
});
