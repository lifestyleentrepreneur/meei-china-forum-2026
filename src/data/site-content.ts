import type {
  NavItem,
  SummitHighlight,
  ImpactFact,
  WhyAttendItem,
  Speaker,
  TicketPackage,
  AttendeeType,
  FAQ,
  ContactDetails,
  PartnerPlaceholder,
  MediaConfig,
  AgendaDay,
  PastSpeaker,
  Testimonial,
  GalleryPhoto,
  FocusSector,
  ProgrammeDay2027,
  Pass2027,
} from "@/types";

export const siteConfig = {
  siteName: "MEEI Program",
  siteUrl: "https://chinasummit.meeihub.com",
  organizer: "MEEI Program",
  organizerTagline: "Bridging the Gap, Creating Success",
  eventName: "China–Africa Business & Investment Summit 2026",
  eventNameShort: "MEEI 2026",
  theme: "From Dependency to Prosperity",
  themeDescription:
    "Building Sustainable Africa–China Trade, Investment and Industrial Partnerships",
  dates: "17–21 October 2026",
  dateStart: "2026-10-17",
  dateEnd: "2026-10-21",
  registrationCloses: "31 August 2026",
  venue: "Vienna International Hotel",
  venueAddress: "No. 603, Sanyuanli Avenue, Yuexiu, Guangzhou, Guangdong, China",
  venueCity: "Guangzhou, China",
  closingMessages: [
    { text: "STRONGER TOGETHER", color: "green" },
    { text: "PROSPEROUS TOGETHER", color: "gold" },
    { text: "SUSTAINABLE TOGETHER", color: "ivory" },
  ],
  metaTitle:
    "China–Africa Business & Investment Summit 2026 | MEEI Program",
  metaDescription:
    "Join the China–Africa Business & Investment Summit 2026 in Guangzhou, China, on 17–21 October 2026. Explore trade, investment, manufacturing, market access, business matchmaking, and sustainable industrial partnerships.",
  canonicalUrl: "https://chinasummit.meeihub.com",
  themeColor: "#050806",
};

// Next edition, promoted on the homepage. Dates, venue, sectors and programme
// shape come from the organisers' strategy call of 21 November 2026: five
// nights, arrival Wed 14 April, departure Mon 19 April, at the 2026 hotel (the
// working venue). Registration opened on 1 December 2026. Since 4 December
// 2026 the site shows no prices (Dr. Daniel's call): people register as an
// international or a local delegate, and the team emails the price and the
// payment links afterwards. Prices and links stay in passes2027/chinaPass2027.
export const nextSummit = {
  eventName: "China–Africa Business & Investment Summit 2027",
  dates: "14–19 April 2027",
  dateStart: "2027-04-14",
  dateEnd: "2027-04-19",
  city: "Guangzhou, China",
  venue: "Vienna International Hotel",
  venueAddress: siteConfig.venueAddress,
  positioning: "Business & investment opportunities in five sectors",
  metaTitle: "China–Africa Business & Investment Summit 2027 | MEEI Program",
  metaDescription:
    "The China–Africa Business & Investment Summit returns to Guangzhou on 14–19 April 2027: the Canton Fair, a summit day with B2B meetings in five sectors, factory visits and an award night. Registration is open for international delegates and for people already living in China.",
};

// The five focus sectors agreed on 21 November 2026. Registration asks each
// delegate to pick theirs, and the Chinese companies we invite come from these
// sectors. Logistics and finance join as partners, not as sectors.
export const focusSectors2027: FocusSector[] = [
  {
    id: "energy",
    title: "Renewable Energy & Solar Technology",
    shortTitle: "Renewable energy",
    description:
      "Solar panels, lithium batteries and power systems for markets that need reliable power.",
  },
  {
    id: "agriculture",
    title: "Agriculture & Agro-Processing",
    shortTitle: "Agriculture",
    description:
      "Tractors, heavy equipment and food-processing machinery, from the field to the factory.",
  },
  {
    id: "manufacturing",
    title: "Manufacturing, Machinery & Construction Materials",
    shortTitle: "Manufacturing & construction",
    description:
      "Production equipment, industrial machinery and building materials.",
  },
  {
    id: "consumer",
    title: "Beauty, Fashion & Consumer Products",
    shortTitle: "Beauty & fashion",
    description:
      "Beauty products, fashion and everyday consumer goods to source and bring to market.",
  },
  {
    id: "automotive",
    title: "Automotive & Electric Mobility",
    shortTitle: "Automotive & e-mobility",
    description:
      "Cars, electric vehicles and mobility solutions, straight from Chinese manufacturers.",
  },
];

