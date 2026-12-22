export const BRAND = {
  name: "Shah Financial",
  tagline: "We make your money work",
  domain: "shahfin.com",
  phoneDisplay: "+91 98492 80280",
  phoneE164: "+919849280280",
  whatsappNumber: "919849280280",
  email: "contact@shahfin.com",
  address: "Durga Towers, Begumpet, Hyderabad 500016, Telangana, India",
  amfiVerifyUrl: "https://www.amfiindia.com/distributor-corner",
  commissionDisclosureUrl: "https://shahfin.com/disclosure/",
  privacyUrl: "https://shahfin.com/privacy-policy/",
  disclaimerUrl: "https://shahfin.com/disclaimer/",
  myappzFormId: "2bc2a489-cd97-4f12-a38d-8f88fa2cf18d",
  registrations: {
    prakash: {
      name: "Prakash Anil Shah",
      role: "Co-Founder & CEO",
      credentials: "CFP, QPFP",
      arn: "ARN-158495",
      euin: "E014135",
      bio: "Leads family goal architecture, behavioural investment coaching, and portfolio second opinions for salaried professionals, doctors, business owners, and NRI families.",
    },
    darshini: {
      name: "Darshini Prakash Shah",
      role: "Founder",
      credentials: "QPFP",
      arn: "ARN-118122",
      euin: "E179746",
      bio: "Guides families through structured goal execution, protection reviews, and calm, consistent long-term wealth discipline across life milestones.",
    },
    pmsAprn: "APRN-00393",
  },
} as const;

export const FOUNDER_STATEMENT = {
  eyebrow: "A Word From Our Founders",
  quote:
    "Your money deserves a calm, goal-linked plan — not a drawer full of overlapping funds and market noise. We sit beside your family through every cycle so your wealth works quietly for the milestones that matter.",
  signoff: "Prakash Anil Shah (CFP, QPFP) & Darshini Prakash Shah (QPFP)",
  subnote: "AMFI-Registered Mutual Fund Distributors · Hyderabad & NRI Families",
} as const;

export interface SevenStarItem {
  number: number;
  name: string;
  tagline: string;
  whatItBuilds: string;
  familyOutcome: string;
  checklist: string[];
}

