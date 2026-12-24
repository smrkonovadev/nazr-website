// Blog posts, shared by the listings (/blog, /resources) and the article pages (/blog/[slug]).
// The article layout is  "BlogPage - Desktop" (node 494:6836), drawn for
// "Soft girl, sharp instincts"; the other posts still carry placeholder body copy.

export type Block =
  | { type: "lead"; text: string }
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "tip"; label: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "figure"; src: string; alt: string; caption?: string }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  /** Full title: the listing card and the article heading. */
  title: string;
  /** Short title and line for the "Keep reading" cards. */
  shortTitle: string;
  summary: string;
  /** Listing excerpt, article standfirst and meta description. */
  excerpt: string;
  /** Listing filter category. */
  category: string;
  /** Pill on the article page and the "Keep reading" cards. */
  topic: string;
  readTime: string;
  image: string;
  imageAlt: string;
  /** Picture at the top of the article, when it differs from the listing picture. */
  cover?: string;
  coverAlt?: string;
  /** object-position for cover, e.g. "object-[50%_7%]". */
  coverPosition?: string;
  /** Picture for the "Keep reading" cards, when it differs from the cover. */
  thumb?: string;
  /** Picture for the Resources page cards, when it differs from thumb and the cover. */
  card?: string;
  /** object-position for card, e.g. "object-[50%_7%]". */
  cardPosition?: string;
  featured: boolean;
  /** Byline; NAZR when not set. */
  author?: string;
  /** Publication date, e.g. "12 December 2026". Left out of the byline when not set. */
  date?: string;
  body: Block[];
  takeaways?: string[];
  tags?: string[];
  /** Slugs for "Keep reading"; the next posts in this list when not set. */
  related?: string[];
  /** Search settings from the SEO spec (never shown on the page). Falls back to title and excerpt. */
  seo?: { title: string; description: string; ogTitle: string };
};

export const SITE_URL = "https://www.nazrco.in";

// Placeholder body the posts had before this layout; kept until their articles are written.
const LOREM_INTRO = [
  "Mi tincidunt elit, id quisque ligula ac diam, amet. Vel etiam suspendisse morbi eleifend faucibus eget vestibulum felis. Dictum quis montes, sit sit. Tellus aliquam enim urna, etiam. Mauris posuere vulputate arcu amet, vitae nisi, tellus tincidunt. At feugiat sapien varius id.",
  "Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at habitant diam at. Suscipit tristique risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie aliquet sodales id est ac volutpat.",
];

const placeholderBody = (extra = false): Block[] => [
  { type: "h2", text: "Introduction" },
  ...LOREM_INTRO.map((text): Block => ({ type: "p", text })),
  ...(extra
    ? ([
        { type: "h2", text: "Body" },
        {
          type: "p",
          text: "Dolor enim eu tortor urna sed duis nulla. Aliquam vestibulum, nulla odio nisl vitae. In aliquet pellentesque aenean hac vestibulum turpis mi bibendum diam. Tempor integer aliquam in vitae malesuada fringilla.",
        },
        {
          type: "p",
          text: "Collaboratively administrate empowered markets via plug-and-play networks. Dynamically procrastinate B2C users after installed base benefits. Dramatically visualize customer directed convergence without revolutionary ROI.",
        },
        { type: "h2", text: "Conclusion" },
        {
          type: "p",
          text: "Randomly deploy cross-unit manufactured products via cross-media material. Rapidly monetize strategic architectures with proactive e-services. Seamlessly syndicate best-of-breed schemas without cost effective models.",
        },
      ] satisfies Block[])
    : []),
];

