import type { SpecPageContent } from './types';
import { COMPANY } from '@/lib/constants';

const IMG = '/images/services/gypsum';

export const home: Record<'sq' | 'en', SpecPageContent> = {
  sq: {
    metaTitle: `Punime Gipsi - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Punime gipsi me pllaka Knauf dhe Rigips 12.5mm dhe profile 0.6mm. Matje në objekt dhe preventiv falas brenda 48 orësh. Telefononi ${COMPANY.phone}.`,
    h1: 'Punime Gipsi',
    answer:
      'Torra Gips realizon punime gipsi në Tiranë, Durrës dhe në të gjithë Shqipërinë, me pllaka Knauf dhe Rigips 12.5mm mbi profile të zinkuara 0.6mm. Montojmë tavane të varura, mure ndarëse dhe veshje muresh, me matje me lazer në objektin tuaj dhe preventiv falas brenda 48 orësh.',
    cta: {
      call: `Telefono Tani ${COMPANY.phone}`,
      whatsapp: 'Dërgo Planimetrinë në WhatsApp',
      whatsappMessage: "Përshëndetje Torra Gips, dua t'ju dërgoj planimetrinë për punime gipsi.",
    },
    sections: [
      {
        id: 'llojet-e-punimeve',
        title: 'Llojet e Punimeve të Gipsit',
        paragraphs: [
          'Torra Gips ekzekuton sisteme të plota të ndërtimit të thatë për apartamente, vila private, zyra, klinika, hotele dhe objekte komerciale. Çdo konstruksion montohet sipas normave teknike të prodhuesit, me profile 0.6mm dhe pllaka origjinale 12.5mm, pa improvizime në strukturë apo në materiale.',
        ],
        items: [
          {
            title: 'Tavane të Varura me Gips',
            text: 'Montojmë tavane të varura të sheshta mbi profile metalike të zinkuara UD dhe CD me trashësi 0.6mm. Varëset fiksohen në soletë me upa metalike dhe distanca e profileve mbajtëse nuk kalon 50cm, gjë që eliminon lëshimin dhe çarjet me kalimin e kohës. Pllaka Knauf ose Rigips 12.5mm vidhoset në mënyrë të kryqëzuar dhe çdo hapje për spote, grila ajrimi apo kapakë inspektimi pritet sipas projektit elektrik.',
            image: `${IMG}/dhome-gjumi-tavan-gipsi-4.webp`,
            alt: 'Tavan i varur me gips me hapje për spote',
          },
          {
            title: 'Tavane Dekorative me LED',
            text: 'Realizojmë tavane me nivele, kanale të fshehura për shirita LED, profile hije (shadow gap) rreth perimetrit dhe kuti të fshehura për perde. Çdo kënd nivelohet me lazer 360 gradë dhe përforcohet me këndore alumini, sepse drita anësore e LED-it nxjerr në pah çdo valëzim të sipërfaqes. Kanalet LED dhe kutitë e perdeve maten në metër linear dhe pozicionohen bashkë me elektricistin përpara mbylljes së tavanit.',
            image: '/images/gallery/tavan-gipsi-dekorativ-kaseta-1.jpeg',
            alt: 'Tavan dekorativ gipsi me kaseta gjatë montimit',
          },
          {
            title: 'Mure Ndarëse me Gips',
            text: 'Ndërtojmë mure ndarëse me gips që zëvendësojnë muraturën me tullë, me peshë shumë më të ulët mbi soletë dhe montim disa herë më të shpejtë. Konstruksioni realizohet me profile CW dhe UW 50mm, 75mm ose 100mm, me shirit izolues në të gjithë perimetrin dhe pllakë 12.5mm nga të dyja anët. Brenda murit kalojnë pa prerje tubat elektrikë dhe hidraulikë, ndërsa kasat e dyerve përforcohen me profile UA.',
            image: '/images/gallery/tavan-gipsi-korridor-profil-led-1.jpeg',
            alt: 'Mure dhe tavan gipsi në korridor me kanal për profil LED',
          },
          {
            title: 'Veshje Muresh me Gips',
            text: 'Për mure të shtrembra prej betoni ose tulle aplikojmë veshje me konstruksion metalik, e njohur edhe si kartonxhes. Veshja krijon një sipërfaqe plotësisht të drejtë, fsheh instalimet dhe lë hapësirë për izolim pas pllakës. Mbi të njëjtin konstruksion montojmë edhe mure televizori, niçe të ndriçuara dhe panele dekorative 3D.',
            image: '/images/gallery/panele-3d-mur-dekorativ-led-1.jpeg',
            alt: 'Mur dekorativ me panele 3D dhe ndriçim LED anësor',
          },
        ],
      },
      {
        title: 'Sistemet Speciale të Gipsit',
        paragraphs: [
          'Pllaka standarde e bardhë nuk mjafton për çdo ambient. Sipas funksionit të dhomës, Torra Gips zgjedh pllakën dhe izolimin që i përgjigjen lagështirës, zjarrit, nxehtësisë ose zhurmës.',
        ],
        items: [
          {
            title: 'Sisteme Kundër Lagështirës (H2)',
            text: 'Në banja, kuzhina, lavanderi dhe kate përdhese montojmë pllaka gipsi jeshile H2, të impregnuara kundër lagështirës. Pllaka H2 thith shumë më pak ujë se pllaka standarde dhe montohet mbi profile të zinkuara, me vida të trajtuara kundër ndryshkut.',
          },
          {
            title: 'Sisteme Kundër Zjarrit (DF)',
            text: 'Për kafaze shkallësh, dhoma teknike, kanale oxhaqesh dhe ambiente komerciale montojmë pllaka gipsi të kuqe DF, me bërthamë të përforcuar me fibra xhami. Konstruksioni ndërtohet me një ose dy shtresa pllake, sipas klasës së rezistencës ndaj zjarrit që kërkon projekti.',
          },
          {
            title: 'Izolim Termik me Lesh Guri',
            text: 'Veshja e mureve të jashtme nga brenda me lesh guri 5cm ose 10cm ul humbjet e nxehtësisë në dimër dhe nxehjen e ambientit në verë. Leshi i gurit vendoset mes profileve pa lënë boshllëqe dhe mbulohet me pllakë gipsi 12.5mm.',
          },
          {
            title: 'Izolim Akustik me Pllakë të Dyfishtë',
            text: 'Mes dhomave të gjumit, zyrave dhe ambienteve shëndetësore ndërtojmë mure me lesh guri me dendësi të lartë, shirit akustik perimetral dhe pllakë të dyfishtë 12.5mm nga secila anë. Ky sistem ul ndjeshëm kalimin e zërit në krahasim me një mur me një shtresë pllake.',
          },
        ],
      },
      {
        title: 'Specifikimet Teknike të Punimeve të Gipsit',
        table: {
          head: ['Lloji i Punimit', 'Pllaka e Gipsit', 'Konstruksioni', 'Afati Mesatar në Apartament 2+1'],
          rows: [
            ['Tavan i varur i sheshtë', 'Knauf ose Rigips 12.5mm e bardhë', 'Profile UD dhe CD 0.6mm me varëse', '3 deri në 4 ditë pune'],
            ['Tavan dekorativ me LED', 'Knauf ose Rigips 12.5mm', 'Profile të dyfishta me kanal LED', '5 deri në 7 ditë pune'],
            ['Tavan për banjë dhe kuzhinë', 'Pllakë jeshile H2 kundër lagështirës', 'Profile të zinkuara antikorrozion', '1 deri në 2 ditë pune'],
            ['Mur ndarës me izolim akustik', 'Pllakë e dyfishtë 12.5mm', 'Profile CW dhe UW me lesh guri', '4 deri në 6 ditë pune'],
            ['Sistem kundër zjarrit', 'Pllakë e kuqe DF 12.5mm ose 15mm', 'Konstruksion i certifikuar me lesh guri', 'Sipas projektit'],
          ],
        },
        after: [
          'Cilësia e një punimi gipsi varet po aq nga bashkimet sa nga pllaka. Fugat i mbushim me Knauf Uniflott ose Fugenfüller dhe i përforcojmë me shirit letre të mikroperforuar ose shirit fibre xhami, që nyjet e tavanit të mos plasariten.',
        ],
      },
      {
        title: 'Procesi i Punës me Torra Gips',
        steps: [
          {
            title: 'Matja me Lazer në Objekt',
            text: 'Vijmë falas në objektin tuaj, matim sipërfaqet me lazer dhe kontrollojmë lartësitë, tubacionet e kondicionimit dhe pikat e instalimeve elektrike.',
          },
          {
            title: 'Preventivi Brenda 48 Orësh',
            text: 'Brenda 48 orësh merrni preventivin e ndarë zë për zë, me listën e materialeve Knauf ose Rigips dhe datën e fillimit e të dorëzimit.',
          },
          {
            title: 'Montimi në Kantier',
            text: 'Punojmë në koordinim me elektricistin dhe hidraulikun tuaj dhe lëmë hapjet ekzakte për spote, shirita LED, grila ajrimi dhe kasa dyersh.',
          },
          {
            title: 'Dorëzimi i Pastër',
            text: 'Përpara dorëzimit kontrollojmë çdo nivel dhe bashkim me dritë anësore dhe largojmë mbetjet, që objekti të jetë gati për [patinim muresh](/patinim/) dhe [lyerje shtëpie](/lyerje/).',
          },
        ],
      },
      {
        title: 'Zonat e Shërbimit',
        paragraphs: [
          'Torra Gips nuk ka zyrë pritjeje. Vijmë ne në objektin tuaj për matje, me ekipe të dedikuara për [punime gipsi në Tiranë](/punime-gipsi-tirane/) dhe [punime gipsi në Durrës](/punime-gipsi-durres/), si dhe për projekte rezidenciale e komerciale në të gjithë Shqipërinë.',
          'Për të kuptuar si llogaritet oferta, njësitë e matjes dhe llojet e preventivit, shikoni faqen [çmime gipsi](/cmime/).',
        ],
      },
    ],
    faq: {
      title: 'Pyetje të Shpeshta për Punime Gipsi',
      items: [
        {
          question: 'Cilin material përdorni për punime gipsi, Knauf apo Rigips?',
          answer:
            'Torra Gips punon me të dy sistemet e certifikuara, Knauf dhe Rigips. Zgjedhja bëhet sipas specifikimit të projektit tuaj ose preferencës së arkitektit, gjithmonë me pllakë origjinale 12.5mm dhe profile 0.6mm.',
        },
        {
          question: 'Pse çahen tavanet e gipsit dhe si e parandaloni këtë?',
          answer:
            'Tavanet e gipsit çahen kur përdoren profile të holla 0.4mm, kur vidat vendosen në distanca të gabuara ose kur fugat mbushen pa shirit përforcues. Torra Gips përdor profile 0.6mm, montim të kryqëzuar të pllakave dhe shirit letre me Knauf Uniflott në çdo fugë.',
        },
        {
          question: 'Sa ditë zgjat montimi i gipsit në një apartament 2+1?',
          answer:
            'Në një apartament standard 2+1, montimi i plotë i tavaneve të varura, kutive të perdeve dhe mureve ndarëse përfundon mesatarisht brenda 4 deri në 7 ditë pune.',
        },
        {
          question: 'A realizoni punime gipsi vetëm me krah pune?',
          answer:
            'Po. Torra Gips mund të furnizojë të gjithë paketën e materialeve direkt në objekt, ose të kryejë vetëm montimin profesional me materialet e siguruara nga ju.',
        },
        {
          question: 'Si mund të marr një preventiv për punime gipsi?',
          answer:
            `Telefononi në ${COMPANY.phone} ose dërgoni planimetrinë në WhatsApp. Pas matjes falas në objekt, Torra Gips dorëzon preventivin brenda 48 orësh. Mënyra e llogaritjes shpjegohet te faqja [çmime gipsi](/cmime/).`,
        },
      ],
    },
  },

  en: {
    metaTitle: `Gypsum Works Albania - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Gypsum works with Knauf and Rigips 12.5mm boards on 0.6mm profiles. On-site measurement and a free quote within 48 hours. Call ${COMPANY.phone}.`,
    h1: 'Gypsum Works Albania',
    answer:
      'Torra Gips delivers gypsum works in Tirana, Durrës and across Albania, with Knauf and Rigips 12.5mm boards on 0.6mm galvanized profiles. We install suspended ceilings, partition walls and wall linings, with a laser measurement at your property and a free quote within 48 hours.',
    cta: {
      call: `Call Now ${COMPANY.phone}`,
      whatsapp: 'Send Your Floor Plan on WhatsApp',
      whatsappMessage: 'Hello Torra Gips, I would like to send you my floor plan for gypsum works.',
    },
    sections: [
      {
        id: 'llojet-e-punimeve',
        title: 'Types of Gypsum Works',
        paragraphs: [
          'Torra Gips builds complete drywall systems for apartments, private villas, offices, clinics, hotels and commercial buildings. Every frame is installed to the manufacturer’s technical standards, with 0.6mm profiles and original 12.5mm boards, with no improvisation in the structure or the materials.',
        ],
        items: [
          {
            title: 'Suspended Gypsum Ceilings',
            text: 'We install flat suspended ceilings on 0.6mm galvanized UD and CD metal profiles. The hangers are fixed to the slab with metal anchors and the carrying profiles are spaced no more than 50cm apart, which removes sagging and cracking over time. The Knauf or Rigips 12.5mm board is screwed in a staggered pattern and every opening for spotlights, ventilation grilles or inspection hatches is cut to the electrical plan.',
            image: `${IMG}/dhome-gjumi-tavan-gipsi-4.webp`,
            alt: 'Flat suspended gypsum ceiling with recessed spotlight cutouts',
          },
          {
            title: 'Decorative LED Ceilings',
            text: 'We build multi-level ceilings, hidden channels for LED strips, shadow gap profiles around the perimeter and concealed curtain pockets. Every corner is leveled with a 360-degree laser and reinforced with aluminium corner beads, because the raking light of the LED shows every wave in the surface. LED channels and curtain pockets are measured per linear meter and positioned with the electrician before the ceiling is closed.',
            image: '/images/gallery/tavan-gipsi-dekorativ-kaseta-1.jpeg',
            alt: 'Decorative coffered gypsum ceiling during installation',
          },
          {
            title: 'Gypsum Partition Walls',
            text: 'We build gypsum partition walls that replace brick masonry, with far less weight on the slab and installation several times faster. The framing uses 50mm, 75mm or 100mm CW and UW profiles, sealing tape around the whole perimeter and a 12.5mm board on both sides. Electrical and plumbing pipes run inside the wall without chasing, and door frames are reinforced with UA profiles.',
            image: '/images/gallery/tavan-gipsi-korridor-profil-led-1.jpeg',
            alt: 'Gypsum walls and ceiling in a corridor with a channel for an LED profile',
          },
          {
            title: 'Gypsum Wall Lining',
            text: 'For uneven concrete or brick walls we apply a metal-framed drywall lining. The lining creates a perfectly straight surface, hides the services and leaves room for insulation behind the board. On the same framing we also build TV walls, lit niches and decorative 3D panels.',
            image: '/images/gallery/panele-3d-mur-dekorativ-led-1.jpeg',
            alt: 'Decorative wall with 3D panels and side LED lighting',
          },
        ],
      },
      {
        title: 'Special Gypsum Systems',
        paragraphs: [
          'A standard white board is not enough for every room. Depending on what the room is used for, Torra Gips chooses the board and insulation that deal with moisture, fire, heat or noise.',
        ],
        items: [
          {
            title: 'Moisture-Resistant Systems (H2)',
            text: 'In bathrooms, kitchens, laundry rooms and ground floors we install green H2 gypsum boards, impregnated against moisture. The H2 board absorbs far less water than a standard board and is fitted on galvanized profiles with rust-treated screws.',
          },
          {
            title: 'Fire-Resistant Systems (DF)',
            text: 'For stairwells, technical rooms, chimney shafts and commercial spaces we install red DF gypsum boards with a glass-fiber reinforced core. The framing is built with one or two board layers, depending on the fire resistance class the project requires.',
          },
          {
            title: 'Thermal Insulation with Rock Wool',
            text: 'Lining external walls from the inside with 5cm or 10cm rock wool reduces heat loss in winter and overheating in summer. The rock wool is fitted between the profiles without gaps and covered with a 12.5mm gypsum board.',
          },
          {
            title: 'Acoustic Insulation with Double Boards',
            text: 'Between bedrooms, offices and healthcare rooms we build walls with high-density rock wool, perimeter acoustic tape and a double 12.5mm board on each side. This system clearly reduces sound transfer compared with a single-layer wall.',
          },
        ],
      },
      {
        title: 'Technical Specifications of Gypsum Works',
        table: {
          head: ['Type of Work', 'Gypsum Board', 'Framing', 'Average Timeline in a 2-Bedroom Apartment'],
          rows: [
            ['Flat suspended ceiling', 'Knauf or Rigips 12.5mm white', 'UD and CD 0.6mm profiles with hangers', '3 to 4 working days'],
            ['Decorative LED ceiling', 'Knauf or Rigips 12.5mm', 'Double profiles with LED channel', '5 to 7 working days'],
            ['Bathroom and kitchen ceiling', 'Green H2 moisture-resistant board', 'Galvanized anti-corrosion profiles', '1 to 2 working days'],
            ['Partition wall with acoustic insulation', 'Double 12.5mm board', 'CW and UW profiles with rock wool', '4 to 6 working days'],
            ['Fire-resistant system', 'Red DF board 12.5mm or 15mm', 'Certified framing with rock wool', 'Per project'],
          ],
        },
        after: [
          'The quality of gypsum work depends as much on the joints as on the board. We fill joints with Knauf Uniflott or Fugenfüller and reinforce them with micro-perforated paper tape or fiberglass tape, so the ceiling joints do not crack.',
        ],
      },
      {
        title: 'The Work Process with Torra Gips',
        steps: [
          {
            title: 'Laser Measurement on Site',
            text: 'We visit your property for free, measure the surfaces with a laser and check ceiling heights, air-conditioning ducts and electrical points.',
          },
          {
            title: 'Quote Within 48 Hours',
            text: 'Within 48 hours you receive an itemized quote with the list of Knauf or Rigips materials and the start and handover dates.',
          },
          {
            title: 'Installation on Site',
            text: 'We work in coordination with your electrician and plumber and leave exact openings for spotlights, LED strips, ventilation grilles and door frames.',
          },
          {
            title: 'Clean Handover',
            text: 'Before handover we check every level and joint with raking light and clear the debris, so the property is ready for [wall plastering](/en/wall-plastering/) and [house painting](/en/painting/).',
          },
        ],
      },
      {
        title: 'Service Areas',
        paragraphs: [
          'Torra Gips has no walk-in office. We come to your property to measure, with dedicated teams for [gypsum works in Tirana](/en/gypsum-works-tirana/) and [gypsum works in Durrës](/en/gypsum-works-durres/), and for residential and commercial projects across Albania.',
          'To understand how a quote is calculated, the measurement units and the quote types, see our [gypsum works prices](/en/pricing/) page.',
        ],
      },
    ],
    faq: {
      title: 'Frequently Asked Questions About Gypsum Works',
      items: [
        {
          question: 'Which material do you use for gypsum works, Knauf or Rigips?',
          answer:
            "Torra Gips works with both certified systems, Knauf and Rigips. The choice follows your project specification or your architect's preference, always with an original 12.5mm board and 0.6mm profiles.",
        },
        {
          question: 'Why do gypsum ceilings crack and how do you prevent it?',
          answer:
            'Gypsum ceilings crack when thin 0.4mm profiles are used, when screws are placed at the wrong spacing or when joints are filled without reinforcing tape. Torra Gips uses 0.6mm profiles, staggered board installation and paper tape with Knauf Uniflott in every joint.',
        },
        {
          question: 'How many days does gypsum installation take in a 2-bedroom apartment?',
          answer:
            'In a standard 2-bedroom apartment, full installation of suspended ceilings, curtain pockets and partition walls is completed on average within 4 to 7 working days.',
        },
        {
          question: 'Do you carry out gypsum works as labor only?',
          answer:
            'Yes. Torra Gips can supply the full material package directly to the site, or carry out only the professional installation with materials you provide.',
        },
        {
          question: 'How can I get a quote for gypsum works?',
          answer:
            `Call ${COMPANY.phone} or send your floor plan on WhatsApp. After the free on-site measurement, Torra Gips delivers the quote within 48 hours. How it is calculated is explained on our [gypsum works prices](/en/pricing/) page.`,
        },
      ],
    },
  },
};
