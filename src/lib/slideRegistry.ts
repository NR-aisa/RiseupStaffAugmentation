export interface SlideMeta {
  index: number;
  number: number;
  title: string;
  section: string;
  keywords: string[];
}

export const SLIDE_REGISTRY: SlideMeta[] = [
  {
    index: 0,
    number: 1,
    title: "Cover",
    section: "OPENING",
    keywords: ["cover", "riseup", "staff", "augmentation", "scale", "engineers"],
  },
  {
    index: 1,
    number: 2,
    title: "Outage Panic",
    section: "PROBLEMS",
    keywords: ["outage", "production down", "midnight", "deadline", "risk", "bleed"],
  },
  {
    index: 2,
    number: 3,
    title: "Fragile AI Code",
    section: "PROBLEMS",
    keywords: ["ai", "fragile code", "technical debt", "architecture", "vibe coding"],
  },
  {
    index: 3,
    number: 4,
    title: "Hiring Sinkhole",
    section: "PROBLEMS",
    keywords: ["hiring", "drag", "recruiters", "salary", "sunk cost"],
  },
  {
    index: 4,
    number: 5,
    title: "The True Cost",
    section: "PROBLEMS",
    keywords: ["bad hire", "recruiting bleed", "churn", "impact"],
  },
  {
    index: 5,
    number: 6,
    title: "The Solutions",
    section: "SOLUTIONS",
    keywords: ["solution", "bridge", "pyramid", "transformation", "senior engineers"],
  },
  {
    index: 6,
    number: 7,
    title: "Architect Authority",
    section: "GOVERNANCE",
    keywords: ["chief architect", "alim", "leadership", "standards", "code review", "quality"],
  },
  {
    index: 7,
    number: 8,
    title: "Pricing Tiers",
    section: "OFFERING",
    keywords: ["pricing", "tiers", "starter", "professional", "executive", "enterprise"],
  },
  {
    index: 8,
    number: 9,
    title: "Expert Bonus",
    section: "OFFERING",
    keywords: ["expert", "bonus", "free oversight", "architecture", "value"],
  },
  {
    index: 9,
    number: 10,
    title: "What's Included",
    section: "OFFERING",
    keywords: ["features", "benefits", "guarantee", "deliverables", "architecture", "oversight"],
  },
  {
    index: 10,
    number: 11,
    title: "How It Works",
    section: "PROCESS",
    keywords: ["how it works", "steps", "onboarding", "matching", "deployment"],
  },
  {
    index: 11,
    number: 12,
    title: "Startup Offer",
    section: "OFFERING",
    keywords: ["starter", "deal", "limited time", "discount", "fast track"],
  },
  {
    index: 12,
    number: 13,
    title: "Cost Savings",
    section: "VALUE",
    keywords: ["roi", "savings", "comparison", "efficiency", "margins"],
  },
  {
    index: 13,
    number: 14,
    title: "Contact",
    section: "CLOSE",
    keywords: ["cta", "contact", "book a call", "schedule", "get started"],
  },
];
