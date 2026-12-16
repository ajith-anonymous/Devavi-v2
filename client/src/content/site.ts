// Single source of truth for Devavi Media site copy.
export const BOOK_CALL_URL = 'https://calendly.com/hello-devavimedia/30min';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/devavimedia';
export const INSTAGRAM_URL = 'https://www.instagram.com/devavimedia/';
export const EMAIL = 'hello@devavimedia.com';
export const LOCATION = 'Gurugram, India';

export const clientLogos = [
  { name: 'Le Crec', src: '/client-lecrec.png', ink: 'light' as const, alt: '/client-lecrec-alt.png' },
  { name: 'Goat Life', src: '/client-goatlife.png', ink: 'light' as const, alt: '/client-goatlife-alt.png' },
  { name: 'Ekatra', src: '/client-ekatra.png', ink: 'dark' as const, alt: '/client-ekatra-alt.png' },
  { name: 'Aquave', src: '/client-aquave.png', ink: 'light' as const, alt: '/client-aquave-alt.png' },
  { name: 'A Toddler Thing', src: '/client-toddlerthing.png' },
  { name: 'Suvaa', src: '/client-suvaa.png' },
  { name: 'Fix My Curls', src: '/client-fixmycurls.png', ink: 'dark' as const, alt: '/client-fixmycurls-alt.png' },
  { name: 'Born Plus', src: '/client-bornplus.png' },
  { name: 'Angel & Rocket', src: '/client-angelrocket.png' },
  { name: 'Koyozo', src: '/client-koyozo.png', ink: 'dark' as const, alt: '/client-koyozo-alt.png' },
  { name: 'Notice', src: '/client-notice.png', ink: 'dark' as const, alt: '/client-notice-alt.png' },
  { name: 'So/Facet', src: '/client-sofacet.png', ink: 'light' as const, alt: '/client-sofacet-alt.png' },
  { name: 'Amarel', src: '/client-amarel.png', ink: 'dark' as const, alt: '/client-amarel-alt.png' },
  { name: 'Zamana', src: '/client-zamana.png', ink: 'light' as const, alt: '/client-zamana-alt.png' },
  { name: 'Foramour', src: '/client-foramour.png', ink: 'dark' as const, alt: '/client-foramour-alt.png' },
  { name: 'Anyway', src: '/client-anyway.png', ink: 'dark' as const, alt: '/client-anyway-alt.png' },
  { name: 'allthings', src: '/client-allthings.png' },
  { name: 'Almost Stone', src: '/client-almoststone.png', ink: 'light' as const, alt: '/client-almoststone-alt.png' },
  { name: 'Amraasa', src: '/client-amraasa.png', ink: 'light' as const, alt: '/client-amraasa-alt.png' },
];

export const tickerItems = [
  'Meta Ads',
  'Google Ads',
  'Performance Strategy',
  'Creative Strategy',
  'Analytics & Tracking',
  'Growth Optimisation',
  'Full-funnel Growth',
];

export const painPoints = [
  'CAC climbing every month',
  'ROAS that swings week to week',
  'Budget leaking to the wrong people',
  'Traffic that doesn’t convert',
  'Ads that burn out in a week',
  'Campaigns with no plan behind them',
  'Clicks from people who’ll never buy',
  'Scaling that eats your margin',
  'Decisions made without data',
];

export type Service = {
  id: string;
  no: string;
  title: string;
  short: string;
  body: string;
  tags: string[];
  icon: 'meta' | 'google' | 'strategy' | 'creative' | 'analytics' | 'growth';
};

export const services: Service[] = [
  {
    id: 'meta',
    no: '01',
    title: 'Meta Ads',
    short: 'Stop the scroll. Start the sale.',
    body: 'Facebook and Instagram ads management, from prospecting to retargeting, built to scale profitable campaigns, not cheap clicks.',
    tags: ['Prospecting', 'Retargeting', 'Scaling'],
    icon: 'meta',
  },
  {
    id: 'google',
    no: '02',
    title: 'Google Ads',
    short: 'Found the moment they search.',
    body: 'Search, Shopping and Performance Max campaigns that capture high-intent buyers already looking for what you sell.',
    tags: ['Search', 'Shopping', 'PMax'],
    icon: 'google',
  },
  {
    id: 'strategy',
    no: '03',
    title: 'Performance Strategy',
    short: 'Every rupee has a job.',
    body: 'A growth roadmap built on your margins, CAC and customer, so budget goes where it can pay back.',
    tags: ['Roadmaps', 'Unit economics', 'Forecasting'],
    icon: 'strategy',
  },
  {
    id: 'creative',
    no: '04',
    title: 'Creative Strategy',
    short: 'Creative that earns its keep.',
    body: 'Angles, hooks and ad creatives shaped by performance data. We find what stops your customer scrolling, then put budget behind it.',
    tags: ['Angles', 'Hooks', 'Testing'],
    icon: 'creative',
  },
  {
    id: 'analytics',
    no: '05',
    title: 'Analytics & Tracking',
    short: 'Numbers you can bank on.',
    body: 'Meta pixel, Conversions API and attribution set up properly, so the numbers in your dashboard match the money in your bank.',
    tags: ['Pixel & CAPI', 'Attribution', 'Dashboards'],
    icon: 'analytics',
  },
  {
    id: 'growth',
    no: '06',
    title: 'Growth Optimisation',
    short: 'Small wins. Compound interest.',
    body: 'Ongoing A/B tests and conversion rate optimisation. Small wins, stacked week after week, turn into big outcomes.',
    tags: ['Experiments', 'CRO', 'Iteration'],
    icon: 'growth',
  },
];

