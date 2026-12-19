'use client';

import { trackEvent } from '@/lib/analytics';

const AGENCY_URL =
  'https://www.klikoom.com/?utm_source=client_footer&utm_medium=referral&utm_campaign=torra-gips';

export default function AgencyCreditLink() {
  const handleClick = () => {
    trackEvent('agency_credit_click', { link_url: AGENCY_URL, link_text: 'Klikoom' });
  };

  return (
    <a
      href={AGENCY_URL}
      target="_blank"
      rel="noopener"
      onClick={handleClick}
      className="text-neutral-400 hover:text-white transition-colors"
    >
      Klikoom
    </a>
  );
}
