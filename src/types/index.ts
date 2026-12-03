export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SummitHighlight {
  id: string;
  icon: string;
  heroImage?: string;
  title: string;
  description: string;
  tagline?: string;
  body?: string[];
  keyBenefits?: string[];
  whoFor?: string[];
}

export interface ImpactFact {
  value: string;
  label: string;
  description: string;
}

export interface WhyAttendItem {
  text: string;
}

export interface Speaker {
  id: string;
  name: string | null;
  role: string | null;
  organization: string | null;
  country: string | null;
  image: string | null;
  bio: string | null;
  featured: boolean;
}

/** Someone who spoke at a past edition (shown as proof, not as a 2027 announcement). */
export interface PastSpeaker {
  id: string;
  name: string;
  /** Title lines, e.g. ["CEO, REB360", "Wealth Coach · Author"]. */
  titles: string[];
  /** What they did on the day, e.g. "Keynote" or "High-Level Panel One". */
  session: string;
  /** Short topic line under the name. */
  topic: string;
  /** Transparent cut-out portrait. */
  image: string;
}

/** A word-for-word quote from a past edition (interview audio or stage). */
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** Optional context, e.g. what the quote was about. */
  context?: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
}

export interface TicketPackage {
  id: string;
  name: string;
  priceLabel: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge: string | null;
  passSlug: string;
}

export interface AttendeeType {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ContactDetails {
  email: string;
  phones: { label: string; number: string; display: string }[];
  website: string;
  websiteDisplay: string;
  venueShort: string;
  venueFull: string;
}

export interface PartnerPlaceholder {
  id: string;
  label: string;
  image: string | null;
}

export interface AgendaSession {
  time: string;
  title: string;
  description: string;
  tag?: "Keynote" | "Panel";
}

export interface AgendaDay {
  id: string;
  date: string;
  weekday: string;
  label: string;
  theme: string;
  flagship?: boolean;
  sessions: AgendaSession[];
}

export interface MediaConfig {
  heroImage: string | null;
  heroImageAlt: string;
  trailerVideoUrl: string | null;
  trailerPoster: string | null;
  aboutVideoUrl: string | null;
  aboutPoster: string | null;
  venueImage: string | null;
  factoryVisitImage: string | null;
  matchmakingImage: string | null;
}

// ── 2027 edition ────────────────────────────────────────────────────────────

export interface FocusSector {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
}

export interface ProgrammeDay2027 {
  id: string;
  date: string;
  weekday: string;
  title: string;
  description: string;
  flagship?: boolean;
}

export type PassId2027 = "double" | "single" | "china";

export interface Pass2027 {
  id: PassId2027;
  name: string;
  /** Price in US dollars, as a number (Airtable "Pass Price"). */
  price: number;
  priceDisplay: string;
  roomNote: string;
  /** Option name in the Airtable "Room Type" field. */
  airtableRoom: string;
  /** Stripe payment link (HONVOH LLC account since 2026-12-03). */
  stripeUrl: string;
}