export const processSteps = [
  {
    no: '01',
    title: 'Discover',
    lead: '30-minute discovery call',
    body: 'We learn your business, existing campaigns, customer journey and goals in one focused conversation, and check that we are the right fit.',
    meta: 'Week 0',
  },
  {
    no: '02',
    title: 'Audit',
    lead: 'Deep account audit',
    body: 'A detailed review of ad accounts, tracking, creatives and conversion flows, followed by clear priorities on what to fix first.',
    meta: 'Week 1',
  },
  {
    no: '03',
    title: 'Strategise',
    lead: 'Tailored growth roadmap',
    body: 'A strategy and execution roadmap built around your economics. We move forward only when both sides are confident in the plan.',
    meta: 'Week 2',
  },
  {
    no: '04',
    title: 'Execute',
    lead: 'Launch, test, monitor',
    body: 'Onboarding wraps within two weeks. Month 1 sets up infrastructure and early optimisations; months 2–3 focus on measurable gains.',
    meta: 'Month 1–3',
  },
  {
    no: '05',
    title: 'Scale',
    lead: 'Compounding growth',
    body: 'From month 4 we double down on what is winning and keep improving: more budget behind proven systems, never blind spend.',
    meta: 'Month 4+',
  },
];

export type CaseStudy = {
  slug: string;
  brand: string;
  industry: string;
  channels: string[];
  headline: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  stat?: { value: string; label: string };
  metrics?: { label: string; value: string }[];
  quote?: { text: string; author: string; role: string };
  featured?: boolean;
  hue: number; // used for card art, stays within the violet family
  logo?: string;
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'lecrec',
    brand: 'Le Crec',
    industry: "Women's watches",
    channels: ['Meta Ads'],
    headline: 'Launching a watch label to a founder-reported 18X ROAS.',
    summary: '18X ROAS reported by the brand founder on a first-ever launch.',
    challenge:
      'Launch a brand-new women’s watch label with zero historical ad data, and make a limited first budget count.',
    approach:
      'Months of shared context from an earlier partnership meant the plan was built before a single ad went live: a focused Meta launch, sharp creative direction and tight feedback loops with the founder.',
    outcome:
      '₹1.8L in Meta spend drove a reported ₹31L in revenue. The founder publicly reported 18X ROAS (≈17.2x on our own calculation).',
    stat: { value: '18X', label: 'ROAS reported by founder' },
    metrics: [
      { label: 'Meta ad spend', value: '₹1.8L' },
      { label: 'Reported revenue', value: '₹31L' },
      { label: 'Calculated ROAS', value: '≈17.2x' },
    ],
    quote: {
      text: 'I thought I understood performance marketing. Turns out I’d never seen it done like this.',
      author: 'Lakshya Jain',
      role: 'Founder, Le Crec',
    },
    featured: true,
    hue: 265,
    note: 'Campaign figures as publicly reported by the founder; not audited financial results.',
  },
  {
    slug: 'goat-life',
    brand: 'GOAT Life',
    industry: 'Nutrition & wellness',
    channels: ['Google Ads', 'Meta Ads'],
    headline: 'Building paid acquisition from zero.',
    summary: 'Paid acquisition built from zero, structure, tracking and creative.',
    challenge: 'The brand was new to online and needed a partner to build paid acquisition from scratch.',
    approach:
      'We built GOAT Life’s Google and Meta presence from zero (account structure, tracking and creative direction) with an execution-first rhythm agreed in the very first meeting.',
    outcome: 'A long-running partnership that began in early 2025 and keeps growing.',
    stat: { value: '0 → 1', label: 'Paid presence built from scratch' },
    quote: {
      text: 'Getting Swastik and Anushka onboard was one of the earliest and best decisions we made at Goat Life. Execution first, everything else later.',
      author: 'Yash Kalra',
      role: 'Founder, Goat Life',
    },
    hue: 250,
    logo: '/client-goatlife.png',
  },
  {
    slug: 'a-toddler-thing',
    brand: 'A Toddler Thing',
    industry: "Children's products",
    channels: ['Google Ads'],
    headline: 'Google Ads with the reasoning on the table.',
    summary: 'Realistic, budget-aware Google strategy the founders actually understand.',
    challenge:
      'Make Google Ads work harder within a defined budget while keeping the founding team close to the reasoning behind every campaign.',
    approach: 'Google Ads consulting and strategy built on realistic, feasible plans aligned with objectives and budget.',
    outcome: 'The founder reports real-time improvements in performance.',
    stat: { value: 'Real-time', label: 'Performance improvements' },
    quote: {
      text: 'What stands out is how she ensures we understand the context behind each campaign. We’ve been able to see real-time improvements.',
      author: 'Ashwanth Suresh Babu',
      role: 'Founder, A Toddler Thing',
    },
    hue: 280,
    logo: '/client-toddlerthing.png',
  },
  {
    slug: 'ekatra',
    brand: 'Ekatra',
    industry: 'Fashion & lifestyle',
    channels: ['Meta Ads', 'Google Ads'],
    headline: 'From stagnant ROAS to consistent growth.',
    summary: 'A plateaued account rebuilt into predictable, measurable growth.',
    challenge: 'ROAS had plateaued and growth had become hard to predict.',
    approach:
      'Rebuilt consistency through disciplined account structure, real ownership of outcomes and a long-term brand-building view.',
    outcome: 'A clear shift from stagnant ROAS to consistent, measurable growth.',
    stat: { value: 'Stagnant → Steady', label: 'ROAS trajectory' },
    quote: {
      text: 'It feels less like an agency and more like an extended growth team.',
      author: 'Aishwarya Jhawar',
      role: 'Founder, Ekatra',
    },
    hue: 258,
    logo: '/client-ekatra.png',
  },
  {
    slug: 'aquave',
    brand: 'Aquave',
    industry: 'Marine skincare',
    channels: ['Meta Ads'],
    headline: 'Rebuilding trust in paid ads after five agencies.',
    summary: 'Rebuilding trust in paid marketing after several agencies.',
    challenge: 'Aquave had already worked with several agencies with little to show for it, so trust in paid marketing was low.',
    approach:
      'Disciplined execution and transparent reasoning. Even through a slow first month the brief stayed consistent and the strategy was given room to work, with no panic pivots.',
    outcome: 'A partnership that shows what a healthy client–agency relationship looks like.',
    stat: { value: 'Trust', label: 'Rebuilt after 5 agencies' },
    hue: 272,
  },
];

