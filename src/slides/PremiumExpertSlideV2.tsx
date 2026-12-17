import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gift,
  Clock,
  ShieldCheck,
  GitPullRequest,
  Database,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  X,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import alimCinematicImg from "@/assets/alim-cinematic.jpg";
import alimFrontImg from "@/assets/alim-updated.webp";
import { presentationEase } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";

interface PremiumExpertSlideV2Props {
  onNavigate?: (index: number) => void;
}

const LEFT_CONTENT = [
  {
    eyebrow: "Included With Every Tier",
    titleBefore: "Chief Software ",
    titleHighlight: "Architect",
    subtitle:
      "You pay for execution. Veteran enterprise architecture oversight is bundled at zero extra cost.",
    strike: "~$625/hr CTO",
    target: "$0 Extra",
    badge: "Up to $10K/mo Value",
    kpis: [
      { value: "20+ Yrs", label: "Enterprise System Design", accent: false },
      { value: "10M+ Users", label: "Production Scale Record", accent: false },
      { value: "2–4 hrs/wk", label: "Dedicated Oversight", accent: true },
      { value: "Top 5%", label: "Engineering Vetting", accent: false },
    ],
  },
  {
    eyebrow: "Delivery Governance",
    titleBefore: "Architect-Led ",
    titleHighlight: "Standards",
    subtitle:
      "Critical merges, database schemas, and AI-assisted modules go through senior review before production (per project scope).",
    strike: "Unvetted Code",
    target: "PR-Gated",
    badge: "Per Scope SLA",
    kpis: [
      { value: "PR-Gated", label: "Critical Merges Audited", accent: true },
      { value: "High Scale", label: "DB & Schema Standards", accent: false },
      { value: "Controlled", label: "AI Code Debt Checks", accent: false },
      { value: "Weekly", label: "RFC & Design Sign-offs", accent: false },
    ],
  },
  {
    eyebrow: "Tier 1 · Starter Bonus",
    titleBefore: "Starter ",
    titleHighlight: "Architect",
    subtitle:
      "Launch with a dedicated starter developer backed by 2 hrs/week of Chief Architect guidance for your first 2 months.",
    strike: "$5,000/mo",
    target: "$0 Extra",
    badge: "2 Months Included",
    kpis: [
      { value: "$1,900/mo", label: "Monthly Tier Rate", accent: false },
      { value: "2 hrs/wk", label: "Alim Oversight", accent: true },
      { value: "$5,000/mo", label: "Bonus Value", accent: false },
      { value: "$0", label: "Additional Invoice", accent: false },
    ],
  },
  {
    eyebrow: "Tier 2 · Growth Bonus",
    titleBefore: "Growth ",
    titleHighlight: "Architect",
    subtitle:
      "Scale your product velocity with ongoing 2 hrs/week Chief Architect code reviews and system design.",
    strike: "$5,000/mo",
    target: "$0 Extra",
    badge: "Standard Included",
    kpis: [
      { value: "$4,299/mo", label: "Monthly Tier Rate", accent: false },
      { value: "2 hrs/wk", label: "Alim Oversight", accent: true },
      { value: "$5,000/mo", label: "Bonus Value", accent: false },
      { value: "$0", label: "Additional Invoice", accent: false },
    ],
  },
  {
    eyebrow: "Tier 3.A · Skilled Bonus",
    titleBefore: "Skilled ",
    titleHighlight: "Architect",
    subtitle:
      "Complex architecture & DB scaling backed by 3 hrs/week of direct Chief Architect supervision.",
    strike: "$7,500/mo",
    target: "$0 Extra",
    badge: "3 hrs/wk Included",
    kpis: [
      { value: "$6,800/mo", label: "Monthly Tier Rate", accent: false },
      { value: "3 hrs/wk", label: "Alim Oversight", accent: true },
      { value: "$7,500/mo", label: "Bonus Value", accent: false },
      { value: "$0", label: "Additional Invoice", accent: false },
    ],
  },
  {
    eyebrow: "Tier 3.B · Leadership Bonus",
    titleBefore: "Leadership ",
    titleHighlight: "Architect",
    subtitle:
      "Maximum enterprise governance with 4 hrs/week of fractional CTO & Chief Architect leadership.",
    strike: "$10,000/mo",
    target: "$0 Extra",
    badge: "Best Value · 4 hrs/wk",
    kpis: [
      { value: "$7,500/mo", label: "Monthly Tier Rate", accent: false },
      { value: "4 hrs/wk", label: "Alim Oversight", accent: true },
      { value: "$10,000/mo", label: "Bonus Value", accent: false },
      { value: "$0", label: "Additional Invoice", accent: false },
    ],
  },
];

