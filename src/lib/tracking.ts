// The only place the site talks to the dataLayer. GTM is the only tag loader: the site
// pushes the two events below and nothing else, and GTM turns them into GA4 events.
// Phone and email clicks need no code here. GTM reads them from the link's href and its
// data-track-location attribute (see components/PhoneLink.tsx).
//
// The names and values are a fixed contract shared by every site that uses the same GTM
// container. Do not add events, parameters or enum values here.

export const PAGE_TYPES = [
  'home',
  'service',
  'location',
  'service_location',
  'blog',
  'contact',
  'about',
  'legal',
  'other',
] as const
export type PageType = (typeof PAGE_TYPES)[number]

export const FORM_NAMES = ['contact', 'estimate', 'booking', 'callback', 'whatsapp'] as const
export type FormName = (typeof FORM_NAMES)[number]

export const LEAD_TYPES = ['form', 'booking'] as const
export type LeadType = (typeof LEAD_TYPES)[number]

export const TRACK_LOCATIONS = ['header', 'hero', 'body', 'sticky', 'footer', 'form'] as const
export type TrackLocation = (typeof TRACK_LOCATIONS)[number]

export type PageContextEvent = { event: 'page_context'; page_type: PageType }
export type FormSuccessEvent = { event: 'form_success'; form_name: FormName; lead_type: LeadType }
type TrackingEvent = PageContextEvent | FormSuccessEvent

function isOneOf<T extends string>(allowed: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value)
}

// A blocked or missing dataLayer must never break a page or a form, so nothing here throws.
function push(event: TrackingEvent): void {
  try {
    if (typeof window === 'undefined') return
    const w = window as unknown as { dataLayer?: unknown[] }
    w.dataLayer = w.dataLayer || []
    w.dataLayer.push(event)
  } catch {
    // Deliberately ignored.
  }
}

// Once per page load and per client-side route change (components/PageContext.tsx).
export function trackPageContext(pageType: PageType): void {
  if (!isOneOf(PAGE_TYPES, pageType)) return
  push({ event: 'page_context', page_type: pageType })
}

// Once per lead, and only after the server has confirmed the submission (or, for a form that
// hands off to WhatsApp, at the moment of hand-off). Never on a button click, a browser
// submit event or a passed validation. Carries no personal data and no free text.
export function trackFormSuccess(formName: FormName, leadType: LeadType): void {
  if (!isOneOf(FORM_NAMES, formName) || !isOneOf(LEAD_TYPES, leadType)) return
  push({ event: 'form_success', form_name: formName, lead_type: leadType })
}