export const SEVEN_STARS: SevenStarItem[] = [
  {
    number: 1,
    name: "Clarity",
    tagline: "Map every rupee to a real family milestone",
    whatItBuilds:
      "We organise scattered accounts, SIPs, FDs, and policies into one clear family picture before recommending a single change.",
    familyOutcome:
      "You see exactly what you own, where funds overlap, and which goals are on track.",
    checklist: [
      "Complete existing portfolio & overlap audit",
      "Clear timeline for every family goal",
      "Plain-English summary with zero jargon",
    ],
  },
  {
    number: 2,
    name: "Safety Net",
    tagline: "Protect your household cash flow first",
    whatItBuilds:
      "Before chasing returns, we size a dedicated liquid emergency reserve so unexpected expenses never force you to break long-term investments.",
    familyOutcome:
      "6 to 12 months of calm liquidity parked in accessible, low-volatility instruments.",
    checklist: [
      "Household monthly expense stress-test",
      "Dedicated emergency corpus separation",
      "Short-term goals kept safely out of equity",
    ],
  },
  {
    number: 3,
    name: "Shield",
    tagline: "Ring-fence your family against life's shocks",
    whatItBuilds:
      "We review pure term life cover and family health protection gaps so a medical or income shock never derails your children's future.",
    familyOutcome:
      "Right-sized protection separated cleanly from investment products.",
    checklist: [
      "Term cover adequacy check against liabilities",
      "Family floater & super top-up health review",
      "Nomination & basic estate hygiene check",
    ],
  },
  {
    number: 4,
    name: "Direction",
    tagline: "Match each goal to the right asset mix",
    whatItBuilds:
      "Education in 10 years, retirement in 20, and a home down payment in 3 each need a different risk profile and inflation assumption.",
    familyOutcome:
      "Every SIP has a named goal, target date, and realistic expected return.",
    checklist: [
      "Goal-specific inflation modelling (education, healthcare, lifestyle)",
      "Right equity-to-debt allocation per horizon",
      "No one-size-fits-all model portfolios",
    ],
  },
  {
    number: 5,
    name: "Discipline",
    tagline: "Stay steady when headlines turn noisy",
    whatItBuilds:
      "Most investor returns are lost to pausing SIPs in downturns or chasing last year's top fund. We act as your calm behavioural anchor.",
    familyOutcome:
      "Automated monthly investing paired with annual step-ups as income grows.",
    checklist: [
      "Structured SIP & annual step-up calendar",
      "Calm founder guidance during market corrections",
      "Evidence-based fund selection, never hot tips",
    ],
  },
  {
    number: 6,
    name: "Balance",
    tagline: "Rebalance systematically & stay tax-aware",
    whatItBuilds:
      "As markets move and goals draw closer, we gradually de-risk equity into safer debt and keep capital-gains tax efficiency in view.",
    familyOutcome:
      "Your gains are protected before you actually need to write the cheque.",
    checklist: [
      "Scheduled annual portfolio & asset-mix review",
      "Glide-path de-risking 2–3 years before a goal",
      "Tax-aware redemption & SWP planning",
    ],
  },
  {
    number: 7,
    name: "Continuity",
    tagline: "Built for families across generations & borders",
    whatItBuilds:
      "Whether your family lives in Hyderabad or across the UAE, UK, or Australia, we keep documentation, nominations, and transitions effortless.",
    familyOutcome:
      "A single trusted practice your spouse and children know and can call directly.",
    checklist: [
      "Direct access to Prakash & Darshini Shah",
      "Dedicated NRI NRE/NRO & DTAA coordination",
      "Clean records for smooth generational continuity",
    ],
  },
];

export interface VsComparisonItem {
  index: string;
  title: string;
  diyLabel: string;
  diyHeading: string;
  diyPoints: string[];
  shahLabel: string;
  shahHeading: string;
  shahPoints: string[];
}

export const VS_COMPARISONS: VsComparisonItem[] = [
  {
    index: "01",
    title: "Portfolio Overlap vs Goal Architecture",
    diyLabel: "Scattered DIY / Product-Led",
    diyHeading: "12+ funds bought on tips, bank calls, or star ratings",
    diyPoints: [
      "Hidden 60%+ stock overlap across similar large-cap and flexi-cap funds",
      "No clear link between a specific SIP and when your family needs the money",
      "Hard to tell whether your overall corpus is actually on track",
    ],
    shahLabel: "Shah Financial 7-Star Roadmap",
    shahHeading: "A focused, goal-linked portfolio with every rupee assigned",
    shahPoints: [
      "Clean fund count with intentional role for each category",
      "Every SIP mapped to a named milestone, inflation rate, and horizon",
      "Written 15-minute overlap & SIP gap snapshot before you decide",
    ],
  },
  {
    index: "02",
    title: "Market Noise vs Behavioural Discipline",
    diyLabel: "Scattered DIY / Product-Led",
    diyHeading: "Pausing SIPs in dips and chasing last year's winners",
    diyPoints: [
      "Emotional exits during corrections lock in avoidable losses",
      "Zero structured glide-path when a child's college fee is 2 years away",
      "Call-centre helplines when you actually need a calm conversation",
    ],
    shahLabel: "Shah Financial 7-Star Roadmap",
    shahHeading: "Calm founder-led reviews across every market cycle",
    shahPoints: [
      "Direct conversations with Prakash & Darshini Shah when markets wobble",
      "Scheduled rebalancing and pre-goal de-risking built in from day one",
      "Steady compounding habits that protect long-term family peace",
    ],
  },
  {
    index: "03",
    title: "Opaque Pitching vs Full AMFI Transparency",
    diyLabel: "Scattered DIY / Product-Led",
    diyHeading: "Confusing regular vs direct plans and pushy product targets",
    diyPoints: [
      "Unclear how your distributor or bank relationship manager is paid",
      "High-commission products pitched ahead of family liquidity needs",
      "Pressure to transact on the very first call",
    ],
    shahLabel: "Shah Financial 7-Star Roadmap",
    shahHeading: "Plain-English disclosure & zero-pressure second opinions",
    shahPoints: [
      "We clearly explain how AMFI regular-plan trail commission works",
      "If DIY direct plans suit you better, we tell you honestly on the call",
      "15-minute portfolio second opinion is free, with zero sales pitch",
    ],
  },
];

