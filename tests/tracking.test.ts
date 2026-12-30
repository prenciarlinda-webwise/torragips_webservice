// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  FORM_NAMES,
  LEAD_TYPES,
  PAGE_TYPES,
  TRACK_LOCATIONS,
  trackFormSuccess,
  trackPageContext,
  type FormName,
  type LeadType,
  type PageType,
} from '@/lib/tracking'

type Win = { dataLayer?: unknown }
const win = window as unknown as Win
const layer = () => win.dataLayer as unknown[]

beforeEach(() => {
  win.dataLayer = []
})
afterEach(() => {
  delete win.dataLayer
})

describe('the contract', () => {
  it('has exactly the agreed values', () => {
    expect([...PAGE_TYPES]).toEqual([
      'home', 'service', 'location', 'service_location', 'blog', 'contact', 'about', 'legal', 'other',
    ])
    expect([...FORM_NAMES]).toEqual([
      'contact', 'estimate', 'emergency', 'offer', 'booking', 'callback', 'careers', 'partner',
    ])
    expect([...LEAD_TYPES]).toEqual(['form', 'booking'])
    expect([...TRACK_LOCATIONS]).toEqual(['header', 'hero', 'body', 'sticky', 'footer', 'form'])
  })
})

describe('trackFormSuccess', () => {
  it('pushes exactly the contract shape and nothing else', () => {
    for (const formName of FORM_NAMES) {
      for (const leadType of LEAD_TYPES) {
        win.dataLayer = []
        trackFormSuccess(formName, leadType)
        expect(layer()).toStrictEqual([{ event: 'form_success', form_name: formName, lead_type: leadType }])
      }
    }
  })

  it('pushes nothing for a value outside the enums', () => {
    trackFormSuccess('newsletter' as FormName, 'form')
    trackFormSuccess('whatsapp' as FormName, 'form')
    trackFormSuccess('contact', 'lead' as LeadType)
    trackFormSuccess('' as FormName, '' as LeadType)
    trackFormSuccess(undefined as unknown as FormName, null as unknown as LeadType)
    trackFormSuccess({ toString: () => 'contact' } as unknown as FormName, 'form')
    expect(layer()).toStrictEqual([])
  })

  it('creates the dataLayer when GTM has not loaded yet', () => {
    delete win.dataLayer
    trackFormSuccess('estimate', 'form')
    expect(layer()).toStrictEqual([{ event: 'form_success', form_name: 'estimate', lead_type: 'form' }])
  })

  it('never throws into the page when the dataLayer is broken or blocked', () => {
    win.dataLayer = { push: () => { throw new Error('blocked') } }
    expect(() => trackFormSuccess('contact', 'form')).not.toThrow()
    win.dataLayer = Object.freeze({})
    expect(() => trackFormSuccess('contact', 'form')).not.toThrow()
    Object.defineProperty(window, 'dataLayer', { configurable: true, get() { throw new Error('denied') } })
    expect(() => trackFormSuccess('contact', 'form')).not.toThrow()
    expect(() => trackPageContext('home')).not.toThrow()
    Object.defineProperty(window, 'dataLayer', { configurable: true, writable: true, value: [] })
  })
})

describe('trackPageContext', () => {
  it('pushes exactly the contract shape and nothing else', () => {
    for (const pageType of PAGE_TYPES) {
      win.dataLayer = []
      trackPageContext(pageType)
      expect(layer()).toStrictEqual([{ event: 'page_context', page_type: pageType }])
    }
  })

  it('pushes nothing for a value outside the enum', () => {
    trackPageContext('landing' as PageType)
    trackPageContext('' as PageType)
    trackPageContext(undefined as unknown as PageType)
    expect(layer()).toStrictEqual([])
  })
})