// Day-by-day plan from the 21 November call. Detailed timings are not public.
// The Canton Fair's spring session usually opens on 15 April; confirm on
// cantonfair.org.cn once the 2027 dates are official.
export const programme2027: ProgrammeDay2027[] = [
  {
    id: "arrival",
    date: "14",
    weekday: "Wednesday",
    title: "Arrival & Welcome Party",
    description:
      "Arrive in Guangzhou, check in and join the welcome briefing, then the welcome party at the hotel.",
  },
  {
    id: "canton-fair",
    date: "15",
    weekday: "Thursday",
    title: "Canton Fair, Opening Day",
    description:
      "Walk the Canton Fair on its opening day with our Chinese partners, and meet suppliers on the floor.",
  },
  {
    id: "summit",
    date: "16",
    weekday: "Friday",
    title: "The Summit",
    description:
      "The China–Africa Business & Investment Summit, with a B2B area organised by sector and Chinese companies exhibiting at their booths.",
    flagship: true,
  },
  {
    id: "factories",
    date: "17",
    weekday: "Saturday",
    title: "Factory Visits",
    description:
      "See production first-hand and talk to the people who make the products you buy.",
  },
  {
    id: "closing",
    date: "18",
    weekday: "Sunday",
    title: "Closing Ceremony & Award Night",
    description: "The week closes with the closing ceremony and award night.",
  },
  {
    id: "departure",
    date: "19",
    weekday: "Monday",
    title: "Check-Out & Departure",
    description: "Check out and travel home with new partners and contacts.",
  },
];

// The two 2027 passes, set by the organisers on 1 December 2026. Not shown on
// the site since 4 December 2026: /api/register uses them to build each
// registrant's prefilled payment links, which the team emails. Card payments
// go through Stripe payment links on HONVOH LLC's account (moved from MANDE on
// 3 December 2026); the site adds the delegate's email and Airtable record id
// to the link so each payment can be matched to its registration.
export const passes2027: Pass2027[] = [
  {
    id: "double",
    name: "Double Room",
    price: 1500,
    priceDisplay: "$1,500",
    roomNote: "Your room is shared with another delegate",
    airtableRoom: "Double room (shared)",
    stripeUrl: "https://buy.stripe.com/9B63cv2AW4vq4Jh3g93Ru0p",
  },
  {
    id: "single",
    name: "Single Room",
    price: 2000,
    priceDisplay: "$2,000",
    roomNote: "A private room for you alone",
    airtableRoom: "Single room",
    stripeUrl: "https://buy.stripe.com/6oUcN5a3o6Dy7Vt2c53Ru0q",
  },
];

// The In-China Pass, set by the organisers on 3 December 2026, for people who
// already live in China: the summit day and the award night, no hotel. Not
// shown on the site; local delegates get it by email after registering.
export const chinaPass2027: Pass2027 = {
  id: "china",
  name: "In-China Pass",
  price: 200,
  priceDisplay: "$200",
  roomNote: "For people already living in China. No hotel room",
  airtableRoom: "In-China Pass (no hotel)",
  stripeUrl: "https://buy.stripe.com/5kQ3cv5N86Dyb7FdUN3Ru0r",
};

export const chinaPassIncludes2027 = [
  "Summit Day with B2B meetings in your sector, Friday 16 April",
  "Closing Ceremony & Award Night, Sunday 18 April",
  "At the Vienna International Hotel, Guangzhou",
];

// The two ways to register since 4 December 2026, chosen on /register and
// saved as "Delegate Type" in Airtable. No prices on the site.
export type DelegateTypeId = "international" | "local";
export const delegateTypes2027: {
  id: DelegateTypeId;
  name: string;
  tagline: string;
  airtable: string;
  includes: string[];
}[] = [
  {
    id: "international",
    name: "International delegate",
    tagline: "You travel to China for the full week",
    airtable: "International delegate",
    includes: [
      "5 nights at the Vienna International Hotel",
      "Welcome party, Canton Fair day, factory visits",
      "Summit day with B2B meetings in your sector",
      "Closing ceremony and award night",
      "Invitation letter for your visa",
    ],
  },
  {
    id: "local",
    name: "Local delegate",
    tagline: "You already live in China",
    airtable: "Local delegate (in China)",
    includes: [
      "Summit day with B2B meetings in your sector, Friday 16 April",
      "Closing ceremony and award night, Sunday 18 April",
      "No hotel: you join us at the venue",
    ],
  },
];

export const chinaPassExcludes2027 = [
  "Hotel nights",
  "Welcome party, Canton Fair day and factory visits (Delegate Pass only)",
  "Travel to and within Guangzhou",
];

// What every 2027 pass includes. Only what the agreed programme and the room
// options make certain: airport transfers and meals are not confirmed yet, so
// they are not listed (see plan/open-questions.md in MEEI-Summit-2027).
export const passIncludes2027 = [
  "5 nights at the Vienna International Hotel, 14 to 19 April",
  "Welcome party at the hotel",
  "Canton Fair day with our Chinese partners",
  "Summit day with B2B meetings in your sector",
  "Factory visits",
  "Closing ceremony and award night",
  "Invitation letter and visa supporting documents",
];

export const passExcludes2027 = [
  "International flights",
  "Visa fees: you apply for your visa yourself",
];

export const registrationRules2027 = [
  {
    id: "room",
    title: "Register in 2 minutes",
    body: "Tell us whether you travel to China or already live there, and pick your sector.",
  },
  {
    id: "online",
    title: "Get your pass details by email",
    body: "We email you the price for your pass and how to pay, by card or bank transfer. You pay in full before arrival.",
  },
  {
    id: "sector",
    title: "Choose your sector",
    body: "Pick your sector when you register, so we can match you with the right companies.",
  },
  {
    id: "visa",
    title: "Visa documents",
    body: "We send your invitation letter and supporting documents. You apply for your visa yourself.",
  },
];

// ── The 2026 edition, shown on the homepage as proof for 2027 ──────────────
// Facts come from the MEEI production files (programme, speaker backdrops,
// appreciation letters). Quotes are word-for-word from the interview audio;
// never paraphrase or invent one. Attendance and country counts are left out
// on purpose until MEEI approves publishing them.