export const POSTS: Post[] = [
  {
    slug: "women-pretend-phone",
    title: "Women Pretend to Be on the Phone When Walking Alone: The Psychology Behind the Habit",
    shortTitle: "Women pretend to be on the phone when walking alone",
    summary: "The psychology behind a habit most women know.",
    excerpt:
      "Millions of women pretend to be on the phone when walking alone, often without questioning why. This article unpacks the psychology behind the habit, invisible safety work, and the mental load of everyday preparedness.",
    category: "Psychology",
    topic: "Women's safety",
    readTime: "5 min read",
    image: "/images/new52.webp",
    imageAlt: "A woman on a phone call walking alone down a street at night",
    thumb: "/images/resources/featured-cover.png",
    featured: true,
    body: placeholderBody(true),
    seo: {
      title: "Why Women Fake Phone Calls Walking Alone | NAZR",
      description:
        "Why do women pretend to be on the phone walking alone? The psychology of safety work, the invisible mental load, and what real readiness looks like.",
      ogTitle: "Why women pretend to be on the phone when walking alone",
    },
  },
  {
    slug: "drink-spiking",
    title: "India's Drink-Spiking Conversation Is Changing and Preparedness Is Changing With It",
    shortTitle: "India's drink-spiking conversation is changing",
    summary: "How preparedness is changing with it.",
    excerpt:
      "Drink spiking prevention starts long before a drink is left unattended. Learn how psychology, everyday safety behaviours, and preparedness shape a smarter approach to protecting your drink.",
    category: "Safety",
    topic: "Drink safety",
    readTime: "5 min read",
    image: "/images/new53.webp",
    imageAlt: "A drink sealed with a Sip Check anti-spiking sticker on a bar table",
    thumb: "/images/blog/related-friends-drinks.webp",
    card: "/images/resources/card-drink-spiking.webp",
    cardPosition: "md:object-[50%_7%]",
    featured: false,
    body: placeholderBody(),
    seo: {
      title: "Drink Spiking in India: How to Prevent It | NAZR",
      description:
        "Why drink spiking stays hidden in India, why \"watch your drink\" is not enough, whether test kits work, and how a drink cover helps prevent it.",
      ogTitle: "The drink-spiking conversation India is finally having",
    },
  },
  {
    slug: "soft-girl-sharp-instincts",
    title: "Soft Girl, Sharp Instincts: Feminine Aesthetics Meets Personal Preparedness",
    shortTitle: "Soft girl, sharp instincts",
    summary: "Feminine aesthetics meets personal preparedness.",
    excerpt:
      "Looking soft and thinking strategically are no longer opposites. Discover how feminine aesthetics and personal preparedness are reshaping confidence, identity and everyday carry culture.",
    category: "Culture",
    topic: "Everyday awareness",
    readTime: "5 min read",
    image: "/images/new54.webp",
    card: "/images/resources/card-soft-girl.png",
    imageAlt: "Flat lay of makeup, keys, a scrunchie and the On Me safety spray",
    cover: "/images/blog/cover-gift-box.webp",
    coverAlt: "Open NAZR gift box with Sip Check stickers, socks, the On Me safety spray, a sticker sheet and a scrunchie",
    coverPosition: "md:object-[50%_38%]",
    featured: false,
    body: [
      { type: "lead", text: "Pink nails. A cute bag charm. A lip tint in every pocket. And somewhere in there, a plan." },
      {
        type: "p",
        text: "For years, being careful was seen as being anxious, and looking feminine was seen as looking vulnerable. A new generation of women is rejecting both ideas.",
      },
      { type: "h2", text: "Soft is not the same as unaware" },
      {
        type: "p",
        text: "Soft girl style is about comfort, colour and expression. Sharp instincts are about noticing, deciding and acting. The two have never been opposites. Women have always done both at once.",
      },
      {
        type: "p",
        text: "What's changing is that women are no longer hiding the second part. Awareness is becoming something you can wear with pride.",
      },
      {
        type: "tip",
        label: "Safety tip",
        text: "Notice where the exits are when you walk into a new place. It takes two seconds and quickly becomes habit.",
      },
      { type: "h2", text: "The rise of everyday carry" },
      {
        type: "p",
        text: "Look inside most handbags and you'll find a personal system: the essentials that make a day run smoothly.",
      },
      {
        type: "list",
        items: [
          "A phone and a charged power bank",
          "Keys within easy reach",
          "A lip balm and a mini mirror",
          "Something that makes you feel prepared",
        ],
      },
      {
        type: "figure",
        src: "/images/blog/cafe-friends.webp",
        alt: "Two friends laughing over a phone at a café table with iced coffees",
        caption: "Confidence and awareness show up in the smallest everyday choices.",
      },
      { type: "h2", text: "When safety looks like style" },
      {
        type: "p",
        text: "Safety products used to look clinical, tucked away and forgotten. Now they can look like accessories. That matters, because the tool you actually carry is the one that works.",
      },
      { type: "quote", text: "Pretty and prepared are not opposites." },
      {
        type: "p",
        text: "On Me is a safety spray that clips onto your bag as a charm, with a silicone strap that stretches to use. It's designed to sit with the rest of your everyday carry, not hide from it.",
      },
      { type: "h2", text: "Confidence is the point" },
      {
        type: "p",
        text: "This isn't about fear. It's about walking into any room, any street and any evening feeling like yourself, and feeling ready.",
      },
    ],
    takeaways: [
      "Feminine style and strong instincts have never been opposites.",
      "Awareness is becoming something women show with pride.",
      "Everyday carry is a personal system of readiness.",
      "Safety tools work best when they fit your style and you actually carry them.",
    ],
    tags: ["Everyday carry", "Confidence", "Style", "Awareness"],
    related: ["preparedness-becomes-instinct", "women-pretend-phone", "drink-spiking"],
    seo: {
      title: "Cute Safety Products Women Actually Carry | NAZR",
      description:
        "Why feminine aesthetics and personal safety are merging, the design science of carrying what you love, and safety tools that look like accessories.",
      ogTitle: "Soft girl, sharp instincts: when safety looks like you",
    },
  },
  {
    slug: "share-your-location",
    title: "\"Share Your Location\" Replaced \"Text Me When You're Home\": How Digital Check-Ins Changed Personal Safety",
    shortTitle: "\"Share your location\" replaced \"text me when you're home\"",
    summary: "How digital check-ins changed personal safety.",
    excerpt:
      "\"Share your location\" has quietly replaced \"text me when you're home.\" Understand how digital check-ins became a modern safety habit, and what they reveal about trust and preparedness.",
    category: "Product",
    topic: "Personal safety",
    readTime: "5 min read",
    image: "/images/new55.webp",
    card: "/images/resources/card-share-your-location.webp",
    imageAlt: "A hand holding a phone showing a shared live location on a map",
    featured: false,
    body: placeholderBody(),
    seo: {
      title: "Is Sharing Your Live Location Safe? Care vs Control | NAZR",
      description:
        "How \"share your location\" replaced \"text me when you're home\", when the blue dot means care or control, and how to share your location safely.",
      ogTitle: "How \"share your location\" became the new \"text me when you're home\"",
    },
  },
  {
    slug: "preparedness-becomes-instinct",
    title: "Preparedness Becomes Instinct Long Before It Becomes an Action",
    shortTitle: "Preparedness becomes instinct long before it becomes an action",
    summary: "The psychology behind small, repeated safety habits.",
    excerpt:
      "Preparedness rarely begins in an emergency. It is built through small, repeated safety habits that become instinct over time. Understand the behavioural psychology behind automatic preparedness.",
    category: "Community",
    topic: "Everyday awareness",
    readTime: "5 min read",
    image: "/images/new56.webp",
    imageAlt: "Hands packing a bag with a water bottle and essentials",
    thumb: "/images/resources/card-preparedness.png",
    featured: false,
    body: placeholderBody(),
    seo: {
      title: "How to Build Safety Habits That Become Instinct | NAZR",
      description:
        "Why willpower fails in a scary moment, how long a safety habit takes to form, and the simple if-then plan that turns readiness into a reflex.",
      ogTitle: "How preparedness becomes instinct",
    },
  },
  {
    slug: "the-commute-home",
    title: "The Commute Home: Small Habits That Make Late-Night Travel Feel Safer",
    shortTitle: "The commute home",
    summary: "Small habits that make late-night travel feel safer.",
    excerpt:
      "From checking the number plate to sharing your trip, the journey home is full of quiet safety checks. Here's what women do on cabs and trains, why it works, and how to make it second nature.",
    category: "Safety",
    topic: "Women's safety",
    readTime: "4 min read",
    image: "/images/resources/card-commute-home.png",
    imageAlt: "A woman sitting inside a train checking her phone",
    featured: false,
    body: placeholderBody(),
  },
  {
    slug: "whos-in-your-trusted-circle",
    title: "Who's in Your Trusted Circle? Why the People You Check in With Matter",
    shortTitle: "Who's in your trusted circle?",
    summary: "Why the people you check in with matter.",
    excerpt:
      "The friend who always texts back. The sister who always picks up. Your trusted circle is a safety tool in itself. Learn how to build one and keep it in the loop.",
    category: "Safety",
    topic: "Personal safety",
    readTime: "5 min read",
    image: "/images/resources/card-trusted-circle.png",
    imageAlt: "Two friends smiling and looking at a phone together at a cafe",
    featured: false,
    body: placeholderBody(),
    seo: {
      title: "Who Should Be Your Emergency Contacts? Trusted Circle | NAZR",
      description:
        "Who to add as your emergency contacts, why a big group chat is not a safety plan, and how to build a Trusted Circle that will actually respond.",
      ogTitle: "Who's in your Trusted Circle?",
    },
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export function relatedPosts(post: Post, count = 3) {
  const picked = (post.related ?? []).map(getPost).filter((p): p is Post => Boolean(p) && p!.slug !== post.slug);
  if (picked.length >= count) return picked.slice(0, count);
  // Fill with the posts that follow this one, wrapping round the list.
  const start = POSTS.findIndex((p) => p.slug === post.slug);
  for (let i = 1; i < POSTS.length && picked.length < count; i++) {
    const next = POSTS[(start + i) % POSTS.length];
    if (next.slug !== post.slug && !picked.includes(next)) picked.push(next);
  }
  return picked;
}
