// AVOZA — Canonical typed content extracted from website-main/ (OLD) + confirmed decisions.
// Stage 1 deliverable. No copy is invented; unverified/missing fields are marked with explicit TODOs.

export type ContentStatus = "LIVE" | "DORMANT";

export type ProjectClassification =
  | "Client work"
  | "Concept study"
  | "Concept"
  | "Self-initiated";

export interface TodoNote {
  readonly id: string;
  readonly area: string;
  readonly note: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly type: string;
  readonly est: string;
  readonly tagline: string;
  readonly positioning: string;
  readonly location: string;
  readonly locationShort: string;
  readonly responseGuarantee: string;
  readonly email: string;
  readonly phone: string;
  readonly whatsappUrl: string;
  readonly assets: {
    readonly wordmark: string;
    readonly logoMarkDarkBg: string;
    readonly logoMarkInk: string;
    readonly logoLockup: string;
    readonly ogImage: string;
    readonly displayFontWoff2: string;
    readonly displayFontTodo: string;
  };
  readonly socialLinks: readonly {
    readonly platform: string;
    readonly url: string | null;
    readonly status: ContentStatus;
    readonly todo?: string;
  }[];
}

export interface RouteSeo {
  readonly route: string;
  readonly status: ContentStatus;
  readonly title: string;
  readonly description: string;
  readonly ogImage: string;
}

export interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly status: ContentStatus;
}

export interface HeroContent {
  readonly status: ContentStatus;
  readonly ariaLabel: string;
  readonly metaLeft: string;
  readonly metaRight: string;
  readonly kicker: string;
  readonly wordmarkAlt: string;
  readonly wordmarkSrc: string;
  readonly taglinePrefix: string;
  readonly taglineEmphasis: string;
  readonly taglineSuffix: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly media: {
    readonly posterSrc: string;
    readonly videoSrc: string;
    readonly wetpaneSrc: string;
    readonly alt: string;
  };
  readonly loader: {
    readonly topLine1: string;
    readonly topLine2Em: string;
    readonly topLine2Rest: string;
    readonly bottomLine1: string;
    readonly bottomLine2Rest: string;
    readonly bottomLine2Em: string;
  };
  readonly tickerItems: readonly string[];
}

export interface ManifestoContent {
  readonly status: ContentStatus;
  readonly kicker: string;
  readonly lines: readonly {
    readonly num: string;
    readonly text: string;
    readonly accent: string | null;
    readonly side: -1 | 1;
  }[];
}

export interface ProofContent {
  readonly statusHome: ContentStatus;
  readonly statusWork: ContentStatus;
  readonly stats: readonly {
    readonly value: number;
    readonly suffix: string;
    readonly label: string;
    readonly note: string;
    readonly status: ContentStatus;
    readonly noteFromDecisions?: string;
  }[];
  readonly strapline: string;
}

export interface PrinciplesContent {
  readonly status: ContentStatus;
  readonly label: string;
  readonly title: string;
  readonly items: readonly {
    readonly num: string;
    readonly title: string;
    readonly spec: string;
  }[];
}

export interface StudioContent {
  readonly status: ContentStatus;
  readonly lede: string;
  readonly capabilities: readonly {
    readonly name: string;
    readonly items: string;
  }[];
  readonly builtFor: string;
}

export interface ShootsContent {
  readonly status: ContentStatus;
  readonly label: string;
  readonly title: string;
  readonly intro: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly shots: readonly {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly name: string;
    readonly location: string;
  }[];
}

export interface ServiceItem {
  readonly num: string;
  readonly slug: string;
  readonly title: string;
  readonly tag: string;
  readonly desc: string;
  readonly items: readonly string[];
  readonly mediaCode: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly statusHome: ContentStatus;
  readonly statusServicesPage: ContentStatus;
}

export interface EngagementModel {
  readonly name: string;
  readonly tag: string;
  readonly bestFor: string;
  readonly points: readonly string[];
  readonly serviceChip: string;
  readonly statusHome: ContentStatus;
  readonly statusServicesPage: ContentStatus;
}

export interface ProcessStage {
  readonly num: string;
  readonly name: string;
  readonly question: string;
  readonly title: string;
  readonly desc: string;
  readonly focus: string;
  readonly outcome: string;
}

export interface ProcessContent {
  readonly statusHome: ContentStatus;
  readonly statusProcessPage: ContentStatus;
  readonly hero: {
    readonly kickerLeft: string;
    readonly kickerRight: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleLine2Accent: string;
    readonly desc: string;
  };
  readonly philosophy: {
    readonly metaLeft: string;
    readonly metaRight: string;
    readonly headingLine1: string;
    readonly headingLine2Prefix: string;
    readonly headingLine2Emphasis: string;
    readonly body: string;
    readonly caption: string;
  };
  readonly stagesIntro: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleLine2Accent: string;
    readonly lede: string;
    readonly summaryPrefix: string;
    readonly summaryStrong: string;
  };
  readonly stages: readonly ProcessStage[];
  readonly connectorWords: readonly string[];
  readonly connectedThinking: {
    readonly metaLeft: string;
    readonly metaRight: string;
    readonly heading: string;
    readonly lead: string;
    readonly tiles: readonly {
      readonly numLabel: string;
      readonly title: string;
      readonly desc: string;
    }[];
    readonly closingKicker: string;
    readonly closingStatement: string;
  };
  readonly clarityBand: {
    readonly items: readonly {
      readonly code: string;
      readonly heading: string;
      readonly desc: string;
    }[];
    readonly note: string;
  };
}

export interface FaqEntry {
  readonly id: string;
  readonly num: string;
  readonly question: string;
  readonly answer: string;
  readonly source: "Faq.js" | "ProcessPageContent.js";
  readonly status: ContentStatus;
  readonly overlapsWithId?: string;
}

export interface MemberApproachStep {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
}

export interface MemberBackgroundStat {
  readonly key: string;
  readonly value: string;
}

export interface MemberEducationItem {
  readonly title: string;
  readonly institutionOrNote: string;
}

export interface TeamMemberProfile {
  readonly slug: string;
  readonly name: string;
  readonly role: string;
  readonly profilePath: string | null;
  readonly status: ContentStatus;
  readonly shortBio?: string;
  readonly portrait: {
    readonly src: string | null;
    readonly alt: string;
    readonly todo?: string;
  };
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
  readonly hero: {
    readonly stepLabel: string;
    readonly locationLabel: string;
    readonly jobBadge: string;
    readonly manifestoLines: readonly string[];
    readonly identityLabel: string;
    readonly disciplines: readonly string[];
    readonly photoLabel: string;
  };
  readonly tickerItems: readonly string[];
  readonly statement: {
    readonly eyebrow: string;
    readonly headingLines: readonly string[];
    readonly bio: string;
  };
  readonly approach: {
    readonly eyebrow: string;
    readonly headingLines: readonly string[];
    readonly counterLabel: string;
    readonly steps: readonly MemberApproachStep[];
  };
  readonly background: {
    readonly eyebrow: string;
    readonly headingLines: readonly string[];
    readonly paragraphs: readonly string[];
    readonly signoff: string;
    readonly highlightNum: string;
    readonly highlightNote: string;
    readonly stats: readonly MemberBackgroundStat[];
  };
  readonly expertise: {
    readonly eyebrow: string;
    readonly heading: string;
    readonly counterLabel: string;
    readonly items: readonly string[];
  };
  readonly education: {
    readonly eyebrow: string;
    readonly items: readonly MemberEducationItem[];
  };
  readonly philosophy: {
    readonly eyebrow: string;
    readonly northStarLabel: string;
    readonly lines: readonly string[];
    readonly closingLine: string;
    readonly closingStrong: string;
  };
}

export interface ProjectGalleryAsset {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly title?: string;
  readonly subtitle?: string;
}

export interface ProjectSection {
  readonly code: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly body: readonly string[];
  readonly bullets?: readonly string[];
}

export interface ProjectCaseStudy {
  readonly num: string;
  readonly slug: string;
  readonly title: string;
  readonly categoryLine: string;
  readonly classification: ProjectClassification;
  readonly statusHome: ContentStatus;
  readonly statusWorkIndex: ContentStatus;
  readonly statusProjectPage: ContentStatus;
  readonly canonicalSource: string;
  readonly logoThumbSrc: string;
  readonly logoThumbAlt: string;
  readonly heroImageSrc: string;
  readonly heroImageAlt: string;
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
  readonly eyebrow: string;
  readonly headline: string;
  readonly summary: string;
  readonly locationText: string;
  readonly metadata: readonly { readonly label: string; readonly value: string }[];
  readonly metricsNote?: {
    readonly headline: string;
    readonly value: string;
    readonly timeframe: string;
    readonly body: string;
    readonly disclaimer: string;
  };
  readonly sections: readonly ProjectSection[];
  readonly palette?: readonly { readonly name: string; readonly hexOrTone: string; readonly note?: string }[];
  readonly gallery: readonly ProjectGalleryAsset[];
  readonly disclaimer?: string;
  readonly credits?: readonly string[];
}

export interface JournalPost {
  readonly slug: string;
  readonly n: string;
  readonly title: string;
  readonly category: "UX" | "TYPOGRAPHY" | "MOTION";
  readonly date: string;
  readonly excerpt: string;
  readonly standfirst: string;
  readonly body: readonly string[];
  readonly pullQuote: string;
  readonly statusJournalPage: ContentStatus;
  readonly statusHomeTeaser: ContentStatus;
}

export interface ChatbotOptionCard {
  readonly key: "brand" | "web" | "social" | "custom";
  readonly title: string;
  readonly reply: string;
  readonly suggestions: readonly string[];
}

export interface ChatbotQaEntry {
  readonly key: string;
  readonly text: string;
  readonly suggestions: readonly string[];
}

export interface ChatbotKnowledgeContent {
  readonly status: ContentStatus;
  readonly ui: {
    readonly launcherLabel: string;
    readonly headerTitle: string;
    readonly statusLabel: string;
    readonly eyebrow: string;
    readonly headlineLine1: string;
    readonly headlineBlood: string;
    readonly headlineLine2End: string;
    readonly subtext: string;
    readonly initialInputPlaceholder: string;
    readonly followUpTagline: string;
    readonly whatsappBannerLabel: string;
  };
  readonly initialOptions: readonly ChatbotOptionCard[];
  readonly hierarchyQa: readonly ChatbotQaEntry[];
  readonly intentReplies: {
    readonly whatsappDirect: { readonly text: string; readonly suggestions: readonly string[] };
    readonly pricing: { readonly text: string; readonly suggestions: readonly string[] };
    readonly timeline: { readonly text: string; readonly suggestions: readonly string[] };
    readonly team: { readonly text: string; readonly suggestions: readonly string[] };
    readonly greeting: { readonly text: string; readonly suggestions: readonly string[] };
    readonly fallback: { readonly text: string; readonly suggestions: readonly string[] };
  };
  readonly approachKeywords: readonly string[];
  readonly confirmedPromisesKept: readonly string[];
  readonly unconfirmedClaimsRemoved: readonly string[];
}

