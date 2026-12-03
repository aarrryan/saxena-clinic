/**
 * Patient reviews supplied by the clinic in Reviews_Of_Doctors.pdf (Dec 2026).
 *
 * Rules (master implementation prompt §2–§5, §9, §13):
 *  - Text is reproduced exactly as supplied. Only layout is normalised: PDF line breaks are joined, and backtick
 *    apostrophes (`) typed on Justdial are shown as apostrophes. Spelling, grammar, Hinglish and emoji are untouched.
 *  - `excerpt: true` where the supplied text is itself cut off ("…" / "..." mid-sentence). Missing words are never filled in.
 *  - No star ratings, review counts or "verified" labels — the source does not establish them.
 *  - A review appears on a doctor's profile only when its text names that doctor. Reviews naming two doctors appear on
 *    both profiles, marked as such. Reviews whose subject is unclear stay `unassigned` and are not shown.
 *  - Negative feedback is kept.
 *  - Every review is shown only while site.patientReviews can be shown (see src/config/site.ts).
 */
export type Placement =
  | 'profile'      // shown on the profile of every doctor in `doctors`
  | 'unassigned'   // subject unclear — not shown until the clinic confirms who it is about
  | 'held'         // subject clear, but held back for a clinic decision (see `note`)
  | 'excluded';    // about someone who is not one of the five consultants

export interface Review {
  id: string;
  /** Reviewer name as listed in the master implementation prompt (capitalisation as there; spelling as in the PDF). */
  name: string;
  /** ISO date as supplied. */
  date: string;
  text: string;
  /** The supplied text is truncated in the source document. */
  excerpt: boolean;
  /** Where the review was published. null when the PDF does not say. */
  platform: 'Justdial' | 'Google' | null;
  /** Individual review link as supplied, or null when none was supplied. */
  url: string | null;
  /** Doctors the review text names, by slug. */
  doctors: string[];
  placement: Placement;
  /** Written partly in Hinglish (Hindi in Latin script). */
  lang?: 'hi-Latn';
  /** Internal note: why it is placed where it is. Never rendered. */
  note?: string;
}

const AMITA = 'dr-amita-saxena';
const AKSHAY = 'dr-akshay-saxena';
const RAJEEV = 'dr-rajeev-saxena';
const NISCHAY = 'dr-nischay-saxena';

const amita = (id: string, name: string, text: string, code: string): Review => ({
  id, name, date: '2025-10-03', text, excerpt: false, platform: 'Justdial', url: `https://jsdl.in/RSL-${code}`, doctors: [AMITA], placement: 'profile',
});

