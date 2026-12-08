import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TierDetailSlide } from "@/slides/TierDetailSlide";
import { TierPlanDetail } from "@/slides/TierPlanDetail";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Info } from "lucide-react";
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
import {
  getDiagnosticAnswers,
  subscribeDiagnostic,
  getRecommendedTierKey,
} from "@/lib/diagnosticStore";

interface PricingTiersSlideProps {
  onNavigate?: (index: number) => void;
}

export const PricingTiersSlide: React.FC<PricingTiersSlideProps> = () => {
  const [overlay, setOverlay] = useState<null | "compare" | number>(() => {
    try {
      const t = new URLSearchParams(window.location.search).get("tier");
      if (t === "compare") return "compare";
      if (t === "0" || t === "1" || t === "2") return parseInt(t, 10);
    } catch { /* ignore */ }
    return null;
  });

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has("card")) {
        params.delete("card");
        const next = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname;
        window.history.replaceState(null, "", next);
      }
    } catch { /* ignore */ }
  }, []);
  const [diagnosticAnswers, setDiagnosticAnswers] = useState(getDiagnosticAnswers());
  const compareOpen = overlay !== null;
  const setCompareOpen = (open: boolean) => setOverlay(open ? "compare" : null);

  useEffect(() => {
    return subscribeDiagnostic(() => {
      setDiagnosticAnswers(getDiagnosticAnswers());
    });
  }, []);

  const prescribedTier = getRecommendedTierKey();
  const [activeDiagnosis, setActiveDiagnosis] = useState<"all" | "architecture" | "velocity" | "leadership">(() => {
    if (prescribedTier === "skilled") return "architecture";
    if (prescribedTier === "growth") return "velocity";
    if (prescribedTier === "leadership") return "leadership";
    return "all";
  });

  useEffect(() => {
    if (prescribedTier === "skilled") setActiveDiagnosis("architecture");
    else if (prescribedTier === "growth") setActiveDiagnosis("velocity");
    else if (prescribedTier === "leadership") setActiveDiagnosis("leadership");
  }, [prescribedTier]);

  // Handle browser back/forward and mouse back button (popstate + mouseup auxclick)
  useEffect(() => {
    // 1. Sync URL state with overlay
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tierParam = params.get("tier");
      if (tierParam === "compare") {
        setOverlay("compare");
      } else if (tierParam === "0" || tierParam === "1" || tierParam === "2") {
        setOverlay(parseInt(tierParam, 10));
      } else {
        setOverlay(null);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Sync overlay changes to URL query param (?tier=0, ?tier=1, ?tier=2, or ?tier=compare)
  const openOverlay = (target: "compare" | number) => {
    const params = new URLSearchParams(window.location.search);
    params.set("tier", target.toString());
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({ tier: target }, "", newUrl);
    setOverlay(target);
  };

  const closeOverlay = () => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("tier")) {
      params.delete("tier");
      const newUrl = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname;
      window.history.pushState(null, "", newUrl);
    }
    setOverlay(null);
  };

  // Keep window.__closeOverlay updated on every render
  useEffect(() => {
    window.__closeOverlay = overlay !== null ? closeOverlay : undefined;
    window.__comparisonOpen = overlay !== null;
    return () => {
      window.__closeOverlay = undefined;
      window.__comparisonOpen = false;
    };
  }, [overlay]);

  // Listen for Mouse Back Button (auxclick with button === 3 or 4) and Escape key
  useEffect(() => {
    if (!compareOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeOverlay();
      }
    };

    const onMouseAux = (e: MouseEvent) => {
      // Button 3 is standard Browser Back button on mice
      if (e.button === 3) {
        e.preventDefault();
        e.stopPropagation();
        closeOverlay();
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("mouseup", onMouseAux);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mouseup", onMouseAux);
      window.__comparisonOpen = false;
      window.__closeOverlay = undefined;
    };
  }, [compareOpen]);

  const tiers = [
    {
      code: "T#2",
      name: "Tier 2 — Growth Engine",
      roleTitle: "Autonomous Feature Developer",
      key: "growth" as TierKey,
      meaning: "2x faster execution. Breaks down tasks and mentors 2 junior devs.",
      experience: "2–3+ Yrs Exp",
      price: "$4,299",
      priceSuffix: "/mo",
      hours: "160 hrs/mo Dedicated",
      badge: null,
      matrixAction: "Explore Velocity Matrix",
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
      code: "T#3A",
      name: "Tier 3.A — Skilled Architect",
      roleTitle: "System Architect & Designer",
      key: "skilled" as TierKey,
      meaning: "System Architect who commands architecture & mentors 3–5 engineers.",
      experience: "7–15+ Yrs Exp",
      price: "$6,800–$8,000",
      priceSuffix: "/mo",
      hours: "160 hrs/mo Dedicated",
      badge: "BEST VALUE",
      matrixAction: "Explore Architecture Matrix",
      highlight: activeDiagnosis === "all" || activeDiagnosis === "architecture",
      diagnosisCategory: "architecture",
      position: "center" as const,
      features: [
        "System Architecture & DB Scaling",
        "Mentors & manages 3–5 engineers",
        "Audits & fixes fragile AI logic",
        "100% Dedicated focus · Zero context loss",
      ],
    },
    {
      code: "T#3B",
      name: "Tier 3.B — Leadership / CTO",
      roleTitle: "Chief Architect & Director",
      key: "leadership" as TierKey,
      meaning: "Fractional CTO managing up to 15 developers with included QA.",
      experience: "7–15+ Yrs Exp",
      price: "$7,500–$10,000",
      priceSuffix: "/mo",
      hours: "160 hrs/mo Dedicated",
      badge: null,
      matrixAction: "Explore Leadership Matrix",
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

          {/* Header */}
          <motion.div {...fadeUp(0)} className="absolute left-[80px] right-[80px] top-[100px] z-20 flex items-center justify-between">
            <div className="flex flex-col">
              <h1 className="font-heading text-[48px] font-bold text-white tracking-tight leading-tight">
                Choose Your <span className="text-pres-accent">Engineering Plan</span>
              </h1>
            </div>
          </motion.div>

          {/* 3-Column Tier Cards Grid */}
          <div className="absolute left-[80px] right-[80px] top-[195px] bottom-[75px] z-10 grid grid-cols-3 gap-8 items-stretch">
            {effectiveTiers.map((tier, idx) => (
              <div key={idx} className="flex flex-col h-full">
                <motion.div
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${tier.name} details`}
                  onClick={(e) => { e.stopPropagation(); openOverlay(idx); }}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: staggerDelay(idx, 0.25, 0.1), duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`group cursor-pointer relative flex flex-col justify-between h-full p-8 rounded-3xl border-2 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] shadow-xl ${
                    tier.highlight
                      ? "bg-gradient-to-b from-[#18140c] via-pres-surface to-[#0e0e12] border-amber-500/60 shadow-[0_0_36px_rgba(255,173,1,0.22),inset_0_1px_1px_rgba(255,255,255,0.15)] hover:border-amber-400 hover:shadow-[0_0_48px_rgba(255,173,1,0.38)]"
                      : "bg-pres-surface/95 border-white/10 hover:border-amber-400/60 hover:bg-[#12131b] hover:shadow-[0_0_32px_rgba(255,173,1,0.22)]"
                  }`}
                >
                  {/* Subtle breathing aura behind the highlighted Best Value card */}
                  {tier.highlight && (
                    <motion.div
                      aria-hidden
                      animate={{
                        opacity: [0.35, 0.65, 0.35],
                        scale: [0.99, 1.018, 0.99],
                      }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -inset-1 rounded-[26px] bg-gradient-to-b from-amber-500/25 via-amber-500/10 to-transparent blur-xl -z-10"
                    />
                  )}

                  {/* Top Corner Badge for Best Value - Premium Amber/Gold Gradient matching deck theme */}
                  {tier.badge && (
                    <div className="absolute -top-3.5 right-6 px-5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-[#FFAD01] to-amber-500 text-slate-950 text-[14px] font-black tracking-widest uppercase flex items-center gap-2 shadow-[0_0_28px_rgba(255,173,1,0.65),0_4px_12px_rgba(0,0,0,0.5)] border-2 border-amber-200">
                      <Award className="w-4 h-4 fill-current stroke-[2.5]" />
                      <span>{tier.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Compact Bold Tier Code & Experience in Single Clean Row */}
                    <div className="flex items-baseline justify-between mb-3 pt-1">
                      <div className="flex items-baseline gap-3">
                        <span className="font-heading font-black text-[38px] text-white tracking-tight leading-none drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]">
                          {tier.code}
                        </span>
                        <span className="text-[17px] font-bold text-amber-300 font-mono tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                          {tier.experience}
                        </span>
                      </div>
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
                    <div className="mt-4 mb-6 inline-flex items-center gap-2 rounded-xl px-4 py-1.5 bg-black/60 border border-white/15 shadow-inner">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="font-mono text-[15px] font-bold tracking-wide text-white">
                        {tier.hours}
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-white/10 mb-5" />

                    {/* Features List with interactive bubble hover & golden check badges */}
                    <ul className="space-y-3 font-['Poppins',sans-serif]">
                      {tier.features.map((f, fIdx) => (
                        <motion.li
                          key={fIdx}
                          initial={{ opacity: 0, x: -14 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.35 + fIdx * 0.1,
                            duration: 0.45,
                            ease: presentationEase,
                          }}
                          className="group/item flex items-center gap-3.5 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-amber-400/40 hover:bg-white/[0.07] hover:scale-[1.02] hover:translate-x-1 hover:shadow-[0_4px_20px_rgba(255,173,1,0.15)] transition-all duration-300 ease-out cursor-pointer"
                        >
                          {/* Default: Yellow badge; Hover: Light glowing mint/white-cyan bubble effect */}
                          <div className="w-7 h-7 rounded-full bg-amber-400/10 border border-amber-400/35 flex items-center justify-center shrink-0 transition-all duration-300 group-hover/item:scale-125 group-hover/item:bg-gradient-to-tr group-hover/item:from-amber-200 group-hover/item:to-teal-200 group-hover/item:border-white group-hover/item:shadow-[0_0_14px_rgba(255,255,255,0.5)]">
                            <CheckCircle2 className="h-4 w-4 text-amber-300 stroke-[2.4] transition-colors duration-300 group-hover/item:text-slate-950" />
                          </div>
                          <span className="text-[21px] font-medium text-white/95 group-hover/item:text-white group-hover/item:translate-x-0.5 leading-snug tracking-normal transition-all duration-300">
                            {f}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* High-Impact Interactive Card Action Pill with Expanding Yellow Bubble */}
                  <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-white">
                    <span className="text-[17px] font-bold tracking-wide text-white/80 group-hover:text-pres-accent transition-colors">
                      {tier.matrixAction}
                    </span>
                    <div className="relative flex items-center justify-center">
                      <span className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 border border-white/20 text-white shadow-md transition-all duration-300 ease-out group-hover:w-12 group-hover:h-12 group-hover:bg-pres-accent group-hover:border-pres-accent group-hover:text-pres-bg group-hover:shadow-[0_0_28px_rgba(255,173,1,0.75)] group-hover:scale-110">
                        <ArrowRight className="w-4 h-4 group-hover:w-5 group-hover:h-5 transform group-hover:translate-x-0.5 transition-all duration-300" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Bottom Action & Trial Banner */}
          <div className="absolute left-[80px] right-[80px] bottom-[26px] z-10 flex items-center justify-between">
            <UsdNote />
            
            <div className="flex items-center gap-6">
              {/* Architecture Oversight Bonus Badge */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-[12.5px] font-bold tracking-wide">
                  Bonus: Free Chief Architect Guidance & Code Review included with all tiers
                </span>
              </div>

              <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-pres-surface/90 border border-pres-accent/30 shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                <ShieldCheck className="w-4 h-4 text-pres-accent" />
                <span className="text-[13px] font-bold text-white tracking-wide">
                  14-Day Risk-Free Trial:
                </span>
                <span className="text-[13px] text-white/70">
                  Full refund if we do not ship production PRs in your first 2 weeks.
                </span>
              </div>
            </div>
          </div>

          {/* Bottom subtle accent line */}
          <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
        </div>
      </ScaledSlide>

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
                onSelect={(i) => openOverlay(i)}
                onCompare={() => openOverlay("compare")}
                onClose={() => closeOverlay()}
              />
            )}
            <motion.button
              type="button"
              autoFocus
              onClick={() => closeOverlay()}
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
