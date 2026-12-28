// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactElement } from 'react';
import ContactForm from '@/components/forms/ContactForm';
import JobApplyForm from '@/components/forms/JobApplyForm';
import en from '@/messages/en.json';
import sq from '@/messages/sq.json';

// The real checkbox loads Google's script. Here it answers the way a ticked box does, with a
// fresh token each time it is mounted, or stays silent when `captcha.ticked` is false.
const captcha = { ticked: true, mounts: 0 };
vi.mock('@/components/forms/RecaptchaCheckbox', async () => {
  const { useEffect } = await import('react');
  return {
    default: function RecaptchaCheckbox({ onChange }: { onChange: (token: string) => void }) {
      useEffect(() => {
        captcha.mounts += 1;
        if (captcha.ticked) onChange(`test-token-${captcha.mounts}`);
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);
      return null;
    },
  };
});

const TYPED = {
  name: 'Testy McTestface',
  phone: '069 000 1234',
  message: 'Tavan i varur ne sallon, rreth 40 m2, Rruga e Testit 7',
};

type Win = { dataLayer?: unknown[] };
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

const MESSAGES = { sq, en };
type Locale = keyof typeof MESSAGES;

function mount(ui: ReactElement, locale: Locale) {
  return render(
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="Europe/Tirane">
      {ui}
    </NextIntlClientProvider>
  );
}

function fill(form: HTMLFormElement, values: Record<string, string>) {
  for (const [field, value] of Object.entries(values)) {
    const input = form.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(`[name="${field}"]`);
    if (!input) throw new Error(`The form has no field named "${field}"`);
    fireEvent.change(input, { target: { value } });
  }
}

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  win.dataLayer = [];
  captcha.ticked = true;
  captcha.mounts = 0;
  fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  // The forms log a failed delivery to the console. Keep the test output readable.
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  delete win.dataLayer;
});

const QUOTE = { event: 'form_success', form_name: 'estimate', lead_type: 'form' };
const WHATSAPP = { event: 'form_success', form_name: 'whatsapp', lead_type: 'form' };

const TEXT = {
  sq: {
    done: sq.contact.form.successMessage,
    failed: /Kërkesa nuk u dërgua/,
    whatsapp: 'Dërgo në WhatsApp',
    again: 'Dërgo një kërkesë tjetër',
    hint: /Nuk jam robot/,
  },
  en: {
    done: en.contact.form.successMessage,
    failed: /Your request was not sent/,
    whatsapp: 'Send via WhatsApp',
    again: 'Send another request',
    hint: /not a robot/,
  },
};

