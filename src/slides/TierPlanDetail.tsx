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
  Sparkles,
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

// High-Impact Strategic Role & Pitch Configuration
const TIER_MINDMAP_DATA = [
  {
    role: "Dedicated Full-Stack Developer",
    scopeBadge: "DIRECT EXECUTION",
    centerHub: {
      title: "Full-Stack System Developer",
      subtitle: "Autonomous Sprint & Feature Execution",
      icon: Code2,
      accentColor: "#FFAD01",
    },
    valuePitch:
      "Avoid overworked H-1B burnout. Get an autonomous, king-level engineer 100% focused on shipping your backlog.",
    teamDiagram: "Developer ➔ Directly in your Slack & Sprints ➔ Daily PRs",
    nodes: [
      {
        id: "n1",
        label: "Autonomous PRs & Features",
        tag: "VELOCITY",
        desc: "Builds, tests, and merges features autonomously without babysitting.",
        accent: "#38BDF8", // Cyan
        borderClass: "border-[#38BDF8]/60 shadow-[0_0_20px_rgba(56,189,248,0.25)]",
        icon: GitBranch,
        pos: { left: "20px", top: "15px" },
        line: { x1: "38%", y1: "36%", x2: "28%", y2: "22%" },
      },
      {
        id: "n2",
        label: "Zero Mentor Overhead",
        tag: "EFFICIENCY",
        desc: "Senior engineering time saved; clears fragile spaghetti code.",
        accent: "#34D399", // Emerald
        borderClass: "border-[#34D399]/60 shadow-[0_0_20px_rgba(52,211,153,0.25)]",
        icon: Zap,
        pos: { right: "20px", top: "15px" },
        line: { x1: "62%", y1: "36%", x2: "72%", y2: "22%" },
      },
      {
        id: "n3",
        label: "Daily Standups & Direct Slack",
        tag: "INTEGRATION",
        desc: "Embedded natively in your communication channels and daily rhythms.",
        accent: "#FBBF24", // Amber
        borderClass: "border-[#FBBF24]/60 shadow-[0_0_20px_rgba(251,191,36,0.25)]",
        icon: Users,
        pos: { left: "20px", bottom: "15px" },
        line: { x1: "38%", y1: "64%", x2: "28%", y2: "78%" },
      },
      {
        id: "n4",
        label: "Backlog Clearance & Clean Code",
        tag: "QUALITY",
        desc: "Systematic elimination of technical debt and broken features.",
        accent: "#A78BFA", // Violet
        borderClass: "border-[#A78BFA]/60 shadow-[0_0_20px_rgba(167,139,250,0.25)]",
        icon: Terminal,
        pos: { right: "20px", bottom: "15px" },
        line: { x1: "62%", y1: "64%", x2: "72%", y2: "78%" },
      },
    ],
  },
  {
    role: "Senior Engineering Anchor",
    scopeBadge: "MENTORSHIP & ARCHITECTURE",
    centerHub: {
      title: "Senior System Architect & Designer",
      subtitle: "System Core, Scalability & Mentorship",
      icon: Cpu,
      accentColor: "#FFAD01",
    },
    valuePitch:
      "For the cost of an exhausted US hire, secure an energized King-Level System Architect who commands your code quality and fixes fragile AI logic.",
    teamDiagram: "Senior Architect ➔ Mentors 3–5 Devs ➔ Chief Architect Review",
    nodes: [
      {
        id: "n1",
        label: "System Design & Architecture",
        tag: "CORE PILLAR",
        desc: "High-scale database, API, and architectural design that will not fail.",
        accent: "#FFAD01", // Gold
        borderClass: "border-[#FFAD01]/80 shadow-[0_0_25px_rgba(255,173,1,0.35)]",
        icon: Layers,
        pos: { left: "20px", top: "15px" },
        line: { x1: "38%", y1: "36%", x2: "28%", y2: "22%" },
      },
      {
        id: "n2",
        label: "DevOps & Cloud Pipelines",
        tag: "INFRASTRUCTURE",
        desc: "Zero-downtime CI/CD deployment, AWS/GCP optimization, and stability.",
        accent: "#38BDF8", // Cyan
        borderClass: "border-[#38BDF8]/65 shadow-[0_0_20px_rgba(56,189,248,0.25)]",
        icon: Server,
        pos: { right: "20px", top: "15px" },
        line: { x1: "62%", y1: "36%", x2: "72%", y2: "22%" },
      },
      {
        id: "n3",
        label: "Mentors 3 to 5 Developers",
        tag: "LEADERSHIP",
        desc: "Multiplies team throughput; unblocks mid-level devs via code reviews.",
        accent: "#34D399", // Emerald
        borderClass: "border-[#34D399]/65 shadow-[0_0_20px_rgba(52,211,153,0.25)]",
        icon: Users,
        pos: { left: "20px", bottom: "15px" },
        line: { x1: "38%", y1: "64%", x2: "28%", y2: "78%" },
      },
      {
        id: "n4",
        label: "Fixes Fragile AI-Generated Logic",
        tag: "RELIABILITY",
        desc: "Audits and refactors brittle code into secure, enterprise architecture.",
        accent: "#F43F5E", // Rose
        borderClass: "border-[#F43F5E]/65 shadow-[0_0_20px_rgba(244,63,94,0.25)]",
        icon: ShieldAlert,
        pos: { right: "20px", bottom: "15px" },
        line: { x1: "62%", y1: "64%", x2: "72%", y2: "78%" },
      },
    ],
  },
  {
    role: "Technical Lead & Delivery Lead",
    scopeBadge: "FRACTIONAL CTO STRATEGY",
    centerHub: {
      title: "Fractional CTO & Delivery Lead",
      subtitle: "Multi-Team Management & Strategic Direction",
      icon: Users,
      accentColor: "#FFAD01",
    },
    valuePitch:
      "Enterprise leadership on tap. Direct management of up to 15 engineers with dedicated delivery assurance and technical roadmapping.",
    teamDiagram: "Tech Lead + 2 QA Engineers ➔ Manages 15 Devs ➔ Priority Support",
    nodes: [
      {
        id: "n1",
        label: "CTO-Level Strategic Oversight",
        tag: "EXECUTIVE",
        desc: "Translates business milestones into reliable technical roadmaps.",
        accent: "#FFAD01", // Gold
        borderClass: "border-[#FFAD01]/80 shadow-[0_0_25px_rgba(255,173,1,0.35)]",
        icon: Award,
        pos: { left: "20px", top: "15px" },
        line: { x1: "38%", y1: "36%", x2: "28%", y2: "22%" },
      },
      {
        id: "n2",
        label: "Manages Up To 15 Engineers",
        tag: "MANAGEMENT",
        desc: "End-to-end sprint coordination, delivery deadlines, and QA gates.",
        accent: "#A78BFA", // Violet
        borderClass: "border-[#A78BFA]/65 shadow-[0_0_20px_rgba(167,139,250,0.25)]",
        icon: Users,
        pos: { right: "20px", top: "15px" },
        line: { x1: "62%", y1: "36%", x2: "72%", y2: "22%" },
      },
      {
        id: "n3",
        label: "QA Automation Engineers Included",
        tag: "ASSURANCE",
        desc: "Two dedicated QA engineers embedded to guarantee zero bug escapes.",
        accent: "#34D399", // Emerald
        borderClass: "border-[#34D399]/65 shadow-[0_0_20px_rgba(52,211,153,0.25)]",
        icon: Zap,
        pos: { left: "20px", bottom: "15px" },
        line: { x1: "38%", y1: "64%", x2: "28%", y2: "78%" },
      },
      {
        id: "n4",
        label: "Priority Fast Response SLA",
        tag: "URGENCY",
        desc: "Direct escalation line to chief architects for critical release events.",
        accent: "#38BDF8", // Cyan
        borderClass: "border-[#38BDF8]/65 shadow-[0_0_20px_rgba(56,189,248,0.25)]",
        icon: Server,
        pos: { right: "20px", bottom: "15px" },
        line: { x1: "62%", y1: "64%", x2: "72%", y2: "78%" },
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
  const HubIcon = data.centerHub.icon;

  // Trigger sequential sound cues as each branching sub-topic emerges
  React.useEffect(() => {
    const timers: number[] = [];
    data.nodes.forEach((_, nIdx) => {
      const delayMs = (0.8 + nIdx * 0.6) * 1000;
      const t = window.setTimeout(() => {
        presentationSound.play("nodeReveal", nIdx);
      }, delayMs);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [index, data.nodes]);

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
            className="w-[580px] shrink-0 p-8 rounded-3xl bg-[#0c0d14]/96 border border-white/10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between"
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

              {/* Bold Hero Experience Badge — NO microscopic text! */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-pres-accent/15 border border-pres-accent/50 shadow-sm mb-5">
                <Sparkles className="w-5 h-5 text-pres-accent shrink-0" />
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

              {/* Pricing Presentation (Unbolded, Executive Refinement) */}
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

          {/* RIGHT COLUMN: Interactive Value Mind Map & Cloud Tags */}
          <motion.div
            key={`right-${index}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex-1 rounded-3xl bg-[#090a10]/95 border border-white/10 backdrop-blur-2xl shadow-2xl p-8 overflow-hidden flex flex-col justify-between"
          >
            {/* Mind Map Canvas Background Grid */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage: "radial-gradient(rgba(255, 173, 1, 0.12) 1.2px, transparent 1.6px)",
                backgroundSize: "20px 20px",
              }}
            />

            {/* Header: Value Deliverables Scope */}
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div>
                <span className="text-[14px] font-bold tracking-[0.25em] text-pres-accent uppercase">
                  Value Deliverables & Capabilities
                </span>
                <h2 className="text-[28px] font-bold text-white tracking-tight mt-0.5">
                  What You Are Actually Getting
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[12px] font-mono text-white/70">
                MIND MAP PERSPECTIVE
              </span>
            </div>

            {/* Mind Map Hub & Branching Nodes Container */}
            <div className="relative z-10 flex-1 my-2 min-h-[460px]">
              
              {/* Dynamic Connecting SVG Lines from Center to Satellites */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {data.nodes.map((node, nIdx) => (
                  <motion.line
                    key={`line-${node.id}`}
                    x1={node.line.x1}
                    y1={node.line.y1}
                    x2={node.line.x2}
                    y2={node.line.y2}
                    stroke={node.accent}
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.65 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.7 + nIdx * 0.6,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </svg>

              {/* CENTRAL ANCHOR NODE (Hero Role/Specialization) */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 220 }}
                style={{
                  left: "calc(50% - 170px)",
                  top: "calc(50% - 110px)",
                }}
                className="absolute z-20 w-[340px] p-6 rounded-3xl bg-[#13141f] border-2 border-pres-accent shadow-[0_0_40px_rgba(255,173,1,0.35)] text-center pointer-events-none select-none"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-pres-accent/20 border border-pres-accent/50 flex items-center justify-center text-pres-accent mb-3 shadow-inner">
                  <HubIcon className="w-8 h-8" />
                </div>
                <div className="text-[12px] font-bold tracking-widest text-pres-accent uppercase mb-1">
                  CORE SPECIALIZATION
                </div>
                <h3 className="text-[23px] font-extrabold text-white leading-snug">
                  {data.centerHub.title}
                </h3>
                <p className="text-[14px] text-white/70 mt-1 font-medium">
                  {data.centerHub.subtitle}
                </p>
              </motion.div>

              {/* SATELLITE MIND MAP NODES (Sequenced Branching with Crystal Hover Chimes & Ambient Glow) */}
              {data.nodes.map((node, nIdx) => {
                const NodeIcon = node.icon;
                const nodeDelay = 0.8 + nIdx * 0.6;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0.65, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                      delay: nodeDelay,
                      duration: 0.55,
                      type: "spring",
                      stiffness: 220,
                      damping: 18,
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -4,
                      boxShadow: `0 0 35px ${node.accent}66, 0 0 15px ${node.accent}40`,
                    }}
                    style={node.pos}
                    className={`group absolute z-10 w-[310px] p-4 rounded-2xl bg-[#0f1018]/95 backdrop-blur-xl border ${node.borderClass} transition-all duration-300 cursor-pointer shadow-lg overflow-hidden`}
                  >
                    {/* Ambient Radial Hover Lighting Highlight */}
                    <div
                      className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(300px circle at top center, ${node.accent}30, transparent 70%)`,
                      }}
                    />
                    <div className="relative z-10 flex items-center gap-2.5 mb-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `${node.accent}20`,
                          color: node.accent,
                        }}
                      >
                        <NodeIcon className="w-4.5 h-4.5" />
                      </div>
                      <span
                        className="text-[12px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md"
                        style={{
                          backgroundColor: `${node.accent}20`,
                          color: node.accent,
                        }}
                      >
                        {node.tag}
                      </span>
                    </div>
                    <h4 className="relative z-10 text-[19px] font-extrabold text-white leading-snug mb-1 tracking-tight group-hover:text-white">
                      {node.label}
                    </h4>
                    <p className="relative z-10 text-[14px] text-white/80 leading-relaxed font-medium">
                      {node.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Assurance Bar */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-[14px] text-white/70">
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
