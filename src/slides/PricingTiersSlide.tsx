import React, { useEffect, useState, useRef } from "react";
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
    if (typeof window === "undefined") return null;
    try {
      const params = new URLSearchParams(window.location.search);
      const tierParam = params.get("tier");
      if (tierParam === "compare") return "compare";
      if (tierParam === "0" || tierParam === "growth") return 0;
      if (tierParam === "1" || tierParam === "skilled") return 1;
      if (tierParam === "2" || tierParam === "leadership") return 2;
    } catch {
      // ignore
    }
    return null;
  });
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
      } else if (tierParam === "0" || tierParam === "growth") {
        setOverlay(0);
      } else if (tierParam === "1" || tierParam === "skilled") {
        setOverlay(1);
      } else if (tierParam === "2" || tierParam === "leadership") {
        setOverlay(2);
      } else {
        setOverlay(null);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Sync overlay changes to URL query param (?tier=growth, ?tier=skilled, ?tier=leadership, or ?tier=compare)
  const openOverlay = (target: "compare" | number) => {
    presentationSound.play("zoomIn");
    const params = new URLSearchParams(window.location.search);
    if (target === "compare") {
      params.set("tier", "compare");
    } else {
      const tierKeys = ["growth", "skilled", "leadership"];
      params.set("tier", tierKeys[target] || target.toString());
    }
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

  const overlayRef = useRef(overlay);
  overlayRef.current = overlay;

  // Listen for Mouse Back Button (auxclick with button === 3 or 4), Escape, and Keyboard Arrows
  useEffect(() => {
    if (!compareOpen) return;

    const onKey = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeOverlay();
        return;
      }

      // Keyboard arrow navigation between tiers:
      const current = overlayRef.current;
      if (typeof current === "number") {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          e.stopPropagation();
          const nextIndex = (current + 1) % 3;
          openOverlay(nextIndex);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          e.stopPropagation();
          const prevIndex = (current - 1 + 3) % 3;
          openOverlay(prevIndex);
        }
      } else if (current === "compare") {
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          e.stopPropagation();
          openOverlay(2);
        }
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
      name: "Tier 2 — Growth Engine",
      roleTitle: "Autonomous Feature Developer",
      key: "growth" as TierKey,
      meaning: "2x faster execution. Breaks down tasks and mentors 2 junior devs.",
      experience: "2–3+ Years Industrial Experience",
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
      name: "Tier 3.A — Skilled Architect",
      roleTitle: "System Architect & Designer",
      key: "skilled" as TierKey,
      meaning: "System Architect who commands architecture & mentors 3–5 engineers.",
      experience: "7–15+ Years Architecture Mastery",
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
      name: "Tier 3.B — Leadership / CTO",
      roleTitle: "Chief Architect & Director",
      key: "leadership" as TierKey,
      meaning: "Fractional CTO managing up to 15 developers with included QA.",
      experience: "7–15+ Years Technical Leadership",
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
                      ? "bg-gradient-to-b from-[#0f1916] via-pres-surface to-[#0e0e12] border-emerald-500/50 shadow-[0_0_36px_rgba(52,211,153,0.18),inset_0_1px_1px_rgba(255,255,255,0.15)] hover:border-emerald-400 hover:shadow-[0_0_48px_rgba(52,211,153,0.28)]"
                      : "bg-pres-surface/95 border-white/10 hover:border-emerald-500/35 hover:bg-pres-surface hover:shadow-[0_0_20px_rgba(52,211,153,0.08)]"
                  }`}
                >
                  {/* Subtle breathing aura behind the highlighted Best Value card */}
                  {tier.highlight && (
                    <motion.div
                      aria-hidden
                      animate={{
                        opacity: [0.3, 0.55, 0.3],
                        scale: [0.99, 1.015, 0.99],
                      }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -inset-1 rounded-[26px] bg-gradient-to-b from-emerald-500/25 via-emerald-500/10 to-transparent blur-xl -z-10"
                    />
                  )}

                  {/* Top Corner Badge for Best Value - Eye-soothing Mint/Emerald Gradient */}
                  {tier.badge && (
                    <div className="absolute -top-3.5 right-6 px-5 py-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 text-slate-950 text-[14px] font-black tracking-widest uppercase flex items-center gap-2 shadow-[0_0_28px_rgba(52,211,153,0.6),0_4px_12px_rgba(0,0,0,0.5)] border-2 border-emerald-200">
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
                    <div className="text-[15px] font-bold text-white/70 mb-2.5">
                      {tier.roleTitle}
                    </div>

                    {/* Experience Subtitle - Yellow Color as requested */}
                    <div className="mb-3">
                      <span className="text-[16px] font-bold text-amber-300 tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                        {tier.experience}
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
                    <div className="mt-4 mb-6 inline-flex items-center gap-2 rounded-xl px-4 py-1.5 bg-black/60 border border-white/15 shadow-inner">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="font-mono text-[15px] font-bold tracking-wide text-white">
                        {tier.hours}
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-white/10 mb-5" />

                    {/* Features List with Poppins font, not bold (font-normal/medium), bigger text, and soothing green ticks */}
                    <ul className="space-y-4 font-['Poppins',sans-serif]">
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
                          className="flex items-center gap-3.5 group/item"
                        >
                          <div className="w-7 h-7 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(52,211,153,0.22)] group-hover/item:border-emerald-400 group-hover/item:bg-emerald-500/25 transition-all">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                          </div>
                          <span className="text-[23px] font-normal text-white/95 leading-snug tracking-normal">
                            {f}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* High-Impact Interactive Card Action Pill */}
                  <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-white group-hover:text-pres-accent transition-colors">
                    <span className="text-[17px] font-bold tracking-wide transition-colors">{tier.matrixAction}</span>
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 border border-white/20 text-white group-hover:bg-pres-accent group-hover:border-pres-accent group-hover:text-pres-bg transition-all">
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Bottom Action & Trial Banner */}
          <div className="absolute left-[80px] right-[80px] bottom-[26px] z-10 flex items-center justify-between">
            <UsdNote />
            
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
                key={`tier-${overlay}`}
                tiers={effectiveTiers}
                index={overlay as number}
                onSelect={(i) => openOverlay(i)}
                onCompare={() => openOverlay("compare")}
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
