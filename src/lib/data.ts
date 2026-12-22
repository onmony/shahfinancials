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
  myappzFormId: "70647b04-2219-412e-868d-4cdb1c492baf",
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

export const GOOGLE_REVIEWS = {
  summaryLabel: "EXCELLENT",
  countLabel: "Based on 28 reviews on Google",
  items: [
    {
      author: "Sundari Krishna",
      stars: 5,
      quote:
        "Service is excellent. As a Senior citizen, I could get my things done at the doorstep without stepping out of my house.",
    },
    {
      author: "Rahul B",
      stars: 5,
      quote:
        "I've contacted many agencies regarding cashing in my bonds. But none responded quickly and didn't solved my issue. And With my last hope, i found shah financial And they quickly responded to my issue and even solved my issue within 2-3 days. And they are so responsive towards their clients. They shared day to day updates on my bonds. They solved my issue where i struggled for more than one month. I'm very thankful to SHAH FINANCIAL.",
    },
    {
      author: "Srinivasan Parandaman",
      stars: 5,
      quote:
        "Mr. Prakash is an Amazing person, very helpful, kind and professional. I highly recommend Shah Financial services managed by Mr. Prakash.",
    },
  ],
} as const;

export interface GoalPreset {
  id: string;
  label: string;
  subtitle: string;
  defaultCost: number;
  minCost: number;
  maxCost: number;
  stepCost: number;
  defaultYears: number;
  minYears: number;
  maxYears: number;
  defaultInflation: number;
}

export const GOAL_PRESETS: GoalPreset[] = [
  {
    id: "education",
    label: "Child's Higher Education",
    subtitle: "Undergraduate or postgraduate degree in India or abroad",
    defaultCost: 2500000,
    minCost: 500000,
    maxCost: 15000000,
    stepCost: 100000,
    defaultYears: 12,
    minYears: 3,
    maxYears: 22,
    defaultInflation: 10,
  },
  {
    id: "retirement",
    label: "Family Retirement",
    subtitle: "Financial independence corpus to replace monthly household income",
    defaultCost: 20000000,
    minCost: 5000000,
    maxCost: 100000000,
    stepCost: 500000,
    defaultYears: 18,
    minYears: 5,
    maxYears: 30,
    defaultInflation: 6,
  },
  {
    id: "marriage",
    label: "Child's Marriage",
    subtitle: "Planned family milestone without breaking long-term compounding",
    defaultCost: 2000000,
    minCost: 500000,
    maxCost: 10000000,
    stepCost: 100000,
    defaultYears: 15,
    minYears: 4,
    maxYears: 25,
    defaultInflation: 7,
  },
  {
    id: "wealth",
    label: "Home or Freedom Corpus",
    subtitle: "Property down-payment or long-term family reserve",
    defaultCost: 5000000,
    minCost: 1000000,
    maxCost: 30000000,
    stepCost: 250000,
    defaultYears: 8,
    minYears: 3,
    maxYears: 20,
    defaultInflation: 6,
  },
];

export const READINESS_QUESTIONS = [
  {
    id: "emergency",
    question: "If household income paused for 6 months, is your emergency reserve separate from long-term investments?",
    options: [
      { label: "Yes, 6+ months in liquid reserves", score: 20 },
      { label: "Partially (2-5 months)", score: 10 },
      { label: "Not yet structured", score: 0 },
    ],
  },
  {
    id: "protection",
    question: "Are your term life and family health insurance policies reviewed independently of investment plans?",
    options: [
      { label: "Yes, pure term & adequate health cover", score: 20 },
      { label: "We have policies, unsure if cover is enough", score: 10 },
      { label: "Relying mostly on employer cover or mixed plans", score: 0 },
    ],
  },
  {
    id: "goals",
    question: "Is every SIP you run mapped to a specific family goal, target year, and inflation estimate?",
    options: [
      { label: "Yes, every SIP has a written goal & year", score: 20 },
      { label: "Some goals are clear, SIPs are ad-hoc", score: 10 },
      { label: "Investing whenever surplus is left", score: 0 },
    ],
  },
  {
    id: "overlap",
    question: "Do you know whether your existing mutual funds overlap heavily or carry underperforming legacy schemes?",
    options: [
      { label: "Reviewed within the last 12 months", score: 20 },
      { label: "Have 6+ funds bought over time, rarely checked", score: 10 },
      { label: "Never had a consolidated portfolio review", score: 0 },
    ],
  },
  {
    id: "discipline",
    question: "During a 15-20% market correction, do you have a written rebalancing rule and someone to talk to before acting?",
    options: [
      { label: "Yes, clear asset allocation & review process", score: 20 },
      { label: "I try to stay calm, though market noise worries me", score: 10 },
      { label: "I usually pause SIPs or switch to recent toppers", score: 0 },
    ],
  },
] as const;

export const SEVEN_EVENTS = [
  { step: "01", title: "Cash-Flow & Liability Clarity", desc: "Map household income, fixed commitments, and true investible monthly surplus." },
  { step: "02", title: "Emergency & Liquidity Buffer", desc: "Ring-fence 6 months of expenses so family goals are never interrupted during shocks." },
  { step: "03", title: "Pure Risk Protection", desc: "Audit term life and health insurance (including room-rent and sub-limit traps) before scaling risk." },
  { step: "04", title: "Goal Quantification", desc: "Attach inflation-adjusted rupee targets and exact target years to education, retirement, and milestones." },
  { step: "05", title: "Asset Allocation & Consolidation", desc: "Eliminate fund overlap and match equity/debt mix to each goal's horizon, not recent headlines." },
  { step: "06", title: "Tax, Nomination & Estate Hygiene", desc: "Verify nominations, joint holding structure, NRE/NRO compliance, and tax-aware withdrawals." },
  { step: "07", title: "Behavioural Reviews & Rebalancing", desc: "Scheduled annual check-ins and calm guidance during volatility so compounding stays uninterrupted." },
] as const;