const DELIVERY_STANDARDS = [
  {
    icon: GitPullRequest,
    title: "Mandatory PR Audits",
    badge: "Review Gate",
    desc: "Critical merges pass senior architectural vetting before staging or production (per scope).",
  },
  {
    icon: Database,
    title: "System & DB Scalability",
    badge: "High-Scale Design",
    desc: "Clean schemas and indexing structured to handle demanding growth workloads.",
  },
  {
    icon: ShieldCheck,
    title: "Controlled 'Fragile AI' Debt",
    badge: "Review SLA",
    desc: "Defined PR gates reduce unvetted AI copy-paste debt under agreed code standards.",
  },
];

const TIER_CARDS = [
  {
    cardNum: "03",
    title: "Tier 1 — Starter",
    theme: "from-[#0b1f3a]/95 via-[#091528]/95 to-[#070f1d]/95 border-sky-400/45",
    badgeClass: "bg-sky-400/15 border-sky-400/35 text-sky-300",
    rowBorder: "border-sky-300/20",
    labelColor: "text-sky-200/75",
    iconColor: "text-sky-300",
    rows: [
      { label: "MONTHLY RATE", value: "$1,900 / month" },
      { label: "ARCHITECT BONUS", value: "$5,000 / mo FREE" },
      { label: "DEDICATED HOURS", value: "2 hrs / week" },
      { label: "AVAILABILITY", value: "First 2 Months" },
    ],
    footerAction: "Next: Tier 2 — Growth →",
  },
  {
    cardNum: "04",
    title: "Tier 2 — Growth",
    theme: "from-[#1f1038]/95 via-[#150b26]/95 to-[#0d0718]/95 border-purple-400/45",
    badgeClass: "bg-purple-400/15 border-purple-400/35 text-purple-300",
    rowBorder: "border-purple-300/20",
    labelColor: "text-purple-200/75",
    iconColor: "text-purple-300",
    rows: [
      { label: "MONTHLY RATE", value: "$4,299 / month" },
      { label: "ARCHITECT BONUS", value: "$5,000 / mo FREE" },
      { label: "DEDICATED HOURS", value: "2 hrs / week" },
      { label: "AVAILABILITY", value: "Standard Included" },
    ],
    footerAction: "Next: Tier 3.A — Skilled →",
  },
  {
    cardNum: "05",
    title: "Tier 3.A — Skilled",
    theme: "from-[#0a2620]/95 via-[#071b17]/95 to-[#05120f]/95 border-emerald-400/45",
    badgeClass: "bg-emerald-400/15 border-emerald-400/35 text-emerald-300",
    rowBorder: "border-emerald-300/20",
    labelColor: "text-emerald-200/75",
    iconColor: "text-emerald-300",
    rows: [
      { label: "MONTHLY RATE", value: "$6,800 / month" },
      { label: "ARCHITECT BONUS", value: "$7,500 / mo FREE" },
      { label: "DEDICATED HOURS", value: "3 hrs / week" },
      { label: "AVAILABILITY", value: "Standard Included" },
    ],
    footerAction: "Next: Tier 3.B — Leadership →",
  },
  {
    cardNum: "06",
    title: "Tier 3.B — Leadership",
    theme: "from-[#241a08]/95 via-[#181105]/95 to-[#100b03]/95 border-pres-accent/55",
    badgeClass: "bg-pres-accent/15 border-pres-accent/40 text-pres-accent",
    rowBorder: "border-pres-accent/25",
    labelColor: "text-amber-200/75",
    iconColor: "text-pres-accent",
    rows: [
      { label: "MONTHLY RATE", value: "$7,500 / month" },
      { label: "ARCHITECT BONUS", value: "$10,000 / mo FREE" },
      { label: "DEDICATED HOURS", value: "4 hrs / week" },
      { label: "AVAILABILITY", value: "Best Value · Standard" },
    ],
    footerAction: "Inspect Full Breakdown →",
  },
];

