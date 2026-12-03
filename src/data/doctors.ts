import type { Status } from '../config/site';
import type { Platform } from '../lib/socialIcons';

/**
 * Consultant profiles — the single source for every doctor fact on the site (cards, profiles, film, metadata,
 * structured data). Every statement traces to a client source: the original brief (reference-assets/Pasted text.txt,
 * Pasted markdown.md, MASTER-BRIEF.md) or, for credentials, social profiles and designations, the
 * December 2026 master implementation prompt and Reviews_Of_Doctors.pdf. Nothing is invented.
 *
 * `credentials` render when their status is 'confirmed', or 'supplied' in preview builds (see canShowStatus).
 * `heldAreas` depend on equipment or techniques the clinic has not yet confirmed; they are NOT rendered.
 * Patient reviews live in src/data/reviews.ts, keyed by doctor slug.
 */
export interface SocialLink {
  platform: Platform;
  url: string;
  /** Visible button text. */
  label: string;
}

export interface Credentials {
  /** Qualification exactly as supplied. null = supplied wording held back until the clinic confirms it. */
  qualification: string | null;
  /** Short form shown beside the designation. */
  postNominals?: string;
  /** Only where supplied. */
  specialisation?: string;
  /** College / institution of study, exactly as supplied. Empty when none was supplied — never guessed. */
  education: { label?: string; award: string; institution: string; period?: string }[];
  experienceYears: number;
  /** How the experience figure is described, e.g. "years of experience". */
  experienceLabel: string;
  status: Status;
  source: string;
}

export interface Doctor {
  slug: string;
  name: string;
  honorific: 'Dr.';
  role: string;
  discipline: string;
  initials: string;
  summary: string[];
  focusAreas: string[];
  heldAreas: string[];
  credentials: Credentials;
  /** Items awaiting clinic confirmation, kept out of the page. Listed in the launch report. */
  toConfirm?: string[];
  socials: SocialLink[];
  /** Where visitors can read further reviews (shown under the review section). */
  moreReviews: SocialLink[];
  academic?: { title: string; institution: string; period: string; source: string };
  writing?: { heading: string; paragraphs: string[]; links: SocialLink[]; source: string };
  /** Soft rose accent requested by the clinic owner for Dr. Amita Saxena's and Dr. Jigisha Chhangani's profiles. */
  accent?: 'rose';
  relatedPages: string[];
  schemaSpecialty?: 'Dermatology' | 'Gynecologic';
  photo: string | null;              // approved photograph path, or null
  photoFocus?: string;               // CSS object-position for that photo, only where the default crop misses the face
  /** Whole-profile approval by the clinic. Physician structured data is emitted when confirmed (or supplied, in preview). */
  profileStatus: Status;
  metaTitle: string;
  metaDescription: string;
}

const DEC26 = 'Master implementation prompt and Reviews_Of_Doctors.pdf (Dec 2026)';