export const edition2026 = {
  summitDay: "19 October 2026",
  venue: "Vienna International Hotel",
  city: "Guangzhou, China",
  theme: "From Dependency to Prosperity",
  recapVideo: "/videos/summit-2026-recap.mp4",
  recapPoster: "/images/summit-2026/recap-poster.jpg",
  voicesVideo: "/videos/summit-2026-voices.mp4",
  voicesPoster: "/images/summit-2026/voices-poster.jpg",
  dayHighlights: [
    "A welcome address by Dr. Daniel Deji Ayodele, President of MEEI Program",
    "Keynotes by Lillian Wen and Dr. Tope Mark-Odigie, whose GROW framework took delegates “beyond importation”",
    "High-Level Panel One on trade, finance, energy and market opportunities",
    "A hands-on Practical AI for Business session",
    "Business presentations, B2B networking and delegate certificates",
  ],
};

export const gallery2026: GalleryPhoto[] = [
  { src: "/images/summit-2026/gallery/01-closing-group-photo.jpg", alt: "Speakers and delegates in the closing group photo of the 2026 summit in Guangzhou" },
  { src: "/images/summit-2026/gallery/02-welcome-address-dr-daniel.jpg", alt: "Dr. Daniel Deji Ayodele gives the welcome address" },
  { src: "/images/summit-2026/gallery/03-keynote-lillian-wen.jpg", alt: "Lillian Wen delivers the opening keynote" },
  { src: "/images/summit-2026/gallery/04-keynote-dr-tope.jpg", alt: "Dr. Tope Mark-Odigie delivers her keynote, Beyond Importation" },
  { src: "/images/summit-2026/gallery/05-high-level-panel-one.jpg", alt: "High-Level Panel One on stage" },
  { src: "/images/summit-2026/gallery/06-full-room-panel.jpg", alt: "A full room of delegates during the panel" },
  { src: "/images/summit-2026/gallery/07-practical-ai-session.jpg", alt: "The Practical AI for Business session, seen from the stage" },
  { src: "/images/summit-2026/gallery/08-networking-wechat.jpg", alt: "Delegates exchange WeChat contacts during networking" },
  { src: "/images/summit-2026/gallery/09-delegates-applauding.jpg", alt: "Chinese delegates applauding a speaker" },
  { src: "/images/summit-2026/gallery/10-delegate-certificate.jpg", alt: "A delegate receives a certificate of participation" },
  { src: "/images/summit-2026/gallery/11-african-delegates.jpg", alt: "Group photo of African delegates" },
  { src: "/images/summit-2026/gallery/12-chinese-delegates.jpg", alt: "Group photo of Chinese delegates and partners" },
];

export const speakers2026: PastSpeaker[] = [
  {
    id: "dr-daniel-deji-ayodele",
    name: "Dr. Daniel Deji Ayodele",
    titles: ["President & Executive Director, MEEI Program"],
    session: "Welcome Address",
    topic: "From Dependency to Prosperity",
    image: "/images/summit-2026/speakers/dr-daniel-deji-ayodele.webp",
  },
  {
    id: "lillian-wen",
    name: "Lillian Wen",
    titles: ["China Country Representative", "CEO, Sauri Auto & Logistics"],
    session: "Keynote",
    topic: "Strengthening China–Africa Business Partnerships",
    image: "/images/summit-2026/speakers/lillian-wen.webp",
  },
  {
    id: "dr-tope-mark-odigie",
    name: "Dr. Tope Mark-Odigie",
    titles: ["CEO, REB360", "Wealth Coach · Author"],
    session: "Keynote",
    topic: "Beyond Importation",
    image: "/images/summit-2026/speakers/dr-tope-mark-odigie.webp",
  },
  {
    id: "lucius-obinna-unegbu",
    name: "Lucius Obinna Unegbu",
    titles: ["Co-Founder & COO, Bullring Finance"],
    session: "High-Level Panel One",
    topic: "Trade finance for growing importers",
    image: "/images/summit-2026/speakers/lucius-obinna-unegbu.webp",
  },
  {
    id: "lara-netherlands",
    name: "Lara Netherlands",
    titles: ["Head of Africa, Kinpower New Energy", "Founder & CEO, Tilapia Solutions"],
    session: "High-Level Panel One",
    topic: "Renewable energy and bridging the information gap",
    image: "/images/summit-2026/speakers/lara-netherlands.webp",
  },
  {
    id: "guy-marcel",
    name: "Guy Marcel",
    titles: ["CEO, Rosalia Plus SARL"],
    session: "Panel One · Business Presentation",
    topic: "Lessons from building a business in China",
    image: "/images/summit-2026/speakers/guy-marcel.webp",
  },
  {
    id: "sylvanus-ngeh",
    name: "Sylvanus Ngeh",
    titles: ["Transit & Customs, Douala–Bangui"],
    session: "Business Presentation",
    topic: "Moving goods from China to Cameroon and the Central African Republic",
    image: "/images/summit-2026/speakers/sylvanus-ngeh.webp",
  },
  {
    id: "farel-honvoh",
    name: "Farel Honvoh",
    titles: ["Co-organizer, MEEI Program"],
    session: "Practical AI Session · Panel Moderator",
    topic: "Practical AI for Business",
    image: "/images/summit-2026/speakers/farel-honvoh.webp",
  },
];

