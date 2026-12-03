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
      bio: "Leads MEEI Program and the China–Africa Business & Investment Summit in Guangzhou.",
      image: "/images/summit-2026/speakers/dr-daniel-deji-ayodele.webp",
    },
    {
      name: "Farel Honvoh",
      role: "Co-organiser, MEEI Program",
      bio: "Co-organises the summit. Led the Practical AI for Business session in 2026.",
      image: "/images/summit-2026/speakers/farel-honvoh.webp",
    },
  ],
  // The four steps on the page, shown as a journey. Keep each line short.
  topics: [
    { icon: "process", title: "The process", body: "From finding suppliers to getting your goods home" },
    { icon: "prepare", title: "What it takes", body: "Visa, budget and timing, before you book" },
    { icon: "arrive", title: "When you land", body: "Markets, factories, payments, getting around" },
    { icon: "deal", title: "The best of China", body: "Negotiate, build trust, buy right" },
  ],
  audience: [
    "First-time buyers",
    "Repeat buyers who want better suppliers and prices",
    "Business owners in solar, agriculture, machinery, beauty, fashion or auto",
    "Anyone planning the April 2027 trip to Guangzhou",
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
