/**
 * TORO laser platform — every displayable fact, with its status. Nothing here is inferred from the promotional video:
 * on-screen text in that video (wavelengths, "Nano Laser Technology", "AI Integrated", "First Time in Central India",
 * "Without any Side Effects"…) is marketing material awaiting the clinic's and manufacturer's confirmation.
 *
 * Cells render only when confirmed (or supplied, in preview). Until then the information row is omitted.
 */
import type { Status } from '../config/site';

export interface ToroCell { label: string; status: Status; note: string }

export const toro = {
  name: 'TORO',
  /** Card heading. "Nano Laser Technology" is the video's wording, not a confirmed classification, so it is not used. */
  heading: 'TORO laser technology',
  lede: 'Explore advanced aesthetic care with the TORO laser platform at Saxena Skin and Cosmetic Clinic. Treatment options and suitability are determined by a specialist after an individual assessment.',
  /** TODO(clinic): confirm each before it is shown. */
  cells: [
    { label: '1064 nm', status: 'missing', note: 'Seen on the device screen in the video; confirm it is an operating wavelength the clinic wants shown, and that it is not the only one.' },
    { label: 'Nano Laser Technology', status: 'missing', note: 'Wording from the video; confirm the manufacturer’s exact terminology.' },
    { label: 'Specialist assessment', status: 'missing', note: 'Confirm every TORO treatment starts with a specialist assessment.' },
  ] as ToroCell[],
  /** TODO(clinic): the consultant responsible for TORO consultations and procedures. Not assumed from the CO2 card. */
  responsibleDoctorSlug: null as string | null,
  /** TODO(clinic): approved list of treatments for this device. None is shown until supplied. */
  indications: [] as string[],
  /**
   * The supplied video, original filename kept. Not committed to the repository and not published until site.toroVideo is
   * confirmed; when it is, place the original file at public/media/toro/<videoFile>.
   */
  videoFile: 'Ab Perfect Skin ka Future aa gaya hai — Pehli baar Central India mein!Get ready for next-level s.mp4',
  posterAlt: 'Close-up of the TORO laser unit’s control panel, showing the TORO name, emergency stop and power button.',
};
