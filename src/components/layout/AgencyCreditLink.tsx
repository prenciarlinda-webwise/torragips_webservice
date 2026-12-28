const AGENCY_URL =
  'https://klikoom.com/?utm_source=client_footer&utm_medium=referral&utm_campaign=torra-gips';

export default function AgencyCreditLink() {
  return (
    <a
      href={AGENCY_URL}
      target="_blank"
      rel="noopener"
      className="text-neutral-400 hover:text-white transition-colors"
    >
      Klikoom
    </a>
  );
}
