export interface GoalChip {
  id: string;
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  tagline: string;
}

export interface ADUModel {
  id: string;
  name: string;
  size: string;
  description: string;
  idealLot: string;
  resilienceFeatures: string[];
  useCases: string[];
  specs: string[];
  imageUrl: string;
  priceEstimate: string;
}

export interface PlanningStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  label: string;
  location: string;
  featureLabel: string;
  featureIcon: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
  homeownerInvolvement: string;
  icon: string;
}

export interface StorySection {
  title: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  narrative: {
    backyard: string;
    why: string;
    outcome: string;
    quote: string;
    author: string;
  };
  beforeImage: string;
  afterImage: string;
}

export interface ChecklistGroup {
  category: string;
  items: { text: string; completedByDefault: boolean }[];
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  description: string;
  targetAudience: string;
  location: string;
  contactEmail: string;
  phone: string;
  services: string[];
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    goalChips: GoalChip[];
  };
  modelsOverview: {
    title: string;
    subtitle: string;
    models: ADUModel[];
  };
  sitePlanning: {
    title: string;
    subtitle: string;
    steps: PlanningStep[];
    diagramImage: string;
    formCard: {
      title: string;
      description: string;
      buttonText: string;
    };
  };
  gallery: {
    title: string;
    subtitle: string;
    items: GalleryItem[];
    ctaText: string;
  };
  process: {
    title: string;
    subtitle: string;
    durationLabel: string;
    steps: ProcessStep[];
  };
  proof: StorySection;
  checklist: {
    title: string;
    subtitle: string;
    groups: ChecklistGroup[];
    meterTitle: string;
    meterSubtitle: string;
    ctaButton: string;
  };
  footer: {
    mission: string;
    quickLinks: { label: string; href: string }[];
    counties: string[];
    hours: string;
    newsletterTitle: string;
    newsletterDescription: string;
  };
}

