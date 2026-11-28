import type { KeywordPage } from './types';

export const products: KeywordPage[] = [
  {
    slug: 'reflective-tape',
    keyword: 'reflective tape',
    description:
      'Reflective tape for fleets, workwear, and cut parts. This catalog page routes you to the matching line. It is not the page we use to rank for sheeting.',
    kicker: 'Catalog hub',
    summary:
      'Reflective tape is the broad name buyers use for several different rolls. Pick the line that matches the job: vehicle conspicuity, garment fabric, or heat-applied film. Sign faces are a different material and live on the sheeting page.',
    swatch: 'tape',
    sections: [
      {
        heading: 'Do not order from the name alone',
        paragraphs: [
          'A truck body, a safety vest, and a heat-pressed logo can all be called tape. The adhesive, the fabric, and the regulation are not the same. Use the links below instead of sending one mixed inquiry.',
        ],
      },
    ],
    related: [
      { href: '/products/conspicuity-tape/', label: 'Conspicuity tape' },
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/products/reflective-htv/', label: 'Reflective heat transfer vinyl' },
      { href: '/standards/dot-c2/', label: 'DOT C2 tape' },
    ],
  },
  {
    slug: 'conspicuity-tape',
    keyword: 'conspicuity tape',
    description:
      'Conspicuity tape for trucks and trailers. Red-white and solid colors, quoted against the rule your destination market actually names.',
    kicker: 'Vehicle marking',
    summary:
      'Conspicuity tape marks the outline of a truck, trailer, or tanker so it stays visible from the side and the rear. Tell us the country the vehicle will run in before we name a construction.',
    swatch: 'tape',
    sections: [
      {
        heading: 'What we need on the inquiry',
        paragraphs: [
          'Vehicle type, side versus rear, color pattern, and the regulation the buyer wrote down. A red-white stripe is not, by itself, a DOT or ECE product.',
          'Rear marker panels are a separate conversation from side tape. If the drawing shows a plate, say so.',
        ],
      },
    ],
    related: [
      { href: '/standards/dot-c2/', label: 'DOT C2 tape' },
      { href: '/standards/ece-104/', label: 'ECE 104 reflective tape' },
      { href: '/standards/ece-70/', label: 'ECE 70 rear marker' },
      { href: '/buy/spot-unapproved-tape/', label: 'How to spot unapproved tape' },
    ],
  },
  {
    slug: 'reflective-vinyl',
    keyword: 'reflective vinyl',
    description:
      'Reflective vinyl for plotter-cut letters, printed graphics, and commercial signs that are not a full highway sheeting specification.',
    kicker: 'Graphics film',
    summary:
      'Reflective vinyl is the roll sign shops and print houses use for letters, logos, and commercial graphics. If the job is a highway sign with a written sheeting type, start from the sheeting page instead of this one.',
    swatch: 'sheeting',
    sections: [
      {
        heading: 'Cut, print, or both',
        paragraphs: [
          'Say whether the film will be plotter-cut, printed, or laminated. Those three uses do not share one face film. Width and color belong in the same note.',
        ],
      },
    ],
    related: [
      { href: '/', label: 'Reflective sheeting' },
      { href: '/standards/astm-d4956/', label: 'ASTM D4956' },
      { href: '/buy/choose-a-grade/', label: 'How to choose a sheeting grade' },
    ],
  },
  {
    slug: 'reflective-fabric',
    keyword: 'reflective fabric',
    description:
      'Reflective fabric and sew-on tape for workwear. Separate from vehicle conspicuity tape.',
    kicker: 'Garments',
    summary:
      'Reflective fabric is the sew-on material a workwear factory puts on vests, jackets, and uniforms. It is not the roll used to outline a trailer.',
    swatch: 'fabric',
    sections: [
      {
        heading: 'The garment standard is not the roll',
        paragraphs: [
          'ANSI/ISEA 107 and EN ISO 20471 describe the finished garment. We quote the tape construction. The factory that sews the garment owns the finished-garment claim.',
          'Home wash and industrial wash are different constructions. Name which one the care label has to survive.',
        ],
      },
    ],
    related: [
      { href: '/standards/ansi-isea-107/', label: 'ANSI/ISEA 107' },
      { href: '/standards/en-iso-20471/', label: 'EN ISO 20471' },
      { href: '/products/reflective-htv/', label: 'Reflective heat transfer vinyl' },
    ],
  },
  {
    slug: 'reflective-htv',
    keyword: 'reflective heat transfer vinyl',
    description:
      'Reflective heat transfer vinyl for logos and bands on garments. One page covers this film. We do not split it into a second HTV URL.',
    kicker: 'Heat applied',
    summary:
      'Reflective heat transfer vinyl is pressed onto a garment with heat. Use this page for logos, numbers, and bands. Sew-on cloth is the fabric page, not a second film page.',
    swatch: 'cut',
    sections: [
      {
        heading: 'What to send',
        paragraphs: [
          'The fabric you are pressing onto, the press temperature your line already uses, and whether the design is a fine logo or a wide band. Those three facts decide the film. A brand nickname for the same film does not get its own page.',
        ],
      },
    ],
    related: [
      { href: '/products/reflective-fabric/', label: 'Reflective fabric' },
      { href: '/standards/en-iso-20471/', label: 'EN ISO 20471' },
      { href: '/standards/ansi-isea-107/', label: 'ANSI/ISEA 107' },
    ],
  },
  {
    slug: 'micro-prismatic-sheeting',
    keyword: 'micro prismatic reflective sheeting',
    description:
      'Micro prismatic reflective sheeting, explained as a construction. Performance claims are made only against a written grade and a lot report.',
    kicker: 'Construction',
    summary:
      'Micro prismatic reflective sheeting uses a prism layer instead of glass beads. Buyers ask for it when the sight distance or the observation angle is the reason for the purchase. The word does not, by itself, name a standard or a pass.',
    swatch: 'sheeting',
    sections: [
      {
        heading: 'How this differs from bead sheeting',
        paragraphs: [
          'Glass bead sheeting is still the usual economy face for many commercial signs. A prism layer is the step up when a specification, a long sight distance, or a wide observation angle is written down. We quote the construction and the band it is being sold as.',
        ],
      },
    ],
    related: [
      { href: '/', label: 'Reflective sheeting' },
      { href: '/standards/astm-d4956/', label: 'ASTM D4956' },
      { href: '/standards/en-12899-1/', label: 'EN 12899-1' },
      { href: '/buy/choose-a-grade/', label: 'How to choose a sheeting grade' },
    ],
  },
];

export function productBySlug(slug: string) {
  return products.find((item) => item.slug === slug);
}