export const FIRST_60_DAYS = [
  {
    phase: "Weeks 1-2",
    title: "Discovery & Portfolio Second Opinion",
    deliverable: "15-minute clarity call + consolidated review of existing mutual funds, overlap, and protection gaps.",
  },
  {
    phase: "Weeks 3-4",
    title: "Written Family Goal Plan",
    deliverable: "Inflation-adjusted Goal Report showing target corpus, monthly SIP gap, and asset allocation per goal.",
  },
  {
    phase: "Weeks 5-6",
    title: "Clean Execution & KYC Setup",
    deliverable: "Paperless onboarding (resident or NRI), SIP alignment, and phased cleanup of scattered holdings.",
  },
  {
    phase: "Weeks 7-8 & Ongoing",
    title: "Review Rhythm & Guardrails",
    deliverable: "Consolidated family view, annual rebalancing calendar, and direct human access whenever life changes.",
  },
] as const;

export interface ChatFaq {
  id: string;
  chip: string;
  answer: string;
  whatsappContext: string;
}

export const CHATBOT_FAQS: ChatFaq[] = [
  {
    id: "goal-studio",
    chip: "What is Goal Studio?",
    answer:
      "Goal Studio is our self-serve planning tool right on this page. Pick 1 to 3 family goals (education, retirement, marriage, or home), adjust today's cost and target years, and see your inflation-adjusted corpus and monthly SIP gap instantly with every assumption shown openly.",
    whatsappContext: "I have a question about Goal Studio and planning my family goals.",
  },
  {
    id: "how-paid",
    chip: "How are you paid?",
    answer:
      "Shah Financial is an AMFI-registered Mutual Fund Distributor (ARN-158495 / ARN-118122). We do not charge clients an upfront advisory fee for mutual fund distribution. Instead, we earn trail commissions from AMCs on Regular plans, disclosed transparently at shahfin.com/disclosure/.",
    whatsappContext: "I would like to understand how Shah Financial is paid and Regular vs Direct plans.",
  },
  {
    id: "regular-direct",
    chip: "Regular vs Direct plans?",
    answer:
      "Direct plans have a lower expense ratio because you handle fund selection, overlap checks, tax-aware rebalancing, and behavioural discipline yourself. Regular plans include ongoing distributor trail commission, which pays for our goal planning, portfolio reviews, and human hand-holding through market cycles.",
    whatsappContext: "I want to discuss whether Regular plans with ongoing hand-holding suit my family.",
  },
  {
    id: "nri",
    chip: "Do you serve NRIs?",
    answer:
      "Yes. We work with NRI families across the UAE, UK, Australia, and other regions, helping structure NRE/NRO mutual fund investments, KYC updates, goal-based India corpus planning, and repatriation clarity.",
    whatsappContext: "I am an NRI and would like help with NRE/NRO mutual fund goal planning.",
  },
  {
    id: "documents",
    chip: "Documents needed?",
    answer:
      "For a 15-minute Portfolio Second Opinion, all you need is your Consolidated Account Statement (CAS) or a rough list of existing SIPs and goals. For onboarding later, standard KYC requires PAN, Aadhaar or address proof, and a cancelled cheque (plus passport, overseas address proof, and NRE/NRO bank details for NRIs).",
    whatsappContext: "Please share the checklist of documents needed for a Portfolio Second Opinion.",
  },
  {
    id: "second-opinion",
    chip: "Book a Second Opinion",
    answer:
      "Use the short 15-Minute Portfolio Second Opinion form on this page or tap 'Talk to a person' below. There is no obligation, no stock-tip pitch, and you will receive clear observations on overlap, goal alignment, and protection.",
    whatsappContext: "I would like to book a Free 15-Minute Portfolio Second Opinion.",
  },
  {
    id: "office",
    chip: "Office location & contact",
    answer:
      "Our office is at Durga Towers, Begumpet, Hyderabad 500016. You can call or WhatsApp us on +91 98492 80280 or email contact@shahfin.com. We also meet Indian and NRI families over video calls.",
    whatsappContext: "Hello Shah Financial, I would like to connect with your Hyderabad office.",
  },
];

export const DISCLAIMERS = {
  mutualFund:
    "Mutual Fund investments are subject to market risks, read all scheme related documents carefully.",
  illustrative:
    "All calculators and Goal Studio figures are strictly illustrative based on user-selected assumptions and standard compounding formulas. They do not guarantee future returns or constitute investment advice.",
  distributor:
    "Shah Financial is an AMFI-registered Mutual Fund Distributor (Prakash Anil Shah: ARN-158495, EUIN E014135; Darshini Prakash Shah: ARN-118122, EUIN E179746) and PMS Distributor (APRN-00393). Regular mutual fund plans carry trail commission paid by Asset Management Companies (AMCs), detailed in our Commission Disclosure. Insurance is the subject matter of solicitation.",
} as const;
