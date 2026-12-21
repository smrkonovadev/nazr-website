// Content for the Community page (Figma WebReDesign "CommunityPage - Desktop", node 986:44509).
// Bracketed strings are the design's own placeholders: swap them for approved content.

export const INSTAGRAM_URL = "https://www.instagram.com/nazr.360/";
export const CONNECT_HREF = "/help#contact";

export const SECTION = {
  initiatives: "initiatives",
  join: "join",
} as const;

export const MARQUEE_WORDS = ["AWARENESS", "EDUCATION", "COMMUNITY", "CONVERSATIONS"];

export type Initiative = {
  title: string;
  body: string;
  image: string;
  alt: string;
  // Figma crops the photo with an offset fill; these are the same crops as object-positions
  // for the mobile (361 x 208) and desktop (696 x 400) frames.
  position?: { mobile: string; desktop: string };
};

// The design only fills in the first tab. Tabs 2 to 4 use drafted copy and the page's own
// event photos until approved ones are supplied.
export const INITIATIVES: Initiative[] = [
  {
    title: "WOMEN'S SAFETY AWARENESS",
    body: "Helping women understand and prioritise their personal safety, every day.",
    image: "/images/community/initiative-awareness.webp",
    alt: "A NAZR trainer showing a participant a self-defence hold in front of NAZR banners",
    position: { mobile: "50% 17.7%", desktop: "50% 19.6%" },
  },
  {
    title: "PERSONAL SAFETY EDUCATION",
    body: "Practical workshops on self-defence basics, situational awareness and what to do when something feels wrong.",
    image: "/images/community/event-2.webp",
    alt: "Women stretching on blue mats during a NAZR safety workshop",
  },
  {
    title: "COMMUNITY ENGAGEMENT",
    body: "Campus activities, workshops and community events that bring people together around safety.",
    image: "/images/community/event-1.webp",
    alt: "People talking together at a NAZR community evening",
  },
  {
    title: "SAFETY CONVERSATIONS",
    body: "Making it normal to talk about safety with friends, at work and on campus, so no one has to figure it out alone.",
    image: "/images/community/event-3.webp",
    alt: "A group of women in conversation around a table at a community session",
    // Shift the photo up in its frame: less wall on top, more of the table.
    position: { mobile: "50% 68%", desktop: "50% 68%" },
  },
];

// Figma's tag reads "[Year]": the year below is a stand-in until the campaign dates are confirmed.
export type Campaign = {
  tag: string;
  name: string;
  videoUrl: string;
  // A title frame from the reel (2s in), shown until it plays.
  poster: string;
};

export const CAMPAIGNS: Campaign[] = [
  {
    tag: "2026",
    name: "Self-defence in action",
    videoUrl: "/videos/community-self-defence.mp4",
    poster: "/images/community/community-self-defence-poster.webp",
  },
  {
    tag: "2026",
    name: "Safety starts with a conversation",
    videoUrl: "/videos/community-safety-conversations.mp4",
    poster: "/images/community/community-safety-conversations-poster.webp",
  },
];

export type CommunityEvent = {
  day: string;
  monthYear: string;
  kind: string;
  name: string;
  location: string;
  image: string;
  alt: string;
  // Mobile (Figma Nazr 2:4392) frames some photos differently: its own photo and crop for the 315 x 282 card.
  mobileImage?: string;
  mobilePosition?: string;
};

export const EVENTS: CommunityEvent[] = [
  {
    day: "8",
    monthYear: "SEP 2026",
    kind: "COLLEGE SAFETY WORKSHOP",
    name: "NAZR Andaaz",
    location: "Jai Hind College, Mumbai",
    image: "/images/community/Image Placeholder.png",
    mobileImage: "/images/community/event-andaaz-mobile.webp",
    alt: "Students collaborating around a table during the NAZR Andaaz workshop at Jai Hind College",
  },
  {
    day: "26",
    monthYear: "SEP 2026",
    kind: "COMMUNITY EVENT",
    name: "Fight Social",
    location: "WCMMA Gurgaon, Delhi",
    image: "/images/community/event-1.webp",
    alt: "People talking together in front of NAZR banners at Fight Social",
  },
  {
    day: "27",
    monthYear: "SEP 2026",
    kind: "SELF-DEFENCE WORKSHOP",
    name: "Girls. Powered. By NAZR",
    location: "Combat Lab, Delhi",
    image: "/images/community/Image Placeholder (1).png",
    mobileImage: "/images/community/event-girls-powered-mobile.webp",
    mobilePosition: "0% 50%",
    alt: "Participants training with pads during the Girls. Powered. By NAZR self-defence workshop",
  },
];

// "Voices of the Community – Alt 1: Featured Mosaic" (Figma WebReDesign 806:22744).
export type Voice = { quote: string; initial: string; name: string; context: string };

export const FEATURED_VOICE: Voice = {
  quote: "Need for today.",
  initial: "S",
  name: "Student",
  context: "Jai Hind College safety session",
};

export const VOICE_QUOTES: Voice[] = [
  { quote: '"Very useful app devised for women."', initial: "S", name: "Student", context: "Jai Hind College safety session" },
  { quote: '"Eye-opener."', initial: "S", name: "Student", context: "Jai Hind College safety session" },
  {
    quote: '"Amazing." The word three different students chose to describe NAZR.',
    initial: "3",
    name: "3 students",
    context: "Jai Hind College safety session",
  },
];

export const VOICE_MILESTONE = {
  label: "Community milestone",
  figure: "96",
  text: "People, primarily women, visited WCMMA and Combat Lab in one weekend, including women trying combat training for the first time.",
  context: "WCMMA x Combat Lab weekend",
};

export const VOICE_FOLLOW_UP = {
  label: "Community follow-up",
  text: "2 women from Girls. Powered. by NAZR showed keen interest in Combat Lab’s free self-defence classes. When we followed up, 1 said she’s looking to join Combat Lab to train.",
  context: "Girls. Powered. by NAZR x Combat Lab",
};
