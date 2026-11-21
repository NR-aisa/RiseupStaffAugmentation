import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  Zap,
  Users,
  Code2,
  Cpu,
  Layers,
  Terminal,
  Server,
  GitBranch,
  ShieldAlert,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { presentationEase } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";
import { getRollingOfferDeadline } from "@/lib/offerDeadline";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type TierSummary = {
  name: string;
  experience: string;
  price: string;
  priceSuffix: string;
  hours: string;
  badge: string | null;
  wasPrice?: string | null;
  offerBadge?: string | null;
};

interface TierPlanDetailProps {
  tiers: TierSummary[];
  index: number;
  onSelect: (index: number) => void;
  onCompare: () => void;
  onClose?: () => void;
}

const AUDIENCE = [
  "For teams that need a reliable engineer to stabilise code and ship weekly.",
  "For products that need senior engineers to fix AI-built logic and lead the stack.",
  "For companies that need CTO-level oversight, a managed team, and delivery assurance.",
];

export interface CloudTag {
  text: string;
  weight: "hero" | "primary" | "ambient";
}

export interface MindMapBranch {
  id: string;
  side: "left" | "right";
  headline: string;
  tag: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  cloudTags: CloudTag[];
}

interface TierMindMapConfig {
  role: string;
  scopeBadge: string;
  whoIsThisFor: string;
  painSolved: string;
  centerTransformation: string;
  centerSubtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  valuePitch: string;
  teamDiagram: string;
  branches: MindMapBranch[];
}

