/**
 * Patient education articles.
 *
 * An article is published when status === 'published' and it names its author: one of the clinic's doctors
 * (a slug from src/data/doctors.ts), as assigned by the clinic. Published articles are built in every mode,
 * including launch builds, and are indexable there. Drafts (status 'draft') are built only in preview builds
 * and never in launch builds.
 *
 * Reviewer, dates and references are optional and are shown only when the clinic has actually supplied them.
 * Never fill them in with anyone or anything that has not been supplied.
 */
export type ArticleCategory = 'Dermatology' | 'Laser & Aesthetics' | 'Hair Transplantation' | 'Gynaecology' | 'Cranio-Maxillofacial Surgery';

/** Listing filters (label shown → category). "All Articles" is added by the page. */
export const articleFilters: { label: string; category: ArticleCategory; key: string }[] = [
  { label: 'Dermatology', category: 'Dermatology', key: 'dermatology' },
  { label: 'Laser & Aesthetics', category: 'Laser & Aesthetics', key: 'laser-aesthetics' },
  { label: 'Hair Transplant', category: 'Hair Transplantation', key: 'hair-transplant' },
  { label: 'Gynaecology', category: 'Gynaecology', key: 'gynaecology' },
  { label: 'Facial Surgery', category: 'Cranio-Maxillofacial Surgery', key: 'facial-surgery' },
];
export const filterKey = (c: ArticleCategory) => articleFilters.find((f) => f.category === c)!.key;

/** One block of an article body. Text is kept exactly as supplied; blocks only describe its structure. */
export interface ArticleBlock {
  heading?: string;        // section heading (h2)
  subheading?: string;     // sub-section heading (h3)
  paragraphs?: string[];
  list?: string[];         // bulleted list, or numbered when `ordered`
  ordered?: boolean;
  note?: string;           // highlighted note, as written in the source
  warning?: string;        // urgent / emergency guidance, shown prominently
}

export interface Article {
  slug: string;
  title: string;
  metaTitle?: string;          // <title>, if different from the article title
  metaDescription: string;
  category: ArticleCategory;
  status: 'draft' | 'published';
  author: string | null;       // doctor slug (src/data/doctors.ts)
  reviewer?: { name: string; credentials: string } | null;
  published?: string | null;   // ISO date, only if supplied by the clinic
  updated?: string | null;     // ISO date, only if supplied by the clinic
  references?: { title: string; url: string }[];
  summary: string;
  body: ArticleBlock[];
  related: string[];           // internal paths
}

/** Published = marked published by the clinic and attributed to one of its doctors. */
export const isPublishable = (a: Article) => a.status === 'published' && !!a.author;

export const articles: Article[] = [
  {
    slug: 'why-does-acne-keep-coming-back',
    title: 'Why does acne keep coming back?',
    metaDescription: 'Why acne often returns after treatment, common reasons it persists into adulthood, and what helps keep it under control.',
    category: 'Dermatology', status: 'draft', author: null,
    summary: 'Acne is often a long-term condition rather than a one-off problem. Understanding why it returns makes treatment more effective.',
    body: [
      { paragraphs: ['Many people find that acne clears with treatment and then returns. This is common, and it does not usually mean the treatment “failed”. Acne is driven by factors — oil production, how the skin sheds cells inside the follicle, hormones and inflammation — that continue after a course of treatment ends.'] },
      { heading: 'Common reasons acne persists', paragraphs: ['Stopping treatment as soon as the skin looks clear, using products that block pores, hormonal changes, and picking or squeezing spots can all contribute. In some adult women, hormonal factors are important. Some medicines can also trigger acne-like eruptions.'] },
      { heading: 'What helps', paragraphs: ['A dermatologist can match treatment to the type of acne, explain how long to use it, and plan maintenance to reduce relapses. Treating acne early also lowers the risk of scarring, which is harder to treat than active acne.'] },
    ],
    related: ['/dermatology/acne/', '/dermatology/acne-scars/'],
  },
  {
    slug: 'understanding-fractional-co2-laser',
    title: 'Understanding fractional CO2 laser',
    metaDescription: 'What fractional CO2 laser is, how it works, what it is used for at the clinic, and what to consider before treatment.',
    category: 'Laser & Aesthetics', status: 'draft', author: null,
    summary: 'Fractional CO2 laser is a resurfacing treatment used for selected scars and skin texture concerns. Here is what it involves.',
    body: [
      { paragraphs: ['A fractional CO2 laser delivers energy in a grid of microscopic columns, treating part of the skin while leaving the surrounding skin intact to support healing. Over the following months, the skin remodels collagen in the treated area.'] },
      { heading: 'What it is used for at our clinic', paragraphs: ['At Saxena Skin and Cosmetic Clinic, fractional CO2 laser treatment using Italian DEKA technology is offered for selected concerns including acne scars, stretch marks and post-traumatic injury scars, following specialist assessment.'] },
      { heading: 'Before you decide', paragraphs: ['Suitability depends on your skin type, the kind of scar, any active skin disease and your medical history. Redness, swelling and a period of healing are expected, and there are risks including pigment change. A specialist consultation is the place to weigh these for your own skin.'] },
    ],
    related: ['/laser-treatments/fractional-co2-laser/', '/dermatology/acne-scars/'],
  },
];

/** Topics from the client brief, shown as a transparent editorial roadmap (not as published content). */
export const plannedTopics: { category: string; titles: string[] }[] = [
  { category: 'Dermatology', titles: ['Understanding melasma', 'Psoriasis and modern treatment options', 'Understanding vitiligo', 'Fungal infection or eczema?', 'Skin allergies and chronic itching'] },
  { category: 'Hair', titles: ['Causes of hair fall in men and women', 'Understanding androgenetic alopecia', 'Hair transplantation: who is a suitable candidate?', 'PRP for hair loss', 'Understanding alopecia areata'] },
  { category: 'Laser & aesthetics', titles: ['Botox versus dermal fillers', 'Chemical peels and their indications', 'Laser hair reduction', 'Acne scar treatment options', 'Understanding skin boosters'] },
  { category: 'Women’s health & face', titles: ['Understanding cosmetic gynaecology', 'Facial aesthetics and facial harmony', 'Surgical versus non-surgical facial rejuvenation'] },
];
