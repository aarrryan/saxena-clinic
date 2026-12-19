
/**
 * Central site configuration.
 *
 * Every fact about the clinic lives here once, with its verification status:
 *   - 'confirmed'  : approved by the clinic for publication.
 *   - 'supplied'   : provided in the client's notes, not yet confirmed. Shown in preview builds,
 *                    but `npm run build:launch` refuses to build until it is confirmed.
 *   - 'missing'    : not supplied. Never rendered. Code paths that need it render nothing.
 *
 * Nothing in this file may be invented. If a value is unknown, leave it 'missing'.
 */
export type Status = 'confirmed' | 'supplied' | 'missing';
export interface Fact<T = string> {
  value: T | null;
  status: Status;
  source: string;
}

const fact = <T,>(value: T | null, status: Status, source: string): Fact<T> => ({
  value,
  status,
  source,
});

export const site = {
  name: 'Saxena Skin and Cosmetic Clinic',
  shortName: 'Saxena Clinic',
  city: 'Jabalpur',
  region: 'Madhya Pradesh',
  country: 'India',
  countryCode: 'IN',

  /** Absolute origin used for canonicals, sitemap and Open Graph. Set SITE_URL in the environment. */
  url: (import.meta.env.SITE_URL as string | undefined) ?? 'https://preview.invalid',

  address: fact(
    {
      streetAddress: 'Shop No 1, Khushi Plaza, Krishna Hotel Road, Napier Town',
      addressLocality: 'Jabalpur',
      addressRegion: 'Madhya Pradesh',
      postalCode: '482002',
      addressCountry: 'IN',
    },
    'confirmed',
    'Clinic-approved for public display and structured data; confirmation received 19 Dec 2026.',
  ),

  phones: [
    fact(
      { display: '0761 245 0122', e164: '+917612450122' },
      'confirmed',
      'Clinic-approved for public display and structured data; confirmation received 19 Dec 2026.',
    ),
    fact(
      { display: '83492 55492', e164: '+918349255492' },
      'confirmed',
      'Clinic-approved for public display and structured data; confirmation received 19 Dec 2026.',
    ),
  ],

  whatsapp: fact<string>(
    null,
    'missing',
    'Pasted markdown.md — "Existing WhatsApp link was unable to load"',
  ),

  email: fact<string>(
    null,
    'missing',
    'Pasted markdown.md — "Not available in the collected notes"',
  ),

  hours: fact<string>(null, 'missing', 'Not supplied'),

  geo: fact<{ lat: number; lng: number }>(
    null,
    'missing',
    'Not supplied — never derive coordinates',
  ),

  instagram: fact(
    {
      handle: 'saxena_skin_and_cosmetic',
      url: 'https://www.instagram.com/saxena_skin_and_cosmetic?dmpr=dTVnemdmajFseDhr',
    },
    'supplied',
    'Master implementation prompt §1 (Dec 2026); handle also burned into the clinic’s own supplied reels',
  ),

  facebook: fact(
    {
      url: 'https://www.facebook.com/p/Saxena-Skin-and-Cosmetic-61585582740287/',
    },
    'supplied',
    'Master implementation prompt §1 (Dec 2026)',
  ),

  /**
   * Patient reviews (src/data/reviews.ts) are shown only while this fact can be shown.
   * Before launch the clinic must confirm publication, having checked the National Medical Commission's
   * ethical advertising and public communication guidelines (public notice dated 6 Oct 2026), which restrict
   * the use of patient testimonials and reviews. Set to 'missing' to hide every review section at once.
   */
  patientReviews: fact(
    true,
    'supplied',
    'Master implementation prompt §2–§5, §9 (Dec 2026) — awaiting clinic sign-off against NMC advertising guidelines',
  ),

  /**
   * TORO laser feature card (src/components/ToroFeature.astro). Supplied by the clinic's TORO brief (Dec 2026);
   * device name, operational status and responsible consultant are not yet confirmed, so launch builds block on it.
   */

  /**
   * Grievance Officer for personal-information questions and complaints. Required on the website by rule 5(9) of the
   * IT (Reasonable Security Practices and Procedures and SPDI) Rules, 2011 (in force until 13 May 2027), and a contact
   * person is required by rule 9 of the DPDP Rules, 2025 from 13 May 2027. TODO(clinic): name, designation, email/phone.
   * While missing, the privacy policy directs requests to the clinic's published address and telephone; launch blocks.
   */
  grievanceOfficer: fact<{
    name: string;
    designation: string;
    email?: string;
    phone?: string;
  }>(
    null,
    'missing',
    'Not supplied — needed before launch',
  ),

  toroFeature: fact(
    true,
    'supplied',
    'TORO implementation brief (Dec 2026) — confirm device, status and service before launch',
  ),

  /**
   * The clinic's TORO promotional video. Kept OFF until the clinic confirms in writing that it may be published on the
   * website: it shows identifiable people, patient-treatment footage, a before/after inset and on-screen marketing claims
   * ("First Time in Central India", "Without any Side Effects"…) that the site must not repeat. To enable: confirm, copy the
   * original file into public/media/toro/ (see src/data/toro.ts) and set this to 'confirmed'.
   */
  toroVideo: fact(
    true,
    'missing',
    'Awaiting clinic confirmation of consent and permission to publish (TORO brief checklist items 8–9)',
  ),
} as const;

/** Preview builds are noindexed and may show 'supplied' facts. Launch builds require everything rendered to be confirmed. */
export const isLaunch =
  (import.meta.env.PUBLIC_SITE_MODE as string | undefined) === 'launch';

/** A fact can be rendered if it is confirmed, or supplied while in preview. Missing facts never render. */
export function canShow<T>(f: Fact<T>): f is Fact<T> & { value: T } {
  if (f.value === null || f.status === 'missing') return false;
  return f.status === 'confirmed' || !isLaunch;
}

/** The same rule for a bare status (doctor credentials, profiles): confirmed, or supplied while in preview. */
export const canShowStatus = (s: Status): boolean =>
  s === 'confirmed' || (s === 'supplied' && !isLaunch);

/**
 * WhatsApp actions only ever use a confirmed number. Phone numbers are click-to-call whenever they are shown
 * (client instruction, 22 Nov 2026); they still count as unconfirmed for the launch check until set to 'confirmed'.
 */
export const canLink = <T,>(f: Fact<T>): boolean =>
  f.value !== null && f.status === 'confirmed';

export const integrations = {
  ga4Id: (import.meta.env.PUBLIC_GA4_ID as string | undefined) || null,
  gscVerification: (import.meta.env.PUBLIC_GSC_VERIFICATION as string | undefined) || null,
};

export const mapsDirectionsUrl = (): string | null => {
  if (!canShow(site.address)) return null;

  const a = site.address.value;

  const q = `${site.name}, ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`;

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
};