export const testimonials2026: Testimonial[] = [
  {
    id: "peter-nkwetesing",
    quote:
      "I knew that I was coming to buy my luggage, go and sell in Cameroon and get money. But from this conference… my community must feel the impact.",
    name: "Peter Zaolefack Nkwetesing",
    role: "Delegate · Infracom, Cameroon",
  },
  {
    id: "jelius-nkengateh",
    quote: "I don't think one of us that attend this event will go out empty-handed.",
    name: "Jelius Nkengateh",
    role: "Delegate · Cameroon",
  },
  {
    id: "aloysius-nguatem",
    quote: "She brought us the realities of Africa, not the shining part of China.",
    name: "Ngoasong Aloysius Nguatem Jr",
    role: "Delegate · Cameroon",
    context: "On Dr. Tope Mark-Odigie's keynote",
  },
  {
    id: "fotabong-ajong",
    quote:
      "It's not the first time I'm attending the MEEI program, but this one is wonderfully amazing.",
    name: "Fotabong Ajong",
    role: "Returning MEEI delegate",
  },
  {
    id: "lara-netherlands",
    quote: "If any business wants to thrive, adaptability is your key.",
    name: "Lara Netherlands",
    role: "Panelist · Head of Africa, Kinpower New Energy",
  },
  {
    id: "lillian-wen",
    quote: "Just come and make your decision.",
    name: "Lillian Wen",
    role: "Keynote speaker · CEO, Sauri Auto & Logistics",
    context: "Her advice to African entrepreneurs",
  },
];

export const navigationItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Highlights", href: "/#highlights" },
  { label: "Speakers", href: "/#speakers" },
  { label: "Registration", href: "/#registration" },
  { label: "Venue", href: "/#venue" },
  { label: "Contact", href: "/#contact" },
];