const TIER_MINDMAP_DATA: TierMindMapConfig[] = [
  {
    role: "Sprint Velocity & Backlog Engine",
    scopeBadge: "Autonomous Backlog Shipper",
    whoIsThisFor: "Funded startups drowning under backlog with zero time to babysit junior hires.",
    painSolved: "Saves 15+ hrs/week of founder/CTO time; eliminates tickets without meeting drag.",
    centerTransformation: "Backlog Clearance Engine",
    centerSubtitle: "",
    icon: Code2,
    valuePitch:
      "Avoid overworked H-1B burnout and recruiter gambles. Secure a dedicated, King-Level Execution Engine 100% focused on shipping your backlog.",
    teamDiagram: "Developer ➔ Directly in your Slack & Sprints ➔ Daily PRs",
    branches: [
      {
        id: "b1",
        side: "left",
        headline: "Daily Production PRs",
        tag: "Velocity",
        color: "#38BDF8", // Cyan
        icon: GitBranch,
        cloudTags: [
          { text: "Daily PRs", weight: "hero" },
          { text: "Zero Babysitting", weight: "primary" },
          { text: "React / Next.js", weight: "hero" },
          { text: "TypeScript", weight: "ambient" },
        ],
      },
      {
        id: "b2",
        side: "left",
        headline: "Kills Tech Debt Drag",
        tag: "Code Health",
        color: "#A78BFA", // Violet
        icon: Terminal,
        cloudTags: [
          { text: "Clean Refactor", weight: "hero" },
          { text: "Node / APIs", weight: "primary" },
          { text: "PostgreSQL", weight: "primary" },
          { text: "Zero Regressions", weight: "ambient" },
        ],
      },
      {
        id: "b3",
        side: "right",
        headline: "Saves 15+ Hrs/Week",
        tag: "CTO Leverage",
        color: "#34D399", // Emerald
        icon: Zap,
        cloudTags: [
          { text: "Zero Mentor Drag", weight: "hero" },
          { text: "Autonomous Scope", weight: "primary" },
          { text: "100% Focus", weight: "hero" },
          { text: "No Equity Loss", weight: "ambient" },
        ],
      },
      {
        id: "b4",
        side: "right",
        headline: "In Slack in 20 Mins",
        tag: "Instant Impact",
        color: "#FBBF24", // Amber
        icon: Users,
        cloudTags: [
          { text: "Day-1 Slack Sync", weight: "hero" },
          { text: "Daily Standups", weight: "primary" },
          { text: "Async Reviews", weight: "primary" },
          { text: "Zero Tax Overhead", weight: "ambient" },
        ],
      },
    ],
  },
  {
    role: "System Architect & Designer",
    scopeBadge: "System Design & Architecture",
    whoIsThisFor: "Products scaling fast or struggling with brittle AI logic and database crashes.",
    painSolved: "Hardens code architecture, unblocks team PRs, and multiplies junior throughput.",
    centerTransformation: "System Architect & Designer",
    centerSubtitle: "Commands Architecture & Mentors 3–5 Devs",
    icon: Cpu,
    valuePitch:
      "For the cost of an exhausted US hire, secure an energized King-Level System Architect who commands your code quality and guarantees 99.9% uptime.",
    teamDiagram: "Senior Architect ➔ Mentors 3–5 Devs ➔ Chief Architect Review",
    branches: [
      {
        id: "b1",
        side: "left",
        headline: "System Design & DB Scaling",
        tag: "Architecture Core",
        color: "#38BDF8", // Sky Blue
        icon: Layers,
        cloudTags: [
          { text: "High-Load DBs", weight: "hero" },
          { text: "Schema Hardening", weight: "primary" },
          { text: "Microservices", weight: "primary" },
          { text: "Zero Regressions", weight: "ambient" },
        ],
      },
      {
        id: "b2",
        side: "left",
        headline: "Audits Fragile AI Logic",
        tag: "Security & Resilience",
        color: "#FB7185", // Vivid Rose
        icon: ShieldAlert,
        cloudTags: [
          { text: "AI Code Audit", weight: "hero" },
          { text: "LLM Pipeline Stability", weight: "primary" },
          { text: "Python / Vector DBs", weight: "hero" },
          { text: "Zero Hallucination Bugs", weight: "ambient" },
        ],
      },
      {
        id: "b3",
        side: "right",
        headline: "Mentors 3 to 5 Devs",
        tag: "Team Multiplier",
        color: "#818CF8", // Electric Indigo
        icon: Users,
        cloudTags: [
          { text: "PR Review Gates", weight: "hero" },
          { text: "Unblocks Junior PRs", weight: "primary" },
          { text: "Sprint Mentorship", weight: "hero" },
          { text: "Code Quality Gates", weight: "ambient" },
        ],
      },
      {
        id: "b4",
        side: "right",
        headline: "DevOps & Zero-Downtime",
        tag: "Infrastructure",
        color: "#10B981", // Pure Vivid Emerald
        icon: Server,
        cloudTags: [
          { text: "AWS / GCP Pipelines", weight: "hero" },
          { text: "Docker / K8s", weight: "primary" },
          { text: "Auto-Failover", weight: "primary" },
          { text: "Chief Architect Sync", weight: "ambient" },
        ],
      },
    ],
  },
  {
    role: "Fractional CTO & Delivery Engine",
    scopeBadge: "Fractional CTO Strategy",
    whoIsThisFor: "Growth-stage tech companies needing executive technical governance without a $350k US salary.",
    painSolved: "Direct command of up to 15 engineers with 2 QA Automation Engineers included.",
    centerTransformation: "Fractional CTO & Governance",
    centerSubtitle: "Commands 15 Engineers + 2 Included QAs",
    icon: Users,
    valuePitch:
      "Enterprise technical governance on tap. Complete management of your roadmap and up to 15 engineers with dedicated delivery assurance.",
    teamDiagram: "Tech Lead + 2 QA Engineers ➔ Manages 15 Devs ➔ Priority Support",
    branches: [
      {
        id: "b1",
        side: "left",
        headline: "Executive Tech Roadmap",
        tag: "C-Level Strategy",
        color: "#FFAD01", // Gold
        icon: Award,
        cloudTags: [
          { text: "CTO Governance", weight: "hero" },
          { text: "Board Milestones", weight: "primary" },
          { text: "Investor Due Diligence", weight: "hero" },
          { text: "Zero Technical Drift", weight: "ambient" },
        ],
      },
      {
        id: "b2",
        side: "left",
        headline: "2 QA Engineers Included",
        tag: "Zero Bug Escapes",
        color: "#34D399", // Emerald
        icon: Zap,
        cloudTags: [
          { text: "Dual QA Embedded", weight: "hero" },
          { text: "Automated E2E Tests", weight: "primary" },
          { text: "Cypress / Playwright", weight: "primary" },
          { text: "Zero Extra Payroll", weight: "ambient" },
        ],
      },
      {
        id: "b3",
        side: "right",
        headline: "Commands Up to 15 Devs",
        tag: "Engineering Management",
        color: "#A78BFA", // Violet
        icon: Users,
        cloudTags: [
          { text: "15 Dev Sprint Gates", weight: "hero" },
          { text: "Daily Sync & Standups", weight: "primary" },
          { text: "Strict Deadlines", weight: "hero" },
          { text: "Velocity Accountability", weight: "ambient" },
        ],
      },
      {
        id: "b4",
        side: "right",
        headline: "Direct CTO Escalation",
        tag: "Priority Assurance",
        color: "#38BDF8", // Cyan
        icon: Server,
        cloudTags: [
          { text: "Hot-Line Access", weight: "hero" },
          { text: "Immediate Escalation", weight: "primary" },
          { text: "Rapid Bug Response", weight: "primary" },
          { text: "Chief Architect Backup", weight: "ambient" },
        ],
      },
    ],
  },
];

interface Props {
  tiers: TierSummary[];
  index: number;
  onSelect: (index: number) => void;
  onCompare: () => void;
  onClose?: () => void;
}