describe.each(['sq', 'en'] as const)('quote request form (%s)', (locale) => {
  const text = TEXT[locale];
  const open = () => {
    const form = mount(<ContactForm />, locale).container.querySelector('form')!;
    fill(form, { ...TYPED, service: 'gypsum' });
    return form;
  };
  const sent = (call = 0) => JSON.parse(fetchMock.mock.calls[call][1].body as string) as Record<string, string>;

  it('pushes exactly one form_success after Formspree confirms', async () => {
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(open());
    await screen.findByText(text.done);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(sent()['g-recaptcha-response']).toBe('test-token-1');
    expect(layer()).toStrictEqual([QUOTE]);
  });

  it.each([
    ['a server error', () => Promise.resolve(answer(500, { ok: false, error: 'Server error' }))],
    ['a rejected CAPTCHA', () => Promise.resolve(answer(400, { ok: false, error: 'Please complete the reCAPTCHA' }))],
    ['a 2xx answer that does not say ok', () => Promise.resolve(answer(200, { ok: false }))],
    ['a 2xx answer without the ok field', () => Promise.resolve(answer(200, { next: '/thanks' }))],
    ['a 2xx answer with an empty body', () => Promise.resolve(answer(200, undefined))],
    ['a 2xx answer that is not an object', () => Promise.resolve(answer(200, 'ok'))],
    ['a network failure', () => Promise.reject(new TypeError('Failed to fetch'))],
  ])('pushes nothing after %s', async (_label, respond) => {
    fetchMock.mockImplementation(respond);
    fireEvent.submit(open());
    await screen.findByText(text.failed);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(layer()).toStrictEqual([]);
  });

  it('sends and counts once when submitted twice in a row', async () => {
    let release!: (value: unknown) => void;
    fetchMock.mockReturnValue(new Promise((resolve) => (release = resolve)));
    const form = open();
    fireEvent.submit(form);
    fireEvent.submit(form);
    fireEvent.click(form.querySelector('button[type="submit"]')!);
    release(SUCCESS());
    await screen.findByText(text.done);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(layer()).toStrictEqual([QUOTE]);
  });

  it('counts a retry that succeeds after a failure once', async () => {
    fetchMock.mockResolvedValueOnce(answer(500, { ok: false })).mockResolvedValueOnce(SUCCESS());
    const form = open();
    fireEvent.submit(form);
    await screen.findByText(text.failed);
    expect(layer()).toStrictEqual([]);
    // The failed attempt spent its token: the checkbox is mounted again and gives a new one.
    await waitFor(() => expect(captcha.mounts).toBe(2));
    fireEvent.submit(form);
    await screen.findByText(text.done);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(sent(1)['g-recaptcha-response']).toBe('test-token-2');
    expect(layer()).toStrictEqual([QUOTE]);
  });

  it('counts a second request sent from the same form as a second lead', async () => {
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(open());
    await screen.findByText(text.done);
    fireEvent.click(screen.getByText(text.again));
    const form = document.querySelector('form')!;
    fill(form, { ...TYPED, service: 'painting' });
    await waitFor(() => expect(captcha.mounts).toBe(2));
    fireEvent.submit(form);
    await screen.findByText(text.done);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(layer()).toStrictEqual([QUOTE, QUOTE]);
  });

  it('sends and pushes nothing while the "not a robot" box is unticked', async () => {
    captcha.ticked = false;
    fireEvent.submit(open());
    await screen.findByText(text.hint);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(layer()).toStrictEqual([]);
  });

  it('sends and pushes nothing for a bot that fills the hidden field', async () => {
    const form = open();
    fill(form, { company: 'Spam Ltd' });
    fireEvent.submit(form);
    await screen.findByText(text.done);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(layer()).toStrictEqual([]);
  });

  it('pushes nothing while the visitor only types', async () => {
    const form = open();
    fireEvent.focus(form.querySelector('input[name="name"]')!);
    fireEvent.blur(form.querySelector('input[name="name"]')!);
    await waitFor(() => expect(captcha.mounts).toBe(1));
    expect(layer()).toStrictEqual([]);
  });

  it('still shows success when the dataLayer is blocked', async () => {
    win.dataLayer = { push: () => { throw new Error('blocked'); } } as unknown as unknown[];
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(open());
    await screen.findByText(text.done);
  });

  it('puts nothing the visitor typed into the dataLayer', async () => {
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(open());
    await screen.findByText(text.done);
    // The details did reach Formspree...
    expect(sent()).toMatchObject({ name: TYPED.name, phone: TYPED.phone, message: TYPED.message, language: locale });
    // ...and none of them, nor the service chosen, the language or the page, reached GTM.
    const pushed = JSON.stringify(layer());
    for (const value of [...Object.values(TYPED), 'gypsum', sent().service, 'form_locale', 'page_path']) {
      expect(pushed).not.toContain(value);
    }
    expect(Object.keys(layer()[0] as object).sort()).toEqual(['event', 'form_name', 'lead_type']);
  });

  describe('WhatsApp fallback after a failed delivery', () => {
    // jsdom cannot open a new tab. The link is real; only the navigation is stopped here.
    const stay = (e: Event) => e.preventDefault();
    beforeEach(() => document.addEventListener('click', stay));
    afterEach(() => document.removeEventListener('click', stay));

    const fail = async () => {
      fetchMock.mockResolvedValue(answer(500, { ok: false }));
      const form = open();
      fireEvent.submit(form);
      await screen.findByText(text.failed);
      return { form, link: screen.getByText(text.whatsapp).closest('a')! };
    };

    it('is not offered, and nothing is pushed, before a delivery has failed', () => {
      open();
      expect(screen.queryByText(text.whatsapp)).toBeNull();
      expect(layer()).toStrictEqual([]);
    });

    it('pushes one form_success with form_name whatsapp at the hand-off', async () => {
      const { link } = await fail();
      expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
      expect(link.hasAttribute('data-track-location')).toBe(false);
      expect(layer()).toStrictEqual([]);
      fireEvent.click(link);
      expect(layer()).toStrictEqual([WHATSAPP]);
    });

    it('counts the hand-off once however often the button is pressed', async () => {
      const { link } = await fail();
      fireEvent.click(link);
      fireEvent.click(link);
      fireEvent.click(link);
      expect(layer()).toStrictEqual([WHATSAPP]);
    });

    it('counts it once even when delivery fails again and the button is shown anew', async () => {
      const { form, link } = await fail();
      fireEvent.click(link);
      await waitFor(() => expect(captcha.mounts).toBe(2));
      fireEvent.submit(form);
      await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
      await waitFor(() => expect(captcha.mounts).toBe(3));
      fireEvent.click(screen.getByText(text.whatsapp).closest('a')!);
      expect(layer()).toStrictEqual([WHATSAPP]);
    });

    it('keeps what the visitor typed out of the dataLayer', async () => {
      const { link } = await fail();
      // The message itself carries the details to WhatsApp.
      expect(decodeURIComponent(link.getAttribute('href')!)).toContain(TYPED.name);
      fireEvent.click(link);
      const pushed = JSON.stringify(layer());
      for (const value of Object.values(TYPED)) expect(pushed).not.toContain(value);
    });

    it('offers the phone number as a tracked link inside the form', async () => {
      const { form } = await fail();
      const call = form.querySelector('a[href^="tel:"]')!;
      expect(call.getAttribute('href')).toMatch(/^tel:\+355\d+$/);
      expect(call.getAttribute('data-track-location')).toBe('form');
      fireEvent.click(call);
      expect(layer()).toStrictEqual([]);
    });
  });
});

