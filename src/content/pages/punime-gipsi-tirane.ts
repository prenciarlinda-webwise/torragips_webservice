import type { SpecPageContent } from './types';
import { COMPANY } from '@/lib/constants';

export const punimeGipsiTirane: Record<'sq' | 'en', SpecPageContent> = {
  sq: {
    metaTitle: `Punime Gipsi Tiranë - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Punime gipsi në Tiranë me pllaka Knauf dhe Rigips për apartamente, vila dhe zyra. Matje falas dhe preventiv brenda 48 orësh. Telefononi ${COMPANY.phone}.`,
    h1: 'Punime Gipsi Tiranë',
    answer:
      'Torra Gips realizon punime gipsi në Tiranë për apartamente, vila dhe ambiente komerciale, me pllaka Knauf dhe Rigips 12.5mm mbi profile të zinkuara 0.6mm. Ekipi ynë vjen në çdo lagje të kryeqytetit për matje me lazer dhe ju dorëzon preventiv falas brenda 48 orësh.',
    cta: {
      call: `Telefono Tani ${COMPANY.phone}`,
      whatsapp: 'Dërgo Planimetrinë në WhatsApp',
      whatsappMessage: "Përshëndetje Torra Gips, dua t'ju dërgoj planimetrinë për punime gipsi në Tiranë.",
    },
    sections: [
      {
        title: 'Punime Gipsi në Tiranë sipas Llojit të Objektit',
        paragraphs: [
          'Objektet në Tiranë kanë kërkesa teknike që ndryshojnë nga lagjja në lagje. Apartamentet në pallatet e reja kërkojnë izolim akustik mes fqinjëve dhe fshehje të tubacioneve të kondicionimit qendror, vilat në periferi kanë tavane të larta dhe sipërfaqe të mëdha, ndërsa zyrat dhe klinikat duhet të dorëzohen pa ndërprerë aktivitetin.',
        ],
        items: [
          {
            title: 'Punime Gipsi për Apartamente',
            text: 'Realizojmë punime gipsi për apartamente në çdo lagje të Tiranës. Montojmë tavane të sheshta me profile hije (shadow gap), kanale të fshehura për shirita LED dhe kuti perdesh. Lëmë kapakë inspektimi për njësitë fan-coil të kondicionimit qendror që kanë shumica e pallateve të reja. Përdorim profile UD dhe CD 0.6mm dhe pllaka 12.5mm, të niveluara me lazer 360 gradë.',
            image: '/images/gallery/tavan-gipsi-sallon-proces-1.jpeg',
            alt: 'Tavan i varur me gips në sallon gjatë montimit të profileve LED',
          },
          {
            title: 'Izolim Akustik mes Apartamenteve',
            text: 'Zhurma urbane dhe muret e holla mes apartamenteve janë ankesa më e shpeshtë e pronarëve në Tiranë. Ndërtojmë veshje akustike me konstruksion metalik të shkëputur nga muri ekzistues, shirit izolues perimetral, lesh guri me dendësi të lartë dhe pllakë të dyfishtë 12.5mm. I njëjti sistem përdoret për ndarjen e dhomave të gjumit nga salloni.',
            image: '/images/services/plastering/hallway-modern.webp',
            alt: 'Korridor me mure gipsi dhe ndriçim linear në tavan',
          },
          {
            title: 'Punime Gipsi për Vila',
            text: 'Realizojmë punime gipsi për vila në Tiranë dhe zonat përreth, si dhe në Durrës. Punojmë me tavane mbi 3 metra, nivele të shumëfishta dhe ndriçim LED indirekt në sallone me hapësirë të hapur. Muret e jashtme i veshim nga brenda me lesh guri 5cm ose 10cm, që ul nxehjen e verës në katet e sipërme. Furnizimi bëhet direkt në oborrin e vilës, pa kufizimet e ashensorit.',
            image: '/images/gallery/tavan-gipsi-i-lakuar-ndricim-led-1.webp',
            alt: 'Tavan gipsi me ndriçim LED indirekt dhe spote në ambient të hapur',
          },
          {
            title: 'Punime Gipsi për Ambiente Komerciale',
            text: 'Për zyra, klinika dentare, sallone bukurie dhe dyqane në Tiranë montojmë mure ndarëse me izolim akustik, tavane me kapakë inspektimi dhe elemente dekorative si harqe e banakë të lakuar. Në kafazet e shkallëve dhe dhomat teknike përdorim pllakë të kuqe DF kundër zjarrit. Punën e planifikojmë me faza, që biznesi të hapet në datën e caktuar.',
            image: '/images/gallery/sallon-bukurie-banak-rrethor-ndricim-led-1.webp',
            alt: 'Banak i lakuar dhe harqe gipsi me ndriçim LED në sallon bukurie',
          },
        ],
      },
      {
        title: 'Rikonstruksion në Pallatet Ekzistuese të Tiranës',
        paragraphs: [
          'Në apartamentet e ndërtuara para viteve 2000 në zonat e brendshme të Tiranës, suvatë janë shpesh të valëzuara dhe tavanet kanë plasaritje. Në vend të prishjes së suvasë, veshim muret me kartonxhes dhe montojmë tavan të varur, pa ngarkuar strukturën e pallatit dhe me shumë më pak mbetje inerte.',
          'Në këto pallate respektojmë rregulloren e administratorit për oraret e punës dhe përdorimin e ashensorit. Pas mbylljes së gipsit, apartamenti është gati për [patinim muresh](/patinim/) dhe [lyerje shtëpie](/lyerje/) nga i njëjti ekip.',
        ],
      },
      {
        title: 'Zonat ku Operojmë në Tiranë',
        paragraphs: [
          'Torra Gips nuk ka zyrë pritjeje në Tiranë. Ekipet tona vijnë në objektin tuaj në çdo lagje dhe në rrethina, pa kosto për vizitën dhe matjen.',
        ],
        table: {
          head: ['Zona në Tiranë', 'Lloji Kryesor i Projekteve', 'Koha e Matjes në Vend'],
          rows: [
            ['Blloku, Qendra, Myslym Shyri, 21 Dhjetori', 'Rikonstruksion apartamentesh, zyra dhe klinika', 'Brenda 48 orësh'],
            ['Komuna e Parisit, Liqeni i Thatë, Selitë', 'Tavane me LED, izolim akustik dhe mure televizori', 'Brenda 48 orësh'],
            ['Astir, Don Bosko, Yzberisht', 'Punime të plota gipsi për apartamente të reja 1+1 dhe 2+1', 'Brenda 48 orësh'],
            ['Fresku, Porcelan, Ali Demi, Shkozë', 'Tavane të varura, kuti perdesh dhe veshje muresh', 'Brenda 48 orësh'],
            ['Sauk, Lundër, Farkë, Rolling Hills, Long Hill', 'Vila private, tavane të larta dhe izolim termik', 'Brenda 48 orësh'],
            ['Kashar, Kamëz, Vorë', 'Showroom-e, magazina dhe zyra', 'Brenda 48 orësh'],
          ],
        },
      },
      {
        title: 'Si Funksionon Shërbimi në Tiranë',
        steps: [
          {
            title: 'Matja Falas në Lagjen Tuaj',
            text: `Telefononi në ${COMPANY.phone} ose dërgoni vendndodhjen dhe planimetrinë në WhatsApp. Tekniku ynë vjen në objekt për matje me lazer.`,
          },
          {
            title: 'Preventivi Brenda 48 Orësh',
            text: 'Merrni preventivin me specifikimin e pllakave dhe profileve, si paketë e plotë ose vetëm krah pune. Si llogaritet oferta shpjegohet te faqja [çmime gipsi](/cmime/).',
          },
          {
            title: 'Furnizimi i Materialeve',
            text: 'Për pallatet në zonat e ngarkuara të Tiranës e planifikojmë furnizimin në oraret e lejuara, pa bllokuar hyrjen apo ashensorin.',
          },
          {
            title: 'Montimi i Pastër',
            text: 'Punojmë në koordinim me elektricistin për pozicionin e spoteve dhe shiritave LED dhe pastrojmë kantierin para dorëzimit.',
          },
        ],
        after: [
          'Specifikimet e plota të sistemeve tona, nga pllakat H2 dhe DF te izolimi me lesh guri, gjenden te faqja kryesore [punime gipsi](/).',
        ],
      },
    ],
    faq: {
      title: 'Pyetje të Shpeshta për Punime Gipsi në Tiranë',
      items: [
        {
          question: 'Sa shpejt vini për matje në Tiranë?',
          answer:
            'Torra Gips e kryen matjen në objekt brenda 48 orësh nga kontakti, në çdo lagje të Tiranës, falas dhe pa detyrim. Preventivi dorëzohet brenda 48 orësh pas matjes.',
        },
        {
          question: 'A merrni përsipër apartamente të vogla 1+1 në Tiranë?',
          answer:
            'Po. Torra Gips punon në apartamente 1+1, 2+1 dhe 3+1, në vila private dhe në projekte komerciale si zyra, klinika dhe hotele në Tiranë.',
        },
        {
          question: 'A e kryeni ju transportin e pllakave deri në katet e larta?',
          answer:
            'Po. Kur zgjidhni paketën e plotë, Torra Gips menaxhon furnizimin, transportin dhe ngjitjen e pllakave Knauf ose Rigips deri në apartament, në oraret që lejon administratori i pallatit.',
        },
        {
          question: 'Si izolohet zhurma mes apartamenteve në Tiranë?',
          answer:
            'Zhurma mes apartamenteve ulet me një veshje akustike të shkëputur nga muri ekzistues, me lesh guri me dendësi të lartë, shirit izolues perimetral dhe pllakë të dyfishtë 12.5mm.',
        },
        {
          question: 'Si llogaritet preventivi për punime gipsi në Tiranë?',
          answer:
            'Preventivi bazohet në matjen reale në m² dhe metër linear, në llojin e pllakës dhe në detajet e dizajnit LED. Njësitë e matjes dhe llojet e ofertës shpjegohen te faqja [çmime gipsi](/cmime/).',
        },
      ],
    },
  },

  en: {
    metaTitle: `Gypsum Works Tirana - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Gypsum works in Tirana with Knauf and Rigips boards for apartments, villas and offices. Free measurement and quote within 48 hours. Call ${COMPANY.phone}.`,
    h1: 'Gypsum Works Tirana',
    answer:
      'Torra Gips delivers gypsum works in Tirana for apartments, villas and commercial spaces, with Knauf and Rigips 12.5mm boards on 0.6mm galvanized profiles. Our team comes to every neighborhood of the capital for a laser measurement and hands you a free quote within 48 hours.',
    cta: {
      call: `Call Now ${COMPANY.phone}`,
      whatsapp: 'Send Your Floor Plan on WhatsApp',
      whatsappMessage: 'Hello Torra Gips, I would like to send you my floor plan for gypsum works in Tirana.',
    },
    sections: [
      {
        title: 'Gypsum Works in Tirana by Property Type',
        paragraphs: [
          'Properties in Tirana have technical requirements that change from one neighborhood to the next. Apartments in new blocks need acoustic insulation between neighbors and concealed central air-conditioning ducts, villas on the outskirts have high ceilings and large surfaces, while offices and clinics must be handed over without interrupting business.',
        ],
        items: [
          {
            title: 'Gypsum Works for Apartments',
            text: 'We carry out gypsum works for apartments in every neighborhood of Tirana. We install flat ceilings with shadow gap profiles, hidden channels for LED strips and curtain pockets. We leave inspection hatches for the fan-coil units of the central air conditioning found in most new blocks. We use 0.6mm UD and CD profiles and 12.5mm boards, leveled with a 360-degree laser.',
            image: '/images/gallery/tavan-gipsi-sallon-proces-1.jpeg',
            alt: 'Suspended gypsum ceiling in a living room during LED profile installation',
          },
          {
            title: 'Acoustic Insulation Between Apartments',
            text: 'Urban noise and thin walls between apartments are the most common complaint from owners in Tirana. We build acoustic linings with metal framing decoupled from the existing wall, perimeter sealing tape, high-density rock wool and a double 12.5mm board. The same system is used to separate bedrooms from the living room.',
            image: '/images/services/plastering/hallway-modern.webp',
            alt: 'Corridor with gypsum walls and linear ceiling lighting',
          },
          {
            title: 'Gypsum Works for Villas',
            text: 'We carry out gypsum works for villas in Tirana and the surrounding areas, as well as in Durrës. We work with ceilings above 3 meters, multiple levels and indirect LED lighting in open-plan living rooms. We line external walls from the inside with 5cm or 10cm rock wool, which reduces summer overheating on upper floors. Materials are delivered straight to the villa yard, with no elevator restrictions.',
            image: '/images/gallery/tavan-gipsi-i-lakuar-ndricim-led-1.webp',
            alt: 'Gypsum ceiling with indirect LED lighting and spotlights in an open-plan space',
          },
          {
            title: 'Gypsum Works for Commercial Spaces',
            text: 'For offices, dental clinics, beauty salons and shops in Tirana we install partition walls with acoustic insulation, ceilings with inspection hatches and decorative elements such as arches and curved counters. In stairwells and technical rooms we use red DF fire-resistant board. We plan the work in phases so the business opens on the agreed date.',
            image: '/images/gallery/sallon-bukurie-banak-rrethor-ndricim-led-1.webp',
            alt: 'Curved counter and gypsum arches with LED lighting in a beauty salon',
          },
        ],
      },
      {
        title: 'Renovation in Existing Tirana Buildings',
        paragraphs: [
          'In apartments built before 2000 in central Tirana, the render is often wavy and the ceilings are cracked. Instead of stripping the render, we line the walls with drywall and install a suspended ceiling, without loading the building structure and with far less rubble.',
          'In these buildings we follow the building manager’s rules on working hours and elevator use. Once the gypsum is closed, the apartment is ready for [wall plastering](/en/wall-plastering/) and [house painting](/en/painting/) by the same team.',
        ],
      },
      {
        title: 'Where We Work in Tirana',
        paragraphs: [
          'Torra Gips has no walk-in office in Tirana. Our teams come to your property in every neighborhood and the surrounding area, with no charge for the visit and the measurement.',
        ],
        table: {
          head: ['Area in Tirana', 'Main Project Types', 'On-Site Measurement Time'],
          rows: [
            ['Blloku, Center, Myslym Shyri, 21 Dhjetori', 'Apartment renovations, offices and clinics', 'Within 48 hours'],
            ['Komuna e Parisit, Liqeni i Thatë, Selitë', 'LED ceilings, acoustic insulation and TV walls', 'Within 48 hours'],
            ['Astir, Don Bosko, Yzberisht', 'Full gypsum works for new 1-bedroom and 2-bedroom apartments', 'Within 48 hours'],
            ['Fresku, Porcelan, Ali Demi, Shkozë', 'Suspended ceilings, curtain pockets and wall linings', 'Within 48 hours'],
            ['Sauk, Lundër, Farkë, Rolling Hills, Long Hill', 'Private villas, high ceilings and thermal insulation', 'Within 48 hours'],
            ['Kashar, Kamëz, Vorë', 'Showrooms, warehouses and offices', 'Within 48 hours'],
          ],
        },
      },
      {
        title: 'How the Service Works in Tirana',
        steps: [
          {
            title: 'Free Measurement in Your Neighborhood',
            text: `Call ${COMPANY.phone} or send your location and floor plan on WhatsApp. Our technician visits the property for a laser measurement.`,
          },
          {
            title: 'Quote Within 48 Hours',
            text: 'You receive a quote with the board and profile specification, as a full package or labor only. How the quote is calculated is explained on our [gypsum works prices](/en/pricing/) page.',
          },
          {
            title: 'Material Delivery',
            text: 'For buildings in busy areas of Tirana we schedule deliveries within permitted hours, without blocking the entrance or the elevator.',
          },
          {
            title: 'Clean Installation',
            text: 'We coordinate with the electrician on the position of spotlights and LED strips and clean the site before handover.',
          },
        ],
        after: [
          'The full specifications of our systems, from H2 and DF boards to rock wool insulation, are on our main [gypsum works](/en/) page.',
        ],
      },
    ],
    faq: {
      title: 'Frequently Asked Questions About Gypsum Works in Tirana',
      items: [
        {
          question: 'How quickly can you come to measure in Tirana?',
          answer:
            'Torra Gips carries out the on-site measurement within 48 hours of contact, in every neighborhood of Tirana, free and with no obligation. The quote is delivered within 48 hours of the measurement.',
        },
        {
          question: 'Do you take on small 1-bedroom apartments in Tirana?',
          answer:
            'Yes. Torra Gips works in 1, 2 and 3-bedroom apartments, in private villas and on commercial projects such as offices, clinics and hotels in Tirana.',
        },
        {
          question: 'Do you carry the boards up to high floors?',
          answer:
            'Yes. When you choose the full package, Torra Gips manages the supply, delivery and lifting of the Knauf or Rigips boards up to the apartment, within the hours the building manager allows.',
        },
        {
          question: 'How is noise between apartments in Tirana insulated?',
          answer:
            'Noise between apartments is reduced with an acoustic lining decoupled from the existing wall, with high-density rock wool, perimeter sealing tape and a double 12.5mm board.',
        },
        {
          question: 'How is the quote for gypsum works in Tirana calculated?',
          answer:
            'The quote is based on the real measurement in m² and linear meters, the board type and the LED design details. The measurement units and quote types are explained on our [gypsum works prices](/en/pricing/) page.',
        },
      ],
    },
  },
};