export const summitHighlights: SummitHighlight[] = [
  {
    id: "investment",
    icon: "investment",
    heroImage: "/images/CRO00278.jpg",
    title: "Investment Opportunities",
    description:
      "Explore potential investment sectors, emerging markets, and cross-border business opportunities.",
    tagline: "Discover Africa's fastest-growing investment frontiers",
    body: [
      "Africa represents one of the world's most dynamic investment frontiers, with rapidly growing economies, a young and expanding middle class, and untapped resource and infrastructure potential. MEEI 2026 connects capital with opportunity, directly and efficiently.",
      "Delegates will engage in curated investment presentations, sector-specific panels, and one-on-one meetings with government and private sector representatives from across the continent. Whether your focus is infrastructure, energy, agribusiness, technology, or consumer markets, the summit provides a structured environment to explore real investment opportunities.",
    ],
    keyBenefits: [
      "Connect directly with African government and private-sector investment representatives",
      "Gain first-hand insight into sector-specific return profiles and risk environments",
      "Explore infrastructure, energy, agribusiness, fintech, and manufacturing opportunities",
      "Understand regulatory frameworks, incentive structures, and risk mitigation strategies",
    ],
    whoFor: [
      "Institutional investors and asset managers",
      "Family offices and high-net-worth individuals",
      "Venture capital and private equity firms",
      "Development finance institutions and impact investors",
    ],
  },
  {
    id: "manufacturing",
    icon: "manufacturing",
    heroImage: "/images/DSC_1067.JPG",
    title: "Manufacturing Partnerships",
    description:
      "Connect with manufacturers, industrial operators, suppliers, and potential production partners.",
    tagline: "Connect with China's industrial ecosystem",
    body: [
      "China's manufacturing ecosystem is among the most advanced and diversified in the world. MEEI 2026 creates a direct bridge between African businesses seeking production partners and Chinese manufacturers ready to expand their footprint across the continent.",
      "From electronics and textiles to agricultural processing, construction materials, and industrial machinery, the summit provides a platform to explore contract manufacturing, joint ventures, technology transfer, and supply chain integration. Participants leave with actionable relationships and a clearer roadmap to industrial partnership.",
    ],
    keyBenefits: [
      "Access China's advanced manufacturing capabilities, technology, and supply chains",
      "Identify contract manufacturing, OEM, and joint venture opportunities",
      "Explore established industrial zones and special economic areas",
      "Build long-term supplier, production, and technology transfer relationships",
    ],
    whoFor: [
      "African manufacturers seeking Chinese technology and production partners",
      "Chinese manufacturers planning Africa market entry or expansion",
      "Supply chain and logistics specialists",
      "Industrial zone developers and SEZ administrators",
    ],
  },
  {
    id: "trade",
    icon: "export",
    heroImage: "/images/DSC_0235.JPG",
    title: "Trade & Export Development",
    description:
      "Gain practical insight into expanding trade, improving export readiness, and accessing new markets.",
    tagline: "Navigate Africa–China trade pathways with confidence",
    body: [
      "Bilateral trade between Africa and China has grown significantly over the past two decades, yet the full potential of this relationship remains largely untapped. MEEI 2026 focuses on identifying the practical pathways, logistical, financial, regulatory, and relational, that unlock that potential.",
      "Sessions on trade facilitation, export readiness, customs and compliance, trade finance, and market intelligence are designed to give delegates a clear, actionable picture of how to grow cross-border trade. Participants will meet buyers, distributors, freight forwarders, and trade support organizations from both regions.",
    ],
    keyBenefits: [
      "Learn export readiness best practices tailored to both African and Chinese markets",
      "Engage with trade finance, insurance, and logistics specialists",
      "Understand tariff structures, trade agreements, and compliance requirements",
      "Meet buyers, distributors, and trade facilitation partners from both continents",
    ],
    whoFor: [
      "Exporters and importers across all sectors",
      "Trade finance and insurance professionals",
      "Logistics, freight, and shipping companies",
      "Chamber of commerce and trade association representatives",
    ],
  },
  {
    id: "matchmaking",
    icon: "b2b",
    heroImage: "/images/DSC_0802.JPG",
    title: "B2B Matchmaking Sessions",
    description:
      "Participate in focused networking opportunities designed to encourage relevant business connections.",
    tagline: "Structured one-on-one meetings with the right business partners",
    body: [
      "Random networking rarely produces the results that structured business matchmaking does. The MEEI 2026 B2B Matchmaking Programme pre-schedules targeted meetings between delegates based on declared business objectives, sector, and geographic focus, maximising the value of every hour at the summit.",
      "Each matchmaking participant completes a business profile before the event, enabling our coordination team to arrange meetings with the most relevant counterparts. Dedicated matchmaking zones and coordinators ensure sessions run smoothly and that follow-up opportunities are captured and supported.",
    ],
    keyBenefits: [
      "Pre-scheduled meetings with vetted, qualified, and relevant businesses",
      "Profile-based matching aligned to your sector and business objectives",
      "Dedicated matchmaking coordinators present throughout the summit",
      "Follow-up facilitation and post-summit relationship support",
    ],
    whoFor: [
      "Business development and partnership professionals",
      "CEOs and founders actively seeking distribution or investment partners",
      "Procurement and sourcing managers",
      "Investment scouts and business development representatives",
    ],
  },
  {
    id: "dialogue",
    icon: "parliament",
    heroImage: "/images/CRO00023.jpg",
    title: "Government & Private Sector Dialogue",
    description:
      "Engage in conversations around policy, investment, industry, and sustainable economic cooperation.",
    tagline: "Where policy and commerce converge",
    body: [
      "Sustainable economic growth between Africa and China depends not only on business deals but on the policy environments that enable them. MEEI 2026 brings government representatives, regulators, multilateral institutions, and senior business leaders into the same room, creating a rare and productive dialogue.",
      "Roundtables and panel sessions explore investment facilitation, trade policy, industrial cooperation frameworks, and the future of bilateral agreements. These conversations are designed to produce tangible outcomes: shared declarations, new frameworks, and the relationships that make future cooperation possible.",
    ],
    keyBenefits: [
      "Engage with ministers, regulators, and senior officials from both regions",
      "Understand the policy landscape shaping Africa–China economic cooperation",
      "Participate in roundtables on investment facilitation and trade policy reform",
      "Contribute to declarations and frameworks shaping future bilateral agreements",
    ],
    whoFor: [
      "Government representatives, ministers, and diplomats",
      "Policy advisors, think-tank leaders, and academics",
      "Senior corporate executives engaging in government relations",
      "Multilateral development organization representatives",
    ],
  },
  {
    id: "factory",
    icon: "factory",
    heroImage: "/images/DSC_1005.JPG",
    title: "Factory Visits & Business Tours",
    description:
      "Discover selected business and industrial environments through organized professional visits.",
    tagline: "See China's industrial capabilities first-hand",
    body: [
      "No presentation or pitch deck replaces the experience of seeing a production facility operating at scale. MEEI 2026 organizes curated visits to selected Guangzhou industrial facilities, giving delegates direct, unmediated access to the manufacturing capabilities, technologies, and processes that define China's industrial ecosystem.",
      "Each visit is professionally organized and accompanied by briefings from facility management and technical teams. Delegates leave with a concrete understanding of production capacity, quality standards, lead times, and the practical requirements of establishing a manufacturing relationship.",
    ],
    keyBenefits: [
      "Curated visits to Guangzhou's leading industrial facilities and business parks",
      "Direct engagement with factory management and technical operations teams",
      "First-hand understanding of production capacity, technology, and quality standards",
      "Identify real-time sourcing, manufacturing, and partnership opportunities on-site",
    ],
    whoFor: [
      "African entrepreneurs and businesses exploring Chinese manufacturing",
      "Procurement and sourcing specialists",
      "Investors assessing manufacturing or industrial assets",
      "Engineers, product managers, and supply chain strategists",
    ],
  },
  {
    id: "market-access",
    icon: "map",
    heroImage: "/images/DSC_0235.JPG",
    title: "Africa–China Market Access Strategies",
    description:
      "Learn about practical approaches to entering, navigating, and developing Africa–China markets.",
    tagline: "Practical frameworks for entering and navigating new markets",
    body: [
      "Entering a new market, whether in Africa or in China, requires more than ambition. It requires market intelligence, regulatory knowledge, distribution networks, and trusted local relationships. MEEI 2026 addresses all of these through dedicated market access sessions led by practitioners with real on-the-ground experience.",
      "Content covers consumer trends, distribution infrastructure, regulatory pathways, digital commerce, and go-to-market strategy, both for African businesses entering China and for Chinese businesses expanding across the continent. Delegates gain frameworks, contacts, and clarity.",
    ],
    keyBenefits: [
      "Understand market entry strategies, distribution networks, and regulatory pathways",
      "Learn from businesses that have successfully entered African and Chinese markets",
      "Access market intelligence on consumer trends, demand sectors, and competitive dynamics",
      "Develop go-to-market strategies with advisors who know both markets",
    ],
    whoFor: [
      "Businesses planning African or Chinese market entry",
      "Marketing, distribution, and e-commerce strategists",
      "Retail, consumer goods, and FMCG sector players",
      "Consultants and advisors specializing in Africa–China trade",
    ],
  },
];