// A job application is not a customer lead and the tracking standard has no name for it, so
// the form sends its data to the inbox and tells GTM nothing.
describe.each(['sq', 'en'] as const)('job application form (%s)', (locale) => {
  const done = locale === 'sq' ? /Aplikimi u dërgua/ : /Application sent/;
  const failed = locale === 'sq' ? /Ndodhi një gabim/ : /An error occurred/;
  const open = async () => {
    const form = mount(<JobApplyForm />, locale).container.querySelector('form')!;
    fill(form, { nationality: 'albanian' });
    fill(form, { name: TYPED.name, phone: TYPED.phone, trade: 'painting', message: TYPED.message });
    await waitFor(() => expect(form.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled).toBe(false));
    return form;
  };

  it('pushes nothing when the application is delivered', async () => {
    fetchMock.mockResolvedValue(SUCCESS());
    fireEvent.submit(await open());
    await screen.findByText(done);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(layer()).toStrictEqual([]);
  });

  it('pushes nothing when delivery fails', async () => {
    fetchMock.mockResolvedValue(answer(500, { ok: false }));
    fireEvent.submit(await open());
    await screen.findByText(failed);
    expect(layer()).toStrictEqual([]);
  });

  it('does not show success for a 2xx answer that does not say ok', async () => {
    fetchMock.mockResolvedValue(answer(200, { ok: false }));
    fireEvent.submit(await open());
    await screen.findByText(failed);
    expect(screen.queryByText(done)).toBeNull();
  });
});