export interface AvozaContent {
  readonly todos: readonly TodoNote[];
  readonly site: SiteConfig;
  readonly seo: readonly RouteSeo[];
  readonly nav: {
    readonly desktopLinks: readonly NavItem[];
    readonly ctaLabel: string;
    readonly ctaHref: string;
    readonly mobileTabs: readonly NavItem[];
    readonly secondaryRoutes: readonly NavItem[];
  };
  readonly footer: {
    readonly status: ContentStatus;
    readonly marqueeWord: string;
    readonly brandMarkSrc: string;
    readonly wordmark: string;
    readonly descriptorLines: readonly string[];
    readonly columns: readonly {
      readonly heading: string;
      readonly links: readonly { readonly label: string; readonly href: string; readonly external?: boolean }[];
    }[];
    readonly copyright: string;
    readonly tagline: string;
  };
  readonly hero: HeroContent;
  readonly manifesto: ManifestoContent;
  readonly proof: ProofContent;
  readonly principles: PrinciplesContent;
  readonly studio: StudioContent;
  readonly shoots: ShootsContent;
  readonly whyUsSection: {
    readonly label: string;
    readonly title: string;
    readonly lede: string;
    readonly card1Title: string;
    readonly card2Title: string;
    readonly card3Title: string;
    readonly card3Sub: string;
  };
  readonly aboutUsSection: {
    readonly label: string;
    readonly title: string;
    readonly lede: string;
    readonly ctaLabel: string;
    readonly ctaHref: string;
  };
  readonly servicesSection: {
    readonly label: string;
    readonly title: string;
    readonly exploreLabel: string;
    readonly exploreHref: string;
  };
  readonly servicesPageHero: {
    readonly status: ContentStatus;
    readonly eyebrow: string;
    readonly title: string;
    readonly lede: string;
  };
  readonly services: readonly ServiceItem[];
  readonly engagementSection: {
    readonly label: string;
    readonly title: string;
    readonly ctaLabel: string;
    readonly models: readonly EngagementModel[];
  };
  readonly process: ProcessContent;
  readonly processHomeSummary: {
    readonly label: string;
    readonly title: string;
    readonly lede: string;
    readonly fullProcessLabel: string;
    readonly fullProcessHref: string;
    readonly focusHeading: string;
    readonly outcomeHeading: string;
  };
  readonly faqs: {
    readonly sectionLabel: string;
    readonly sectionTitle: string;
    readonly processFaqEyebrow: string;
    readonly processFaqTitle: string;
    readonly processFaqLede: string;
    readonly combinedHomePlusProcessUnique: readonly FaqEntry[];
    readonly processPageFaqs: readonly FaqEntry[];
  };
  readonly team: {
    readonly status: ContentStatus;
    readonly aboutHero: { readonly eyebrow: string; readonly title: string };
    readonly sectionLabel: string;
    readonly sectionTitle: string;
    readonly sectionSub: string;
    readonly viewProfilePrefix: string;
    readonly members: readonly TeamMemberProfile[];
  };
  readonly workSection: {
    readonly homeLabel: string;
    readonly homeKicker: string;
    readonly homeHeading: string;
    readonly indexLabel: string;
    readonly indexTitle: string;
    readonly viewCaseLabel: string;
    readonly viewAllLabel: string;
    readonly viewAllHref: string;
    readonly projects: readonly ProjectCaseStudy[];
    readonly archivedOldEntryNote: string;
  };
  readonly journal: {
    readonly statusPage: ContentStatus;
    readonly statusHomeTeaser: ContentStatus;
    readonly pageTitle: string;
    readonly teaserLabel: string;
    readonly teaserTitle: string;
    readonly bylinePrefix: string;
    readonly posts: readonly JournalPost[];
  };
  readonly contact: {
    readonly status: ContentStatus;
    readonly sectionLabel: string;
    readonly sectionTitle: string;
    readonly headlinePrefix: string;
    readonly headlineAccent: string;
    readonly headlineSuffix: string;
    readonly rows: readonly {
      readonly label: string;
      readonly value: string;
      readonly href?: string;
      readonly external?: boolean;
    }[];
    readonly serviceChips: readonly string[];
    readonly formLabels: {
      readonly nameLabel: string;
      readonly namePlaceholder: string;
      readonly emailLabel: string;
      readonly emailPlaceholder: string;
      readonly servicesLabel: string;
      readonly servicesHint: string;
      readonly serviceOtherPlaceholder: string;
      readonly messageLabel: string;
      readonly messagePlaceholder: string;
      readonly submitIdle: string;
      readonly submitSending: string;
      readonly formNote: string;
      readonly doneHeading: string;
      readonly doneSub: string;
      readonly doneReset: string;
    };
  };
  readonly notFound: {
    readonly status: ContentStatus;
    readonly markSrc: string;
    readonly markAlt: string;
    readonly title: string;
    readonly code: string;
    readonly backLabel: string;
    readonly backHref: string;
  };
  readonly chatbot: ChatbotKnowledgeContent;
  readonly uiLabels: {
    readonly backToWork: string;
    readonly backToAbout: string;
    readonly backToJournal: string;
    readonly backHome: string;
    readonly galleryHeading: string;
    readonly paletteHeading: string;
    readonly disclaimerHeading: string;
    readonly creditsHeading: string;
    readonly otherProjectsHeading: string;
    readonly viewImage: string;
    readonly closeLightbox: string;
    readonly prevImage: string;
    readonly nextImage: string;
    readonly metricsHeading: string;
    readonly studioCapabilitiesLabel: string;
    readonly studioBuiltForLabel: string;
    readonly allCategoriesLabel: string;
    readonly articleCtaHeading: string;
    readonly teamMoreHeading: string;
  };
}

