export type Swatch = 'sheeting' | 'tape' | 'fabric' | 'cut';

export type RelatedLink = {
  href: string;
  label: string;
};

export type KeywordPage = {
  slug: string;
  keyword: string;
  description: string;
  kicker: string;
  summary: string;
  swatch: Swatch;
  sections: { heading: string; paragraphs: string[] }[];
  related: RelatedLink[];
};

export const reportLine =
  'This page does not publish a certificate number. If a lot was tested against this document, the report is sent with the quote. A page that claims a pass without that report is not how ReflectivePlus sells.';
