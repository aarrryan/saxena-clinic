import { describe, it, expect } from 'vitest';
import { topics, DEKA_STATEMENT } from '../src/data/topics';
import { doctors } from '../src/data/doctors';
import { articles, isPublishable } from '../src/data/articles';
import { reviews, reviewsFor } from '../src/data/reviews';
import { toro } from '../src/data/toro';
import { site } from '../src/config/site';

const allText = (o: unknown) => JSON.stringify(o).toLowerCase();

describe('content safety rules', () => {
  it('has the five consultants with correct names', () => {
    expect(doctors.map((d) => d.name)).toEqual(['Rajeev Saxena', 'Akshay Saxena', 'Nischay Saxena', 'Amita Saxena', 'Jigisha Chhangani']);
  });
  it('uses exactly the supplied experience figures and qualifications (Dec 2026 brief)', () => {
    const exp = Object.fromEntries(doctors.map((d) => [d.slug, d.credentials.experienceYears]));
    expect(exp).toEqual({ 'dr-rajeev-saxena': 35, 'dr-akshay-saxena': 6, 'dr-nischay-saxena': 4, 'dr-amita-saxena': 25, 'dr-jigisha-chhangani': 4 });
    expect(allText(doctors.map((d) => [d.summary, d.metaTitle, d.metaDescription, d.role]))).not.toMatch(/40\+|more than 40|four decades/);
    expect(allText([topics, articles])).not.toMatch(/40\+|more than 40 years|four decades/);
    const q = Object.fromEntries(doctors.map((d) => [d.slug, d.credentials.qualification]));
    expect(q).toEqual({
      'dr-rajeev-saxena': 'DVD', 'dr-akshay-saxena': 'Doctor of Medicine (MD in Dermatology) and MBBS', 'dr-nischay-saxena': 'Doctor of Medicine (MD)',
      'dr-amita-saxena': 'Diploma in Gynaecology and Obstetrics (DGO)', 'dr-jigisha-chhangani': null,   // "DS" held for confirmation
    });
    expect(doctors.find((d) => d.slug === 'dr-akshay-saxena')!.credentials.education).toEqual([]);   // no college supplied
    expect(doctors.find((d) => d.slug === 'dr-amita-saxena')!.role).toBe('Cosmetic Gynaecologist & Sexual Wellness Doctor');
    expect(doctors.find((d) => d.slug === 'dr-jigisha-chhangani')!.role).toBe('Oral & Maxillofacial Surgeon');
  });
  it('never renders held (unconfirmed) areas, and nothing is marked confirmed without clinic approval', () => {
    for (const d of doctors) for (const h of d.heldAreas) expect(d.focusAreas.map((f) => f.toLowerCase())).not.toContain(h.toLowerCase());
    expect(doctors.every((d) => d.credentials.status !== 'confirmed' && d.profileStatus !== 'confirmed')).toBe(true);
  });
  it('places supplied reviews strictly by the doctor each text names', () => {
    expect(reviews).toHaveLength(38);
    expect(reviewsFor('dr-amita-saxena')).toHaveLength(18);
    expect(reviewsFor('dr-akshay-saxena').map((r) => r.name).sort()).toEqual(['Abhishek Daharwal', 'Deepshikha Paharia', 'Dhananjay Patel', 'Mohit Vishwakarma', 'Noorul Hasan', 'Prof. Dr. Ravi Mohan', 'Sachin', 'Sudesh Sahu', 'Vandana']);
    expect(reviewsFor('dr-rajeev-saxena').map((r) => r.name).sort()).toEqual(['Deepshikha Sahu', 'Fiza Naaz', 'Pavan Agarwal', 'Prof. Dr. Ravi Mohan', 'Raghuvanshi Riya', 'Rajeev Paliya']);
    expect(reviewsFor('dr-nischay-saxena').map((r) => r.name)).toEqual(['Sachin']);
    expect(reviewsFor('dr-jigisha-chhangani')).toEqual([]);
    expect(reviews.filter((r) => r.placement === 'unassigned').map((r) => r.name).sort()).toEqual(['Aman Ansari', 'Arti Saxena', 'Sanjeev']);
    const first: Record<string, RegExp> = { 'dr-amita-saxena': /amita/i, 'dr-akshay-saxena': /akshay/i, 'dr-rajeev-saxena': /rajeev/i, 'dr-nischay-saxena': /nischay/i };
    for (const r of reviews.filter((x) => x.placement === 'profile' && x.id !== 'akshay-04'))   // akshay-04 was assigned to Dr. Akshay by the brief itself
      for (const s of r.doctors) expect(r.text, `${r.name} → ${s}`).toMatch(first[s]);
    expect(reviews.some((r) => r.name === 'Raghuvanshi Riya' && r.placement === 'profile')).toBe(true);   // negative feedback kept
    for (const r of reviews) {
      if (r.url) expect(r.url).toMatch(/^https:\/\/(jsdl\.in\/RSL-|maps\.app\.goo\.gl\/)/);
      expect(r.text).not.toMatch(/add these review|profile carefully|asthetic like button/i);   // no stray instructions from the PDF
    }
    expect(allText(reviews)).not.toMatch(/verified|★|stars?\b|rating/);
  });
  it('states the DEKA indications exactly as supplied and nowhere invents specifications', () => {
    expect(DEKA_STATEMENT).toBe('Fractional CO2 laser treatment using Italian DEKA technology, offered for selected concerns including acne scars, stretch marks and post-traumatic injury scars, following specialist assessment.');
    const t = allText(topics);
    for (const banned of ['smartxide', 'punto', 'success rate', '% of patients', 'fda', 'cdsco', 'guaranteed result']) expect(t.includes(banned), banned).toBe(false);
    expect(/\d\s?(nm|µm|watts?|mj)\b/.test(t), 'numeric device specifications').toBe(false);
    expect(/\b(will|can|we) (cure|eliminate|erase)\b|100%|guarantee[sd]? (results?|success)/.test(t), 'promise-style outcome claims').toBe(false);
  });
  it('does not mention FUE, Pico or Q-switched as offered', () => {
    for (const t of topics) for (const s of t.services ?? []) if (/pico|q-switched|tattoo|botox|filler|booster|vaginal/i.test(s.label)) expect(s.availability, s.label).toBe('to-confirm');
    expect(allText(topics)).not.toContain('fue');
  });
  it('publishes exactly the seven clinic-supplied articles, each by its assigned doctor, with nothing invented', () => {
    const assigned: Record<string, string> = {
      'can-vitiligo-be-treated': 'dr-rajeev-saxena', 'is-laser-hair-reduction-permanent': 'dr-akshay-saxena',
      'hair-transplant-results-timeline': 'dr-nischay-saxena', 'what-is-vaginal-rejuvenation': 'dr-amita-saxena',
      'what-is-vaginal-botox': 'dr-amita-saxena', 'what-is-cranio-maxillofacial-surgery': 'dr-jigisha-chhangani',
      'what-is-facial-asymmetry': 'dr-jigisha-chhangani',
    };
    const published = articles.filter(isPublishable);
    expect(Object.fromEntries(published.map((a) => [a.slug, a.author]))).toEqual(assigned);
    for (const a of articles) {
      expect(a.reviewer ?? null, `${a.slug}: no reviewer invented`).toBeNull();
      expect(a.published ?? null, `${a.slug}: no publication date invented`).toBeNull();
      expect(a.references ?? [], `${a.slug}: no references invented`).toEqual([]);
      if (a.status === 'draft') expect(a.author).toBeNull();
    }
    const text = allText(published);
    for (const leaked of ['review status', 'awaiting clinical review', 'should review this information before website publication', 'speciality:']) expect(text.includes(leaked), leaked).toBe(false);
  });
  it('keeps every emergency warning from the conditions document', () => {
    const emergencies = topics.flatMap((t) => t.sections.flatMap((s) => (s.content ?? []).filter((b) => b.emergency || b.important)));
    expect(emergencies.length).toBe(7);
  });
  it('gives every topic a unique path, title and description', () => {
    expect(topics.length).toBe(27);
    for (const key of ['path', 'metaTitle', 'metaDescription'] as const) expect(new Set(topics.map((t) => t[key])).size).toBe(topics.length);
  });
  it('TORO card makes no unconfirmed claims and keeps the video off until the clinic approves it', () => {
    const shown = [toro.heading, toro.lede, toro.posterAlt].join(' ');
    expect(shown).not.toMatch(/side effect|risk-free|first time|central india|flawless|perfect|guarantee|\bAI\b|1064|nano|CO2|DEKA/i);
    expect(toro.cells.every((c) => c.status === 'missing')).toBe(true);
    expect(toro.indications).toEqual([]);
    expect(toro.responsibleDoctorSlug).toBeNull();
    expect(site.toroVideo.status).toBe('missing');
  });
});
