import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TierDetailSlide } from "@/slides/TierDetailSlide";
import { TierPlanDetail } from "@/slides/TierPlanDetail";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ArrowRight, ArrowLeft, Sparkles, ShieldCheck, Info } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, staggerDelay, presentationEase } from "@/lib/presentationMotion";
import { TierKey } from "@/data/tierFeatures";
import {
  getUrlOffer,
  isDiscounted,
  anyUrlHighlight,
  formatOfferPrice,
  offerBadgeText,
} from "@/lib/urlOffers";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { UsdNote } from "@/components/presentation/UsdNote";

interface PricingTiersSlideProps {
  onNavigate?: (index: number) => void;
}

interface DiagnosticQuestion {
  id: "architecture" | "velocity" | "leadership";
  question: string;
  sub: string;
  targetTierIndex: number;
  tierKey: "skilled" | "growth" | "leadership";
  tierName: string;
  tierPrice: string;
}

const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "architecture",
    question: "Is brittle AI logic or database crashes threatening your releases?",
    sub: "You need a System Architect & Designer to harden schema & mentor junior devs.",
    targetTierIndex: 1, // Tier 3.A
    tierKey: "skilled",
    tierName: "Tier 3.A — System Architect",
    tierPrice: "$6,800/mo",
  },
  {
    id: "velocity",
    question: "Is your backlog piling up with nobody to clear daily sprint PRs?",
    sub: "You need an Autonomous Feature Developer who breaks down tasks 2x faster.",
    targetTierIndex: 0, // Tier 2
    tierKey: "growth",
    tierName: "Tier 2 — Autonomous Growth",
    tierPrice: "$4,299/mo",
  },
  {
    id: "leadership",
    question: "Are you managing 10+ devs with no CTO or architectural governance?",
    sub: "You need a Fractional CTO & Director with 2 included automated QA engineers.",
    targetTierIndex: 2, // Tier 3.B
    tierKey: "leadership",
    tierName: "Tier 3.B — Fractional CTO",
    tierPrice: "$7,500/mo",
  },
];

