// All user-facing English copy lives here so other languages can be added
// later without touching components (see docs/architecture.md, decision 9).

export const site = {
  name: "EVERMIND",
  tagline: "Think Better. Remember More. Live Smarter.",
  description:
    "EVERMIND is a private AI workspace that helps you think, learn, organise and remember, with a personal memory you control.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://evermind.onrender.com",
  status: "In development. Accounts open soon.",
};

export const nav = {
  links: [
    { href: "/features/", label: "Features" },
    { href: "/how-it-works/", label: "How it works" },
    { href: "/pricing/", label: "Pricing" },
    { href: "/about/", label: "About" },
    { href: "/help/", label: "Help" },
  ],
  cta: "Start for Free",
  ctaSoon: "Accounts open soon",
  menu: "Menu",
  closeMenu: "Close menu",
  skip: "Skip to content",
  themeLight: "Switch to light theme",
  themeDark: "Switch to dark theme",
};

export const home = {
  badge: "Early preview: EVERMIND is being built in the open",
  headline: "Your Life. Your Knowledge. One Intelligent Mind.",
  sub: "EVERMIND is a personal AI workspace. Ask questions, plan your day and keep your notes, and choose exactly what the AI may remember about you.",
  primary: "Start for Free",
  primaryNote: "Accounts open soon",
  secondary: "Explore EVERMIND",
  previewLabel: "Product preview. Design concept, not a live account.",
  assistant: {
    eyebrow: "AI assistant",
    title: "An assistant that knows your goals, because you told it",
    body: "Most chatbots forget you the moment a conversation ends. EVERMIND can use the goals, projects and preferences you have approved, so its answers fit your life instead of starting from zero.",
    user: "What should I work on today?",
    ai: "You're learning web development to start an online business. Yesterday you finished the CSS layout module. Today: build the pricing section of your portfolio (45 min), then review JavaScript arrays (30 min).",
    memoryChip: "Used 2 approved memories",
  },
  memory: {
    eyebrow: "Personal AI Memory",
    title: "Memory you can see, edit and delete",
    body: "EVERMIND never remembers anything silently. When something looks worth keeping, it asks first. Every memory shows where it came from, and you can change or remove it at any time.",
    points: [
      { title: "Asks before saving", body: "Suggestions wait for your approval. Nothing is used until you say yes." },
      { title: "Fully visible", body: "Browse every memory by category: learning, work, projects, goals and more." },
      { title: "Yours to delete", body: "Edit or permanently delete a memory, switch memory off, or export everything." },
    ],
    cardTitle: "Remember this?",
    cardText: "Learning web development to start an online business",
    cardCategory: "Goals",
    approve: "Save",
    dismiss: "Dismiss",
  },
  productivity: {
    eyebrow: "Plan and organise",
    title: "Notes, tasks and goals in the same place as your assistant",
    items: [
      { title: "Smart notes", body: "Capture ideas, tag them and find them again in seconds." },
      { title: "Daily planner", body: "See today's tasks, what's coming up and what you finished." },
      { title: "Goals that guide you", body: "Link tasks to goals and track progress over time." },
      { title: "Knowledge library", body: "One organised home for everything you want to keep." },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "Start simple. Get more useful every week.",
    steps: [
      { title: "Create your account", body: "Free to start, with no card needed." },
      { title: "Talk to your assistant", body: "Ask, plan, learn and think out loud." },
      { title: "Approve what it remembers", body: "Keep the useful parts. Skip the rest." },
      { title: "Get answers that fit you", body: "Your approved knowledge makes every answer more personal." },
    ],
  },
  benefits: {
    eyebrow: "Why EVERMIND",
    title: "Different from an ordinary chatbot",
    items: [
      { title: "Continuity", body: "Pick up where you left off instead of explaining yourself again." },
      { title: "Control", body: "You decide what is stored, and you can see all of it." },
      { title: "Focus", body: "Assistant, notes, tasks and goals in one calm workspace." },
      { title: "Global by design", body: "Built for international users, with more languages planned." },
    ],
  },
  privacy: {
    eyebrow: "Privacy and security",
    title: "Private by default. Built that way from the first line of code.",
    items: [
      "Your data is separated from every other account at the database level.",
      "AI keys stay on our servers and never reach your browser.",
      "We will never sell your personal data.",
      "Export or delete your data and your account yourself, at any time.",
    ],
    note: "Our policies are drafts pending legal review before launch.",
  },
  pricingPreview: {
    eyebrow: "Pricing",
    title: "Start free. Upgrade when it helps.",
    link: "See full pricing",
  },
  faqTitle: "Frequently asked questions",
  final: {
    title: "Build a second mind that works for you",
    body: "EVERMIND is in development. Explore the features now and be ready when accounts open.",
    cta: "Explore EVERMIND",
  },
};

export const preview = {
  sidebar: ["Overview", "AI Assistant", "My Memory", "Notes", "Tasks", "Goals", "Documents"],
  greeting: "Good morning, Sara",
  today: "Today's tasks",
  tasks: [
    { label: "Finish pricing section", done: true },
    { label: "Review JavaScript arrays", done: false },
    { label: "Plan next week's study", done: false },
  ],
  goals: "Active goals",
  goal: "Launch portfolio site",
  goalProgress: 64,
  memory: "Memory",
  memoryCount: "18 approved",
  ask: "Ask EVERMIND anything...",
};

export type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  blurb: string;
  features: string[];
  highlighted?: boolean;
  soon?: boolean;
};