export const testimonials = [
  {
    quote:
      'I genuinely think getting Swastik and Anushka onboard was one of the earliest and best decisions we made at Goat Life. The reason it worked from day one is because we were aligned in how we think: execution first, everything else later.',
    author: 'Yash Kalra',
    role: 'Founder',
    company: 'Goat Life',
    logo: '/client-goatlife.png',
  },
  {
    quote:
      'Working with Devavi has been one of the best decisions for Ekatra. We’ve seen a clear shift from stagnant ROAS to consistent, measurable growth. It feels less like an agency and more like an extended growth team.',
    author: 'Aishwarya Jhawar',
    role: 'Founder',
    company: 'Ekatra',
    logo: '/client-ekatra.png',
  },
  {
    quote:
      'We partnered with Devavi to scale our sales through paid media, and their expertise has been evident from day one. We’ve seen a clear uptick in sales. Sundar aur suvidha waali partnership hai yeh.',
    author: 'Chhaya Dabas',
    role: 'Founder',
    company: 'Suvaa',
    logo: '/client-suvaa.png',
  },
  {
    quote:
      'It’s been great working with Anushka on Google Ads. She brings clarity in planning and consistently delivers realistic, feasible strategies aligned with our objectives and budget.',
    author: 'Ashwanth Suresh Babu',
    role: 'Founder',
    company: 'A Toddler Thing',
    logo: '/client-toddlerthing.png',
  },
  {
    quote:
      'The team at Devavi Media is highly competent and agile. They delivered solutions to our business challenges and helped us extract maximum value from our digital campaigns.',
    author: 'Durba Mandal',
    role: 'Head of Marketing',
    company: 'Bioveda',
  },
  {
    quote:
      'The warmth, focus and humour you bring make every interaction memorable. Truly appreciate the way you approach things with clarity and intent. Onwards and upwards!',
    author: 'Jayant Shah',
    role: 'Head of Business',
    company: 'Fix My Curls',
    logo: '/client-fixmycurls.png',
  },
];