export const impactFacts: ImpactFact[] = [
  {
    value: "5",
    label: "Days",
    description: "Summit Duration",
  },
  {
    value: "7",
    label: "Focus Areas",
    description: "Business and Investment Priorities",
  },
  {
    value: "GZ",
    label: "Guangzhou",
    description: "Host City",
  },
  {
    value: "2026",
    label: "Edition",
    description: "Summit Edition",
  },
];

export const whyAttendItems: WhyAttendItem[] = [
  { text: "Explore Africa–China trade and investment opportunities" },
  { text: "Build strategic relationships with business stakeholders" },
  { text: "Gain insight into industrial and market-access strategies" },
  { text: "Participate in focused business matchmaking" },
  {
    text: "Engage with conversations shaping sustainable partnerships",
  },
];

export const speakerPlaceholders: Speaker[] = [
  {
    id: "speaker-daniel",
    name: "Dr Daniel",
    role: "Founder & Convener",
    organization: "MEEI Program",
    country: null,
    image: "/images/speakers/daniel.jpg",
    bio: "Founder of the MEEI Program and a leading voice in Africa–China economic cooperation, Dr Daniel has spent his career building practical bridges for trade, investment, and industrial partnership between the two regions.",
    featured: true,
  },
  {
    id: "speaker-farel",
    name: "Farel Honvoh",
    role: "Co-organizer",
    organization: "MEEI Program",
    country: null,
    image: "/images/speakers/farel.jpg",
    bio: "Entrepreneur and AI engineer building technological solutions for businesses. Farel bridges African and Chinese markets, helping companies apply technology and cross-border partnerships to enter, scale, and operate across both regions.",
    featured: true,
  },
];

export const ticketPackages: TicketPackage[] = [
  {
    id: "delegate",
    name: "Delegate Pass",
    priceLabel: "Price to be announced",
    description:
      "Access to all plenary sessions, panel discussions, and summit networking events.",
    features: [
      "Full summit access",
      "Networking events",
      "Summit materials",
      "Certificate of attendance",
    ],
    highlighted: false,
    badge: null,
    passSlug: "delegate",
  },
  {
    id: "business",
    name: "Business Matchmaking Pass",
    priceLabel: "Price to be announced",
    description:
      "Includes delegate access plus participation in the structured B2B matchmaking programme.",
    features: [
      "Everything in Delegate Pass",
      "B2B matchmaking sessions",
      "Business directory listing",
      "Priority networking access",
    ],
    highlighted: true,
    badge: null,
    passSlug: "business",
  },
  {
    id: "vip",
    name: "VIP Delegation Pass",
    priceLabel: "Price to be announced",
    description:
      "Premium access with enhanced privileges and dedicated support throughout the summit.",
    features: [
      "Everything in Business Matchmaking Pass",
      "VIP networking reception",
      "Dedicated liaison support",
      "Factory visits & business tours",
    ],
    highlighted: false,
    badge: "PREMIUM",
    passSlug: "vip",
  },
];

export const attendeeTypes: AttendeeType[] = [
  {
    id: "investors",
    icon: "TrendingUp",
    title: "Investors",
    description:
      "Individuals and institutions exploring cross-border investment in Africa and China.",
  },
  {
    id: "entrepreneurs",
    icon: "Lightbulb",
    title: "Entrepreneurs",
    description:
      "Business founders seeking international expansion, partnerships, or market entry.",
  },
  {
    id: "manufacturers",
    icon: "Factory",
    title: "Manufacturers",
    description:
      "Industrial operators interested in production partnerships and supply-chain development.",
  },
  {
    id: "trade",
    icon: "Package",
    title: "Exporters and Importers",
    description:
      "Trade professionals seeking new markets, routes, and business relationships.",
  },
  {
    id: "government",
    icon: "Landmark",
    title: "Government Representatives",
    description:
      "Officials engaged in trade, investment, and economic development policy.",
  },
  {
    id: "agencies",
    icon: "Globe",
    title: "Trade and Investment Agencies",
    description:
      "Bodies that promote international trade, foreign direct investment, and economic cooperation.",
  },
  {
    id: "associations",
    icon: "Users",
    title: "Business Associations",
    description:
      "Industry groups and chambers of commerce representing member interests across sectors.",
  },
  {
    id: "corporate",
    icon: "Building",
    title: "Corporate Leaders",
    description:
      "Executives and decision-makers from companies active in African or Chinese markets.",
  },
  {
    id: "industrial",
    icon: "Wrench",
    title: "Industrial Operators",
    description:
      "Companies involved in manufacturing, processing, logistics, and industrial development.",
  },
  {
    id: "services",
    icon: "Briefcase",
    title: "Professional Service Providers",
    description:
      "Legal, financial, consulting, and advisory professionals supporting international business.",
  },
];

