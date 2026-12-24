// Blog posts, shared by the listings (/blog, /resources) and the article pages (/blog/[slug]).
// The article layout is  "BlogPage - Desktop" (node 494:6836), drawn for
// "Soft girl, sharp instincts". Every post now carries its own NAZR Field Note copy.

// "p", "lead", "tip" and "list" text may carry links written as [label](href).
export type Block =
  | { type: "lead"; text: string }
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "tip"; label: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "figure"; src: string; alt: string; caption?: string }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  /** Small line above the article heading, e.g. "A NAZR Field Note". */
  kicker?: string;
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
  /** Questions and answers after the takeaways (also published as FAQ structured data). */
  faq?: { q: string; a: string }[];
  tags?: string[];
  /** Slugs for "Keep reading"; the next posts in this list when not set. */
  related?: string[];
  /** Search settings from the SEO spec (never shown on the page). Each falls back to the title, excerpt or picture. */
  seo?: {
    /** <title>, used as given (no " | NAZR Blog" added). */
    title?: string;
    /** Meta description; also the summary on the Resources listing cards. */
    description?: string;
    ogTitle?: string;
    /** 1200 x 630 share picture. */
    ogImage?: string;
  };
};

export const SITE_URL = "https://www.nazrco.in";

export const POSTS: Post[] = [
  {
    slug: "why-women-pretend-to-be-on-the-phone-walking-alone",
    kicker: "A NAZR Field Note",
    title: "Why Women Pretend to Be on the Phone When Walking Alone: The Psychology Behind It",
    shortTitle: "Why women pretend to be on the phone when walking alone",
    summary: "The psychology behind a habit most women know.",
    excerpt:
      "Millions of women pretend to be on the phone when walking alone, often without questioning why. This article unpacks the psychology behind the habit, invisible safety work, and the mental load of everyday preparedness.",
    category: "Psychology",
    topic: "Women's safety",
    readTime: "6 min read",
    // Listing and "Keep reading" cards keep their original pictures; the doc's photo is the article cover.
    image: "/images/new52.webp",
    imageAlt: "A woman on a phone call walking alone down a street at night",
    thumb: "/images/resources/featured-cover.png",
    cover: "/images/blog/women-pretend-phone-cover.webp",
    coverAlt: "Woman walking alone at night holding a phone to her ear",
    featured: true,
    seo: {
      title: "Why Women Fake Phone Calls Walking Alone | NAZR",
      description:
        "Why do women pretend to be on the phone walking alone? The psychology of safety work, the invisible mental load, and what real readiness looks like.",
      ogTitle: "Why women pretend to be on the phone when walking alone",
      ogImage: "/og/blog-why-women-pretend-to-be-on-the-phone.jpg",
    },
    body: [
      {
        type: "p",
        text: "She is three minutes from home. The lane is the same one she has walked a thousand times. But it is 9:40 at night, the streetlight near the corner has been dead for a week, and a man she does not recognise is standing where he was not standing yesterday.",
      },
      { type: "p", text: "Without deciding to, she lifts her phone to her ear." },
      { type: "p", text: "“Yeah, I’m almost there. You’re downstairs? Two minutes.”" },
      { type: "p", text: "There is no one on the line." },
      {
        type: "p",
        text: "If you are a woman who has lived in an Indian city, you did not need that scene explained. You have performed it: on the walk from the auto stand, in the lift with a stranger, on the late-night platform when the crowd thins to the wrong kind of quiet. What almost no one tells you is that this is not a quirk. It is one of the most widely observed safety behaviours in women, and the psychology behind it is more sophisticated than the act looks.",
      },
      { type: "h2", text: "What is the fake phone call safety strategy?" },
      {
        type: "p",
        text: "The fake phone call is exactly what it sounds like: a woman in a public space (a street, a lift, a parking lot, a late-night metro platform) holds her phone to her ear and talks as though someone is on the line. No one is.",
      },
      {
        type: "p",
        text: "Women in New Delhi do it. Women in London and Tokyo do it. They arrived at it independently, because the psychology that makes it work is the same everywhere. It is not paranoia. It is a quick, practical read of a public space, and a way to shift it in your favour.",
      },
      { type: "h2", text: "The psychology behind why women fake phone calls" },
      { type: "h3", text: "Civil inattention: the social contract of public space" },
      {
        type: "p",
        text: "The sociologist Erving Goffman, writing in 1963, called it civil inattention: strangers in public acknowledge each other just enough to signal they are not a threat, then look away. A stranger who approaches without reason breaks that unspoken contract, and both people know it.",
      },
      {
        type: "p",
        text: "A phone call lets a woman step out of that contract on her own terms. When you appear to be mid-conversation, you send three signals at once, faster than language:",
      },
      {
        type: "list",
        items: [
          "I am occupied, so do not start a conversation.",
          "Someone knows where I am.",
          "If something happens, there is a witness on the line.",
        ],
      },
      {
        type: "p",
        text: "That third signal is the engine. When Georgia Tech researchers interviewed women in New Delhi, isolation was the reason they most often gave for the city feeling unsafe after 9 pm, once the streets thin out. What matters is not what a woman wears, but whether she appears alone and unaccounted for. The fake call attacks that directly, by creating the appearance of connection.",
      },
      {
        type: "p",
        text: "You worked this out on your own, probably as a teenager, with no manual. That is not paranoia. It is a sophisticated read of your environment.",
      },
      { type: "h3", text: "Safety work: the name for what women do" },
      {
        type: "p",
        text: "Criminologist Liz Kelly coined a term for this: safety work. Dr Fiona Vera-Gray built it into a full framework in her 2018 book The Right Amount of Panic. It covers the constant, unpaid effort women put into pre-empting harm in public.",
      },
      {
        type: "p",
        text: "The fake call is one part of it. So is choosing the seat facing the door, texting your location before getting into a cab, avoiding certain streets after a certain hour, keeping a hand over a drink, and walking faster past a group of men.",
      },
      {
        type: "p",
        text: "Vera-Gray’s key insight is that the work is so automatic that women do not register it as work. They call it being aware. And if you cannot see the labour, how would you measure what it costs you?",
      },
      { type: "h3", text: "The Vigilance Tax: what safety work costs" },
      { type: "p", text: "At NAZR we have a name for that cost. We call it [the Vigilance Tax](/about)." },
      {
        type: "p",
        text: "It is the cognitive rent a woman pays for being in public. Every fake call, every scan of a parked car, every note of which shops are still open pulls attention from the life she is trying to live.",
      },
      {
        type: "p",
        text: "A man walks home thinking about his day, his dinner, an argument he wants to win. A woman walks home doing all of that plus a continuous background audit of her surroundings. The phone call is just the most visible withdrawal from an account she is paying into all the time.",
      },
      {
        type: "p",
        text: "Attention is limited. Whatever goes into watching for threats is not available for anything else. The woman composing a work email in her head on the walk to the metro is doing it at a discount, because part of her attention is permanently on the lane behind her.",
      },
      {
        type: "p",
        text: "This is the quiet inequality nobody itemises. Not the dramatic statistic. The daily, invisible drain.",
      },
      { type: "h2", text: "Why urban India sharpens the instinct" },
      {
        type: "p",
        text: "This is not uniquely Indian; it runs from London to Tokyo. But Indian city life gives it a particular intensity.",
      },
      {
        type: "p",
        text: "Researchers at Georgia Tech who interviewed women in New Delhi found the fake phone call so common it functioned almost as a reflex. They argued India’s mandate for panic buttons on phones would underdeliver, because women prefer proactive strategies they control over reactive tools they must reach for in the worst moment. A panic button assumes the emergency has begun. The fake call stops it from beginning at all.",
      },
      {
        type: "p",
        text: "The data backs the instinct. The National Commission for Women’s NARI 2025 report surveyed 12,770 women across 31 cities. Around 40% said they feel unsafe or not so safe in their city, with concerns rising after dark. Only one in three incidents of harassment is reported, so women’s lived experience runs far ahead of official records. That gap is the Vigilance Tax made visible.",
      },
      { type: "h2", text: "The limits of the fake call" },
      {
        type: "p",
        text: "The fake phone call is elegant psychology, but it has a cost. Held to your ear, the phone narrows your attention at the same moment it signals connection. The device that makes you look less alone can make you less aware of what is around you.",
      },
      {
        type: "p",
        text: "Habits matter here too. Psychologist Wendy Wood’s research shows that when people are tired, distracted or stressed, they fall back on habits rather than careful decisions. A safety plan that needs clear thinking in the worst moment is the least reliable kind. Preparedness works best when it is already automatic.",
      },
      { type: "h2", text: "What real readiness looks like" },
      {
        type: "p",
        text: "So the problem was never the woman’s instinct. The problem was that nothing had been designed around it.",
      },
      {
        type: "p",
        text: "This is the philosophy NAZR is built on. Not by asking women to become more vigilant, but by studying the vigilance they already carry. The covered drink. The gripped keys. The live location shared without thinking. The dead phone held to a cheek. These are not isolated habits. They are a language of preparedness that millions of women have taught themselves.",
      },
      {
        type: "p",
        text: "We believe the future of safety does not begin by inventing new behaviours. It begins by understanding the ones that already exist and designing around them.",
      },
      {
        type: "p",
        text: "[On Me](https://shop.nazrco.in/products/on-me-spray) is a safety spray that clips onto your bag or keys, so it sits where your hand already goes, and it is easy to find at night.",
      },
      {
        type: "p",
        text: "[Sip Check](https://shop.nazrco.in/products/sip-check) is a sticker that seals the top of your glass. The hand over the drink already happens; Sip Check makes the barrier physical, so your attention can go back to your night. It covers your drink. It does not test it.",
      },
      {
        type: "p",
        text: "[Shield Mode in the NAZR app](/nazrapp) builds on the “text me when you get home” ritual. Set a destination and it checks in on you during the trip. If you miss a check-in, your Trusted Circle is alerted.",
      },
      {
        type: "p",
        text: "The goal is the same each time: lower the Vigilance Tax. Not by making women less aware, but by making awareness cheaper to carry.",
      },
      { type: "h2", text: "You were never supposed to do this alone" },
      {
        type: "p",
        text: "If you have ever felt foolish performing a fake call, remember this. You were not overreacting, you were performing a sophisticated deterrence strategy that behavioural researchers spend careers studying, one that women across cultures and continents arrived at independently because it communicates one simple message:",
      },
      { type: "quote", text: "I am not alone." },
      {
        type: "p",
        text: "The instinct deserves respect. What it does not deserve is to be the entire system. A single woman holding a dead phone is doing the work of a streetlight, a witness, and a city’s infrastructure, alone.",
      },
      {
        type: "p",
        text: "So the next time you lift the phone, notice it. Not with shame, and not with fear, but with recognition. Then ask the question NAZR was built to ask: not how women can become more vigilant, but how the world might finally be designed so they can afford to be a little less.",
      },
      { type: "p", text: "The fake phone call was always a workaround." },
      { type: "lead", text: "You were never supposed to do this alone." },
    ],
    takeaways: [
      "Women fake phone calls to look less alone. In research with women in New Delhi, isolation was the most cited reason the city felt unsafe at night.",
      "The call works through what Goffman called civil inattention: looking occupied discourages strangers from approaching.",
      "Researchers call this and similar behaviours safety work (Kelly, Vera-Gray).",
      "NAZR calls the cost of safety work the Vigilance Tax: the attention it takes from the rest of life.",
      "Around 40% of women in Indian cities feel unsafe or not so safe (NARI 2025), and only one in three incidents of harassment is reported.",
      "The fake call’s limit: the phone that signals connection also narrows your attention.",
      "Preparedness is most reliable when it is already a habit.",
    ],
    faq: [
      {
        q: "Why do women pretend to be on the phone when walking alone?",
        a: "To look less alone. A fake call signals that she is busy, that someone knows where she is, and that there is a witness on the line. In research with women in New Delhi, isolation was the most cited reason the city felt unsafe at night.",
      },
      {
        q: "Does pretending to be on the phone keep you safe?",
        a: "It can discourage someone from approaching, but it is not a guarantee. Holding a phone to your ear also narrows your attention. Keeping your eyes up and sharing your live location with someone you trust works with the same instinct.",
      },
      {
        q: "What is safety work?",
        a: "It is the term criminologist Liz Kelly coined for the constant, mostly invisible effort women put into avoiding harm in public, from choosing routes and seats to faking calls and watching drinks. Dr Fiona Vera-Gray developed it in her book The Right Amount of Panic.",
      },
      {
        q: "What is the Vigilance Tax?",
        a: "It is NAZR’s name for the cost of safety work. Attention is limited, and what goes into watching for threats is not available for work, rest or anything else. The Vigilance Tax is that daily, invisible drain.",
      },
      {
        q: "Is drink spiking related to this behaviour?",
        a: "Both are safety work. Faking a call manages the risk of an unwanted approach; keeping a hand over a glass manages the risk of a drink being tampered with. Sip Check was designed around that second habit. It covers your drink; it does not test it.",
      },
      {
        q: "How long does it take for a safety habit to become automatic?",
        a: "In a study by Phillippa Lally at University College London, new habits took a median of 66 days to become automatic, with a wide range. A simple if-then plan helps, for example: “When I get into a cab, I share my live location.”",
      },
      {
        q: "What percentage of women feel unsafe in Indian cities?",
        a: "Around 40%, according to the National Commission for Women’s NARI 2025 report, which surveyed 12,770 women across 31 cities. Concerns rise after dark, and only one in three incidents of harassment is reported.",
      },
    ],
  },
  {
    slug: "drink-spiking",
    kicker: "A NAZR Field Note",
    title: "The Drink-Spiking Conversation India Is Finally Having, and the Product Built Around It",
    shortTitle: "The drink-spiking conversation India is finally having",
    summary: "And the product built around it.",
    excerpt:
      "Drink spiking prevention starts long before a drink is left unattended. Learn how psychology, everyday safety behaviours, and preparedness shape a smarter approach to protecting your drink.",
    category: "Safety",
    topic: "Drink safety",
    readTime: "5 min read",
    // Listing and "Keep reading" cards keep their original pictures; the doc's photo is the article cover.
    image: "/images/new53.webp",
    imageAlt: "A drink sealed with a Sip Check anti-spiking sticker on a bar table",
    thumb: "/images/blog/related-friends-drinks.webp",
    card: "/images/resources/card-drink-spiking.webp",
    cardPosition: "md:object-[50%_7%]",
    cover: "/images/blog/drink-spiking-cover.webp",
    coverAlt: "A woman placing a purple Sip Check seal over a cocktail glass at a bar",
    featured: false,
    seo: {
      title: "Drink Spiking in India: How to Prevent It | NAZR",
      description:
        "Why drink spiking stays hidden in India, why \"watch your drink\" is not enough, whether test kits work, and how a drink cover helps prevent it.",
      ogTitle: "The drink-spiking conversation India is finally having",
    },
    body: [
      { type: "p", text: "She wakes up with a gap where part of the night should be." },
      {
        type: "p",
        text: "Not a hangover, exactly. Something stranger. A blank stretch she cannot account for, a body that feels wrong in a way she has no words for, and underneath it all a question that will follow her for days: did something happen, or am I imagining it?",
      },
      {
        type: "p",
        text: "This is the particular cruelty of drink spiking. It is one of the few harms that erases its own evidence and then hands the doubt to the person it happened to. The substances used can leave the body within hours. The memory of the evening can go with them. And in the silence that follows, a woman is left to question herself, when she is the one part of the story that did nothing wrong.",
      },
      { type: "h2", text: "What is drink spiking?" },
      {
        type: "p",
        text: "Drink spiking is adding alcohol or a drug to someone’s drink without their knowledge or consent. It happens most often in bars and clubs, but it can happen at a party or in someone’s home too. The responsibility always lies with the person who does it.",
      },
      { type: "h2", text: "Why drink spiking stays hidden" },
      { type: "p", text: "For years this was a conversation held in whispers, if it was held at all." },
      {
        type: "p",
        text: "Spiking survives on not being named. A peer-reviewed study drawing on the Global Drug Survey, with respondents from 22 countries, found that only about 7% of people who had their drink spiked reported it to the police. Most incidents never become a statistic, so the official figures describe a sliver of something much larger, and no one can say precisely how large.",
      },
      {
        type: "p",
        text: "The same researchers were careful about something important: the “epidemic” headlines often outrun the evidence. The honest position is harder to hold than either panic or dismissal. Spiking is real, it is far more common than the records show, and we genuinely do not know its full scale, because the act is built to stay invisible.",
      },
      { type: "h2", text: "Is drink spiking common in India?" },
      {
        type: "p",
        text: "India is only now beginning to say the word aloud. For a long time, a spiked drink at a party or a club was quietly folded into other explanations (she drank too much, she could not handle it) and treated as the woman’s lapse rather than someone else’s act.",
      },
      {
        type: "p",
        text: "When women in Chennai began posting about drinks spiked at city pubs, many who shared similar stories asked to stay anonymous. They were afraid of being judged, in a society that still sees women who drink or go out as somehow to blame. That silence is exactly what lets spiking stay hidden.",
      },
      { type: "h2", text: "Why “watch your drink” is not enough" },
      {
        type: "p",
        text: "Every woman already knows the drill, because she was taught it young. Watch your drink. Never leave it unattended. Do not accept one you did not see poured. Keep a hand over the top.",
      },
      {
        type: "p",
        text: "It is worth pausing on how unjust that instruction is. The entire burden of prevention has been placed on the person most likely to be harmed, as though a spiked drink were a failure of her attention rather than a stranger’s decision. A woman is asked to run surveillance on her own glass all evening, which is the Vigilance Tax in one of its purest forms: a quiet, constant job that drains the attention she would rather spend on the people she came to see.",
      },
      {
        type: "p",
        text: "And even then it breaks. You cannot watch a glass every second. You turn to greet a friend, you step onto the dance floor, you go to the bathroom, and for a moment the glass is on its own. The hand over the rim works until it is needed for a conversation instead.",
      },
      { type: "h2", text: "Do drink spiking test kits work?" },
      {
        type: "p",
        text: "Test kits help some people feel safer, but they are not reliable prevention. When the Massachusetts Department of Public Health studied how to prevent drink spiking, it advised against handing out test kits: they can give incorrect results, and they work differently from one drink or cup to the next.",
      },
      {
        type: "p",
        text: "There is a deeper problem too. A test, even an accurate one, can only tell you that something is already in the drink. By then, part of the evening, and the choice, may already have been taken from you.",
      },
      { type: "h2", text: "A barrier, not a test: how Sip Check works" },
      {
        type: "p",
        text: "This is the gap Sip Check was built to close, and the thinking behind it is the same thinking behind everything NAZR makes. Begin with the instinct a woman already has, then remove the part that exhausts her.",
      },
      {
        type: "p",
        text: "Sip Check is not a test. It is a barrier: a single-use sticker that seals the top of your glass or cup, with a slot for your straw, so it is much harder for anything to be dropped or poured in while your attention is somewhere it deserves to be. If the seal ever looks lifted or torn, you know not to drink it. It is prevention rather than detection. Instead of asking whether your drink was tampered with after the fact, it makes tampering far harder in the first place.",
      },
      {
        type: "p",
        text: "It is designed to read as an accessory, not an accusation, because a cover you are comfortable using on a crowded night out is a cover you will actually use. You can greet the friend, take the dance floor, cross the room, and come back to a drink that has not been left open.",
      },
      {
        type: "p",
        text: "What it returns is small and not small at all: a little of the ease that spiking quietly steals, the freedom to look away from your own glass for a moment and simply be at the party.",
      },
      { type: "h2", text: "What to do if you think your drink was spiked" },
      {
        type: "list",
        items: [
          "Tell a friend you trust straight away, and stay together.",
          "Let the bar or venue staff know.",
          "Get medical help quickly, and ask to be tested as soon as possible, since some substances leave the body within hours.",
          "In an emergency, call 112. When you are ready, you can report it to the police.",
        ],
      },
      {
        type: "tip",
        label: "You are not alone",
        text: "If this has happened to you, it was not your fault. For support, the Women Helpline is 181.",
      },
      { type: "h2", text: "The first step is saying it" },
      {
        type: "p",
        text: "No object ends this. A cover on a glass does not undo a culture that taught women to police their own drinks and then blamed them when the policing failed. The responsibility for spiking has only ever belonged to the person who does it, and nothing here moves that an inch.",
      },
      {
        type: "p",
        text: "But conversations change what is possible, and India is finally having this one out loud, in plain words, without the old reflex to ask what she was wearing or how much she had had. Naming a harm is how it stops being the victim’s secret to carry.",
      },
      {
        type: "p",
        text: "A woman should be able to set her drink down and turn toward the music without a thread of her mind staying behind on the rim of the glass.",
      },
      { type: "p", text: "That she has so rarely been able to is not a small thing." },
      { type: "lead", text: "And it is, at last, beginning to change." },
    ],
    takeaways: [
      "Drink spiking is adding alcohol or a drug to someone’s drink without their knowledge or consent. The responsibility always lies with the person who does it.",
      "It is badly under-reported: in a 22-country survey, only about 7% of people whose drinks were spiked told the police.",
      "No one knows the true scale, and “epidemic” headlines often go beyond the evidence.",
      "“Watch your drink” puts the whole burden on women, and it fails the moment you look away.",
      "Test kits can give wrong results and only work after something is added. A barrier like Sip Check makes tampering harder in the first place.",
      "If you think your drink was spiked: stay with someone you trust, get medical help quickly, and call 112 in an emergency.",
    ],
    faq: [
      {
        q: "What is drink spiking?",
        a: "Drink spiking is adding alcohol or a drug to someone’s drink without their knowledge or consent. It can happen at bars, clubs, parties or at home. The substances used can leave the body within hours, which is one reason it is so hard to prove and so rarely reported.",
      },
      {
        q: "Is drink spiking common in India?",
        a: "No one knows the full scale, in India or anywhere else, because most cases are never reported. In a survey of people from 22 countries, only about 7% of those whose drinks were spiked went to the police. In Indian cities, women have described staying quiet for fear of being judged for drinking at all.",
      },
      {
        q: "How do you stop your drink being spiked?",
        a: "Watch your drink being poured, don’t accept drinks you didn’t see made, and go out with friends who look out for each other. A physical cover such as Sip Check seals the top of your glass, so it is much harder for anything to be added while you look away. The responsibility always lies with the person who spikes.",
      },
      {
        q: "Do drink spiking test kits work?",
        a: "Test kits can help, but they are not reliable prevention. The Massachusetts Department of Public Health found that personal test kits can give incorrect results and work differently across drinks and cups. A test can also only tell you after something has been added. A barrier aims to stop it being added at all.",
      },
      {
        q: "What should you do if you think your drink was spiked?",
        a: "Tell someone you trust straight away and stay with them. Let the venue staff know. Get medical help quickly and ask to be tested as soon as possible, since some substances leave the body within hours. In an emergency, call 112. You can report it to the police when you are ready. It is never your fault.",
      },
      {
        q: "Does Sip Check test my drink?",
        a: "No. Sip Check is a barrier, not a test. It is a single-use sticker that seals the top of your glass or cup, with a slot for your straw, so it is much harder for anything to be dropped in. If the seal looks lifted or torn, don’t drink it. It lowers the risk; it is not a guarantee.",
      },
    ],
  },
  {
    slug: "soft-girl-sharp-instincts",
    kicker: "A NAZR Field Note",
    title: "Soft Girl, Sharp Instincts: Why Feminine Aesthetics and Personal Preparedness Are Finally Merging",
    shortTitle: "Soft girl, sharp instincts",
    summary: "Why feminine aesthetics and personal preparedness are finally merging.",
    excerpt:
      "Looking soft and thinking strategically are no longer opposites. Discover how feminine aesthetics and personal preparedness are reshaping confidence, identity and everyday carry culture.",
    category: "Culture",
    topic: "Everyday awareness",
    readTime: "4 min read",
    // Listing and "Keep reading" cards keep their original pictures; the doc's photo is the article cover.
    image: "/images/new54.webp",
    card: "/images/resources/card-soft-girl.png",
    imageAlt: "Flat lay of makeup, keys, a scrunchie and the On Me safety spray",
    cover: "/images/blog/soft-girl-cover.webp",
    coverAlt: "A pink bag with the On Me safety spray clipped on, beside perfume, lip balm, keys on a ribbon and a phone open on the NAZR app",
    featured: false,
    seo: {
      title: "Cute Safety Products Women Actually Carry | NAZR",
      description:
        "Why feminine aesthetics and personal safety are merging, the design science of carrying what you love, and safety tools that look like accessories.",
      ogTitle: "Soft girl, sharp instincts: when safety looks like you",
    },
    body: [
      {
        type: "p",
        text: "Tip out the contents of her bag onto a table and look at what falls. A lip balm worn down to a slant. A small bottle of perfume. Keys on a ribbon. A phone, its screen freckled with notifications. A little owl in rani pink. A slim disc that fits over the mouth of a glass.",
      },
      { type: "p", text: "Now point to the safety equipment." },
      {
        type: "p",
        text: "You cannot, and that is the whole story. Somewhere in the last few years, the line between what a woman carries to look like herself and what she carries to stay ready quietly dissolved. The pink owl is a safety spray. The disc seals her drink. The objects of preparedness have stopped looking like preparedness and started looking like her.",
      },
      { type: "h2", text: "The binary that was always a lie" },
      {
        type: "p",
        text: "For most of its history, the safety aisle had one aesthetic: black, hard, vaguely tactical, built to look like it meant business. The unspoken message was that to be ready, you had to carry something that announced a threat. Seriousness looked like a weapon.",
      },
      {
        type: "p",
        text: "Femininity was filed under the opposite heading. Soft was shorthand for defenceless. Pretty was read as unprepared. A woman in lace and a ribbon was, by the old logic, the least equipped person in the room.",
      },
      {
        type: "p",
        text: "That logic was never true. Look closely at the soft girl and coquette aesthetics moving through Gen Z and they read less like a retreat into girlishness and more like a reclamation: femininity worn deliberately, softness as a choice rather than a weakness. The aesthetic already carries the idea this Field Note is about. Soft was never the opposite of sharp.",
      },
      { type: "h2", text: "Why don’t women carry safety tools?" },
      {
        type: "p",
        text: "Here is the part the old safety industry never grasped, and it is not a matter of taste. It is behaviour.",
      },
      {
        type: "p",
        text: "In 1995, two researchers at Hitachi, Masaaki Kurosu and Kaori Kashimura, tested 26 layouts for a cash machine and found that people judged the more attractive designs as easier to use, whether or not they actually were. The design writer Don Norman later summed up the idea in a line: attractive things work better. Design research since has made the practical point: people are more willing to use, and keep using, the things they find beautiful.",
      },
      { type: "p", text: "For a safety tool, being used is everything." },
      {
        type: "p",
        text: "A safety tool sold with fear, in a colour no one would choose, lives exactly where you would expect: at the bottom of a drawer, or buried in a bag, out of reach in the half-second it was bought for. A tool you are faintly embarrassed to own is not readiness. It is a purchase that quietly reassures you while keeping no one ready. The most over-engineered device on earth does nothing from inside a cupboard.",
      },
      {
        type: "p",
        text: "The beautiful one, by contrast, comes with you. Not out of vanity, but because you reach for the things you actually like.",
      },
      { type: "h2", text: "We keep what feels like us" },
      {
        type: "p",
        text: "There is a second, quieter reason. The researcher Russell Belk called it the extended self: our tendency to treat our possessions as part of who we are. The things we carry every day are not neutral tools. They say something about us, and we keep the ones that feel like us close.",
      },
      {
        type: "p",
        text: "This is why aesthetics and preparedness were always going to merge. An object that matches the rest of a woman’s life becomes part of her daily inventory, clipped on without thought, there every single time. An object that clashes with it gets left behind on exactly the day it was needed. Identity is what makes a habit stick, and a habit is what readiness actually runs on.",
      },
      { type: "h2", text: "What makes a safety product one you’ll actually carry?" },
      { type: "p", text: "This is the principle NAZR was built on, across everything it makes." },
      {
        type: "p",
        text: "On Me is a safety spray with an owl on top, finished to be worn rather than hidden. It clips onto a bag or a set of keys with a stretchy silicone strap, so it sits where your hand already goes and can be reached in a second. It reads as an accessory, which is precisely what keeps it on you.",
      },
      {
        type: "p",
        text: "Sip Check seals the top of a glass or cup, with a slot for your straw, and looks, to anyone glancing over, like one more considered detail rather than a precaution. It exists because guarding a drink was already a near-universal instinct, and a cover you are happy to use on a night out is a cover you will actually use.",
      },
      {
        type: "p",
        text: "The NAZR app is the layer none of it announces: an SOS that sends your live location to the people you choose, and a Shield Mode you switch on for a single journey, so your Trusted Circle hears if you miss a check-in on the way home. One understated tap turns a beautiful object on your bag into part of a system.",
      },
      {
        type: "p",
        text: "None of it asks a woman to carry fear, or to look as though she is expecting the worst. It asks her only to carry things she already wanted to.",
      },
      { type: "h2", text: "Soft girl, sharp instincts" },
      { type: "p", text: "So return to the table, and the small pile that could belong to anyone." },
      {
        type: "p",
        text: "The future of preparedness does not look like a weapon. It looks like a life: a perfume, a ribbon, an owl in rani pink that happens to be ready. The most prepared woman in the room is no longer the one who looks hardest. She might well be the one in lace, entirely herself, carrying everything she needs without a single thing that gives it away.",
      },
      {
        type: "lead",
        text: "Softness was never surrender. It was waiting for the rest of the world to notice that a woman could be gentle and equipped at once, and that she had, in fact, been both all along.",
      },
    ],
    takeaways: [
      "For years, safety products looked tactical and fear-led, and femininity was wrongly read as unprepared.",
      "People judge attractive designs as easier to use, and they are more willing to use the things they find beautiful (Kurosu and Kashimura, 1995; Norman).",
      "We keep the possessions that feel like part of who we are (Belk’s “extended self”), so a safety tool that matches your style is more likely to stay with you.",
      "A safety tool only helps if it is with you and within reach.",
      "NAZR designs its safety tools to look like accessories so they become everyday habits.",
    ],
    faq: [
      {
        q: "What are cute safety products for women?",
        a: "They are personal safety tools designed to look like accessories rather than equipment, such as a safety spray that clips onto your bag like a charm, or a sticker that seals your drink. The point is not just looks: people carry and use the things they like, so a tool you enjoy owning is more likely to be with you when it matters.",
      },
      {
        q: "Can a safety spray be a bag charm?",
        a: "Yes. On Me by NAZR is a safety spray with an owl on top that clips onto your bag or keys with a stretchy silicone strap, so it hangs outside your bag like a charm. That keeps it in reach in a second, instead of buried at the bottom of your bag.",
      },
      {
        q: "Why don’t more women carry safety tools?",
        a: "Often because the tools feel grim, bulky or embarrassing to carry, so they end up in a drawer. Design research shows people are more willing to use things they find attractive. A safety tool that fits your style is one you will actually keep with you.",
      },
      {
        q: "What should every woman carry in her bag?",
        a: "A charged phone with emergency numbers saved (112 for emergencies, 181 for the Women Helpline), a little cash, ID, and a safety tool she can reach quickly, like a safety spray clipped to the outside of her bag. Just as useful: someone who knows where she is going and when she should arrive.",
      },
    ],
    tags: ["Everyday carry", "Confidence", "Style", "Awareness"],
    related: ["preparedness-becomes-instinct", "why-women-pretend-to-be-on-the-phone-walking-alone", "drink-spiking"],
  },
  {
    slug: "share-your-location",
    kicker: "A NAZR Field Note",
    title: "How “Share Your Location” Became the New “Text Me When You’re Home”",
    shortTitle: "How “share your location” became the new “text me when you’re home”",
    summary: "How digital check-ins changed personal safety.",
    excerpt:
      "\"Share your location\" has quietly replaced \"text me when you're home.\" Understand how digital check-ins became a modern safety habit, and what they reveal about trust and preparedness.",
    category: "Product",
    topic: "Personal safety",
    readTime: "4 min read",
    // Listing and "Keep reading" cards keep their original pictures; the doc's photo is the article cover.
    image: "/images/new55.webp",
    card: "/images/resources/card-share-your-location.webp",
    imageAlt: "A hand holding a phone showing a shared live location on a map",
    cover: "/images/blog/share-your-location-cover.webp",
    coverAlt: "A woman in the back of a cab at night holding a phone with Shield Mode switched on in the NAZR app",
    featured: false,
    seo: {
      title: "Is Sharing Your Live Location Safe? Care vs Control | NAZR",
      description:
        "How \"share your location\" replaced \"text me when you're home\", when the blue dot means care or control, and how to share your location safely.",
      ogTitle: "How \"share your location\" became the new \"text me when you're home\"",
    },
    body: [
      {
        type: "p",
        text: "For years the ritual had a script. You got home, kicked off your shoes, and sent the two words that closed the loop: reached safely. Somewhere across the city, a mother or a friend exhaled and put the phone down.",
      },
      { type: "p", text: "Now there is no text. There is a blue dot." },
      {
        type: "p",
        text: "Your sister can watch it move along the highway. Your friend can glance at it from a dinner table and see you are two streets from your building. The loop closes itself, silently, without you having to remember anything at all.",
      },
      {
        type: "p",
        text: "Somewhere in the last decade, “text me when you’re home” quietly became “I’ll keep my location on.” Most of us never decided to make the switch. We just looked up one day and realised the dot had replaced the message.",
      },
      { type: "h2", text: "Why do we share our location for safety?" },
      {
        type: "p",
        text: "This is the same instinct that makes a woman lift a dead phone to her ear on a quiet street. It is the making of a witness. The fake call invents one for a single walk. Location sharing installs one permanently.",
      },
      {
        type: "p",
        text: "The sociologist Christian Licoppe named this in 2004, long before “Find My” existed. He called it connected presence: being close to someone not through one long conversation, but through a constant trickle of small signals. Presence, he argued, no longer meant being in the same place. It meant letting the people who matter know, all the time, where you are, and keeping track of where they are.",
      },
      {
        type: "p",
        text: "A shared location is connected presence in its purest form. No words. No update. Just the reassurance of a dot that is still moving.",
      },
      { type: "h2", text: "Why the blue dot replaced the text" },
      {
        type: "p",
        text: "The old ritual had a flaw nobody named. It put all the work on the woman who was already tired. She had to remember to send the message at the end of the very journey that had taken the most out of her.",
      },
      {
        type: "p",
        text: "And it failed silently. If the “reached safely” text never came, the person waiting could not tell the difference between “she fell asleep” and “something is wrong”. Silence meant both at once, which is to say it meant nothing and everything.",
      },
      {
        type: "p",
        text: "The blue dot solved both problems in one move. It removed the burden of reporting, and it removed the ambiguity of silence. You no longer have to announce that you are safe. Someone can simply see that you are.",
      },
      {
        type: "p",
        text: "The mental load of the journey no longer has to be carried alone, by a woman, at the moment she has least to spare.",
      },
      { type: "h2", text: "Is sharing your location care or control?" },
      { type: "p", text: "Here is where honesty matters." },
      {
        type: "p",
        text: "The same blue dot can mean someone loves me or someone owns me. It depends entirely on who turned it on, and whether she is free to turn it off.",
      },
      {
        type: "p",
        text: "Researchers who study coercive control have watched this play out with concern. In a 2025 study from Griffith University in Australia, most young people aged 16 to 25 saw tracking a partner’s location as a sign of care and trust. Many felt pressure to keep sharing, and switching it off was read as distrust. The tools that let a sister keep watch over a late commute are the same tools a controlling partner can use to keep watch over a life. Care and control share an interface.",
      },
      {
        type: "p",
        text: "The difference is not the dot. The difference is consent. A location you choose to share with people you trust is readiness. A location you are made to share, and would be punished for switching off, is something else wearing readiness as a costume.",
      },
      {
        type: "tip",
        label: "A warning sign",
        text: "If someone insists on tracking you, checks where you are all the time, or gets angry when you switch sharing off, that is a warning sign. You can talk to the Women Helpline on 181.",
      },
      { type: "h2", text: "What everyday location sharing misses" },
      {
        type: "p",
        text: "Find My, Snap Map and WhatsApp live location were not built for the walk home. They were built for meeting friends and finding lost phones. So they default to two extremes, and both fail the woman on the 9:40 pm street.",
      },
      {
        type: "p",
        text: "The always-on setting slides quietly into surveillance and fatigue. The manual setting fails the same way the old text did: if she forgets to start it, or cannot reach her phone when it matters, nobody knows.",
      },
      { type: "h2", text: "How to share your location safely on a journey" },
      {
        type: "p",
        text: "This is the gap Shield Mode in the NAZR app is built to close. Like everything NAZR makes, it starts from the behaviour that already exists and designs around it rather than against it.",
      },
      {
        type: "p",
        text: "Shield Mode is something you switch on for a single journey, by your own choice, not a setting someone leaves running on your phone forever. You set where you are going and the people in your Trusted Circle, and the app checks in with you along the way. If you miss a check-in, your Trusted Circle is alerted within 5 minutes and SOS starts on its own. Before you arrive, it asks you to confirm or add more time. Your Trusted Circle does not even need the app.",
      },
      {
        type: "p",
        text: "It restores the one thing always-on tracking quietly removed: an endpoint, and someone who acts if the dot stops moving. It is the “text me when you’re home” ritual, rebuilt so the woman is no longer the one who has to remember.",
      },
      { type: "h2", text: "The dot is still moving" },
      {
        type: "p",
        text: "So watch it sometime, the next time someone you love is making their way back across the city. The small blue dot, easing block by block toward home.",
      },
      {
        type: "p",
        text: "It is the oldest human wish, that the people we love arrive safely, shown in real time on a screen. We used to whisper it into a phone call. Now we read it in a moving point of light.",
      },
      {
        type: "p",
        text: "The ritual was never really about the location. It was about not being alone on the way home, and not being forgotten if something went wrong.",
      },
      { type: "lead", text: "That was always the point. The dot just made it visible." },
    ],
    takeaways: [
      "Sharing your live location has replaced the “text me when you’re home” message for many people.",
      "Sociologist Christian Licoppe called this kind of constant, small-signal closeness “connected presence” (2004).",
      "The dot removes two problems of the old text: having to remember to send it, and not knowing what silence means.",
      "The same tool can be care or control. The difference is consent: you choose to share, and you are free to stop.",
      "In a 2025 Australian study, most young people saw partner tracking as care, and many felt pressure to keep sharing.",
      "A journey-based check-in, like Shield Mode in the NAZR app, has a clear endpoint and alerts your Trusted Circle if you go quiet.",
    ],
    faq: [
      {
        q: "Is it safe to share your live location?",
        a: "It can be, when you choose who sees it and can stop at any time. Share with a small group you trust, for a set journey rather than all the time, and check your settings so old shares don’t keep running. Sharing becomes unsafe when someone pressures you into it or watches you constantly.",
      },
      {
        q: "Is sharing your location with a partner a red flag?",
        a: "Not on its own. It becomes a red flag when it isn’t your choice: if your partner insists on tracking you, checks where you are constantly, or gets upset when you turn sharing off. Researchers who study coercive control warn that location apps can be used this way. In India, the Women Helpline is 181.",
      },
      {
        q: "Who should you share your location with?",
        a: "A small number of people you trust and who will act if something seems wrong, such as a sibling, a parent or a close friend. Choose them yourself, tell them when you are sharing and why, and keep the list short so alerts reach people who will respond.",
      },
      {
        q: "What is Shield Mode in the NAZR app?",
        a: "Shield Mode is a check-in you switch on for one journey. You set your destination and Trusted Circle, and the app checks in along the way. If you miss a check-in, your Trusted Circle is alerted within 5 minutes and SOS starts automatically. Before you arrive, it asks you to confirm or extend your time.",
      },
    ],
  },
  {
    slug: "preparedness-becomes-instinct",
    kicker: "A NAZR Field Note",
    title: "How Preparedness Becomes Instinct: The Psychology of Automatic Safety Habits",
    shortTitle: "How preparedness becomes instinct",
    summary: "The psychology behind small, repeated safety habits.",
    excerpt:
      "Preparedness rarely begins in an emergency. It is built through small, repeated safety habits that become instinct over time. Understand the behavioural psychology behind automatic preparedness.",
    category: "Community",
    topic: "Everyday awareness",
    readTime: "5 min read",
    // Listing and "Keep reading" cards keep their original pictures; the doc's photo is the article cover.
    image: "/images/new56.webp",
    imageAlt: "Hands packing a bag with a water bottle and essentials",
    thumb: "/images/resources/card-preparedness.png",
    cover: "/images/blog/preparedness-becomes-instinct-cover.webp",
    coverAlt: "A hand slipping a holographic box of Sip Check anti drink spike stickers into a black handbag",
    featured: false,
    seo: {
      title: "How to Build Safety Habits That Become Instinct | NAZR",
      description:
        "Why willpower fails in a scary moment, how long a safety habit takes to form, and the simple if-then plan that turns readiness into a reflex.",
      ogTitle: "How preparedness becomes instinct",
    },
    body: [
      {
        type: "p",
        text: "She locks the door, and before she has finished the thought she has already glanced back down the corridor. Getting into the cab, her thumb finds the share-location button before she remembers deciding to. Leaving the bar, her hand closes over the top of her glass without instruction.",
      },
      { type: "p", text: "She did not choose any of that. Her body chose it for her, a beat ahead of her mind." },
      {
        type: "p",
        text: "If you recognise yourself here, you are looking at the most important and least understood truth about staying ready: the readiness that holds up is almost never a decision. It is a habit. And habits do not work the way most of us think they do.",
      },
      { type: "h2", text: "Why willpower fails in a scary moment" },
      {
        type: "p",
        text: "We like to imagine that in a frightening moment we will think clearly, weigh our options, and act. The research suggests otherwise.",
      },
      {
        type: "p",
        text: "The psychologist Wendy Wood, who has spent decades studying habits, has shown that when people are tired, distracted or stressed, they lean less on careful decision-making and more on habit: whatever response they have practised enough that it no longer needs them.",
      },
      {
        type: "p",
        text: "This is the quiet problem at the centre of preparedness. The moment you most need a clear head is the moment you are least likely to have one. Whatever you have not made automatic, you cannot count on reaching for.",
      },
      { type: "quote", text: "Willpower is not a plan. A habit is." },
      { type: "h2", text: "Almost half of what you do, you never decide" },
      { type: "p", text: "How much of a life runs on this kind of autopilot? More than feels comfortable to admit." },
      {
        type: "p",
        text: "In a study by Wood and her colleagues, about 43% of what people did on an average day was done almost every day, in the same setting, while they were thinking about something else. Nearly half your day is not chosen in the moment. It is carried out by a part of the mind that does not wait for permission.",
      },
      {
        type: "p",
        text: "Psychologists often describe this as two ways of acting. One is conscious, deliberate and easily tired. The other is habitual, quiet and tireless. The first plans; the second simply acts, set off by the situation around it. Preparedness fails when it lives only in the first, because the first is the one that switches off when you are frightened or tired.",
      },
      { type: "h2", text: "How long does it take to build a safety habit?" },
      { type: "p", text: "The good news is that the automatic side can be taught, and the recipe is unglamorous." },
      {
        type: "p",
        text: "A habit forms when one behaviour is repeated in the same situation until the situation alone sets off the response. Not motivation. Not intensity. Repetition, tied to a context. Researchers call this cue-triggered automaticity, and it is why you reach for a seatbelt the moment you sit in a car, without a flicker of thought.",
      },
      {
        type: "p",
        text: "How long does it take? A study led by Phillippa Lally at University College London followed people forming everyday habits and found it took a median of 66 days to become automatic, though it ranged widely, from 18 days to 254. Two months, give or take, of doing the same small thing in the same moment.",
      },
      {
        type: "p",
        text: "And here is the part that matters for anyone who has ever felt like a failure for breaking a streak: Lally’s team found that missing a single day did not meaningfully set the process back. The habit keeps forming. You are allowed to be human about it.",
      },
      { type: "h2", text: "The if-then plan that builds an instinct" },
      { type: "p", text: "There is a way to speed this up, and psychologists have a name for it: implementation intentions." },
      {
        type: "p",
        text: "In 1999, Peter Gollwitzer brought together research showing that people who phrase a plan as a specific if-then link (“if I am in this situation, then I will do this”) follow through far more reliably than people who simply intend to do better. The if-then does something clever. It decides the action in advance and ties it to a trigger, so that when the moment arrives, there is no decision left to make.",
      },
      {
        type: "p",
        text: "This is exactly how preparedness turns into instinct. Not “I should be more careful”, which is a wish, but “when I get into a cab, I switch on Shield Mode”, which is a plan. Repeated a few dozen times, the cue does the work. The cab seat becomes the cue. The hand moves on its own.",
      },
      {
        type: "p",
        text: "It is also why readiness lasts longest when it hooks onto a moment you already have (leaving a venue, starting a journey, reaching your door) rather than asking you to build a new ritual from nothing. The things you carry work best when they fit into a moment that already exists, until reaching for them feels as automatic as locking the front door behind you.",
      },
      { type: "h2", text: "Good personal safety habits to start with" },
      { type: "p", text: "Pick one, tie it to a moment you already have, and repeat it:" },
      {
        type: "list",
        items: [
          "When I get into a cab, I share my live location or switch on Shield Mode.",
          "When I pack my bag, I clip my safety spray to the outside, where my hand can reach it.",
          "When my drink arrives, I cover it.",
          "When I make plans for a late night, I tell one person where I am going and when I should be back.",
          "When I set up a new phone, I save 112 and the Women Helpline 181.",
        ],
      },
      { type: "h2", text: "Why habits lower the Vigilance Tax" },
      {
        type: "p",
        text: "There is a counterintuitive payoff here, and it runs against everything the safety industry sells.",
      },
      { type: "p", text: "Preparedness done properly does not make you more vigilant. It makes you less." },
      {
        type: "p",
        text: "Conscious vigilance is the Vigilance Tax in its rawest form: the exhausting, deliberate scanning that drains attention every waking minute. A habit costs almost nothing. Once a readiness behaviour becomes automatic, it stops competing for the attention you would rather spend on your work, your friends, your actual life. The scanning becomes a reflex, and the mind it used to occupy is handed back to you.",
      },
      {
        type: "p",
        text: "That is the real promise. Not a life lived on higher alert, but one where the alertness has gone quiet and automatic, taking up almost none of the room it once did.",
      },
      { type: "h2", text: "The body remembers" },
      { type: "p", text: "So return to the woman at her door, the one who glanced back before she knew she had." },
      {
        type: "p",
        text: "That glance was not fear. It was fluency. Somewhere along the way a deliberate act had become an effortless one, and in becoming effortless it became dependable, the kind of thing that will still be there on the night she is too tired to think.",
      },
      {
        type: "p",
        text: "This is what preparedness looks like once it has matured. Not a heightened state. A quiet competence, running on its own, asking almost nothing of you.",
      },
      {
        type: "lead",
        text: "You were never supposed to think your way to safety in the hardest moment. You were supposed to have practised your way there, long before.",
      },
    ],
    takeaways: [
      "Under stress or tiredness, people fall back on habits rather than careful decisions (Wood).",
      "About 43% of everyday actions are done habitually, in the same setting, while thinking about something else.",
      "New habits took a median of 66 days to become automatic in Lally’s study, ranging from 18 to 254 days. Missing one day didn’t set people back.",
      "If-then plans (“when I get into a cab, I share my location”) make follow-through far more reliable (Gollwitzer).",
      "Tie each safety habit to a moment you already have, like leaving a venue or starting a journey.",
      "Once a safety habit is automatic, it takes far less attention, which lowers the Vigilance Tax.",
    ],
    faq: [
      {
        q: "How long does it take to build a safety habit?",
        a: "In a study by Phillippa Lally at University College London, new everyday habits took a median of 66 days to become automatic, with a range of 18 to 254 days. Missing a single day did not meaningfully slow things down. Repeating one small action in the same situation is what matters most.",
      },
      {
        q: "What are good personal safety habits for women?",
        a: "Sharing your live location when you get into a cab, keeping a safety spray clipped to the outside of your bag, covering your drink when it arrives, telling someone your plans for a late night, and saving 112 and the Women Helpline 181 in your phone. Start with one and tie it to a moment you already have.",
      },
      {
        q: "Why is it hard to think clearly in an emergency?",
        a: "Under stress or tiredness, people rely less on careful decision-making and more on habit, as Wendy Wood’s research shows. That is why safety steps you have practised until they are automatic are more dependable than plans you have only thought about.",
      },
      {
        q: "What is an if-then plan?",
        a: "An if-then plan, or implementation intention, links a situation to an action: “when I get into a cab, I share my location”. Psychologist Peter Gollwitzer showed that plans phrased this way are followed far more reliably than general intentions, because the decision is already made before the moment comes.",
      },
    ],
  },
  {
    slug: "the-commute-home",
    kicker: "A NAZR Field Note",
    title: "The Mental Safety Map Every Urban Woman Builds, and the Cost of Carrying It",
    shortTitle: "The mental safety map every urban woman builds",
    summary: "And the cost of carrying it.",
    excerpt:
      "From checking the number plate to sharing your trip, the journey home is full of quiet safety checks. Here's what women do on cabs and trains, why it works, and how to make it second nature.",
    category: "Safety",
    topic: "Women's safety",
    readTime: "4 min read",
    // Listing and "Keep reading" cards keep their original picture; the doc's illustration is the article cover.
    image: "/images/resources/card-commute-home.png",
    imageAlt: "A woman sitting inside a train checking her phone",
    cover: "/images/blog/mental-safety-map-cover.webp",
    coverAlt: "Illustration of a woman's profile with a city map inside her head, marking the longer route she takes, safe havens like a chai stall and pharmacy, and risk zones like an underpass",
    featured: false,
    body: [
      {
        type: "p",
        text: "There is a map of this city that exists on no phone and in no app. It has no street names printed on it, no metro lines in cheerful colour. It lives entirely in the heads of the women who move through the city, and almost none of them know they drew it.",
      },
      {
        type: "p",
        text: "Ask a woman the fastest way home and she will tell you. Ask her the way she actually takes, and you will get a different answer: longer, stranger, shaped by something she may struggle to name. The gap between those two routes is the map. This Field Note is about what is on it, and what it costs to carry.",
      },
      { type: "h2", text: "What is a mental map of a city?" },
      {
        type: "p",
        text: "In 1960, the urban planner Kevin Lynch noticed that everyone keeps a private mental image of their city, stitched together from paths, edges, districts, landmarks and the few nodes where lives meet. He called it the image of the city, and it is how all of us find our way without thinking.",
      },
      { type: "p", text: "Women keep Lynch’s map like everyone else. Then they draw a second one on top of it." },
      { type: "h2", text: "Why do women take longer routes home?" },
      { type: "p", text: "The second map is not about getting somewhere. It is about getting somewhere intact." },
      {
        type: "p",
        text: "In 1989, the geographer Gill Valentine studied how women move through cities. She found that their use of space is quietly shaped by a learned sense of where danger lives and when, and she described women’s fear as a spatial expression of patriarchy. Women do not simply navigate a city. They negotiate it.",
      },
      { type: "h3", text: "The legend" },
      { type: "p", text: "If you could see the second map, its legend would read like nothing in a tourist guide." },
      {
        type: "list",
        items: [
          "The shortcut through the park: fine until dusk, never after.",
          "The underpass: only with someone, never alone.",
          "The chai stall on the corner: safe, because the uncle there has known her for years.",
          "The pharmacy that stays open all night: a lighthouse, marked just in case.",
          "That stretch outside the bar: cross to the other side, always.",
        ],
      },
      {
        type: "p",
        text: "These are not decisions a woman makes fresh each evening. They are inscriptions, laid down over years, re-inked until the route plans itself. Valentine called the raw material of this map “images of danger”: the stories, warnings and near-misses from which women piece together where harm might be waiting.",
      },
      {
        type: "p",
        text: "Notice what is also there, quietly: the safe havens. The lit shop, the familiar face, the open door. The map is not only a record of fear. It is a record of refuge, and most women could draw theirs from memory right now.",
      },
      { type: "h2", text: "The map redraws itself" },
      { type: "p", text: "The unsettling thing about this map is that it is never finished." },
      {
        type: "p",
        text: "A streetlight dies, and a green route turns amber overnight. A construction hoarding goes up, and a clear pavement becomes a blind corner. A man begins appearing at the same bus stop, and a neutral place gets a small private warning that no one else can see.",
      },
      {
        type: "p",
        text: "The map updates silently, automatically, the way a habit runs without instruction. And that is precisely the cost almost no one counts. Keeping it takes no visible effort, which is exactly why it is so easy to mistake for nothing at all.",
      },
      { type: "h2", text: "Not every woman carries the same map" },
      { type: "p", text: "It would be convenient to say every woman carries an identical map. She does not." },
      {
        type: "p",
        text: "The woman who can book a cab at the first flicker of unease carries a lighter one than the woman whose budget ends at the bus. The later the shift, the longer the walk, the fewer the lit windows, the heavier the map becomes. Fear of public space is not shared out evenly, and the women with the fewest options are often asked to map the most. The map is universal in kind, never in weight.",
      },
      { type: "h2", text: "Why do women avoid certain areas at night?" },
      {
        type: "p",
        text: "Here is the real price, and it is not the energy of keeping the map. It is the territory the map quietly deletes.",
      },
      {
        type: "p",
        text: "Every amber zone she learns to skirt is a piece of the city she no longer fully owns. The park she stops crossing. The late film she stops attending. The street she would have loved to live on, ruled out before the lease was signed. The researcher Fiona Vera-Gray describes how women trade freedom for safety in countless small, unremarked ways, and the mental map is the ledger where those trades are recorded.",
      },
      {
        type: "p",
        text: "The figures echo it. The National Commission for Women’s NARI 2025 report surveyed 12,770 women across 31 Indian cities. Around 40% said they feel unsafe or not so safe in their city, and their concerns rise after dark. A safety map, in other words, is also a map of a city a woman has been slowly edited out of.",
      },
      { type: "h2", text: "What the map is really for" },
      {
        type: "p",
        text: "So the next time you take the longer way without quite knowing why, look at what your feet already know. You are reading a map you never agreed to make, kept faithfully against a day you hope never comes.",
      },
      {
        type: "p",
        text: "The point of readiness is not to make that map larger or its warnings louder. It is the opposite. It is to give a woman enough quiet confidence, and the right things within reach, that she can begin to redraw a route back in: to colour an amber street green again, to take back one small square of the city the map had taken from her.",
      },
      { type: "p", text: "A woman should be able to put part of the map down." },
      {
        type: "lead",
        text: "That she so rarely can is not a fact about women. It is a fact about the city. And maps, unlike cities, can always be redrawn.",
      },
    ],
    takeaways: [
      "Everyone keeps a mental map of their city (Kevin Lynch, 1960). Women add a second one, marking where and when danger might be.",
      "Geographer Gill Valentine found that women’s fear shapes how they use public space, built from “images of danger”: stories, warnings and near-misses.",
      "The map also marks safe havens: lit shops, familiar faces, open doors.",
      "It is not carried equally. Women with fewer options, like later shifts or no cab budget, often carry the heaviest one.",
      "Its real cost is the parts of the city women stop using.",
      "Around 40% of women in Indian cities feel unsafe or not so safe, with concerns rising after dark (NARI 2025).",
    ],
    faq: [
      {
        q: "Why do women take longer routes home?",
        a: "Many women choose routes by safety, not speed: lit streets, busier roads, familiar shops. Geographer Gill Valentine found that women build a mental map of where and when danger might be, from stories, warnings and their own experience. The longer route is that map at work.",
      },
      {
        q: "Why do women avoid certain areas at night?",
        a: "Because unease rises after dark. In the National Commission for Women’s NARI 2025 survey of 12,770 women in 31 Indian cities, around 40% said they feel unsafe or not so safe in their city, with concerns rising at night. Avoiding places is one way women manage that risk, at the cost of parts of their city.",
      },
      {
        q: "What is the geography of women’s fear?",
        a: "It is the idea, from geographer Gill Valentine’s 1989 research, that women’s fear of violence shapes how they use public space: which streets they take, which places they avoid and at what times. She found this fear is learned from stories, warnings and experiences, and that it restricts women’s freedom in the city.",
      },
      {
        q: "What is a mental map?",
        a: "A mental map is the picture of a place that each of us carries in our head. Urban planner Kevin Lynch described it in 1960 as built from paths, edges, districts, nodes and landmarks. Women often carry a second layer on top, marking which places feel safe or unsafe, and when.",
      },
    ],
  },
  {
    slug: "whos-in-your-trusted-circle",
    kicker: "A NAZR Field Note",
    title: "Who’s in Your Trusted Circle? Why the People You Check In With Matter",
    shortTitle: "Who's in your trusted circle?",
    summary: "Why the people you check in with matter.",
    excerpt:
      "The friend who always texts back. The sister who always picks up. Your trusted circle is a safety tool in itself. Learn how to build one and keep it in the loop.",
    category: "Safety",
    topic: "Personal safety",
    readTime: "4 min read",
    // Listing and "Keep reading" cards keep their original picture; the doc's illustration is the article cover.
    image: "/images/resources/card-trusted-circle.png",
    imageAlt: "Two friends smiling and looking at a phone together at a cafe",
    cover: "/images/blog/trusted-circle-cover.webp",
    coverAlt: "Illustration of a young woman looking at her phone, surrounded by a circle of caring hands",
    featured: false,
    seo: {
      title: "Who Should Be Your Emergency Contacts? Trusted Circle | NAZR",
      description:
        "Who to add as your emergency contacts, why a big group chat is not a safety plan, and how to build a Trusted Circle that will actually respond.",
      ogTitle: "Who's in your Trusted Circle?",
    },
    body: [
      {
        type: "p",
        text: "It is 11:50 at night and her phone lights up before she has even reached the gate. One word from her sister: reached?",
      },
      {
        type: "p",
        text: "She did not ask her to wait up. She did not say which cab she took. Her sister simply knew, the way the people closest to us always seem to know, that tonight was a late one.",
      },
      {
        type: "p",
        text: "Every woman has a few people like this. The friend who always texts back. The sister who picks up on the first ring. The flatmate who notices when you are not home yet. We rarely think of them as part of a safety plan. But they are the most important part of it.",
      },
      { type: "h2", text: "Your safety plan is people" },
      {
        type: "p",
        text: "We tend to picture safety as things: a spray in the bag, a lock on the door, an app on the phone. All of those help. But almost every safety tool ends the same way, with a message to someone who cares whether you get home.",
      },
      {
        type: "p",
        text: "The fake call on a quiet street works because it pretends someone is on the line. Sharing your location works because someone is watching the dot. Every one of these habits is reaching for the same thing: a person who will notice, and act.",
      },
      {
        type: "p",
        text: "Women in India already build their safety around people. When Georgia Tech researchers interviewed women in New Delhi, many described photographing the driver and number plate before getting into a cab or auto, sending it to family, and sending location updates during the ride. The police, they said, could not always be counted on to respond. Family and friends could.",
      },
      {
        type: "p",
        text: "Criminologists have a name for what those people become. In 1979, Lawrence Cohen and Marcus Felson set out what became routine activity theory: harm is most likely when three things meet, someone motivated to cause it, someone within reach, and no capable guardian. A guardian does not have to wear a uniform. It can be anyone whose attention makes harm less likely. The sister who waits up is a guardian.",
      },
      {
        type: "p",
        text: "That is your Trusted Circle. The question is not whether you have one. It is whether you chose it on purpose.",
      },
      { type: "h2", text: "Why a big group chat isn’t a safety plan" },
      {
        type: "p",
        text: "It is tempting to think more people means more safety. Drop your location in the family group, post “leaving now” to fifteen friends, and surely someone will be watching.",
      },
      {
        type: "p",
        text: "Psychology says otherwise. In a famous 1968 study, John Darley and Bibb Latané had students listen over an intercom as another student appeared to have a seizure. When students believed they were the only one who could hear, 85% went for help while the seizure was still happening. When they believed four others could also hear, only 31% did. The researchers called it diffusion of responsibility: when everyone could act, each person assumes someone else will.",
      },
      {
        type: "p",
        text: "A group chat of fifteen can be quieter, in the moment that matters, than a circle of three who each know it is on them.",
      },
      { type: "h2", text: "Who should be in your Trusted Circle?" },
      { type: "p", text: "The right people are not always the closest ones. Look for people who:" },
      {
        type: "list",
        items: [
          "Pick up. Day or night, they answer, or call back fast.",
          "Stay calm. They will act, not panic, if something feels wrong.",
          "Know your routine. They know where you work, who you are with and roughly when you get home.",
          "Can reach you, or reach help. Ideally at least one person lives in your city, and one person can always be awake for you.",
          "Respect your choice. They are there because you asked them, not because they insisted on tracking you.",
        ],
      },
      {
        type: "p",
        text: "For many women that is a sibling, a parent, a close friend and a flatmate. For others it is a colleague, a partner or a cousin who lives nearby. There is no right list, only the right questions.",
      },
      { type: "h2", text: "How many people should be in your Trusted Circle?" },
      {
        type: "p",
        text: "Three to five is enough. Fewer than three, and you risk no one being free when it matters. More than five, and you are back to the group chat problem, where everyone assumes someone else has it.",
      },
      { type: "p", text: "The NAZR app lets you add up to five people, for exactly this reason." },
      { type: "h2", text: "What to tell the people in your circle" },
      { type: "p", text: "A Trusted Circle only works if the people in it know they are in it. Tell each of them:" },
      {
        type: "list",
        items: [
          "That you have added them, and why.",
          "What an alert from you means: something is wrong, and you need them to act now.",
          "What to do: call you first, and if you don’t answer, call 112 and share your last location.",
          "When you might be late, so a quiet evening isn’t mistaken for an emergency, and an emergency isn’t mistaken for a quiet evening.",
        ],
      },
      {
        type: "p",
        text: "That last part matters most. The old “text me when you’re home” ritual failed because silence could mean anything. A circle that knows your plans can tell the difference.",
      },
      { type: "h2", text: "Keep your circle current" },
      {
        type: "p",
        text: "Circles change. A friend moves cities. A flatmate moves out. A number changes. Check your Trusted Circle every few months, and whenever your life changes shape: a new job, a new city, a new route home.",
      },
      { type: "h2", text: "How the NAZR app uses your Trusted Circle" },
      { type: "p", text: "The NAZR app is built around the people you choose." },
      {
        type: "list",
        items: [
          "SOS: one tap sends up to five people in your Trusted Circle a WhatsApp alert with your live location, with SMS as backup.",
          "Shield Mode: switch it on for a journey. If you miss a check-in, your Trusted Circle is alerted within 5 minutes and SOS starts on its own.",
          "From their side: your Trusted Circle can trigger SOS for you remotely if something seems wrong.",
          "No app needed: the people in your circle don’t need to download anything to get your alerts.",
        ],
      },
      { type: "h2", text: "The people who wait up" },
      {
        type: "p",
        text: "Go back to the sister who sent one word at 11:50. She did not need a system to care. But on the night something goes wrong, care needs a system: a clear alert, the right people, and a plan everyone already knows.",
      },
      { type: "lead", text: "You already have the people. Choose them on purpose, tell them, and keep them in the loop." },
    ],
    takeaways: [
      "Almost every safety habit ends with a message to someone who cares whether you get home. Those people are your Trusted Circle.",
      "Women in New Delhi told researchers they send cab details and location updates to family, because the police can’t always be counted on to respond (Karusala and Kumar, 2017).",
      "In criminology, a “capable guardian” makes harm less likely, and it doesn’t have to be the police (Cohen and Felson, 1979).",
      "Big groups slow help down: 85% of people who thought they alone heard an emergency acted, against 31% who thought four others heard it too (Darley and Latané, 1968).",
      "Choose 3 to 5 people who pick up, stay calm, know your routine, and can reach you or reach help. Tell them they are in your circle and what to do.",
      "Review your circle every few months and whenever your life changes.",
      "In the NAZR app, up to five people get your SOS on WhatsApp with your live location, and they don’t need the app.",
    ],
    faq: [
      {
        q: "Who should be your emergency contacts?",
        a: "People who will pick up, stay calm and act: often a sibling, parent, close friend or flatmate. Ideally, at least one person lives in your city and one is reliably awake when you travel late. Choose them yourself, and tell each of them that they are your emergency contact and what to do if they get an alert.",
      },
      {
        q: "How many emergency contacts should you have?",
        a: "Three to five. Fewer than three, and no one may be free when it matters. More than five, and people tend to assume someone else will respond: in a classic 1968 study, 85% of people who thought they alone heard an emergency acted, but only 31% did when they thought four others heard it too. The NAZR app lets you add up to five people.",
      },
      {
        q: "Do the people in my Trusted Circle need the NAZR app?",
        a: "No. When you trigger SOS, the people in your Trusted Circle get a WhatsApp alert with your live location, with SMS as backup. They don’t need to download anything. They can also trigger SOS for you remotely if something seems wrong.",
      },
      {
        q: "What should you tell your emergency contacts?",
        a: "Tell them they are your emergency contact, what an alert from you means, and what to do: call you first, and if you don’t answer, call 112 and share your last location. Let them know when you will be late, so they can tell a quiet evening from an emergency.",
      },
    ],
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
