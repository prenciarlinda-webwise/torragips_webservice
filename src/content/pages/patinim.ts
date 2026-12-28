import type { SpecPageContent } from './types';
import { COMPANY } from '@/lib/constants';

const IMG = '/images/services/gypsum';

export const patinim: Record<'sq' | 'en', SpecPageContent> = {
  sq: {
    metaTitle: `Patinim Muresh - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Patinim muresh në standardin Q3 dhe Q4, me zmerilim me vakum pa pluhur dhe kontroll me dritë anësore. Preventiv falas brenda 48 orësh në ${COMPANY.phone}.`,
    h1: 'Patinim Muresh',
    answer:
      'Torra Gips kryen patinim muresh dhe tavanesh në Tiranë dhe Durrës sipas standardeve evropiane Q3 dhe Q4. Zmerilojmë me makina me vakum pa pluhur dhe kontrollojmë çdo sipërfaqe me dritë anësore përpara lyerjes. Matja në objekt është falas dhe merrni preventiv falas brenda 48 orësh.',
    cta: {
      call: `Telefono Tani ${COMPANY.phone}`,
      whatsapp: 'Kërko Matje Falas në WhatsApp',
      whatsappMessage: 'Përshëndetje Torra Gips, dua të kërkoj matje falas për patinim.',
    },
    sections: [
      {
        title: 'Llojet e Patinimit të Mureve',
        paragraphs: [
          'Patinimi është faza që përcakton si duket muri pasi ndizen dritat. Edhe boja më e mirë nuk i mbulon valëzimet, gropat apo gjurmët e mallës nëse patinimi nuk është ekzekutuar me saktësi. Torra Gips e zgjedh sistemin e patinimit sipas bazës së murit dhe ndriçimit që do të bjerë mbi të.',
        ],
        items: [
          {
            title: 'Patinim me Makinë Airless',
            text: 'Në sipërfaqe të mëdha, pallate të reja dhe ambiente biznesi e aplikojmë patinën me makinë airless. Sprucimi mekanik jep trashësi të njëtrajtshme të materialit në të gjithë murin dhe lidhje më të fortë me bazën. Pas aplikimit, materiali nivelohet me spatula të gjera fleksible derisa sipërfaqja të dalë plotësisht e rrafshët.',
            image: `${IMG}/patinimi-i-mureve-1.webp`,
            alt: 'Korridor me mure të patinuara gati për lyerje',
          },
          {
            title: 'Patinim mbi Pllaka Gipsi',
            text: 'Te muret dhe tavanet e reja nga [punimet e gipsit](/) trajtojmë së pari fugat me shirit letre të mikroperforuar dhe Knauf Uniflott. Më pas patinojmë të gjithë sipërfaqen, që tekstura e pllakës dhe e fugës të mos dallohen pas lyerjes. Kokat e vidave mbyllen me dy duar stuko përpara shtresës finale.',
            image: `${IMG}/patinimi-i-mureve-2.webp`,
            alt: 'Fuga të stukuara mbi pllaka gipsi përpara patinimit',
          },
          {
            title: 'Riparim Plasaritjesh',
            text: 'Në apartamentet ekzistuese nuk patinojmë kurrë mbi sipërfaqe të pasigurta. Kruajmë pjesët e shkëputura, i hapim plasaritjet në formë V, vendosim rrjetë fibre xhami dhe aplikojmë astar lidhës përpara patinimit. Kjo parandalon rishfaqjen e plasaritjeve pas disa muajsh.',
            image: `${IMG}/patinimi-i-mureve-3.webp`,
            alt: 'Mur me fuga të stukuara pranë dritares gjatë përgatitjes',
          },
          {
            title: 'Zmerilim me Vakum pa Pluhur',
            text: 'Pas tharjes së shtresës finale zmerilojmë me makina të lidhura me thithës industrial pluhuri. Pluhuri i stukos thithet në burim dhe nuk përhapet në dhomat e tjera, në mobilie apo në sistemin e kondicionimit. Zmerilimi mekanik jep lëmim të njëtrajtshëm, pa gjurmët rrethore të letrës zmerile të dorës.',
            image: `${IMG}/patinimi-i-mureve-4.webp`,
            alt: 'Mure gipsi të stukuara në kat të lartë përpara zmerilimit',
          },
        ],
      },
      {
        title: 'Standardet e Patinimit Q3 dhe Q4',
        paragraphs: [
          'Nivelet Q1 deri në Q4 janë klasifikimi evropian i cilësisë së sipërfaqes mbi pllaka gipsi. Sa më i lartë niveli, aq më pak defekte duken nën dritë anësore.',
        ],
        table: {
          head: ['Standardi', 'Çfarë Përfshin', 'Ku Rekomandohet', 'Afati Mesatar në Apartament 2+1'],
          rows: [
            ['Q2', 'Stukim i fugave dhe i kokave të vidave', 'Mure që vishen me letër muri të trashë ose pllaka', '1 deri në 2 ditë pune'],
            ['Q3', 'Patinim i plotë me 2 shtresa dhe zmerilim', 'Mure për bojë mat në dhoma me dritë të shpërndarë', '3 deri në 4 ditë pune'],
            ['Q4', 'Patinim me 3 shtresa dhe kontroll me dritë anësore', 'Mure me shirita LED, dritare të mëdha ose bojë saten', '4 deri në 5 ditë pune'],
          ],
        },
      },
      {
        title: 'Kontrolli me Dritë Anësore',
        paragraphs: [
          'Një mur që duket i rrafshët nën dritën e ditës mund të tregojë valëzime sapo ndizet një shirit LED në tavan. Për këtë arsye, përpara dorëzimit kalojmë një llambë paralel me sipërfaqen e çdo muri dhe tavani.',
          'Çdo hije që nxjerr llamba shënohet me laps, stukohet dhe zmerilohet sërish. Ky kontroll është pjesë e standardit Q4 dhe e zbatojmë në çdo mur ku projekti parashikon ndriçim LED anësor ose kanale drite.',
        ],
      },
      {
        title: 'Përgatitja e Mureve të Jashtme',
        paragraphs: [
          'Fasadat nuk patinohen me stuko të brendshme. Për muret e jashtme pastrojmë sipërfaqen nga boja e vjetër e shkëputur, mbyllim plasaritjet me material elastik dhe nivelojmë me stuko çimentoje për eksterier.',
          'Mbi këtë bazë aplikohet astari depërtues dhe boja e fasadës, e cila përshkruhet te faqja [lyerje shtëpie](/lyerje/).',
        ],
      },
      {
        title: 'Procesi i Punës për Patinim Muresh',
        steps: [
          {
            title: 'Inspektimi i Bazës',
            text: 'Vijmë falas në objekt, kontrollojmë gjendjen e suvasë, lagështinë e murit dhe drejtësinë e këndeve dhe zgjedhim standardin Q3 ose Q4.',
          },
          {
            title: 'Mbrojtja e Ambientit',
            text: 'Mbulojmë dyshemetë, kornizat e dritareve dhe dyert me najlon dhe shirit mbrojtës kundër njollave të stukos.',
          },
          {
            title: 'Aplikimi i Shtresave',
            text: 'Vendosim këndore alumini ose PVC në çdo cep të ekspozuar, aplikojmë astarin dhe shtresat e patinës, duke respektuar kohën e tharjes mes tyre.',
          },
          {
            title: 'Dorëzimi për Lyerje',
            text: 'Zmerilojmë me vakum, kontrollojmë me dritë anësore dhe e dorëzojmë sipërfaqen gati për [lyerje shtëpie](/lyerje/).',
          },
        ],
        after: [
          'Patinimi matet në m² të sipërfaqes reale të mureve dhe tavaneve. Si ndërtohet oferta shpjegohet te faqja [çmime gipsi](/cmime/).',
        ],
      },
    ],
    faq: {
      title: 'Pyetje të Shpeshta për Patinim Muresh',
      items: [
        {
          question: 'Cili është ndryshimi mes patinimit Q3 dhe Q4?',
          answer:
            'Patinimi Q3 jep një sipërfaqe të lëmuar, të mjaftueshme për bojë mat në dhoma me dritë të shpërndarë. Patinimi Q4 shton një shtresë të tretë stukoje të imët dhe kontrollin me dritë anësore, i nevojshëm për mure ku bie dritë nga shirita LED ose dritare të mëdha.',
        },
        {
          question: 'Sa kohë duhet të thahet patinimi përpara lyerjes?',
          answer:
            'Në kushte normale temperature dhe ajrosjeje, patinimi thahet plotësisht brenda 24 deri në 48 orësh. Lyerja nuk fillon kurrë mbi patinë të lagur, sepse boja fryhet dhe njolloset.',
        },
        {
          question: 'A bën pluhur zmerilimi i patinimit?',
          answer:
            'Torra Gips zmerilon me makina të lidhura me thithës industrial, që e thithin pluhurin e stukos në burim. Dyshemetë, dyert dhe dritaret mbulohen paraprakisht me najlon mbrojtës.',
        },
        {
          question: 'A patinohet i gjithë muri apo vetëm fugat e gipsit?',
          answer:
            'Vetëm stukimi i fugave i përgjigjet standardit Q2 dhe mjafton nën letër muri të trashë ose pllaka. Për mure që lyhen, Torra Gips patinon të gjithë sipërfaqen në standardin Q3 ose Q4, që fugat të mos duken pas lyerjes.',
        },
        {
          question: 'Si mund të marr një preventiv për patinim muresh?',
          answer:
            `Telefononi në ${COMPANY.phone} ose dërgoni planimetrinë në WhatsApp. Pas matjes falas në objekt, Torra Gips dorëzon preventivin brenda 48 orësh. Mënyra e llogaritjes shpjegohet te faqja [çmime gipsi](/cmime/).`,
        },
      ],
    },
  },

  en: {
    metaTitle: `Wall Plastering Albania - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Wall plastering to the Q3 and Q4 standard, with dust-free vacuum sanding and a raking light check. Free quote within 48 hours on ${COMPANY.phone}.`,
    h1: 'Wall Plastering Albania',
    answer:
      'Torra Gips carries out wall and ceiling plastering in Tirana and Durrës to the European Q3 and Q4 standards. We sand with dust-free vacuum machines and check every surface with raking light before painting. The on-site measurement is free and you receive a free quote within 48 hours.',
    cta: {
      call: `Call Now ${COMPANY.phone}`,
      whatsapp: 'Request a Free Measurement on WhatsApp',
      whatsappMessage: 'Hello Torra Gips, I would like to request a free measurement for plastering.',
    },
    sections: [
      {
        title: 'Types of Wall Plastering',
        paragraphs: [
          'Plastering is the phase that decides how a wall looks once the lights are on. Even the best paint cannot hide waves, dents or trowel marks if the plastering was not carried out precisely. Torra Gips chooses the plastering system based on the wall base and the lighting that will fall on it.',
        ],
        items: [
          {
            title: 'Airless Machine Plastering',
            text: 'On large surfaces, new apartment blocks and business premises we apply the skim with an Airless machine. Mechanical spraying gives a uniform material thickness across the whole wall and a stronger bond with the base. After application, the material is leveled with wide flexible blades until the surface is completely flat.',
            image: `${IMG}/patinimi-i-mureve-1.webp`,
            alt: 'Corridor with plastered walls ready for painting',
          },
          {
            title: 'Plastering over Gypsum Boards',
            text: 'On new walls and ceilings from [gypsum works](/en/) we first treat the joints with micro-perforated paper tape and Knauf Uniflott. We then skim the whole surface, so the texture of board and joint cannot be told apart after painting. Screw heads are closed with two coats of compound before the final layer.',
            image: `${IMG}/patinimi-i-mureve-2.webp`,
            alt: 'Filled joints on gypsum boards before plastering',
          },
          {
            title: 'Crack Repair',
            text: 'In existing apartments we never plaster over unsound surfaces. We scrape off loose areas, open the cracks in a V shape, embed fiberglass mesh and apply a bonding primer before plastering. This prevents the cracks from reappearing after a few months.',
            image: `${IMG}/patinimi-i-mureve-3.webp`,
            alt: 'Wall with filled joints next to a window during preparation',
          },
          {
            title: 'Dust-Free Vacuum Sanding',
            text: 'Once the final coat has dried we sand with machines connected to an industrial dust extractor. The compound dust is captured at the source and does not spread to other rooms, furniture or the air-conditioning system. Mechanical sanding gives an even finish, without the circular marks of hand sandpaper.',
            image: `${IMG}/patinimi-i-mureve-4.webp`,
            alt: 'Filled gypsum walls on an upper floor before sanding',
          },
        ],
      },
      {
        title: 'The Q3 and Q4 Plastering Standards',
        paragraphs: [
          'Levels Q1 to Q4 are the European classification of surface quality on gypsum boards. The higher the level, the fewer defects show under raking light.',
        ],
        table: {
          head: ['Standard', 'What It Includes', 'Recommended For', 'Average Timeline in a 2-Bedroom Apartment'],
          rows: [
            ['Q2', 'Filling of joints and screw heads', 'Walls covered with heavy wallpaper or tiles', '1 to 2 working days'],
            ['Q3', 'Full 2-coat skim with sanding', 'Walls for matt paint in rooms with diffused light', '3 to 4 working days'],
            ['Q4', '3-coat skim with a raking light check', 'Walls with LED strips, large windows or satin paint', '4 to 5 working days'],
          ],
        },
      },
      {
        title: 'The Raking Light Check',
        paragraphs: [
          'A wall that looks flat in daylight can show waves as soon as an LED strip in the ceiling is switched on. For that reason, before handover we pass a lamp parallel to the surface of every wall and ceiling.',
          'Every shadow the lamp reveals is marked in pencil, filled and sanded again. This check is part of the Q4 standard and we apply it on every wall where the project includes side LED lighting or light channels.',
        ],
      },
      {
        title: 'Preparing Exterior Walls',
        paragraphs: [
          'Facades are not plastered with interior compound. On exterior walls we clean off loose old paint, close cracks with an elastic filler and level with an exterior cement-based compound.',
          'A penetrating primer and the facade paint go over this base, as described on our [house painting](/en/painting/) page.',
        ],
      },
      {
        title: 'Our Wall Plastering Process',
        steps: [
          {
            title: 'Base Inspection',
            text: 'We visit the property for free, check the condition of the render, the wall moisture and the straightness of the corners and choose the Q3 or Q4 standard.',
          },
          {
            title: 'Protecting the Space',
            text: 'We cover floors, window frames and doors with plastic sheeting and protective tape against compound stains.',
          },
          {
            title: 'Applying the Coats',
            text: 'We fit aluminium or PVC corner beads on every exposed edge, then apply the primer and the skim coats, respecting the drying time between them.',
          },
          {
            title: 'Handover for Painting',
            text: 'We sand with vacuum extraction, check with raking light and hand the surface over ready for [house painting](/en/painting/).',
          },
        ],
        after: [
          'Plastering is measured in m² of real wall and ceiling surface. How a quote is built is explained on our [gypsum works prices](/en/pricing/) page.',
        ],
      },
    ],
    faq: {
      title: 'Frequently Asked Questions About Wall Plastering',
      items: [
        {
          question: 'What is the difference between Q3 and Q4 plastering?',
          answer:
            'Q3 plastering gives a smooth surface that is sufficient for matt paint in rooms with diffused light. Q4 plastering adds a third coat of fine compound and the raking light check, needed for walls lit by LED strips or large windows.',
        },
        {
          question: 'How long does plaster need to dry before painting?',
          answer:
            'In normal temperature and ventilation conditions, plaster dries fully within 24 to 48 hours. Painting never starts on wet plaster, because the paint blisters and stains.',
        },
        {
          question: 'Does sanding the plaster create dust?',
          answer:
            'Torra Gips sands with machines connected to an industrial extractor, which capture the compound dust at the source. Floors, doors and windows are covered with protective sheeting beforehand.',
        },
        {
          question: 'Is the whole wall plastered or only the gypsum joints?',
          answer:
            'Filling only the joints corresponds to the Q2 standard and is enough under heavy wallpaper or tiles. For walls that will be painted, Torra Gips skims the whole surface to the Q3 or Q4 standard, so the joints do not show after painting.',
        },
        {
          question: 'How can I get a quote for wall plastering?',
          answer:
            `Call ${COMPANY.phone} or send your floor plan on WhatsApp. After the free on-site measurement, Torra Gips delivers the quote within 48 hours. How it is calculated is explained on our [gypsum works prices](/en/pricing/) page.`,
        },
      ],
    },
  },
};
