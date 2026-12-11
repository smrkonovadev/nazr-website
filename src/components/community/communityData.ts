// Content for the Community page (Figma WebReDesign "CommunityPage - Desktop", node 528:8179).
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
    image: "/images/community/initiative-awareness.png",
    alt: "A NAZR trainer showing a participant a self-defence hold in front of NAZR banners",
    position: { mobile: "50% 17.7%", desktop: "50% 19.6%" },
  },
  {
    title: "PERSONAL SAFETY EDUCATION",
    body: "Practical workshops on self-defence basics, situational awareness and what to do when something feels wrong.",
    image: "/images/community/event-2.png",
    alt: "Women stretching on blue mats during a NAZR safety workshop",
  },
  {
    title: "COMMUNITY ENGAGEMENT",
    body: "Campus activities, workshops and community events that bring people together around safety.",
    image: "/images/community/event-1.png",
    alt: "People talking together at a NAZR community evening",
  },
  {
    title: "SAFETY CONVERSATIONS",
    body: "Making it normal to talk about safety with friends, at work and on campus, so no one has to figure it out alone.",
    image: "/images/community/event-3.png",
    alt: "A group of women in conversation around a table at a community session",
  },
];

export type Campaign = { year: string; name: string; videoUrl?: string };

// Add a videoUrl (for example an Instagram reel) to make a tile open its video.
export const CAMPAIGNS: Campaign[] = [
  { year: "[Year]", name: "[CAMPAIGN NAME 1]" },
  { year: "[Year]", name: "[CAMPAIGN NAME 2]" },
  { year: "[Year]", name: "[CAMPAIGN NAME 3]" },
  { year: "[Year]", name: "[CAMPAIGN NAME 4]" },
];

export type CommunityEvent = {
  day: string;
  monthYear: string;
  kind: string;
  name: string;
  location: string;
  image: string;
  alt: string;
};

export const EVENTS: CommunityEvent[] = [
  {
    day: "[DD]",
    monthYear: "[MON YYYY]",
    kind: "[Campus activity]",
    name: "[Event name]",
    location: "[Location]",
    image: "/images/community/event-1.png",
    alt: "People talking together at a NAZR community evening",
  },
  {
    day: "[DD]",
    monthYear: "[MON YYYY]",
    kind: "[Workshop]",
    name: "[Event name]",
    location: "[Location]",
    image: "/images/community/event-2.png",
    alt: "Women stretching on blue mats during a NAZR safety workshop",
  },
  {
    day: "[DD]",
    monthYear: "[MON YYYY]",
    kind: "[Community event]",
    name: "[Event name]",
    location: "[Location]",
    image: "/images/community/event-3.png",
    alt: "A group of women in conversation around a table at a community session",
  },
];

export type Story = { quote: string; name: string; context: string; photo?: string };

const STORY_PLACEHOLDER: Story = {
  quote: "[Short quote or story, shared with permission]",
  name: "[Name, if approved]",
  context: "[Workshop or event]",
};

export const STORIES: Story[] = Array.from({ length: 6 }, () => STORY_PLACEHOLDER);