export const doctors: Doctor[] = [
  {
    slug: 'dr-rajeev-saxena',
    name: 'Rajeev Saxena',
    honorific: 'Dr.',
    role: 'Senior Consultant Dermatologist',
    discipline: 'Dermatology',
    initials: 'RS',
    summary: [
      'Dr. Rajeev Saxena is the senior consultant dermatologist at Saxena Skin and Cosmetic Clinic and the most experienced dermatologist in the clinic’s team, with more than 35 years of dermatological experience.',
      'His practice centres on clinical and medical dermatology — the diagnosis and long-term management of complex and chronic skin conditions, including psoriasis, vitiligo, pigmentation disorders and acne.',
    ],
    focusAreas: [
      'Clinical and medical dermatology',
      'Diagnosis and management of complex skin disorders',
      'Psoriasis and other chronic inflammatory skin conditions',
      'Vitiligo and pigmentation disorders',
      'Acne and common dermatological conditions',
    ],
    heldAreas: [],
    credentials: {
      qualification: 'DVD',
      postNominals: 'DVD',
      education: [{ award: 'DVD', institution: 'Armed Forces Medical College (AFMC)' }],
      experienceYears: 35,
      experienceLabel: 'years of dermatological experience',
      status: 'supplied',
      source: `${DEC26}. DVD kept as supplied (not expanded). Experience corrected from 40+ to 35+.`,
    },
    socials: [
      { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/rajeevsaxena1431?fqnt=M295MWhheXdsOG82' },
      { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/p/Saxena-cosmetic-and-laser-clinic-100064526833886/' },
      { platform: 'justdial', label: 'Justdial', url: 'https://www.justdial.com/Jabalpur/Dr-Rajeev-Saxena-Saxena-Cosmetic-Clinic-Near-Bhanwartal-Garden-Napier-Town-Jabalpur/9999PX761-X761-140205105005-C8T5_BZDET' },
      { platform: 'google', label: 'Google Reviews', url: 'https://www.google.com/maps/place/Dr+Rajeev+Saxena/@23.1634052,79.8948583,14z/' },
    ],
    moreReviews: [
      { platform: 'google', label: 'More reviews on Google', url: 'https://www.google.com/maps/place/Dr+Rajeev+Saxena/@23.1634052,79.8948583,14z/' },
      { platform: 'justdial', label: 'More reviews on Justdial', url: 'https://www.justdial.com/Jabalpur/Dr-Rajeev-Saxena-Saxena-Cosmetic-Clinic-Near-Bhanwartal-Garden-Napier-Town-Jabalpur/9999PX761-X761-140205105005-C8T5_BZDET' },
    ],
    relatedPages: ['/dermatology/', '/dermatology/psoriasis/', '/dermatology/vitiligo/', '/dermatology/melasma-pigmentation/', '/dermatology/acne/', '/dermatology/eczema/'],
    schemaSpecialty: 'Dermatology',
    photo: '/media/doctors/dr-rajeev-saxena.webp',
    profileStatus: 'supplied',
    metaTitle: 'Dr. Rajeev Saxena — Senior Consultant Dermatologist, Jabalpur',
    metaDescription: 'Dr. Rajeev Saxena, DVD (AFMC), senior consultant dermatologist in Jabalpur with more than 35 years of dermatological experience in clinical dermatology.',
  },
  {
    slug: 'dr-akshay-saxena',
    name: 'Akshay Saxena',
    honorific: 'Dr.',
    role: 'Consultant Dermatologist — Clinical and Laser Dermatology',
    discipline: 'Dermatology & lasers',
    initials: 'AS',
    summary: [
      'Dr. Akshay Saxena is a consultant dermatologist whose practice spans two areas: clinical dermatology and laser dermatology.',
      'He leads the clinic’s laser work, including fractional CO2 laser treatment using Italian DEKA technology, offered for selected concerns such as acne scars, stretch marks and post-traumatic injury scars following specialist assessment.',
    ],
    focusAreas: [
      'Clinical dermatology',
      'Laser dermatology',
      'Fractional CO2 laser treatment',
      'Acne scar management',
      'Pigmentation and skin rejuvenation',
      'Laser hair reduction',
      'Cosmetic dermatology',
    ],
    heldAreas: ['Q-switched Nd:YAG laser', 'Pico laser treatments', 'Regenerative and injectable treatments', 'Advanced dermatological procedures (scope to be defined)'],
    credentials: {
      qualification: 'Doctor of Medicine (MD in Dermatology) and MBBS',
      postNominals: 'MD (Dermatology), MBBS',
      specialisation: 'Dermatology',
      education: [],
      experienceYears: 6,
      experienceLabel: 'years of experience',
      status: 'supplied',
      source: `${DEC26}. No college supplied — none shown.`,
    },
    socials: [
      { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/akshaysaxena8?knvt=MXdxaHJiZ2tpa3Mz' },
      { platform: 'justdial', label: 'Justdial reviews', url: 'https://www.justdial.com/Jabalpur/Dr-Akshay-Saxena-Near-Krishna-Hotel-Napier-Town/9999PX761-X761-240506202105-F4Z1_BZDET' },
    ],
    moreReviews: [
      { platform: 'justdial', label: 'More reviews on Justdial', url: 'https://www.justdial.com/Jabalpur/Dr-Akshay-Saxena-Near-Krishna-Hotel-Napier-Town/9999PX761-X761-240506202105-F4Z1_BZDET' },
    ],
    relatedPages: ['/laser-treatments/', '/laser-treatments/fractional-co2-laser/', '/dermatology/acne-scars/', '/laser-treatments/laser-hair-reduction/', '/cosmetic-dermatology/'],
    schemaSpecialty: 'Dermatology',
    photo: '/media/doctors/dr-akshay-saxena.webp',
    profileStatus: 'supplied',
    metaTitle: 'Dr. Akshay Saxena — Clinical & Laser Dermatology, Jabalpur',
    metaDescription: 'Dr. Akshay Saxena, MD (Dermatology), Jabalpur dermatologist with 6+ years of experience in clinical and laser dermatology, including DEKA fractional CO2 laser.',
  },
  {
    slug: 'dr-nischay-saxena',
    name: 'Nischay Saxena',
    honorific: 'Dr.',
    role: 'Dermatologist — Hair Transplantation and Hair Restoration',
    discipline: 'Hair restoration',
    initials: 'NS',
    summary: [
      'Dr. Nischay Saxena is a dermatologist whose practice focuses on hair restoration and hair transplantation, leading the clinic’s Hair Clinic.',
      'His work covers the evaluation of hair loss in men and women, medical management of hair and scalp disorders, and assessment and planning for hair transplantation.',
    ],
    focusAreas: [
      'Hair loss evaluation',
      'Male pattern and female pattern hair loss',
      'Medical management of hair and scalp disorders',
      'Hair transplantation and hair restoration',
      'Pre-transplant evaluation and post-transplant care',
      'PRP for hair restoration',
    ],
    heldAreas: ['FUE technique (mention only if confirmed)', 'Specific surgical techniques and qualifications'],
    credentials: {
      qualification: 'Doctor of Medicine (MD)',
      postNominals: 'MD',
      specialisation: 'Dermatology',
      education: [{ award: 'Doctor of Medicine (MD)', institution: 'Sri Aurobindo Institute of Medical Sciences (SAIMS), Indore, India' }],
      experienceYears: 4,
      experienceLabel: 'years of experience',
      status: 'supplied',
      source: `${DEC26}. The PDF also spells the name “Nishcay”; the site keeps “Nischay”, as in his own Instagram and Facebook addresses.`,
    },
    socials: [
      { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/nischaysaxena?dmpr=eWQ1NmJ3OHZkaTh1' },
      { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/nischay.saxena/' },
      { platform: 'justdial', label: 'Justdial', url: 'https://www.justdial.com/Jabalpur/Saxena-Skin-and-Cosmetic-Clinic-Dr-Nischay-Saxena-Opposite-Bhanwartal-Garden-Napier-Town-Jabalpur/9999PX761-X761-110712174654-G8U3_BZDET' },
    ],
    moreReviews: [
      { platform: 'justdial', label: 'More reviews on Justdial', url: 'https://www.justdial.com/Jabalpur/Saxena-Skin-and-Cosmetic-Clinic-Dr-Nischay-Saxena-Opposite-Bhanwartal-Garden-Napier-Town-Jabalpur/9999PX761-X761-110712174654-G8U3_BZDET' },
    ],
    relatedPages: ['/hair-clinic/', '/hair-clinic/hair-transplantation/', '/hair-clinic/hair-loss/', '/hair-clinic/prp-hair-treatment/'],
    schemaSpecialty: 'Dermatology',
    photo: '/media/doctors/dr-nischay-saxena.webp',
    profileStatus: 'supplied',
    metaTitle: 'Dr. Nischay Saxena — Hair Transplant & Hair Restoration, Jabalpur',
    metaDescription: 'Dr. Nischay Saxena, MD, dermatologist leading hair restoration and hair transplantation in Jabalpur: hair loss evaluation, treatment and transplant planning.',
  },
  {
    slug: 'dr-amita-saxena',
    name: 'Amita Saxena',
    honorific: 'Dr.',
    role: 'Cosmetic Gynaecologist & Sexual Wellness Doctor',
    discipline: 'Cosmetic gynaecology & sexual wellness',
    initials: 'AS',
    summary: [
      'Dr. Amita Saxena is a cosmetic gynaecologist and sexual wellness doctor, leading the clinic’s women’s health services.',
      'Her consultations cover general gynaecology, menstrual health, menopause-related concerns, intimate health, sexual wellness and cosmetic gynaecology, offered with privacy and sensitivity.',
    ],
    focusAreas: [
      'General gynaecological consultations',
      'Women’s health and menstrual health',
      'Menopause-related concerns',
      'Intimate health',
      'Sexual wellness',
      'Cosmetic gynaecology',
    ],
    heldAreas: ['Vaginal rejuvenation (only if offered)', 'PRP and regenerative gynaecological therapies', 'Injectable and aesthetic therapies'],
    credentials: {
      qualification: 'Diploma in Gynaecology and Obstetrics (DGO)',
      postNominals: 'DGO',
      specialisation: 'Gynaecology and Obstetrics',
      education: [{ award: 'Diploma in Gynaecology and Obstetrics (DGO)', institution: 'Netaji Subhash Chandra Bose Medical College, Jabalpur, Madhya Pradesh' }],
      experienceYears: 25,
      experienceLabel: 'years of experience',
      status: 'supplied',
      source: `${DEC26}. Replaces the earlier unrendered note “27+ years at Marble City Hospital; 15–20 years in cosmetic gynaecology”, which conflicts with 25+.`,
    },
    socials: [
      { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/dr.amitasaxena/?hl=en' },
      { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/amita.saxena3/' },
      { platform: 'justdial', label: 'Patient reviews — Justdial', url: 'https://www.justdial.com/Jabalpur/Dr-Amita-Saxena-Saxena-Sexcual-Wellness-Asthetic-and-Advanced-Gynec-Cente-Near-Bhawartal-Garden-Napier-Town-Jabalpur/9999PX761-X761-140301060011-Z6Q1_BZDET' },
    ],
    moreReviews: [
      { platform: 'justdial', label: 'View more reviews on Justdial', url: 'https://www.justdial.com/Jabalpur/Dr-Amita-Saxena-Saxena-Sexcual-Wellness-Asthetic-and-Advanced-Gynec-Cente-Near-Bhawartal-Garden-Napier-Town-Jabalpur/9999PX761-X761-140301060011-Z6Q1_BZDET' },
    ],
    accent: 'rose',
    relatedPages: ['/gynaecology/', '/cosmetic-gynaecology/'],
    schemaSpecialty: 'Gynecologic',
    photo: '/media/doctors/Dr.%20Amita%20Saxena.jpg',            // supplied portrait (filename kept exactly as supplied)
    profileStatus: 'supplied',
    metaTitle: 'Dr. Amita Saxena — Cosmetic Gynaecologist & Sexual Wellness Doctor, Jabalpur',
    metaDescription: 'Dr. Amita Saxena, DGO, cosmetic gynaecologist & sexual wellness doctor in Jabalpur with 25+ years of experience in gynaecology and intimate health.',
  },
  {
    slug: 'dr-jigisha-chhangani',
    name: 'Jigisha Chhangani',
    honorific: 'Dr.',
    role: 'Oral & Maxillofacial Surgeon',
    discipline: 'Oral & maxillofacial surgery',
    initials: 'JC',
    summary: [
      'Dr. Jigisha Chhangani is an oral & maxillofacial surgeon, leading the clinic’s facial surgery and facial aesthetics services.',
      'Her consultations focus on the structure and proportions of the face — evaluating facial asymmetry, facial deformities and the effects of facial trauma, and advising on surgical and, where appropriate, non-surgical approaches.',
    ],
    focusAreas: [
      'Oral & maxillofacial surgery consultations',
      'Facial deformity and asymmetry evaluation',
      'Facial trauma and reconstruction',
      'Facial harmony and proportions',
      'Surgical facial aesthetics',
    ],
    heldAreas: ['Facial contouring (scope to confirm)', 'Non-surgical facial aesthetic procedures (only where offered)'],
    credentials: {
      qualification: null,
      specialisation: 'Oral & Maxillofacial Surgery',
      education: [
        { label: 'Master’s degree', award: 'Oral and Maxillofacial Surgery residency programme', institution: 'Chhattisgarh Dental College & Research Institute (CDCRI), India', period: 'October 2021 – October 2024' },
        { label: 'Bachelor’s degree', award: 'Bachelor of Dental Surgery', institution: 'Swargiya Dadasaheb Kalmegh Smruti Dental College & Hospital, Nagpur', period: 'August 2014 – August 2019' },
      ],
      experienceYears: 4,
      experienceLabel: 'years of experience',
      status: 'supplied',
      source: DEC26,
    },
    toConfirm: ['Qualification supplied as “DS”; the clinic signboard reads “M.D.S. — Oral & Maxillofacial Surgery”. Neither is shown until the clinic confirms the exact credential.'],
    socials: [
      { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/asurgeonwithapen' },
      { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/jigisha-chhangani-75060b233/' },
      { platform: 'threads', label: 'Threads', url: 'https://www.threads.com/@asurgeonwithapen' },
      { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/jigisha.chhangani/' },
      { platform: 'email', label: 'Email Dr. Jigisha', url: 'mailto:dr.jigishachhangani@gmail.com' },
    ],
    moreReviews: [],
    academic: { title: 'Senior Lecturer', institution: 'Hitkarini Dental College & Hospital, Jabalpur, India', period: 'February 2025 – present', source: DEC26 },
    writing: {
      heading: 'Medical & Dental Writing',
      paragraphs: [
        'Alongside her clinical and teaching work, Dr. Jigisha Chhangani writes medical and dental content, with seven years of experience as a medical and dental content writer.',
        'She writes well-researched medical and dental blogs and articles, including SEO-focused dental blogs and articles written from the perspective of an oral & maxillofacial surgeon.',
      ],
      links: [
        { platform: 'fiverr', label: 'Writing portfolio — medical & dental articles', url: 'https://www.fiverr.com/dentistwithapen/write-unique-and-well-research-medical-and-dental-blogs-and-articles' },
        { platform: 'fiverr', label: 'Writing portfolio — SEO dental blogs', url: 'https://www.fiverr.com/dentistwithapen/well-researched-blogs-on-dentistry-by-a-dentist' },
        { platform: 'wordpress', label: 'WordPress articles', url: 'https://jigishachhangani.wordpress.com/author/jigishachhangani/page/2/' },
      ],
      source: DEC26,
    },
    accent: 'rose',
    relatedPages: ['/cranio-maxillofacial-surgery/', '/facial-aesthetics/'],
    photo: '/media/doctors/Dr.%20Jgiisha%20Chhangani.jpg',            // supplied portrait (filename kept exactly as supplied)
    photoFocus: 'center 52%',          // full-length outdoor shot: keep her face in frame
    profileStatus: 'supplied',
    metaTitle: 'Dr. Jigisha Chhangani — Oral & Maxillofacial Surgeon, Jabalpur',
    metaDescription: 'Dr. Jigisha Chhangani, oral & maxillofacial surgeon in Jabalpur, for facial asymmetry, facial trauma and aesthetic assessment; also a medical & dental writer.',
  },
];

export const doctorBySlug = (slug: string) => doctors.find((d) => d.slug === slug);
export const fullName = (d: Doctor) => `${d.honorific} ${d.name}`;
/** “Dr. Amita Saxena, DGO” — the name with supplied post-nominals, for metadata and alt text. */
export const nameWithPostNominals = (d: Doctor) => (d.credentials.postNominals ? `${fullName(d)}, ${d.credentials.postNominals}` : fullName(d));
