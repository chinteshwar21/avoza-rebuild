export interface Avoza2ImageNote {
  kicker: string;
  heading: string;
  body: string;
}

export interface Avoza2Image {
  src: string;
  width: number;
  height: number;
  alt: string;
  note?: Avoza2ImageNote;
}

export type Avoza2GalleryLayout =
  | "editorial-split"
  | "diptych-story"
  | "documentary-grid"
  | "lookbook-plates";

export interface Avoza2Project {
  id: string;
  slug: string;
  homeDisplayTitle?: string;
  title: string;
  subtitle: string;
  category: string;
  client: string;
  date: string;
  year: string;
  featured: boolean;
  showOnHome?: boolean;
  homeSlot?: "full" | "half";
  galleryLayout?: Avoza2GalleryLayout;
  heroImage: Avoza2Image;
  gallery: [Avoza2Image, Avoza2Image, Avoza2Image, Avoza2Image];
  background: string;
  solution: string;
  oneLineOutcome: string;
  metricsCallout?: {
    value: string;
    timeframe: string;
    disclaimer: string;
  };
}

export const AVOZA2_PROJECTS: Avoza2Project[] = [
  {
    id: "the-mango-tree",
    slug: "the-mango-tree",
    homeDisplayTitle: "THE MANGO TREE",
    title: "THE MANGO TREE",
    subtitle:
      "DESIGN IS NOT DECORATION. IT'S A STORY MADE VISIBLE. From a small café called Paprica to an identity rooted in memory — Chandrapur, India.",
    category: "Brand Transformation",
    client: "The Mango Tree (formerly Paprica) · Anmol Trivedi",
    date: "2026",
    year: "2026",
    featured: true,
    showOnHome: true,
    homeSlot: "full",
    galleryLayout: "diptych-story",
    heroImage: {
      src: "/projects/the-mango-tree/assets/mango-girl-cup.jpg",
      width: 1024,
      height: 571,
      alt: "Model holding a branded dark green The Mango Tree coffee cup against a deep crimson backdrop",
    },
    gallery: [
      {
        src: "/projects/the-mango-tree/assets/paprica-wall.webp",
        width: 1365,
        height: 2048,
        alt: "Wall of photographs featuring Paprica café's previous identity",
        note: {
          kicker: "01 / MEMORY WALL",
          heading: "Preserving Paprica's soul.",
          body: "Honouring years of Chandrapur café memories while evolving the space for a sharper new chapter.",
        },
      },
      {
        src: "/projects/the-mango-tree/assets/cup-in-cafe.webp",
        width: 1365,
        height: 2048,
        alt: "Branded The Mango Tree coffee cup photographed on an espresso machine in the café",
        note: {
          kicker: "02 / PACKAGING",
          heading: "Hand-drawn identity on every cup.",
          body: "Deep botanical green and warm cream cup illustrations engineered to stand out in-hand and on social.",
        },
      },
      {
        src: "/projects/the-mango-tree/assets/menu-art-03.webp",
        width: 1400,
        height: 990,
        alt: "The Mango Tree illustrated food menu featuring Founder's Book and From Roots to Plate",
      },
      {
        src: "/projects/the-mango-tree/assets/brand-spoons.webp",
        width: 1365,
        height: 2048,
        alt: "Custom stamped wooden stirrers with The Mango Tree emblem",
        note: {
          kicker: "04 / TACTILE DETAILS",
          heading: "Crafted down to every stirrer.",
          body: "From original menu illustrations and unit-economics menu planning to stamped wooden stirrers and staff aprons in Chandrapur.",
        },
      },
    ],
    background:
      "01 / THE BRIEF (PAPRICA → THE MANGO TREE): Not every rebrand starts with a problem — some begin with a memory that never really left. Formerly a small café called Paprica in Chandrapur, India, founder Anmol Trivedi turned her love of cooking into a place to create, stay engaged, and meet people.\n\n02–03 / ORIGINS & THE MEMORY: After three years of Paprica, a childhood trip to Goa with her father — visiting a café built around a mango tree, and their shared love of mangoes — became the emotional starting point for The Mango Tree. “Some places are built. Others are remembered.”",
    solution:
      "04 / A NEW VISUAL WORLD: A deep green, warm ivory, and terracotta identity shaped by a personal story and expressed through the official mark, cups, and spaces of the café.\n\n05 / THE BUSINESS OF DESIGN: Alongside original menu illustrations and page design across food, specialty coffee, and mocktails, the project included menu planning informed by unit economics and pricing — connecting creative presentation with commercial decision-making.\n\n06 / BEYOND THE MARK & OUTCOME: Branded takeaway cups, staff uniforms and aprons, stamped wooden stirrers, and café interior details. A NEW NAME. A DEEPER MEANING.",
    oneLineOutcome:
      "From a small café called Paprica to an identity rooted in memory — Chandrapur, India.",
  },
  {
    id: "tweed",
    slug: "tweed",
    homeDisplayTitle: "TWEED",
    title: "TWEED",
    subtitle:
      "A living thread — an editorial brand concept informed by NIFT Srinagar's Kashmiri tweed craft documentation.",
    category: "Editorial Concept",
    client: "Conceptual Portfolio Development",
    date: "2026",
    year: "2026",
    featured: true,
    showOnHome: true,
    homeSlot: "half",
    galleryLayout: "documentary-grid",
    heroImage: {
      src: "/projects/tweed/assets/wool.webp",
      width: 1801,
      height: 1273,
      alt: "Warmly coloured wool and spinning equipment photographed in the supplied NIFT craft study",
    },
    gallery: [
      {
        src: "/projects/tweed/assets/mountains.webp",
        width: 1801,
        height: 1273,
        alt: "Snow-covered Kashmiri mountain landscape from the NIFT Srinagar craft study",
      },
      {
        src: "/projects/tweed/assets/hands.jpg",
        width: 1801,
        height: 1273,
        alt: "Original white line drawing of two hands holding a thread against indigo",
      },
      {
        src: "/projects/tweed/assets/process.webp",
        width: 1801,
        height: 1273,
        alt: "Source illustration sheet showing carding, spinning and dyeing with hand-drawn diagrams",
      },
      {
        src: "/projects/tweed/assets/garment.webp",
        width: 1801,
        height: 1273,
        alt: "A hand resting on a checked tweed garment from the craft study",
        note: {
          kicker: "04 / TEXTILE & FORM",
          heading: "Wear the landscape. Remember the hands.",
          body: "Translating NIFT Srinagar's documentation of fibre preparation, spinning, and handloom weaving into a tactile contemporary identity.",
        },
      },
    ],
    background:
      "A LIVING THREAD — POSITIONING: For people who want their clothing to carry texture and meaning, TWEED offers a contemporary interpretation of Kashmiri textile craft — expressed through a quiet wardrobe and a visible making story.\n\nCONTEXT & RESEARCH: Informed by NIFT Srinagar's craft study on Kashmiri tweed, the concept translates material knowledge — fibre preparation, spinning, weaving, finishing, and weave structure — into an identity people can read and recognise.\n\nProject status: conceptual portfolio development. The client describes TWEED as an AVOZA project; the original scope, approved identity and commercial results have not been supplied. Strategy, identity studies, applications and campaign below are proposals, not a record of completed client work.",
    solution:
      "SYSTEM, PALETTE & ILLUSTRATION: Grounded in Indigo (#1C1A54), White (#FFFFFF), Oxblood (#632C36), and Undyed (#F1EEE6). “The hand is the signature.” — source drawings of hands holding thread, process diagrams, and loom tools explain how cloth is made alongside a proposed campaign: “Wear the landscape. Remember the hands.”\n\nCommercial impact remains unmeasured. No sales uplift, engagement improvement, artisan-income change, launch date or client approval has been evidenced.\n\nSOURCE CREDITS: TWEED — Craft Research and Documentation, NIFT Srinagar, Department of Fashion Communication, Semester 5, batch 2023–2027. Team: Aditi Singh, Amrapali, Anshikha Modi, Durva Ghadi, Gauri Bhadra Nair, and Nupur Patil. Guidance: Mr. Arshad Mustaq.",
    oneLineOutcome:
      "A living thread — an editorial brand concept informed by NIFT Srinagar's Kashmiri tweed craft documentation.",
  },
  {
    id: "eraya",
    slug: "eraya",
    homeDisplayTitle: "ERAYA",
    title: "ERAYA",
    subtitle:
      "Not just worn. Remembered. A self-initiated jewellery brand world and editorial exploration.",
    category: "Brand Concept",
    client: "Self-initiated Concept",
    date: "2026",
    year: "2026",
    featured: false,
    showOnHome: true,
    homeSlot: "half",
    galleryLayout: "lookbook-plates",
    heroImage: {
      src: "/projects/eraya/assets/bare-skin.jpg",
      width: 1264,
      height: 848,
      alt: "Bare Skin fine jewellery editorial — diamond necklace and emerald/ruby earrings arranged on travertine stone",
    },
    gallery: [
      {
        src: "/projects/eraya/assets/eraya-snake-necklace.jpg",
        width: 3712,
        height: 5568,
        alt: "Close-up of the diamond serpent choker necklace framed through torn editorial paper",
        note: {
          kicker: "PLATE 01",
          heading: "Serpent Choker",
          body: "Tactile diamond pavé silhouette framed through raw torn paper.",
        },
      },
      {
        src: "/projects/eraya/assets/eraya-elegancia-stud.jpg",
        width: 3712,
        height: 3872,
        alt: "Monochrome portrait showcasing the turquoise and gold crescent stud earring",
        note: {
          kicker: "PLATE 02",
          heading: "Elegancia Crescent",
          body: "Turquoise enamel and brushed gold isolated against monochrome skin.",
        },
      },
      {
        src: "/projects/eraya/assets/eraya-sapphire-earring.jpg",
        width: 3712,
        height: 5568,
        alt: "Editorial profile showing the blue sapphire cluster and pearl drop earring",
        note: {
          kicker: "PLATE 03",
          heading: "Sapphire & Pearl",
          body: "Deep blue cluster study balanced with a single freshwater drop.",
        },
      },
      {
        src: "/projects/eraya/assets/eraya-ruby-earring.jpg",
        width: 1242,
        height: 2208,
        alt: "Ruby and diamond chandelier earring styled on vintage printed pages with baby's breath",
        note: {
          kicker: "PLATE 04",
          heading: "Crimson Chandelier",
          body: "Archival ruby drops resting on vintage Marathi print and botanicals.",
        },
      },
    ],
    background:
      "01 THE THOUGHT & 01.1 THE HUMAN ELEMENT: “Some things are worn. Others become part of who we are.” ÉRAYA begins with a simple proposition: jewellery is personal before it is precious — built around intimacy, individuality, and quiet confidence without overly polished personas.\n\n02 STRATEGIC DIRECTION & 03 VISUAL LANGUAGE: Positioning adornment as self-expression — personal always, soft with an edge, editorial by nature — framed through metal, stones, skin, and shadow.",
    solution:
      "04 EDITORIAL, 05 CAMPAIGN, 06 FRAMEWORK & 07 ARCHIVE: Cover stories, “Gentle. Never timid.” campaign studies, brand positioning, creative direction, and archival fragments exploring how a jewellery story can be told.\n\n08 CREATIVE OUTCOME: More than pretty — a brand world intended to feel as personal and memorable as the jewellery itself.\n\nThis is a self-initiated portfolio concept, not commissioned client work. No sales lift, revenue, reach or campaign performance is claimed. Uploaded visuals are presented as creative studies, not as verified assets from a single live brand.",
    oneLineOutcome:
      "Not just worn. Remembered. A self-initiated jewellery brand world and editorial exploration.",
  },
  {
    id: "daisy-fashion",
    slug: "daisy-fashion",
    homeDisplayTitle: "DAISY FASHION",
    title: "DAISY FASHION",
    subtitle:
      "A traditionalwear collective from Nagpur. A sharper brand story. A new kind of digital momentum.",
    category: "Concept study",
    client: "Daisy Fashion",
    date: "2026",
    year: "2026",
    featured: false,
    showOnHome: true,
    homeSlot: "full",
    galleryLayout: "editorial-split",
    heroImage: {
      src: "/projects/daisy-fashion/assets/daisy-brick-collective.jpg",
      width: 5568,
      height: 3712,
      alt: "Four models wearing embroidered Daisy Fashion ethnic ensembles on brick ruins under open sky",
    },
    gallery: [
      {
        src: "/projects/daisy-fashion/assets/rose-veil.webp",
        width: 1133,
        height: 1700,
        alt: "Model wearing a vivid rose embroidered traditional outfit, holding a sheer veil",
        note: {
          kicker: "01 / THE BRAND IDEA",
          heading: "Soft in detail. Bold in presence.",
          body: "Women's clothing from Umred, Maharashtra — model-led ethnicwear shoots in warm natural light, built around people, place, and emotion.",
        },
      },
      {
        src: "/projects/daisy-fashion/assets/heritage-saree.webp",
        width: 1133,
        height: 1700,
        alt: "Editorial portrait in a rich green blouse and orange-red traditional saree",
        note: {
          kicker: "02 / BRAND DNA",
          heading: "Four pillars, one signature.",
          body: "Effortless styling that never feels overworked, expressive colour and pattern, thoughtful fabric detailing given space to be seen, and real candid moments.",
        },
      },
      {
        src: "/projects/daisy-fashion/assets/daisy-marigold-arch.jpg",
        width: 3409,
        height: 3712,
        alt: "Model reclining in pink embroidered Daisy Fashion lehenga on blue floral carpet with marigolds",
        note: {
          kicker: "03 / POSITIONING",
          heading: "The Expressive Everyday & Occasion Dresser.",
          body: "Designed for women choosing colours, textures, and silhouettes that make personal moments memorable — paired with clear, high-contrast product clarity.",
        },
      },
      {
        src: "/projects/daisy-fashion/assets/heritage-arch.webp",
        width: 1700,
        height: 1700,
        alt: "Model in traditional black attire framed by a historic archway overlooking water",
        note: {
          kicker: "04 / CONTENT SYSTEM",
          heading: "A grid with rhythm.",
          body: "Proposed content mix of 45% editorial looks, 35% product clarity, and 20% community and story — turning repeatable lookbooks into steady discovery.",
        },
      },
    ],
    background:
      "Daisy Fashion is a Nagpur-based, white-label collective of traditional outfits. The challenge wasn't simply to put more clothes online — it was to build a recognisable presence, capture the emotion in the garments, and translate visual attention into customer discovery.",
    solution:
      "We combined location-led editorial campaign shoots, a distinctive social-first narrative, and campaign strategy rooted in culture. Every location, shadow, and texture turns the feed into a campaign world rather than a simple outfit showcase.",
    oneLineOutcome:
      "A traditionalwear collective from Nagpur. A sharper brand story. A new kind of digital momentum.",
    metricsCallout: {
      value: "1.2K → 1.7M",
      timeframe: "30 DAYS",
      disclaimer:
        "Concept study. The 1.2K to 1.7M growth figure was provided for this case study; no follower, reach, sales or conversion breakdown is claimed.",
    },
  },
];

