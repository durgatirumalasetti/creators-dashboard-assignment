import type { AccentId, SiteFontId, SitePost } from "@/types/website";

/** Copy for the "3g — Your Website (Preview + Customize)" step. */
export const WEBSITE_CONTENT = {
  metaTitle: "Here's your website",
  title: "Here's your website",
  subtitle:
    "Preview and customize the look — you can always change this later.",
  previewLabel: "Preview of your website",
  /** Shown in the browser bar: "creators.app/aanya". */
  siteUrl: (username: string) => `creators.app/${username}`,
  customize: {
    title: "Make it yours",
    subtitle: "Pick a look for your site. You can change this anytime.",
    colorLabel: "Color",
    fontLabel: "Font",
    fontSample: "Aa",
  },
  accents: [
    { id: "purple", label: "Purple" },
    { id: "charcoal", label: "Charcoal" },
    { id: "orange", label: "Orange" },
    { id: "red", label: "Red" },
  ] satisfies { id: AccentId; label: string }[],
  fonts: [
    { id: "geist", label: "Geist" },
    { id: "figtree", label: "Figtree" },
    { id: "dmSans", label: "DM Sans" },
    { id: "urbanist", label: "Urbanist" },
  ] satisfies { id: SiteFontId; label: string }[],
  features: [
    { icon: "image", text: "Post exclusive content for your subscribers" },
    { icon: "card", text: "Sell memberships & one-off unlocks" },
    { icon: "link", text: "Replace every other bio link with this one" },
  ] as const,
  completeLabel: "Complete Building the Website",
  skipLabel: "Skip to Dashboard",
  savingLabel: "Saving…",
  saveError: "We couldn\u2019t save your website. Please try again.",
  /** Shown in the URL bar when the page is opened without a username. */
  fallbackUsername: "username",
} as const;

/** Sample creator shown in the preview (Figma "1a — Creator Website Home"). */
export const SAMPLE_SITE = {
  nav: {
    home: "Home",
    exclusive: "Exclusive",
    logIn: "Log In",
    join: "Join",
    share: "Share",
  },
  profile: {
    name: "Maya Chen",
    heroAlt: "Maya Chen holding a yoga pose at sunset",
    avatarAlt: "Maya Chen",
    verifiedLabel: "Verified creator",
    bio: "Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time",
    seeMore: "see more",
    primaryAction: "Send Enquiry",
    secondaryAction: "Connect",
  },
  highlights: {
    title: "Highlights",
    items: ["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"],
  },
  feed: {
    filters: ["All", "Members Only", "Public"],
    sectionTitle: "Recent",
    pinnedLabel: "Pinned",
    playLabel: "Play",
  },
  posts: [
    {
      id: "market-haul",
      kind: "gallery",
      layout: "grid5",
      time: "1h ago",
      pinned: true,
      extraCount: 3,
      caption: "Sunday market haul + what’s in my studio bag this week",
    },
    {
      id: "first-year",
      kind: "text",
      time: "2h ago",
      text: "Three things I wish someone told me before my first year of teaching yoga: your body will not look like your students’ bodies, rest is a practice not a reward, and the...",
      seeMore: "see more",
    },
    {
      id: "studio-shoot",
      kind: "gallery",
      layout: "grid3",
      time: "5h ago",
      caption: "Studio shoot",
    },
    {
      id: "breath-tip",
      kind: "reel",
      time: "18h ago",
      duration: "0:48",
      caption: "Quick tip: reset your breath before a hard set",
    },
    {
      id: "zone-2",
      kind: "text",
      time: "20h ago",
      badge: { tone: "info", label: "New Post" },
      text: "“Zone 2 cardio this week — who’s in?”",
    },
    {
      id: "walkthrough",
      kind: "video",
      time: "2 days ago",
      badge: { tone: "danger", label: "PPV", locked: true },
      duration: "0:32",
      aspectLabel: "16:9",
      unlockLabel: "Unlock · ₹99",
      caption: "Full studio walkthrough + gear list (members bonus cut)",
    },
    {
      id: "workout-poll",
      kind: "poll",
      time: "2d ago",
      options: [
        { label: "HIIT", percent: 62 },
        { label: "Yoga Flow", percent: 38 },
      ],
      caption: "Which workout style should I cover next week?",
    },
    {
      id: "workshop-bts",
      kind: "gallery",
      layout: "grid5",
      time: "4 days ago",
      badge: { tone: "warning", label: "Members" },
      unlockLabel: "Unlock · ₹99",
      caption: "Behind the scenes prepping for next month’s workshop",
    },
    {
      id: "voice-note",
      kind: "audio",
      time: "4d ago",
      duration: "1:12",
      waveform: [
        6, 20, 28, 25, 13, 14, 25, 28, 20, 6, 20, 28, 25, 13, 14, 25, 27, 20, 7,
        21, 28, 25, 13, 14, 26, 27, 19, 7, 21, 28, 24, 12, 15, 26,
      ],
      caption: "Voice note: staying consistent when motivation dips",
    },
    {
      id: "flatlay",
      kind: "photo",
      time: "6d ago",
      caption: "Morning routine flatlay",
    },
  ] satisfies SitePost[],
  announcement: {
    eyebrow: "UPCOMING EVENT",
    title: "Live Q&A: Building a Slow Morning Routine",
    date: "Sun, Aug 24 · 7:00 PM",
    action: "Set Reminder",
    slides: 3,
  },
  subscriptions: {
    title: "Subscriptions",
    viewAll: "View all ›",
    perMonth: "/mo",
    action: "Subscribe",
    plans: [
      {
        id: "community",
        name: "Community",
        price: "₹199",
        description: "Community posts & Lives",
      },
      {
        id: "inner-circle",
        name: "Inner Circle",
        price: "₹599",
        description: "Everything + 1:1 access",
      },
    ],
  },
  stickyBadge: "Create your own website",
  footer: {
    poweredBy: "Powered by Creator-O",
    socials: [
      { id: "instagram", label: "Instagram", icon: "/icons/instagram.svg" },
      { id: "youtube", label: "YouTube", icon: "/icons/youtube.svg" },
      { id: "tiktok", label: "TikTok", icon: "/icons/tiktok.svg" },
    ],
    subscribers: "2.4K Subscribers",
    copyright: "© 2026 Maya Chen · creators.app/mayachen",
    cta: "Create your own website",
  },
} as const;
