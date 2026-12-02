import Image from 'next/image';
import { useLocale } from 'next-intl';

// Photos of the most recent job. To show a newer project, replace this list (and the
// files in /public/images/gallery/); the layout adapts to the number of photos.
// Later this list can come from the dashboard instead of being edited here.
const PHOTOS = [
  {
    src: '/images/gallery/tavan-gipsi-me-nivele-kanal-led-1.webp',
    sq: 'Tavan gipsi me nivele dhe kanal për profil LED, në fazën e patinimit',
    en: 'Multi-level gypsum ceiling with an LED profile channel, at the plastering stage',
  },
  {
    src: '/images/gallery/tavan-gipsi-korridor-profil-led-patinim-1.webp',
    sq: 'Tavan gipsi në korridor me profil LED dhe kapakë revizioni',
    en: 'Gypsum corridor ceiling with an LED profile and access hatches',
  },
  {
    src: '/images/gallery/tavan-gipsi-dhome-patinim-1.webp',
    sq: 'Tavan gipsi i patinuar në dhomë me dritare të mëdha',
    en: 'Plastered gypsum ceiling in a room with large windows',
  },
  {
    src: '/images/gallery/tavan-gipsi-kanal-led-patinim-1.webp',
    sq: 'Tavan gipsi me kanal LED gjatë patinimit',
    en: 'Gypsum ceiling with an LED channel during plastering',
  },
  {
    src: '/images/gallery/tavan-gipsi-tra-e-veshur-patinim-1.webp',
    sq: 'Tavan gipsi dhe tra i veshur me gips, gati për lyerje',
    en: 'Gypsum ceiling and a gypsum-clad beam, ready for painting',
  },
];

export default function LatestProject() {
  const locale = useLocale();
  const sq = locale === 'sq';

  return (
    <section className="section-padding bg-plaster-50">
      <div className="container-custom">
        <div className="sec-head">
          <h2 className="h2">{sq ? 'Punime Gipsi nga Projekti Ynë i Fundit' : 'Gypsum Works from Our Latest Project'}</h2>
          <p className="lead">
            {sq
              ? 'Foto reale nga kantieri: tavane gipsi me nivele dhe kanale për profile LED, në fazën e patinimit para lyerjes.'
              : 'Real photos from the job site: multi-level gypsum ceilings with LED profile channels, at the plastering stage before painting.'}
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-5">
          {PHOTOS.map((photo, i) => (
            <li
              key={photo.src}
              // With an odd count the first photo spans the full row on phones, so no cell is left empty.
              className={PHOTOS.length % 2 === 1 && i === 0 ? 'col-span-2 md:col-span-1' : undefined}
            >
              <div className={`frame ${PHOTOS.length % 2 === 1 && i === 0 ? 'aspect-[4/3] md:aspect-[3/4]' : 'aspect-[3/4]'}`}>
                <Image
                  src={photo.src}
                  alt={sq ? photo.sq : photo.en}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                  className="!object-cover"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