export const faqs: FAQ[] = [
  {
    id: "dates",
    question: "When does the summit take place?",
    answer:
      "From Wednesday 14 to Monday 19 April 2027 in Guangzhou, China: arrival and welcome party on the 14th, the Canton Fair on the 15th, the summit day on the 16th, factory visits on the 17th, the closing ceremony and award night on the 18th, and departure on the 19th.",
  },
  {
    id: "venue",
    question: "Where will the summit take place?",
    answer:
      "At the Vienna International Hotel in Guangzhou, the hotel that hosted the 2026 edition. The welcome party, the summit day and the award night all take place at the hotel.",
  },
  {
    id: "sectors",
    question: "Which sectors does the summit focus on?",
    answer:
      "Five: renewable energy and solar technology; agriculture and agro-processing; manufacturing, industrial machinery and construction materials; beauty, fashion and consumer products; and automotive and electric mobility. You choose your sector when you register, so we can match you with the right Chinese companies.",
  },
  {
    id: "who",
    question: "Who should attend?",
    answer:
      "Entrepreneurs, importers, distributors and investors who want to source from, partner with or invest alongside Chinese companies in one of the five focus sectors, and the business associations and organisations that support them.",
  },
  {
    id: "exhibit",
    question: "Can Chinese companies exhibit?",
    answer:
      "Yes. Chinese companies from the five focus sectors can take a booth in the B2B area on the summit day to meet African buyers and partners. Write to info@meeiprogram.org for details.",
  },
  {
    id: "pricing",
    question: "How much does it cost, and how do I pay?",
    answer:
      "Register first: tell us whether you are an international delegate or already live in China. We then email you the price for your pass and how to pay, by card online or by bank transfer. You pay in full before arrival.",
  },
  {
    id: "visa",
    question: "Do you help with visas?",
    answer:
      "Yes. MEEI Program sends registered delegates an invitation letter and the supporting documents for their visa application. Delegates then apply for the visa themselves and pay the visa fees.",
  },
  {
    id: "registration",
    question: "How do I register?",
    answer:
      "Registration is open. On the registration page, choose your room and your sector, fill in your details, then pay by card or by bank transfer to confirm your place.",
  },
  {
    id: "contact",
    question: "How can I contact the organizers?",
    answer:
      "You can reach the organizing team by email at info@meeiprogram.org, by phone at +86 130 2203 1801 or +90 531 965 7443, or through the contact section on this website.",
  },
];

export const contactDetails: ContactDetails = {
  email: "info@meeiprogram.org",
  phones: [
    { label: "China", number: "+8613022031801", display: "+86 130 2203 1801" },
    {
      label: "Turkey",
      number: "+905319657443",
      display: "+90 531 965 7443",
    },
  ],
  website: "https://chinasummit.meeihub.com",
  websiteDisplay: "chinasummit.meeihub.com",
  venueShort: "Vienna International Hotel, Guangzhou, China",
  venueFull:
    "Vienna International Hotel, No. 603, Sanyuanli Avenue, Yuexiu, Guangzhou, Guangdong, China",
};

export const partnerPlaceholders: PartnerPlaceholder[] = [
  { id: "partner-1", label: "Partner logo", image: null },
  { id: "partner-2", label: "Partner logo", image: null },
  { id: "partner-3", label: "Partner logo", image: null },
  { id: "partner-4", label: "Partner logo", image: null },
  { id: "partner-5", label: "Partner logo", image: null },
  { id: "partner-6", label: "Partner logo", image: null },
];

