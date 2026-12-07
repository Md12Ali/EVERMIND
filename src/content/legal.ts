// Initial legal templates. Every page is shown with a "Draft, pending legal
// review" notice. These pages do not by themselves make EVERMIND compliant.

export type LegalDoc = {
  slug: string;
  title: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
};

export const legalNotice =
  "Draft. This document is an initial template and is pending review by a qualified lawyer before EVERMIND launches. It is not yet in force.";
export const legalUpdated = "Last updated: 7 December 2026";

export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "How EVERMIND will collect, use, store and protect personal data.",
    sections: [
      {
        heading: "Who we are",
        body: [
          "EVERMIND is a personal AI workspace currently in development. Contact details for the data controller will be published here before accounts open.",
        ],
      },
      {
        heading: "What we collect",
        body: [
          "Account data: your name, email address and settings.",
          "Content you create: conversations with the assistant, notes, tasks, goals and memories you approve or add.",
          "Usage data: counts of AI requests and the resources they use, to run fair usage limits and control costs. We do not use tracking or advertising cookies.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "To provide the service you ask for, including sending your messages and approved memories to our AI provider to generate answers.",
          "To keep the service secure, prevent abuse and enforce plan limits.",
          "We never sell personal data and never use it for advertising.",
        ],
      },
      {
        heading: "Personal AI Memory",
        body: [
          "Information is saved as a memory only when you approve a suggestion or add it yourself. You can view, edit, delete or export memories, and switch memory off at any time.",
        ],
      },
      {
        heading: "AI providers and other processors",
        body: [
          "We use carefully chosen service providers for hosting, database, AI processing and payments. We select AI providers whose terms do not allow them to train models on our customers' data. A full list of processors will be published before launch.",
        ],
      },
      {
        heading: "Where data is stored",
        body: ["Our primary database is planned to be hosted in the United Kingdom (London region)."],
      },
      {
        heading: "Your rights",
        body: [
          "Depending on where you live, including under UK GDPR, you may have the right to access, correct, delete, restrict or port your data and to object to processing. You will be able to export and delete your data yourself from Settings.",
          "You may also complain to the UK Information Commissioner's Office (ICO).",
        ],
      },
      {
        heading: "Retention",
        body: [
          "We keep your content until you delete it or your account. When you delete your account, your data becomes inaccessible immediately and is permanently removed from our systems and backups within the period stated in our Data Deletion Policy.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    summary: "The rules for using EVERMIND.",
    sections: [
      {
        heading: "Using EVERMIND",
        body: [
          "You must be at least 13 years old to create an account. You are responsible for keeping your login details secure.",
        ],
      },
      {
        heading: "AI output",
        body: [
          "AI answers can be wrong or incomplete. EVERMIND is not a medical, legal, financial or emergency service. Check important information and decisions with a qualified professional.",
        ],
      },
      {
        heading: "Your content",
        body: [
          "You own the content you create. You give us permission to store and process it only to provide the service to you.",
        ],
      },
      {
        heading: "Plans and payments",
        body: [
          "Paid plans, when available, renew monthly until cancelled. You can cancel at any time and keep access until the end of the paid period. Prices are shown clearly before you subscribe.",
        ],
      },
      {
        heading: "Acceptable use",
        body: ["You must follow our Acceptable Use Policy. We may suspend accounts that break it."],
      },
      {
        heading: "Changes and termination",
        body: [
          "We may update these terms and will give notice of significant changes. You can stop using EVERMIND and delete your account at any time.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    summary: "Which cookies EVERMIND uses and why.",
    sections: [
      {
        heading: "Essential cookies only",
        body: [
          "EVERMIND plans to use only essential cookies: to keep you signed in securely and to remember settings such as your theme. These are needed for the service to work, so they do not require consent.",
        ],
      },
      {
        heading: "No tracking or advertising cookies",
        body: [
          "We do not use advertising cookies or third-party tracking. If this ever changes, we will ask for your consent first and update this policy.",
        ],
      },
      {
        heading: "Local storage",
        body: ["The public website stores your light or dark theme choice in your browser. It contains no personal data."],
      },
    ],
  },
  {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    summary: "What you may and may not do with EVERMIND.",
    sections: [
      {
        heading: "Do not use EVERMIND to",
        body: [
          "Break the law or help others break it.",
          "Harass, threaten or harm anyone, or create sexual content involving minors.",
          "Attempt to access other users' data, attack our systems or bypass usage limits.",
          "Generate malware, spam or deceptive content.",
          "Resell or automate access to the service without our written permission.",
        ],
      },
      {
        heading: "Enforcement",
        body: ["We may limit, suspend or close accounts that break this policy, and report illegal activity where required."],
      },
    ],
  },
  {
    slug: "data-deletion",
    title: "Data Deletion Policy",
    summary: "How you can delete your data, and what happens when you do.",
    sections: [
      {
        heading: "Deleting individual items",
        body: [
          "You can permanently delete any memory, note, task, goal or conversation at any time. Deleted items are removed immediately from the app and are never used by the AI again.",
        ],
      },
      {
        heading: "Deleting your account",
        body: [
          "From Settings, you can delete your account. You will be signed out immediately, your data becomes inaccessible, and it is permanently removed within 30 days, including from backups.",
        ],
      },
      {
        heading: "Exporting first",
        body: ["Before deleting, you can download a copy of your data from Settings."],
      },
      {
        heading: "What we may keep",
        body: [
          "Where the law requires it, we may keep limited records, such as payment records for tax purposes, for the legally required period.",
        ],
      },
    ],
  },
];
