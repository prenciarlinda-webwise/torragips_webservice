import type { SpecPageContent } from './types';
import { COMPANY } from '@/lib/constants';

// Owns "çmime gipsi" / "punime gipsi çmimi". Title and H1 never start with "Punime Gipsi"
// (the homepage owns that), and the page never prints a numeric price.
export const cmime: Record<'sq' | 'en', SpecPageContent> = {
  sq: {
    metaTitle: `Çmime Gipsi - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Çmime gipsi të llogaritura në m² dhe metër linear pas matjes falas, me pllaka Knauf dhe Rigips. Preventiv brenda 48 orësh. Telefononi ${COMPANY.phone}.`,
    h1: 'Çmime Gipsi',
    answer:
      'Torra Gips i llogarit çmimet e gipsit pas matjes falas në objektin tuaj në Tiranë ose Durrës. Tavanet dhe muret maten në m², kanalet LED dhe kutitë e perdeve në metër linear. Merrni preventiv falas brenda 48 orësh, të ndarë zë për zë, me pllaka Knauf ose Rigips 12.5mm.',
    cta: {
      call: `Telefono për Preventiv Falas ${COMPANY.phone}`,
      whatsapp: 'Dërgo Planimetrinë në WhatsApp',
      whatsappMessage: "Përshëndetje Torra Gips, dua t'ju dërgoj planimetrinë për një preventiv falas.",
    },
    sections: [
      {
        title: 'Njësitë e Matjes në Preventiv',
        paragraphs: [
          'Çmimi i gipsit nuk llogaritet me një njësi të vetme. Sipërfaqet e sheshta maten në metër katror (m²), ndërsa detajet që kërkojnë prerje, kënde dhe përforcim maten në metër linear (ml). Një preventiv që i përzien këto dy njësi del gjithmonë i pasaktë.',
        ],
        table: {
          head: ['Zëri i Punës', 'Njësia e Matjes', 'Çfarë Matet në Objekt'],
          rows: [
            ['Tavan i varur i sheshtë', 'm²', 'Sipërfaqja e tavanit pa zbritur hapjet e spoteve'],
            ['Mur ndarës me gips', 'm²', 'Gjatësia e murit shumëzuar me lartësinë deri në soletë'],
            ['Veshje muresh me gips', 'm²', 'Sipërfaqja e murit që vishet me pllakë'],
            ['Kanal për shirit LED', 'Metër linear (ml)', 'Gjatësia e kanalit përgjatë perimetrit ose nivelit'],
            ['Kuti e fshehur për perde', 'Metër linear (ml)', 'Gjatësia e kutisë mbi dritare'],
            ['Profil hije (shadow gap)', 'Metër linear (ml)', 'Gjatësia e perimetrit ku tavani takon murin'],
            ['Izolim me lesh guri', 'm²', 'Sipërfaqja e murit ose tavanit dhe trashësia 5cm ose 10cm'],
            ['Kapak inspektimi', 'Copë', 'Numri i hapjeve teknike për kondicionerë dhe valvula'],
          ],
        },
        after: [
          'I njëjti parim vlen edhe për fazat pasuese. [Patinim muresh](/patinim/) dhe [lyerje shtëpie](/lyerje/) maten në m² të sipërfaqes reale të mureve dhe tavaneve, jo në m² të dyshemesë së apartamentit.',
        ],
      },
      {
        title: 'Pse Dështojnë Çmimet Fikse pa Matje?',
        paragraphs: [
          'Një çmim i dhënë në telefon ose në internet pa parë objektin del pothuajse gjithmonë i gabuar. Dy apartamente me të njëjtën sipërfaqe dyshemeje mund të kenë preventiv krejt të ndryshëm, sepse ndryshojnë lartësia e tavanit, metrat linearë të kanaleve LED, numri i kutive të perdeve dhe lloji i pllakës që kërkon secila dhomë.',
          'Çmimi i hedhur verbërisht ose fryhet për të mbuluar të papriturat, ose ndryshon në mes të punës. Torra Gips mat çdo zë me lazer në objekt dhe dorëzon një preventiv që mbetet i pandryshuar deri në dorëzim.',
        ],
        items: [
          {
            title: 'Lloji i Pllakës',
            text: 'Pllaka standarde e bardhë, pllaka jeshile H2 kundër lagështirës dhe pllaka e kuqe DF kundër zjarrit kanë kosto të ndryshme materiali. Gjatë matjes përcaktojmë cilën pllakë kërkon çdo dhomë sipas funksionit të saj.',
          },
          {
            title: 'Kompleksiteti i Dizajnit',
            text: 'Një tavan i sheshtë montohet shumë më shpejt se një tavan me nivele, profile hije dhe kanale LED. Sa më shumë metra linearë detajesh, aq më shumë orë pune dhe profile shtesë hyjnë në preventiv.',
          },
          {
            title: 'Lartësia e Tavanit',
            text: 'Tavanet mbi 3 metra kërkojnë skela dhe më shumë kohë montimi. Lartësia matet në çdo dhomë, sepse ndikon si në sasinë e profileve të mureve, ashtu edhe në ritmin e punës.',
          },
          {
            title: 'Izolimi i Kërkuar',
            text: 'Shtimi i leshit të gurit 5cm ose 10cm dhe veshja me pllakë të dyfishtë 12.5mm rrisin sasinë e materialit për çdo m². Niveli i izolimit termik dhe akustik vendoset përpara se të mbyllet preventivi.',
          },
        ],
      },
      {
        title: 'Llojet e Ofertës',
        paragraphs: ['Preventivi i Torra Gips strukturohet në njërën nga dy mënyrat më poshtë, sipas preferencës suaj.'],
        items: [
          {
            title: 'Paketa e Plotë',
            text: 'Torra Gips furnizon materialet origjinale (pllaka Knauf ose Rigips 12.5mm, profile 0.6mm, lesh guri, Knauf Uniflott dhe shirit fugash), i transporton deri në objekt dhe kryen montimin. Preventivi ndan qartë zërin e materialit nga zëri i punës, që të shihni çfarë paguani për secilin.',
          },
          {
            title: 'Vetëm Krah Pune',
            text: 'Nëse i keni siguruar vetë materialet ose punoni me një furnitor të caktuar, preventivi mbulon vetëm montimin. Përpara fillimit kontrollojmë që profilet dhe pllakat në kantier të plotësojnë kushtet teknike për një montim të sigurt.',
          },
        ],
      },
      {
        title: 'Si të Merrni Preventivin Brenda 48 Orësh',
        steps: [
          {
            title: 'Kontakti Fillestar',
            text: `Telefononi në ${COMPANY.phone} ose dërgoni në WhatsApp planimetrinë, fotot e ambienteve dhe listën e punimeve që dëshironi.`,
          },
          {
            title: 'Matja Falas në Objekt',
            text: 'Tekniku ynë vjen në objektin tuaj në orarin që ju përshtatet, mat me lazer çdo tavan, mur dhe detaj linear dhe shënon llojin e pllakës për çdo dhomë.',
          },
          {
            title: 'Dorëzimi i Preventivit',
            text: 'Brenda 48 orësh nga matja merrni preventivin e ndarë zë për zë, me njësinë e matjes për secilin zë dhe datën e fillimit e të dorëzimit.',
          },
        ],
      },
      {
        title: 'Shërbimet që Mbulon Preventivi',
        paragraphs: [
          'I njëjti preventiv mund të përfshijë të tria fazat e finiturës së brendshme. Specifikimet teknike të secilës fazë gjenden te faqet [punime gipsi](/), [patinim muresh](/patinim/) dhe [lyerje shtëpie](/lyerje/).',
        ],
      },
    ],
    faq: {
      title: 'Pyetje të Shpeshta për Çmimet e Gipsit',
      items: [
        {
          question: 'A paguhet matja dhe përgatitja e preventivit?',
          answer:
            'Jo. Matja në objekt dhe përgatitja e preventivit nga Torra Gips janë falas dhe pa asnjë detyrim. Preventivi dorëzohet brenda 48 orësh nga matja.',
        },
        {
          question: 'Pse kanali LED matet në metër linear dhe jo në m²?',
          answer:
            'Kanali LED, kutia e perdes dhe profili hije janë detaje të ngushta që kërkojnë prerje, kënde dhe përforcim në çdo metër gjatësi. Sipërfaqja e tyre në m² është e vogël, ndërsa puna është e madhe, prandaj njësia e drejtë është metri linear.',
        },
        {
          question: 'A ndryshon çmimi pasi ka filluar puna?',
          answer:
            'Jo. Pasi miratohet preventivi i bazuar në matjet reale, çmimi mbetet i pandryshuar deri në dorëzim. Ndryshime bëhen vetëm nëse kërkoni punime shtesë jashtë projektit fillestar.',
        },
        {
          question: 'Cili është ndryshimi mes paketës së plotë dhe ofertës vetëm me krah pune?',
          answer:
            'Në paketën e plotë Torra Gips furnizon materialet, i transporton dhe kryen montimin. Në ofertën vetëm me krah pune materialet i siguroni ju dhe preventivi mbulon vetëm montimin profesional.',
        },
        {
          question: 'Si bëhen pagesat gjatë projektit?',
          answer:
            'Pagesat ndahen në këste sipas fazave të përfunduara. Zakonisht ka një paradhënie për materialet kur i furnizon Torra Gips, një këst pas përfundimit të konstruksionit dhe mbylljen pas kontrollit final.',
        },
      ],
    },
  },

  en: {
    metaTitle: `Gypsum Works Prices - ${COMPANY.phone} - Torra Gips`,
    metaDescription:
      `Gypsum works prices per m² and linear meter after a free measurement, with Knauf and Rigips boards. Quote within 48 hours. Call ${COMPANY.phone}.`,
    h1: 'Gypsum Works Prices',
    answer:
      'Torra Gips calculates gypsum works prices after a free measurement at your property in Tirana or Durrës. Ceilings and walls are measured in m², LED channels and curtain pockets per linear meter. You receive a free itemized quote within 48 hours, with Knauf or Rigips 12.5mm boards.',
    cta: {
      call: `Call for a Free Quote ${COMPANY.phone}`,
      whatsapp: 'Send Your Floor Plan on WhatsApp',
      whatsappMessage: 'Hello Torra Gips, I would like to send you my floor plan for a free quote.',
    },
    sections: [
      {
        title: 'Measurement Units in the Quote',
        paragraphs: [
          'Gypsum pricing is not calculated with a single unit. Flat surfaces are measured in square meters (m²), while details that need cutting, corners and reinforcement are measured per linear meter. A quote that mixes these two units is always inaccurate.',
        ],
        table: {
          head: ['Work Item', 'Unit of Measurement', 'What Is Measured on Site'],
          rows: [
            ['Flat suspended ceiling', 'm²', 'Ceiling area without deducting spotlight openings'],
            ['Gypsum partition wall', 'm²', 'Wall length multiplied by the height up to the slab'],
            ['Gypsum wall lining', 'm²', 'Area of the wall covered with board'],
            ['LED strip channel', 'Linear meter', 'Length of the channel along the perimeter or level'],
            ['Concealed curtain pocket', 'Linear meter', 'Length of the pocket above the window'],
            ['Shadow gap profile', 'Linear meter', 'Length of the perimeter where ceiling meets wall'],
            ['Rock wool insulation', 'm²', 'Wall or ceiling area and the 5cm or 10cm thickness'],
            ['Inspection hatch', 'Piece', 'Number of technical openings for air conditioners and valves'],
          ],
        },
        after: [
          'The same principle applies to the following phases. [Wall plastering](/en/wall-plastering/) and [house painting](/en/painting/) are measured in m² of real wall and ceiling surface, not in m² of apartment floor area.',
        ],
      },
      {
        title: 'Why Do Fixed Prices Fail Without a Measurement?',
        paragraphs: [
          'A price given over the phone or online without seeing the property is almost always wrong. Two apartments with the same floor area can have completely different quotes, because the ceiling height, the linear meters of LED channels, the number of curtain pockets and the board type each room needs all differ.',
          'A blind price is either inflated to cover the unknowns or changes halfway through the job. Torra Gips measures every item with a laser on site and hands over a quote that stays unchanged until handover.',
        ],
        items: [
          {
            title: 'Board Type',
            text: 'The standard white board, the green H2 moisture-resistant board and the red DF fire-resistant board have different material costs. During the measurement we decide which board each room needs based on its use.',
          },
          {
            title: 'Design Complexity',
            text: 'A flat ceiling is installed far faster than a ceiling with levels, shadow gaps and LED channels. The more linear meters of detail, the more labor hours and extra profiles go into the quote.',
          },
          {
            title: 'Ceiling Height',
            text: 'Ceilings above 3 meters need scaffolding and more installation time. The height is measured in every room, because it affects both the quantity of wall profiles and the pace of work.',
          },
          {
            title: 'Insulation Required',
            text: 'Adding 5cm or 10cm rock wool and a double 12.5mm board increases the material quantity per m². The level of thermal and acoustic insulation is fixed before the quote is closed.',
          },
        ],
      },
      {
        title: 'Quote Types',
        paragraphs: ['A Torra Gips quote is structured in one of the two ways below, depending on your preference.'],
        items: [
          {
            title: 'Full Package',
            text: 'Torra Gips supplies the original materials (Knauf or Rigips 12.5mm boards, 0.6mm profiles, rock wool, Knauf Uniflott and joint tape), delivers them to the site and carries out the installation. The quote clearly separates the material item from the labor item, so you see what you pay for each.',
          },
          {
            title: 'Labor Only',
            text: 'If you have sourced the materials yourself or work with a specific supplier, the quote covers installation only. Before starting we check that the profiles and boards on site meet the technical requirements for a safe installation.',
          },
        ],
      },
      {
        title: 'How to Get Your Quote Within 48 Hours',
        steps: [
          {
            title: 'First Contact',
            text: `Call ${COMPANY.phone} or send the floor plan, photos of the rooms and the list of works you want on WhatsApp.`,
          },
          {
            title: 'Free On-Site Measurement',
            text: 'Our technician visits your property at a time that suits you, laser-measures every ceiling, wall and linear detail and notes the board type for each room.',
          },
          {
            title: 'Quote Delivery',
            text: 'Within 48 hours of the measurement you receive an itemized quote, with the unit of measurement for each item and the start and handover dates.',
          },
        ],
      },
      {
        title: 'Services Covered by the Quote',
        paragraphs: [
          'The same quote can include all three interior finishing phases. The technical specifications of each phase are on our [gypsum works](/en/), [wall plastering](/en/wall-plastering/) and [house painting](/en/painting/) pages.',
        ],
      },
    ],
    faq: {
      title: 'Frequently Asked Questions About Gypsum Works Prices',
      items: [
        {
          question: 'Is there a charge for the measurement and the quote?',
          answer:
            'No. The on-site measurement and the quote from Torra Gips are free and carry no obligation. The quote is delivered within 48 hours of the measurement.',
        },
        {
          question: 'Why is an LED channel measured per linear meter and not in m²?',
          answer:
            'An LED channel, a curtain pocket and a shadow gap are narrow details that need cutting, corners and reinforcement along every meter of length. Their area in m² is small while the labor is large, so the fair unit is the linear meter.',
        },
        {
          question: 'Does the price change once work has started?',
          answer:
            'No. Once the quote based on the real measurements is approved, the price stays unchanged until handover. Changes are made only if you request additional work outside the original project.',
        },
        {
          question: 'What is the difference between the full package and a labor-only quote?',
          answer:
            'In the full package Torra Gips supplies the materials, delivers them and carries out the installation. In a labor-only quote you provide the materials and the quote covers only the professional installation.',
        },
        {
          question: 'How are payments made during the project?',
          answer:
            'Payments are split into installments by completed phase. There is usually an advance for materials when Torra Gips supplies them, an installment after the framing is finished and the final payment after the final inspection.',
        },
      ],
    },
  },
};
