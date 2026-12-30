'use client';

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { useLocale } from 'next-intl';

// Google reCAPTCHA v2, the "I'm not a robot" checkbox, for the quote form and the job
// application form. Formspree checks the visitor's answer on its side with the secret key of
// the same reCAPTCHA site (set in the form's settings at Formspree), so the key used here has
// to be the site key of that pair, and the reCAPTCHA site has to be of the v2 checkbox type.
//
// Google's script is loaded the first time a form asks for its box (`active`), not on every
// page view. The space the box takes is kept free from the start (.recaptcha-slot in
// app/globals.css), so the form does not jump when the box is drawn.

// Public by design. A production build stops without it (src/lib/required-env.mjs).
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

const SCRIPT_SRC = 'https://www.google.com/recaptcha/api.js?render=explicit';
// Width of the standard widget in pixels. A narrower space (a phone) gets the compact one.
const NORMAL_WIDTH = 304;
// How long Google gets to answer before the form treats the box as not loaded.
const LOAD_TIMEOUT_MS = 10_000;

type Grecaptcha = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, parameters: { sitekey: string; size: 'normal' | 'compact' }) => number;
  getResponse: (widgetId: number) => string;
  reset: (widgetId: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

export type RecaptchaHandle = {
  // The visitor's answer: a token once the box is ticked, an empty string while it is not
  // (not drawn yet, not ticked, or the answer ran out), and null when there is no box to
  // tick (Google's script did not load, or the site key is missing). After a failed load the
  // call also starts another try, so a form sent again may find the box.
  answer: () => string | null;
  // Unticks the box. Google accepts an answer once, so a form that failed needs a new one
  // before it is sent again.
  reset: () => void;
};

let api: Promise<Grecaptcha> | null = null;

// Loads Google's script once, in the language of the page. A failed load is forgotten, so
// the next try loads it again.
function loadApi(locale: string): Promise<Grecaptcha> {
  api ??= new Promise<Grecaptcha>((resolve, reject) => {
    // A blocked script can also hang without ever reporting an error.
    window.setTimeout(() => reject(new Error('reCAPTCHA did not load in time')), LOAD_TIMEOUT_MS);
    const whenLoaded = () => {
      const grecaptcha = window.grecaptcha;
      if (grecaptcha) grecaptcha.ready(() => resolve(grecaptcha));
      else reject(new Error('reCAPTCHA did not load'));
    };
    if (window.grecaptcha) {
      whenLoaded();
      return;
    }
    const script = document.createElement('script');
    script.src = `${SCRIPT_SRC}&hl=${locale}`;
    script.async = true;
    script.onload = whenLoaded;
    script.onerror = () => {
      script.remove();
      reject(new Error('reCAPTCHA did not load'));
    };
    document.head.append(script);
  }).catch((error: unknown) => {
    api = null;
    throw error;
  });
  return api;
}

type Props = {
  // Draw the box. False until the visitor first touches the form (or opens its popup).
  active: boolean;
  ref?: Ref<RecaptchaHandle>;
};

export default function RecaptchaCheckbox({ active, ref }: Props) {
  const locale = useLocale();
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  // True after Google's script failed to load, until another try is started.
  const failed = useRef(false);
  const [attempt, setAttempt] = useState(0);

  useImperativeHandle(
    ref,
    () => ({
      answer: () => {
        if (widgetId.current !== null) return window.grecaptcha?.getResponse(widgetId.current) ?? null;
        if (!SITE_KEY) return null;
        if (!failed.current) return '';
        failed.current = false;
        setAttempt((n) => n + 1);
        return null;
      },
      reset: () => {
        if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
      },
    }),
    []
  );

  useEffect(() => {
    if (!active || !SITE_KEY || widgetId.current !== null) return;
    let gone = false;
    loadApi(locale)
      .then((grecaptcha) => {
        const element = container.current;
        if (gone || !element || widgetId.current !== null) return;
        widgetId.current = grecaptcha.render(element, {
          sitekey: SITE_KEY,
          size: element.clientWidth < NORMAL_WIDTH ? 'compact' : 'normal',
        });
      })
      // No box. The form says so when the visitor sends it (answer() gives null).
      .catch(() => {
        if (!gone) failed.current = true;
      });
    return () => {
      gone = true;
    };
  }, [active, attempt, locale]);

  return (
    <div className="recaptcha-slot">
      <div ref={container} />
    </div>
  );
}