export const CONTENT: AvozaContent = {
  todos: [
    {
      id: "TODO-CHINTESHWAR-CONFIRMATIONS",
      area: "Team / Chinteshwar Pawar",
      note: "From files.zip: confirm if background-removed cutout is needed to match Kshitij/Tushar, AI automation start date if asked, role wording confirmation, and Kshitij & Tushar sign-off before deploy.",
    },
    {
      id: "FONT-SYNCOPATE",
      area: "Typography / Free Matching Font",
      note: "Replaced Azonix with Syncopate (Google Fonts / SIL OFL, commercial-safe) paired with Archivo & DM Mono.",
    },
    {
      id: "TODO-PRODUCTION-URL",
      area: "SEO / metadataBase",
      note: "Real production domain URL is not set; metadataBase, sitemap, and robots must be wired via NEXT_PUBLIC_SITE_URL once confirmed.",
    },
    {
      id: "TODO-RESEND-API-REMINDER",
      area: "API / Contact (Remind Before Deploy)",
      note: "REMINDER: Configure RESEND_API_KEY in environment variables before deploy so contact form briefs deliver to avozaindia@gmail.com.",
    },
    {
      id: "TODO-SOCIAL-URLS",
      area: "Footer / Social",
      note: "No official social media profile URLs exist in OLD (only WhatsApp +91 8275099243). Add official social URLs if applicable.",
    },
    {
      id: "TODO-TYPO-CHECK",
      area: "Chatbot",
      note: "User prompt Decision 4 confirmed '10-minnute call' (two n's) and '10-minute call' in follow-up #3; normalised to '10-minute call'.",
    },
  ],

  site: {
    name: "AVOZA",
    type: "Business Growth Agency",
    est: "2026",
    tagline: "Make your business impossible to ignore",
    positioning: "Full-service partner for ambitious brands",
    location: "India · Working Worldwide",
    locationShort: "India",
    responseGuarantee: "Within 24 hours",
    email: "avozaindia@gmail.com",
    phone: "+91 8275099243",
    whatsappUrl: "https://wa.me/918275099243",
    assets: {
      wordmark: "/images/avoza-wordmark.webp",
      logoMarkDarkBg: "/images/logo-mark.png",
      logoMarkInk: "/images/logo-mark-ink.png",
      logoLockup: "/images/logo-lockup.png",
      ogImage: "/images/og.png",
      displayFontWoff2: "Syncopate (Google Fonts — SIL OFL)",
      displayFontTodo: "Using free commercial-safe Google Font Syncopate + Archivo + DM Mono.",
    },
    socialLinks: [
      {
        platform: "WhatsApp",
        url: "https://wa.me/918275099243",
        status: "LIVE",
      },
      {
        platform: "Social Profiles",
        url: null,
        status: "DORMANT",
        todo: "TODO: No social profile URLs exist in OLD; supply official URLs if required.",
      },
    ],
  },

  seo: [
    {
      route: "/",
      status: "LIVE",
      title: "AVOZA — Branding, Content & Websites for Startups",
      description:
        "AVOZA builds branding, content, websites and performance marketing for startups and small businesses. From first idea to steady growth.",
      ogImage: "/images/og.png",
    },
    {
      route: "/services",
      status: "LIVE",
      title: "Services · AVOZA",
      description:
        "Social media, websites, photo shoots, brand and growth. Everything your business needs, under one roof.",
      ogImage: "/images/og.png",
    },
    {
      route: "/process",
      status: "LIVE",
      title: "Process · AVOZA",
      description:
        "Inside AVOZA's process: from deep understanding and sharp strategy to brand systems, creative production and continuous growth.",
      ogImage: "/images/og.png",
    },
    {
      route: "/work",
      status: "LIVE",
      title: "Work · AVOZA",
      description: "Selected shoots and work from the AVOZA studio.",
      ogImage: "/images/og.png",
    },
    {
      route: "/journal",
      status: "LIVE",
      title: "AVOZA · Journal",
      description:
        "Notes on the craft: UX, typography, motion. What we've learned building for the web.",
      ogImage: "/images/og.png",
    },
    {
      route: "/about",
      status: "LIVE",
      title: "About · AVOZA",
      description: "Meet the AVOZA team — Business Growth Agency based in India.",
      ogImage: "/images/og.png",
    },
  ],

  nav: {
    desktopLinks: [
      { href: "/#about", label: "About", status: "LIVE" },
      { href: "/services", label: "Services", status: "LIVE" },
      { href: "/work", label: "Work", status: "LIVE" },
      { href: "/process", label: "Process", status: "LIVE" },
    ],
    ctaLabel: "Start a project",
    ctaHref: "/#contact",
    mobileTabs: [
      { href: "/", label: "Home", status: "LIVE" },
      { href: "/#about", label: "About", status: "LIVE" },
      { href: "/process", label: "Process", status: "LIVE" },
      { href: "/work", label: "Work", status: "LIVE" },
      { href: "/#contact", label: "Contact", status: "LIVE" },
    ],
    secondaryRoutes: [
      { href: "/journal", label: "Journal", status: "LIVE" },
    ],
  },

  footer: {
    status: "LIVE",
    marqueeWord: "AVOZA",
    brandMarkSrc: "/images/logo-mark.png",
    wordmark: "AVOZA",
    descriptorLines: ["BUSINESS GROWTH AGENCY", "EST. 2026 · IND → WORLD"],
    columns: [
      {
        heading: "SITEMAP",
        links: [
          { label: "About", href: "/#about" },
          { label: "Services", href: "/services" },
          { label: "Work", href: "/work" },
          { label: "Process", href: "/process" },
          { label: "Contact", href: "/#contact" },
        ],
      },
      {
        heading: "SERVICES",
        links: [
          { label: "Business growth", href: "/services" },
          { label: "Branding", href: "/services" },
          { label: "Website", href: "/services" },
          { label: "Social media", href: "/services" },
          { label: "Startups", href: "/services" },
        ],
      },
      {
        heading: "TALK",
        links: [
          { label: "avozaindia@gmail.com", href: "mailto:avozaindia@gmail.com" },
          { label: "WhatsApp: +91 8275099243 ↗", href: "https://wa.me/918275099243", external: true },
          { label: "Start a project ↗", href: "/#contact" },
          { label: "Back to top ↑", href: "/" },
        ],
      },
    ],
    copyright: "© 2026 AVOZA. ALL RIGHTS RESERVED.",
    tagline: "DESIGNED & BUILT WITH OBSESSION.",
  },

  hero: {
    status: "LIVE",
    ariaLabel: "AVOZA · Business growth agency",
    metaLeft: "EST. 2026",
    metaRight: "BUSINESS GROWTH AGENCY",
    kicker: "Full-service partner for ambitious brands",
    wordmarkAlt: "AVOZA",
    wordmarkSrc: "/images/avoza-wordmark.webp",
    taglinePrefix: "make your business ",
    taglineEmphasis: "impossible",
    taglineSuffix: " to ignore",
    description:
      "Social media, websites, photo shoots. Everything your business needs to grow, under one roof.",
    ctaLabel: "Start a project",
    ctaHref: "#contact",
    media: {
      posterSrc: "/images/hero/graffiti_poster.jpg",
      videoSrc: "/videos/hero/graffiti.mp4",
      wetpaneSrc: "/wetpane.html",
      alt: "AVOZA crimson graffiti hero visual with interactive glass rain effect",
    },
    loader: {
      topLine1: "WHERE",
      topLine2Em: "your",
      topLine2Rest: "VISION",
      bottomLine1: "BECOMES",
      bottomLine2Rest: "TRULY",
      bottomLine2Em: "iconic.",
    },
    tickerItems: [
      "STARTUPS",
      "WEBSITES",
      "BRANDING",
      "GROWTH STRATEGY",
      "CONTENT ENGINES",
    ],
  },

  manifesto: {
    status: "DORMANT",
    kicker: "MANIFESTO · 01",
    lines: [
      { num: "01", text: "ATTENTION IS", accent: "CURRENCY.", side: -1 },
      { num: "02", text: "WE MINT IT.", accent: null, side: 1 },
      { num: "03", text: "NO TEMPLATES.", accent: "JUST GROWTH.", side: -1 },
    ],
  },

  proof: {
    statusHome: "DORMANT",
    statusWork: "LIVE",
    stats: [
      {
        value: 0,
        suffix: "",
        label: "templates used",
        note: "Everything is designed from zero.",
        status: "DORMANT",
      },
      {
        value: 4,
        suffix: "",
        label: "crafts, one roof",
        note: "Social, web, shoots, growth.",
        status: "LIVE",
      },
      {
        value: 100,
        suffix: "%",
        label: "custom work",
        note: "Your brand, unrepeatable.",
        status: "DORMANT",
      },
      {
        value: 24,
        suffix: "h",
        label: "reply time",
        note: "Every enquiry answered fast.",
        status: "LIVE",
      },
    ],
    strapline: "Built for founders, creators & local brands going big.",
  },

  principles: {
    status: "DORMANT",
    label: "PRINCIPLES",
    title: "What we refuse to do.",
    items: [
      { num: "01", title: "NO TEMPLATES", spec: "We don't install themes. We engineer pages." },
      { num: "02", title: "NO NOISE", spec: "Every pixel earns its place, or it's gone." },
      { num: "03", title: "SPECIFIC PROOF", spec: "Named outcomes, dated evidence. Never borrowed prestige." },
      { num: "04", title: "ZERO FRICTION", spec: "Two seconds from interest to conversation." },
    ],
  },

  studio: {
    status: "DORMANT",
    lede: "Three people, zero bureaucracy. Everyone accountable for every pixel and every outcome.",
    capabilities: [
      { name: "SOCIAL", items: "content systems, reels, carousels" },
      { name: "WEBSITES", items: "design, build, motion" },
      { name: "SHOOTS", items: "direction, photo, edit" },
      { name: "BRAND", items: "identity, voice" },
      { name: "MOTION", items: "3D, WebGL, interaction" },
    ],
    builtFor: "D2C brands · hospitality · creators · local services.",
  },

  shoots: {
    status: "DORMANT",
    label: "SELECTED WORK",
    title: "Shoots",
    intro:
      "A glimpse of the imagery we direct. Every frame shot, graded and delivered by AVOZA. Your product, your people, your story: unforgettable.",
    ctaLabel: "Book a shoot",
    ctaHref: "#contact",
    shots: [
      {
        src: "/images/shoots/shoot-noir.jpg",
        width: 1066,
        height: 992,
        name: "NOIR STUDY",
        location: "Studio, Direction & Grade",
      },
      {
        src: "/images/shoots/shoot-temple.webp",
        width: 1600,
        height: 900,
        name: "STONE & LIGHT",
        location: "Heritage, Editorial",
      },
      {
        src: "/images/shoots/shoot-jewel.webp",
        width: 1066,
        height: 1408,
        name: "HEIRLOOM",
        location: "Product, Jewellery",
      },
      {
        src: "/images/shoots/shoot-crimson.jpg",
        width: 1600,
        height: 906,
        name: "CRIMSON",
        location: "Studio, Fashion Film Still",
      },
    ],
  },

  whyUsSection: {
    label: "WHY CHOOSE US",
    title: "Built for ambitious brands.",
    lede: "Three people, zero bureaucracy. Everyone accountable for every pixel and every outcome.",
    card1Title: "Four crafts, one roof.",
    card2Title: "Directed visual intent.",
    card3Title: "24h reply time.",
    card3Sub: "Every enquiry answered fast.",
  },

  aboutUsSection: {
    label: "ABOUT US",
    title: "Three people. One standard.",
    lede: "Built for founders, creators & local brands going big.",
    ctaLabel: "Meet the team",
    ctaHref: "/about",
  },

  servicesSection: {
    label: "WHAT WE DO",
    title: "Four crafts. One engine.",
    exploreLabel: "Explore all services",
    exploreHref: "/services",
  },

  servicesPageHero: {
    status: "LIVE",
    eyebrow: "WHAT WE DO",
    title: "Four crafts. One engine.",
    lede: "Social media, websites, photo shoots, brand and growth. Everything your business needs to grow, under one roof. No handoffs, no dilution.",
  },

  services: [
    {
      num: "01",
      slug: "brand-and-growth",
      title: "BRAND & GROWTH",
      tag: "Identity, then momentum.",
      desc: "The strategy layer: who you are, where you show up, and how every piece compounds into growth.",
      items: [
        "Logo & identity systems",
        "Ad creatives",
        "Launch strategy",
        "Funnels & offers",
        "Monthly growth sprints",
        "Google Ads",
        "Performance Marketing",
      ],
      mediaCode: "AVOZA · DISCIPLINE 01 / BRAND SYSTEMS",
      imageSrc: "/images/shoots/shoot-temple.webp",
      imageAlt: "STONE & LIGHT — Heritage, Brand & Editorial by AVOZA",
      statusHome: "LIVE",
      statusServicesPage: "LIVE",
    },
    {
      num: "02",
      slug: "websites",
      title: "WEBSITES",
      tag: "Sites that sell while you sleep.",
      desc: "Design and build, under one roof. Fast, sharp, and structured to turn visitors into customers.",
      items: [
        "UX & interface design",
        "Next.js development",
        "Copy that converts",
        "SEO foundations",
        "Speed optimisation",
      ],
      mediaCode: "AVOZA · DISCIPLINE 02 / WEB & CREATIVE TECH",
      imageSrc: "/images/shoots/shoot-icarus.jpg",
      imageAlt: "ICARUS — Fine Jewellery Campaign & Web Direction by AVOZA",
      statusHome: "LIVE",
      statusServicesPage: "LIVE",
    },
    {
      num: "03",
      slug: "social-media",
      title: "SOCIAL MEDIA",
      tag: "Content engines that never sleep.",
      desc: "Reels, carousels and calendars engineered for reach — then converted into followers, leads and sales.",
      items: [
        "Content",
        "Short-form video & reels",
        "Content calendars",
        "Profile & feed systems",
        "Community management",
        "Growth analytics",
      ],
      mediaCode: "AVOZA · DISCIPLINE 03 / CONTENT ENGINES",
      imageSrc: "/images/shoots/shoot-crimson.jpg",
      imageAlt: "CRIMSON — Studio, Fashion Film Still by AVOZA",
      statusHome: "LIVE",
      statusServicesPage: "LIVE",
    },
    {
      num: "04",
      slug: "photo-shoots",
      title: "PHOTO SHOOTS",
      tag: "Editorial imagery with intent.",
      desc: "Directed shoots — product, fashion, brand — that give your business a look nobody can copy.",
      items: [
        "Creative direction",
        "Product photography",
        "Fashion & editorial",
        "Brand films",
        "Retouch & delivery",
      ],
      mediaCode: "AVOZA · DISCIPLINE 04 / EDITORIAL PRODUCTION",
      imageSrc: "/images/shoots/shoot-jewel.webp",
      imageAlt: "HEIRLOOM — Product, Jewellery shoot by AVOZA",
      statusHome: "LIVE",
      statusServicesPage: "LIVE",
    },
  ],

  engagementSection: {
    label: "ENGAGEMENT",
    title: "Three ways in.",
    ctaLabel: "Discuss this model",
    models: [
      {
        name: "RETAINER",
        tag: "A growth team on tap.",
        bestFor: "You need social, web and shoots handled month after month, without hiring in-house.",
        points: [
          "Monthly content engine",
          "Priority turnaround",
          "Quarterly strategy",
          "Monthly performance report",
        ],
        serviceChip: "BRAND & GROWTH",
        statusHome: "DORMANT",
        statusServicesPage: "LIVE",
      },
      {
        name: "PROJECT",
        tag: "One sharp deliverable.",
        bestFor: "A website, a shoot, a launch, scoped tight, shipped fast, done right.",
        points: [
          "Fixed scope & timeline",
          "Single point of contact",
          "Launch support",
        ],
        serviceChip: "WEBSITE",
        statusHome: "DORMANT",
        statusServicesPage: "LIVE",
      },
      {
        name: "SHOOT DAY",
        tag: "A day that feeds months.",
        bestFor: "One directed shoot day producing photo and video for months of content.",
        points: [
          "Creative direction",
          "Photo + video",
          "Edited delivery",
        ],
        serviceChip: "PHOTO SHOOT",
        statusHome: "DORMANT",
        statusServicesPage: "LIVE",
      },
    ],
  },

  process: {
    statusHome: "DORMANT",
    statusProcessPage: "LIVE",
    hero: {
      kickerLeft: "THE AVOZA METHOD",
      kickerRight: "STRATEGY FIRST. IMPACT ALWAYS.",
      titleLine1: "Not luck.",
      titleLine2Prefix: "A",
      titleLine2Accent: "process.",
      desc: "From the first conversation to the work people remember. A connected way to think, create, launch and grow.",
    },
    philosophy: {
      metaLeft: "01 / OUR PHILOSOPHY",
      metaRight: "INTENTION BEFORE EXECUTION",
      headingLine1: "GOOD WORK DOESN'T BEGIN WITH AN IDEA.",
      headingLine2Prefix: "IT BEGINS WITH ",
      headingLine2Emphasis: "UNDERSTANDING.",
      body: "We look past the surface, make the right decisions, then bring them to life across every place your audience meets your brand.",
      caption: "FIVE STAGES. ONE CONNECTED DIRECTION.",
    },
    stagesIntro: {
      eyebrow: "02 / HOW WE WORK",
      titleLine1: "The work",
      titleLine2Prefix: "behind ",
      titleLine2Accent: "the work.",
      lede: "Choose a phase to see how thinking becomes making — and how making becomes momentum.",
      summaryPrefix: "NOT A RIGID FORMULA.",
      summaryStrong: "THE RIGHT WORK, IN THE RIGHT ORDER, FOR YOUR BRAND.",
    },
    stages: [
      {
        num: "01",
        name: "Discover",
        question: "WHAT'S REALLY HAPPENING?",
        title: "Listen before\nwe lead.",
        desc: "We get close to your business, audience and market. The goal is to understand the real challenge before deciding what to create.",
        focus: "Business goals · Audience signals · Market context",
        outcome: "A shared understanding of the opportunity.",
      },
      {
        num: "02",
        name: "Define",
        question: "WHAT SHOULD YOU BE KNOWN FOR?",
        title: "Find your\nown ground.",
        desc: "We turn observations into a clearer direction — what makes your brand relevant, distinct and worth choosing.",
        focus: "Positioning · Brand purpose · Priorities",
        outcome: "A focused strategic direction for the work ahead.",
      },
      {
        num: "03",
        name: "Develop",
        question: "HOW SHOULD THE IDEA COME ALIVE?",
        title: "Make the\npieces connect.",
        desc: "We shape the direction into creative concepts and practical systems that can work across content, identity and experiences.",
        focus: "Creative direction · Brand systems · Content planning",
        outcome: "A considered plan for what needs to be made.",
      },
      {
        num: "04",
        name: "Deliver",
        question: "HOW DO WE GET IT OUT INTO THE WORLD?",
        title: "Turn plans\ninto presence.",
        desc: "The team builds, produces and launches the agreed work, keeping the brand consistent from the first frame to the final touchpoint.",
        focus: "Campaigns · Production · Websites · Rollout",
        outcome: "A coordinated brand experience in the real world.",
      },
      {
        num: "05",
        name: "Optimize",
        question: "WHAT SHOULD WE DO BETTER NEXT?",
        title: "Keep moving.\nKeep learning.",
        desc: "We look at relevant signals, learn from audience response and refine the work so the next decision is more informed.",
        focus: "Performance signals · Feedback · Iteration",
        outcome: "Clearer next steps for sustained momentum.",
      },
    ],
    connectorWords: ["INSIGHT", "DIRECTION", "CREATION", "IMPACT ↗"],
    connectedThinking: {
      metaLeft: "03 / CONNECTED THINKING",
      metaRight: "ONE DIRECTION / EVERY TOUCHPOINT",
      heading: "A STRATEGY\nYOU CAN SEE.\nAND FEEL.",
      lead: "Strategy isn't a deck that sits in a folder. It should shape what you say, what you make, how people experience you, and what you do next.",
      tiles: [
        {
          numLabel: "01 / DIRECTION",
          title: "BRAND",
          desc: "A clearer position, stronger identity and a distinctive voice.",
        },
        {
          numLabel: "02 / EXPRESSION",
          title: "PRODUCTION",
          desc: "Images, films and campaigns built around an idea worth sharing.",
        },
        {
          numLabel: "03 / EXPERIENCE",
          title: "DIGITAL",
          desc: "Websites and content that feel like one brand, not disconnected pieces.",
        },
        {
          numLabel: "04 / MOMENTUM",
          title: "GROWTH",
          desc: "Launch, learn and refine with meaningful signals as the guide.",
        },
      ],
      closingKicker: "THE DIFFERENCE / 001",
      closingStatement:
        "YOU DON'T NEED FIVE DISCONNECTED TEAMS. YOU NEED ONE CLEAR DIRECTION RUNNING THROUGH EVERYTHING.",
    },
    clarityBand: {
      items: [
        {
          code: "( A ) / CLARITY",
          heading: "KNOW WHERE WE'RE GOING.",
          desc: "Shared goals and a clear point of view before creative work begins.",
        },
        {
          code: "( B ) / CONNECTION",
          heading: "MAKE EVERY PIECE BELONG.",
          desc: "A consistent experience across the places people find and meet your brand.",
        },
        {
          code: "( C ) / LEARNING",
          heading: "BUILD ON WHAT WORKS.",
          desc: "Thoughtful measurement and iteration, instead of launch-and-forget.",
        },
      ],
      note: "THE EXACT SCOPE, DELIVERABLES AND TIMING ARE DEFINED TOGETHER FOR EACH ENGAGEMENT.",
    },
  },

  processHomeSummary: {
    label: "PROCESS",
    title: "The work behind the work.",
    lede: "Choose a phase to see how thinking becomes making — and how making becomes momentum.",
    fullProcessLabel: "Explore full process",
    fullProcessHref: "/process",
    focusHeading: "WHAT WE FOCUS ON",
    outcomeHeading: "WHAT TAKES SHAPE",
  },

  faqs: {
    sectionLabel: "QUESTIONS",
    sectionTitle: "Asked often",
    processFaqEyebrow: "04 / GOOD QUESTIONS",
    processFaqTitle: "Before we begin.",
    processFaqLede: "Simple answers. No mystery. We make sure everyone knows what comes next.",
    combinedHomePlusProcessUnique: [
      {
        id: "faq-what-avoza-does",
        num: "01",
        question: "What exactly does AVOZA do?",
        answer:
          "Everything a business needs to grow its presence: social media content, websites, photo shoots, branding and growth strategy, planned and produced as one system, not scattered freelancers.",
        source: "Faq.js",
        status: "DORMANT",
      },
      {
        id: "faq-small-business",
        num: "02",
        question: "I'm a small business. Is this for me?",
        answer:
          "Yes. We're built for founders, creators and local brands going big. You get agency-grade craft without agency bloat, and one point of contact throughout.",
        source: "Faq.js",
        status: "DORMANT",
      },
      {
        id: "faq-how-we-start",
        num: "03",
        question: "How do we start?",
        answer:
          "Send a brief through the contact form. We reply within 24 hours, hop on a call to understand your goals, then send a sharp proposal with scope, timeline and pricing.",
        source: "Faq.js",
        status: "DORMANT",
      },
      {
        id: "faq-how-long",
        num: "04",
        question: "How long does a project take?",
        answer:
          "Every engagement gets a timeline based on its scope and complexity. We'll outline key stages, reviews and expected delivery before work begins.",
        source: "ProcessPageContent.js",
        status: "LIVE",
      },
      {
        id: "faq-outside-india",
        num: "05",
        question: "Do you work with clients outside India?",
        answer:
          "Absolutely. Strategy calls, design and web are fully remote; shoots are planned wherever your business is.",
        source: "Faq.js",
        status: "DORMANT",
      },
      {
        id: "faq-cost",
        num: "06",
        question: "What does it cost?",
        answer:
          "It depends on scope. A focused shoot and a full brand-plus-website engine are different beasts. Tell us your goals and budget in the brief; we'll design the sharpest plan inside it.",
        source: "Faq.js",
        status: "DORMANT",
      },
      {
        id: "proc-faq-all-five-stages",
        num: "07",
        question: "Do I need all five stages?",
        answer:
          "Not necessarily as separate deliverables. The thinking stays connected, but the work can focus on a campaign, a brand identity, a website, a shoot or an ongoing partnership.",
        source: "ProcessPageContent.js",
        status: "LIVE",
      },
      {
        id: "proc-faq-know-its-working",
        num: "08",
        question: "How will we know it's working?",
        answer:
          "We choose relevant signals for your goals — for example brand awareness, audience response, leads or conversions — and use what we learn to inform the next move.",
        source: "ProcessPageContent.js",
        status: "LIVE",
      },
    ],
    processPageFaqs: [
      {
        id: "proc-faq-where-start",
        num: "01",
        question: "Where do we start?",
        answer:
          "Tell us about your brand and what you're trying to achieve. We begin with a conversation, then agree on the right scope and next steps.",
        source: "ProcessPageContent.js",
        status: "LIVE",
        overlapsWithId: "faq-how-we-start",
      },
      {
        id: "proc-faq-all-five-stages",
        num: "02",
        question: "Do I need all five stages?",
        answer:
          "Not necessarily as separate deliverables. The thinking stays connected, but the work can focus on a campaign, a brand identity, a website, a shoot or an ongoing partnership.",
        source: "ProcessPageContent.js",
        status: "LIVE",
      },
      {
        id: "proc-faq-timelines",
        num: "03",
        question: "How do timelines work?",
        answer:
          "Every engagement gets a timeline based on its scope and complexity. We'll outline key stages, reviews and expected delivery before work begins.",
        source: "ProcessPageContent.js",
        status: "LIVE",
        overlapsWithId: "faq-how-long",
      },
      {
        id: "proc-faq-know-its-working",
        num: "04",
        question: "How will we know it's working?",
        answer:
          "We choose relevant signals for your goals — for example brand awareness, audience response, leads or conversions — and use what we learn to inform the next move.",
        source: "ProcessPageContent.js",
        status: "LIVE",
      },
    ],
  },

  team: {
    status: "LIVE",
    aboutHero: {
      eyebrow: "ABOUT",
      title: "Three people. One standard.",
    },
    sectionLabel: "Team",
    sectionTitle: "The people behind AVOZA",
    sectionSub: "A small studio of strategists, makers and planners.",
    viewProfilePrefix: "Meet",
    members: [
      {
        slug: "kshitij",
        name: "Kshitij Gajbhiye",
        role: "Founder & Head Brand Strategist",
        profilePath: "/team/kshitij",
        status: "LIVE",
        portrait: {
          src: "/team/kshitij/assets/kshitij-cutout.webp",
          alt: "Kshitij Gajbhiye, Founder & Head Brand Strategist at AVOZA",
        },
        seo: {
          title: "Kshitij Gajbhiye — Founder / AVOZA",
          description: "Kshitij Gajbhiye — Founder & Head Brand Strategist at AVOZA.",
        },
        hero: {
          stepLabel: "01 / THE FOUNDER",
          locationLabel: "INDIA — AVOZA",
          jobBadge: "FOUNDER & HEAD BRAND STRATEGIST",
          manifestoLines: [
            "I DON'T BELIEVE",
            "IN PLAYING BY",
            "THE RULES OF",
            "BRANDING,",
            "I BELIEVE IN",
            "REWRITING THEM.",
          ],
          identityLabel: "THE PERSON BEHIND THE PERSPECTIVE",
          disciplines: ["Brand strategy", "Creative direction", "Visual storytelling"],
          photoLabel: "THE THINKING BEHIND AVOZA / 2026",
        },
        tickerItems: [
          "STRATEGY",
          "CREATIVE DIRECTION",
          "VISUAL STORYTELLING",
          "MEANINGFUL IMPACT",
        ],
        statement: {
          eyebrow: "02 / WHAT I BELIEVE",
          headingLines: [
            "GREAT BRANDS AREN'T BUILT",
            "JUST TO BE SEEN.",
            "THEY'RE BUILT TO BE REMEMBERED.",
          ],
          bio: "I'm Kshitij, Founder & Head Brand Strategist at AVOZA. My work lives where sharp strategy meets visual storytelling. That means understanding the business before the brief, questioning what feels ordinary, and making ideas that stand for something long after the first impression.",
        },
        approach: {
          eyebrow: "03 / THE WAY I THINK",
          headingLines: ["NO FORMULAS.", "JUST INTENTION."],
          counterLabel: "THREE PRINCIPLES / ONE PURPOSE",
          steps: [
            {
              num: "01",
              title: "UNDERSTAND THE BUSINESS.",
              desc: "Go beneath the brief. Learn the people, the ambition, the problem — and what makes the business worth caring about.",
            },
            {
              num: "02",
              title: "CHALLENGE THE ORDINARY.",
              desc: "Question the expected. Find the perspective everyone else missed and give the brand a reason to stand apart.",
            },
            {
              num: "03",
              title: "CREATE IMPACT.",
              desc: "Make every idea earn its place. Beautiful is a start; meaningful, memorable and effective is the goal.",
            },
          ],
        },
        background: {
          eyebrow: "04 / THE BACKGROUND",
          headingLines: ["CREATIVE", "BY INSTINCT.", "STRATEGIC", "BY CHOICE."],
          paragraphs: [
            "My foundation was built behind the lens. Five-plus years in photography, visual storytelling and content development taught me how to make people feel something — before I learned to turn that instinct into brand strategy.",
            "I've worked with different marketing agencies as a creative head and strategist, shaping positioning, campaigns and communication. Over the last two years, I've helped more than five brands grow — bringing storytelling and strategy into the same frame.",
          ],
          signoff: "FROM FRAMES TO FRAMEWORKS. FROM IDEAS TO IMPACT.",
          highlightNum: "5+",
          highlightNote: "YEARS OF VISUAL STORYTELLING & CONTENT CREATION",
          stats: [
            {
              key: "01 / EXPERIENCE",
              value: "Creative head & strategist across marketing agencies",
            },
            {
              key: "02 / RESULTS",
              value: "5+ brands supported in their growth over the last 2 years",
            },
            {
              key: "03 / FOCUS",
              value: "Positioning, creative direction, campaigns & brand communication",
            },
          ],
        },
        expertise: {
          eyebrow: "05 / WHAT I BRING TO THE TABLE",
          heading: "THE EXPERTISE.",
          counterLabel: "BUILT ACROSS DISCIPLINES",
          items: [
            "BRAND STRATEGY & POSITIONING",
            "CREATIVE DIRECTION",
            "VISUAL IDENTITY & STORYTELLING",
            "MARKETING & CAMPAIGN STRATEGY",
            "BRAND COMMUNICATION",
          ],
        },
        education: {
          eyebrow: "06 / THE FOUNDATION",
          items: [
            { title: "COMPUTER SCIENCE & ENGINEERING", institutionOrNote: "Raisoni, Nagpur" },
            { title: "B.A. (HONOURS)", institutionOrNote: "IGNOU" },
          ],
        },
        philosophy: {
          eyebrow: "07 / THE PHILOSOPHY",
          northStarLabel: "AVOZA / THE NORTH STAR",
          lines: ["MAKE NOISE.", "MEAN SOMETHING."],
          closingLine: "Because being noticed is good.",
          closingStrong: "Being remembered is better.",
        },
      },

      {
        slug: "tushar",
        name: "Tushar Malke",
        role: "Events & Production Lead",
        profilePath: "/team/tushar",
        status: "LIVE",
        portrait: {
          src: "/team/tushar/assets/tushar-cutout.webp",
          alt: "Tushar Malke, Events & Production Lead at AVOZA",
        },
        seo: {
          title: "Tushar Malke — Operations & Execution / AVOZA",
          description: "Tushar Malke — Events & Production Lead at AVOZA.",
        },
        hero: {
          stepLabel: "01 / PROFILE",
          locationLabel: "OPERATIONS & EXECUTION — AVOZA",
          jobBadge: "OPERATIONS / EVENTS / MEDIA EXECUTION",
          manifestoLines: [
            "GOOD EXECUTION",
            "TURNS MOVING",
            "PARTS INTO",
            "MEANINGFUL",
            "RESULTS.",
          ],
          identityLabel: "THE PERSON BEHIND THE MOVEMENT",
          disciplines: ["Event management", "Operations", "Media"],
          photoLabel: "THE PEOPLE BEHIND AVOZA / 2026",
        },
        tickerItems: [
          "EXECUTION",
          "OPERATIONS",
          "MANAGEMENT",
          "MEDIA",
          "PROFIT MINDSET",
        ],
        statement: {
          eyebrow: "02 / THE WAY I WORK",
          headingLines: [
            "WHEN THINGS MOVE FAST,",
            "SOMEONE HAS TO KEEP",
            "THE SYSTEM MOVING RIGHT.",
          ],
          bio: "I'm Tushar Malke. My experience across event management, videography, editing, anchoring, radio, and operational roles has taught me one simple thing: ideas only matter when they are executed well. I understand how teams work, how processes move, and how to manage people, logistics, and timelines in a way that creates real value.",
        },
        approach: {
          eyebrow: "03 / HOW I OPERATE",
          headingLines: ["STRUCTURE.", "SPEED.", "FOLLOW-THROUGH."],
          counterLabel: "THREE THINGS THAT MATTER",
          steps: [
            {
              num: "01",
              title: "SEE THE BIGGER PICTURE.",
              desc: "Understand the flow of work, the people involved, and the business goal before taking action.",
            },
            {
              num: "02",
              title: "MANAGE THE MOVING PARTS.",
              desc: "Coordinate timelines, responsibilities, logistics, and communication so operations stay aligned.",
            },
            {
              num: "03",
              title: "MAKE IT WORK.",
              desc: "Focus on outcomes — keeping work efficient, practical, and profitable wherever possible.",
            },
          ],
        },
        background: {
          eyebrow: "04 / PROFESSIONAL BACKGROUND",
          headingLines: ["BUILT THROUGH", "EXPERIENCE,", "DRIVEN BY", "EXECUTION."],
          paragraphs: [
            "Tushar brings a varied, practical background shaped by both people-facing and operations-heavy roles. He has worked as an event manager for 3 years, developing a strong understanding of coordination, time management, and on-ground execution.",
            "Alongside that, he has freelanced in videography and editing, worked in anchoring and as an RJ with Radio Mirchi 98.3, and handled transportation management. He also worked as a route incharge in a fruits and vegetables company in Pune for 1 year — experience that strengthened his understanding of process, movement, accountability, and how companies function at scale.",
          ],
          signoff: "FROM COORDINATION TO EXECUTION. FROM EFFORT TO IMPACT.",
          highlightNum: "3+",
          highlightNote: "YEARS OF EVENT MANAGEMENT & ON-GROUND EXECUTION",
          stats: [
            {
              key: "01 / EVENTS",
              value: "3 years of event management experience, focused on planning, coordination, and execution",
            },
            {
              key: "02 / MEDIA",
              value: "Freelancing in videography and editing, plus anchoring and RJ at Radio Mirchi 98.3",
            },
            {
              key: "03 / OPERATIONS",
              value: "Transportation management and 1 year as route incharge in Pune",
            },
          ],
        },
        expertise: {
          eyebrow: "05 / WHAT I BRING TO AVOZA",
          heading: "CORE STRENGTHS.",
          counterLabel: "BUILT AROUND EXECUTION",
          items: [
            "EVENT MANAGEMENT",
            "OPERATIONS & COORDINATION",
            "VIDEOGRAPHY & EDITING",
            "PUBLIC SPEAKING & ANCHORING",
            "BUSINESS UNDERSTANDING & PROFIT MINDSET",
          ],
        },
        education: {
          eyebrow: "06 / EDUCATION",
          items: [
            { title: "B.A. IN MASS COMMUNICATION", institutionOrNote: "Communication and media foundation" },
            {
              title: "EXPERIENCE-LED MINDSET",
              institutionOrNote: "Shaped by real-world execution across events, media, and operations",
            },
          ],
        },
        philosophy: {
          eyebrow: "07 / THE PHILOSOPHY",
          northStarLabel: "AVOZA / MAKE NOISE. MEAN SOMETHING.",
          lines: ["MANAGE THE FLOW.", "MOVE THE WORK."],
          closingLine: "Because strong ideas need structure.",
          closingStrong: "And execution is what turns effort into impact.",
        },
      },

      {
        slug: "chinteshwar",
        name: "Chinteshwar Pawar",
        role: "Client Relations & Data",
        profilePath: "/team/chinteshwar",
        status: "LIVE",
        shortBio:
          "Chinteshwar Pawar leads client relations at AVOZA and builds the systems that keep its promises. With two-plus years in web development and AI automation, he designs n8n funnels that turn social-media interest into booked calls, through intake, CRM, follow-up, payment and reminders. B.Tech, Computer Science. Based in India.",
        portrait: {
          src: "/team/chinteshwar/assets/chinteshwar-pawar-portrait.jpg",
          alt: "Portrait of Chinteshwar Pawar, Client Relations & Data at AVOZA",
          todo: "Portrait supplied (1000x1000); check if background-removed cutout is needed to match other team cutouts.",
        },
        seo: {
          title: "Chinteshwar Pawar — Client Relations & Data / AVOZA",
          description:
            "Chinteshwar Pawar — Client Relations & Data, Web Development & AI Automation at AVOZA.",
        },
        hero: {
          stepLabel: "04 / PROFILE",
          locationLabel: "INDIA — AVOZA",
          jobBadge: "CLIENT RELATIONS & DATA · WEB DEVELOPMENT · AI AUTOMATION",
          manifestoLines: [
            "FOLLOW UP FAST.",
            "PUT IT IN A",
            "SYSTEM.",
            "SHOW THE",
            "WORK.",
          ],
          identityLabel: "THE PERSON BEHIND THE SYSTEMS",
          disciplines: ["Client Relations", "Web Development", "AI Automation"],
          photoLabel: "THE PEOPLE BEHIND AVOZA / 2026",
        },
        tickerItems: [
          "CLIENT RELATIONS",
          "WEB DEVELOPMENT",
          "AI AUTOMATION",
          "N8N FUNNELS",
          "SYSTEMS",
        ],
        statement: {
          eyebrow: "02 / PROFILE",
          headingLines: [
            "INTEREST GOES COLD",
            "IN HOURS,",
            "NOT WEEKS.",
          ],
          bio: "Chinteshwar Pawar is Client Relations & Data at AVOZA: the first point of contact for clients, and the person who builds the systems behind what the agency promises. Across two-plus years in web development and AI automation, he has built n8n pipelines using LLM APIs, WhatsApp and Telegram, Playwright and REST APIs. He runs VitalFlow AI as a freelancer, building intake-to-booking funnels for coaches and service businesses: from first enquiry through CRM, text and email follow-up, payment and booking, to reminders. B.Tech in Computer Science. Based in India.",
        },
        approach: {
          eyebrow: "03 / PHILOSOPHY",
          headingLines: ["THREE", "PRINCIPLES."],
          counterLabel: "HOW I BUILD",
          steps: [
            {
              num: "01",
              title: "FOLLOW UP FAST.",
              desc: "Interest goes cold in hours, not weeks.",
            },
            {
              num: "02",
              title: "PUT IT IN A SYSTEM.",
              desc: "If it lives in someone's head, it doesn't exist.",
            },
            {
              num: "03",
              title: "SHOW THE WORK.",
              desc: "No numbers we can't prove.",
            },
          ],
        },
        background: {
          eyebrow: "04 / HOW I BUILD",
          headingLines: ["ENGINEERING", "MEETS AI", "AUTOMATION."],
          paragraphs: [
            "Chinteshwar combines a full-stack engineering background with hands-on AI automation. Across two-plus years he has worked in React.js, Next.js and Java/Spring Boot, and built n8n workflows using LLM APIs, WhatsApp and Telegram, Playwright, REST APIs and webhooks.",
            "At AVOZA he covers client relations, web development and automation. Through VitalFlow AI, which he runs as a freelancer, he builds intake-to-booking funnels for coaches and service businesses.",
          ],
          signoff: "FROM FIRST ENQUIRY TO BOOKED CALL.",
          highlightNum: "2+",
          highlightNote: "YEARS IN WEB DEVELOPMENT & AI AUTOMATION",
          stats: [
            {
              key: "01 / EDUCATION",
              value: "B.Tech, Computer Science — G.H. Raisoni College of Engineering and Management, Nagpur (2021–2025)",
            },
            {
              key: "02 / INTERNSHIP",
              value: "Web Development Intern — ICEICO Technologies, Jul–Dec 2024 (React.js admin panel)",
            },
            {
              key: "03 / FREELANCE",
              value: "VitalFlow AI (vitalflowai.in): AI automation and web development",
            },
          ],
        },
        expertise: {
          eyebrow: "05 / DISCIPLINES",
          heading: "CAPABILITIES.",
          counterLabel: "CLIENT RELATIONS · WEB · AUTOMATION",
          items: [
            "CLIENT RELATIONS — first contact, follow-up, keeping clients informed",
            "WEB DEVELOPMENT — React.js, Next.js, JavaScript, HTML/CSS",
            "AI AUTOMATION — n8n, LLM APIs (Claude), WhatsApp/Telegram, REST APIs, Playwright, webhooks",
            "INTAKE-TO-BOOKING FUNNELS — forms, Google Sheets CRM, Twilio SMS, Stripe, Calendly, reminders",
            "BACKEND & DATA — Java, Spring Boot, MySQL, Git/GitHub",
          ],
        },
        education: {
          eyebrow: "06 / EDUCATION & EXPERIENCE",
          items: [
            {
              title: "B.TECH, COMPUTER SCIENCE",
              institutionOrNote: "G.H. Raisoni College of Engineering and Management, Nagpur, 2021–2025",
            },
            {
              title: "WEB DEVELOPMENT INTERN — ICEICO TECHNOLOGIES",
              institutionOrNote: "Jul–Dec 2024 (React.js admin panel)",
            },
            {
              title: "FREELANCE — VITALFLOW AI (VITALFLOWAI.IN)",
              institutionOrNote: "AI automation and web development",
            },
          ],
        },
        philosophy: {
          eyebrow: "07 / PHILOSOPHY",
          northStarLabel: "AVOZA / SYSTEMS",
          lines: ["FOLLOW UP FAST.", "PUT IT IN A SYSTEM."],
          closingLine: "Show the work.",
          closingStrong: "No numbers we can't prove.",
        },
      },
    ],
  },

  workSection: {
    homeLabel: "SELECTED WORK",
    homeKicker: "Case Study",
    homeHeading: "Case Study.",
    indexLabel: "WORK INDEX",
    indexTitle: "Selected work.",
    viewCaseLabel: "Case file",
    viewAllLabel: "All work",
    viewAllHref: "/work",
    archivedOldEntryNote:
      "Note: OLD/lib/work.js included a self-referential 'avoza-rebuild' entry (01 AVOZA · OWN REBUILD). Omitted from the 4 case studies per user instruction ('Keep only 4').",
    projects: [
      {
        num: "01",
        slug: "the-mango-tree",
        title: "THE MANGO TREE",
        categoryLine: "Hospitality · Brand Identity",
        classification: "Client work",
        statusHome: "LIVE",
        statusWorkIndex: "LIVE",
        statusProjectPage: "LIVE",
        canonicalSource: "website-main/app/projects/the-mango-tree/ProjectPage.js",
        logoThumbSrc: "/images/projects/mango-tree-logo.jpg",
        logoThumbAlt: "The Mango Tree",
        heroImageSrc: "/projects/the-mango-tree/assets/interior-wide.webp",
        heroImageAlt:
          "Daylit café interior with sculptural fabric canopy, arched windows and warm terracotta furniture",
        seo: {
          title: "THE MANGO TREE — Brand Transformation Case Study | AVOZA",
          description:
            "From a small café called Paprica to an identity rooted in memory. Brand transformation, visual identity, illustrated menus and brand applications for The Mango Tree.",
        },
        eyebrow: "BRAND TRANSFORMATION / CHANDRAPUR, INDIA",
        headline: "Not every rebrand starts with a problem.",
        summary: "From a small café called Paprica to an identity rooted in memory.",
        locationText: "Chandrapur, India",
        metadata: [
          { label: "CLASSIFICATION", value: "Client work" },
          { label: "CLIENT", value: "The Mango Tree (formerly Paprica)" },
          { label: "FOUNDER", value: "Anmol Trivedi" },
          { label: "LOCATION", value: "Chandrapur, India" },
          { label: "SCOPE", value: "Brand Identity · Menu Strategy · Applications" },
        ],
        sections: [
          {
            code: "01 / THE BRIEF",
            title: "Paprica → The Mango Tree",
            subtitle: "Some begin with a memory that never really left.",
            body: [
              "For founder Anmol Trivedi, a new name grew from a childhood visit to Goa, a shared love of mangoes, and a café that first brought her back to doing what she loved.",
            ],
          },
          {
            code: "02 / ORIGINS",
            title: "It began as Paprica",
            subtitle: "A small café. A quiet beginning.",
            body: [
              "Encouraged by her brother and sister during a difficult chapter, Anmol turned her love of cooking into a place to create, stay engaged and meet people.",
              "After three years of Paprica, a childhood memory began to inspire the café's next chapter.",
            ],
          },
          {
            code: "03 / THE MEMORY",
            title: "It was never just about mangoes.",
            subtitle: "Goa, years ago",
            body: [
              "On a trip to Goa with her father, Anmol visited a café built around a mango tree. The ambience, the food, the drinks — the entire place left an impression.",
              "Her father loved mangoes. Years later, that memory became the emotional starting point for The Mango Tree.",
              "“Some places are built. Others are remembered.”",
            ],
          },
          {
            code: "04 / A NEW VISUAL WORLD",
            title: "A memory, made visible.",
            body: [
              "A visual identity shaped by a personal story, expressed through the objects, spaces and rituals of the café.",
            ],
          },
          {
            code: "05 / THE BUSINESS OF DESIGN",
            title: "Beautiful isn't enough.",
            subtitle: "Menu Strategy",
            body: [
              "Creative work should move the business forward — not just make it look better.",
              "Alongside original menu illustrations and page design, the project included menu planning informed by unit economics — connecting creative presentation with commercial decision-making.",
            ],
            bullets: [
              "01 VISUAL MENU SYSTEM",
              "02 ORIGINAL ILLUSTRATION",
              "03 UNIT ECONOMICS & PRICING",
            ],
          },
          {
            code: "06 / THE BRAND IN ACTION",
            title: "Beyond the mark.",
            body: [
              "The identity lives beyond the screen — in the cup, the menu, the uniform and the space.",
              "The Mango Tree brings together the founder's memory, a new visual identity, branded applications and commercially considered menus. A creative evolution with something real at its heart.",
            ],
          },
        ],
        palette: [
          { name: "Deep green", hexOrTone: "Primary brand field" },
          { name: "Warm ivory", hexOrTone: "Identity & paper tone" },
          { name: "Terracotta", hexOrTone: "Interior & accent tone" },
        ],
        gallery: [
          {
            src: "/projects/the-mango-tree/assets/interior-wide.webp",
            alt: "Daylit café interior with sculptural fabric canopy, arched windows and warm terracotta furniture",
            caption: "The Mango Tree interior",
          },
          {
            src: "/projects/the-mango-tree/assets/paprica-wall.webp",
            alt: "Wall of photographs featuring the Paprica café's previous identity",
            caption: "02 / Origins — Paprica photographic archive",
          },
          {
            src: "/projects/the-mango-tree/assets/mango-official-logo-ivory.webp",
            alt: "Official ivory The Mango Tree logo on deep green",
            caption: "001 — Official Identity",
          },
          {
            src: "/projects/the-mango-tree/assets/cup-in-cafe.webp",
            alt: "Branded The Mango Tree coffee cup photographed on an espresso machine in the café",
            caption: "002 — Identity in the real world",
          },
          {
            src: "/projects/the-mango-tree/assets/menu-art-03.webp",
            alt: "The Mango Tree illustrated food menu featuring Founder's Book and From Roots to Plate",
            caption: "01 / 03 — The Food Experience",
          },
          {
            src: "/projects/the-mango-tree/assets/menu-art-02.webp",
            alt: "The Mango Tree illustrated coffee menu with specialty coffee categories",
            caption: "02 / 03 — Brewed with Character",
          },
          {
            src: "/projects/the-mango-tree/assets/menu-art-01.webp",
            alt: "The Mango Tree illustrated mocktail and cooler menu",
            caption: "03 / 03 — Drinks Experience",
          },
          {
            src: "/projects/the-mango-tree/assets/branded-cup.webp",
            alt: "Deep green takeaway cup bearing the official Mango Tree mark",
            caption: "01 / Takeaway — Signature Cup",
          },
          {
            src: "/projects/the-mango-tree/assets/uniform-shirt.webp",
            alt: "Green staff shirt mockup bearing The Mango Tree logo",
            caption: "02 / Staff System — Uniform Concept",
          },
          {
            src: "/projects/the-mango-tree/assets/uniform-apron.webp",
            alt: "Brown and black staff apron concept",
            caption: "03 / Staff System — The Apron",
          },
          {
            src: "/projects/the-mango-tree/assets/brand-spoons.webp",
            alt: "Custom stamped wooden stirrers with Mango Tree emblem beside black straws",
            caption: "04 / The Small Things — Wooden Stirrers",
          },
          {
            src: "/projects/the-mango-tree/assets/interior-detail.webp",
            alt: "The Mango Tree café interior with arched alcove and framed photographs",
            caption: "The Place / Chandrapur — Interior detail",
          },
        ],
      },

      {
        num: "02",
        slug: "daisy-fashion",
        title: "DAISY FASHION",
        categoryLine: "Fashion · Identity · Campaign",
        classification: "Concept study",
        statusHome: "DORMANT",
        statusWorkIndex: "DORMANT",
        statusProjectPage: "LIVE",
        canonicalSource: "website-main/app/projects/daisy-fashion/ProjectPage.js",
        logoThumbSrc: "/images/projects/daisy-fashion-logo.webp",
        logoThumbAlt: "Daisy Fashion",
        heroImageSrc: "/projects/daisy-fashion/assets/hero-still.webp",
        heroImageAlt: "Daisy Fashion hero portrait",
        seo: {
          title: "DAISY FASHION — Concept Case Study | AVOZA",
          description:
            "Tradition, in focus. Concept case study exploring branding, campaign imagery, social strategy and reported 1.2K to 1.7M organic Instagram growth.",
        },
        eyebrow: "AN AVOZA CASE STUDY / 2026",
        headline: "Tradition, in focus.",
        summary:
          "A traditionalwear collective from Nagpur. A sharper brand story. A new kind of digital momentum.",
        locationText: "Nagpur, India",
        metadata: [
          { label: "CLASSIFICATION", value: "Concept study" },
          { label: "SUBJECT", value: "Daisy Fashion" },
          { label: "EXPERTISE", value: "Branding · Content · Growth" },
          { label: "BASED IN", value: "Nagpur, India" },
        ],
        metricsNote: {
          headline: "A story that went well beyond the feed.",
          value: "1.2K → 1.7M",
          timeframe: "30 DAYS",
          body: "Brand direction, campaign imagery and content strategy working together — helping Daisy Fashion earn attention on a much larger scale.",
          disclaimer:
            "The 1.2K to 1.7M growth figure was provided for this case study. No follower, reach, sales or conversion breakdown is claimed.",
        },
        sections: [
          {
            code: "01 / THE BRIEF",
            title: "Beautiful clothes. A story worth discovering.",
            body: [
              "Daisy Fashion is a Nagpur-based, white-label collective of traditional outfits. The challenge wasn't simply to put more clothes online. It was to build a recognisable presence, capture the emotion in the garments, and bring the right people closer to the brand.",
              "The objective: translate visual attention into customer discovery through social media and performance marketing.",
            ],
          },
          {
            code: "02 / THE THINKING BEHIND THE WORK",
            title: "Rooted in culture. Built to move.",
            body: [
              "We shaped the brand story around what Daisy already had: beautiful traditional silhouettes, strong visual possibilities, and a local point of view. Through distinctive shoots and a deliberate social-first approach, the clothing became the centre of a more memorable online identity.",
            ],
          },
          {
            code: "03 / OUR ROLE",
            title: "More than a shoot.",
            subtitle: "We combined creative direction with digital strategy to make the brand more discoverable.",
            body: [
              "01 Branding & direction — Creating a more coherent visual voice, grounded in traditionalwear but made for a modern audience.",
              "02 Editorial campaign shoots — Location-led imagery, styling and fashion storytelling that let the outfits speak for themselves.",
              "03 Social media strategy — Campaign content and a distinctive visual presence designed for organic discovery and engagement.",
              "04 Performance marketing — Campaign-led efforts intended to help turn social interest into customer discovery and enquiries.",
            ],
            bullets: [
              "Branding & direction",
              "Editorial campaign shoots",
              "Social media strategy",
              "Performance marketing",
            ],
          },
          {
            code: "04 / THE VISUAL LANGUAGE",
            title: "The art of being seen.",
            body: [
              "Every location, shadow and texture adds a new chapter. Not a catalogue of outfits — a visual world for Daisy Fashion.",
              "We reframed Daisy Fashion through mood, texture and storytelling — turning the feed into a campaign world rather than a simple outfit showcase.",
            ],
          },
        ],
        gallery: [
          {
            src: "/projects/daisy-fashion/assets/rose-veil.webp",
            alt: "Model wearing a vivid rose embroidered traditional outfit, holding a sheer veil",
            caption: "01 / Heritage portrait — A Quiet Presence",
          },
          {
            src: "/projects/daisy-fashion/assets/heritage-saree.webp",
            alt: "Editorial portrait in a rich green blouse and orange-red traditional saree",
            caption: "02 / Colour and light — The Heritage Edit",
          },
          {
            src: "/projects/daisy-fashion/assets/mint-couture.webp",
            alt: "Model in flowing mint traditional wear posed by the lakeside",
            caption: "03 / Fabric in motion — Delicate Movement",
          },
          {
            src: "/projects/daisy-fashion/assets/red-meadow.webp",
            alt: "Model in a deep red traditional outfit walking through an open golden meadow",
            caption: "04 / Landscape edit — Colour in Motion",
          },
          {
            src: "/projects/daisy-fashion/assets/heritage-arch.webp",
            alt: "A model in traditional black attire framed by a historic archway, overlooking the water",
            caption: "05 / Location storytelling — Beyond the Frame",
          },
          {
            src: "/projects/daisy-fashion/assets/ivory-reeds.webp",
            alt: "Portrait of a woman in a white dupatta among tall ivory grasses",
            caption: "06 / Natural light — A Softer Silhouette",
          },
          {
            src: "/projects/daisy-fashion/assets/monochrome-embroidered.webp",
            alt: "Woman wearing ornate dark embroidery against a patterned black tapestry",
            caption: "07 / Texture study — Contrast & Craft",
          },
          {
            src: "/projects/daisy-fashion/assets/countryside-portrait.webp",
            alt: "A woman in cream traditional wear and a maroon dupatta seated beneath a large tree",
            caption: "08 / Everyday elegance — Under the Canopy",
          },
          {
            src: "/projects/daisy-fashion/assets/window-silhouette.webp",
            alt: "Moody side profile of a woman silhouetted against a tall window",
            caption: "09 / Light study — Through the Window",
          },
        ],
        disclaimer:
          "Concept study (explicitly confirmed as concept study by owner). The 1.2K to 1.7M growth figure was provided for this case study; no follower, reach, sales or conversion breakdown is claimed.",
      },

      {
        num: "03",
        slug: "tweed",
        title: "TWEED",
        categoryLine: "Textiles · Identity · Editorial",
        classification: "Concept",
        statusHome: "LIVE",
        statusWorkIndex: "LIVE",
        statusProjectPage: "LIVE",
        canonicalSource: "website-main/public/projects/tweed/index.html (via app/projects/tweed/page.js)",
        logoThumbSrc: "/images/projects/tweed-logo.svg",
        logoThumbAlt: "Tweed",
        heroImageSrc: "/projects/tweed/assets/wool.webp",
        heroImageAlt: "Warmly coloured wool and spinning equipment photographed in the supplied craft study",
        seo: {
          title: "TWEED × AVOZA — A living thread",
          description:
            "TWEED × AVOZA — an editorial brand direction informed by NIFT Srinagar's craft documentation. Research, strategy, identity and applications.",
        },
        eyebrow: "AVOZA JOURNAL / KASHMIR / CONCEPT DEVELOPMENT",
        headline: "From the valley. For the everyday.",
        summary:
          "How might a clothing brand make the intelligence of Kashmiri tweed visible — before a garment is ever touched?",
        locationText: "Kashmir",
        metadata: [
          { label: "CLASSIFICATION", value: "Concept (not client work)" },
          { label: "SECTOR", value: "Clothing / textiles" },
          { label: "PLACE", value: "Kashmir" },
          { label: "RESEARCH BASIS", value: "NIFT Srinagar craft study" },
          { label: "THIS EDITION", value: "Editorial concept / 2026" },
        ],
        sections: [
          {
            code: "THE PROJECT / TWEED × AVOZA",
            title: "A new expression. An enduring craft.",
            body: [
              "This editorial direction brings the loom, the landscape and the material into one brand language. It explores how TWEED could speak with contemporary clarity while keeping its craft context in view.",
              "Project status: conceptual portfolio development. The client describes TWEED as an AVOZA project; the original scope, approved identity and commercial results have not been supplied. Strategy, identity studies, applications and campaign below are proposals, not a record of completed client work.",
            ],
          },
          {
            code: "01 / CONTEXT & CHALLENGE",
            title: "The fabric has depth. The story needs form.",
            body: [
              "The supplied study describes a gap between the skill embodied in Kashmiri tweed and the market visibility available to smaller producers. It points to limited branding, underused provenance stories and constraints on product development (PDF pp. 66, 85, 88).",
              "For this concept, the challenge is to translate that material knowledge into a clothing identity people can read, recognise and return to.",
            ],
            bullets: [
              "Heritage / relevance — Retain the specificity of place while showing a wardrobe for life now.",
              "Texture / clarity — Let richly patterned textiles coexist with a restrained, legible identity.",
              "Desire / evidence — Build emotional appeal, then support it with useful material and maker information.",
            ],
          },
          {
            code: "02 / STRATEGY, AUDIENCE & POSITIONING · PROPOSED",
            title: "Craft you can see. Clothing you can live in.",
            body: [
              "Position TWEED as a contemporary wardrobe shaped by Kashmiri textile knowledge. This is a strategic hypothesis, not a validated market finding.",
              "Proposed positioning statement: For people who want their clothing to carry texture and meaning, TWEED offers a contemporary interpretation of Kashmiri textile craft — expressed through a quiet wardrobe and a visible making story.",
            ],
          },
          {
            code: "03 / DESIGN CONCEPT & IDENTITY DEVELOPMENT · PROPOSED",
            title: "The living thread.",
            body: [
              "One continuous line connects place, process and the finished piece. The proposed system uses the discipline of a woven grid with the irregularity of a hand-drawn line.",
              "Proposed Direction C (upright serif) offers a steadier counterpoint to wool and linework. This typeset study is a direction for refinement, not a finished custom logo.",
            ],
          },
          {
            code: "04 / ILLUSTRATION SYSTEM",
            title: "The hand is the signature.",
            body: [
              "Actual drawings from the supplied study, not newly invented heritage motifs. Original artwork: NIFT Srinagar craft-study team, PDF p. 6. Adaptation here: scale, placement and editorial context. AVOZA authorship is not claimed.",
            ],
          },
          {
            code: "07 / DELIVERABLES & OUTCOMES",
            title: "What this direction makes possible.",
            body: [
              "A coherent proposal is the outcome of this edition. Commercial impact remains unmeasured. No sales uplift, engagement improvement, artisan-income change, launch date or client approval has been evidenced.",
            ],
          },
        ],
        palette: [
          { name: "01 / Indigo", hexOrTone: "#1C1A54", note: "Atmosphere & chapter fields" },
          { name: "02 / White", hexOrTone: "#FFFFFF", note: "Space & clarity" },
          { name: "03 / Oxblood", hexOrTone: "#632C36", note: "Campaign & emphasis" },
          { name: "04 / Undyed", hexOrTone: "#F1EEE6", note: "Supporting paper tone" },
        ],
        gallery: [
          {
            src: "/projects/tweed/assets/wool.webp",
            alt: "Warmly coloured wool and spinning equipment photographed in the supplied craft study",
            caption: "Source photograph · NIFT craft study, PDF p. 39",
          },
          {
            src: "/projects/tweed/assets/mountains.webp",
            alt: "Snow-covered mountain landscape reproduced from page 21 of the craft study",
            caption: "ACT I / Place — Research image, PDF p. 21",
          },
          {
            src: "/projects/tweed/assets/hands.jpg",
            alt: "Original white line drawing of two hands holding a thread against indigo, from PDF page 6",
            caption: "Original artwork — NIFT Srinagar craft-study team, PDF p. 6",
          },
          {
            src: "/projects/tweed/assets/process.webp",
            alt: "Source page showing carding, spinning and dyeing with hand-drawn diagrams",
            caption: "Source illustration sheet · PDF p. 50",
          },
          {
            src: "/projects/tweed/assets/loom.webp",
            alt: "Source page illustrating a loom and woven texture formation",
            caption: "Source illustration sheet · PDF p. 51",
          },
          {
            src: "/projects/tweed/assets/textile.webp",
            alt: "Close-up of a patterned textile from page 79",
            caption: "01 / Texture — Source PDF p. 79",
          },
          {
            src: "/projects/tweed/assets/swatches.webp",
            alt: "Craft study weave swatches",
            caption: "02 / Weaves — Swatch sheet, PDF p. 76",
          },
          {
            src: "/projects/tweed/assets/garment.webp",
            alt: "A hand resting on a checked garment, source photograph from PDF page 97",
            caption: "ACT III / Presence — Research image, PDF p. 97",
          },
        ],
        disclaimer:
          "Conceptual portfolio development, not completed client work. Strategy, identity studies, applications and campaign are proposals. No sales uplift, engagement improvement, artisan-income change, launch date or client approval has been evidenced.",
        credits: [
          "Research and source imagery: TWEED — Craft Research and Documentation, National Institute of Fashion Technology (NIFT), Srinagar, Department of Fashion Communication, Semester 5, batch 2023–2027 (Supplied PDF: 108 pages).",
          "Team credited on PDF p. 5: Aditi Singh, Amrapali, Anshikha Modi, Durva Ghadi, Gauri Bhadra Nair and Nupur Patil. Guidance credited to Mr. Arshad Mustaq.",
          "Source pages are reproduced or cropped for this supplied-material concept. Their original creators retain authorship.",
        ],
      },

      {
        num: "04",
        slug: "eraya",
        title: "ÉRAYA",
        categoryLine: "Jewellery · Concept · Editorial",
        classification: "Self-initiated",
        statusHome: "LIVE",
        statusWorkIndex: "LIVE",
        statusProjectPage: "LIVE",
        canonicalSource: "website-main/app/projects/eraya/ProjectPage.js",
        logoThumbSrc: "/images/projects/eraya-logo.svg",
        logoThumbAlt: "Éraya",
        heroImageSrc: "/projects/eraya/assets/01-hero-emerald.webp",
        heroImageAlt:
          "Warmly lit close-up of intricate emerald-toned necklace and statement earring",
        seo: {
          title: "ÉRAYA — Jewellery Concept Case Study | AVOZA",
          description:
            "ÉRAYA — a self-initiated jewellery brand world. A visual concept case study from AVOZA, combining jewellery, emotion, art direction and editorial photography.",
        },
        eyebrow: "AVOZA / INDEPENDENT CONCEPT · FASHION — JEWELLERY / 2026",
        headline: "Not just worn. Remembered.",
        summary:
          "A self-initiated jewellery brand world built around intimacy, individuality and quiet confidence.",
        locationText: "Self-initiated concept",
        metadata: [
          { label: "CLASSIFICATION", value: "Self-initiated (not client work)" },
          { label: "CATEGORY", value: "Fashion — Jewellery / 2026" },
          { label: "SCOPE", value: "Brand world · Art direction · Editorial exploration" },
          { label: "STATUS", value: "Self-initiated concept case study" },
        ],
        sections: [
          {
            code: "01 / THE THOUGHT",
            title: "Some things are worn. Others become part of who we are.",
            body: [
              "ÉRAYA begins with a simple proposition: jewellery is personal before it is precious. We set out to imagine a brand language built around intimacy, individuality and quiet confidence.",
            ],
          },
          {
            code: "01.1 / THE HUMAN ELEMENT",
            title: "The beauty of being.",
            body: [
              "No perfectly polished personas. No one way to wear something beautiful. Just pieces that belong to real, individual lives.",
              "The image language moves between closeness and distance, revealing just enough to make someone look again.",
            ],
          },
          {
            code: "02 / THE STRATEGIC DIRECTION",
            title: "A point of view.",
            body: [
              "Instead of selling adornment as a finishing touch, this imaginary brand positions it as a form of self-expression.",
            ],
            bullets: [
              "01 — POSITIONING: Personal, always. Consider the person before the product.",
              "02 — CHARACTER: Soft with an edge. Intimate styling meets unapologetically bold crops, contrasts and colour.",
              "03 — EXPRESSION: Editorial by nature. Campaign imagery designed to feel collected, layered and lived-in—not catalogued.",
            ],
          },
          {
            code: "03 / THE VISUAL LANGUAGE",
            title: "Closer still.",
            body: [
              "The art direction uses intimate, slightly unexpected framing—letting metal, stones, skin and shadow become their own visual vocabulary.",
            ],
          },
          {
            code: "04 / EDITORIAL DESIGN STUDIES",
            title: "Cover stories.",
            body: [
              "Graphic explorations where photography and type speak at the same volume. Exploratory posters retain their original visible titles as visual references; they are not represented as final ÉRAYA brand assets.",
            ],
          },
          {
            code: "05 / THE CAMPAIGN WORLD",
            title: "Gentle. Never timid.",
            body: [
              "A campaign world with space for softness and the confidence to disrupt it.",
            ],
          },
          {
            code: "06 / OUR CREATIVE FRAMEWORK",
            title: "Built with intention.",
            body: [
              "A conceptual creative framework for taking a jewellery label from a product-first presentation into a recognizable brand world.",
            ],
            bullets: [
              "01 Brand positioning",
              "02 Creative direction",
              "03 Editorial exploration",
              "04 Digital storytelling",
            ],
          },
          {
            code: "08 / THE CREATIVE OUTCOME",
            title: "More than pretty.",
            body: [
              "A brand world intended to feel as personal and memorable as the jewellery itself.",
            ],
          },
        ],
        gallery: [
          {
            src: "/projects/eraya/assets/01-hero-emerald.webp",
            alt: "Warmly lit close-up of intricate emerald-toned necklace and statement earring",
            caption: "AVOZA / Jewellery imagery",
          },
          {
            src: "/projects/eraya/assets/02-portrait.webp",
            alt: "Low-key portrait wearing layered gold jewellery",
            caption: "Portraiture / Everyday self",
          },
          {
            src: "/projects/eraya/assets/03-diamond-necklace.webp",
            alt: "Diamond jewellery photographed through a narrow, softly torn paper opening",
            caption: "Fine detail / Framing experiment",
          },
          {
            src: "/projects/eraya/assets/04-sapphire-earring.webp",
            alt: "Blue gemstone and pearl statement earring in a cool close-up through soft foreground shapes",
            caption: "In focus / 001",
          },
          {
            src: "/projects/eraya/assets/05-shadow-pendant.webp",
            alt: "Silver pendant hanging across dramatic geometric shadows on a dark sculptural pedestal",
            caption: "In shadow / 002",
          },
          {
            src: "/projects/eraya/assets/06-editorial-cover.webp",
            alt: "Monochrome fashion cover-style poster with turquoise-accented jewellery and typography",
            caption: "Editorial study / 01",
          },
          {
            src: "/projects/eraya/assets/07-everyday-cover.webp",
            alt: "Black-and-white portrait poster with bright enamel earring and oversized elegance headline",
            caption: "Editorial study / 02",
          },
          {
            src: "/projects/eraya/assets/08-artistic.webp",
            alt: "Vivid red close-up portrait displaying a slender gold necklace, with ARTISTIC campaign typography",
            caption: "Colour study / Statement",
          },
          {
            src: "/projects/eraya/assets/09-effortless.webp",
            alt: "Deep-shadow monochrome portrait highlighting a gemstone ring with effortless editorial type",
            caption: "Monochrome study / Gesture",
          },
          {
            src: "/projects/eraya/assets/10-eraya-poster.webp",
            alt: "Graphic black-and-white poster combining the Éraya name with a warm inset photograph of a dangling earring",
            caption: "Identity exploration",
          },
          {
            src: "/projects/eraya/assets/11-heritage.webp",
            alt: "Red gemstone jewellery laid on vintage Marathi-language book pages with delicate botanical styling",
            caption: "Culture / Object / Memory",
          },
          {
            src: "/projects/eraya/assets/12-icarus.webp",
            alt: "Jewellery fashion image with silver rings and lace styling in a tightly framed editorial portrait",
            caption: "Independent cover experiment",
          },
        ],
        disclaimer:
          "This is a self-initiated portfolio concept, not commissioned client work. No sales lift, revenue, reach or campaign performance is claimed. Uploaded visuals are presented as creative studies, not as verified assets from a single live brand.",
      },
    ],
  },

  journal: {
    statusPage: "LIVE",
    statusHomeTeaser: "DORMANT",
    pageTitle: "Journal.",
    teaserLabel: "JOURNAL",
    teaserTitle: "Notes on the craft.",
    bylinePrefix: "AVOZA JOURNAL",
    posts: [
      {
        slug: "why-your-hero-has-three-seconds",
        n: "01",
        title: "Why your hero has three seconds",
        category: "UX",
        date: "Oct 2026",
        excerpt:
          "The first viewport is a job interview, not a brochure. One claim, one proof, one way forward.",
        standfirst:
          "Nobody reads your hero. They scan it, judge it, and decide whether the rest of the page deserves them in about three seconds.",
        body: [
          "A hero section has exactly one job: to make the scroll continue. Not to explain everything, not to impress, not to win awards. If the visitor's thumb doesn't move, the page failed, no matter how beautiful it is.",
          "Three seconds is generous. Eye-tracking studies keep landing in the same place: the first fixation goes to the biggest contrast on the page, the second to the headline, and then the brain asks a single question — is this for me? Answer it in plain words, at a size nobody can miss.",
          "The classic failure is the hero that tries to say three things. A headline, a sub-headline, a badge, a logo strip, two buttons, a video background — that's not a hero, that's a committee meeting. Every element you add divides attention by the number of elements present.",
          "The fix is subtraction with intent. One claim in the biggest type on the page. One piece of proof: a visual, a line of evidence, a name. One clear way forward. Then get out of the way and let the second screen do the talking.",
          "Test your own hero the honest way: show it to someone for three seconds, hide it, and ask what the page offers. If they can't answer in one sentence, the hero isn't finished.",
        ],
        pullQuote: "Every element you add divides attention by the number of elements present.",
        statusJournalPage: "LIVE",
        statusHomeTeaser: "DORMANT",
      },
      {
        slug: "the-10-1-tension-law-in-display-type",
        n: "02",
        title: "The 10:1 tension law in display type",
        category: "TYPOGRAPHY",
        date: "Oct 2026",
        excerpt:
          "Big type only reads as big next to small type. Hierarchy is a relationship, not a size.",
        standfirst:
          "A 96-pixel headline looks enormous until everything around it is 72 pixels. Scale is never absolute; it is always a ratio.",
        body: [
          "Beginners set type by feeling: this looks big, this looks small. Working designers set it by ratio. A headline reads as a headline only when the gap between it and the body text is decisive — roughly an order of magnitude in visual weight, if not in literal pixels.",
          "Call it the 10:1 tension law: the display voice should carry about ten times the presence of the quietest text on the page. Presence isn't just size. It's size plus weight plus spacing plus color contrast. A whisper-quiet mono label at 12 pixels makes a 60-pixel display headline feel monumental. The same headline next to 40-pixel subheads feels merely loud.",
          "This is why the Swiss posters still work. One enormous grotesque, one tiny column of metadata, and a whole lot of nothing between them. The tension between the two extremes is the entire composition.",
          "The practical rule: pick your smallest functional text first — captions, labels, footnotes — and then set your display size as a deliberate multiple. If your ratio drifts below about 4:1, you don't have hierarchy, you have a disagreement.",
          "And restraint compounds. Two display sizes are a system; five are a garage sale. One display face, two or three rungs on the ladder, and the discipline to leave the rungs empty when the page doesn't need them.",
        ],
        pullQuote: "Hierarchy is a relationship, not a size.",
        statusJournalPage: "LIVE",
        statusHomeTeaser: "DORMANT",
      },
      {
        slug: "scroll-is-a-state-machine-not-a-document",
        n: "03",
        title: "Scroll is a state machine, not a document",
        category: "MOTION",
        date: "Oct 2026",
        excerpt:
          "The page is not a long piece of paper. It is a sequence of states, and your job is the transitions.",
        standfirst:
          "Stop thinking of a website as a document you scroll through. Start thinking of it as a machine whose states happen to be arranged vertically.",
        body: [
          "The document model says: here is a long page, and scrolling reveals it. The state-machine model says: here is a sequence of moments, and scrolling advances between them. Same gesture, completely different design discipline.",
          "In the document model, transitions are decoration: fades and slides sprinkled on top. In the state-machine model, the transition is the design. Each scroll position is a state with defined properties: background, type scale, element positions, opacity of the chrome. The visitor moves between states, and your job is to make every move feel intentional.",
          "This is why theme shifts work when they're engineered and fail when they're pasted on. A white-to-black turn isn't a color change; it's a state change. The whole visual contract renegotiates, and the scroll position is the trigger.",
          "Design the states first, on paper if you like: state one, state two, state three. Then design the in-betweens. If a transition can't be described as moving specific properties from specific values to specific values, it isn't designed yet. It's decoration hoping nobody notices.",
          "The payoff is a site that feels inevitable. Nobody remembers the individual states. Everybody remembers how it felt to move between them.",
        ],
        pullQuote:
          "Nobody remembers the individual states. Everybody remembers how it felt to move between them.",
        statusJournalPage: "LIVE",
        statusHomeTeaser: "DORMANT",
      },
    ],
  },

  contact: {
    status: "LIVE",
    sectionLabel: "START",
    sectionTitle: "Let's build",
    headlinePrefix: "TELL US WHERE YOU ARE. ",
    headlineAccent: "WE'LL MAP",
    headlineSuffix: " WHERE YOU'RE GOING.",
    rows: [
      { label: "EMAIL", value: "avozaindia@gmail.com", href: "mailto:avozaindia@gmail.com" },
      {
        label: "WHATSAPP",
        value: "+91 8275099243 ↗",
        href: "https://wa.me/918275099243",
        external: true,
      },
      { label: "RESPONSE", value: "WITHIN 24 HOURS" },
      { label: "BASED", value: "INDIA · WORKING WORLDWIDE" },
    ],
    serviceChips: [
      "BRANDING",
      "WEBSITE",
      "SOCIAL MEDIA",
      "PRODUCTION",
      "ANALYTICS",
      "AUTOMATION",
      "BUSINESS GROWTH",
      "B2B GROWTH",
      "STARTUPS",
    ],
    formLabels: {
      nameLabel: "YOUR NAME *",
      namePlaceholder: "Aarav Sharma",
      emailLabel: "EMAIL *",
      emailPlaceholder: "you@business.com",
      servicesLabel: "I NEED *",
      servicesHint: "(pick all that apply)",
      serviceOtherPlaceholder: "Something else? Write it here…",
      messageLabel: "ABOUT THE PROJECT *",
      messagePlaceholder: "What are you building? Where do you want to be in a year?",
      submitIdle: "Send the brief",
      submitSending: "Sending…",
      formNote: "NO SPAM. NO PRESSURE. JUST A SHARP PLAN.",
      doneHeading: "BRIEF RECEIVED",
      doneSub: "WE'LL REPLY WITHIN 24 HOURS.",
      doneReset: "Send another →",
    },
  },

  notFound: {
    status: "LIVE",
    markSrc: "/images/logo-mark.png",
    markAlt: "AVOZA moth mark",
    title: "LOST IN THE DARK.",
    code: "404 · THIS PAGE DOESN'T EXIST",
    backLabel: "BACK HOME",
    backHref: "/",
  },

  chatbot: {
    status: "LIVE",
    confirmedPromisesKept: ["10-minute call", "fixed proposals, no hourly billing"],
    unconfirmedClaimsRemoved: [
      "20-minute discovery/alignment call (replaced with confirmed '10-minute call')",
      "30 days post-launch support (removed — unconfirmed)",
      "2 to 4 weeks brand timeline (removed — unconfirmed)",
      "3 to 6 weeks website timeline in chatbot (removed — unconfirmed)",
      "95+ performance score & sub-second load times (removed — unverified)",
      "Sonali Pingale references (replaced with Kshitij, Tushar, Chinteshwar Pawar)",
    ],
    ui: {
      launcherLabel: "AVOZA ASSISTANT",
      headerTitle: "AVOZA ASSISTANT",
      statusLabel: "ONLINE",
      eyebrow: "YOUR NEXT MOVE STARTS HERE",
      headlineLine1: "What are we",
      headlineBlood: "building",
      headlineLine2End: " together?",
      subtext: "Tell us what you want to achieve. We'll help you find the right next step.",
      initialInputPlaceholder: "Tell us a little about your project...",
      followUpTagline: "HUMAN FOLLOW-UP WITHIN 24 HOURS",
      whatsappBannerLabel: "Direct message on WhatsApp",
    },
    initialOptions: [
      {
        key: "brand",
        title: "Build a distinctive brand",
        reply:
          "We treat brand identity as the foundation of your entire business. It's not just a logo on a deck—it's how people perceive, remember, and talk about your company.\n\nUnder Brand & Growth, we cover logo & identity systems, ad creatives, launch strategy, funnels & offers, monthly growth sprints, Google Ads, and performance marketing.\n\nAre you looking to build an entirely new brand from the ground up, or reposition an existing business?",
        suggestions: [
          "What goes into a brand system?",
          "New brand vs. Rebranding",
          "Fixed scope and pricing",
          "Start a project with us",
        ],
      },
      {
        key: "web",
        title: "Create a standout website",
        reply:
          "We design and build websites under one roof—UX & interface design, Next.js development, copy that converts, SEO foundations, and speed optimisation—structured to turn visitors into customers.\n\nWhat type of website are you looking to launch?",
        suggestions: [
          "Our tech stack and motion",
          "E-Commerce vs Portfolio vs SaaS",
          "Fixed scope and pricing",
          "Start a project with us",
        ],
      },
      {
        key: "social",
        title: "Grow with content & strategy",
        reply:
          "We build sustainable social media and content engines engineered for reach and converted into followers, leads and sales: Content, short-form video & reels, content calendars, profile & feed systems, community management, and growth analytics.\n\nWould you like to explore our monthly retainer (including a monthly performance report), or do you need a focused shoot day?",
        suggestions: [
          "How the monthly retainer works",
          "Short-form video and reels",
          "Shoot days and photo production",
          "Start a project with us",
        ],
      },
      {
        key: "custom",
        title: "Discuss a custom project",
        reply:
          "Every ambitious business has unique growth bottlenecks. Our team reviews every brief personally.\n\nHere is how we work:\n1. You tell us what you want to achieve.\n2. We review your goals within 24 hours.\n3. We hop on a 10-minute call to align on scope.\n4. You receive a fixed proposal with clear scope—no hourly billing.\n\nTell us a little about your project, or we can take down your details right now.",
        suggestions: [
          "How our discovery process works",
          "Fixed scope and pricing",
          "Meet the team",
          "Start a project with us",
        ],
      },
    ],
    hierarchyQa: [
      {
        key: "what goes into a brand system?",
        text: "Our Brand & Growth discipline covers logo & identity systems, ad creatives, launch strategy, funnels & offers, monthly growth sprints, Google Ads, and performance marketing.\n\nWe align identity with growth channels so every piece reinforces the business.\n\nWould you like to explore our fixed-proposal approach or start a project with us?",
        suggestions: ["New brand vs. Rebranding", "Fixed scope and pricing", "Start a project with us"],
      },
      {
        key: "new brand vs. rebranding",
        text: "Starting fresh means establishing your brand positioning and identity system from day one.\n\nRebranding an existing business focuses on sharpening how the market sees you while keeping what already works. Whichever stage you're in, we map the scope around your goals.",
        suggestions: ["What goes into a brand system?", "Fixed scope and pricing", "Start a project with us"],
      },
      {
        key: "our tech stack and motion",
        text: "We build on Next.js and React with UX & interface design, copy that converts, SEO foundations, and speed optimisation.",
        suggestions: ["E-Commerce vs Portfolio vs SaaS", "Fixed scope and pricing", "Start a project with us"],
      },
      {
        key: "e-commerce vs portfolio vs saas",
        text: "Each site type serves a different business goal: showcase sites focus on brand storytelling and enquiry conversion, commerce platforms focus on product discovery, and product/startup sites focus on clarity and signups. Every build is scoped cleanly around your goal.",
        suggestions: ["Our tech stack and motion", "Fixed scope and pricing", "Start a project with us"],
      },
      {
        key: "how the monthly retainer works",
        text: "Our Retainer gives you a growth team on tap when you need social, web and shoots handled month after month without hiring in-house—including a monthly content engine, priority turnaround, quarterly strategy, and a monthly performance report.",
        suggestions: ["Short-form video and reels", "Shoot days and photo production", "Start a project with us"],
      },
      {
        key: "short-form video and reels",
        text: "Under Social Media, we plan and produce content, short-form video & reels, content calendars, profile & feed systems, community management, and growth analytics.",
        suggestions: ["How the monthly retainer works", "Shoot days and photo production", "Start a project with us"],
      },
      {
        key: "shoot days and photo production",
        text: "Our Events & Production Lead, Tushar Malke, directs shoots with editorial intent: creative direction, product photography, fashion & editorial, brand films, and retouch & delivery. A single Shoot Day provides photo and video assets for months of content.",
        suggestions: ["Start a project with us", "How the monthly retainer works", "Ask another question"],
      },
      {
        key: "how our discovery process works",
        text: "We keep our process straightforward:\n\n1. You share your goals through the contact brief or chat.\n2. Our team reviews it within 24 hours.\n3. We hop on a focused 10-minute call to align on scope.\n4. You receive a clear, fixed proposal with no hourly billing.",
        suggestions: ["Fixed scope and pricing", "Meet the team", "Start a project with us"],
      },
      {
        key: "fixed scope and pricing",
        text: "We work on fixed proposals—no hourly billing or open-ended fees.\n\nEvery project carries a clear scope, deliverables and timeline agreed before work begins. Tell us your goals and budget in the brief and we'll map the sharpest plan inside it.",
        suggestions: ["Start a project with us", "Meet the team", "Ask another question"],
      },
      {
        key: "meet the team",
        text: "AVOZA is a 3-person studio based in India:\n\nKshitij Gajbhiye — Founder & Head Brand Strategist\nTushar Malke — Events & Production Lead\nChinteshwar Pawar — Client Relations & Data",
        suggestions: ["Start a project with us", "Fixed scope and pricing", "Ask another question"],
      },
    ],
    intentReplies: {
      whatsappDirect: {
        text: "You can message us directly on WhatsApp (+91 8275099243) or email avozaindia@gmail.com. We reply within 24 hours.",
        suggestions: ["Direct message on WhatsApp", "Start a project with us", "Meet the team", "Back to overview"],
      },
      pricing: {
        text: "We work on fixed proposals, with no hourly billing.\n\nPricing depends on scope—tell us your goals and budget in the brief and we'll propose the sharpest plan inside it.",
        suggestions: ["Start a project with us", "Fixed scope and pricing", "Ask another question"],
      },
      timeline: {
        text: "Every engagement receives a clear timeline based on its scope and complexity before work begins, outlined directly in your fixed proposal after our 10-minute call.",
        suggestions: ["Start a project with us", "Fixed scope and pricing", "How our discovery process works"],
      },
      team: {
        text: "AVOZA is a 3-person agency based in India:\n\nKshitij Gajbhiye — Founder & Head Brand Strategist\nTushar Malke — Events & Production Lead\nChinteshwar Pawar — Client Relations & Data",
        suggestions: ["Start a project with us", "Meet the team", "How our discovery process works"],
      },
      greeting: {
        text: "Welcome to AVOZA. We're a Business Growth Agency based in India, helping brands grow through branding & growth, websites, social media & content, and photo shoots.\n\nWhat are you looking to build together?",
        suggestions: [
          "Build a distinctive brand",
          "Create a standout website",
          "Grow with content & strategy",
          "Discuss a custom project",
        ],
      },
      fallback: {
        text: "Thanks for asking. We work across Brand & Growth (including Google Ads and performance marketing), Websites, Social Media (including Content), and Photo Shoots.\n\nTell us about your project, or start a brief right now.",
        suggestions: [
          "Build a distinctive brand",
          "Create a standout website",
          "Grow with content & strategy",
          "Start a project with us",
        ],
      },
    },
    approachKeywords: [
      "start a project with us",
      "start a project",
      "start project",
      "work with us",
      "work with avoza",
      "approach us",
      "hire you",
      "hire",
      "get a quote",
      "request a proposal",
      "let's build",
      "lets build",
      "contact us",
      "talk to the team",
      "talk to the founders",
    ],
  },

  uiLabels: {
    backToWork: "← ALL WORK",
    backToAbout: "← ABOUT TEAM",
    backToJournal: "← ALL ENTRIES",
    backHome: "← HOME",
    galleryHeading: "Visual Archive",
    paletteHeading: "Palette",
    disclaimerHeading: "Status & Scope Note",
    creditsHeading: "Source Notes & Credits",
    otherProjectsHeading: "More Selected Work",
    viewImage: "View visual",
    closeLightbox: "Close ×",
    prevImage: "‹ Prev",
    nextImage: "Next ›",
    metricsHeading: "Reported Metrics",
    studioCapabilitiesLabel: "CAPABILITIES",
    studioBuiltForLabel: "BUILT FOR",
    allCategoriesLabel: "All",
    articleCtaHeading: "Have a project in mind?",
    teamMoreHeading: "Team Profiles",
  },
};