export const AVOZA2_FLASH_IMAGES: readonly string[] = [
  "/projects/the-mango-tree/assets/interior-wide.webp",
  "/projects/the-mango-tree/assets/paprica-wall.webp",
  "/projects/the-mango-tree/assets/cup-in-cafe.webp",
  "/projects/tweed/assets/wool.webp",
  "/projects/tweed/assets/mountains.webp",
  "/projects/eraya/assets/bare-skin.jpg",
  "/projects/eraya/assets/eraya-snake-necklace.jpg",
  "/projects/daisy-fashion/assets/daisy-brick-collective.jpg",
  "/projects/daisy-fashion/assets/rose-veil.webp",
  "/projects/daisy-fashion/assets/heritage-saree.webp",
];

export const AVOZA2_SLUG_ALIASES: Record<string, string> = {
  "red-room": "the-mango-tree",
  "neutral-ground": "tweed",
  "bare-skin": "eraya",
  daisy: "daisy-fashion",
};

export const AVOZA2_ALL_SLUGS: string[] = [
  ...AVOZA2_PROJECTS.map((p) => p.slug),
  ...Object.keys(AVOZA2_SLUG_ALIASES),
];

export function getAvoza2ProjectBySlug(slug: string): Avoza2Project | undefined {
  const canonical = AVOZA2_SLUG_ALIASES[slug] ?? slug;
  return AVOZA2_PROJECTS.find((p) => p.slug === canonical);
}

export function getAvoza2RelatedProjects(slug: string, count = 2): Avoza2Project[] {
  const canonical = AVOZA2_SLUG_ALIASES[slug] ?? slug;
  return AVOZA2_PROJECTS.filter((p) => p.slug !== canonical).slice(0, count);
}