export const TierPlanDetail: React.FC<Props> = ({ tiers, index, onSelect, onCompare, onClose }) => {
  const tier = tiers[index];
  const data = TIER_MINDMAP_DATA[index];
  const HubIcon = data.icon;

  // The 4 subnodes reveal delays (paced comfortably right after the 1.75s banner roll completes)
  const subnodeDelays = [1.95, 2.75, 3.55, 4.35];
  const TAGS_START_DELAY = 5.25; // seconds (comfortably spaced after roll and nodes)
  const TAG_INTERVAL = 0.22; // deliberate, readable pacing

  // Split into left and right branches
  const leftBranches = data.branches.filter((b) => b.side === "left");
  const rightBranches = data.branches.filter((b) => b.side === "right");

  const svgRef = React.useRef<SVGSVGElement>(null);
  const centerRef = React.useRef<HTMLDivElement>(null);
  const capsuleRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  // Adaptive path coordinates connecting center hub borders to capsule borders
  const [branchPaths, setBranchPaths] = React.useState<string[]>([
    "M 423 358 C 400 358, 400 263, 385 263",
    "M 423 358 C 400 358, 400 564, 385 564",
    "M 726 358 C 745 358, 745 151, 765 151",
    "M 726 358 C 745 358, 745 462, 765 462",
  ]);

  const updatePaths = React.useCallback(() => {
    if (!svgRef.current || !centerRef.current) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return;

    const toSvgX = (px: number) => ((px - svgRect.left) / svgRect.width) * 1150;
    const toSvgY = (py: number) => ((py - svgRect.top) / svgRect.height) * 715;

    const cRect = centerRef.current.getBoundingClientRect();
    const cLeftX = toSvgX(cRect.left);
    const cRightX = toSvgX(cRect.right);
    const cMidY = toSvgY((cRect.top + cRect.bottom) / 2);

    const newPaths: string[] = [];
    capsuleRefs.current.forEach((cap, i) => {
      if (!cap) {
        newPaths.push("");
        return;
      }
      const r = cap.getBoundingClientRect();
      const capMidY = toSvgY((r.top + r.bottom) / 2);

      if (i < 2) {
        const capRightX = toSvgX(r.right);
        const midX = cLeftX - (cLeftX - capRightX) * 0.45;
        newPaths.push(
          `M ${cLeftX} ${cMidY} C ${midX} ${cMidY}, ${midX} ${capMidY}, ${capRightX} ${capMidY}`
        );
      } else {
        const capLeftX = toSvgX(r.left);
        const midX = cRightX + (capLeftX - cRightX) * 0.45;
        newPaths.push(
          `M ${cRightX} ${cMidY} C ${midX} ${cMidY}, ${midX} ${capMidY}, ${capLeftX} ${capMidY}`
        );
      }
    });

    if (newPaths.length === 4 && newPaths.every(p => Boolean(p))) {
      setBranchPaths(newPaths);
    }
  }, []);

  React.useLayoutEffect(() => {
    updatePaths();
    const timer1 = setTimeout(updatePaths, 60);
    const timer2 = setTimeout(updatePaths, 300);
    const timer3 = setTimeout(updatePaths, 800);
    window.addEventListener("resize", updatePaths);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      window.removeEventListener("resize", updatePaths);
    };
  }, [index, updatePaths]);

  // Arrow key navigation between tiers:
  // ArrowRight / ArrowDown -> Next Tier (or Compare All when on last tier)
  // ArrowLeft / ArrowUp -> Previous Tier (or back to Plans when on first tier)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        if (index < tiers.length - 1) {
          onSelect(index + 1);
        } else {
          onCompare();
        }
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        if (index > 0) {
          onSelect(index - 1);
        } else if (typeof window !== "undefined" && typeof window.__closeOverlay === "function") {
          window.__closeOverlay();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, tiers.length, onSelect, onCompare]);

  // Pacing choreography:
  // Phase 0: Left Column Banner Unrolls like a parchment banner (slow, serene 2.4s cinematic unroll)
  // Phase 1: The 4 core subnodes appear one after another (2.5s, 3.2s, 3.9s, 4.6s)
  // Phase 2: ONLY after all 4 finished appearing (>= 5.5s), the tiny independent tags pop into view with sound
  React.useEffect(() => {
    const timers: number[] = [];

    // Trigger paper unfold sound on mount / tier transition
    const paperTimer = window.setTimeout(() => {
      presentationSound.play("paperUnfold");
    }, 40);
    timers.push(paperTimer);

    // Trigger sound for each of the 4 subnodes
    subnodeDelays.forEach((delay, idx) => {
      const soundTime = (delay + 0.22) * 1000;
      const tb = window.setTimeout(() => {
        presentationSound.play("nodeReveal", idx);
      }, soundTime);
      timers.push(tb);
    });

    // AFTER all 4 subnodes finish appearing:
    // Tiny independent nodes (tags) appear smoothly with pop sound effects
    // Relaxed pacing: 0.22s interval between tags so viewers can absorb each capability
    let globalTagIndex = 0;

    data.branches.forEach((branch) => {
      branch.cloudTags.forEach(() => {
        const tagSoundTime = (TAGS_START_DELAY + globalTagIndex * TAG_INTERVAL + 0.08) * 1000;
        const currentTagIndex = globalTagIndex;
        const tt = window.setTimeout(() => {
          presentationSound.play("tagPop", currentTagIndex);
        }, tagSoundTime);
        timers.push(tt);
        globalTagIndex++;
      });
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [index, data.branches]);

  return (
    <ScaledSlide>
      <section className="slide-dark-bg relative h-[1080px] w-[1920px] overflow-hidden font-sans text-pres-text select-none">
        <SlideHeader />

        {/* Ambient subtle backdrops */}
        <div className="pointer-events-none absolute right-[100px] top-[150px] h-[600px] w-[800px] rounded-full bg-pres-accent/[0.04] blur-[180px]" />
        <div className="pointer-events-none absolute left-[80px] bottom-[120px] h-[450px] w-[550px] rounded-full bg-pres-accent/[0.03] blur-[160px]" />

        {/* Main Two-Column Layout */}
        <div className="absolute left-[70px] right-[70px] top-[105px] bottom-[85px] flex gap-8 items-stretch">
          
          {/* LEFT COLUMN: Physical Paper Scroll Unroll (Cylindrical Roll Mechanism) */}
          <div className="relative w-[540px] shrink-0">
            {/* The main parchment paper sheet that is revealed by the moving scroll cylinder */}
            <motion.div
              key={`paper-sheet-${index}`}
              initial={{ 
                clipPath: "inset(0% 0% 100% 0%)",
                opacity: 0.95
              }}
              animate={{ 
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1
              }}
              transition={{ 
                duration: 2.8, 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="relative w-full h-full p-8 rounded-3xl bg-gradient-to-b from-[#131522] via-[#0c0d15] to-[#07080d] border border-amber-500/25 backdrop-blur-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] flex flex-col justify-between overflow-hidden"
            >
              {/* Top paper boundary with subtle fiber texture */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />

              <div>
                {/* Prominent BEST VALUE or Role Scope Badge */}
                <div className="flex items-center gap-3 mb-3">
                  {tier.badge ? (
                    <motion.span
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 text-slate-950 font-extrabold text-[13px] uppercase tracking-wider shadow-[0_0_24px_rgba(52,211,153,0.55)] border border-emerald-200"
                    >
                      <Award className="w-4 h-4 fill-slate-950" /> {tier.badge}
                    </motion.span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-[13px] uppercase tracking-wider">
                      {data.scopeBadge}
                    </span>
                  )}
                </div>

                {/* Tier Name */}
                <h1 className="font-heading text-[38px] font-bold leading-tight text-white tracking-tight mb-2 whitespace-nowrap">
                  {tier.name}
                </h1>

                {/* Experience Title - Yellow Color as requested */}
                <div className="mb-6">
                  <span className="text-[20px] font-bold text-amber-300 tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                    {tier.experience}
                  </span>
                </div>

                {/* Staggered Pricing Section: Reveals after parchment settles */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4 mb-4"
                >
                  {/* Pricing Presentation */}
                  <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm">
                    <div className="text-[13px] uppercase tracking-wider font-extrabold text-white/60 mb-1.5">
                      Monthly Engineering Investment
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-[52px] font-extrabold text-white tracking-tight drop-shadow-[0_2px_14px_rgba(255,255,255,0.2)]">
                        {tier.price}
                      </span>
                      <span className="text-[22px] text-white/80 font-normal">
                        {tier.priceSuffix}
                      </span>
                    </div>

                    {/* 160 hrs Commitment Pill */}
                    <div className="mt-3 inline-flex items-center gap-2.5 rounded-xl px-4 py-2 bg-black/60 border border-white/15">
                      <span className="h-2.5 w-2.5 rounded-full bg-pres-accent animate-pulse" />
                      <span className="font-mono text-[14px] font-bold text-white tracking-wide">
                        160 HRS / MONTH · FULL TIME DEDICATED
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Special Limited-Time Offer: Clickable banner navigating directly to Contact Slide */}
              <div
                role="button"
                tabIndex={0}
                aria-label="Claim 20% off launch offer - Go to Contact Page"
                onClick={() => {
                  presentationSound.play("launch");
                  if (onClose) onClose();
                  if (typeof window !== "undefined" && typeof window.__goToSlide === "function") {
                    window.__goToSlide(-1); // Contact slide is always the last slide
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    presentationSound.play("launch");
                    if (onClose) onClose();
                    if (typeof window !== "undefined" && typeof window.__goToSlide === "function") {
                      window.__goToSlide(-1);
                    }
                  }
                }}
                className="group/offer p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-amber-500/15 border-2 border-amber-400/50 shadow-[0_0_25px_rgba(255,173,1,0.25)] hover:border-amber-300 hover:shadow-[0_0_35px_rgba(255,173,1,0.45)] hover:bg-amber-500/25 active:scale-[0.99] transition-all duration-200 cursor-pointer relative overflow-hidden select-none"
              >
                <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl bg-amber-400 text-black font-black text-[12px] uppercase tracking-wider">
                  20% OFF
                </div>
                <div className="flex items-center justify-between pr-14 py-1.5">
                  <span className="text-[16px] font-black tracking-tight text-white">
                    Book before <span className="text-amber-300 underline decoration-amber-400 decoration-2">{getRollingOfferDeadline()}</span>
                  </span>
                  <span className="text-[13px] font-bold text-amber-300 group-hover/offer:text-white group-hover/offer:translate-x-1 transition-all inline-flex items-center gap-1">
                    Claim <ArrowRight className="w-4 h-4 inline" />
                  </span>
                </div>
              </div>

              {/* Bottom curl accent */}
              <div className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
            </motion.div>

            {/* THE PHYSICAL PAPER ROLL CYLINDER: Rolls calmly, majestically and smoothly from top to bottom */}
            <motion.div
              aria-hidden
              initial={{ 
                top: 0, 
                opacity: 1, 
                scaleX: 1.02,
                scaleY: 1
              }}
              animate={{ 
                top: "100%", 
                opacity: [1, 1, 0.9, 0], 
                scaleX: [1.02, 1.01, 0.97, 0.92],
                scaleY: [1, 0.94, 0.45, 0]
              }}
              transition={{ 
                duration: 2.85, 
                ease: [0.16, 1, 0.3, 1],
                times: [0, 0.90, 0.98, 1]
              }}
              className="absolute left-[-10px] right-[-10px] -translate-y-1/2 h-14 pointer-events-none z-30 flex items-center justify-between"
            >
              {/* Dark contact shadow cast directly under the cylinder onto the unrolled paper */}
              <div className="absolute inset-x-2 -bottom-2 h-4 bg-black/80 blur-[6px] rounded-full" />

              {/* Left rolled paper tube edge (circular cap) */}
              <div className="w-9 h-14 rounded-full bg-gradient-to-r from-[#2a261a] via-[#1a1710] to-[#0d0c08] border-2 border-amber-400/60 shadow-[0_0_12px_rgba(0,0,0,0.8)] relative flex items-center justify-center shrink-0">
                {/* Spiral paper ring spirals */}
                <div className="w-5 h-8 rounded-full border border-amber-300/40 bg-[#080705]" />
                <div className="w-2.5 h-4 rounded-full bg-black border border-amber-500/30" />
              </div>

              {/* Main cylinder body (wrapped paper tube with parchment highlight & curvature gradient) */}
              <div className="flex-1 h-12 bg-gradient-to-b from-[#352e1f] via-[#fff1cc] via-40% via-[#1f1a11] to-[#0a0805] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.9)] border-t border-b border-amber-300/60 relative overflow-hidden">
                {/* Surface sheen highlight reflecting off the cylindrical curve */}
                <div className="absolute inset-x-0 top-1 h-[2.5px] bg-gradient-to-r from-amber-200/40 via-white/80 to-amber-200/40" />
                <div className="absolute inset-x-0 bottom-1 h-[3px] bg-black/60" />
              </div>

              {/* Right rolled paper tube edge (circular cap) */}
              <div className="w-9 h-14 rounded-full bg-gradient-to-l from-[#2a261a] via-[#1a1710] to-[#0d0c08] border-2 border-amber-400/60 shadow-[0_0_12px_rgba(0,0,0,0.8)] relative flex items-center justify-center shrink-0">
                <div className="w-5 h-8 rounded-full border border-amber-300/40 bg-[#080705]" />
                <div className="w-2.5 h-4 rounded-full bg-black border border-amber-500/30" />
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Authentic XMind Tree + amCharts Tech Cloud */}
          <motion.div
            key={`right-${index}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex-1 rounded-3xl bg-[#090a10]/95 border border-white/10 backdrop-blur-2xl shadow-2xl p-7 overflow-hidden flex flex-col justify-between"
          >
            {/* Mind Map Canvas Background Grid */}
            <div
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: "radial-gradient(rgba(255, 173, 1, 0.15) 1.2px, transparent 1.6px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Header: Value Deliverables Scope */}
            <div className="relative z-10 flex items-center justify-between mb-2">
              <div>
                <span className="font-body text-[13px] font-semibold tracking-[0.18em] text-pres-accent">
                  Institutional Engineering Matrix
                </span>
                <h2 className="font-body text-[26px] font-bold text-white tracking-tight mt-0.5">
                  Execution Architecture & Capabilities
                </h2>
              </div>

            </div>

            {/* TRUE MIND MAP TREE CANVAS */}
            <div className="relative z-10 flex-1 flex items-center justify-between px-2 min-h-[500px] font-body">
              
              {/* Dynamic SVG Organic Bezier Splines Connecting Center to Branches */}
              <svg
                ref={svgRef}
                viewBox="0 0 1150 715"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
              >
                {/* Center to Left Branch 1 (anim delay: 1.6s, draws ahead of node at 1.95s) */}
                <motion.path
                  d={branchPaths[0]}
                  stroke={leftBranches[0]?.color || "#38BDF8"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.5, delay: 1.6, ease: "easeOut" }}
                />
                {/* Center to Left Branch 2 (anim delay: 2.4s, draws ahead of node at 2.75s) */}
                <motion.path
                  d={branchPaths[1]}
                  stroke={leftBranches[1]?.color || "#A78BFA"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.5, delay: 2.4, ease: "easeOut" }}
                />

                {/* Center to Right Branch 1 (anim delay: 3.2s, draws ahead of node at 3.55s) */}
                <motion.path
                  d={branchPaths[2]}
                  stroke={rightBranches[0]?.color || "#34D399"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.5, delay: 3.2, ease: "easeOut" }}
                />
                {/* Center to Right Branch 2 (anim delay: 4.0s, draws ahead of node at 4.35s) */}
                <motion.path
                  d={branchPaths[3]}
                  stroke={rightBranches[1]?.color || "#FBBF24"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.5, delay: 4.0, ease: "easeOut" }}
                />
              </svg>

              {/* LEFT BRANCHES COLUMN: Dynamic Tech Cloud Clusters */}
              <div className="w-[380px] flex flex-col justify-between h-[490px] z-10">
                {leftBranches.map((branch, bIdx) => {
                  const BranchIcon = branch.icon;
                  // Sequential pacing: Branch 0 at 3.05s, Branch 1 at 3.85s
                  const subnodeDelay = subnodeDelays[bIdx];
                  return (
                    <div key={branch.id} className="relative flex flex-col gap-3">
                      {/* amCharts Tag Cloud Clusters: Weighted typography */}
                      <div className="flex flex-wrap items-center gap-2 max-w-[360px]">
                        {branch.cloudTags.map((tag, tIdx) => {
                          const isHero = tag.weight === "hero";
                          const isPrimary = tag.weight === "primary";
                          return (
                            <motion.span
                              key={tag.text}
                              initial={{ opacity: 0, scale: 0.8, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{
                                delay: TAGS_START_DELAY + (bIdx * 4 + tIdx) * TAG_INTERVAL,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 160,
                                damping: 18,
                              }}
                              whileHover={{
                                boxShadow: "0 14px 28px -4px rgba(0,0,0,0.95), 0 6px 12px rgba(0,0,0,0.8)",
                                borderColor: "#ffffff",
                              }}
                              className={`cursor-pointer transition-all duration-200 select-none ${
                                isHero
                                  ? "px-4 py-2 rounded-xl font-body text-[18px] font-semibold text-white shadow-md border"
                                  : isPrimary
                                  ? "px-3.5 py-1.5 rounded-xl font-body text-[15px] font-medium text-white border"
                                  : "px-3.5 py-1.5 rounded-xl font-body text-[14px] font-medium text-white/95 border"
                              }`}
                              style={
                                isHero
                                  ? {
                                      background: `linear-gradient(135deg, ${branch.color}25 0%, #0d121f 100%)`,
                                      borderColor: `${branch.color}90`,
                                      color: "#ffffff",
                                      boxShadow: "0 8px 20px -3px rgba(0,0,0,0.85), inset 0 1px 1px rgba(255,255,255,0.2)",
                                    }
                                  : isPrimary
                                  ? {
                                      background: `linear-gradient(135deg, ${branch.color}15 0%, #0a0e18 100%)`,
                                      borderColor: `${branch.color}60`,
                                      color: "#f8fafc",
                                      boxShadow: "0 4px 14px -2px rgba(0,0,0,0.75), inset 0 1px 1px rgba(255,255,255,0.1)",
                                    }
                                  : {
                                      background: "#080c14",
                                      borderColor: `${branch.color}35`,
                                      color: "#e2e8f0",
                                      boxShadow: "0 3px 10px -2px rgba(0,0,0,0.65)",
                                    }
                              }
                            >
                              {tag.text}
                            </motion.span>
                          );
                        })}
                      </div>

                      {/* Main Branch Pillar Capsule - Enlarged & Highly Visual */}
                      <motion.div
                        ref={(el) => { capsuleRefs.current[bIdx] = el; }}
                        initial={{ opacity: 0, scale: 0.8, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{
                          delay: subnodeDelay,
                          duration: 0.65,
                          type: "spring",
                          stiffness: 180,
                          damping: 20,
                        }}
                        whileHover={{
                          boxShadow: "0 22px 40px -6px rgba(0,0,0,0.95), 0 8px 18px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.25)",
                          borderColor: "#ffffff",
                        }}
                        className="group relative self-end w-[295px] px-5 py-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-300"
                        style={{
                          background: `linear-gradient(135deg, ${branch.color}18 0%, #0c0f1a 85%)`,
                          borderColor: branch.color,
                          boxShadow: `0 16px 36px -4px rgba(0,0,0,0.9), 0 0 20px ${branch.color}20, inset 0 1px 1px rgba(255,255,255,0.2)`,
                        }}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-md"
                            style={{ backgroundColor: `${branch.color}25`, color: branch.color, border: `1px solid ${branch.color}50` }}
                          >
                            <BranchIcon className="w-5 h-5 stroke-[2.2]" />
                          </div>
                          <div>
                            <div
                              className="font-body text-[12px] font-semibold tracking-wide mb-0.5"
                              style={{ color: branch.color }}
                            >
                              {branch.tag}
                            </div>
                            <div className="font-body text-[17px] font-semibold text-white leading-tight tracking-tight">
                              {branch.headline}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* CENTER CORE CAPSULE: Solid Gold Business Transformation Hub */}
              <motion.div
                ref={centerRef}
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.2, type: "spring", stiffness: 200 }}
                whileHover={{
                  boxShadow: "0 28px 55px -8px rgba(0,0,0,0.95), 0 10px 25px -4px rgba(255,173,1,0.25), inset 0 1px 2px rgba(255,255,255,0.6)",
                  borderColor: "#ffffff",
                }}
                className="z-20 w-[305px] py-8 px-6 rounded-[30px] bg-gradient-to-br from-[#FFAD01] via-[#E59A00] to-[#C78200] text-white text-center shadow-[0_20px_45px_-8px_rgba(0,0,0,0.9),0_4px_16px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.5)] border-2 border-amber-300/80 cursor-pointer select-none transition-all duration-300"
              >
                <h3
                  className="font-body text-[25px] font-extrabold text-white leading-tight tracking-tight"
                  style={{
                    textShadow: "0 2px 4px rgba(0, 0, 0, 0.75), 0 1px 2px rgba(0, 0, 0, 0.9)",
                  }}
                >
                  {data.centerTransformation}
                </h3>
              </motion.div>

              {/* RIGHT BRANCHES COLUMN: Dynamic Tech Cloud Clusters */}
              <div className="w-[380px] flex flex-col justify-between h-[490px] z-10">
                {rightBranches.map((branch, bIdx) => {
                  const BranchIcon = branch.icon;
                  // Sequential pacing: Branch 2 at 4.65s, Branch 3 at 5.45s
                  const subnodeDelay = subnodeDelays[bIdx + 2];
                  return (
                    <div key={branch.id} className="relative flex flex-col gap-3">
                      {/* Main Branch Pillar Capsule - Enlarged & Highly Visual */}
                      <motion.div
                        ref={(el) => { capsuleRefs.current[bIdx + 2] = el; }}
                        initial={{ opacity: 0, scale: 0.8, x: -30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{
                          delay: subnodeDelay,
                          duration: 0.65,
                          type: "spring",
                          stiffness: 180,
                          damping: 20,
                        }}
                        whileHover={{
                          boxShadow: "0 22px 40px -6px rgba(0,0,0,0.95), 0 8px 18px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.25)",
                          borderColor: "#ffffff",
                        }}
                        className="group relative self-start w-[295px] px-5 py-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-300"
                        style={{
                          background: `linear-gradient(135deg, ${branch.color}18 0%, #0c0f1a 85%)`,
                          borderColor: branch.color,
                          boxShadow: `0 16px 36px -4px rgba(0,0,0,0.9), 0 0 20px ${branch.color}20, inset 0 1px 1px rgba(255,255,255,0.2)`,
                        }}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-md"
                            style={{ backgroundColor: `${branch.color}25`, color: branch.color, border: `1px solid ${branch.color}50` }}
                          >
                            <BranchIcon className="w-5 h-5 stroke-[2.2]" />
                          </div>
                          <div>
                            <div
                              className="font-body text-[12px] font-semibold tracking-wide mb-0.5"
                              style={{ color: branch.color }}
                            >
                              {branch.tag}
                            </div>
                            <div className="font-body text-[17px] font-semibold text-white leading-tight tracking-tight">
                              {branch.headline}
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* amCharts Tag Cloud Clusters: Weighted typography */}
                      <div className="flex flex-wrap items-center gap-2 max-w-[360px] justify-end self-end">
                        {branch.cloudTags.map((tag, tIdx) => {
                          const isHero = tag.weight === "hero";
                          const isPrimary = tag.weight === "primary";
                          return (
                            <motion.span
                              key={tag.text}
                              initial={{ opacity: 0, scale: 0.8, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{
                                delay: TAGS_START_DELAY + ((bIdx + 2) * 4 + tIdx) * TAG_INTERVAL,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 160,
                                damping: 18,
                              }}
                              whileHover={{
                                boxShadow: "0 14px 28px -4px rgba(0,0,0,0.95), 0 6px 12px rgba(0,0,0,0.8)",
                                borderColor: "#ffffff",
                              }}
                              className={`cursor-pointer transition-all duration-200 select-none ${
                                isHero
                                  ? "px-4 py-2 rounded-xl font-body text-[18px] font-semibold text-white shadow-md border"
                                  : isPrimary
                                  ? "px-3.5 py-1.5 rounded-xl font-body text-[15px] font-medium text-white border"
                                  : "px-3.5 py-1.5 rounded-xl font-body text-[14px] font-medium text-white/95 border"
                              }`}
                              style={
                                isHero
                                  ? {
                                      background: `linear-gradient(135deg, ${branch.color}25 0%, #0d121f 100%)`,
                                      borderColor: `${branch.color}90`,
                                      color: "#ffffff",
                                      boxShadow: "0 8px 20px -3px rgba(0,0,0,0.85), inset 0 1px 1px rgba(255,255,255,0.2)",
                                    }
                                  : isPrimary
                                  ? {
                                      background: `linear-gradient(135deg, ${branch.color}15 0%, #0a0e18 100%)`,
                                      borderColor: `${branch.color}60`,
                                      color: "#f8fafc",
                                      boxShadow: "0 4px 14px -2px rgba(0,0,0,0.75), inset 0 1px 1px rgba(255,255,255,0.1)",
                                    }
                                  : {
                                      background: "#080c14",
                                      borderColor: `${branch.color}35`,
                                      color: "#e2e8f0",
                                      boxShadow: "0 3px 10px -2px rgba(0,0,0,0.65)",
                                    }
                              }
                            >
                              {tag.text}
                            </motion.span>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>


          </motion.div>
        </div>

        {/* Centered Bottom Navigation Dock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: presentationEase }}
          className="absolute bottom-[22px] left-1/2 -translate-x-1/2 z-30"
        >
          <TooltipProvider delayDuration={300}>
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-[#090a10]/90 border border-white/15 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
              {tiers.map((t, i) =>
                i === index ? null : (
                  <Tooltip key={t.name}>
                    <TooltipTrigger asChild>
                      <motion.button
                        type="button"
                        onClick={() => onSelect(i)}
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.25, ease: presentationEase }}
                        className="py-2 px-6 rounded-xl border border-white/10 bg-white/[0.04] text-center font-heading text-[16px] font-semibold text-white/80 hover:border-pres-accent/60 hover:text-pres-accent hover:bg-pres-accent/10 transition-all"
                      >
                        {t.name.replace(/^Tier\s+[^\s—–-]+\s*[—–-]\s*/i, "").replace(/^[—–-]\s*/, "")}
                      </motion.button>
                    </TooltipTrigger>
                    <TooltipContent side="top" sideOffset={12} className="max-w-[300px] p-4 text-left bg-black/95 border border-pres-accent/30 shadow-2xl">
                      <div className="font-heading text-[16px] font-bold text-white">{t.name}</div>
                      <div className="mt-1 text-[13px] text-pres-text-muted">{AUDIENCE[i]}</div>
                      <div className="mt-1.5 text-[14px] text-pres-accent font-bold">{t.price}{t.priceSuffix}</div>
                    </TooltipContent>
                  </Tooltip>
                )
              )}
              <div className="h-5 w-px bg-white/15 mx-1" />
              <motion.button
                type="button"
                onClick={onCompare}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: presentationEase }}
                className="py-2 px-6 rounded-xl border border-pres-accent/50 bg-pres-accent/15 text-center font-heading text-[16px] font-bold text-pres-accent hover:bg-pres-accent hover:text-pres-bg transition-all shadow-sm"
              >
                Compare All →
              </motion.button>
            </div>
          </TooltipProvider>
        </motion.div>

        {/* Bottom subtle accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </section>
    </ScaledSlide>
  );
};

export default TierPlanDetail;