export const reviews: Review[] = [
  /* ------------------------------------------------------------------ Dr. Amita Saxena — 18 Justdial reviews */
  amita('amita-01', 'Anamika Singh', 'I had a good experience with Dr. Amita Saxena at Saxena Sexual Wellness Clinic. The communication was clear and helpful. I found it easy to reach the clinic, which made my visit smooth. Dr. Saxena was friendly and listened to my concerns. Overall, I felt comfortable and supported during my time there.', 'XYR1796247386'),
  amita('amita-02', 'Mini Kumari', "Dr. Amita Saxena at the Saxena Sexual Wellness Clinic is truly a gem in the field of sexual health. The clinic is easily accessible, making it convenient for patients from all walks of life. I was impressed by the cleanliness and hygiene maintained throughout the facility, which adds to the overall comfort. Dr. Saxena's professionalism and empathetic approach helped me feel at ease during my visit. Highly recommended!", 'KNO1796247601'),
  amita('amita-03', 'Nilima', "Dr. Amita Saxena at Saxena Sexual Wellness Clinic provides effective medicines for various issues. Patients feel comfortable and cared for. The clinic has a friendly atmosphere, making it easy to talk about personal matters. Many people report positive results and improved well-being after treatment. Overall, it's a good place for sexual health concerns!", 'GMG1796247621'),
  amita('amita-04', 'Vikash Sharma', 'Dr. Amita Saxena at the Saxena Sexual Wellness Clinic offers exceptional care and expertise in sexual health. With a compassionate approach, she provides effective treatments tailored to individual needs. The clinic also offers subsidies, making quality healthcare accessible to all. Patients appreciate the welcoming environment and personalized attention that contribute to their well-being. Highly recommended for anyone seeking professional support in sexual wellness!', 'LWC1796247694'),
  amita('amita-05', 'Vinit Thakur', 'I had a great experience at Saxena Sexual Wellness Clinic. Dr. Amita Saxena provides high-standard care and makes you feel comfortable. The clinic is very clean, and all the equipment is sterilized, which made me feel safe during my visit. The staff is friendly and professional, ensuring you get the best treatment possible. I highly recommend this clinic for anyone seeking help!', 'LAU1796247918'),
  amita('amita-06', 'Manish Chauhan', "Dr. Amita Saxena at the Saxena Sexual Wellness Clinic is a true gem for anyone seeking professional and compassionate care. The clinic offers reasonably priced services without compromising on quality. Dr. Saxena's gentle approach made me feel comfortable discussing sensitive issues, which is often daunting. Highly recommend for anyone needing sexual health support!", 'WBV1796247952'),
  amita('amita-07', 'Lalit Kumar', 'Dr. Amita Saxena at Saxena Sexual Wellness Clinic offers gentle care and excellent treatment. She listens well and makes patients feel comfortable. The staff is friendly, and the environment is welcoming. I felt safe discussing my concerns. The treatment I received was effective and made a big difference for me. I highly recommend this clinic for anyone needing help!', 'XRX1796248276'),
  amita('amita-08', 'Sambhav Kumar', "I recently visited Dr. Amita Saxena at the Saxena Sexual Wellness Clinic, and I couldn't be more impressed. The clinic boasts effective medicines and sterilized equipment, ensuring a safe and hygienic experience. Dr. Saxena's expertise in sexual health is evident, making consultations comfortable and informative. The staff is professional and attentive, creating a welcoming environment for all patients. Highly recommend for anyone seeking quality care in sexual wellness!", 'YFJ1796248422'),
  amita('amita-09', 'Krunesh', "Dr. Amita Saxena's clinic is very well connected. The staff is friendly and helpful. They listen to your needs and give good advice. The location is easy to find, and there are good transport options nearby. I felt comfortable during my visit, and I learned a lot about wellness. I highly recommend this clinic for anyone seeking support!", 'DLM1796248424'),
  amita('amita-10', 'Caller', "Dr. Amita Saxena at Saxena Sexual Wellness Clinic offers exceptional care for sexual health issues. The clinic is well-connected and provides quick service, ensuring minimal wait times for appointments. Dr. Saxena's expertise and compassionate approach make patients feel comfortable discussing sensitive topics. With a focus on personalized treatment plans, this clinic stands out for its professionalism and dedication to patient well-being. Highly recommended for anyone seeking quality care in a welcoming environment!", 'ONY1796248468'),
  amita('amita-11', 'Maniram Bhaskar', "I visited Dr. Amita Saxena's clinic and had a great experience. The equipment was very clean and sterilized, which made me feel safe. The clinic is easy to find and access, making my visit stress-free. Dr. Saxena is friendly and helpful. I recommend this clinic for anyone looking for good care!", 'FSN1796248470'),
  amita('amita-12', 'Monika Sah', "Dr. Amita Saxena at Saxena Sexual Wellness Clinic truly stands out in the realm of sexual health. With effective treatments and a compassionate approach, she ensures every patient feels comfortable and understood. The clinic boasts quick service, making appointments efficient without compromising care quality. Whether you're seeking advice or treatment, Dr. Saxena's expertise is invaluable for achieving optimal wellness. Highly recommended!", 'GAS1796248472'),
  amita('amita-13', 'Papi Reddy', "I had a great experience at Dr. Amita Saxena's clinic. The staff is very friendly and helpful. They listen to my problems and give good advice. I felt comfortable and safe during my visit. Dr. Saxena is kind and supportive. She explains everything clearly. I recommend this clinic for anyone who needs help with their health!", 'KOV1796248712'),
  // The PDF interrupts this review mid-sentence with an internal instruction ("add these review in her amita mam's profile…");
  // that instruction is not part of the review and is left out.
  amita('amita-14', 'Kailash Ram', 'I visited Dr. Amita Saxena at Saxena Sexual Wellness Clinic. The clinic is clean and has sterilized equipment. Dr. Saxena and her team are very gentle and caring. They make sure I feel comfortable during my visit. I learned a lot about sexual wellness from them. Overall, it was a good experience, and I felt safe in their care.', 'PFH1796248715'),
  amita('amita-15', 'Veena Raj', 'I recently visited Dr. Amita Saxena at the Saxena Sexual Wellness Clinic, and I was very impressed. The medicines she prescribed were effective and really helped with my concerns. Dr. Saxena took the time to listen to me and explained everything clearly. The clinic has a friendly atmosphere, making it comfortable to discuss sensitive issues. Highly recommend!', 'UPX1796248717'),
  amita('amita-16', 'Misha Bharti', "I had a positive experience at Dr. Amita Saxena's clinic. The services offered were reasonably priced, making quality care accessible. Dr. Saxena was attentive and professional, ensuring I felt comfortable throughout my visit. The clinic's welcoming environment contributed to an overall satisfying experience focused on wellness and understanding.", 'SXL1796248719'),
  amita('amita-17', 'Pranit Raj', "Dr. Amita Saxena's clinic is very good! The location is easy to find and well connected. I had no trouble getting there. The staff are friendly and helpful, making me feel comfortable. Dr. Saxena is nice and listens well. I felt better after my visit. I recommend this clinic for anyone who needs help with wellness!", 'DDC1796248721'),
  amita('amita-18', 'Suraj Kumar', 'I recently visited Dr. Amita Saxena at the Saxena Sexual Wellness Clinic, and I must say, it was a great experience. The clinic is exceptionally clean and hygienic, which is crucial for such sensitive consultations. Dr. Saxena is very professional and approachable, making me feel comfortable discussing my concerns. I highly recommend her for anyone seeking expert advice in this field!', 'SYZ1796248724'),

  /* ------------------------------------------------------------------ Dr. Akshay Saxena — supplied under his name */
  { id: 'akshay-01', name: 'Deepshikha Paharia', date: '2026-04-15', excerpt: true, platform: 'Justdial', url: 'https://jsdl.in/RSL-YVQ1796278843', doctors: [AKSHAY], placement: 'profile',
    text: 'I had a great experience with Dr. Akshay Saxena near Krishna Hotel in Napier Town. He is very knowledgeable and listens carefully to his patients. The medicines he prescribed worked effectively for my' },
  // In the PDF this review is split by an unrelated block; the two parts are rejoined (source link confirms the pairing).
  { id: 'akshay-02', name: 'Abhishek Daharwal', date: '2026-04-03', excerpt: true, platform: 'Justdial', url: 'https://jsdl.in/RSL-JXA1796278911', doctors: [AKSHAY], placement: 'profile',
    text: "My experience at Dr. Akshay Saxena's clinic near Krishna Hotel was exceptional. The high standard of care was evident, with thorough examinations and personalized treatment plans. Communication was cl" },
  { id: 'akshay-03', name: 'Vandana', date: '2026-05-18', excerpt: true, platform: 'Justdial', url: 'https://jsdl.in/RSL-VCX1796278936', doctors: [AKSHAY], placement: 'profile',
    text: 'I had a painful foot corn for 3 years. I visited the doctor Akshay Saxena for foot corn removal treatment. The procedure was smooth and the doctor explained everything clearly. The staff was helpful a' },
  { id: 'akshay-04', name: 'Sachin', date: '2026-03-26', excerpt: false, platform: 'Justdial', url: 'https://jsdl.in/RSL-JKF1796278987', doctors: [AKSHAY], placement: 'profile',
    text: 'Nice and super treatment in jabalpur', note: 'Supplied under Dr. Akshay Saxena’s reviews; the text itself names no doctor.' },
  { id: 'akshay-05', name: 'Noorul Hasan', date: '2026-11-27', excerpt: false, platform: 'Google', url: 'https://maps.app.goo.gl/W7HzQFfp7cD4be4K9', doctors: [AKSHAY], placement: 'profile', lang: 'hi-Latn',
    text: 'Dr Akshay sir is the best dr hair treatment is very good bhut dr se check up karwa Aram nhi mile Saxena sir se bhut accha result mile thanks you sir and all team all staff' },

  /* ------------------------------------------------------------------ Supplied under Dr. Rajeev Saxena — attributed by the doctor each text names */
  { id: 'rajeev-01', name: 'Abhinay Jain', date: '2024-08-02', excerpt: false, platform: 'Justdial', url: 'https://jsdl.in/RSL-IYA1796281759', doctors: [RAJEEV], placement: 'held',
    text: 'Dr. Rajeev Saxena is an excellent physiotherapist. His clinic is clean & hygienic, and he provides top-notch care to his patients. I highly recommend him for any physiotherapy needs!',
    note: 'Names Dr. Rajeev Saxena but describes him as a physiotherapist and recommends him for physiotherapy. Held until the clinic confirms it should be published.' },
  // Split in the PDF by the credentials block; rejoined ("well-" / "sterilised").
  { id: 'rajeev-02', name: 'Pavan Agarwal', date: '2026-03-25', excerpt: false, platform: 'Justdial', url: 'https://jsdl.in/RSL-SPK1796280163', doctors: [RAJEEV], placement: 'profile',
    text: 'I had an excellent experience at Saxena Cosmetic Clinic with Dr. Rajeev Saxena. The professional counselling provided was thorough and reassuring, making me feel comfortable throughout the process. The clinic is impeccably clean and hygienic, which speaks volumes about their commitment to safety. All equipment is well-sterilised, and the supervision during procedures was commendable. Highly recommend!' },
  { id: 'rajeev-03', name: 'Rajeev Paliya', date: '2026-08-17', excerpt: false, platform: 'Justdial', url: 'https://jsdl.in/RSL-ELY1796280199', doctors: [RAJEEV], placement: 'profile',
    text: "Dr. Rajeev Saxena's clinic is very clean and hygienic. The staff keeps everything tidy, which makes you feel safe. All the equipment is sterilised, so you know it's safe for use. The clinic is also well connected, making it easy to visit. Overall, I had an excellent experience and would highly recommend this place for cosmetic treatments!" },
  { id: 'rajeev-04', name: 'Dhananjay Patel', date: '2026-05-12', excerpt: false, platform: null, url: null, doctors: [AKSHAY], placement: 'profile',
    text: "Visited for acne and pigmentation treatment. Dr Akshay guided me very well and the results are visible. Dr Akshay is very approachable and explains things in a simple way.. I'm so happy with results, and staff is so coperative...",
    note: 'Listed under Dr. Rajeev Saxena in the PDF but names Dr. Akshay — shown on Dr. Akshay Saxena’s profile. No source link supplied.' },
  { id: 'rajeev-05', name: 'Sudesh Sahu', date: '2026-05-22', excerpt: true, platform: null, url: null, doctors: [AKSHAY], placement: 'profile',
    text: '☺️👍🏻Visited for pigmentation treatment dr Akshay saxena guided My very well and the result are visible.staff is also 👍🏻cooperative',
    note: 'Names Dr. Akshay — shown on his profile. Ends with "…" in the PDF. No source link supplied.' },
  { id: 'rajeev-06', name: 'Deepshikha Sahu', date: '2024-07-19', excerpt: false, platform: null, url: null, doctors: [RAJEEV], placement: 'profile', lang: 'hi-Latn',
    text: "Me Dr Rajeev saxena se continue 1 year se treatment le rhi hu mjhe vitiligo tha or ab mjhe kafi Aram hogya h mne therapy bhi li or uske results bhtt he bdhiya mile infct abhi bhi treatment he chl he rha h I'm very satisfied for this .",
    note: 'No source link supplied.' },
  { id: 'rajeev-07', name: 'Mohit Vishwakarma', date: '2026-11-12', excerpt: false, platform: 'Google', url: 'https://maps.app.goo.gl/ovCpCKVfiyhpyhd98', doctors: [AKSHAY], placement: 'profile', lang: 'hi-Latn',
    text: 'Nice to meet you sir Dr akshay sir is best hair dr bhut accha result mile thanku so much',
    note: 'Listed under Dr. Rajeev Saxena in the PDF but names Dr. Akshay — shown on Dr. Akshay Saxena’s profile.' },
  { id: 'rajeev-08', name: 'Prof. Dr. Ravi Mohan', date: '2026-04-12', excerpt: false, platform: 'Google', url: 'https://maps.app.goo.gl/2nTTf1rnee4vsWor9', doctors: [RAJEEV, AKSHAY], placement: 'profile',
    text: 'I had a wonderful experience at Dr. Rajeev Saxena’s clinic. The level of care, professionalism, and attention given to patients is truly commendable. Dr. Rajeev Saxena is highly experienced and reassuring, which immediately builds confidence. A special thanks to Dr. Akshay Saxena for his excellent guidance and treatment — my problem has completely healed, and I’m genuinely grateful for his support and expertise. I would also like to appreciate the entire supporting staff, especially Mrs. Naidu, for being so kind, cooperative, and attentive throughout my visit. Their warm and organized approach makes the whole experience very comfortable. Highly recommended clinic for anyone looking for reliable and compassionate healthcare. Thank you once again!',
    note: 'Names both Dr. Rajeev Saxena and Dr. Akshay Saxena — shown on both profiles, marked as mentioning both.' },
  { id: 'rajeev-09', name: 'Aman Ansari', date: '2026-04-30', excerpt: false, platform: 'Google', url: 'https://maps.app.goo.gl/FSH1fZNuCoZ8HtMV9', doctors: [], placement: 'unassigned', lang: 'hi-Latn',
    text: 'Dr Saxena ki clinic mai mujhhe jo aaram mila wonpoore jabalpur mai kahi nahi mila ,bahut kam dawaiyon mai bahut achchha ilaj,mai unhe dil se shukriya karta hoon.',
    note: '“Dr Saxena” could be any of four consultants. Unassigned until the clinic confirms.' },
  { id: 'rajeev-10', name: 'Arti Saxena', date: '2024-12-22', excerpt: true, platform: null, url: null, doctors: [], placement: 'unassigned', lang: 'hi-Latn',
    text: 'Me 5 month se continue arrhi hu Dr sahab k pas mujhe 80% aram ho chuka h mujhe vitiligo tha or ab me puri trh se thek ho chuki hu me dhnywad krti hu Drs ka jinhone mjhe shi diagnose kiya or Mera treatment itna badhiya Kiya thnku Dr🙏',
    note: 'Refers to “Dr sahab” / “Drs” without a name. Unassigned until the clinic confirms. Also contains an outcome percentage. No source link supplied.' },
  { id: 'rajeev-11', name: 'Raghuvanshi Riya', date: '2026-09-21', excerpt: false, platform: 'Google', url: 'https://maps.app.goo.gl/TKbBt2HuQLvyCqWn9', doctors: [RAJEEV], placement: 'profile', lang: 'hi-Latn',
    text: "First time mene kisi doctor me trust kar ke rajeev saxena ko dikhayi thi bhot hi ganda result tha lekin itne paise kharch karne ke bad bhi koi acha result nhi aaya yaha sirf paisa barbaad hai or kuch nahi Apne personal experience se bol rhi don't trust and visit sirf paisa barbaad honge or kuch nahi nhi",
    note: 'Negative review about Dr. Rajeev Saxena — kept, unedited.' },

  /* ------------------------------------------------------------------ Supplied under Dr. Nischay Saxena — attributed by the doctor each text names */
  { id: 'nischay-01', name: 'Sachin', date: '2026-03-31', excerpt: true, platform: 'Justdial', url: 'https://jsdl.in/RSL-GMV1796281603', doctors: [NISCHAY], placement: 'profile',
    text: "Saxena Skin and Cosmetic Clinic, led by Dr. Nischay Saxena, is a gem in Jabalpur! The clinic is well connected and easily accessible, making visits hassle-free. Dr. Saxena's expertise in skin and cosm" },
  { id: 'nischay-02', name: 'Fiza Naaz', date: '2025-09-30', excerpt: true, platform: 'Justdial', url: 'https://jsdl.in/RSL-CDA1796281640', doctors: [RAJEEV], placement: 'profile',
    text: "I recently visited Dr. Rajeev Saxena, and I couldn't be more impressed! His clinic boasts top-notch sterilized equipment, ensuring a safe environment for all patients. Dr. Saxena's expertise as both a",
    note: 'Listed under Dr. Nischay Saxena in the PDF but names Dr. Rajeev Saxena — shown on his profile.' },
  { id: 'nischay-03', name: 'Sanjeev', date: '2015-06-17', excerpt: true, platform: 'Justdial', url: 'https://jsdl.in/RSL-QUP1796281888', doctors: [], placement: 'unassigned',
    text: 'Excellent doctor, I had a very serious skin problem and I tried many doctors in Jabalpur but I got treated properly here only. A very skilled and a nice doctor and I recommend anybody suffering from s',
    note: 'Names no doctor. Unassigned until the clinic confirms.' },
  { id: 'nischay-04', name: 'Priya Srivastava', date: '2024-12-18', excerpt: true, platform: 'Justdial', url: 'https://jsdl.in/RSL-BZW1796281844', doctors: [], placement: 'excluded', lang: 'hi-Latn',
    text: 'Maine Dr shabina hasmi mam se laser treatment lia and she was very polite and cooperative. She give me instructions about post laser care . It was my first sitting so i was affraid but she makes me co',
    note: 'About “Dr shabina hasmi”, who is not one of the five consultants on this site. Not shown.' },
];

/** Reviews shown on a doctor's profile, newest first (stable for equal dates). */
export const reviewsFor = (slug: string): Review[] =>
  reviews
    .filter((r) => r.placement === 'profile' && r.doctors.includes(slug))
    .map((r, i) => ({ r, i }))
    .sort((a, b) => b.r.date.localeCompare(a.r.date) || a.i - b.i)
    .map(({ r }) => r);