export const agendaDays: AgendaDay[] = [
  {
    id: "day-1",
    date: "17 Oct",
    weekday: "Saturday",
    label: "Day 1",
    theme: "Arrival",
    sessions: [
      { time: "11:00", title: "Meet & Greet", description: "Guangzhou Baiyun International Airport." },
      { time: "13:00", title: "Airport Transfer", description: "Shuttle to Vienna International Hotel." },
      { time: "15:00", title: "Hotel Check-In", description: "Delegate pack: badge, programme booklet, welcome kit." },
      { time: "19:00", title: "Welcome Dinner", description: "Informal welcome & networking." },
    ],
  },
  {
    id: "day-2",
    date: "18 Oct",
    weekday: "Sunday",
    label: "Day 2",
    theme: "Full-Day Canton Fair Visit",
    sessions: [
      { time: "08:00", title: "Breakfast", description: "" },
      { time: "09:00", title: "Depart for the Canton Fair", description: "China Import & Export Fair." },
      { time: "All Day", title: "Full-Day Exhibition Visit", description: "Guided halls · sourcing meetings · exhibitor walk-throughs · B2B on the floor." },
      { time: "13:00", title: "Lunch", description: "At / near the Fair." },
      { time: "14:30", title: "Continued Sourcing & Meetings", description: "" },
      { time: "18:00", title: "Return to Hotel", description: "" },
    ],
  },
  {
    id: "day-3",
    date: "19 Oct",
    weekday: "Monday",
    label: "Day 3",
    theme: "The Summit",
    flagship: true,
    sessions: [
      { time: "09:30", title: "Registration & Networking", description: "Guest arrival, accreditation and introductions." },
      { time: "10:00", title: "Opening Ceremony & Welcome Remarks", description: "Welcome, summit objectives and introduction of special guests." },
      { time: "10:10", title: "Keynote Address", tag: "Keynote", description: "“From Dependency to Prosperity: Building Sustainable Africa–China Trade, Investment & Industrial Partnerships”" },
      { time: "10:30", title: "High-Level Panel I", tag: "Panel", description: "Infrastructure, Agriculture & Industrial Opportunities Between Africa and China." },
      { time: "11:15", title: "Q&A / Audience Engagement", description: "Practical questions and insights from delegates." },
      { time: "11:30", title: "Curated B2B Matchmaking & Networking", description: "Buyers, suppliers, investors and entrepreneurs meet around identified opportunities." },
      { time: "12:30", title: "Networking Lunch", description: "Lunch and relationship building." },
      { time: "13:15", title: "High-Level Panel II", tag: "Panel", description: "Trade, Finance, Investment & Market Access Between Africa and China." },
      { time: "14:00", title: "Q&A / Action Points", description: "Convert discussion into practical takeaways." },
      { time: "14:15", title: "Partnership & Recognition Session", description: "Recognition of strategic partners and announcement / signing of business collaborations." },
      { time: "14:35", title: "Closing Networking Session", description: "Final introductions, exchange of contacts and follow-up commitments." },
      { time: "14:50", title: "Closing Remarks & Group Photograph", description: "Official conclusion." },
      { time: "Free Time", title: "Rest & Private Meetings", description: "Delegates are free until the evening networking dinner." },
      { time: "18:30", title: "China–Africa Business Networking Dinner", description: "An informal evening of relationship building with delegates, speakers, Chinese business leaders and invited guests (18:30–20:30)." },
    ],
  },
  {
    id: "day-4",
    date: "20 Oct",
    weekday: "Tuesday",
    label: "Day 4",
    theme: "City Tour & Factory Visit",
    sessions: [
      { time: "07:00", title: "Breakfast", description: "" },
      { time: "08:00", title: "Depart Hotel", description: "Full-day Guangzhou City Tour & Factory Visit." },
      { time: "All Day", title: "City & Industrial Highlights", description: "Pearl River waterfront · Canton Tower · local factory / industrial tour." },
      { time: "13:00", title: "Lunch", description: "Local restaurant en route." },
      { time: "14:30", title: "Tour Continues", description: "" },
      { time: "18:00", title: "Return to Hotel", description: "Evening at leisure." },
    ],
  },
  {
    id: "day-5",
    date: "21 Oct",
    weekday: "Wednesday",
    label: "Day 5",
    theme: "Check-Out & Departure",
    sessions: [
      { time: "07:00", title: "Breakfast", description: "" },
      { time: "09:00", title: "Check-Out", description: "" },
      { time: "10:00", title: "Airport Transfers", description: "Transfers to Guangzhou Baiyun International Airport for departure." },
    ],
  },
];

// Payment details for the registration flow. Card payments use the per-pass
// Stripe links in passes2027. The bank accounts are the ones used in 2026; only
// the US dollar account shows an amount, because the naira and lira amounts
// for the 2027 prices are not set (delegates ask on WhatsApp).
export const paymentConfig = {
  // WhatsApp contacts (used for "send proof" and "questions"). Number = digits only.
  whatsapp: [
    { label: "Turkey", number: "905319657443", display: "+90 531 965 7443" },
  ],
  accounts: [
    {
      id: "usd",
      currency: "US Dollar",
      showsPassPrice: true,
      accountName: "Daniel Deji Ayodele",
      bank: "Türkiye Finans Katılım Bankası",
      iban: "TR680020600176042925910101",
      swift: "AFKBTRIS",
    },
    {
      id: "ngn",
      currency: "Nigerian Naira",
      showsPassPrice: false,
      accountName: "Ajoyo Global Touch",
      bank: "Fidelity Bank",
      accountNumber: "5600675013",
    },
    {
      id: "try",
      currency: "Turkish Lira",
      showsPassPrice: false,
      accountName: "Daniel Deji Ayodele",
      bank: "Türkiye Finans Katılım Bankası",
      iban: "TR520020600176042925910001",
      swift: "AFKBTRIS",
    },
  ],
};

export const countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda",
  "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain",
  "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
  "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria",
  "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada",
  "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros",
  "Congo (Brazzaville)", "Congo (Kinshasa)", "Costa Rica", "Côte d'Ivoire", "Croatia",
  "Cuba", "Cyprus", "Czechia", "Denmark", "Djibouti", "Dominica", "Dominican Republic",
  "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia",
  "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia",
  "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau",
  "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran",
  "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan",
  "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho",
  "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar",
  "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania",
  "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro",
  "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands",
  "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia",
  "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea",
  "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania",
  "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia",
  "Saint Vincent and the Grenadines", "Samoa", "San Marino", "São Tomé and Príncipe",
  "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore",
  "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea",
  "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland",
  "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo",
  "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States",
  "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen",
  "Zambia", "Zimbabwe",
];

export const mediaConfig: MediaConfig = {
  heroImage: null,
  heroImageAlt:
    "Hero media: Africa–China business partnership, Guangzhou skyline, trade and industry",
  trailerVideoUrl: process.env.NEXT_PUBLIC_SUMMIT_VIDEO_URL ?? null,
  trailerPoster: null,
  aboutVideoUrl: "https://youtu.be/YewDkNMUWzI",
  aboutPoster: null,
  venueImage: null,
  factoryVisitImage: null,
  matchmakingImage: null,
};