export interface VerifiedReviewCard {
  id: string;
  author: string;
  initials: string;
  stars: number;
  topic: string;
  quote: string;
  contextLabel: string;
}

export const GOOGLE_REVIEWS = {
  summaryLabel: "EXCELLENT",
  countLabel: "28 reviews on Google",
  ratingLabel: "5.0",
  rowOne: [
    {
      id: "r1-sundari",
      author: "Sundari Krishna",
      initials: "SK",
      stars: 5,
      topic: "Doorstep Senior Care",
      quote:
        "Service is excellent. As a Senior citizen, I could get my things done at the doorstep without stepping out of my house.",
      contextLabel: "Verified Google Review",
    },
    {
      id: "r1-rahul",
      author: "Rahul B",
      initials: "RB",
      stars: 5,
      topic: "Rapid Bond Resolution",
      quote:
        "I've contacted many agencies regarding cashing in my bonds. But none responded quickly and didn't solved my issue. And With my last hope, i found shah financial And they quickly responded to my issue and even solved my issue within 2-3 days. And they are so responsive towards their clients. They shared day to day updates on my bonds. They solved my issue where i struggled for more than one month. I'm very thankful to SHAH FINANCIAL.",
      contextLabel: "Verified Google Review",
    },
    {
      id: "r1-srinivasan",
      author: "Srinivasan Parandaman",
      initials: "SP",
      stars: 5,
      topic: "Trusted Founder Guidance",
      quote:
        "Mr. Prakash is an Amazing person, very helpful, kind and professional. I highly recommend Shah Financial services managed by Mr. Prakash.",
      contextLabel: "Verified Google Review",
    },
  ] as VerifiedReviewCard[],
  rowTwo: [
    {
      id: "r2-srinivasan",
      author: "Srinivasan Parandaman",
      initials: "SP",
      stars: 5,
      topic: "Trusted Founder Guidance",
      quote:
        "Mr. Prakash is an Amazing person, very helpful, kind and professional. I highly recommend Shah Financial services managed by Mr. Prakash.",
      contextLabel: "Verified Google Review",
    },
    {
      id: "r2-sundari",
      author: "Sundari Krishna",
      initials: "SK",
      stars: 5,
      topic: "Doorstep Senior Care",
      quote:
        "Service is excellent. As a Senior citizen, I could get my things done at the doorstep without stepping out of my house.",
      contextLabel: "Verified Google Review",
    },
    {
      id: "r2-rahul",
      author: "Rahul B",
      initials: "RB",
      stars: 5,
      topic: "Rapid Bond Resolution",
      quote:
        "I've contacted many agencies regarding cashing in my bonds. But none responded quickly and didn't solved my issue. And With my last hope, i found shah financial And they quickly responded to my issue and even solved my issue within 2-3 days. And they are so responsive towards their clients. They shared day to day updates on my bonds. They solved my issue where i struggled for more than one month. I'm very thankful to SHAH FINANCIAL.",
      contextLabel: "Verified Google Review",
    },
  ] as VerifiedReviewCard[],
} as const;