const TIER_BONUSES = [
  { label: "TIER 1 — STARTER", pay: "$1,900/mo", bonus: "$5,000/mo FREE", hours: "2 hrs/wk" },
  { label: "TIER 2 — GROWTH", pay: "$4,299/mo", bonus: "$5,000/mo FREE", hours: "2 hrs/wk" },
  { label: "TIER 3.A — SKILLED", pay: "$6,800/mo", bonus: "$7,500/mo FREE", hours: "3 hrs/wk" },
  { label: "TIER 3.B — LEADERSHIP", pay: "$7,500/mo", bonus: "$10,000/mo FREE", hours: "4 hrs/wk" },
];

const CARDS = [
  { id: 0, num: "01", label: "The Architect", accent: "rgba(255, 173, 1, 0.14)" },
  { id: 1, num: "02", label: "Delivery Standards", accent: "rgba(255, 173, 1, 0.14)" },
  { id: 2, num: "03", label: "Tier 1 — Starter", accent: "rgba(56, 189, 248, 0.14)" },
  { id: 3, num: "04", label: "Tier 2 — Growth", accent: "rgba(168, 85, 247, 0.14)" },
  { id: 4, num: "05", label: "Tier 3.A — Skilled", accent: "rgba(16, 185, 129, 0.14)" },
  { id: 5, num: "06", label: "Tier 3.B — Leadership", accent: "rgba(255, 173, 1, 0.16)" },
];

