/**
 * Eight dermatology condition guides supplied by the clinic (dermatology conditions document, Nov 2026).
 * Section headings and text are kept verbatim from the source, in source order; only editorial lines were omitted.
 * Rosacea was supplied as a shorter overview: it has no "Side Effects to Be Aware Of" or "Realistic Expectations"
 * section in the source, and none has been added.
 */
import type { Topic } from './topics';

export const dermatologyConditions: Topic[] = [
  {
    path: "/dermatology/rosacea/", parent: '/dermatology/', kind: 'condition', navLabel: "Rosacea",
    h1: "Rosacea", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Rosacea Treatment in Jabalpur | Saxena Skin and Cosmetic Clinic",
    metaDescription: "Rosacea explained: facial redness, flushing and acne-like bumps, common triggers, diagnosis and treatment. Specialist dermatology at Saxena Clinic, Jabalpur.",
    lede: "An overview of rosacea — its signs, triggers, diagnosis and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-is-rosacea", heading: "What is Rosacea?", content: [
        {"p": "Rosacea is a common, long-term skin condition that mainly affects the face. It causes redness, flushing and sometimes small bumps that may look similar to acne. It commonly affects the cheeks, nose, forehead and chin."},
      ] },
      { id: "common-signs-and-symptoms", heading: "Common Signs and Symptoms", content: [
        {"list": ["Persistent redness on the face.", "Frequent flushing or facial warmth.", "Small visible blood vessels.", "Acne-like bumps or spots.", "Burning, stinging or sensitive skin.", "Dryness and irritation.", "Eye redness or discomfort in some people."]},
      ] },
      { id: "causes-and-triggers", heading: "Causes and Triggers", content: [
        {"p": "The exact cause of rosacea is not fully understood. However, genetics, immune system responses and environmental factors may play a role."},
        {"p": "Common triggers include sunlight, hot weather, spicy foods, hot beverages, stress, alcohol and certain skincare products."},
      ] },
      { id: "how-is-rosacea-diagnosed", heading: "How Is Rosacea Diagnosed?", content: [
        {"p": "A dermatologist usually diagnoses rosacea by examining the skin and understanding the patient's symptoms and medical history. Additional tests may sometimes be needed to rule out other skin conditions."},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Rosacea can be managed with appropriate medical care. Treatment may include prescribed creams, oral medicines, gentle skincare, sun protection and, in selected cases, laser or light-based procedures."},
      ] },
      { id: "can-rosacea-be-cured", heading: "Can Rosacea Be Cured?", content: [
        {"p": "There is currently no permanent cure for rosacea, but appropriate treatment can help control symptoms, reduce flare-ups and improve skin comfort."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience persistent facial redness, frequent flushing, acne-like bumps, visible blood vessels or repeated skin irritation."},
      ] },
    ],
    related: ["/dermatology/acne/", "/dermatology/skin-allergies/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
  {
    path: "/dermatology/urticaria/", parent: '/dermatology/', kind: 'condition', navLabel: "Urticaria (hives)",
    h1: "Urticaria (Hives)", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Urticaria (Hives) Treatment in Jabalpur | Saxena Skin and Cosmetic Clinic",
    metaDescription: "Urticaria (hives): itchy welts, common triggers, assessment, treatment and when hives need emergency care. Specialist dermatology at Saxena Clinic, Jabalpur.",
    lede: "Information about urticaria (hives) — symptoms, triggers, assessment and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-is-urticaria", heading: "What Is Urticaria?", content: [
        {"p": "Urticaria, commonly known as hives, is a skin condition that causes raised, itchy patches or welts on the skin. These patches can appear suddenly on different parts of the body and may vary in size and shape."},
        {"p": "Hives can appear for a short period or keep recurring over several weeks or months. They are often associated with the release of histamine and other chemicals in the skin."},
      ] },
      { id: "common-signs-and-symptoms", heading: "Common Signs and Symptoms", content: [
        {"list": ["Raised, itchy patches or welts on the skin.", "Redness or changes in skin colour around the affected area.", "Sudden appearance of skin rashes.", "Burning or stinging sensations.", "Swelling around the eyes, lips, hands or feet in some cases.", "Welts that change shape, disappear and reappear in different areas."]},
      ] },
      { id: "causes-and-triggers", heading: "Causes and Triggers", content: [
        {"p": "Urticaria can occur due to different factors. Common triggers include:"},
        {"list": ["Certain foods.", "Medications.", "Insect bites or stings.", "Infections.", "Heat, cold or pressure on the skin.", "Exercise and sweating.", "Stress in some individuals."]},
        {"p": "Sometimes, the exact cause cannot be identified."},
      ] },
      { id: "how-is-urticaria-assessed", heading: "How Is Urticaria Assessed?", content: [
        {"p": "A dermatologist usually examines the skin and asks about the duration, frequency and pattern of the symptoms. The doctor may also discuss recent illnesses, medications, food habits and possible triggers."},
        {"p": "Additional tests may be recommended when necessary to identify an underlying cause."},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Treatment depends on the type, duration and severity of urticaria. It may include:"},
        {"list": ["Antihistamines to help control itching and hives.", "Avoiding identified triggers.", "Other prescribed medications for persistent or difficult-to-control cases.", "Regular medical follow-up when symptoms keep recurring."]},
      ] },
      { id: "side-effects-to-be-aware-of", heading: "Side Effects to Be Aware Of", content: [
        {"p": "Treatment side effects depend on the medication prescribed. Some antihistamines may cause drowsiness, dizziness or dry mouth. Patients should discuss possible side effects with their doctor."},
      ] },
      { id: "realistic-expectations", heading: "Realistic Expectations", content: [
        {"p": "Many cases of urticaria improve with appropriate treatment. Acute urticaria may settle within a few days or weeks, while chronic urticaria can continue or recur for more than six weeks."},
        {"p": "Treatment can help control itching, reduce swelling and manage flare-ups. Results vary from person to person."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience:"},
        {"list": ["Repeated episodes of itchy skin welts.", "Hives that keep returning.", "Persistent itching or discomfort.", "Swelling around the face or other body parts.", "Symptoms that interfere with sleep or daily activities."]},
        {"emergency": {"title": "Medical emergency", "text": "Sudden swelling of the tongue or throat, difficulty breathing, or faintness can indicate a severe allergic reaction. Seek emergency medical care immediately."}},
      ] },
    ],
    related: ["/dermatology/skin-allergies/", "/dermatology/chronic-itching/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
  {
    path: "/dermatology/chronic-itching/", parent: '/dermatology/', kind: 'condition', navLabel: "Chronic itching",
    h1: "Chronic Itching (Pruritus)", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Chronic Itching (Pruritus) Treatment in Jabalpur | Saxena Clinic",
    metaDescription: "Chronic itching (pruritus): causes, assessment, treatment and when to see a dermatologist. Specialist dermatology at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    lede: "Information about chronic itching (pruritus) — causes, assessment and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-is-chronic-itching", heading: "What Is Chronic Itching?", content: [
        {"p": "Chronic itching, medically known as pruritus, is an uncomfortable sensation that creates the urge to scratch the skin. When itching continues for more than six weeks, it is generally considered chronic itching."},
        {"p": "It can affect a particular area or the entire body. Sometimes it occurs with visible skin changes, while in other cases the skin may appear completely normal."},
      ] },
      { id: "common-signs-and-symptoms", heading: "Common Signs and Symptoms", content: [
        {"list": ["Persistent or recurring itching.", "Dry, irritated or sensitive skin.", "Redness or rashes caused by scratching.", "Scratch marks or thickened skin.", "Itching that becomes worse at night.", "Difficulty sleeping due to continuous itching.", "Burning or tingling sensations in the affected area."]},
      ] },
      { id: "causes-and-triggers", heading: "Causes and Triggers", content: [
        {"p": "Chronic itching can develop due to several factors, including:"},
        {"list": ["Dry skin and eczema.", "Skin allergies and contact dermatitis.", "Psoriasis.", "Fungal or other skin infections.", "Certain medications.", "Liver, kidney or thyroid-related conditions.", "Diabetes and certain blood disorders.", "Nerve-related conditions."]},
        {"p": "Sometimes, the exact cause may not be immediately clear."},
      ] },
      { id: "how-is-chronic-itching-assessed", heading: "How Is Chronic Itching Assessed?", content: [
        {"p": "A dermatologist examines the skin and asks about the duration, location and severity of itching. The doctor may also review medical history, medications and possible triggers."},
        {"p": "Depending on the symptoms, blood tests or other investigations may be recommended to identify an underlying medical condition."},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Treatment depends on the underlying cause and may include:"},
        {"list": ["Moisturisers to manage dryness.", "Medicated creams to reduce inflammation.", "Antihistamines for selected cases.", "Treatment for infections or allergies when present.", "Medicines for nerve-related itching or other underlying conditions.", "Advice on avoiding irritating products and triggers."]},
      ] },
      { id: "side-effects-to-be-aware-of", heading: "Side Effects to Be Aware Of", content: [
        {"p": "Possible side effects depend on the treatment prescribed. Some medicated creams may cause irritation, while certain oral medicines may cause drowsiness, dizziness or other medication-specific effects."},
        {"p": "Patients should follow their dermatologist's instructions and avoid prolonged use of medicated creams without medical advice."},
      ] },
      { id: "realistic-expectations", heading: "Realistic Expectations", content: [
        {"p": "The improvement depends on the underlying cause of itching. Some cases improve within a short period, while chronic conditions may require longer treatment and regular follow-ups."},
        {"p": "Identifying the cause, following the prescribed treatment and maintaining a suitable skincare routine can help control symptoms and reduce recurrence."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience:"},
        {"list": ["Itching that lasts longer than six weeks.", "Itching that repeatedly disturbs your sleep.", "Persistent itching without an obvious rash.", "Itching affecting large areas of the body.", "Skin changes, swelling or sores associated with itching.", "Symptoms that do not improve with basic skincare."]},
        {"important": "**Important:** Sudden widespread itching accompanied by breathing difficulty or swelling of the tongue or throat requires emergency medical attention."},
      ] },
    ],
    related: ["/dermatology/eczema/", "/dermatology/urticaria/", "/dermatology/skin-allergies/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
  {
    path: "/dermatology/lichen-planus/", parent: '/dermatology/', kind: 'condition', navLabel: "Lichen planus",
    h1: "Lichen Planus", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Lichen Planus Treatment in Jabalpur | Saxena Skin and Cosmetic Clinic",
    metaDescription: "Lichen planus: flat-topped itchy bumps, mouth and nail changes, assessment, treatment and realistic expectations. Specialist dermatology in Jabalpur.",
    lede: "Information about lichen planus — signs, assessment and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-is-lichen-planus", heading: "What Is Lichen Planus?", content: [
        {"p": "Lichen planus is an inflammatory condition that can affect the skin, mouth, nails, scalp and other areas of the body. It commonly appears as small, flat-topped, itchy bumps that may be reddish, purple or darker than the surrounding skin."},
        {"p": "The condition is not contagious and cannot spread from one person to another. It may improve over time, although some cases can last longer or return."},
      ] },
      { id: "common-signs-and-symptoms", heading: "Common Signs and Symptoms", content: [
        {"list": ["Small, flat-topped bumps on the skin.", "Reddish, purple or darker skin patches.", "Persistent itching.", "Shiny or scaly skin lesions.", "Common involvement of the wrists, ankles and lower back.", "White, lace-like patches inside the mouth.", "Changes in nail appearance or thickness.", "Scalp irritation or hair loss in some cases."]},
      ] },
      { id: "causes-and-triggers", heading: "Causes and Triggers", content: [
        {"p": "The exact cause of lichen planus is not fully understood. It is believed to involve an immune system response in which the body mistakenly attacks certain skin cells."},
        {"p": "Possible associated factors include:"},
        {"list": ["Immune system-related responses.", "Certain medications.", "Some infections, including hepatitis C.", "Genetic susceptibility."]},
        {"p": "Not every patient has an identifiable trigger or associated condition."},
      ] },
      { id: "how-is-lichen-planus-assessed", heading: "How Is Lichen Planus Assessed?", content: [
        {"p": "A dermatologist usually diagnoses lichen planus by examining the affected skin and reviewing the patient's medical history."},
        {"p": "The assessment may include:"},
        {"list": ["Examining the appearance and distribution of skin lesions.", "Checking the mouth, nails or scalp if symptoms are present.", "Reviewing current medications.", "Performing a skin biopsy when the diagnosis is uncertain.", "Recommending additional tests when necessary."]},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Treatment depends on the affected area, severity and symptoms. Options may include:"},
        {"list": ["**Topical corticosteroids:** To reduce inflammation and itching.", "**Antihistamines:** To help manage itching.", "**Oral medications:** For selected widespread or persistent cases.", "**Other specialised treatments:** Depending on the condition and response to initial treatment.", "**Regular monitoring:** Particularly when the mouth, scalp or nails are affected."]},
      ] },
      { id: "side-effects-to-be-aware-of", heading: "Side Effects to Be Aware Of", content: [
        {"p": "Possible side effects depend on the treatment prescribed."},
        {"list": ["Topical corticosteroids may cause skin thinning with prolonged or inappropriate use.", "Antihistamines may cause drowsiness.", "Oral medications may have additional side effects and require medical monitoring."]},
        {"p": "Patients should use medications only as directed by their dermatologist."},
      ] },
      { id: "realistic-expectations", heading: "Realistic Expectations", content: [
        {"p": "Lichen planus can improve over time, but recovery varies between individuals."},
        {"p": "Some skin lesions may clear within months, while others can persist or recur. Dark or discoloured marks may remain even after the active inflammation settles."},
        {"p": "Treatment mainly focuses on controlling inflammation, relieving itching and preventing complications."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience:"},
        {"list": ["Persistent itchy bumps or unusual skin patches.", "Repeated skin eruptions.", "White patches or discomfort inside the mouth.", "Unexplained nail changes.", "Scalp inflammation or unusual hair loss.", "Skin lesions that do not improve."]},
        {"important": "**Important:** Persistent mouth sores or changes in the mouth should be evaluated by a healthcare professional."},
      ] },
    ],
    related: ["/dermatology/autoimmune-skin-diseases/", "/dermatology/nail-disorders/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
  {
    path: "/dermatology/skin-allergies/", parent: '/dermatology/', kind: 'condition', navLabel: "Skin allergies",
    h1: "Skin Allergies", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Skin Allergy Treatment in Jabalpur | Saxena Skin and Cosmetic Clinic",
    metaDescription: "Skin allergies: common triggers, patch testing and assessment, treatment and when a reaction is an emergency. Specialist dermatology at Saxena Clinic, Jabalpur.",
    lede: "Information about skin allergies — triggers, assessment and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-are-skin-allergies", heading: "What Are Skin Allergies?", content: [
        {"p": "Skin allergies occur when the immune system reacts to a substance that comes into contact with the skin or enters the body. This reaction can cause irritation, redness, itching, swelling or rashes."},
        {"p": "Common allergic skin conditions include contact dermatitis, allergic reactions to certain substances and hives (urticaria). Symptoms may develop immediately or appear several hours after exposure."},
      ] },
      { id: "common-signs-and-symptoms", heading: "Common Signs and Symptoms", content: [
        {"list": ["Red or discoloured patches on the skin.", "Persistent itching or irritation.", "Skin rashes or small bumps.", "Swelling in the affected area.", "Dry, flaky or cracked skin.", "Burning or stinging sensations.", "Blisters in some cases."]},
      ] },
      { id: "causes-and-common-triggers", heading: "Causes and Common Triggers", content: [
        {"p": "Skin allergies can develop due to exposure to different substances, including:"},
        {"list": ["Soaps, detergents and cleaning products.", "Cosmetics, perfumes and skincare products.", "Certain metals, such as nickel.", "Hair dyes and chemical products.", "Latex and rubber materials.", "Certain plants.", "Some medications."]},
        {"p": "Triggers vary from person to person, and sometimes the exact cause may not be immediately clear."},
      ] },
      { id: "how-are-skin-allergies-assessed", heading: "How Are Skin Allergies Assessed?", content: [
        {"p": "A dermatologist examines the affected skin and asks about the patient's symptoms, medical history and possible exposure to allergens."},
        {"p": "Depending on the suspected condition, assessment may include:"},
        {"list": ["Physical examination of the skin.", "Review of skincare products and medications.", "Patch testing to identify contact allergens.", "Other allergy-related investigations when necessary."]},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Treatment depends on the type and severity of the allergic reaction. It may include:"},
        {"list": ["Avoiding the substance causing the reaction.", "Moisturisers to protect and soothe the skin.", "Prescribed corticosteroid creams to reduce inflammation.", "Antihistamines to help control itching.", "Other prescribed medications for persistent or severe cases."]},
      ] },
      { id: "side-effects-to-be-aware-of", heading: "Side Effects to Be Aware Of", content: [
        {"p": "Possible side effects depend on the treatment used."},
        {"list": ["Some topical creams may cause irritation or skin thinning if used inappropriately for long periods.", "Certain antihistamines may cause drowsiness or dizziness.", "Other prescribed medications may have specific side effects that should be discussed with the doctor."]},
        {"p": "Patients should follow their dermatologist's instructions and avoid self-medicating."},
      ] },
      { id: "realistic-expectations", heading: "Realistic Expectations", content: [
        {"p": "Many skin allergies improve once the triggering substance is identified and avoided. Treatment can help reduce itching, redness and irritation."},
        {"p": "However, symptoms may return if the skin is exposed to the same allergen again. Some allergic skin conditions may require ongoing care and follow-up."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience:"},
        {"list": ["Repeated or persistent skin rashes.", "Severe itching or irritation.", "Skin reactions after using cosmetics or skincare products.", "Swelling, blisters or cracked skin.", "Allergic reactions that keep returning.", "Symptoms that do not improve with basic skincare."]},
        {"emergency": {"title": "Medical emergency", "text": "Sudden swelling of the tongue or throat, difficulty breathing or faintness requires immediate emergency medical attention."}},
      ] },
    ],
    related: ["/dermatology/eczema/", "/dermatology/urticaria/", "/dermatology/chronic-itching/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
  {
    path: "/dermatology/nail-disorders/", parent: '/dermatology/', kind: 'condition', navLabel: "Nail disorders",
    h1: "Nail Disorders", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Nail Disorder Treatment in Jabalpur | Saxena Skin and Cosmetic Clinic",
    metaDescription: "Nail disorders: discolouration, thickening and other nail changes, causes, assessment and treatment. Specialist dermatology at Saxena Clinic, Jabalpur.",
    lede: "Information about nail disorders — signs, causes, assessment and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-are-nail-disorders", heading: "What Are Nail Disorders?", content: [
        {"p": "Nail disorders are conditions that affect the fingernails or toenails, causing changes in their colour, shape, thickness, texture or growth. They may occur due to infections, skin conditions, injuries or underlying health problems."},
        {"p": "Some nail changes are temporary, while others may require medical evaluation and treatment."},
      ] },
      { id: "common-signs-and-symptoms", heading: "Common Signs and Symptoms", content: [
        {"list": ["Yellow, white, brown or unusual nail discolouration.", "Thickened or brittle nails.", "Nails becoming weak or breaking easily.", "Changes in nail shape or texture.", "Separation of the nail from the nail bed.", "Swelling, redness or pain around the nails.", "Changes in nail growth.", "Small pits or grooves on the nail surface."]},
      ] },
      { id: "causes-and-common-triggers", heading: "Causes and Common Triggers", content: [
        {"p": "Nail disorders can develop due to several factors, including:"},
        {"list": ["Fungal or bacterial infections.", "Nail injuries or repeated pressure.", "Psoriasis and eczema.", "Excessive exposure to water or chemicals.", "Improper nail care or artificial nail products.", "Nutritional deficiencies.", "Certain underlying medical conditions."]},
      ] },
      { id: "how-are-nail-disorders-assessed", heading: "How Are Nail Disorders Assessed?", content: [
        {"p": "A dermatologist examines the nails and surrounding skin to understand the type of nail change."},
        {"p": "The assessment may include:"},
        {"list": ["Examining nail colour, shape, thickness and texture.", "Checking the surrounding skin for signs of infection or inflammation.", "Reviewing medical history and possible injuries.", "Taking a nail sample for laboratory testing if a fungal infection is suspected.", "Recommending blood tests or other investigations when necessary."]},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Treatment depends on the underlying cause and the type of nail disorder. It may include:"},
        {"list": ["**Antifungal medication:** For confirmed fungal nail infections.", "**Antibiotics:** For selected bacterial nail infections.", "**Medicated creams or ointments:** For certain inflammatory nail conditions.", "**Treatment for underlying skin conditions:** Such as psoriasis or eczema.", "**Nail care guidance:** Keeping nails clean, dry and properly trimmed.", "**Other medical procedures:** For selected severe or persistent nail problems."]},
      ] },
      { id: "side-effects-to-be-aware-of", heading: "Side Effects to Be Aware Of", content: [
        {"p": "Possible side effects depend on the treatment prescribed."},
        {"list": ["Antifungal medicines may cause stomach discomfort or other medication-specific side effects.", "Some topical treatments may cause local irritation.", "Certain oral medications may require blood tests to monitor their effects."]},
        {"p": "Patients should follow their dermatologist's instructions and avoid using antifungal medicines without proper diagnosis."},
      ] },
      { id: "realistic-expectations", heading: "Realistic Expectations", content: [
        {"p": "Nail treatment can take time because nails grow slowly. Improvement may become visible gradually as healthy nail growth replaces the affected portion."},
        {"p": "The recovery period depends on the type of nail disorder, its severity and the treatment used. Some conditions may require long-term care to prevent recurrence."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience:"},
        {"list": ["Persistent nail discolouration.", "Thickened, brittle or damaged nails.", "Pain or swelling around the nails.", "Nails separating from the nail bed.", "Changes in nail shape or growth.", "Nail problems that keep returning.", "Dark streaks or unusual pigmentation that are new or changing."]},
        {"important": "**Important:** New or changing dark nail pigmentation should be assessed promptly by a dermatologist."},
      ] },
    ],
    related: ["/dermatology/skin-infections/", "/dermatology/psoriasis/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
  {
    path: "/dermatology/autoimmune-skin-diseases/", parent: '/dermatology/', kind: 'condition', navLabel: "Autoimmune skin diseases",
    h1: "Autoimmune Skin Diseases", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Autoimmune Skin Disease Treatment in Jabalpur | Saxena Clinic",
    metaDescription: "Autoimmune skin diseases such as psoriasis, vitiligo, lupus and pemphigus: signs, assessment, treatment and monitoring. Specialist dermatology in Jabalpur.",
    lede: "Information about autoimmune skin diseases — signs, assessment and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-are-autoimmune-skin-diseases", heading: "What Are Autoimmune Skin Diseases?", content: [
        {"p": "Autoimmune skin diseases are conditions in which the body's immune system mistakenly attacks healthy cells or tissues in the skin. This can lead to inflammation, rashes, blisters, changes in skin colour or other skin-related problems."},
        {"p": "Some autoimmune skin diseases affect only the skin, while others may involve different organs and parts of the body."},
      ] },
      { id: "common-signs-and-symptoms", heading: "Common Signs and Symptoms", content: [
        {"p": "Symptoms vary depending on the condition. Common signs include:"},
        {"list": ["Persistent skin rashes or inflammation.", "Red, scaly or discoloured patches.", "Itching, burning or skin sensitivity.", "Blisters or sores on the skin.", "White patches or loss of skin pigmentation.", "Hair loss in certain affected areas.", "Changes in nail appearance.", "Skin thickening or tightening."]},
      ] },
      { id: "common-autoimmune-skin-conditions", heading: "Common Autoimmune Skin Conditions", content: [
        {"p": "Some examples include:"},
        {"list": ["**Psoriasis:** Causes thick, scaly patches on the skin.", "**Vitiligo:** Causes loss of skin pigmentation, resulting in white patches.", "**Lupus-related skin disease:** May cause rashes, inflammation and sensitivity to sunlight.", "**Pemphigus:** A rare condition that causes blisters on the skin and sometimes inside the mouth.", "**Bullous pemphigoid:** An autoimmune condition that commonly causes itchy skin and blisters.", "**Lichen planus:** An inflammatory condition that can affect the skin, mouth, nails and scalp."]},
      ] },
      { id: "causes-and-risk-factors", heading: "Causes and Risk Factors", content: [
        {"p": "The exact causes of autoimmune skin diseases are not fully understood. Several factors may contribute, including:"},
        {"list": ["Genetic susceptibility.", "Immune system abnormalities.", "Family history of autoimmune conditions.", "Certain infections or medications.", "Environmental factors.", "Sun exposure in some conditions.", "Hormonal and other individual factors."]},
      ] },
      { id: "how-are-autoimmune-skin-diseases-assessed", heading: "How Are Autoimmune Skin Diseases Assessed?", content: [
        {"p": "A dermatologist evaluates the patient's symptoms, skin changes and medical history."},
        {"p": "The assessment may include:"},
        {"list": ["Physical examination of the affected skin.", "Reviewing the duration and pattern of symptoms.", "Skin biopsy when required.", "Blood tests to check for certain autoimmune markers.", "Additional investigations depending on the suspected condition."]},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Treatment depends on the specific autoimmune condition, its severity and the areas affected. It may include:"},
        {"list": ["**Topical medications:** Creams or ointments to manage inflammation.", "**Corticosteroids:** Used in selected conditions to control immune-related inflammation.", "**Immunosuppressive medicines:** To reduce abnormal immune system activity.", "**Biologic medicines:** Target specific parts of the immune system in certain conditions.", "**Phototherapy:** Used for selected skin conditions under medical supervision.", "**Supportive skincare:** Moisturisers, gentle cleansing and sun protection where appropriate."]},
      ] },
      { id: "side-effects-to-be-aware-of", heading: "Side Effects to Be Aware Of", content: [
        {"p": "Side effects depend on the medication or treatment prescribed."},
        {"list": ["Topical corticosteroids may cause skin thinning with prolonged use.", "Oral corticosteroids may cause weight changes, increased blood sugar and other side effects.", "Immunosuppressive medicines may increase the risk of infections.", "Biologic medicines may also increase infection risk and require medical monitoring.", "Phototherapy may cause temporary redness, dryness or skin irritation."]},
        {"p": "Patients should discuss possible risks and monitoring requirements with their dermatologist."},
      ] },
      { id: "realistic-expectations", heading: "Realistic Expectations", content: [
        {"p": "Many autoimmune skin diseases are long-term conditions that may require ongoing management."},
        {"p": "Treatment can help control inflammation, reduce symptoms, prevent flare-ups and improve skin health. Some conditions may improve significantly, while others may need long-term treatment and regular follow-ups."},
        {"p": "Results vary depending on the specific condition and the patient's response to treatment."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience:"},
        {"list": ["Persistent or recurring skin rashes.", "Unexplained white or discoloured patches.", "Repeated skin inflammation or blisters.", "Unusual hair loss or nail changes.", "Skin symptoms that worsen over time.", "Rashes accompanied by joint pain, fever or other unexplained symptoms."]},
        {"important": "**Important:** Widespread blistering, painful skin involvement or sores affecting the mouth or eyes need prompt medical assessment."},
      ] },
    ],
    related: ["/dermatology/psoriasis/", "/dermatology/vitiligo/", "/dermatology/lichen-planus/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
  {
    path: "/dermatology/skin-infections/", parent: '/dermatology/', kind: 'condition', navLabel: "Skin infections",
    h1: "Fungal, Bacterial and Viral Skin Infections", eyebrow: 'Dermatology · Condition guide',
    metaTitle: "Fungal, Bacterial & Viral Skin Infections | Saxena Clinic, Jabalpur",
    metaDescription: "Fungal, bacterial and viral skin infections: common types, symptoms, assessment and treatment. Specialist dermatology at Saxena Clinic, Jabalpur.",
    lede: "Information about fungal, bacterial and viral skin infections — types, assessment and treatment — from the dermatology team at Saxena Skin and Cosmetic Clinic, Jabalpur.",
    availability: 'clinic-stated', doctors: ['dr-rajeev-saxena', 'dr-akshay-saxena'],
    sections: [
      { id: "what-are-skin-infections", heading: "What Are Skin Infections?", content: [
        {"p": "Skin infections occur when microorganisms such as fungi, bacteria or viruses enter or affect the skin. They can cause redness, itching, swelling, rashes, blisters, pain or other changes in the affected area."},
        {"p": "The symptoms and treatment depend on the type of infection, the microorganism involved and the part of the body affected."},
      ] },
      { id: "1-fungal-skin-infections", heading: "1. Fungal Skin Infections", content: [
        {"p": "Fungal infections are caused by fungi that grow on the skin, nails or scalp. They commonly develop in warm, moist areas of the body."},
        {"label": "Common examples:"},
        {"list": ["Ringworm (Tinea).", "Athlete's foot.", "Jock itch.", "Fungal nail infections.", "Scalp fungal infections."]},
        {"label": "Common symptoms:"},
        {"list": ["Itchy, circular or ring-shaped patches.", "Redness and scaling.", "Cracked or peeling skin.", "Discolouration or thickening of nails.", "Itching and flaking of the scalp."]},
      ] },
      { id: "2-bacterial-skin-infections", heading: "2. Bacterial Skin Infections", content: [
        {"p": "Bacterial skin infections occur when harmful bacteria enter the skin, often through cuts, wounds or damaged skin."},
        {"label": "Common examples:"},
        {"list": ["Impetigo.", "Cellulitis.", "Folliculitis.", "Boils and skin abscesses.", "Erysipelas."]},
        {"label": "Common symptoms:"},
        {"list": ["Redness and swelling.", "Pain or tenderness.", "Warmth around the affected area.", "Pus-filled bumps or boils.", "Crusting or fluid discharge.", "Fever in some cases."]},
      ] },
      { id: "3-viral-skin-infections", heading: "3. Viral Skin Infections", content: [
        {"p": "Viral skin infections are caused by viruses that affect the skin or surrounding tissues. Some infections may spread through direct contact, depending on the virus."},
        {"label": "Common examples:"},
        {"list": ["Warts.", "Herpes simplex.", "Shingles (Herpes Zoster).", "Molluscum contagiosum.", "Chickenpox."]},
        {"label": "Common symptoms:"},
        {"list": ["Small bumps or raised skin growths.", "Fluid-filled blisters.", "Itching or burning sensations.", "Painful skin rashes.", "Clusters of blisters or lesions.", "Changes in skin appearance."]},
      ] },
      { id: "causes-and-risk-factors", heading: "Causes and Risk Factors", content: [
        {"p": "Skin infections may develop due to several factors, including:"},
        {"list": ["Poor skin barrier or damaged skin.", "Excessive sweating and moisture.", "Direct contact with an infected person.", "Sharing personal items such as towels or clothing.", "Exposure to contaminated surfaces.", "Poorly controlled diabetes.", "A weakened immune system.", "Warm and humid environmental conditions."]},
      ] },
      { id: "how-are-skin-infections-assessed", heading: "How Are Skin Infections Assessed?", content: [
        {"p": "A dermatologist examines the affected skin and reviews the patient's symptoms and medical history."},
        {"p": "Depending on the suspected infection, assessment may include:"},
        {"list": ["Physical examination of the affected area.", "Skin scraping or nail samples for fungal testing.", "Swabs or cultures to identify bacteria.", "Laboratory testing when required.", "Additional investigations for persistent or recurring infections."]},
      ] },
      { id: "treatment", heading: "Treatment", content: [
        {"p": "Treatment depends on whether the infection is fungal, bacterial or viral."},
        {"list": ["**Antifungal medicines:** Used for fungal skin infections.", "**Antibiotics:** Prescribed for bacterial infections when necessary.", "**Antiviral medicines:** Used for selected viral infections.", "**Medicated creams and ointments:** May help manage certain localised infections.", "**Supportive skincare:** Keeping the affected area clean and dry and following proper hygiene practices."]},
        {"p": "The correct treatment depends on an accurate diagnosis. Antibiotics do not treat fungal or viral infections."},
      ] },
      { id: "side-effects-to-be-aware-of", heading: "Side Effects to Be Aware Of", content: [
        {"p": "Possible side effects depend on the prescribed treatment."},
        {"list": ["Antifungal medicines may cause skin irritation or stomach discomfort.", "Antibiotics may cause digestive problems or allergic reactions.", "Antiviral medicines may cause nausea, headache or other medication-specific effects.", "Some topical medicines may cause temporary redness or irritation."]},
        {"p": "Patients should follow their dermatologist's instructions and avoid using leftover medicines or combination creams without medical advice."},
      ] },
      { id: "realistic-expectations", heading: "Realistic Expectations", content: [
        {"p": "Most common skin infections can be treated successfully with appropriate medical care. However, recovery time varies depending on the infection, its severity and the treatment used."},
        {"p": "Some infections may improve within days, while fungal nail infections and certain persistent infections may require several weeks or months of treatment."},
        {"p": "Following the complete prescribed treatment and maintaining proper hygiene can help reduce the risk of recurrence."},
      ] },
      { id: "when-should-you-consult-a-dermatologist", heading: "When Should You Consult a Dermatologist?", content: [
        {"p": "Consult a dermatologist if you experience:"},
        {"list": ["Persistent itching, redness or skin rashes.", "Repeated fungal infections.", "Painful, swollen or pus-filled skin lesions.", "Blisters or unusual skin growths.", "Infections that keep returning.", "Skin symptoms that do not improve with treatment."]},
        {"important": "**Important:** Rapidly spreading redness or swelling, severe pain, fever or feeling very unwell alongside a skin infection requires prompt medical assessment."},
      ] },
    ],
    related: ["/dermatology/nail-disorders/", "/dermatology/eczema/", "/conditions-we-treat/"],
    review: { status: 'pending' },
  },
];
