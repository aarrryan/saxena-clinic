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
  // ---- Supplied by the clinic (Patient Education articles document, Nov 2026). Text kept verbatim. ----
  {
    slug: "can-vitiligo-be-treated",
    title: "Can Vitiligo Be Treated?",
    metaTitle: "Can Vitiligo Be Treated? Vitiligo Treatment | Saxena Clinic",
    metaDescription: "Vitiligo treatment options explained by Dr. Rajeev Saxena: creams, phototherapy, laser, surgery and camouflage. Saxena Skin and Cosmetic Clinic, Jabalpur.",
    category: "Dermatology", status: 'published', author: "dr-rajeev-saxena",
    summary: "Treatment options for vitiligo, and why the right approach differs from patient to patient.",
    body: [
      {"heading": "Introduction"},
      {"paragraphs": ["Yes, vitiligo can be treated. Vitiligo is a skin condition in which the skin loses its natural colour, resulting in white patches appearing on different parts of the body."]},
      {"paragraphs": ["Although there is no guaranteed permanent cure, several treatment options can help restore pigmentation, control the spread of patches and improve the appearance of affected skin."]},
      {"heading": "Available Treatment Options"},
      {"list": ["**Medicated Creams:** Dermatologists may prescribe topical medications to help restore skin pigmentation.", "**Phototherapy:** Controlled ultraviolet light treatment, particularly narrowband UVB, can help stimulate repigmentation.", "**Laser Treatment:** Targeted light or excimer laser treatment may help with certain localised vitiligo patches.", "**Surgical Treatment:** Selected patients with stable vitiligo may benefit from specialised skin grafting or cellular transplantation procedures.", "**Skin Camouflage:** Special cosmetic products can help cover white patches and even out skin appearance."], "ordered": true},
      {"heading": "Is Treatment Different for Every Patient?"},
      {"paragraphs": ["Yes. Treatment depends on the type of vitiligo, affected body areas, extent of pigmentation loss and whether the condition is spreading."]},
      {"paragraphs": ["A dermatologist examines the skin and recommends a suitable treatment plan based on the patient's individual condition."]},
      {"heading": "When Should You Consult a Dermatologist?"},
      {"paragraphs": ["If you notice new white patches, existing patches spreading or changes in skin pigmentation, consult a dermatologist for proper diagnosis and timely treatment."]},
      {"note": "**Medical note:** Treatment suitability and expected results vary between patients. A dermatologist should evaluate the condition before recommending treatment."},
    ],
    related: ["/dermatology/vitiligo/", "/dermatology/autoimmune-skin-diseases/"],
  },
  {
    slug: "is-laser-hair-reduction-permanent",
    title: "Is Laser Hair Reduction Permanent?",
    metaTitle: "Is Laser Hair Reduction Permanent? | Saxena Clinic, Jabalpur",
    metaDescription: "Dr. Akshay Saxena on laser hair reduction: long-term results, regrowth, how many sessions are needed and who it suits. Saxena Skin & Cosmetic Clinic, Jabalpur.",
    category: "Laser & Aesthetics", status: 'published', author: "dr-akshay-saxena",
    summary: "What laser hair reduction can achieve, how many sessions are needed and why results vary.",
    body: [
      {"heading": "Introduction"},
      {"paragraphs": ["Laser hair reduction provides long-term hair reduction, but it does not guarantee 100% permanent hair removal."]},
      {"paragraphs": ["The treatment uses concentrated light energy to target hair follicles and reduce their ability to produce hair. After completing the recommended sessions, most patients experience significant and long-lasting reduction in hair growth."]},
      {"heading": "Can Hair Grow Back?"},
      {"paragraphs": ["Yes. Some hair may regrow over time, but it is often finer, lighter and less noticeable. Occasional maintenance sessions may be required to maintain the results."]},
      {"heading": "How Many Sessions Are Needed?"},
      {"paragraphs": ["Multiple sessions are usually required because hair grows in different cycles."]},
      {"paragraphs": ["The number of sessions depends on several factors, including:"]},
      {"list": ["Treatment area.", "Hair type.", "Skin type.", "Individual response to treatment."]},
      {"heading": "Does It Work for Everyone?"},
      {"paragraphs": ["Results vary from person to person. Hair colour, thickness, skin tone and hormonal factors can influence the outcome."]},
      {"heading": "Important Consideration"},
      {"paragraphs": ["A dermatologist should assess the patient and recommend a suitable treatment plan based on their skin type, hair characteristics and individual requirements."]},
    ],
    related: ["/laser-treatments/laser-hair-reduction/", "/laser-treatments/"],
  },
  {
    slug: "hair-transplant-results-timeline",
    title: "How Long Does It Take to See Results After a Hair Transplant?",
    metaTitle: "Hair Transplant Results: How Long Do They Take? | Saxena Clinic",
    metaDescription: "Hair transplant results, stage by stage: from healing and shedding to new growth at 3–4 months and full results at 9–12 months. By Dr. Nischay Saxena, Jabalpur.",
    category: "Hair Transplantation", status: 'published', author: "dr-nischay-saxena",
    summary: "When new hair growth appears after a hair transplant, stage by stage.",
    body: [
      {"heading": "Introduction"},
      {"paragraphs": ["Hair transplant results develop gradually. Most patients begin to notice visible new hair growth around **3–4 months** after the procedure, but full results usually take **9–12 months**."]},
      {"heading": "Hair Growth Timeline"},
      {"subheading": "1. First 2 Weeks — Initial Healing"},
      {"paragraphs": ["The transplanted area begins healing. Some temporary redness, swelling or scabbing may occur."]},
      {"subheading": "2. 1–3 Months — Shedding Phase"},
      {"paragraphs": ["Transplanted hair commonly sheds. This is a normal part of the hair growth cycle."]},
      {"subheading": "3. 3–4 Months — Initial Growth"},
      {"paragraphs": ["New hair growth may begin to appear."]},
      {"subheading": "4. 6 Months — Visible Improvement"},
      {"paragraphs": ["Hair growth becomes more noticeable, although the hair may still be thin."]},
      {"subheading": "5. 9–12 Months — Significant Results"},
      {"paragraphs": ["Most patients see significant improvement in hair density and coverage."]},
      {"subheading": "6. 12–18 Months — Further Improvement"},
      {"paragraphs": ["Further improvement may occur, particularly in the crown area."]},
      {"heading": "Does Everyone Get Results at the Same Time?"},
      {"paragraphs": ["No. Results vary depending on individual healing, hair characteristics, the transplant technique and the patient's response to treatment."]},
      {"heading": "Important Aftercare Considerations"},
      {"paragraphs": ["Patients should follow their surgeon's aftercare instructions and attend recommended follow-up appointments."]},
    ],
    related: ["/hair-clinic/hair-transplantation/", "/hair-clinic/hair-loss/"],
  },
  {
    slug: "what-is-vaginal-rejuvenation",
    title: "What Is Vaginal Rejuvenation?",
    metaTitle: "What Is Vaginal Rejuvenation? | Saxena Clinic, Jabalpur",
    metaDescription: "Dr. Amita Saxena explains vaginal rejuvenation: the concerns it may address, treatment options and why a gynaecologist’s assessment comes first. Jabalpur.",
    category: "Gynaecology", status: 'published', author: "dr-amita-saxena",
    summary: "What vaginal rejuvenation means, the concerns it may address and the treatment options.",
    body: [
      {"heading": "Introduction"},
      {"paragraphs": ["Vaginal rejuvenation is a general term used for different medical and cosmetic procedures intended to address concerns related to the vaginal area, including vaginal comfort, tissue changes and certain functional concerns."]},
      {"paragraphs": ["These procedures may be considered for women experiencing changes related to childbirth, ageing, hormonal changes or other gynaecological conditions."]},
      {"heading": "What Concerns Can It Address?"},
      {"paragraphs": ["Depending on the procedure, vaginal rejuvenation may be discussed for:"]},
      {"list": ["Vaginal dryness or discomfort.", "Changes in vaginal tissue after childbirth.", "Certain concerns related to vaginal laxity.", "Intimate discomfort associated with hormonal changes."]},
      {"heading": "What Treatment Options Are Available?"},
      {"paragraphs": ["Treatment options vary depending on the patient's condition and may include:"]},
      {"list": ["Medical management.", "Pelvic floor therapy.", "Selected surgical procedures."]},
      {"paragraphs": ["Energy-based treatments are also marketed for vaginal rejuvenation, but their safety and effectiveness are not established for every indication."]},
      {"heading": "Is Vaginal Rejuvenation Suitable for Everyone?"},
      {"paragraphs": ["No. Every patient has different concerns and medical needs."]},
      {"paragraphs": ["A gynaecologist should assess the patient, identify the underlying cause and explain suitable treatment options, including their risks and alternatives."]},
    ],
    related: ["/cosmetic-gynaecology/", "/gynaecology/"],
  },
  {
    slug: "what-is-vaginal-botox",
    title: "What Is Vaginal Botox, and Why Is It Performed?",
    metaTitle: "What Is Vaginal Botox, and Why Is It Performed? | Saxena Clinic",
    metaDescription: "Dr. Amita Saxena on vaginal Botox: when botulinum toxin may be considered for pelvic floor conditions, how it works and how long effects last. Jabalpur.",
    category: "Gynaecology", status: 'published', author: "dr-amita-saxena",
    summary: "What vaginal Botox is, when a specialist may consider it and how long its effects last.",
    body: [
      {"heading": "Introduction"},
      {"paragraphs": ["Vaginal Botox refers to the use of botulinum toxin injections in selected muscles around the pelvic or vaginal region. It is sometimes discussed for certain pelvic floor conditions involving excessive muscle tightness or spasms."]},
      {"heading": "Why Might It Be Considered?"},
      {"paragraphs": ["A specialist may evaluate whether botulinum toxin has a role in selected cases involving:"]},
      {"list": ["Pelvic floor muscle spasms.", "Certain types of pelvic pain associated with muscle overactivity.", "Specific conditions involving difficulty relaxing pelvic floor muscles."]},
      {"heading": "How Does It Work?"},
      {"paragraphs": ["Botulinum toxin temporarily reduces muscle activity by blocking signals between nerves and muscles."]},
      {"paragraphs": ["Its effects are temporary and vary between individuals."]},
      {"heading": "Is the Procedure Suitable for Everyone?"},
      {"paragraphs": ["No. It is not a routine treatment for all vaginal or intimate health concerns."]},
      {"paragraphs": ["A qualified specialist must assess the underlying condition and discuss possible side effects, risks and alternative treatments."]},
      {"heading": "How Long Do the Results Last?"},
      {"paragraphs": ["The effects are temporary. Their duration depends on the individual, the treatment area and the clinical condition being treated."]},
    ],
    related: ["/cosmetic-gynaecology/", "/gynaecology/"],
  },
  {
    slug: "what-is-cranio-maxillofacial-surgery",
    title: "What Is Cranio-Maxillofacial Surgery?",
    metaTitle: "What Is Cranio-Maxillofacial Surgery? | Saxena Clinic, Jabalpur",
    metaDescription: "Dr. Jigisha Chhangani explains cranio-maxillofacial surgery: facial injuries, jaw problems, facial asymmetry and reconstruction, and when to consult. Jabalpur.",
    category: "Cranio-Maxillofacial Surgery", status: 'published', author: "dr-jigisha-chhangani",
    summary: "What cranio-maxillofacial surgery covers and when to consult a cranio-maxillofacial surgeon.",
    body: [
      {"heading": "Introduction"},
      {"paragraphs": ["Cranio-maxillofacial surgery is a specialised field of surgery that focuses on conditions affecting the face, jaws, mouth and facial bones."]},
      {"paragraphs": ["It includes the diagnosis and surgical management of facial injuries, congenital abnormalities, jaw-related problems and facial deformities."]},
      {"heading": "What Conditions Does It Address?"},
      {"paragraphs": ["A cranio-maxillofacial surgeon may evaluate and treat:"]},
      {"list": ["Facial bone fractures and injuries.", "Jaw deformities and alignment problems.", "Facial asymmetry.", "Congenital facial abnormalities.", "Certain conditions affecting the jaw and facial structures.", "Facial defects requiring reconstructive surgery."]},
      {"heading": "What Is Facial Reconstruction?"},
      {"paragraphs": ["Facial reconstruction involves surgical procedures intended to restore the structure and function of areas affected by injuries, congenital conditions or other medical problems."]},
      {"heading": "When Should Someone Consult a Cranio-Maxillofacial Surgeon?"},
      {"paragraphs": ["A consultation may be helpful for:"]},
      {"list": ["Facial injuries.", "Jaw alignment concerns.", "Facial asymmetry.", "Congenital facial conditions.", "Problems involving the facial bones."]},
      {"heading": "Is Surgery Necessary in Every Case?"},
      {"paragraphs": ["No. Treatment depends on the patient's condition and medical assessment."]},
      {"paragraphs": ["Some concerns may require monitoring or non-surgical management, while others may need surgery."]},
    ],
    related: ["/cranio-maxillofacial-surgery/", "/facial-aesthetics/"],
  },
  {
    slug: "what-is-facial-asymmetry",
    title: "What Is Facial Asymmetry, and Can It Be Corrected?",
    metaTitle: "Facial Asymmetry Treatment: Can It Be Corrected? | Saxena Clinic",
    metaDescription: "Facial asymmetry treatment explained by Dr. Jigisha Chhangani: common causes, when correction is possible and when surgery is not needed. Jabalpur.",
    category: "Cranio-Maxillofacial Surgery", status: 'published', author: "dr-jigisha-chhangani",
    summary: "What causes facial asymmetry, whether it can be corrected and when to see a specialist.",
    body: [
      {"heading": "Introduction"},
      {"paragraphs": ["Facial asymmetry refers to differences between the two sides of a person's face."]},
      {"paragraphs": ["It is common for faces to have some degree of natural asymmetry. However, noticeable differences in facial structure may sometimes be related to genetics, developmental conditions, injuries or jaw-related problems."]},
      {"heading": "What Causes Facial Asymmetry?"},
      {"paragraphs": ["Some common causes include:"]},
      {"list": ["Genetic and developmental factors.", "Differences in jaw growth or alignment.", "Previous facial injuries or fractures.", "Congenital facial conditions.", "Changes in facial bone structure."]},
      {"heading": "Can Facial Asymmetry Be Corrected?"},
      {"paragraphs": ["In selected cases, facial asymmetry can be improved through appropriate treatment."]},
      {"paragraphs": ["The approach depends on its underlying cause and may include:"]},
      {"list": ["Orthodontic treatment.", "Corrective jaw surgery.", "Reconstructive procedures."]},
      {"heading": "Is Surgery Always Necessary?"},
      {"paragraphs": ["No. Mild asymmetry may not require treatment."]},
      {"paragraphs": ["A specialist evaluates facial structure, jaw alignment and the patient's concerns before recommending any intervention."]},
      {"heading": "When Should Someone Consult a Specialist?"},
      {"paragraphs": ["A consultation may be helpful when facial asymmetry affects jaw function, facial balance or develops following an injury."]},
    ],
    related: ["/cranio-maxillofacial-surgery/", "/facial-aesthetics/"],
  },
  // ---- Earlier drafts (unattributed; excluded from launch builds until the clinic assigns an author) ----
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
  { category: 'Dermatology', titles: ['Understanding melasma', 'Psoriasis and modern treatment options', 'Fungal infection or eczema?'] },
  { category: 'Hair', titles: ['Causes of hair fall in men and women', 'Understanding androgenetic alopecia', 'Hair transplantation: who is a suitable candidate?', 'PRP for hair loss', 'Understanding alopecia areata'] },
  { category: 'Laser & aesthetics', titles: ['Botox versus dermal fillers', 'Chemical peels and their indications', 'Acne scar treatment options', 'Understanding skin boosters'] },
  { category: 'Women’s health & face', titles: ['Understanding cosmetic gynaecology', 'Facial aesthetics and facial harmony', 'Surgical versus non-surgical facial rejuvenation'] },
];