// Experimental prices, not confirmed. In Phase 2 these move to the database
// (plans and plan_limits tables) so they can be changed without code.
export const pricing = {
  title: "Simple pricing that grows with you",
  sub: "These are early, experimental prices and may change before launch. Payments are not live yet.",
  monthly: "/month",
  plans: [
    {
      id: "free",
      name: "Free",
      price: "£0",
      period: "/month",
      blurb: "Everything you need to try EVERMIND.",
      features: ["Limited AI conversations", "Basic notes", "Basic tasks", "Limited memory", "Basic dashboard"],
    },
    {
      id: "plus",
      name: "Plus",
      price: "£4.99",
      period: "/month",
      blurb: "For people who use EVERMIND every day.",
      features: [
        "Higher AI usage limits",
        "Expanded memory",
        "More notes and projects",
        "Document summarisation (planned)",
        "Advanced productivity tools",
      ],
      highlighted: true,
    },
    {
      id: "family",
      name: "Family",
      price: "£9.99",
      period: "/month",
      blurb: "Separate private profiles for the whole household.",
      features: [
        "Multiple separate user profiles",
        "Shared family space only when you enable it",
        "Expanded usage allowance",
        "Family planning features",
      ],
      soon: true,
    },
  ] satisfies Plan[],
  popular: "Most popular",
  soon: "Coming later",
  cta: "Accounts open soon",
  billingNote:
    "When payments launch, paid plans renew monthly until you cancel. You will be able to cancel at any time from Settings, and keep access until the end of the period you paid for.",
};

export const faqs = [
  {
    q: "What makes EVERMIND different from other AI chatbots?",
    a: "EVERMIND combines an AI assistant with a personal memory you control, plus notes, tasks and goals. With your permission it can use what you've approved to give answers that fit your life.",
  },
  {
    q: "Does EVERMIND remember everything I say?",
    a: "No. EVERMIND only remembers information you approve or add yourself. You can view, edit and delete every memory, or turn memory off completely.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "No. We choose AI providers whose terms don't allow training on our customers' data, and we never sell personal data.",
  },
  {
    q: "Can I delete my account and data?",
    a: "Yes. When accounts launch you'll be able to export your data and permanently delete your account from Settings.",
  },
  {
    q: "When can I sign up?",
    a: "EVERMIND is in development. Accounts open once sign-in, privacy controls and security testing are complete.",
  },
  {
    q: "Is EVERMIND a medical, legal or financial adviser?",
    a: "No. EVERMIND is a personal productivity and knowledge tool. Always check important decisions with a qualified professional.",
  },
];

export type Feature = { title: string; body: string; status: "planned" | "later" };

