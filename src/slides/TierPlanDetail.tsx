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
    scopeBadge: "AUTONOMOUS BACKLOG SHIPPER",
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
        headline: "DAILY PRODUCTION PRs",
        tag: "VELOCITY",
        color: "#38BDF8", // Cyan
        icon: GitBranch,
        cloudTags: [
          { text: "DAILY PRs", weight: "hero" },
          { text: "Zero Babysitting", weight: "primary" },
          { text: "React / Next.js", weight: "hero" },
          { text: "TypeScript", weight: "ambient" },
        ],
      },
      {
        id: "b2",
        side: "left",
        headline: "KILLS TECH DEBT DRAG",
        tag: "CODE HEALTH",
        color: "#A78BFA", // Violet
        icon: Terminal,
        cloudTags: [
          { text: "CLEAN REFACTOR", weight: "hero" },
          { text: "Node / APIs", weight: "primary" },
          { text: "PostgreSQL", weight: "primary" },
          { text: "Zero Regressions", weight: "ambient" },
        ],
      },
      {
        id: "b3",
        side: "right",
        headline: "SAVES 15+ HRS/WEEK",
        tag: "CTO LEVERAGE",
        color: "#34D399", // Emerald
        icon: Zap,
        cloudTags: [
          { text: "ZERO MENTOR DRAG", weight: "hero" },
          { text: "Autonomous Scope", weight: "primary" },
          { text: "100% Focus", weight: "hero" },
          { text: "No Equity Loss", weight: "ambient" },
        ],
      },
      {
        id: "b4",
        side: "right",
        headline: "IN SLACK IN 20 MINS",
        tag: "INSTANT IMPACT",
        color: "#FBBF24", // Amber
        icon: Users,
        cloudTags: [
          { text: "DAY-1 SLACK SYNC", weight: "hero" },
          { text: "Daily Standups", weight: "primary" },
          { text: "Async Reviews", weight: "primary" },
          { text: "Zero Tax Overhead", weight: "ambient" },
        ],
      },
    ],
  },
  {
    role: "System Architect & Designer",
    scopeBadge: "SYSTEM DESIGN & ARCHITECTURE",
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
        headline: "SYSTEM DESIGN & DB SCALING",
        tag: "ARCHITECTURE CORE",
        color: "#38BDF8", // Sky Blue
        icon: Layers,
        cloudTags: [
          { text: "HIGH-LOAD DBs", weight: "hero" },
          { text: "Schema Hardening", weight: "primary" },
          { text: "Microservices", weight: "primary" },
          { text: "Zero Regressions", weight: "ambient" },
        ],
      },
      {
        id: "b2",
        side: "left",
        headline: "AUDITS FRAGILE AI LOGIC",
        tag: "SECURITY & RESILIENCE",
        color: "#F43F5E", // Rose
        icon: ShieldAlert,
        cloudTags: [
          { text: "AI CODE AUDIT", weight: "hero" },
          { text: "LLM Pipeline Stability", weight: "primary" },
          { text: "Python / Vector DBs", weight: "hero" },
          { text: "Zero Hallucination Bugs", weight: "ambient" },
        ],
      },
      {
        id: "b3",
        side: "right",
        headline: "MENTORS 3 TO 5 DEVS",
        tag: "TEAM MULTIPLIER",
        color: "#A78BFA", // Purple
        icon: Users,
        cloudTags: [
          { text: "PR REVIEW GATES", weight: "hero" },
          { text: "Unblocks Junior PRs", weight: "primary" },
          { text: "Sprint Mentorship", weight: "hero" },
          { text: "Code Quality Gates", weight: "ambient" },
        ],
      },
      {
        id: "b4",
        side: "right",
        headline: "DEVOPS & ZERO-DOWNTIME",
        tag: "INFRASTRUCTURE",
        color: "#34D399", // Emerald
        icon: Server,
        cloudTags: [
          { text: "AWS / GCP PIPELINES", weight: "hero" },
          { text: "Docker / K8s", weight: "primary" },
          { text: "Auto-Failover", weight: "primary" },
          { text: "Chief Architect Sync", weight: "ambient" },
        ],
      },
    ],
  },
  {
    role: "Fractional CTO & Delivery Engine",
    scopeBadge: "FRACTIONAL CTO STRATEGY",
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
        headline: "EXECUTIVE TECH ROADMAP",
        tag: "C-LEVEL STRATEGY",
        color: "#FFAD01", // Gold
        icon: Award,
        cloudTags: [
          { text: "CTO GOVERNANCE", weight: "hero" },
          { text: "Board Milestones", weight: "primary" },
          { text: "Investor Due Diligence", weight: "hero" },
          { text: "Zero Technical Drift", weight: "ambient" },
        ],
      },
      {
        id: "b2",
        side: "left",
        headline: "2 QA ENGINEERS INCLUDED",
        tag: "ZERO BUG ESCAPES",
        color: "#34D399", // Emerald
        icon: Zap,
        cloudTags: [
          { text: "DUAL QA EMBEDDED", weight: "hero" },
          { text: "Automated E2E Tests", weight: "primary" },
          { text: "Cypress / Playwright", weight: "primary" },
          { text: "Zero Extra Payroll", weight: "ambient" },
        ],
      },
      {
        id: "b3",
        side: "right",
        headline: "COMMANDS UP TO 15 DEVS",
        tag: "ENGINEERING MANAGEMENT",
        color: "#A78BFA", // Violet
        icon: Users,
        cloudTags: [
          { text: "15 DEV SPRINT GATES", weight: "hero" },
          { text: "Daily Sync & Standups", weight: "primary" },
          { text: "Strict Deadlines", weight: "hero" },
          { text: "Velocity Accountability", weight: "ambient" },
        ],
      },
      {
        id: "b4",
        side: "right",
        headline: "DIRECT CTO ESCALATION",
        tag: "PRIORITY ASSURANCE",
        color: "#38BDF8", // Cyan
        icon: Server,
        cloudTags: [
          { text: "HOT-LINE ACCESS", weight: "hero" },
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
}

export const TierPlanDetail: React.FC<Props> = ({ tiers, index, onSelect, onCompare }) => {
  const tier = tiers[index];
  const data = TIER_MINDMAP_DATA[index];
  const HubIcon = data.icon;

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

  // Trigger sequential user "shuup" sounds for ALL 4 branches + pop sounds for child tags
  // Deliberate, relaxed executive pacing: 1.1s between branches, sound synchronized with visual expansion
  React.useEffect(() => {
    const timers: number[] = [];

    // All 4 branch reveals:
    // Branch 0 (left 0):  anim starts at 0.9s  -> sound plays at 1.12s
    // Branch 1 (left 1):  anim starts at 2.0s  -> sound plays at 2.22s
    // Branch 2 (right 0): anim starts at 3.1s  -> sound plays at 3.32s
    // Branch 3 (right 1): anim starts at 4.2s  -> sound plays at 4.42s
    const branchAnimDelays = [0.9, 2.0, 3.1, 4.2];

    data.branches.forEach((branch, bIdx) => {
      const bAnimDelay = branchAnimDelays[bIdx] || (0.9 + bIdx * 1.1);
      // Play sound ~220ms into the spring animation so sound peaks exactly as node scales into view
      const bSoundTime = (bAnimDelay + 0.22) * 1000;

      // Main branch pillar "shuup" sound
      const tb = window.setTimeout(() => {
        presentationSound.play("nodeReveal", bIdx);
      }, bSoundTime);
      timers.push(tb);

      // Independent child tags "pup / pop" bubble sounds
      branch.cloudTags.forEach((_, tIdx) => {
        const tagTime = (bAnimDelay + 0.38 + tIdx * 0.14) * 1000;
        const tt = window.setTimeout(() => {
          presentationSound.play("tagPop", bIdx * 4 + tIdx);
        }, tagTime);
        timers.push(tt);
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
          
          {/* LEFT COLUMN: Psychological Problem-Solution Persona */}
          <motion.div
            key={`left-${index}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-[530px] shrink-0 p-8 rounded-3xl bg-[#0c0d14]/96 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between"
          >
            <div>
              {/* Prominent BEST VALUE or Role Scope Badge */}
              <div className="flex items-center gap-3 mb-3">
                {tier.badge ? (
                  <motion.span
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-black font-extrabold text-[13px] uppercase tracking-wider shadow-[0_0_25px_rgba(255,173,1,0.5)] border border-yellow-200"
                  >
                    <Award className="w-4 h-4 fill-black" /> {tier.badge}
                  </motion.span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-[13px] uppercase tracking-wider">
                    {data.scopeBadge}
                  </span>
                )}
              </div>

              {/* Tier Name */}
              <h1 className="font-heading text-[46px] font-bold leading-tight text-white tracking-tight mb-2">
                {tier.name}
              </h1>

              {/* Experience Badge (Clean, No AI icon) - High Contrast & Sized */}
              <div className="inline-flex items-center px-5 py-2 rounded-xl bg-pres-accent/20 border-2 border-pres-accent/60 shadow-md mb-5">
                <span className="text-[20px] font-black text-amber-300 tracking-wide">
                  {tier.experience}
                </span>
              </div>

              {/* 3 Primal Reptilian Questions (Who is this for / Problem Solved) - Bigger & High Contrast */}
              <div className="space-y-3.5 mb-6">
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/15">
                  <div className="text-[13px] font-black tracking-wider uppercase text-pres-accent mb-1">
                    WHO IS THIS FOR
                  </div>
                  <p className="text-[17px] text-white font-medium leading-relaxed">
                    {data.whoIsThisFor}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-500/[0.10] border border-emerald-500/30">
                  <div className="text-[13px] font-black tracking-wider uppercase text-emerald-400 mb-1">
                    CORE PAIN ELIMINATED
                  </div>
                  <p className="text-[17px] text-white font-semibold leading-relaxed">
                    {data.painSolved}
                  </p>
                </div>
              </div>

              {/* Pricing Presentation */}
              <div className="pt-1">
                <div className="text-[14px] uppercase tracking-wider font-bold text-white/60 mb-1">
                  Monthly Engineering Investment
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-[48px] font-extrabold text-white tracking-tight drop-shadow-[0_2px_14px_rgba(255,255,255,0.2)]">
                    {tier.price}
                  </span>
                  <span className="text-[22px] text-white/80 font-normal">
                    {tier.priceSuffix}
                  </span>
                </div>
              </div>

              {/* 160 hrs Commitment Pill */}
              <div className="mt-3.5 inline-flex items-center gap-2.5 rounded-xl px-4 py-2 bg-black/70 border border-white/15">
                <span className="h-2.5 w-2.5 rounded-full bg-pres-accent animate-pulse" />
                <span className="font-mono text-[15px] font-bold text-white">
                  160 HRS / MONTH · FULL TIME DEDICATED
                </span>
              </div>
            </div>

            {/* Workflow Diagram */}
            <div className="p-4 rounded-2xl bg-black/60 border border-white/15 text-[16px] font-mono text-white/95">
              <span className="text-pres-accent font-bold text-[17px]">Workflow:</span> {data.teamDiagram}
            </div>
          </motion.div>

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
                <span className="text-[13px] font-bold tracking-[0.25em] text-pres-accent uppercase">
                  Institutional Engineering Matrix
                </span>
                <h2 className="text-[26px] font-bold text-white tracking-tight mt-0.5">
                  Execution Architecture & Capabilities
                </h2>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[12px] font-mono text-white/70">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> INSTITUTIONAL OVERSIGHT
              </div>
            </div>

            {/* TRUE MIND MAP TREE CANVAS */}
            <div className="relative z-10 flex-1 flex items-center justify-between px-2 min-h-[500px]">
              
              {/* Dynamic SVG Organic Bezier Splines Connecting Center to Branches */}
              <svg
                ref={svgRef}
                viewBox="0 0 1150 715"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
              >
                {/* Center to Left Branch 1 (anim delay: 0.5s, draws ahead of node at 0.9s) */}
                <motion.path
                  d={branchPaths[0]}
                  stroke={leftBranches[0]?.color || "#38BDF8"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.65, delay: 0.5, ease: "easeOut" }}
                />
                {/* Center to Left Branch 2 (anim delay: 1.6s, draws ahead of node at 2.0s) */}
                <motion.path
                  d={branchPaths[1]}
                  stroke={leftBranches[1]?.color || "#A78BFA"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.65, delay: 1.6, ease: "easeOut" }}
                />

                {/* Center to Right Branch 1 (anim delay: 2.7s, draws ahead of node at 3.1s) */}
                <motion.path
                  d={branchPaths[2]}
                  stroke={rightBranches[0]?.color || "#34D399"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.65, delay: 2.7, ease: "easeOut" }}
                />
                {/* Center to Right Branch 2 (anim delay: 3.8s, draws ahead of node at 4.2s) */}
                <motion.path
                  d={branchPaths[3]}
                  stroke={rightBranches[1]?.color || "#FBBF24"}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.95 }}
                  transition={{ duration: 0.65, delay: 3.8, ease: "easeOut" }}
                />
              </svg>

              {/* LEFT BRANCHES COLUMN: Dynamic Tech Cloud Clusters */}
              <div className="w-[380px] flex flex-col justify-between h-[490px] z-10">
                {leftBranches.map((branch, bIdx) => {
                  const BranchIcon = branch.icon;
                  // Sequential pacing: Branch 0 at 0.9s, Branch 1 at 2.0s
                  const delay = 0.9 + bIdx * 1.1;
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
                                delay: delay + 0.35 + tIdx * 0.14,
                                duration: 0.5,
                                type: "spring",
                                stiffness: 200,
                              }}
                              whileHover={{ scale: 1.08 }}
                              className={`cursor-pointer transition-all duration-200 select-none ${
                                isHero
                                  ? "px-4 py-2 rounded-xl font-heading text-[19px] font-black text-white shadow-md border"
                                  : isPrimary
                                  ? "px-3.5 py-1.5 rounded-xl text-[15px] font-bold text-white border border-white/25 bg-white/[0.12]"
                                  : "px-3.5 py-1.5 rounded-xl text-[14px] font-bold text-white/90 bg-white/[0.08] border border-white/20 shadow-sm"
                              }`}
                              style={
                                isHero
                                  ? {
                                      backgroundColor: `${branch.color}35`,
                                      borderColor: `${branch.color}95`,
                                      color: "#ffffff",
                                      boxShadow: "0 8px 18px -2px rgba(0,0,0,0.7), 0 2px 4px rgba(0,0,0,0.5)",
                                    }
                                  : {}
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
                          delay,
                          duration: 0.65,
                          type: "spring",
                          stiffness: 180,
                          damping: 20,
                        }}
                        whileHover={{ boxShadow: "0 22px 40px -6px rgba(0,0,0,0.9), 0 6px 14px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.25)", y: -2, borderColor: "#ffffff" }}
                        className="group relative self-end w-[295px] px-5 py-3.5 rounded-2xl bg-[#0d101a] border-2 cursor-pointer transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
                        style={{
                          borderColor: branch.color,
                          boxShadow: "0 14px 28px -4px rgba(0,0,0,0.85), 0 4px 10px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.12)",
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
                              className="text-[11px] font-black uppercase tracking-wider mb-0.5"
                              style={{ color: branch.color }}
                            >
                              {branch.tag}
                            </div>
                            <div className="text-[17px] font-black text-white leading-tight tracking-tight">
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
                  boxShadow: "0 28px 55px -8px rgba(0,0,0,0.85), 0 10px 25px -4px rgba(255,173,1,0.25), inset 0 1px 2px rgba(255,255,255,0.6)", y: -3,
                  borderColor: "#ffffff",
                }}
                className="z-20 w-[305px] py-8 px-6 rounded-[30px] bg-gradient-to-br from-[#FFAD01] via-[#E59A00] to-[#C78200] text-black text-center shadow-[0_20px_45px_-8px_rgba(0,0,0,0.9),0_4px_16px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.5)] border-2 border-amber-300/80 cursor-pointer select-none transition-all duration-300"
              >
                <div className="text-[12px] font-black tracking-widest text-black/80 uppercase mb-1">
                  CORE OUTCOME
                </div>
                <h3 className="text-[24px] font-black text-black leading-tight">
                  {data.centerTransformation}
                </h3>
                {data.centerSubtitle && (
                  <p className="text-[14px] text-black/90 mt-2 font-black">
                    {data.centerSubtitle}
                  </p>
                )}
              </motion.div>

              {/* RIGHT BRANCHES COLUMN: Dynamic Tech Cloud Clusters */}
              <div className="w-[380px] flex flex-col justify-between h-[490px] z-10">
                {rightBranches.map((branch, bIdx) => {
                  const BranchIcon = branch.icon;
                  // Sequential pacing: Branch 2 at 3.1s, Branch 3 at 4.2s
                  const delay = 3.1 + bIdx * 1.1;
                  return (
                    <div key={branch.id} className="relative flex flex-col gap-3">
                      {/* Main Branch Pillar Capsule - Enlarged & Highly Visual */}
                      <motion.div
                        ref={(el) => { capsuleRefs.current[bIdx + 2] = el; }}
                        initial={{ opacity: 0, scale: 0.8, x: -30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{
                          delay,
                          duration: 0.65,
                          type: "spring",
                          stiffness: 180,
                          damping: 20,
                        }}
                        whileHover={{ boxShadow: "0 22px 40px -6px rgba(0,0,0,0.9), 0 6px 14px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.25)", y: -2, borderColor: "#ffffff" }}
                        className="group relative self-start w-[295px] px-5 py-3.5 rounded-2xl bg-[#0d101a] border-2 cursor-pointer transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
                        style={{
                          borderColor: branch.color,
                          boxShadow: "0 14px 28px -4px rgba(0,0,0,0.85), 0 4px 10px rgba(0,0,0,0.6), inset 0 1px 1px rgba(255,255,255,0.12)",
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
                              className="text-[11px] font-black uppercase tracking-wider mb-0.5"
                              style={{ color: branch.color }}
                            >
                              {branch.tag}
                            </div>
                            <div className="text-[17px] font-black text-white leading-tight tracking-tight">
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
                                delay: delay + 0.35 + tIdx * 0.14,
                                duration: 0.5,
                                type: "spring",
                                stiffness: 200,
                              }}
                              whileHover={{ scale: 1.08 }}
                              className={`cursor-pointer transition-all duration-200 select-none ${
                                isHero
                                  ? "px-4 py-2 rounded-xl font-heading text-[19px] font-black text-white shadow-md border"
                                  : isPrimary
                                  ? "px-3.5 py-1.5 rounded-xl text-[15px] font-bold text-white border border-white/25 bg-white/[0.12]"
                                  : "px-3.5 py-1.5 rounded-xl text-[14px] font-bold text-white/90 bg-white/[0.08] border border-white/20 shadow-sm"
                              }`}
                              style={
                                isHero
                                  ? {
                                      backgroundColor: `${branch.color}35`,
                                      borderColor: `${branch.color}95`,
                                      color: "#ffffff",
                                      boxShadow: "0 8px 18px -2px rgba(0,0,0,0.7), 0 2px 4px rgba(0,0,0,0.5)",
                                    }
                                  : {}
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

            {/* Bottom Assurance Bar */}
            <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[14px] text-white/70">
              <div className="flex items-center gap-6">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Top 1% Asian Elite Talent
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Direct CTO Escalation
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  Immediate Replacement Guarantee
                </span>
              </div>
              <span className="text-white/50 text-[12px] font-mono">
                ZERO TAX / PAYROLL OVERHEAD
              </span>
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
