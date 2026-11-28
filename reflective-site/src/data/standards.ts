import type { KeywordPage } from './types';
import { reportLine } from './types';

function standard(
  page: Omit<KeywordPage, 'swatch'> & { swatch?: KeywordPage['swatch'] },
): KeywordPage {
  return { swatch: 'sheeting', ...page };
}

export const standards: KeywordPage[] = [
  standard({
    slug: 'dot-c2',
    keyword: 'dot c2 tape',
    description:
      'What DOT C2 tape refers to in US trailer conspicuity marking, and what a buyer should ask to see before treating a roll as approved.',
    kicker: 'United States',
    summary:
      'DOT C2 tape is the name buyers use for the red-and-white conspicuity pattern discussed with FMVSS 108 on many trailers in the United States. The pattern on the roll is not the approval. The marking and the paper that belong to that lot are.',
    sections: [
      {
        heading: 'What the rule is about',
        paragraphs: [
          'FMVSS 108 is the US lighting and marking standard people are usually pointing at. Conspicuity material on trailers is one piece of that document, not a separate product category called C2 in the regulation’s title. Workshops still say DOT C2, and that phrase is enough to start a quote.',
        ],
      },
      {
        heading: 'What to ask for',
        paragraphs: [
          'Ask which marking is printed on the liner, which laboratory name is on the sheet, and whether that sheet is for the lot you will receive. A stock photo of a red-white roll does not answer those three questions.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/conspicuity-tape/', label: 'Conspicuity tape' },
      { href: '/buy/spot-unapproved-tape/', label: 'How to spot unapproved tape' },
      { href: '/standards/ece-104/', label: 'ECE 104 reflective tape' },
    ],
  }),
  standard({
    slug: 'ece-104',
    keyword: 'ECE 104 reflective tape',
    description:
      'ECE 104 reflective tape for vehicles type-approved under UN Regulation 104. Not a substitute for a US DOT conspicuity quote.',
    kicker: 'Europe',
    summary:
      'ECE 104 reflective tape is material discussed under UN Regulation 104 for the conspicuity marking of heavy vehicles. An approval mark for that regulation is not a DOT C2 mark, and a quote should name which one is being offered.',
    sections: [
      {
        heading: 'What the regulation covers',
        paragraphs: [
          'Regulation 104 sets out retro-reflective marking for certain heavy and long vehicles. It has its own classes and its own approval mark. Buyers in Europe often write “E-mark” on the inquiry. Paste the class they wrote, rather than sending only the words red and white.',
        ],
      },
      {
        heading: 'What to ask for',
        paragraphs: [
          'Ask for the approval mark that would appear on the material and for the document that ties that mark to the construction being quoted. If the destination is the United States, use the DOT page instead of assuming this one covers it.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/conspicuity-tape/', label: 'Conspicuity tape' },
      { href: '/standards/dot-c2/', label: 'DOT C2 tape' },
      { href: '/standards/ece-70/', label: 'ECE 70 rear marker' },
    ],
  }),
  standard({
    slug: 'ece-70',
    keyword: 'ECE 70 rear marker',
    description:
      'ECE 70 rear marker plates for heavy vehicles. A different document from side conspicuity tape under ECE 104.',
    kicker: 'Europe',
    summary:
      'An ECE 70 rear marker is the rear marking plate for certain heavy vehicles under UN Regulation 70. It is not the same part as the side tape people buy under Regulation 104.',
    sections: [
      {
        heading: 'Plate, not a roll of side tape',
        paragraphs: [
          'Rear markers are rigid or semi-rigid plates with a specified graphic. Side conspicuity tape is a roll. If the drawing shows a rectangle on the rear doors, say ECE 70 and the class. If it shows a stripe along the side rail, say ECE 104.',
        ],
      },
      {
        heading: 'What to ask for',
        paragraphs: [reportLine],
      },
    ],
    related: [
      { href: '/products/conspicuity-tape/', label: 'Conspicuity tape' },
      { href: '/standards/ece-104/', label: 'ECE 104 reflective tape' },
    ],
  }),
  standard({
    slug: 'en-12899-1',
    keyword: 'EN 12899-1',
    description:
      'EN 12899-1 covers fixed, vertical road traffic signs. The sheeting is one component of the finished sign.',
    kicker: 'Europe',
    summary:
      'EN 12899-1 is the European document for fixed vertical road signs. It speaks about the finished sign. The sheeting class is one input. A roll label does not make a sign compliant by itself.',
    sections: [
      {
        heading: 'What buyers usually name',
        paragraphs: [
          'Inquiries often name a reflectivity class and a color. Send both. If the sign is internally illuminated or is a variable message sign, say that too. Those are different constructions from a flat sheet on aluminum.',
        ],
      },
      {
        heading: 'What to ask for',
        paragraphs: [reportLine],
      },
    ],
    related: [
      { href: '/', label: 'Reflective sheeting' },
      { href: '/products/micro-prismatic-sheeting/', label: 'Micro prismatic reflective sheeting' },
      { href: '/standards/astm-d4956/', label: 'ASTM D4956' },
    ],
  }),
  standard({
    slug: 'astm-d4956',
    keyword: 'ASTM D4956',
    description:
      'ASTM D4956 is the specification North American buyers cite for retroreflective sheeting types. This page maps the words. It does not list a type we claim to pass.',
    kicker: 'North America',
    summary:
      'ASTM D4956 sorts retroreflective sheeting into types. Sign buyers use those type numbers instead of trade nicknames when the purchase order has to be precise. Engineer grade, high intensity, and diamond grade are shorthand. The type number is the line that belongs on the order.',
    sections: [
      {
        heading: 'Types are not a trophy list',
        paragraphs: [
          'The specification runs from lower-return commercial faces through higher-return prismatic types. A supplier should answer with the type they are offering for your viewing distance and color, not with every type number on one page. We will not print Type I through Type XI as if one catalog item covered them.',
        ],
      },
      {
        heading: 'What to ask for',
        paragraphs: [
          'Ask which type is being quoted, for which color, and for the coefficient-of-retroreflection table that belongs to that offer. Compare that table to the type in D4956. Do not accept a nickname in place of the table.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/', label: 'Reflective sheeting' },
      { href: '/products/micro-prismatic-sheeting/', label: 'Micro prismatic reflective sheeting' },
      { href: '/buy/choose-a-grade/', label: 'How to choose a sheeting grade' },
    ],
  }),
  standard({
    slug: 'saso-2913',
    keyword: 'SASO 2913',
    description:
      'SASO 2913 is the Saudi document buyers name for retro-reflective conspicuity marking. Confirm the current edition before a quote.',
    kicker: 'Saudi Arabia',
    summary:
      'SASO 2913 is the Saudi standard purchasers cite when they want conspicuity marking that will be checked in that market. A European E-mark or a US DOT sheet is not a substitute paragraph on the quote. Name SASO 2913 if that is the destination.',
    sections: [
      {
        heading: 'What to send',
        paragraphs: [
          'Send the edition or year your customer wrote down, the vehicle type, and whether they asked for a SABER or other shipment file. We quote against the document you name. We do not guess the Gulf requirement from a US trailer photo.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/conspicuity-tape/', label: 'Conspicuity tape' },
      { href: '/standards/ece-104/', label: 'ECE 104 reflective tape' },
    ],
  }),
  standard({
    slug: 'solas',
    keyword: 'SOLAS reflective tape',
    description:
      'SOLAS reflective tape is marine life-saving material under the IMO life-saving appliance code. It is not vehicle conspicuity tape.',
    kicker: 'Marine',
    summary:
      'SOLAS reflective tape is the material used on lifejackets, liferafts, and other life-saving appliances under the SOLAS convention. Marine buyers also say MED when they mean the EU marine equipment regime. Neither name belongs on a trailer-tape quote.',
    sections: [
      {
        heading: 'What to ask for',
        paragraphs: [
          'Ask whether the inquiry is SOLAS life-saving material or a vehicle stripe. If it is marine, ask for the wheelmark or MED discussion only if your customer actually requires shipboard approval. We will say if the lot we can offer does not carry that file.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/buy/how-to-request-a-tds/', label: 'How to request a TDS' },
    ],
  }),
  standard({
    slug: 'en-iso-20471',
    keyword: 'EN ISO 20471',
    description:
      'EN ISO 20471 is the high-visibility clothing standard. It applies to the finished garment, not to a roll of tape by itself.',
    kicker: 'Workwear, Europe',
    summary:
      'EN ISO 20471 classifies high-visibility clothing. The class depends on the area of fluorescent fabric and of retroreflective material on the finished garment. Buying a roll that mentions 20471 does not classify the jacket.',
    sections: [
      {
        heading: 'What the garment factory still has to do',
        paragraphs: [
          'The sewer places the bands, keeps the minimum area, and tests the garment. We can quote sew-on or heat-applied material and say what wash construction it is. We will not certify the jacket.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/products/reflective-htv/', label: 'Reflective heat transfer vinyl' },
      { href: '/standards/ansi-isea-107/', label: 'ANSI/ISEA 107' },
    ],
  }),
  standard({
    slug: 'ansi-isea-107',
    keyword: 'ANSI ISEA 107',
    description:
      'ANSI/ISEA 107 is the US high-visibility safety apparel standard. It applies to the finished garment.',
    kicker: 'Workwear, United States',
    summary:
      'ANSI/ISEA 107 is the US document for high-visibility safety apparel. Like EN ISO 20471, it is judged on the finished garment: background fabric, reflective area, and design. A tape data sheet is an input, not the garment certificate.',
    sections: [
      {
        heading: 'What to ask for',
        paragraphs: [
          'Tell us the garment type and whether the care label is home wash or industrial wash. Ask us for the tape construction. Ask the garment lab for the apparel claim.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/standards/en-iso-20471/', label: 'EN ISO 20471' },
    ],
  }),
  standard({
    slug: 'en-17353',
    keyword: 'EN 17353',
    description:
      'EN 17353 covers enhanced visibility equipment for medium-risk situations, below the high-visibility clothing standard.',
    kicker: 'Workwear, Europe',
    summary:
      'EN 17353 is for enhanced-visibility equipment in medium-risk situations, where EN ISO 20471 would be more than the job requires. It still applies to the equipment as worn, not to an anonymous roll.',
    sections: [
      {
        heading: 'When buyers use this name',
        paragraphs: [
          'They are usually making accessories or garments that do not need a full high-visibility class. Send the product type. Do not assume a 20471 tape quote answers a 17353 equipment file.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/standards/en-iso-20471/', label: 'EN ISO 20471' },
    ],
  }),
  standard({
    slug: 'en-13356',
    keyword: 'EN 13356',
    description:
      'EN 13356 covers visibility accessories for non-professional use. It is not a high-visibility workwear standard.',
    kicker: 'Accessories',
    summary:
      'EN 13356 is the older European document buyers still name for visibility accessories outside professional high-visibility clothing. If the customer is a workwear brand, check whether they actually mean EN ISO 20471 before quoting to 13356.',
    sections: [
      {
        heading: 'What to ask for',
        paragraphs: [reportLine],
      },
    ],
    related: [
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/standards/en-iso-20471/', label: 'EN ISO 20471' },
    ],
  }),
  standard({
    slug: 'as-nzs-1906-1',
    keyword: 'AS/NZS 1906.1',
    description:
      'AS/NZS 1906.1 is the Australia and New Zealand document for retroreflective materials used on road signs.',
    kicker: 'Australia and New Zealand',
    summary:
      'AS/NZS 1906.1 specifies retroreflective sheeting for road signs in Australia and New Zealand. A quote for that market should name this document, not only an ASTM type from a US datasheet.',
    sections: [
      {
        heading: 'What to ask for',
        paragraphs: [
          'Send the class your sign drawing uses and the color. We will say if the construction we can offer has a report against 1906.1, or only against another sheeting specification.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/', label: 'Reflective sheeting' },
      { href: '/products/micro-prismatic-sheeting/', label: 'Micro prismatic reflective sheeting' },
    ],
  }),
  standard({
    slug: 'gb-t-18833',
    keyword: 'GB/T 18833',
    description:
      'GB/T 18833 is the Chinese national document buyers cite for retroreflective sheeting. A citation is not a pass.',
    kicker: 'China',
    summary:
      'GB/T 18833 is the Chinese recommended national standard for retroreflective sheeting. Buyers who manufacture signs for that market write the standard number on the inquiry. The number on a webpage is not a test report.',
    sections: [
      {
        heading: 'What to ask for',
        paragraphs: [
          'Ask for the class being quoted and the retroreflection table for that class. Compare it to the table in the edition your customer named.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/', label: 'Reflective sheeting' },
      { href: '/standards/astm-d4956/', label: 'ASTM D4956' },
    ],
  }),
  standard({
    slug: 'en-13501',
    keyword: 'EN 13501',
    description:
      'EN 13501 is the European reaction-to-fire classification. It is not a retroreflection standard.',
    kicker: 'Fire',
    summary:
      'EN 13501 classifies how a building product reacts to fire. Some buyers add it when reflective material will sit indoors, in a tunnel, or next to a listed wall. It does not measure brightness, and it does not replace a sheeting or conspicuity document.',
    sections: [
      {
        heading: 'What to ask for',
        paragraphs: [
          'Send the Euroclass your specifier wrote, such as the letter and the smoke rating. If the project has no fire class, do not add one for decoration. If it does, we will say whether the construction we quote has a fire report, or whether that test still has to be ordered.',
          reportLine,
        ],
      },
    ],
    related: [
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/buy/how-to-request-a-tds/', label: 'How to request a TDS' },
    ],
  }),
];

export function standardBySlug(slug: string) {
  return standards.find((item) => item.slug === slug);
}