export const features = {
  title: "Everything you need to think clearly and stay organised",
  sub: "EVERMIND is being built in stages. Each feature is labelled with its status, and none is presented as live until it works.",
  statusPlanned: "First release",
  statusLater: "Later release",
  items: [
    { title: "AI Assistant", body: "Ask questions, think through problems, plan and learn, with conversation history you can rename and delete.", status: "planned" },
    { title: "Personal AI Memory", body: "Save useful facts about your goals, learning and projects, only with your approval. View, edit and delete anytime.", status: "planned" },
    { title: "Smart Notes", body: "Create, tag, pin and search notes. Favourite the ones you use most.", status: "planned" },
    { title: "Daily Planner", body: "Today's tasks, upcoming tasks and completed work in one calm view.", status: "planned" },
    { title: "Goals and Tasks", body: "Set goals, link tasks to them and watch progress build.", status: "planned" },
    { title: "Knowledge Library", body: "An organised home for the notes and knowledge you want to keep.", status: "planned" },
    { title: "Document Intelligence", body: "Upload documents, get summaries and ask questions about them.", status: "later" },
    { title: "Personal Productivity", body: "A dashboard that shows what matters today, with no meaningless statistics.", status: "planned" },
  ] satisfies Feature[],
};

export const howItWorks = {
  title: "How EVERMIND works",
  sub: "Seven simple steps from your first question to a workspace that knows what matters to you.",
  steps: [
    { title: "Create an account", body: "Sign up with your email. Free to start." },
    { title: "Start using the AI assistant", body: "Ask anything: plans, study help, ideas, decisions." },
    { title: "Add useful information", body: "Share your goals, projects and preferences when you want to." },
    { title: "Choose what the AI may remember", body: "Approve or dismiss each memory suggestion. Add your own." },
    { title: "Organise notes and goals", body: "Keep notes, tasks and goals next to your assistant." },
    { title: "Retrieve information when needed", body: "Search your memory and notes, or let the assistant find what's relevant." },
    { title: "Improve productivity over time", body: "The more useful knowledge you approve, the more helpful EVERMIND becomes." },
  ],
};

export const about = {
  title: "About EVERMIND",
  missionLabel: "Our mission",
  mission:
    "To help people think clearly, organise their knowledge and make better use of their time through intelligent, private and accessible AI.",
  paragraphs: [
    "EVERMIND started with a simple idea: an AI assistant becomes far more useful when it understands your goals, but that understanding must stay under your control.",
    "We're building a workspace where your assistant, your notes, your tasks and your approved memories work together. It is designed for students, independent learners, professionals, freelancers and anyone who wants an organised personal knowledge system.",
    "Trust comes first. We don't sell personal data, we don't remember things without permission, and we will always let you take your data with you or delete it.",
  ],
  valuesTitle: "What we stand for",
  values: [
    { title: "Privacy", body: "Your information belongs to you." },
    { title: "Clarity", body: "Simple tools, honest explanations." },
    { title: "Usefulness", body: "Every feature must help in real life." },
    { title: "Accessibility", body: "Built for everyone, everywhere." },
  ],
};

export const contact = {
  title: "Contact and support",
  sub: "We're still building EVERMIND, so support channels are being set up.",
  cards: [
    { title: "Help centre", body: "Answers to common questions about EVERMIND.", href: "/help/", link: "Visit the help centre" },
    { title: "Privacy enquiries", body: "Read how we plan to handle your data, and your rights.", href: "/legal/privacy/", link: "Read the privacy policy" },
  ],
  formNote:
    "A contact form and support email will be available here when accounts open. We don't publish an address or email until they are monitored.",
};

export const help = {
  title: "Help centre",
  sub: "Answers to the most common questions. More guides will be added as features launch.",
};

export const footer = {
  product: "Product",
  company: "Company",
  legal: "Legal",
  productLinks: [
    { href: "/features/", label: "Features" },
    { href: "/how-it-works/", label: "How it works" },
    { href: "/pricing/", label: "Pricing" },
  ],
  companyLinks: [
    { href: "/about/", label: "About" },
    { href: "/contact/", label: "Contact" },
    { href: "/help/", label: "Help centre" },
  ],
  rights: "All rights reserved.",
  draftNote: "EVERMIND is in development. Brand name provisional.",
};

export const notFound = {
  title: "Page not found",
  body: "The page you're looking for doesn't exist or has moved.",
  home: "Back to home",
};
