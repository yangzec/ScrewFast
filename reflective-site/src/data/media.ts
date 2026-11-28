export type MediaAsset = {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
};

export const heroMedia: MediaAsset = {
  src: '/images/hero/sign-night-wet.jpg',
  alt: 'Reflective sheeting on a traffic sign face at night',
  caption: 'Illustration: sign faces and work-zone boards are typical sheeting jobs.',
  credit: 'Pexels / Erik Mclean',
};

/** Homepage sheeting hero product shot (not a separate /products/ URL). */
export const productMedia: Record<string, MediaAsset> = {
  'reflective-tape': {
    src: '/images/products/reflective-tape-roll.jpg',
    alt: 'reflective tape',
    caption: 'Stock photo: rolls vary by adhesive, color, and regulation.',
    credit: 'Unsplash',
  },
  'conspicuity-tape': {
    src: '/images/products/conspicuity-tape-trailer.jpg',
    alt: 'conspicuity tape',
    caption: 'Illustration: red-white marking on a trailer outline.',
  },
  'reflective-vinyl': {
    src: '/images/products/vinyl-plotter.jpg',
    alt: 'reflective vinyl',
    caption: 'Stock photo: plotter and print shops cut reflective vinyl graphics.',
    credit: 'Unsplash',
  },
  'reflective-fabric': {
    src: '/images/products/reflective-fabric.jpg',
    alt: 'reflective fabric',
    caption: 'Stock photo: sew-on tape for workwear.',
    credit: 'Unsplash',
  },
  'reflective-htv': {
    src: '/images/products/reflective-htv-garment.jpg',
    alt: 'reflective heat transfer vinyl',
    caption: 'Stock photo: heat-pressed logos on garments.',
    credit: 'Unsplash',
  },
  'micro-prismatic-sheeting': {
    src: '/images/products/micro-prismatic-macro.jpg',
    alt: 'micro prismatic reflective sheeting',
    caption: 'Illustration: prism texture on a sign face film.',
  },
};

export const homeSheetingMedia: MediaAsset = {
  src: '/images/products/reflective-sheeting-rolls.jpg',
  alt: 'Reflective sheeting',
  caption: 'Illustration: neutral-pack rolls quoted against your drawing.',
};

export const applications: {
  slug: string;
  title: string;
  keyword: string;
  image: MediaAsset;
  href: string;
}[] = [
  {
    slug: 'trucks-trailers',
    title: 'Trucks and trailers',
    keyword: 'reflective tape for trailers',
    image: {
      src: '/images/applications/trucks-trailers.jpg',
      alt: 'Trailer conspicuity marking at dusk',
      caption: 'Application photo for fleet outline marking.',
    },
    href: '/products/conspicuity-tape/',
  },
  {
    slug: 'work-zone',
    title: 'Work zones',
    keyword: 'temporary traffic control',
    image: {
      src: '/images/applications/work-zone.jpg',
      alt: 'Construction work zone with safety gear',
      credit: 'Unsplash',
    },
    href: '/quote/',
  },
  {
    slug: 'traffic-signs',
    title: 'Traffic signs',
    keyword: 'reflective sheeting for signs',
    image: {
      src: '/images/applications/mountain-road-sign.jpg',
      alt: 'Road sign in open landscape',
      credit: 'Unsplash',
    },
    href: '/',
  },
  {
    slug: 'ppe',
    title: 'PPE and workwear',
    keyword: 'reflective fabric for apparel',
    image: {
      src: '/images/applications/ppe-apparel.jpg',
      alt: 'High-visibility training and apparel context',
      credit: 'Unsplash',
    },
    href: '/products/reflective-fabric/',
  },
  {
    slug: 'ports',
    title: 'Ports and yards',
    keyword: 'yard marking and fleet graphics',
    image: {
      src: '/images/applications/port-night.jpg',
      alt: 'Industrial yard at night',
      credit: 'Unsplash',
    },
    href: '/quote/',
  },
  {
    slug: 'warehousing',
    title: 'Warehousing',
    keyword: 'forklift and aisle marking',
    image: {
      src: '/images/applications/warehouse-logistics.jpg',
      alt: 'Warehouse logistics floor',
      credit: 'Unsplash',
    },
    href: '/products/reflective-tape/',
  },
  {
    slug: 'agriculture',
    title: 'Agriculture',
    keyword: 'farm equipment marking',
    image: {
      src: '/images/applications/agriculture-field.jpg',
      alt: 'Agricultural field and machinery context',
      credit: 'Unsplash',
    },
    href: '/quote/',
  },
];

export const standardThumb: MediaAsset = {
  src: '/images/hero/highway-sign-city.jpg',
  alt: 'Traffic signage in an urban setting',
  credit: 'Unsplash',
};

export const documentSample: MediaAsset = {
  src: '/images/docs/tds-sample.svg',
  alt: 'Sample technical data sheet layout, not a certificate',
  caption: 'Layout sample only. Real TDS and lot reports ship with the quote when available.',
};

export const trustStrip: MediaAsset[] = [
  {
    src: '/images/products/reflective-sheeting-rolls.jpg',
    alt: 'Reflective sheeting rolls in neutral packaging',
  },
  {
    src: '/images/docs/tds-sample.svg',
    alt: 'Technical data sheet layout sample',
  },
  {
    src: '/images/applications/trucks-trailers.jpg',
    alt: 'Trailer conspicuity application',
  },
];