export const principles = [
  { no: '01', title: 'Strategy before spend', body: 'Advertising without a clear strategy is just expensive experimentation.' },
  { no: '02', title: 'Ownership over execution', body: 'We act like it’s our own budget. Accountability is the default.' },
  { no: '03', title: 'Transparency, always', body: 'You’ll know what’s happening, why, and exactly where the money goes.' },
  { no: '04', title: 'Built around your business', body: 'No generic playbooks. Your brand, customer and goals come first.' },
  { no: '05', title: 'Long-term thinking', body: 'We build systems for sustainable growth, not one-off spikes.' },
];

export const aiCapabilities = [
  { title: 'Research', body: 'AI-assisted audience, competitor and review mining to find angles faster.' },
  { title: 'Creative testing', body: 'Rapid hook and copy variants so more ideas reach the market, sooner.' },
  { title: 'Anomaly alerts', body: 'Automated monitoring flags CPA spikes and spend leaks before they hurt.' },
  { title: 'Reporting', body: 'Clean dashboards connecting ad spend to real business revenue.' },
];

export const founders = [
  {
    name: 'Swastik Dubey',
    role: 'Co-founder',
    initials: 'SD',
    bio: 'Leads client relationships, business development and agency operations. Previously in operations, community and client-facing roles at WeWork India, with earlier stints at enguru and PaperTrue.',
    skills: ['Client relationships', 'Business development', 'Agency operations'],
    linkedin: 'https://www.linkedin.com/in/swastik-dubey-948604169',
  },
  {
    name: 'Anushka Sirohi',
    role: 'Co-founder',
    initials: 'AS',
    bio: 'Leads performance marketing: Google Ads, campaign strategy and optimisation. Known for explaining the “why” behind every decision. Previously led performance marketing teams at AdYogi.',
    skills: ['Performance marketing', 'Google Ads', 'Client education'],
    linkedin: 'https://www.linkedin.com/in/anushka-sirohi',
  },
];

export const team = [
  { name: 'Saumitra Kalhans', role: 'Devavi Media', initials: 'SK' },
  { name: 'Pranav Kamat', role: 'Devavi Media', initials: 'PK' },
  { name: 'Aditya Singh Jhala', role: 'Associate, Performance Marketing', initials: 'AJ' },
  { name: 'Rajdeep Kalita', role: 'Devavi Media', initials: 'RK' },
];

export const faqs = [
  {
    q: 'What does Devavi Media do?',
    a: 'We are a performance marketing partner for startups, D2C and consumer brands. We plan, run and optimise paid acquisition, mainly on Meta and Google, plus the strategy, creative direction and measurement behind it.',
  },
  {
    q: 'Which platforms do you specialise in?',
    a: 'Meta (Facebook & Instagram) and Google (Search, Shopping and Performance Max). Going deep on two platforms is how we get results instead of spreading thin.',
  },
  {
    q: 'Do you work with early-stage startups?',
    a: 'Yes. Several partners, like Le Crec and GOAT Life, came to us at launch. What matters most is that the product and operations are ready to handle growth.',
  },
  {
    q: 'Do you work with established D2C brands?',
    a: 'Absolutely. For established brands we usually start with a deep audit to find plateaus, wasted spend and creative fatigue, then rebuild for consistent scale.',
  },
  {
    q: 'How do you measure campaign success?',
    a: 'Against business outcomes such as revenue, ROAS, CAC and contribution margin, not vanity metrics. We set up tracking first so the numbers can be trusted.',
  },
  {
    q: 'How does onboarding work?',
    a: 'Discovery call → audit → strategy → partnership decision. Once we agree, onboarding is complete within two weeks.',
  },
  {
    q: 'How long does it take to see results?',
    a: 'Month 1 sets up infrastructure and early optimisations. Months 2–3 usually bring measurable improvements, and from month 4 the focus shifts to scaling.',
  },
  {
    q: 'What makes Devavi different?',
    a: 'Co-founder-led accounts, a deliberately limited client roster, and full transparency: you always understand the reasoning behind every decision, so you never have to read between the lines.',
  },
  {
    q: 'Do you guarantee results?',
    a: 'No honest agency can guarantee ROAS; platforms and markets move. What we do guarantee is clear reasoning, disciplined testing and reporting you can check.',
  },
  {
    q: 'What ad budget do I need to work with you?',
    a: 'It depends on your category, margins and goals. On the strategy call we look at your numbers and tell you honestly whether paid ads make sense at your budget, and what to expect from it.',
  },
  {
    q: 'How will I know what’s happening in my account?',
    a: 'Your account is run by a co-founder, so you have a direct line to the person making the decisions. You see what we are testing, why, and where every rupee goes.',
  },
];
