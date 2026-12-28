// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { StrictMode } from 'react';
import PageContext from '@/components/PageContext';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

type Win = { dataLayer?: unknown[] };
const win = window as unknown as Win;

beforeEach(() => {
  win.dataLayer = [];
  pathname = '/';
});
afterEach(() => {
  cleanup();
  delete win.dataLayer;
});

describe('PageContext', () => {
  it('pushes page_context once on the first load', () => {
    render(<PageContext />);
    expect(win.dataLayer).toStrictEqual([{ event: 'page_context', page_type: 'home' }]);
  });

  it('pushes again after each client-side route change, and only then', () => {
    const view = render(<PageContext />);
    pathname = '/patinim/';
    view.rerender(<PageContext />);
    view.rerender(<PageContext />);
    pathname = '/punime-gipsi-tirane/';
    view.rerender(<PageContext />);
    pathname = '/kontakt/';
    view.rerender(<PageContext />);
    expect(win.dataLayer).toStrictEqual([
      { event: 'page_context', page_type: 'home' },
      { event: 'page_context', page_type: 'service' },
      { event: 'page_context', page_type: 'service_location' },
      { event: 'page_context', page_type: 'contact' },
    ]);
  });

  it('gives the English pages the same types as the Albanian ones', () => {
    pathname = '/en/';
    const view = render(<PageContext />);
    for (const next of ['/en/wall-plastering/', '/en/gypsum-works-tirana/', '/en/contact/']) {
      pathname = next;
      view.rerender(<PageContext />);
    }
    expect(win.dataLayer).toStrictEqual([
      { event: 'page_context', page_type: 'home' },
      { event: 'page_context', page_type: 'service' },
      { event: 'page_context', page_type: 'service_location' },
      { event: 'page_context', page_type: 'contact' },
    ]);
  });

  it('pushes again when the visitor switches language on the same page', () => {
    pathname = '/rreth-nesh/';
    const view = render(<PageContext />);
    pathname = '/en/about/';
    view.rerender(<PageContext />);
    expect(win.dataLayer).toStrictEqual([
      { event: 'page_context', page_type: 'about' },
      { event: 'page_context', page_type: 'about' },
    ]);
  });

  it('pushes once per page even when React runs effects twice', () => {
    render(
      <StrictMode>
        <PageContext />
      </StrictMode>
    );
    expect(win.dataLayer).toStrictEqual([{ event: 'page_context', page_type: 'home' }]);
  });
});