export const NRI_PAIN_POINTS = [
  { label: "DTAA & double taxation?", tilt: "-rotate-2" },
  { label: "NRE / NRO clarity", tilt: "rotate-1" },
  { label: "Repatriation paperwork", tilt: "-rotate-1" },
  { label: "Time-zone friendly calls", tilt: "rotate-2" },
] as const;

export interface NriCorridor {
  id: string;
  pill: string;
  country: string;
  cities: string;
  focus: string;
  accent: string;
  detail: string;
}

export const NRI_CORRIDORS: NriCorridor[] = [
  {
    id: "uae",
    pill: "UAE · Dubai & Abu Dhabi",
    country: "United Arab Emirates",
    cities: "Dubai · Abu Dhabi · Sharjah",
    focus: "Tax-efficient NRE SIPs & India return planning",
    accent: "from-[#0F2942] via-[#123A5A] to-[#0F4C3A]",
    detail: "Dirham-to-INR goal mapping with smooth NRE/NRO compliance and Gulf-friendly evening slots.",
  },
  {
    id: "uk",
    pill: "UK · London & Manchester",
    country: "United Kingdom",
    cities: "London · Manchester · Birmingham",
    focus: "Cross-border family goals & parents' India portfolio",
    accent: "from-[#122645] via-[#1A3B63] to-[#1E4B45]",
    detail: "Structured UK-India portfolio reviews, DTAA coordination with your CA, and clear documentation.",
  },
  {
    id: "au",
    pill: "Australia · Sydney & Melbourne",
    country: "Australia",
    cities: "Sydney · Melbourne · Brisbane",
    focus: "Long-term India growth & repatriation clarity",
    accent: "from-[#0E2A3B] via-[#154254] to-[#0F4C3A]",
    detail: "Clean KYC updates, folio consolidation, and morning IST / afternoon AEST review calls.",
  },
  {
    id: "in",
    pill: "India · Hyderabad HQ",
    country: "India",
    cities: "Begumpet · Jubilee Hills · Pan-India",
    focus: "In-person & video family wealth reviews",
    accent: "from-[#0F2942] via-[#10384C] to-[#14533C]",
    detail: "Our Begumpet headquarters supporting local families and NRI parents right on the ground in India.",
  },
];

export const FIFTEEN_MIN_DELIVERABLES = [
  {
    name: "Fund Overlap Check",
    detail: "Spot duplicate holdings and unnecessary scheme clutter across your existing mutual funds.",
  },
  {
    name: "Goal-to-SIP Gap Snapshot",
    detail: "See clearly whether your current monthly SIPs match your real family timelines and inflation.",
  },
  {
    name: "Regular vs Direct Clarity",
    detail: "An honest look at whether guided AMFI distribution or DIY direct investing fits you better.",
  },
] as const;

export const TRANSPARENCY_POINTS = [
  {
    title: "AMFI-Registered Distributor",
    detail:
      "We operate as AMFI-registered mutual fund distributors (ARN-158495 & ARN-118122) and APMI-registered PMS distributors (APRN-00393) — never pretending to be a SEBI-registered fee-only RIA.",
  },
  {
    title: "How We Are Paid",
    detail:
      "When you invest in regular mutual fund plans through us, the Asset Management Company pays us a disclosed trail commission. You pay no separate advisory invoice to us.",
  },
  {
    title: "Honest Fit First",
    detail:
      "Direct plans carry lower expense ratios without distributor guidance. If you enjoy researching, rebalancing, and staying disciplined solo, we will gladly tell you so.",
  },
] as const;

export interface LifeGoalPreset {
  id: string;
  label: string;
  shortLabel: string;
  defaultCost: number;
  minCost: number;
  maxCost: number;
  stepCost: number;
  defaultYears: number;
  minYears: number;
  maxYears: number;
  defaultInflation: number;
  defaultReturn: number;
}