export const PremiumExpertSlideV2: React.FC<PremiumExpertSlideV2Props> = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [stdStage, setStdStage] = useState(0);
  const [card1Stage, setCard1Stage] = useState(0);

  const selectCard = (idx: number) => {
    if (idx === activeCard) return;
    presentationSound.play("cardSlideSnap", idx);
    setActiveCard(idx);
  };

  const card1TimersRef = React.useRef<number[]>([]);
  const stdTimersRef = React.useRef<number[]>([]);

  const clearCard1Timers = () => {
    card1TimersRef.current.forEach((t) => window.clearTimeout(t));
    card1TimersRef.current = [];
  };

  const clearStdTimers = () => {
    stdTimersRef.current.forEach((t) => window.clearTimeout(t));
    stdTimersRef.current = [];
  };

  useEffect(() => {
    clearCard1Timers();
    if (activeCard !== 0) {
      setCard1Stage(0);
      return;
    }
    setCard1Stage(0);
    card1TimersRef.current = [
      window.setTimeout(() => { presentationSound.play("nodeReveal", 0); setCard1Stage(1); }, 650),
      window.setTimeout(() => { presentationSound.play("nodeReveal", 1); setCard1Stage(2); }, 1050),
      window.setTimeout(() => { presentationSound.play("nodeReveal", 2); setCard1Stage(3); }, 1450),
    ];
    return clearCard1Timers;
  }, [activeCard]);

  useEffect(() => {
    clearStdTimers();
    if (activeCard !== 1) {
      setStdStage(0);
      return;
    }
    setStdStage(1);
    stdTimersRef.current = [
      window.setTimeout(() => setStdStage(2), 1100),
      window.setTimeout(() => setStdStage(3), 2200),
      window.setTimeout(() => setStdStage(4), 3300),
    ];
    return clearStdTimers;
  }, [activeCard]);

  useEffect(() => {
    window.__slideNavigationGate = {
      goToStep: (target: number) => {
        if (target >= 1 && target <= CARDS.length) {
          presentationSound.play("cardSlideSnap", target - 1);
          setActiveCard(target - 1);
        }
      },
      trigger: () => {
        if (showBreakdown) {
          setShowBreakdown(false);
          return true;
        }
        if (activeCard === 0 && card1Stage < 3) {
          clearCard1Timers();
          setCard1Stage(3);
          return true;
        }
        if (activeCard === 1 && stdStage < 4) {
          clearStdTimers();
          setStdStage(4);
          return true;
        }
        if (activeCard < CARDS.length - 1) {
          presentationSound.play("cardSlideSnap", activeCard + 1);
          setActiveCard((c) => c + 1);
          return true;
        }
        return false;
      },
      prevTrigger: () => {
        if (showBreakdown) {
          setShowBreakdown(false);
          return true;
        }
        if (activeCard > 0) {
          presentationSound.play("cardSlideSnap", activeCard - 1);
          setActiveCard((c) => c - 1);
          return true;
        }
        return false;
      },
      tooltip:
        activeCard < CARDS.length - 1
          ? `Card ${activeCard + 2} of ${CARDS.length}: ${CARDS[activeCard + 1].label}`
          : "Continue to How It Works",
      step: activeCard + 1,
      totalSteps: CARDS.length,
    };

    return () => {
      delete window.__slideNavigationGate;
    };
  }, [activeCard, showBreakdown, card1Stage, stdStage]);

  const left = LEFT_CONTENT[activeCard];

  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center select-none">
        <SlideHeader />

        {/* Dynamic ambient glow behind active card */}
        <div
          className="pointer-events-none absolute top-1/2 right-[16%] -translate-y-1/2 w-[820px] h-[620px] rounded-full blur-[170px] transition-colors duration-700"
          style={{ background: CARDS[activeCard].accent }}
        />

        {/* Main Layout: 2-column grid when Tier Cards (03-06) are active */}
        <div
          className={`relative z-10 w-full h-full grid overflow-hidden ${
            activeCard >= 2 ? "" : "items-center"
          }`}
          style={
            activeCard >= 2
              ? { gridTemplateColumns: "minmax(280px, 29%) 1fr" }
              : { gridTemplateColumns: "1fr" }
          }
        >
          {/* Column 1: Portrait (only for Tier Cards 03-06, strictly contained in its own column) */}
          {activeCard >= 2 && (
            <div className="relative min-w-0 h-full overflow-hidden">
              <img
                src={alimFrontImg}
                alt="Alim Ul Karim"
                className="absolute left-0 right-0 bottom-0 top-[95px] w-full h-[calc(100%-95px)] object-cover object-[50%_15%] brightness-90"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 70%, #06070a 100%), linear-gradient(0deg, #06070a 0%, transparent 30%), linear-gradient(180deg, #06070a 0%, transparent 16%)",
                }}
              />
              <div className="absolute left-[32px] bottom-[64px] z-[2] flex flex-col gap-1.5">
                <div className="w-[36px] h-[3px] bg-[#ffa500] rounded-full" />
                <div className="text-[20px] font-bold text-white leading-tight">Alim</div>
                <div className="text-[13px] font-semibold text-[#ffa500] leading-tight">Chief Architect</div>
              </div>
            </div>
          )}

          {/* Column 2: Content */}
          <div
            className={`relative z-[2] flex flex-col justify-center ${
              activeCard >= 2
                ? "px-[36px] py-[40px]"
                : "max-w-[1400px] mx-auto px-[32px] pt-[30px] w-full"
            }`}
          >
            <div className="w-full grid grid-cols-12 gap-8 items-center">
          {/* LEFT COLUMN: Dynamic Executive Summary (syncs with activeCard) */}
          <div className="col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28, ease: presentationEase }}
              >
                <h1 className="font-heading text-[44px] font-bold tracking-tight text-white leading-[1.1] mb-4 whitespace-nowrap">
                  {left.titleBefore}
                  <span className="relative inline-block px-3 py-0.5">
                    <motion.span
                      key={`hl-bg-${activeCard}`}
                      initial={{ y: -38, opacity: 0, scale: 0.92 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 15,
                        delay: activeCard === 0 ? 1.9 : activeCard === 1 ? 3.4 : 0.25,
                      }}
                      className="absolute inset-0 rounded-xl bg-pres-accent shadow-[0_0_25px_rgba(255,173,1,0.35)]"
                      aria-hidden="true"
                    />
                    <motion.span
                      key={`hl-txt-${activeCard}`}
                      initial={{ color: "#ffffff" }}
                      animate={{ color: "#0a0b10" }}
                      transition={{
                        duration: 0.2,
                        delay: activeCard === 0 ? 1.98 : activeCard === 1 ? 3.48 : 0.3,
                      }}
                      className="relative z-10 font-extrabold"
                    >
                      {left.titleHighlight}
                    </motion.span>
                  </span>
                </h1>

                <p className="text-[19px] text-white/75 leading-relaxed mb-6">
                  {left.subtitle}
                </p>

                {/* Comparison Strip */}
                <div className="flex items-center justify-between px-5 py-3.5 rounded-2xl bg-white/[0.04] border border-white/10 mb-6 transition-all duration-300 hover:border-pres-accent/45 hover:bg-white/[0.07]">
                  <div className="flex items-center gap-3">
                    <span className="text-[16px] text-red-400/80 line-through font-mono">
                      {left.strike}
                    </span>
                    <span className="text-white/40">→</span>
                    <span className="text-[20px] font-black text-emerald-400 font-mono">
                      {left.target}
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-pres-accent/15 border border-pres-accent/35 text-pres-accent text-[12px] font-bold uppercase tracking-wider">
                    {left.badge}
                  </span>
                </div>

                {/* 2x2 KPI Grid */}
                <div className="grid grid-cols-2 gap-4 mb-7">
                  {left.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className={`group p-4 rounded-2xl border transition-all duration-300 hover:border-pres-accent/55 hover:bg-pres-accent/[0.08] hover:shadow-[0_0_20px_rgba(255,173,1,0.15)] ${
                        kpi.accent
                          ? "bg-pres-accent/10 border-pres-accent/40"
                          : "bg-pres-surface/85 border-white/10"
                      }`}
                    >
                      <div
                        className={`font-heading text-[28px] font-black leading-none mb-1.5 transition-colors duration-300 group-hover:text-pres-accent ${
                          kpi.accent ? "text-pres-accent" : "text-white"
                        }`}
                      >
                        {kpi.value}
                      </div>
                      <div className="text-[14px] text-white/70 font-medium transition-colors duration-300 group-hover:text-white/95">{kpi.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Action & Card Stepper Row */}
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-white/[0.05] border border-white/15">
                <button
                  type="button"
                  onClick={() => selectCard(Math.max(0, activeCard - 1))}
                  disabled={activeCard === 0}
                  aria-label="Previous card"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="px-3 font-mono text-[15px] font-bold text-white">
                  {activeCard + 1} / {CARDS.length}
                </span>
                <button
                  type="button"
                  onClick={() => selectCard(Math.min(CARDS.length - 1, activeCard + 1))}
                  disabled={activeCard === CARDS.length - 1}
                  aria-label="Next card"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowBreakdown(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-black font-bold text-[14px] hover:bg-pres-accent transition-colors cursor-pointer shadow-lg"
              >
                <span>View Tier Breakdown</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Stacked Card Deck (7 cols) */}
          <div className="col-span-7 relative h-[640px] flex items-center">
            {CARDS.map((card, idx) => {
              const offset = idx - activeCard;
              const isActive = idx === activeCard;
              const isBehind = offset > 0;
              const isPassed = offset < 0;
              const isTierCard = idx >= 2;
              const tierData = isTierCard ? TIER_CARDS[idx - 2] : null;

              return (
                <motion.div
                  key={card.id}
                  onClick={() => isBehind && selectCard(idx)}
                  animate={{
                    x: isPassed ? -150 : offset * 48,
                    y: isPassed ? -12 : offset * 4,
                    rotate: isPassed ? -5 : offset * 1.6,
                    scale: isPassed ? 0.9 : 1 - Math.abs(offset) * 0.045,
                    opacity:
                      isPassed || (activeCard < 2 && isTierCard)
                        ? 0
                        : offset > 3
                          ? 0
                          : 1 - Math.abs(offset) * 0.2,
                    zIndex: CARDS.length - Math.abs(offset),
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  style={{
                    pointerEvents:
                      isActive || (isBehind && offset <= 3 && !(activeCard < 2 && isTierCard))
                        ? "auto"
                        : "none",
                  }}
                  className={`absolute rounded-[32px] border-2 overflow-hidden flex flex-col justify-between shadow-[0_30px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl ${
                    tierData
                      ? `left-[135px] w-[460px] h-[680px] bg-gradient-to-b ${tierData.theme} ${!isActive ? "cursor-pointer" : ""}`
                      : `left-0 w-[760px] h-[600px] ${
                          isActive
                            ? "bg-[#111218]/95 border-pres-accent/55"
                            : "bg-[#0b0c10]/90 border-white/15 hover:border-pres-accent/40 cursor-pointer"
                        }`
                  }`}
                >
                  {/* CARD 01: Cinematic Full-Bleed Portrait -> Blend + Right-Side Sequential Text */}
                  {idx === 0 && (
                    <div className="relative w-full h-full flex flex-col justify-between p-9">
                      <motion.img
                        src={alimCinematicImg}
                        alt="Alim Ul Karim"
                        initial={{ scale: 0.96, filter: "brightness(1.05)" }}
                        animate={{
                          scale: card1Stage >= 1 ? 0.92 : 0.96,
                          x: card1Stage >= 1 ? -45 : 0,
                          filter: card1Stage >= 1 ? "brightness(0.82)" : "brightness(1.05)",
                        }}
                        transition={{ duration: 0.9, ease: presentationEase }}
                        className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
                      />
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: card1Stage >= 1 ? 1 : 0 }}
                        transition={{ duration: 0.8, ease: presentationEase }}
                        className="absolute inset-0 bg-gradient-to-l from-[#0a0b10]/95 via-[#0a0b10]/60 to-transparent"
                      />
                      <motion.div
                        initial={{ opacity: 0.15 }}
                        animate={{ opacity: card1Stage >= 1 ? 0.85 : 0.15 }}
                        transition={{ duration: 0.8, ease: presentationEase }}
                        className="absolute inset-0 bg-gradient-to-t from-[#0a0b10]/90 via-transparent to-[#0a0b10]/30"
                      />

                      <div className="relative z-10 h-4" />

                      <div className="relative z-10 my-auto ml-auto text-right max-w-[420px] flex flex-col items-end">
                        <motion.h2
                          initial={{ opacity: 0, x: 36 }}
                          animate={{
                            opacity: card1Stage >= 1 ? 1 : 0,
                            x: card1Stage >= 1 ? 0 : 36,
                          }}
                          transition={{ duration: 0.45, ease: presentationEase }}
                          className="font-heading text-[48px] font-black text-white leading-none mb-2.5 transition-colors duration-300 hover:text-pres-accent cursor-default"
                        >
                          Alim Ul Karim
                        </motion.h2>
                        <motion.p
                          initial={{ opacity: 0, x: 36 }}
                          animate={{
                            opacity: card1Stage >= 2 ? 1 : 0,
                            x: card1Stage >= 2 ? 0 : 36,
                          }}
                          transition={{ duration: 0.45, ease: presentationEase }}
                          className="text-[20px] font-semibold text-pres-accent mb-4"
                        >
                          Chief Software Architect · 20+ Yrs
                        </motion.p>
                        <motion.p
                          initial={{ opacity: 0, x: 36 }}
                          animate={{
                            opacity: card1Stage >= 3 ? 1 : 0,
                            x: card1Stage >= 3 ? 0 : 36,
                          }}
                          transition={{ duration: 0.45, ease: presentationEase }}
                          className="text-[16px] text-white/85 leading-relaxed transition-colors duration-300 hover:text-pres-accent cursor-default"
                        >
                          Architect for 10M+ user platforms. Personally vets every developer and governs weekly code quality.
                        </motion.p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/15 text-[13px] font-mono uppercase tracking-wider">
                        <span className="text-pres-accent font-bold">● Active Selection</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            selectCard(1);
                          }}
                          className="text-white/80 hover:text-white transition-colors cursor-pointer"
                        >
                          Next: Delivery Standards →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* CARD 02: Sequential Center-to-Stack Reveal -> Final Stage with Descriptions */}
                  {idx === 1 && (
                    <div className="w-full h-full flex flex-col justify-between p-9">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="px-3.5 py-1 rounded-full bg-pres-accent/15 border border-pres-accent/35 text-pres-accent font-mono text-[13px] font-bold tracking-wider">
                            CARD 02
                          </span>
                          <span className="text-[15px] font-semibold text-white/60 uppercase tracking-wider">
                            Delivery Standards
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setStdStage(0);
                            window.setTimeout(() => setStdStage(1), 50);
                          }}
                          aria-label="Replay standards"
                          className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/60 hover:text-white cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="relative flex-1 flex flex-col justify-center gap-4 my-4">
                        {DELIVERY_STANDARDS.map((item, sIdx) => {
                          const Icon = item.icon;
                          const itemStep = sIdx + 1;
                          const isVisible = stdStage >= itemStep;
                          const isCentered = stdStage === itemStep;
                          const isFinal = stdStage >= 4;

                          return (
                            <motion.div
                              key={item.title}
                              initial={false}
                              animate={{
                                opacity: isVisible ? 1 : 0,
                                y: !isVisible ? 30 : 0,
                                scale: isCentered ? 1.04 : 1,
                              }}
                              transition={{ duration: 0.45, ease: presentationEase }}
                              className={`group px-6 py-5 rounded-2xl border flex items-center justify-between gap-6 transition-all duration-300 hover:bg-pres-accent/[0.1] hover:border-pres-accent/55 hover:shadow-[0_0_24px_rgba(255,173,1,0.18)] ${
                                isCentered
                                  ? "bg-pres-accent/15 border-pres-accent/60 shadow-[0_0_30px_rgba(255,173,1,0.2)]"
                                  : "bg-white/[0.04] border-white/12"
                              }`}
                            >
                              <div className="flex items-center gap-5">
                                <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/35 flex items-center justify-center text-pres-accent shrink-0">
                                  <Icon className="w-6 h-6" />
                                </div>
                                <div>
                                  <span className="font-heading text-[24px] font-bold text-white tracking-tight block">
                                    {item.title}
                                  </span>
                                  {isFinal && (
                                    <motion.p
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      transition={{ duration: 0.35, ease: presentationEase }}
                                      className="text-[15px] text-white/75 leading-snug mt-1"
                                    >
                                      {item.desc}
                                    </motion.p>
                                  )}
                                </div>
                              </div>
                              {isFinal && (
                                <motion.span
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ duration: 0.3, ease: presentationEase }}
                                  className="shrink-0 px-3.5 py-1.5 rounded-xl bg-white/[0.06] border border-white/15 font-mono text-[13px] font-bold text-white"
                                >
                                  {item.badge}
                                </motion.span>
                              )}
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/10 text-[13px] font-mono uppercase tracking-wider">
                        <span className="text-pres-accent font-bold">● Active Selection</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            selectCard(2);
                          }}
                          className="text-white/75 hover:text-white transition-colors cursor-pointer"
                        >
                          Next: Tier 1 — Starter →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* CARDS 03-06: Individual Swapping Tier Cards (Managed Service Style) */}
                  {tierData && (
                    <div className="relative w-full h-full flex flex-col justify-between p-9">
                      <div className="relative z-10 flex items-center justify-between">
                        <h3 className="font-heading text-[34px] font-bold text-white leading-tight">
                          {tierData.title}
                        </h3>
                      </div>

                      <div className="relative z-10 space-y-4 my-auto">
                        {tierData.rows.map((row) => (
                          <div
                            key={row.label}
                            className={`group flex items-center justify-between px-5 py-4 rounded-2xl bg-white/[0.05] border ${tierData.rowBorder} transition-all duration-300 hover:bg-white/[0.09] hover:border-pres-accent/60 hover:shadow-[0_0_22px_rgba(255,173,1,0.18)]`}
                          >
                            <span
                              className={`font-mono text-[12px] font-semibold tracking-wider uppercase transition-colors group-hover:text-white ${tierData.labelColor}`}
                            >
                              {row.label}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className="font-heading text-[20px] font-bold text-white">
                                {row.value}
                              </span>
                              <CheckCircle2 className={`w-5 h-5 shrink-0 transition-transform duration-300 group-hover:scale-110 ${tierData.iconColor}`} />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/15 text-[13px] font-mono uppercase tracking-wider">
                        <span className="text-white/75 font-bold">ACTIVE SELECTION</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (idx < CARDS.length - 1) selectCard(idx + 1);
                            else setShowBreakdown(true);
                          }}
                          className={`font-bold hover:text-white transition-colors cursor-pointer ${tierData.iconColor}`}
                        >
                          {tierData.footerAction}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
            </div>
          </div>
        </div>
      </div>

        {/* Optional On-Demand Tier Breakdown Overlay */}
        <AnimatePresence>
          {showBreakdown && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBreakdown(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-8"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[920px] rounded-3xl bg-[#111218] border border-pres-accent/40 p-8 shadow-2xl"
              >
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
                  <div>
                    <span className="text-[12px] font-mono uppercase tracking-widest text-pres-accent font-bold">
                      $0 Additional Invoice
                    </span>
                    <h3 className="font-heading text-[28px] font-bold text-white">
                      Chief Architect Allocation by Tier
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowBreakdown(false)}
                    aria-label="Close breakdown"
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {TIER_BONUSES.map((tb) => (
                    <div
                      key={tb.label}
                      className="flex items-center justify-between px-6 py-4 rounded-2xl bg-white/[0.03] border border-white/10"
                    >
                      <div className="font-heading text-[18px] font-bold text-white w-[240px]">
                        {tb.label}
                      </div>
                      <div className="text-[16px] text-white/75 font-mono">{tb.pay}</div>
                      <div className="px-3.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 font-mono text-[15px] font-bold">
                        🎁 {tb.bonus}
                      </div>
                      <div className="font-mono text-[15px] font-bold text-white flex items-center gap-2">
                        <Clock className="w-4 h-4 text-pres-accent" />
                        <span>{tb.hours}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom subtle accent hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};

export default PremiumExpertSlideV2;