export const siteContent: SiteContent = {
  brandName: "Emberline Backyard Suites",
  tagline: "Climate-smart guest houses for modern backyards.",
  description: "Emberline Backyard Suites is a design–build studio dedicated to creating compact, climate-resilient accessory dwelling units (ADUs) in wildfire- and heat-prone neighborhoods. From feasibility studies and permitting to turn-key construction, Emberline delivers small, quiet, and fire-conscious backyard rentals that add income and flexible living space without overwhelming the main home or neighbors.",
  targetAudience: "Homeowners in wildfire- and heat-prone suburbs who want to add a backyard rental, guest house, or multigenerational suite while prioritizing safety, energy efficiency, and low visual impact.",
  location: "Santa Rosa, California",
  contactEmail: "hello@emberlinebackyardsuites.com",
  phone: "(707) 538-4122",
  services: [
    "Site feasibility & zoning analysis",
    "Climate-resilient ADU design",
    "Permit management",
    "Turn-key construction",
    "Rental-readiness consulting",
    "Material & finishes curation",
    "Landscape integration"
  ],
  hero: {
    headline: "Turn your backyard into a climate‑smart guest house.",
    subheadline: "Emberline designs and builds small, resilient backyard suites that stay cooler in intense waves of summer heat, resist embers in critical fire seasons, and earn steady income or care for family.",
    primaryCta: "Plan Your ADU",
    secondaryCta: "Explore our models",
    goalChips: [
      {
        id: "rental",
        label: "Rental Income",
        title: "Model 380: Built to Earn",
        description: "Optimized for tenant separation and high durability. Features separate kitchen prep space and fire-isolated siding along property and neighbor lines to keep insurance costs predictable.",
        imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600",
        tagline: "High-yield detached rental studio layout."
      },
      {
        id: "family",
        label: "Family Suite",
        title: "Model 320: Comfort & Privacy",
        description: "Created for multi-generational living with gentle access points, continuous indoor/outdoor flooring, and dense wool insulation for low ambient noise and continuous thermal comfort.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
        tagline: "Zero-barrier guest wing for seasonal stays."
      },
      {
        id: "care",
        label: "Care Space",
        title: "Model 440: Assisted Autonomy",
        description: "Incorporates wider doorways, custom slip-resistant bath tiling, extra room for home-care support staff, and fully redundant mechanical air filtration for sensitive lungs during fire seasons.",
        imageUrl: "https://images.unsplash.com/photo-1549517045-bc93de07447e?auto=format&fit=crop&q=80&w=600",
        tagline: "Fully-equipped physical care detached cottage."
      }
    ]
  },
  modelsOverview: {
    title: "Backyard Suite Models",
    subtitle: "Three highly engineered, site-sensitive layouts designed for rapid permitting and deep wildfire/heat resilience.",
    models: [
      {
        id: "guest-320",
        name: "Guest Suite 320",
        size: "320 SQ. FT.",
        description: "A compact studio that fits into almost any small yard configuration. Beautifully engineered to respect local neighbor sightlines and satisfy tight boundary setbacks without sacrificing ceiling height.",
        idealLot: "Small suburban yards with close property fences",
        resilienceFeatures: [
          "Baffled ember-resistant intake vents",
          "Double-glazed impact glass windows",
          "Non-combustible fiber cement modern board cladding"
        ],
        useCases: [
          "Weekend guest studio",
          "Home workspace with shade cover",
          "Downsized retirement spot"
        ],
        specs: [
          "Dimensions: 16' x 20'",
          "Roof layout: Single pitch low-reflective cool paneling",
          "Foundation: Stem wall concrete with perimeter insulation"
        ],
        imageUrl: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&q=80&w=800",
        priceEstimate: "Est. build: $165k — $185k"
      },
      {
        id: "rental-380",
        name: "Rental Studio 380",
        size: "380 SQ. FT.",
        description: "Our signature, most-demanded suite layout. Designed as a self-contained premium rental with custom oak casework, full electrical redundancy, and a shaded outdoor seating alcove.",
        idealLot: "Medium corner lots or deep backyard envelopes",
        resilienceFeatures: [
          "Class A non-combustible roofing panels",
          "Hardwired backup battery transfer-switch",
          "Drought-tolerant native perimeter protection layout"
        ],
        useCases: [
          "Long-term local property rental",
          "Traveling nurse/executive studio",
          "Independent teenager workspace"
        ],
        specs: [
          "Dimensions: 15' x 25.3'",
          "Roof layout: Asymmetric gable with shade cantilevers",
          "Zoning footprint: Low shade interference height profile"
        ],
        imageUrl: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800",
        priceEstimate: "Est. build: $185k — $210k"
      },
      {
        id: "care-440",
        name: "Care Cottage 440",
        size: "440 SQ. FT.",
        description: "Spacious independent cottage with wide-axis hallway and accessible bathroom planning. Built with a heavy thermal envelope to stay naturally cool even during extended high-heat power grid shutdowns.",
        idealLot: "Flat linear yards with direct driveway side-access",
        resilienceFeatures: [
          "Ultra-high efficiency HEPA filtration recovery unit",
          "Charred timber aesthetic details with steel structure accent",
          "Sprinkler-preset interior fire suppression plumbing"
        ],
        useCases: [
          "Multigenerational aging-in-place suite",
          "Accessible caregiver lodging office",
          "Premium guest apartment"
        ],
        specs: [
          "Dimensions: 17.6' x 25'",
          "Accessible threshold transitions",
          "High R-value mineral wool wall insulation"
        ],
        imageUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800",
        priceEstimate: "Est. build: $215k — $245k"
      }
    ]
  },
  sitePlanning: {
    title: "Backyard Fit & Climate Lines",
    subtitle: "We analyze constraints early so your design bypasses bureaucratic roadblocks and survives extreme weather. Here is our physical checklist.",
    steps: [
      {
        number: "01",
        title: "Lot Snapshot & Backyards Boundaries",
        description: "Every jurisdiction enforces setbacks (often 4 feet from fences). We trace physical boundaries, power lines, and tree canopy offsets before drawing layout sketches.",
        icon: "Ruler"
      },
      {
        number: "02",
        title: "Climate Fire & Shading Lines",
        description: "We chart path-of-the-sun shading to shield your primary home's light while placing non-combustible thermal barriers along vulnerable ember-path borders.",
        icon: "Flame"
      },
      {
        number: "03",
        title: "Neighbor Sightlines & Privacy",
        description: "To prevent friction, we offset high clerestory windows to direct sightlines towards native garden plots instead of your neighbor's dining room.",
        icon: "EyeOff"
      }
    ],
    diagramImage: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=800",
    formCard: {
      title: "Run a Backyard Fit Check",
      description: "We'll run a preliminary geographic and zoning check of your property's setbacks and wildfire rating risk. Completely remote, no house visit needed yet.",
      buttonText: "Submit Free Check Request"
    }
  },
  gallery: {
    title: "Our Resilient Living Gallery",
    subtitle: "Explore close-up captures of crafted ADUs that harmoniously respect neighbor properties, manage heat, and block airborne embers.",
    items: [
      {
        id: "gal-1",
        imageUrl: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=1200",
        label: "Modern Golden Hour",
        location: "Santa Rosa, CA",
        featureLabel: "Drought-tolerant frame yards",
        featureIcon: "Leaf",
        description: "Model 380 set into a sloped Sonoma terrain. Accentuated by a drought-tolerant gravel envelope to prevent creeping wildfires."
      },
      {
        id: "gal-2",
        imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
        label: "Bright Air Interior",
        location: "Petaluma, CA",
        featureLabel: "HEPA airflow intake",
        featureIcon: "Wind",
        description: "A compact kitchen zone in a Guest Suite 320, clean air-sealed vents feed fresh dust-filtered air to sensitive inhabitants."
      },
      {
        id: "gal-3",
        imageUrl: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=800",
        label: "Resilience Siding Closeup",
        location: "Napa County, CA",
        featureLabel: "Ember-shield Class A vents",
        featureIcon: "ShieldAlert",
        description: "Heavy horizontal hardieboard fiber-cement meets a dark noncombustible steel trim frame."
      },
      {
        id: "gal-4",
        imageUrl: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800",
        label: "Shady Native Garden Placement",
        location: "Oakwood Foothills, CA",
        featureLabel: "Deciduous firebreak planting",
        featureIcon: "TreePine",
        description: "Placing a small ADU behind native oaks maximizes shade in July while keeping clearance distances optimized."
      },
      {
        id: "gal-5",
        imageUrl: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&q=80&w=800",
        label: "Neighbor Boundary Harmony",
        location: "Sebastopol, CA",
        featureLabel: "Shading angle-matched roof",
        featureIcon: "ChevronUp",
        description: "Sloped asymmetric roof drops low where it approaches neighbor fences to guarantee sunlight path compliance."
      },
      {
        id: "gal-6",
        imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
        label: "Precision Framing Phase",
        location: "Guerneville forest zone, CA",
        featureLabel: "Closed cavity envelope",
        featureIcon: "Hammer",
        description: "Solid residential framing under local code inspection with high-performance moisture-proof flashing layers."
      }
    ],
    ctaText: "See full project notes & environmental logs"
  },
  process: {
    title: "From Permit to Keys",
    subtitle: "We handle the entire complex process: design, fire protection reviews, city filings, and quiet, neighbor-friendly yard fabrication.",
    durationLabel: "Typical timeframe: 6–9 months total",
    steps: [
      {
        number: "01",
        title: "Feasibility & Fit Check",
        description: "We inspect site lines, property easements, and wildfire risk markers. Result: A clear property map and layout option match.",
        duration: "Weeks 1–3",
        homeownerInvolvement: "Provide plat map & select base layout",
        icon: "FileSearch"
      },
      {
        number: "02",
        title: "Preliminary Costing",
        description: "We configure the chosen model for your soil conditions and wind speeds. You receive a fully specified, binding price catalog.",
        duration: "Weeks 3–6",
        homeownerInvolvement: "Approve finish options & color palette",
        icon: "DollarSign"
      },
      {
        number: "03",
        title: "Permits & Fire Review",
        description: "We manage local zoning filings and Wildland-Urban Interface (WUI) compliance reports directly with California city engineers.",
        duration: "Weeks 6–12",
        homeownerInvolvement: "Emberline handles all bureau meetings",
        icon: "Stamp"
      },
      {
        number: "04",
        title: "Build & Site Protection",
        description: "Our small, hyper-efficient team frames, insulates, and outfits your suite in consecutive weeks. Low noise, minimal neighbor disturbance.",
        duration: "Weeks 12–22",
        homeownerInvolvement: "Receive weekly photograph milestones",
        icon: "Hammer"
      },
      {
        number: "05",
        title: "Walkthrough & Rental Prep",
        description: "Final municipal sign-off, system commissioning, air-infiltration testing, and hand-off of keys and operating manuals.",
        duration: "Week 23+",
        homeownerInvolvement: "Walkthrough tour & key box setup",
        icon: "Key"
      }
    ]
  },
  proof: {
    title: "A Fire-Season Safe Haven",
    subtitle: "How Mark & Clara added income plus safety in Santa Rosa",
    metrics: [
      { label: "Construction duration", value: "19 Weeks" },
      { label: "Projected monthly rent", value: "$2,450 / mo" },
      { label: "Assessed equity gain", value: "+$195,000" }
    ],
    narrative: {
      backyard: "Mark and Clara's 0.25-acre Sonoma property sits in a high-fire zone. Their previous drafty wood shed caught radiant heat from afternoon sun and became a continuous zone hazard during dry November winds.",
      why: "They wanted space for Clara’s mother during winter and an income source in summer. The primary house stayed identical, while the modern Guest Suite 320 replaces the dry timber structure with active safety features.",
      outcome: "We built in 19 weeks. Complete with dual fire-rated drywalls, dual-paned windows, and baffled steel airflow vents. When dry canyon fires whipped through the valley last October, Clara's mother slept calmly in purified air.",
      quote: "Knowing Clara’s mom has a clean, fire-resistant sanctuary right out our back door has removed a decades-old burden.",
      author: "Mark & Clara R. — Homeowners, Santa Rosa"
    },
    beforeImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
  },
  checklist: {
    title: "Are You ADU-Ready?",
    subtitle: "Before launching a design, discover your property readiness with a simple checklist. How many items can you tick?",
    meterTitle: "Your Readiness Meter",
    meterSubtitle: "Get over 60% of these ticked and you are in prime shape to fast-track your building permit.",
    ctaButton: "Email Me My Checklist",
    groups: [
      {
        category: "Property Feasibility",
        items: [
          { text: "My backyard has at least 30 feet of unobstructed linear space", completedByDefault: true },
          { text: "We have clear access on one side of the house (at least 4 feet wide) for machinery", completedByDefault: false },
          { text: "We are clear of high-voltage power lines hanging directly over the future roof footprint", completedByDefault: true }
        ]
      },
      {
        category: "Finances & Zoning",
        items: [
          { text: "The main home is primarily a single family dwelling or duplex", completedByDefault: true },
          { text: "We have designated roughly $150k-$250k through equity, cash, or specialized ADU loans", completedByDefault: false },
          { text: "Our lot has under 10% slope gradient where the slab will sit", completedByDefault: true }
        ]
      },
      {
        category: "Timeline & Neighbor Relations",
        items: [
          { text: "We can tolerate minor trade movement on the property for standard 12-16 build weeks", completedByDefault: true },
          { text: "We have talked with immediate neighbors about our rental/guest suite plans", completedByDefault: false },
          { text: "We target a final move-in or tenant placement within the starting 9-12 months", completedByDefault: true }
        ]
      }
    ]
  },
  footer: {
    mission: "Emberline transforms underused backyards into compact, fire-smart, and heat-resilient accessory dwelling units that generate income, secure family privacy, and combat climate anxiety.",
    quickLinks: [
      { label: "Models Overview", href: "#models" },
      { label: "Fit & Climate Lines", href: "#fit-lines" },
      { label: "Process & Permits", href: "#process" },
      { label: "Homeowner Story", href: "#story" },
      { label: "Readiness Checklist", href: "#checklist" }
    ],
    counties: [
      "Sonoma County",
      "Napa County",
      "Marin County",
      "Solano County",
      "Mendocino County"
    ],
    hours: "Mon – Fri: 8:00am – 5:00pm",
    newsletterTitle: "The Backyard Briefing",
    newsletterDescription: "Stay-to-date with local zoning shifts, accessory housing grants, and WUI fire building materials news. Sent once per quarter."
  }
};