export const PricingTiersSlide: React.FC<PricingTiersSlideProps> = () => {
  const [overlay, setOverlay] = useState<null | "compare" | number>(null);
  const [activeDiagnosis, setActiveDiagnosis] = useState<"all" | "architecture" | "velocity" | "leadership">("all");
  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const compareOpen = overlay !== null;
  const setCompareOpen = (open: boolean) => setOverlay(open ? "compare" : null);

  useEffect(() => {
    window.__comparisonOpen = compareOpen;
    if (!compareOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setCompareOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__comparisonOpen = false;
    };
  }, [compareOpen]);

  const tiers = [
    {
      name: "Tier 2 — Growth Engine",
      roleTitle: "Autonomous Feature Developer",
      key: "growth" as TierKey,
      meaning: "2x faster execution. Breaks down tasks and mentors 2 junior devs.",
      experience: "2–3+ Years Experience",
      expHighlight: "Industrial Experience",
      price: "$4,299",
      priceSuffix: "/mo",
      hours: "160 hrs/month",
      badge: null,
      highlight: activeDiagnosis === "velocity",
      diagnosisCategory: "velocity",
      position: "left" as const,
      features: [
        "2x faster than junior coders",
        "Autonomous task breakdown",
        "Mentors up to 2 developers",
        "Full sprint velocity & daily standups",
      ],
    },
    {
      name: "Tier 3.A — Skilled Architect",
      roleTitle: "System Architect & Designer",
      key: "skilled" as TierKey,
      meaning: "System Architect who commands architecture & mentors 3–5 engineers.",
      experience: "7–15+ Years Experience",
      expHighlight: "10+ Years Coding Mastery",
      price: "$6,800–$8,000",
      priceSuffix: "/mo",
      hours: "160 hrs/month",
      badge: "BEST VALUE",
      highlight: activeDiagnosis === "all" || activeDiagnosis === "architecture",
      diagnosisCategory: "architecture",
      position: "center" as const,
      features: [
        "System Architecture & DB Scaling",
        "Mentors & manages 3–5 engineers",
        "Audits & fixes fragile AI logic",
        "King-Level focus · Zero burnout",
      ],
    },
    {
      name: "Tier 3.B — Leadership / CTO",
      roleTitle: "Chief Architect & Director",
      key: "leadership" as TierKey,
      meaning: "Fractional CTO managing up to 15 developers with included QA.",
      experience: "7–15+ Years Leadership",
      expHighlight: "Enterprise Governance",
      price: "$7,500–$10,000",
      priceSuffix: "/mo",
      hours: "160 hrs/month",
      badge: null,
      highlight: activeDiagnosis === "leadership",
      diagnosisCategory: "leadership",
      position: "right" as const,
      features: [
        "Manages up to 15 developers",
        "Fractional CTO strategic oversight",
        "2 Embedded QA automation engineers",
        "High-reliability institutional SLA",
      ],
    },
  ];

  const urlOffer = getUrlOffer();
  const effectiveTiers = tiers.map((tier) => {
    if (!urlOffer) return tier;
    const discounted = isDiscounted(tier.key, urlOffer);
    const highlighted = anyUrlHighlight(tier.key, urlOffer);
    return {
      ...tier,
      price: discounted ? formatOfferPrice(tier.key, urlOffer) : tier.price,
      wasPrice: discounted ? tier.price : undefined,
      offerBadge: discounted ? offerBadgeText(tier.key, urlOffer) : undefined,
      highlight: highlighted,
      badge: highlighted && !tier.badge ? "FEATURED" : tier.badge,
    };
  });

  return (
    <>
      <ScaledSlide>
        <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans">
          <SlideHeader />

          {/* Ambient subtle lighting - toned down for calm luxury */}
          <div className="pointer-events-none absolute left-1/2 top-[180px] -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-pres-accent/[0.04] blur-[180px]" />

          {/* Header & Diagnostic Mirror */}
          <motion.div {...fadeUp(0)} className="absolute left-[80px] right-[80px] top-[60px] z-20 flex items-end justify-between">
            <div className="flex flex-col">
              <div className="flex items-center gap-4 mb-1">
                <h1 className="font-heading text-[46px] font-bold text-white tracking-tight">
                  Choose Your <span className="text-pres-accent">Engineering Plan</span>
                </h1>
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pres-accent/15 border border-pres-accent/30 text-pres-accent text-[13px] font-bold tracking-widest uppercase">
                  <ShieldCheck className="w-4 h-4" /> 14-Day Risk-Free Trial
                </span>
              </div>
              <p className="text-[17px] text-pres-text-muted">
                Zero US overhead. Dedicated top 1% engineering talent living a King-Level life in Asia with 100% focused energy.
              </p>
            </div>

            {/* Interactive Self-Persuasion Diagnostic Selector */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuestionModalOpen(true);
                  setCurrentQuestionIdx(0);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-extrabold text-[14px] shadow-[0_0_25px_rgba(255,173,1,0.45)] hover:scale-105 transition-all border border-yellow-200"
              >
                <Sparkles className="w-4 h-4 fill-black" />
                <span>Find Your Exact Plan</span>
              </button>

              <div className="flex items-center gap-2 bg-[#0d0e15]/90 p-1.5 rounded-2xl border border-white/15 backdrop-blur-md shadow-xl">
                <span className="px-3 text-[12px] font-mono uppercase tracking-wider text-pres-accent font-bold">
                  DIAGNOSE:
                </span>
                <button
                  type="button"
                  onClick={() => setActiveDiagnosis(activeDiagnosis === "architecture" ? "all" : "architecture")}
                  className={`px-3.5 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                    activeDiagnosis === "architecture"
                      ? "bg-pres-accent text-pres-bg pres-dark-safe-accent shadow-[0_0_15px_rgba(255,173,1,0.5)]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  Brittle Architecture
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDiagnosis(activeDiagnosis === "velocity" ? "all" : "velocity")}
                  className={`px-3.5 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                    activeDiagnosis === "velocity"
                      ? "bg-pres-accent text-pres-bg pres-dark-safe-accent shadow-[0_0_15px_rgba(255,173,1,0.5)]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  Heavy Backlog
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDiagnosis(activeDiagnosis === "leadership" ? "all" : "leadership")}
                  className={`px-3.5 py-1.5 rounded-xl text-[13px] font-bold transition-all ${
                    activeDiagnosis === "leadership"
                      ? "bg-pres-accent text-pres-bg pres-dark-safe-accent shadow-[0_0_15px_rgba(255,173,1,0.5)]"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  10+ Dev Leadership
                </button>
              </div>
            </div>
          </motion.div>

          {/* 3-Column Tier Cards Grid */}
          <TooltipProvider>
            <div className="absolute left-[80px] right-[80px] top-[195px] bottom-[75px] z-10 grid grid-cols-3 gap-8 items-stretch">
              {effectiveTiers.map((tier, idx) => (
                <div key={idx} className="flex flex-col h-full">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <motion.div
                        role="button"
                        tabIndex={0}
                        aria-label={`View ${tier.name} details`}
                        onClick={(e) => { e.stopPropagation(); setOverlay(idx); }}
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: staggerDelay(idx, 0.25, 0.1), duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className={`group cursor-pointer relative flex flex-col justify-between h-full p-8 rounded-3xl border-2 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] shadow-xl ${
                          tier.highlight
                            ? "bg-gradient-to-b from-[#16130d] via-pres-surface to-[#0d0d10] border-pres-accent/35 shadow-[0_0_24px_rgba(255,173,1,0.10)] hover:border-pres-accent/60 hover:shadow-[0_0_32px_rgba(255,173,1,0.16)]"
                            : "bg-pres-surface/95 border-white/10 hover:border-pres-accent/35 hover:bg-pres-surface hover:shadow-[0_0_20px_rgba(255,173,1,0.08)]"
                        }`}
                      >
                        {/* Top Corner Badge for Best Value - Highly Illuminated & Prominent */}
                        {tier.badge && (
                          <div className="absolute -top-3.5 right-6 px-5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-pres-bg pres-dark-safe-accent text-[14px] font-black tracking-widest uppercase flex items-center gap-2 shadow-[0_0_30px_rgba(255,173,1,0.7)] border-2 border-white/60">
                            <Award className="w-4 h-4 fill-current stroke-[2.5]" />
                            <span>{tier.badge}</span>
                          </div>
                        )}

                        <div>
                          {/* Tier Title */}
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-[18px] font-black uppercase tracking-[0.14em] text-white">
                              {tier.name}
                            </h3>
                          </div>

                          {/* Role Specific Title */}
                          <div className="text-[15px] font-bold text-pres-accent mb-3">
                            {tier.roleTitle}
                          </div>

                          {/* Experience Subtitle - BOLD & HIGH CONTRAST */}
                          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-xl bg-pres-accent/15 border border-pres-accent/40 mb-3 shadow-sm">
                            <span className="text-[16px] font-black text-amber-300">
                              {tier.experience}
                            </span>
                            <span className="text-[12px] font-mono text-white/70 uppercase">
                              · {tier.expHighlight}
                            </span>
                          </div>

                          {/* Clean, Elegant Pure White Price Amount */}
                          <div className="flex items-baseline gap-1.5 my-2">
                            <span className="font-heading font-medium leading-none tracking-tight text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.18)] text-[38px]">
                              {tier.price}
                            </span>
                            <span className="text-[20px] text-white/70 font-normal">
                              {tier.priceSuffix}
                            </span>
                          </div>

                          {/* Struck Price when discounted */}
                          {tier.wasPrice && (
                            <div className="mb-2 flex items-center gap-3">
                              <span className="text-[20px] text-pres-text-muted line-through font-mono">
                                {tier.wasPrice}{tier.priceSuffix}
                              </span>
                              <span className="rounded-full bg-pres-accent px-2.5 py-0.5 text-[14px] font-bold text-pres-bg pres-dark-safe-accent">
                                {tier.offerBadge}
                              </span>
                            </div>
                          )}

                          {/* High-Definition 160 hrs Commitment Badge */}
                          <div className="mt-4 mb-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-black/60 border border-pres-accent/40 shadow-inner">
                            <span className="h-2 w-2 rounded-full bg-pres-accent animate-pulse" />
                            <span className="font-mono text-[16px] font-bold tracking-wide text-white">
                              {tier.hours.toUpperCase()}
                            </span>
                          </div>

                          {/* Divider */}
                          <div className="h-px w-full bg-white/10 mb-5" />

                          {/* Features List with crisp contrast and glowing checks */}
                          <ul className="space-y-4">
                            {tier.features.map((f, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-3.5">
                                <div className="mt-1 w-6 h-6 rounded-full bg-pres-accent/15 border border-pres-accent/40 flex items-center justify-center shrink-0">
                                  <CheckCircle2 className="h-4 w-4 text-pres-accent" />
                                </div>
                                <span className="text-[21px] font-bold text-white leading-snug tracking-wide">
                                  {f}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* High-Impact Interactive Card Action Pill */}
                        <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-pres-accent group-hover:text-white transition-colors">
                          <span className="text-[17px] font-bold tracking-wide">Explore Execution Matrix</span>
                          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-pres-accent/15 border border-pres-accent/30 group-hover:bg-pres-accent group-hover:text-pres-bg transition-all">
                            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </motion.div>
                    </TooltipTrigger>

                    {/* Luxurious Floating Preview Box on Card Hover: side="top", solid obsidian, no overlap with neighbors */}
                    <TooltipContent
                      side="top"
                      sideOffset={14}
                      className="w-[360px] p-5 text-left rounded-2xl bg-[#090a10] border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.98)] z-[300]"
                    >
                      <div className="flex items-center justify-between gap-3 mb-1.5">
                        <span className="font-heading text-[19px] font-bold text-white tracking-tight">
                          {tier.name}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-white/90 font-mono text-[12px] font-semibold">
                          {tier.experience}
                        </span>
                      </div>
                      <p className="text-[14px] leading-relaxed text-white/80 font-medium mb-3">
                        {tier.meaning}
                      </p>
                      <div className="flex items-baseline gap-2 pt-2.5 border-t border-white/10">
                        <span className="font-heading text-[22px] font-extrabold text-white">
                          {tier.price}
                        </span>
                        <span className="text-[14px] text-white/60 font-semibold">
                          {tier.priceSuffix}
                        </span>
                        <span className="ml-auto text-[12px] text-white/60 font-mono font-medium">
                          {tier.hours}
                        </span>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </div>
              ))}
            </div>
          </TooltipProvider>

          <UsdNote />

          {/* Bottom subtle accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
        </div>
      </ScaledSlide>

      {/* Interactive Self-Persuasion Diagnostic Question Modal */}
      {questionModalOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Sprint Bottleneck Diagnostic"
            className="fixed inset-0 z-[250] bg-black/85 backdrop-blur-xl flex items-center justify-center p-8 select-none"
            onClick={(e) => {
              e.stopPropagation();
              setQuestionModalOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-[780px] rounded-3xl bg-[#0c0d16] border-2 border-pres-accent/40 shadow-[0_20px_80px_rgba(0,0,0,0.95)] p-10 text-white overflow-hidden"
            >
              {/* Golden Ambient Accent */}
              <div className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-pres-accent/10 blur-[100px]" />

              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pres-accent/15 border border-pres-accent/30 text-pres-accent text-[12px] font-bold tracking-widest uppercase">
                  <Sparkles className="w-4 h-4" /> SPRINT DIAGNOSTIC · STEP {currentQuestionIdx + 1} OF {DIAGNOSTIC_QUESTIONS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setQuestionModalOpen(false)}
                  className="text-white/50 hover:text-white text-[14px] font-mono px-3 py-1 rounded-lg hover:bg-white/10 transition-colors"
                >
                  ESC / CLOSE
                </button>
              </div>

              {/* The Diagnostic Question */}
              <div className="mb-8">
                <h2 className="text-[28px] font-bold text-white tracking-tight leading-snug mb-3">
                  "{DIAGNOSTIC_QUESTIONS[currentQuestionIdx].question}"
                </h2>
                <p className="text-[16px] text-white/70">
                  {DIAGNOSTIC_QUESTIONS[currentQuestionIdx].sub}
                </p>
              </div>

              {/* Yes / No Interactive Action Buttons */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const q = DIAGNOSTIC_QUESTIONS[currentQuestionIdx];
                    setActiveDiagnosis(q.id);
                    setQuestionModalOpen(false);
                    setOverlay(q.targetTierIndex);
                  }}
                  className="flex-1 py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-black font-extrabold text-[18px] tracking-wide shadow-[0_0_30px_rgba(255,173,1,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-yellow-200"
                >
                  <CheckCircle2 className="w-5 h-5 fill-black" />
                  <span>YES — MATCH MY PLAN ({DIAGNOSTIC_QUESTIONS[currentQuestionIdx].tierPrice})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (currentQuestionIdx < DIAGNOSTIC_QUESTIONS.length - 1) {
                      setCurrentQuestionIdx((i) => i + 1);
                    } else {
                      // Cycle back to beginning or explore Tier 2
                      setActiveDiagnosis("velocity");
                      setQuestionModalOpen(false);
                    }
                  }}
                  className="px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white/80 hover:text-white font-bold text-[16px] transition-all"
                >
                  NO, NEXT QUESTION →
                </button>
              </div>

              {/* Step indicator dots */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {DIAGNOSTIC_QUESTIONS.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => setCurrentQuestionIdx(dotIdx)}
                    className={`h-2 rounded-full transition-all ${
                      dotIdx === currentQuestionIdx
                        ? "w-8 bg-pres-accent"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>,
          document.body
        )}

      {/* Detail Overlay Portal */}
      {compareOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={overlay === "compare" ? "Features comparison" : "Plan details"}
            className="fixed inset-0 z-[200] bg-pres-bg"
            onClick={(e) => e.stopPropagation()}
          >
            {overlay === "compare" ? (
              <TierDetailSlide />
            ) : (
              <TierPlanDetail
                tiers={effectiveTiers}
                index={overlay as number}
                onSelect={(i) => setOverlay(i)}
                onCompare={() => setOverlay("compare")}
              />
            )}
            <motion.button
              type="button"
              autoFocus
              onClick={() => setCompareOpen(false)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.25, ease: presentationEase }}
              className="fixed right-8 top-8 z-[210] inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0e0e14]/90 backdrop-blur-md px-5 py-2 font-heading text-[15px] font-medium text-white/80 hover:text-white hover:border-pres-accent/60 hover:bg-pres-accent/15 transition-all shadow-md"
            >
              <ArrowLeft className="h-4 w-4 text-pres-accent" />
              <span>Back to Plans</span>
            </motion.button>
          </div>,
          document.body
        )}
    </>
  );
};
export default PricingTiersSlide;