export const LIFE_GOAL_PRESETS: LifeGoalPreset[] = [
  {
    id: "retirement",
    label: "Plan Your Retirement",
    shortLabel: "Retirement",
    defaultCost: 30000000,
    minCost: 5000000,
    maxCost: 150000000,
    stepCost: 500000,
    defaultYears: 18,
    minYears: 5,
    maxYears: 35,
    defaultInflation: 6,
    defaultReturn: 12,
  },
  {
    id: "education",
    label: "Child's Higher Education",
    shortLabel: "Child Education",
    defaultCost: 3500000,
    minCost: 500000,
    maxCost: 25000000,
    stepCost: 100000,
    defaultYears: 12,
    minYears: 3,
    maxYears: 22,
    defaultInflation: 10,
    defaultReturn: 12,
  },
  {
    id: "marriage",
    label: "Child's Marriage",
    shortLabel: "Child Marriage",
    defaultCost: 2500000,
    minCost: 500000,
    maxCost: 20000000,
    stepCost: 100000,
    defaultYears: 15,
    minYears: 3,
    maxYears: 25,
    defaultInflation: 8,
    defaultReturn: 12,
  },
  {
    id: "other",
    label: "Your Other Goal",
    shortLabel: "Other Goal",
    defaultCost: 5000000,
    minCost: 300000,
    maxCost: 50000000,
    stepCost: 100000,
    defaultYears: 8,
    minYears: 2,
    maxYears: 25,
    defaultInflation: 7,
    defaultReturn: 11,
  },
];

export interface AttachedPlannerNote {
  tool: string;
  summary: string;
}

export interface ChatFaq {
  chip: string;
  answer: string;
  whatsappContext: string;
}

export const CHATBOT_FAQS: ChatFaq[] = [
  {
    chip: "What happens in the 15-min call?",
    answer:
      "You speak directly with Prakash or Darshini Shah's team. We review your current holdings for overlap, check your goal-to-SIP gap, and give you honest clarity on regular vs direct plans — with zero sales pressure.",
    whatsappContext: "Hello Shah Financial, I would like to book the Free 15-Minute Portfolio Second Opinion.",
  },
  {
    chip: "How is Shah Financial paid?",
    answer:
      "We are AMFI-registered mutual fund distributors (ARN-158495 & ARN-118122). We earn disclosed trail commissions from mutual fund houses on regular plans you choose to hold with us — no hidden fees.",
    whatsappContext: "Hello Shah Financial, could you share more details on how your distribution model works?",
  },
  {
    chip: "Do you work with NRIs?",
    answer:
      "Yes — we regularly support NRI families in the UAE, UK, Australia, and beyond with NRE/NRO mutual fund investing, KYC compliance, and coordination with your CA on DTAA.",
    whatsappContext: "Hello Shah Financial NRI Desk, I am an NRI looking for help with my India mutual fund portfolio.",
  },
  {
    chip: "Minimum SIP to start?",
    answer:
      "There is no rigid barrier to a conversation. Whether you are starting a disciplined monthly SIP or reviewing an existing multi-lakh or multi-crore family portfolio, we are happy to help.",
    whatsappContext: "Hello Shah Financial, I would like to discuss starting or reviewing my monthly SIPs.",
  },
];

export const DISCLAIMERS = {
  mutualFundRisk:
    "Mutual Fund investments are subject to market risks, read all scheme related documents carefully. Past performance is not indicative of future returns. All calculator outputs on this website are purely illustrative based on user-selected assumptions and do not constitute assured returns or investment advice.",
  distributorNotice:
    "Shah Financial is an AMFI-Registered Mutual Fund Distributor (Prakash Anil Shah: ARN-158495, EUIN E014135; Darshini Prakash Shah: ARN-118122, EUIN E179746) and APMI-Registered PMS Distributor (APRN-00393). We are not a SEBI-registered Investment Adviser (RIA). Regular plans carry a higher expense ratio than direct plans due to distributor trail commission.",
} as const;
