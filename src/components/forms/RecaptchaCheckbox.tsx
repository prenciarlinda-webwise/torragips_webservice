'use client';

import { useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';
import { RECAPTCHA_SITE_KEY, loadRecaptcha } from '@/lib/formspree';

type Props = {
  /** Called with the token once the box is ticked, and with '' when it expires. */
  onChange: (token: string) => void;
  /** Called if Google's script cannot be loaded (blocked, offline). */
  onError?: () => void;
};

// Google's "I'm not a robot" checkbox. A token is single-use: to ask for a new one
// after a failed submission, remount this component with a new `key`.
export default function RecaptchaCheckbox({ onChange, onError }: Props) {
  const locale = useLocale();
  const box = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onChange, onError });

  useEffect(() => {
    handlers.current = { onChange, onError };
  });

  useEffect(() => {
    let cancelled = false;

    loadRecaptcha(locale)
      .then((grecaptcha) => {
        const el = box.current;
        if (cancelled || !el || el.childElementCount > 0) return;
        grecaptcha.render(el, {
          sitekey: RECAPTCHA_SITE_KEY,
          // The standard widget is 304px wide; narrow phones get the compact one.
          size: el.offsetWidth < 304 ? 'compact' : 'normal',
          callback: (token) => handlers.current.onChange(token),
          'expired-callback': () => handlers.current.onChange(''),
          'error-callback': () => handlers.current.onChange(''),
        });
      })
      .catch(() => {
        if (!cancelled) handlers.current.onError?.();
      });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  return <div ref={box} className="min-h-[78px]" />;
}
