// The free online masterclass (/masterclass), set by Farel on 3 December 2026:
// Wednesday 9 December 2026, 19:00 Lagos time, on Zoom, 90 minutes, hosted by
// Dr. Daniel and Farel. Sign-ups go to the Airtable table
// "Masterclass-Registrations" (override with AIRTABLE_MASTERCLASS_TABLE).
//
// One place to change the session: `start` drives the date shown, the
// countdown, the calendar links and the session saved with each sign-up.
// Paste the Zoom link into `joinUrl` once the meeting exists: the thank-you
// screen then shows it. Until then it promises the link by email and WhatsApp.

export const masterclass = {
  id: "masterclass-2026-12-09",
  /** ISO date-time with its UTC offset (Lagos is UTC+1, no daylight saving). */
  start: "2026-12-09T19:00:00+01:00",
  durationMinutes: 90,
  /** Printed on the server before the browser switches to the visitor's zone. */
  timeZone: "Africa/Lagos",
  timeZoneLabel: "Lagos time (WAT)",
  platform: "Zoom",
  joinUrl: "",
  language: "English",
  title: "How to buy from China the right way",
  hosts: [
    {
      name: "Dr. Daniel Deji Ayodele",
      role: "President & Executive Director, MEEI Program",
      bio: "Dr. Daniel leads MEEI Program and organises the China–Africa Business & Investment Summit in Guangzhou, where he gave the welcome address in October 2026.",
      image: "/images/summit-2026/speakers/dr-daniel-deji-ayodele.webp",
    },
    {
      name: "Farel Honvoh",
      role: "Co-organiser, MEEI Program",
      bio: "Farel co-organises the summit with Dr. Daniel. At the 2026 edition he led the Practical AI for Business session and moderated a panel.",
      image: "/images/summit-2026/speakers/farel-honvoh.webp",
    },
  ],
  topics: [
    {
      title: "The process",
      body: "How buying from China works from start to finish, from finding the right suppliers to getting your goods home.",
    },
    {
      title: "What it takes to come to China",
      body: "Visa, budget, timing and preparation: what to sort out before you book your flight.",
    },
    {
      title: "What to expect when you arrive",
      body: "Markets, factories, language, payments and getting around Guangzhou, so nothing catches you off guard.",
    },
    {
      title: "How to get the best out of China",
      body: "How to negotiate, build trust with suppliers and come home with the right deals.",
    },
  ],
  audience: [
    "First-time buyers who want to source from China without getting lost",
    "Repeat buyers who want better suppliers, better prices and a better-organised trip",
    "Business owners in solar, agriculture, machinery and construction materials, beauty and fashion, or automotive",
    "Anyone thinking about joining the China–Africa Business & Investment Summit in April 2027",
  ],
  buyerTypes: [
    "First-time buyer",
    "I have bought from China before",
    "I already travel to China to buy",
  ],
} as const;

/** The session end, for calendar links. */
export function masterclassEnd(): Date {
  return new Date(new Date(masterclass.start).getTime() + masterclass.durationMinutes * 60_000);
}

/** "Wednesday 9 December 2026, 19:00" in the given zone (default: the host's). */
export function formatSession(date: Date, timeZone?: string, withZone = false): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
    ...(withZone ? { timeZoneName: "short" } : {}),
  }).format(date);
}
