import { useLocale } from 'next-intl';
import BeforeAfterSlider from '@/components/features/BeforeAfterSlider';

// Drag-to-compare pairs. The best pair is the SAME room photographed from the SAME
// spot before and after the work. To add one, drop both files in
// /public/images/gallery/ and append an entry here; the layout adapts to the count.
const PAIRS = [
  {
    before: {
      src: '/images/gallery/tavan-gipsi-korridor-profil-led-1.jpeg',
      sq: 'Tavan gipsi në korridor pas montimit të pllakave, me kanal për profil LED',
      en: 'Gypsum corridor ceiling after the boards are mounted, with an LED profile channel',
    },
    after: {
      src: '/images/gallery/tavan-gipsi-korridor-profil-led-patinim-1.webp',
      sq: 'Tavan gipsi në korridor pas patinimit, me profil LED dhe kapakë revizioni',
      en: 'Gypsum corridor ceiling after plastering, with an LED profile and access hatches',
    },
  },
];

export default function StageCompare() {
  const sq = useLocale() === 'sq';

  const steps = sq
    ? [
        ['Montimi', 'Pllakat Knauf ose Rigips fiksohen në konstruksion metalik të niveluar me lazer, me kanalet e profilit LED të prera në vend.'],
        ['Patinimi', 'Fugat armohen dhe e gjithë sipërfaqja patinohet e lëmohet, derisa bashkimet të mos dallohen më.'],
        ['Gati për lyerje', 'Sipërfaqja dorëzohet e sheshtë dhe e pastër, gati për bojën përfundimtare.'],
      ]
    : [
        ['Mounting', 'Knauf or Rigips boards are fixed to a laser-levelled metal frame, with the LED profile channels cut in place.'],
        ['Plastering', 'Joints are reinforced and the whole surface is plastered and sanded until the seams can no longer be seen.'],
        ['Ready for paint', 'The surface is handed over flat and clean, ready for the final coat.'],
      ];

  return (
    <section className="section-padding bg-plaster-100">
      <div className="container-custom grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <div className="sec-head is-stack">
            <h2 className="h2">{sq ? 'Punime Gipsi: Nga Montimi te Patinimi' : 'Gypsum Works: From Mounting to Plastering'}</h2>
            <p className="lead">
              {sq
                ? 'Tërhiqni vijën për të krahasuar dy fazat e punës në tavanet e korridoreve: pllakat e sapomontuara dhe sipërfaqen e patinuar.'
                : 'Drag the line to compare two stages of our corridor ceilings: freshly mounted boards and the plastered surface.'}
            </p>
          </div>
          <ol className="space-y-5">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-cta text-sm font-extrabold text-cta-ink">
                  {i + 1}
                </span>
                <p className="text-ink-600">
                  <strong className="block text-ink-900">{title}</strong>
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className={PAIRS.length > 1 ? 'grid gap-5 sm:grid-cols-2' : 'mx-auto w-full max-w-md lg:max-w-lg'}>
          {PAIRS.map((pair) => (
            <BeforeAfterSlider
              key={pair.before.src}
              before={{
                src: pair.before.src,
                alt: sq ? pair.before.sq : pair.before.en,
                label: sq ? 'Pas montimit' : 'After mounting',
              }}
              after={{
                src: pair.after.src,
                alt: sq ? pair.after.sq : pair.after.en,
                label: sq ? 'Pas patinimit' : 'After plastering',
              }}
              controlLabel={sq ? 'Krahaso dy fazat e punës' : 'Compare the two stages of work'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
