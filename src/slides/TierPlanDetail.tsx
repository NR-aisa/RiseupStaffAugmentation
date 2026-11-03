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

export interface MindMapBranch {
  id: string;
  side: "left" | "right";
  label: string;
  tag: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  leaves: string[];
}

interface TierMindMapConfig {
  role: string;
  scopeBadge: string;
  centerTitle: string;
  centerSubtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  valuePitch: string;
  teamDiagram: string;
  branches: MindMapBranch[];
}

const TIER_MINDMAP_DATA: TierMindMapConfig[] = [
  {
    role: "Dedicated Full-Stack Developer",
    scopeBadge: "DIRECT EXECUTION",
    centerTitle: "Full-Stack System Developer",
    centerSubtitle: "Dedicated Sprint & Feature Execution",
    icon: Code2,
    valuePitch:
      "Avoid overworked H-1B burnout. Get an autonomous, king-level engineer 100% focused on shipping your backlog.",
    teamDiagram: "Developer ➔ Directly in your Slack & Sprints ➔ Daily PRs",
    branches: [
      {
        id: "b1",
        side: "left",
        label: "Velocity & Delivery",
        tag: "AUTONOMOUS",
        color: "#38BDF8", // Cyan
        icon: GitBranch,
        leaves: ["Autonomous Sprint PRs", "Zero Micro-Management"],
      },
      {
        id: "b2",
        side: "left",
        label: "Code Base Health",
        tag: "CLEAN CODE",
        color: "#A78BFA", // Violet
        icon: Terminal,
        leaves: ["Backlog Debt Elimination", "Reliable Production Refactoring"],
      },
      {
        id: "b3",
        side: "right",
        label: "Zero Mentor Overhead",
        tag: "EFFICIENCY",
        color: "#34D399", // Emerald
        icon: Zap,
        leaves: ["Senior Engineering Time Saved", "Self-Directed Architecture"],
      },
      {
        id: "b4",
        side: "right",
        label: "Team Integration",
        tag: "WORKFLOW",
        color: "#FBBF24", // Amber
        icon: Users,
        leaves: ["Daily Standups in Slack", "Async Review Turnarounds"],
      },
    ],
  },
  {
    role: "Senior Engineering Anchor",
    scopeBadge: "MENTORSHIP & ARCHITECTURE",
    centerTitle: "Senior System Architect",
    centerSubtitle: "System Scalability & Lead Mentorship",
    icon: Cpu,
    valuePitch:
      "For the cost of an exhausted US hire, secure an energized King-Level System Architect who commands your code quality and fixes fragile AI logic.",
    teamDiagram: "Senior Architect ➔ Mentors 3–5 Devs ➔ Chief Architect Review",
    branches: [
      {
        id: "b1",
        side: "left",
        label: "System Design",
        tag: "CORE PILLAR",
        color: "#FFAD01", // Gold
        icon: Layers,
        leaves: ["High-Scale API & DB Design", "Zero Single Points of Failure"],
      },
      {
        id: "b2",
        side: "left",
        label: "Reliability & AI Fixes",
        tag: "SECURITY",
        color: "#F43F5E", // Rose
        icon: ShieldAlert,
        leaves: ["Audits Fragile AI Logic", "Enterprise Architecture Hardening"],
      },
      {
        id: "b3",
        side: "right",
        label: "Team Multiplier",
        tag: "LEADERSHIP",
        color: "#34D399", // Emerald
        icon: Users,
        leaves: ["Mentors 3 to 5 Developers", "Unblocks Junior & Mid PRs"],
      },
      {
        id: "b4",
        side: "right",
        label: "Cloud & DevOps",
        tag: "PIPELINES",
        color: "#38BDF8", // Cyan
        icon: Server,
        leaves: ["Zero-Downtime Deployments", "AWS / GCP Optimization"],
      },
    ],
  },
  {
    role: "Technical Lead & Delivery Lead",
    scopeBadge: "FRACTIONAL CTO STRATEGY",
    centerTitle: "Fractional CTO & Lead",
    centerSubtitle: "Multi-Team Strategy & Technical Roadmapping",
    icon: Users,
    valuePitch:
      "Enterprise leadership on tap. Direct management of up to 15 engineers with dedicated delivery assurance and technical roadmapping.",
    teamDiagram: "Tech Lead + 2 QA Engineers ➔ Manages 15 Devs ➔ Priority Support",
    branches: [
      {
        id: "b1",
        side: "left",
        label: "Strategic Oversight",
        tag: "EXECUTIVE",
        color: "#FFAD01", // Gold
        icon: Award,
        leaves: ["Translates Business Milestones", "Exec Architecture Roadmap"],
      },
      {
        id: "b2",
        side: "left",
        label: "Dedicated QA Team",
        tag: "ASSURANCE",
        color: "#34D399", // Emerald
        icon: Zap,
        leaves: ["Two QA Engineers Embedded", "Zero Regressions or Bug Escapes"],
      },
      {
        id: "b3",
        side: "right",
        label: "Team Management",
        tag: "GOVERNANCE",
        color: "#A78BFA", // Violet
        icon: Users,
        leaves: ["Manages Up to 15 Engineers", "Strict Sprint Delivery Gates"],
      },
      {
        id: "b4",
        side: "right",
        label: "Priority Response SLA",
        tag: "URGENCY",
        color: "#38BDF8", // Cyan
        icon: Server,
        leaves: ["Direct Escalation to Architects", "Rapid Incident Response"],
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

  // Trigger sequential shuup sounds as branches emerge
  React.useEffect(() => {
    const timers: number[] = [];
    data.branches.forEach((_, bIdx) => {
      const delayMs = (0.7 + bIdx * 0.45) * 1000;
      const t = window.setTimeout(() => {
        presentationSound.play("nodeReveal", bIdx);
      }, delayMs);
      timers.push(t);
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
        <div className="absolute left-[70px] right-[70px] top-[110px] bottom-[90px] flex gap-8 items-stretch">
          
          {/* LEFT COLUMN: Executive Role Identity & Value Proposition */}
          <motion.div
            key={`left-${index}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-[540px] shrink-0 p-8 rounded-3xl bg-[#0c0d14]/96 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between"
          >
            <div>
              {/* Prominent BEST VALUE or Role Scope Badge */}
              <div className="flex items-center gap-3 mb-4">
                {tier.badge ? (
                  <motion.span
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-black font-extrabold text-[14px] uppercase tracking-wider shadow-[0_0_25px_rgba(255,173,1,0.5)] border border-yellow-200"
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
              <h1 className="font-heading text-[48px] font-bold leading-tight text-white tracking-tight mb-3">
                {tier.name}
              </h1>

              {/* Bold Hero Experience Badge (No Sparkle AI Icon) */}
              <div className="inline-flex items-center px-4 py-2 rounded-xl bg-pres-accent/15 border border-pres-accent/50 shadow-sm mb-5">
                <span className="text-[20px] font-extrabold text-white tracking-wide">
                  {tier.experience} Experience
                </span>
              </div>

              {/* Strategic Value Narrative ("King's Life" Value Proposition) */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 mb-6">
                <p className="text-[17px] font-medium leading-relaxed text-white/90">
                  {data.valuePitch}
                </p>
              </div>

              {/* Pricing Presentation */}
              <div className="pt-2">
                <div className="text-[14px] uppercase tracking-wider font-semibold text-white/50 mb-1">
                  Monthly Engineering Investment
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-[46px] font-semibold text-white tracking-tight drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
                    {tier.price}
                  </span>
                  <span className="text-[20px] text-white/70 font-normal">
                    {tier.priceSuffix}
                  </span>
                </div>
              </div>

              {/* 160 hrs Commitment Pill */}
              <div className="mt-3 inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 bg-black/60 border border-white/10">
                <span className="h-2 w-2 rounded-full bg-pres-accent animate-pulse" />
                <span className="font-mono text-[14px] font-semibold text-white/90">
                  160 HRS / MONTH · FULL TIME DEDICATED
                </span>
              </div>
            </div>

            {/* Workflow Diagram */}
            <div className="p-4 rounded-xl bg-black/50 border border-white/15 text-[15px] font-mono text-white/90">
              <span className="text-pres-accent font-bold text-[16px]">Workflow:</span> {data.teamDiagram}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Authentic XMind-Style Mind Map Tree UI */}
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
                  Value Deliverables & Capabilities
                </span>
                <h2 className="text-[26px] font-bold text-white tracking-tight mt-0.5">
                  Mind Map Architecture
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[12px] font-mono text-white/70">
                XMIND TREE VIEW
              </span>
            </div>

            {/* TRUE MIND MAP TREE CANVAS */}
            <div className="relative z-10 flex-1 flex items-center justify-between px-2 min-h-[490px]">
              
              {/* Dynamic SVG Organic Bezier Splines Connecting Center to Branches */}
              <svg
                viewBox="0 0 1150 715"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
              >
                {/* Center to Left Branch 1 (Velocity & Delivery) */}
                <motion.path
                  d="M 430 358 C 400 358, 395 250, 368 250"
                  stroke="#38BDF8"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
                />
                {/* Left Branch 1 to Sub-leaves */}
                <motion.path
                  d="M 128 250 C 70 250, 50 149, 18 149"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                />
                <motion.path
                  d="M 128 250 C 70 250, 50 193, 18 193"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                />

                {/* Center to Left Branch 2 (Code Base Health) */}
                <motion.path
                  d="M 430 358 C 400 358, 395 554, 368 554"
                  stroke="#A78BFA"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
                />
                {/* Left Branch 2 to Sub-leaves */}
                <motion.path
                  d="M 128 554 C 70 554, 50 452, 18 452"
                  stroke="#A78BFA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 1.15 }}
                />
                <motion.path
                  d="M 128 554 C 70 554, 50 496, 18 496"
                  stroke="#A78BFA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 1.25 }}
                />

                {/* Center to Right Branch 1 (Zero Mentor Overhead) */}
                <motion.path
                  d="M 720 358 C 750 358, 755 161, 782 161"
                  stroke="#34D399"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.5, delay: 1.35, ease: "easeOut" }}
                />
                {/* Right Branch 1 to Sub-leaves */}
                <motion.path
                  d="M 1022 161 C 1070 161, 1090 219, 1135 219"
                  stroke="#34D399"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 1.6 }}
                />
                <motion.path
                  d="M 1022 161 C 1070 161, 1090 262, 1135 262"
                  stroke="#34D399"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 1.7 }}
                />

                {/* Center to Right Branch 2 (Team Integration) */}
                <motion.path
                  d="M 720 358 C 750 358, 755 465, 782 465"
                  stroke="#FBBF24"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={{ duration: 0.5, delay: 1.8, ease: "easeOut" }}
                />
                {/* Right Branch 2 to Sub-leaves */}
                <motion.path
                  d="M 1022 465 C 1070 465, 1090 522, 1135 522"
                  stroke="#FBBF24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 2.05 }}
                />
                <motion.path
                  d="M 1022 465 C 1070 465, 1090 566, 1135 566"
                  stroke="#FBBF24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 2.15 }}
                />
              </svg>

              {/* LEFT BRANCHES COLUMN */}
              <div className="w-[360px] flex flex-col justify-between h-[450px] z-10">
                {leftBranches.map((branch, bIdx) => {
                  const BranchIcon = branch.icon;
                  const delay = 0.55 + bIdx * 0.45;
                  return (
                    <div key={branch.id} className="relative flex flex-col gap-2">
                      {/* Sub-Leaves extending further left */}
                      <div className="flex flex-col gap-2.5 mb-1">
                        {branch.leaves.map((leaf, lIdx) => (
                          <motion.div
                            key={leaf}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: delay + 0.15 + lIdx * 0.1,
                              duration: 0.4,
                              type: "spring",
                              stiffness: 220,
                            }}
                            whileHover={{ scale: 1.03, x: -3 }}
                            className="self-start px-3.5 py-1.5 rounded-lg bg-black/60 border border-white/10 text-[13px] font-medium text-white/90 shadow-sm backdrop-blur-md cursor-pointer hover:border-white/30 transition-all"
                            style={{ borderLeft: `3px solid ${branch.color}` }}
                          >
                            {leaf}
                          </motion.div>
                        ))}
                      </div>

                      {/* Main Branch Capsule */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{
                          delay,
                          duration: 0.5,
                          type: "spring",
                          stiffness: 240,
                          damping: 18,
                        }}
                        whileHover={{
                          scale: 1.04,
                          boxShadow: `0 0 25px ${branch.color}50`,
                        }}
                        className="group relative self-end w-[240px] px-4 py-2.5 rounded-2xl bg-[#0e1019] border-2 cursor-pointer transition-all duration-300 shadow-md"
                        style={{ borderColor: branch.color }}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${branch.color}25`, color: branch.color }}
                          >
                            <BranchIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div
                              className="text-[10px] font-black uppercase tracking-wider"
                              style={{ color: branch.color }}
                            >
                              {branch.tag}
                            </div>
                            <div className="text-[15px] font-bold text-white leading-tight">
                              {branch.label}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* CENTER CORE CAPSULE (Solid Gold Root Node) */}
              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.15, type: "spring", stiffness: 240 }}
                whileHover={{ scale: 1.03 }}
                className="z-20 w-[290px] py-6 px-5 rounded-[28px] bg-gradient-to-br from-[#FFAD01] via-[#E59A00] to-[#C78200] text-black text-center shadow-[0_0_45px_rgba(255,173,1,0.45)] border-2 border-yellow-200 cursor-pointer select-none"
              >
                <div className="w-12 h-12 mx-auto rounded-2xl bg-black/15 flex items-center justify-center text-black mb-2 shadow-inner">
                  <HubIcon className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div className="text-[11px] font-black tracking-widest text-black/80 uppercase mb-0.5">
                  CORE HUB
                </div>
                <h3 className="text-[21px] font-black text-black leading-tight">
                  {data.centerTitle}
                </h3>
                <p className="text-[12px] text-black/85 mt-1 font-bold">
                  {data.centerSubtitle}
                </p>
              </motion.div>

              {/* RIGHT BRANCHES COLUMN */}
              <div className="w-[360px] flex flex-col justify-between h-[450px] z-10">
                {rightBranches.map((branch, bIdx) => {
                  const BranchIcon = branch.icon;
                  const delay = 1.35 + bIdx * 0.45;
                  return (
                    <div key={branch.id} className="relative flex flex-col gap-2">
                      {/* Main Branch Capsule */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8, x: -30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{
                          delay,
                          duration: 0.5,
                          type: "spring",
                          stiffness: 240,
                          damping: 18,
                        }}
                        whileHover={{
                          scale: 1.04,
                          boxShadow: `0 0 25px ${branch.color}50`,
                        }}
                        className="group relative self-start w-[240px] px-4 py-2.5 rounded-2xl bg-[#0e1019] border-2 cursor-pointer transition-all duration-300 shadow-md"
                        style={{ borderColor: branch.color }}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${branch.color}25`, color: branch.color }}
                          >
                            <BranchIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div
                              className="text-[10px] font-black uppercase tracking-wider"
                              style={{ color: branch.color }}
                            >
                              {branch.tag}
                            </div>
                            <div className="text-[15px] font-bold text-white leading-tight">
                              {branch.label}
                            </div>
                          </div>
                        </div>
                      </motion.div>

                      {/* Sub-Leaves extending further right */}
                      <div className="flex flex-col gap-2.5 mt-1">
                        {branch.leaves.map((leaf, lIdx) => (
                          <motion.div
                            key={leaf}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: delay + 0.15 + lIdx * 0.1,
                              duration: 0.4,
                              type: "spring",
                              stiffness: 220,
                            }}
                            whileHover={{ scale: 1.03, x: 3 }}
                            className="self-end px-3.5 py-1.5 rounded-lg bg-black/60 border border-white/10 text-[13px] font-medium text-white/90 shadow-sm backdrop-blur-md cursor-pointer hover:border-white/30 transition-all"
                            style={{ borderRight: `3px solid ${branch.color}` }}
                          >
                            {leaf}
                          </motion.div>
                        ))}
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
