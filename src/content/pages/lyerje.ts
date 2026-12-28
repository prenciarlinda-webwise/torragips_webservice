import type { SpecPageContent } from './types';
import { COMPANY } from '@/lib/constants';

export const lyerje: Record<'sq' | 'en', SpecPageContent> = {
  sq: {
    metaTitle: `Lyerje Shtëpie - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Lyerje shtëpie me bojëra Dulux, Jotun dhe Caparol, me mbrojtje të mobilieve dhe dorëzim të pastër. Preventiv falas brenda 48 orësh në ${COMPANY.phone}.`,
    h1: 'Lyerje Shtëpie',
    answer:
      'Torra Gips kryen lyerje shtëpie në Tiranë dhe Durrës me bojëra origjinale Dulux, Jotun dhe Caparol. Lyejmë mure të brendshme me bojë të lashme dhe fasada me bojë silikoni, me mbrojtje të plotë të mobilieve dhe dorëzim të pastër. Matja është falas dhe merrni preventiv falas brenda 48 orësh.',
    cta: {
      call: `Telefono Tani ${COMPANY.phone}`,
      whatsapp: 'Kërko Preventiv në WhatsApp',
      whatsappMessage: 'Përshëndetje Torra Gips, dua të kërkoj preventiv për lyerje shtëpie.',
    },
    sections: [
      {
        title: 'Llojet e Lyerjes së Shtëpisë',
        paragraphs: [
          'Lyerja profesionale fillon me bazën, jo me ngjyrën. Ajo kërkon mur të përgatitur, bojën e duhur për çdo ambient dhe aplikim pa gjurmë ruli e pa pika mbi dysheme. Torra Gips zgjedh sistemin e bojës sipas funksionit të dhomës dhe ekspozimit të murit.',
        ],
        items: [
          {
            title: 'Lyerje e Brendshme me Bojë të Lashme',
            text: 'Muret dhe tavanet e brendshme i lyejmë me bojëra të lashme Dulux, Jotun ose Caparol, me mbulim të lartë dhe erë të lehtë. Boja e lashme pastrohet me leckë të njomë pa lënë njollë, prandaj e rekomandojmë për korridore, dhoma fëmijësh dhe sallone. Në banja dhe kuzhina aplikojmë bojë akrilike kundër mykut.',
            image: '/images/services/plastering/bedroom-finish.webp',
            alt: 'Dhomë gjumi me mure dhe tavan të lyer rishtas',
          },
          {
            title: 'Lyerje Fasade me Bojë Silikoni',
            text: 'Fasada përballet çdo ditë me shiun, diellin dhe ndryshimet e temperaturës. Për muret e jashtme përdorim bojëra silikoni Caparol ose Jotun, që e lënë murin të marrë frymë ndërsa e largojnë ujin e shiut nga sipërfaqja. Fasadat e vjetra i trajtojmë më parë me astar depërtues, që boja e re të mos shkëputet.',
            image: '/images/services/gypsum/ngjyra-fasada-e-jashtme-1.webp',
            alt: 'Fasadë vile e lyer me të bardhë dhe kafe',
          },
          {
            title: 'Lyerje me Makinë Airless',
            text: 'Në zyra, dyqane, klinika, hotele dhe magazina lyejmë me sprucim airless. Makina e shpërndan bojën në mënyrë të njëtrajtshme, pa teksturën e rulit, dhe mbulon sipërfaqe të mëdha në pak kohë. Për bizneset që nuk mund ta ndërpresin aktivitetin, lyerjen e planifikojmë jashtë orarit të punës.',
            image: '/images/services/painting/commercial-exterior-1.webp',
            alt: 'Lyerje e fasadës së një objekti komercial në të zezë dhe të bardhë',
          },
          {
            title: 'Lyerje Dekorative',
            text: 'Për mure fokale në sallone, dhoma gjumi dhe recepsione aplikojmë bojëra dekorative me efekt betoni, efekt kadifeje ose saten. Këto bojëra e nxjerrin në pah çdo defekt të bazës, prandaj aplikohen vetëm mbi mure të përgatitura me [patinim muresh](/patinim/) në standardin Q4.',
            image: '/images/services/plastering/ceiling-pendant.webp',
            alt: 'Mur i lyer me ngjyrë të ngrohtë nën një llambadar të varur',
          },
        ],
      },
      {
        title: 'Sistemet e Bojërave sipas Ambientit',
        table: {
          head: ['Ambienti', 'Sistemi i Bojës', 'Numri i Duarve', 'Afati Mesatar'],
          rows: [
            ['Mure të brendshme në apartament 2+1', 'Bojë e lashme Dulux, Jotun ose Caparol', '1 astar dhe 2 duar bojë', '2 deri në 3 ditë pune'],
            ['Banjë dhe kuzhinë', 'Bojë akrilike kundër mykut', '1 astar dhe 2 duar bojë', '1 ditë pune'],
            ['Zyra dhe ambiente biznesi', 'Bojë akrilike me makinë airless', '1 astar dhe 2 duar bojë', '1 deri në 3 ditë pune'],
            ['Fasadë vile ose objekti', 'Bojë silikoni për eksterier', '1 astar depërtues dhe 2 duar bojë', '3 deri në 6 ditë pune'],
          ],
        },
        after: [
          'Astari nuk është i negociueshëm. Ai barazon thithjen e murit dhe bën që dy duart e bojës të mbulojnë njëtrajtësisht, pa njolla më të errëta mbi zonat e stukuara.',
        ],
      },
      {
        title: 'Mbrojtja e Mobilieve gjatë Lyerjes',
        paragraphs: [
          'Shumica e shtëpive lyhen të mobiluara. Mobiliet e mëdha i mbledhim në qendër të dhomës dhe i mbulojmë plotësisht me najlon, ndërsa parketin dhe pllakat i mbrojmë me karton dhe najlon të ngjitur në perimetër.',
          'Dritaret, prizat, çelësat dhe kornizat e dyerve izolohen me shirit letre preciz, që vija mes murit dhe tavanit të dalë e drejtë. Kondicionerët dhe ndriçuesit mbulohen përpara se të hapet kova e parë e bojës.',
          'Pas lyerjes i kthejmë mobiliet në vend dhe largojmë najlonin e përdorur, kovat bosh dhe çdo mbetje tjetër, që dhoma të jetë gati për përdorim që në mbrëmje.',
        ],
      },
      {
        title: 'Procesi i Punës për Lyerje Shtëpie',
        steps: [
          {
            title: 'Zgjedhja e Ngjyrave',
            text: 'Vijmë falas në objekt për matje dhe ju ndihmojmë të zgjidhni bojën mat, saten ose të lashme sipas ndriçimit dhe funksionit të çdo dhome.',
          },
          {
            title: 'Mbrojtja e Ambientit',
            text: 'Izolojmë dyshemetë, dyert, dritaret, kondicionerët dhe mobiliet përpara se të fillojë puna.',
          },
          {
            title: 'Astarimi i Mureve',
            text: 'Stukojmë lokalisht gërvishtjet e vogla, aplikojmë astarin fiksues dhe lyejmë me 2 duar bojë, ose me 3 kur kalohet nga ngjyrë e errët në të çelët.',
          },
          {
            title: 'Dorëzimi i Pastër',
            text: 'Heqim shiritat dhe mbulesat, pastrojmë ambientin dhe bëjmë kontrollin final së bashku me ju, dhomë pas dhome.',
          },
        ],
        after: [
          'Lyerja është faza e fundit pas [punimeve të gipsit](/) dhe patinimit, dhe të tria mund të kryhen nga i njëjti ekip. Si llogaritet oferta shpjegohet te faqja [çmime gipsi](/cmime/).',
        ],
      },
    ],
    faq: {
      title: 'Pyetje të Shpeshta për Lyerje Shtëpie',
      items: [
        {
          question: 'Sa duar bojë duhen për një mbulim të plotë?',
          answer:
            'Standardi i Torra Gips është 1 dorë astar fiksues dhe 2 duar bojë. Kur kalohet nga një ngjyrë shumë e errët në të bardhë ose në ngjyrë të çelët, aplikohet edhe dora e tretë për mbulim të njëtrajtshëm.',
        },
        {
          question: 'Cila bojë është më e mirë, Dulux, Jotun apo Caparol?',
          answer:
            'Të tria markat kanë linja profesionale për interier dhe eksterier. Torra Gips zgjedh produktin sipas ambientit, bojë të lashme për mure të brendshme, akrilike kundër mykut për banja dhe silikoni për fasada.',
        },
        {
          question: 'A duhet të zbraz apartamentin përpara lyerjes?',
          answer:
            'Jo. Mjafton që mobiliet e mëdha të mblidhen në qendër të dhomës, ku ekipi i Torra Gips i mbulon plotësisht me najlon mbrojtës përpara fillimit të punës.',
        },
        {
          question: 'A mund ta blej bojën vetë?',
          answer:
            'Po. Torra Gips punon si me paketë të plotë, ku furnizon bojërat origjinale Dulux, Jotun ose Caparol, ashtu edhe vetëm me krah pune, me bojën e siguruar nga ju.',
        },
        {
          question: 'Si mund të marr një preventiv për lyerje shtëpie?',
          answer:
            `Telefononi në ${COMPANY.phone} ose dërgoni sipërfaqen dhe fotot e objektit në WhatsApp. Pas matjes falas, Torra Gips dorëzon preventivin brenda 48 orësh. Mënyra e llogaritjes shpjegohet te faqja [çmime gipsi](/cmime/).`,
        },
      ],
    },
  },

  en: {
    metaTitle: `House Painting Albania - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `House painting with Dulux, Jotun and Caparol paints, with furniture protection and a clean handover. Free quote within 48 hours on ${COMPANY.phone}.`,
    h1: 'House Painting Albania',
    answer:
      'Torra Gips carries out house painting in Tirana and Durrës with original Dulux, Jotun and Caparol paints. We paint interior walls with washable paint and facades with silicone paint, with full furniture protection and a clean handover. The measurement is free and you receive a free quote within 48 hours.',
    cta: {
      call: `Call Now ${COMPANY.phone}`,
      whatsapp: 'Request a Quote on WhatsApp',
      whatsappMessage: 'Hello Torra Gips, I would like to request a quote for house painting.',
    },
    sections: [
      {
        title: 'Types of House Painting',
        paragraphs: [
          'Professional painting starts with the base, not the color. It needs a prepared wall, the right paint for each space and application without roller marks or drips on the floor. Torra Gips chooses the paint system based on what the room is used for and how exposed the wall is.',
        ],
        items: [
          {
            title: 'Interior Painting with Washable Paint',
            text: 'We paint interior walls and ceilings with washable Dulux, Jotun or Caparol paints, with high coverage and a light smell. Washable paint wipes clean with a damp cloth without leaving a mark, so we recommend it for corridors, children’s rooms and living rooms. In bathrooms and kitchens we apply anti-mold acrylic paint.',
            image: '/images/services/plastering/bedroom-finish.webp',
            alt: 'Bedroom with freshly painted walls and ceiling',
          },
          {
            title: 'Facade Painting with Silicone Paint',
            text: 'A facade faces rain, sun and temperature changes every day. On exterior walls we use Caparol or Jotun silicone paints, which let the wall breathe while shedding rainwater from the surface. We treat old facades with a penetrating primer first, so the new paint does not peel.',
            image: '/images/services/gypsum/ngjyra-fasada-e-jashtme-1.webp',
            alt: 'Villa facade painted in white and brown',
          },
          {
            title: 'Airless Machine Painting',
            text: 'In offices, shops, clinics, hotels and warehouses we paint with Airless spraying. The machine spreads the paint evenly, without roller texture, and covers large surfaces in a short time. For businesses that cannot pause their activity, we schedule the painting outside working hours.',
            image: '/images/services/painting/commercial-exterior-1.webp',
            alt: 'Painting the facade of a commercial building in black and white',
          },
          {
            title: 'Decorative Painting',
            text: 'For feature walls in living rooms, bedrooms and receptions we apply decorative paints with a concrete effect, velvet effect or satin finish. These paints show up every defect in the base, so they are applied only on walls prepared with Q4 [wall plastering](/en/wall-plastering/).',
            image: '/images/services/plastering/ceiling-pendant.webp',
            alt: 'Wall painted in a warm color under a pendant lamp',
          },
        ],
      },
      {
        title: 'Paint Systems by Space',
        table: {
          head: ['Space', 'Paint System', 'Number of Coats', 'Average Timeline'],
          rows: [
            ['Interior walls in a 2-bedroom apartment', 'Washable Dulux, Jotun or Caparol paint', '1 primer and 2 coats', '2 to 3 working days'],
            ['Bathroom and kitchen', 'Anti-mold acrylic paint', '1 primer and 2 coats', '1 working day'],
            ['Offices and business premises', 'Acrylic paint with an Airless machine', '1 primer and 2 coats', '1 to 3 working days'],
            ['Villa or building facade', 'Exterior silicone paint', '1 penetrating primer and 2 coats', '3 to 6 working days'],
          ],
        },
        after: [
          'The primer is not negotiable. It evens out the wall’s absorption and lets the two coats of paint cover uniformly, with no darker patches over filled areas.',
        ],
      },
      {
        title: 'Furniture Protection During Painting',
        paragraphs: [
          'Most homes are painted while furnished. We gather large furniture in the middle of the room and cover it completely with plastic sheeting, and we protect parquet and tiles with cardboard and sheeting taped around the perimeter.',
          'Windows, sockets, switches and door frames are masked with precise paper tape, so the line between wall and ceiling comes out straight. Air conditioners and light fittings are covered before the first can of paint is opened.',
          'After painting we move the furniture back and remove the used sheeting, empty cans and any other debris, so the room is ready to use the same evening.',
        ],
      },
      {
        title: 'Our House Painting Process',
        steps: [
          {
            title: 'Color Selection',
            text: 'We visit for free to measure and help you choose matt, satin or washable paint based on the lighting and use of each room.',
          },
          {
            title: 'Protecting the Space',
            text: 'We mask and cover floors, doors, windows, air conditioners and furniture before work starts.',
          },
          {
            title: 'Priming the Walls',
            text: 'We fill small scratches locally, apply the fixing primer and paint with 2 coats, or 3 when going from a dark color to a light one.',
          },
          {
            title: 'Clean Handover',
            text: 'We remove the tapes and covers, clean the space and do the final inspection together with you, room by room.',
          },
        ],
        after: [
          'Painting is the last phase after [gypsum works](/en/) and plastering, and all three can be carried out by the same team. How a quote is calculated is explained on our [gypsum works prices](/en/pricing/) page.',
        ],
      },
    ],
    faq: {
      title: 'Frequently Asked Questions About House Painting',
      items: [
        {
          question: 'How many coats of paint are needed for full coverage?',
          answer:
            'The Torra Gips standard is 1 coat of fixing primer and 2 coats of paint. When going from a very dark color to white or a light color, a third coat is applied for even coverage.',
        },
        {
          question: 'Which paint is best, Dulux, Jotun or Caparol?',
          answer:
            'All three brands have professional lines for interiors and exteriors. Torra Gips chooses the product by space, washable paint for interior walls, anti-mold acrylic for bathrooms and silicone for facades.',
        },
        {
          question: 'Do I need to empty the apartment before painting?',
          answer:
            'No. It is enough to gather large furniture in the middle of the room, where the Torra Gips team covers it completely with protective sheeting before work begins.',
        },
        {
          question: 'Can I buy the paint myself?',
          answer:
            'Yes. Torra Gips works both as a full package, supplying original Dulux, Jotun or Caparol paints, and as labor only, with paint you provide.',
        },
        {
          question: 'How can I get a quote for house painting?',
          answer:
            `Call ${COMPANY.phone} or send the area and photos of the property on WhatsApp. After the free measurement, Torra Gips delivers the quote within 48 hours. How it is calculated is explained on our [gypsum works prices](/en/pricing/) page.`,
        },
      ],
    },
  },
};
