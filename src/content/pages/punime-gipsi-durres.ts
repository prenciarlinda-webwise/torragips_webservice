import type { SpecPageContent } from './types';
import { COMPANY } from '@/lib/constants';

const IMG = '/images/services/gypsum';

export const punimeGipsiDurres: Record<'sq' | 'en', SpecPageContent> = {
  sq: {
    metaTitle: `Punime Gipsi Durrës - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Punime gipsi në Durrës me pllaka jeshile H2 Knauf dhe Rigips kundër lagështirës bregdetare. Preventiv falas brenda 48 orësh. Telefononi ${COMPANY.phone}.`,
    h1: 'Punime Gipsi Durrës',
    answer:
      'Torra Gips realizon punime gipsi në Durrës, Plazh, Golem dhe Gjirin e Lalzit me pllaka jeshile H2 Knauf dhe Rigips dhe profile të zinkuara 0.6mm, që i rezistojnë lagështirës dhe kripës së detit. Vijmë në pronën tuaj për matje falas dhe dorëzojmë preventiv falas brenda 48 orësh.',
    cta: {
      call: `Telefono Tani ${COMPANY.phone}`,
      whatsapp: 'Dërgo Planimetrinë në WhatsApp',
      whatsappMessage: "Përshëndetje Torra Gips, dua t'ju dërgoj planimetrinë për punime gipsi në Durrës.",
    },
    sections: [
      {
        title: 'Punime Gipsi për Klimën Bregdetare të Durrësit',
        paragraphs: [
          'Punimet e gipsit në një qytet bregdetar nuk mund të ekzekutohen me të njëjtat materiale që përdoren larg detit. Lagështia e lartë e ajrit dhe kripa në zonat e Plazhit, Currilave, Golemit dhe Gjirit të Lalzit ndryshkin profilet e holla dhe deformojnë pllakat standarde. Ekipi ynë në Durrës përdor pllaka të impregnuara dhe profile të trajtuara kundër korrozionit, që tavanet dhe muret të mos fryhen e të mos çahen.',
        ],
        items: [
          {
            title: 'Sisteme Kundër Lagështirës (H2)',
            text: 'Në apartamentet buzë detit, në banja, kuzhina dhe kate përdhese montojmë pllaka gipsi jeshile H2 Knauf ose Rigips 12.5mm. Pllaka H2 thith shumë më pak ujë se pllaka standarde dhe nuk fryhet nga kondensimi. Në pronat që rrinë të mbyllura gjatë dimrit, ky sistem mbron strukturën e brendshme nga myku gjatë gjithë vitit.',
            image: `${IMG}/dhome-gjumi-tavan-gipsi-4.webp`,
            alt: 'Tavan i varur me gips me hapje për spote në apartament',
          },
          {
            title: 'Profile Kundër Korrozionit',
            text: 'Ajri i kripur i ndryshk shpejt profilet e holla 0.4mm dhe vidat e zakonshme, dhe njollat e ndryshkut dalin më pas mbi bojë. Përdorim vetëm profile të zinkuara UD, CD, CW dhe UW me trashësi 0.6mm dhe vida të fosfatuara. Në zonat pranë dritareve dhe ballkoneve i mbyllim bashkimet me shirit izolues, që lagështia të mos hyjë pas pllakës.',
            image: '/images/gallery/mur-gipsi-i-lakuar-montim-1.webp',
            alt: 'Mur gipsi i lakuar gjatë montimit mbi profile metalike',
          },
          {
            title: 'Punime Gipsi për Apartamente Pushimi',
            text: 'Apartamentet e pushimit në Plazh dhe Golem duhet të jenë gati përpara sezonit veror. Realizojmë tavane të varura me ndriçim LED të fshehur, kuti perdesh dhe mure televizori, me një kalendar pune që mbyllet përpara datës së qiradhënies. Periudha tetor deri në maj është koha më e mirë për këto punime.',
            image: `${IMG}/dhome-gjumi-tavan-gipsi-5.webp`,
            alt: 'Dhomë me tavan gipsi dhe mure të lëmuara gati për lyerje',
          },
          {
            title: 'Punime Gipsi për Hotele',
            text: 'Në hotelet e vijës bregdetare ndërtojmë mure ndarëse me lesh guri dhe pllakë të dyfishtë 12.5mm mes dhomave, që mysafirët të mos dëgjojnë njëri-tjetrin. Në recepsione dhe sallone realizojmë harqe, niçe të ndriçuara dhe mure dekorative. Në korridore dhe kafaze shkallësh përdorim pllakë të kuqe DF kundër zjarrit.',
            image: '/images/gallery/nike-gipsi-rafte-harqe-ndricim-led-1.webp',
            alt: 'Niçe gipsi me rafte dhe harqe me ndriçim LED',
          },
        ],
      },
      {
        title: 'Izolim Termik me Lesh Guri',
        paragraphs: [
          'Në vilat e Gjirit të Lalzit, Qerretit dhe kodrave të Currilave, dielli i verës nxeh fort muret e jashtme dhe tavanin e katit të fundit. Veshja e mureve nga brenda me lesh guri 5cm ose 10cm dhe izolimi i tavanit ulin nxehtësinë që hyn në dhomë dhe orët e punës së kondicionerit.',
          'Leshin e gurit e vendosim mes profileve pa lënë boshllëqe dhe e mbulojmë me pllakë 12.5mm. Në muret e ekspozuara ndaj lagështirës shtojmë membranë avulli, që kondensimi të mos mblidhet brenda murit.',
        ],
      },
      {
        title: 'Zonat ku Operojmë në Durrës',
        paragraphs: [
          'Selia e Torra Gips ndodhet në Durrës, por nuk është zyrë pritjeje. Vijmë ne në pronën tuaj në qytet dhe përgjatë vijës bregdetare, me matje falas në objekt.',
        ],
        table: {
          head: ['Zona në Durrës', 'Fokusi i Punimeve', 'Koha e Matjes në Vend'],
          rows: [
            ['Qendra e Durrësit, Vollga, Currila', 'Rikonstruksion apartamentesh, tavane LED dhe mure ndarëse', 'Brenda 48 orësh'],
            ['Plazh (Iliria, Hekurudha, Plepa)', 'Sisteme H2 kundër lagështirës dhe apartamente pushimi', 'Brenda 48 orësh'],
            ['Golem, Mali i Robit, Qerret', 'Hotele, apartamente turistike dhe izolim akustik', 'Brenda 48 orësh'],
            ['Gjiri i Lalzit, Hamallaj', 'Vila, tavane me nivele dhe izolim termik', 'Brenda 48 orësh'],
            ['Shkozet, Spitallë, Sukth, Shijak', 'Objekte komerciale, zyra dhe shtëpi private', 'Brenda 48 orësh'],
          ],
        },
      },
      {
        title: 'Procesi i Punës për Pronarët nga Diaspora',
        paragraphs: [
          'Shumë pronarë apartamentesh në Durrës, Plazh dhe Golem jetojnë jashtë Shqipërisë. Procesi ynë ju lejon ta ndiqni projektin nga larg, pa qenë të pranishëm në kantier.',
        ],
        steps: [
          {
            title: 'Matja Falas në Pronë',
            text: 'Vijmë në pronën tuaj në Durrës për matje me lazer. Mjafton që një i afërm ose administratori të na hapë derën.',
          },
          {
            title: 'Preventivi në WhatsApp',
            text: 'Brenda 48 orësh merrni në WhatsApp preventivin e ndarë zë për zë, si paketë e plotë ose vetëm krah pune, me datën e dorëzimit.',
          },
          {
            title: 'Raportim me Foto dhe Video',
            text: 'Dërgojmë përditësime me foto dhe video nga çdo fazë e montimit, nga konstruksioni metalik deri te mbyllja e fugave.',
          },
          {
            title: 'Finitura nga i Njëjti Ekip',
            text: 'Pas mbylljes së gipsit vazhdojmë me [patinim muresh](/patinim/) dhe [lyerje shtëpie](/lyerje/) me bojëra antimyk, që prona të dorëzohet gati për banim.',
          },
        ],
        after: [
          'Specifikimet e plota të sistemeve tona gjenden te faqja kryesore [punime gipsi](/), ndërsa mënyra e llogaritjes së ofertës te faqja [çmime gipsi](/cmime/).',
        ],
      },
    ],
    faq: {
      title: 'Pyetje të Shpeshta për Punime Gipsi në Durrës',
      items: [
        {
          question: 'A duhet përdorur gjithmonë pllakë jeshile H2 në Plazh dhe Golem?',
          answer:
            'Pllaka jeshile H2 është e domosdoshme në banja, kuzhina, kate përdhese dhe apartamente në vijën e parë buzë detit. Në katet e larta me izolim të mirë të jashtëm, pllaka standarde në dhomat e thata mund të kombinohet me pllakën H2 në zonat e lagështa.',
        },
        {
          question: 'Pse ndryshken profilet e gipsit pranë detit?',
          answer:
            'Profilet e holla 0.4mm kanë shtresë të dobët zinku dhe ndryshken shpejt nga ajri i kripur i bregdetit. Torra Gips përdor në Durrës vetëm profile të zinkuara 0.6mm dhe vida të fosfatuara.',
        },
        {
          question: 'A punoni në Durrës gjatë dimrit?',
          answer:
            'Po, Torra Gips punon në Durrës gjatë gjithë vitit. Periudha tetor deri në maj është më e përshtatshmja për hotelet dhe apartamentet e pushimit në Plazh, Golem dhe Gjirin e Lalzit, sepse prona dorëzohet përpara sezonit.',
        },
        {
          question: 'Si e ndjek projektin nëse jetoj jashtë Shqipërisë?',
          answer:
            'Torra Gips ju dërgon preventivin në WhatsApp dhe më pas foto e video nga çdo fazë e montimit. Matja bëhet në prani të një të afërmi ose të administratorit të pallatit.',
        },
        {
          question: 'Si mund të marr një preventiv për punime gipsi në Durrës?',
          answer:
            `Telefononi në ${COMPANY.phone} ose dërgoni planimetrinë në WhatsApp. Pas matjes falas, preventivi dorëzohet brenda 48 orësh. Mënyra e llogaritjes shpjegohet te faqja [çmime gipsi](/cmime/).`,
        },
      ],
    },
  },

  en: {
    metaTitle: `Gypsum Works Durrës - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Gypsum works in Durrës with green H2 Knauf and Rigips boards that resist coastal humidity. Free quote within 48 hours. Call ${COMPANY.phone}.`,
    h1: 'Gypsum Works Durrës',
    answer:
      'Torra Gips delivers gypsum works in Durrës, Plazh, Golem and the Gulf of Lalzi with green H2 Knauf and Rigips boards and 0.6mm galvanized profiles that resist humidity and sea salt. We come to your property for a free measurement and deliver a free quote within 48 hours.',
    cta: {
      call: `Call Now ${COMPANY.phone}`,
      whatsapp: 'Send Your Floor Plan on WhatsApp',
      whatsappMessage: 'Hello Torra Gips, I would like to send you my floor plan for gypsum works in Durrës.',
    },
    sections: [
      {
        title: 'Gypsum Works for the Coastal Climate of Durrës',
        paragraphs: [
          'Gypsum works in a coastal city cannot be carried out with the same materials used far from the sea. High air humidity and salt in Plazh, Currila, Golem and the Gulf of Lalzi rust thin profiles and warp standard boards. Our Durrës team uses impregnated boards and corrosion-treated profiles, so ceilings and walls do not swell or crack.',
        ],
        items: [
          {
            title: 'Moisture-Resistant Systems (H2)',
            text: 'In seafront apartments, bathrooms, kitchens and ground floors we install green H2 Knauf or Rigips 12.5mm gypsum boards. The H2 board absorbs far less water than a standard board and does not swell from condensation. In properties that stay closed over winter, this system protects the internal structure from mold all year round.',
            image: `${IMG}/dhome-gjumi-tavan-gipsi-4.webp`,
            alt: 'Suspended gypsum ceiling with spotlight cutouts in an apartment',
          },
          {
            title: 'Corrosion-Resistant Profiles',
            text: 'Salty air quickly rusts thin 0.4mm profiles and ordinary screws, and the rust stains later show through the paint. We use only galvanized UD, CD, CW and UW profiles 0.6mm thick and phosphated screws. Near windows and balconies we seal the junctions with sealing tape, so moisture cannot get behind the board.',
            image: '/images/gallery/mur-gipsi-i-lakuar-montim-1.webp',
            alt: 'Curved gypsum wall during installation on metal profiles',
          },
          {
            title: 'Gypsum Works for Holiday Apartments',
            text: 'Holiday apartments in Plazh and Golem must be ready before the summer season. We build suspended ceilings with hidden LED lighting, curtain pockets and TV walls, on a work schedule that closes before the rental date. October to May is the best time for this work.',
            image: `${IMG}/dhome-gjumi-tavan-gipsi-5.webp`,
            alt: 'Room with a gypsum ceiling and smooth walls ready for painting',
          },
          {
            title: 'Gypsum Works for Hotels',
            text: 'In hotels along the coast we build partition walls with rock wool and a double 12.5mm board between rooms, so guests do not hear each other. In receptions and lounges we build arches, lit niches and decorative walls. In corridors and stairwells we use red DF fire-resistant board.',
            image: '/images/gallery/nike-gipsi-rafte-harqe-ndricim-led-1.webp',
            alt: 'Gypsum niche with shelves and arches with LED lighting',
          },
        ],
      },
      {
        title: 'Thermal Insulation with Rock Wool',
        paragraphs: [
          'In villas in the Gulf of Lalzi, Qerret and the Currila hills, the summer sun heats the external walls and the top-floor ceiling strongly. Lining the walls from the inside with 5cm or 10cm rock wool and insulating the ceiling reduce the heat entering the room and the hours the air conditioner runs.',
          'We fit the rock wool between the profiles without gaps and cover it with a 12.5mm board. On walls exposed to moisture we add a vapor membrane, so condensation does not collect inside the wall.',
        ],
      },
      {
        title: 'Where We Work in Durrës',
        paragraphs: [
          'The Torra Gips head office is in Durrës, but it is not a walk-in office. We come to your property in the city and along the coastline, with a free on-site measurement.',
        ],
        table: {
          head: ['Area in Durrës', 'Work Focus', 'On-Site Measurement Time'],
          rows: [
            ['Durrës Center, Vollga, Currila', 'Apartment renovations, LED ceilings and partition walls', 'Within 48 hours'],
            ['Plazh (Iliria, Hekurudha, Plepa)', 'H2 moisture-resistant systems and holiday apartments', 'Within 48 hours'],
            ['Golem, Mali i Robit, Qerret', 'Hotels, tourist apartments and acoustic insulation', 'Within 48 hours'],
            ['Gulf of Lalzi, Hamallaj', 'Villas, multi-level ceilings and thermal insulation', 'Within 48 hours'],
            ['Shkozet, Spitallë, Sukth, Shijak', 'Commercial buildings, offices and private houses', 'Within 48 hours'],
          ],
        },
      },
      {
        title: 'The Work Process for Owners Abroad',
        paragraphs: [
          'Many apartment owners in Durrës, Plazh and Golem live outside Albania. Our process lets you follow the project from a distance, without being present on site.',
        ],
        steps: [
          {
            title: 'Free Measurement at the Property',
            text: 'We visit your property in Durrës for a laser measurement. A relative or the building manager only needs to open the door for us.',
          },
          {
            title: 'Quote on WhatsApp',
            text: 'Within 48 hours you receive an itemized quote on WhatsApp, as a full package or labor only, with the handover date.',
          },
          {
            title: 'Photo and Video Reporting',
            text: 'We send updates with photos and videos from every installation phase, from the metal framing to the closing of the joints.',
          },
          {
            title: 'Finishing by the Same Team',
            text: 'Once the gypsum is closed we continue with [wall plastering](/en/wall-plastering/) and [house painting](/en/painting/) using anti-mold paints, so the property is handed over ready to live in.',
          },
        ],
        after: [
          'The full specifications of our systems are on our main [gypsum works](/en/) page, and how a quote is calculated is on our [gypsum works prices](/en/pricing/) page.',
        ],
      },
    ],
    faq: {
      title: 'Frequently Asked Questions About Gypsum Works in Durrës',
      items: [
        {
          question: 'Should green H2 board always be used in Plazh and Golem?',
          answer:
            'Green H2 board is essential in bathrooms, kitchens, ground floors and seafront apartments. On upper floors with good external insulation, standard board in dry rooms can be combined with H2 board in wet areas.',
        },
        {
          question: 'Why do gypsum profiles rust near the sea?',
          answer:
            'Thin 0.4mm profiles have a weak zinc coating and rust quickly in salty coastal air. In Durrës, Torra Gips uses only 0.6mm galvanized profiles and phosphated screws.',
        },
        {
          question: 'Do you work in Durrës during winter?',
          answer:
            'Yes, Torra Gips works in Durrës all year round. October to May suits hotels and holiday apartments in Plazh, Golem and the Gulf of Lalzi best, because the property is handed over before the season.',
        },
        {
          question: 'How do I follow the project if I live outside Albania?',
          answer:
            'Torra Gips sends you the quote on WhatsApp and then photos and videos from every installation phase. The measurement takes place with a relative or the building manager present.',
        },
        {
          question: 'How can I get a quote for gypsum works in Durrës?',
          answer:
            `Call ${COMPANY.phone} or send your floor plan on WhatsApp. After the free measurement, the quote is delivered within 48 hours. How it is calculated is explained on our [gypsum works prices](/en/pricing/) page.`,
        },
      ],
    },
  },
};
