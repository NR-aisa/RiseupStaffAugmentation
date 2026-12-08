import React from "react";
import { motion, AnimatePresence } from "framer-motion";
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

const CountUpPrice: React.FC<{ target: string }> = ({ target }) => {
  const nums = React.useMemo(
    () => (target.match(/[0-9,]+/g) || []).map((n) => parseInt(n.replace(/,/g, ""), 10)),
    [target]
  );
  const [display, setDisplay] = React.useState(target);

  React.useEffect(() => {
    if (nums.length === 0) {
      setDisplay(target);
      return;
    }
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const formatVal = (e: number) => {
      if (nums.length === 1) {
        return "$" + Math.round(nums[0] * e).toLocaleString("en-US");
      }
      return `$${Math.round(nums[0] * e).toLocaleString("en-US")}–$${Math.round(nums[1] * e).toLocaleString("en-US")}`;
    };
    setDisplay(formatVal(0));
    const tick = (t: number) => {
      const p = Math.min(Math.max((t - start) / dur, 0), 1);
      const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setDisplay(formatVal(e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, nums]);

  return <span className="tabular-nums">{display}</span>;
};

export const TierPlanDetail: React.FC<Props> = ({ tiers, index, onSelect, onCompare, onClose }) => {
  const tier = tiers[index];
  const data = TIER_MINDMAP_DATA[index];
  const HubIcon = data.icon;
  const tierThemes = [
    {
      bg: "linear-gradient(180deg, rgba(28, 22, 8, 0.96) 0%, rgba(14, 15, 22, 0.96) 100%)",
      border: "rgba(251, 191, 36, 0.48)",
    },
    {
      bg: "linear-gradient(180deg, rgba(7, 31, 26, 0.96) 0%, rgba(10, 18, 16, 0.96) 100%)",
      border: "rgba(52, 211, 153, 0.48)",
    },
    {
      bg: "linear-gradient(180deg, rgba(24, 13, 46, 0.96) 0%, rgba(13, 10, 22, 0.96) 100%)",
      border: "rgba(167, 139, 250, 0.48)",
    },
  ];
  const activeTheme = tierThemes[index % tierThemes.length];
  const [stage, setStage] = React.useState(0);
  const [ballPhase, setBallPhase] = React.useState<"dropping" | "rolling">("dropping");
  const timersRef = React.useRef<number[]>([]);

  const clearChoreoTimers = React.useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  // Staged choreography for ALL tiers:
  // 0: Title | 1: Exp | 2: 160h | 3: 4 dashes | 4: Price | 5: Card + glide left | 6: 6A Drop+Bounce -> 6B Roll | 7: Crush + Burst + Mind map | 8: Offer
  React.useEffect(() => {
    clearChoreoTimers();
    setStage(0);
    setBallPhase("dropping");
    const add = (fn: () => void, ms: number) => {
      timersRef.current.push(window.setTimeout(fn, ms));
    };
    add(() => { setStage(1); presentationSound.play("marimbaDrop", 0.25); }, 800);
    add(() => { setStage(2); presentationSound.play("marimbaDrop", 0.5); }, 1500);
    add(() => { setStage(3); presentationSound.play("marimbaDrop", 0.75); }, 2300);
    add(() => presentationSound.play("marimbaDrop", 0.85), 2800);
    add(() => presentationSound.play("marimbaDrop", 0.95), 3300);
    add(() => presentationSound.play("marimbaDrop", 1.0), 3800);
    add(() => { setStage(4); presentationSound.play("counterSwell"); }, 4400);
    add(() => { setStage(5); presentationSound.play("transition"); }, 6000);
    // Stage 6A: Roll up & drop (7100ms -> 8050ms)
    add(() => { setStage(6); setBallPhase("dropping"); }, 7100);
    add(() => presentationSound.play("pillDrop", 0.9), 7500);
    add(() => presentationSound.play("tagPop", 0.45), 7950);
    // Stage 6B: Continuous Floor Roll (8050ms -> 9400ms)
    add(() => { setBallPhase("rolling"); presentationSound.play("whooshFast", 1.3); }, 8050);
    // Stage 7: Pancake Crush + Shockwave + Mind Map Spring Burst (9400ms)
    add(() => {
      setStage(7);
      presentationSound.play("pillDrop", 1.0);
      add(() => presentationSound.play("counterSwell", 1.0), 180);
    }, 9400);
    // Stage 8 (Claim 20% off) is revealed ONLY when user clicks Next / tries to exit from Stage 7
    return clearChoreoTimers;
  }, [index, clearChoreoTimers]);

  const skipToFinal = React.useCallback(() => {
    if (stage < 8) {
      clearChoreoTimers();
      setStage(8);
      return true;
    }
    return false;
  }, [stage, clearChoreoTimers]);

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

      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        e.stopPropagation();
        if (e.key === "ArrowRight" && skipToFinal()) return;
        if (onClose) {
          onClose();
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
    if (stage !== 7) return;
    const timers: number[] = [];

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
  }, [index, data.branches, stage]);

  return (
    <ScaledSlide>
      <section className="slide-dark-bg relative h-[1080px] w-[1920px] overflow-hidden font-sans text-pres-text select-none">
        <SlideHeader />

        {/* Ambient subtle backdrops */}
        <div className="pointer-events-none absolute right-[100px] top-[150px] h-[600px] w-[800px] rounded-full bg-pres-accent/[0.04] blur-[180px]" />
        <div className="pointer-events-none absolute left-[80px] bottom-[120px] h-[450px] w-[550px] rounded-full bg-pres-accent/[0.03] blur-[160px]" />

        {/* Main Two-Column Layout */}
        <div
          onClick={() => skipToFinal()}
          onContextMenu={(e) => {
            if (skipToFinal()) e.preventDefault();
          }}
          className="absolute left-[70px] right-[70px] top-[105px] bottom-[85px] flex gap-8 items-stretch"
        >
          
          {/* LEFT COLUMN: Slides in from the right like What's Included card, lands centered, glides left at stage 5 */}
          <motion.div
            className="relative w-[540px] shrink-0 z-20"
            initial={{ x: 1270, opacity: 0, scale: 0.88, rotate: 3 }}
            animate={{
              x: stage >= 5 ? 0 : 620,
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left Card: No border/bg until stage 5 */}
            <motion.div
              key={`paper-sheet-${index}`}
              initial={{ opacity: 1 }}
              animate={{
                background: stage >= 5 ? activeTheme.bg : "rgba(14, 15, 22, 0)",
                borderColor: stage >= 5 ? activeTheme.border : "rgba(245, 158, 11, 0)",
                boxShadow: stage >= 5 ? "0 25px 70px rgba(0,0,0,0.95)" : "0 0 0 rgba(0,0,0,0)",
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full p-8 rounded-3xl border flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Badge (appears with card at stage 5) */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: stage >= 5 ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-3 mb-3"
                >
                  {tier.badge ? (
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 text-slate-950 font-extrabold text-[13px] uppercase tracking-wider shadow-[0_0_24px_rgba(52,211,153,0.55)] border border-emerald-200">
                      <Award className="w-4 h-4 fill-slate-950" /> {tier.badge}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-[13px] uppercase tracking-wider">
                      {data.scopeBadge}
                    </span>
                  )}
                </motion.div>

                {/* Tier Name (stage 0: starts in middle of card, glides up at stage 1) */}
                <motion.h1
                  initial={{ opacity: 0, y: 180 }}
                  animate={{ opacity: 1, y: stage >= 1 ? 0 : 180 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="font-heading text-[38px] font-bold leading-tight text-white tracking-tight mb-2 whitespace-nowrap"
                >
                  {tier.name}
                </motion.h1>

                {/* Experience Title (stage 1) */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: stage >= 1 ? 1 : 0, y: stage >= 1 ? 0 : 8 }}
                  transition={{ duration: 0.4 }}
                  className="mb-4"
                >
                  <span className="text-[20px] font-bold text-amber-300 tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                    {tier.experience}
                  </span>
                </motion.div>

                {/* 160 hrs/month (stage 2) + 4 Yellow Arc Dashes (stage 3) -> vanishes at stage 6 when it drops & rolls */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: stage >= 2 ? 1 : 0, scale: stage >= 2 ? 1 : 0.92 }}
                  transition={{ duration: 0.6 }}
                  className="mt-10 mb-4 flex flex-col items-center"
                >
                  <motion.div
                    animate={{ opacity: stage >= 6 ? 0 : 1, scale: stage >= 6 ? 0.6 : 1 }}
                    transition={{ duration: 0.25 }}
                    className="relative w-[180px] h-[180px] flex items-center justify-center"
                  >
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                      {[0, 1, 2, 3].map((seg) => {
                        const dashArray = 60;
                        const rotation = seg * 90;
                        return (
                          <g key={seg} transform={`rotate(${rotation} 60 60)`}>
                            <motion.circle
                              cx="60"
                              cy="60"
                              r="50"
                              fill="none"
                              stroke={seg % 2 === 0 ? "#D97706" : "#F59E0B"}
                              strokeWidth="8"
                              strokeDasharray="58 256"
                              strokeLinecap="butt"
                              initial={{ strokeDashoffset: 58, opacity: 0 }}
                              animate={{
                                strokeDashoffset: stage >= 3 ? 0 : 58,
                                opacity: stage >= 3 ? 1 : 0,
                              }}
                              transition={{
                                duration: 0.35,
                                delay: stage >= 8 ? 0 : seg * 0.32,
                                ease: "easeOut",
                              }}
                            />
                          </g>
                        );
                      })}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="font-heading text-[42px] font-black text-white leading-none">
                        160
                      </span>
                      <span className="text-[14px] text-white/70 font-medium mt-1">
                        hrs / month
                      </span>
                    </div>
                  </motion.div>

                  {/* Subtitle + Incremental Price (stage 4) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: stage >= 4 ? 1 : 0, y: stage >= 4 ? 0 : 10 }}
                    transition={{ duration: 0.4 }}
                    className="mt-3 text-center"
                  >
                    <p className="text-[14px] text-white/70 font-medium mb-1">
                      4 weeks × 40 hrs, full-time dedicated
                    </p>
                    <div className="flex items-baseline justify-center gap-1.5">
                      <span className="font-heading text-[48px] font-black text-white leading-none tabular-nums">
                        {stage >= 4 ? <CountUpPrice target={tier.price} /> : "$0"}
                      </span>
                      <span className="text-[20px] text-white/75 font-normal">
                        {tier.priceSuffix}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Special Limited-Time Offer: Pops in at stage 8 after mind map finishes */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{
                  opacity: stage >= 8 ? 1 : 0,
                  scale: stage >= 8 ? 1 : 0.92,
                  y: stage >= 8 ? 0 : 12,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
                className="group/offer p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-amber-500/15 border-2 border-amber-400/35 shadow-[0_0_8px_rgba(255,173,1,0.08)] hover:border-amber-300/60 hover:shadow-[0_0_14px_rgba(255,173,1,0.16)] hover:bg-amber-500/25 active:scale-[0.99] transition-all duration-200 cursor-pointer relative overflow-hidden select-none"
              >
                <motion.div
                  initial={{ opacity: 0, y: -16, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.45, delay: 2.8, ease: [0.3, 1.6, 0.4, 1] }}
                  className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl bg-amber-400 text-black font-black text-[12px] uppercase tracking-wider"
                >
                  20% OFF
                </motion.div>
                <div className="flex items-center justify-between pr-14 py-1.5">
                  <span className="text-[16px] font-black tracking-tight text-white">
                    Book before <span className="text-amber-300 underline decoration-amber-400 decoration-2">{getRollingOfferDeadline()}</span>
                  </span>
                  <span className="text-[13px] font-bold text-amber-300 group-hover/offer:text-white transition-all inline-flex items-center gap-1">
                    Claim{" "}
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.4, delay: 3.2, repeat: Infinity, ease: "easeInOut" }}
                      className="inline-flex"
                    >
                      <ArrowRight className="w-4 h-4 inline" />
                    </motion.span>
                  </span>
                </div>
              </motion.div>

              {/* Bottom curl accent */}
              <div className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
            </motion.div>

          </motion.div>

          {/* Rolling 160 hrs/month Ball: exact same 180px size, drops & rolls directly into Backlog Clearance Engine hub */}
          <AnimatePresence>
            {(stage === 6 || stage === 7) && (
              <motion.div
                key={`rolling-orb-${index}`}
                initial={{ x: 180, y: 210, scaleX: 1, scaleY: 1, rotate: 0, opacity: 1 }}
                animate={
                  stage === 6
                    ? ballPhase === "dropping"
                      ? {
                          x: [180, 250, 330, 360],
                          y: [210, 175, 225, 420],
                          scaleX: [1, 1, 1.04, 1.12],
                          scaleY: [1, 1, 0.96, 0.88],
                          rotate: [0, 90, 180, 240],
                          opacity: 1,
                        }
                      : {
                          x: [360, 1090],
                          y: [420, 390],
                          rotate: [240, 900],
                          scaleX: 1,
                          scaleY: 1,
                          opacity: 1,
                        }
                    : {
                        x: 1090,
                        y: 390,
                        scaleY: 0.06,
                        scaleX: 2.0,
                        opacity: 0,
                      }
                }
                exit={{ opacity: 0 }}
                transition={
                  stage === 6
                    ? ballPhase === "dropping"
                      ? { duration: 0.95, times: [0, 0.45, 0.72, 1.0], ease: "easeOut" }
                      : { duration: 1.35, ease: [0.25, 0.1, 0.25, 1.0] }
                    : { duration: 0.24, ease: "easeIn" }
                }
                className="pointer-events-none absolute left-0 top-0 z-30 w-[180px] h-[180px] rounded-full bg-[#0e0f16] shadow-[0_0_10px_rgba(255,173,1,0.22)] flex flex-col items-center justify-center text-center"
              >
                <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full -rotate-90">
                  {[0, 1, 2, 3].map((seg) => (
                    <g key={seg} transform={`rotate(${seg * 90} 60 60)`}>
                      <circle
                        cx="60"
                        cy="60"
                        r="50"
                        fill="none"
                        stroke={seg % 2 === 0 ? "#D97706" : "#F59E0B"}
                        strokeWidth="8"
                        strokeDasharray="58 256"
                        strokeLinecap="butt"
                      />
                    </g>
                  ))}
                </svg>
                <span className="relative z-10 font-heading text-[42px] font-black text-white leading-none">
                  160
                </span>
                <span className="relative z-10 text-[14px] text-white/75 font-medium mt-1">
                  hrs / month
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Impact Shockwave Ring at Backlog Clearance Engine hub (x: 1180, y: 480) */}
          {stage >= 7 && (
            <motion.div
              key={`crush-shockwave-${index}`}
              initial={{ scale: 0.4, opacity: 0.95 }}
              animate={{ scale: 3.8, opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              style={{ left: 1180, top: 480 }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30 w-28 h-28 rounded-full border-2 border-[#FFAD01]/75 shadow-[0_0_25px_rgba(255,173,1,0.5)]"
            />
          )}

          {/* RIGHT COLUMN: Mounts ONLY when stage >= 7 so splines/nodes burst fresh after impact */}
          {stage >= 7 && (
            <motion.div
              key={`right-${index}`}
              initial={{ opacity: 0, scale: 0.72, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: 0.14,
                type: "spring",
                stiffness: 380,
                damping: 22,
              }}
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
          )}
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
