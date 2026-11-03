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

export const PricingTiersSlide: React.FC<PricingTiersSlideProps> = () => {
  const [overlay, setOverlay] = useState<null | "compare" | number>(null);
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
      name: "Tier 2 — Growth",
      key: "growth" as TierKey,
      meaning: "A full time developer who clears your backlog.",
      experience: "2-3+ Years",
      price: "$4,299",
      priceSuffix: "/mo",
      hours: "160 hrs/month",
      badge: null,
      highlight: false,
      position: "left" as const,
      features: [
        "Fluent, autonomous coder",
        "Breaks down & delegates tasks",
        "Full sprint participation",
        "Daily standups & Slack access",
      ],
    },
    {
      name: "Tier 3.A — Skilled",
      key: "skilled" as TierKey,
      meaning: "A mentor level developer with architecture oversight.",
      experience: "7-15+ Years",
      price: "$6,800–$8,000",
      priceSuffix: "/mo",
      hours: "160 hrs/month",
      badge: "BEST VALUE",
      highlight: true,
      position: "center" as const,
      features: [
        "Best-in-class developer",
        "Deep expertise in their stack",
        "Manages 3-5 team members",
        "Architecture & code quality",
      ],
    },
    {
      name: "Tier 3.B — Leadership",
      key: "leadership" as TierKey,
      meaning: "A tech lead managing up to 15 engineers.",
      experience: "7-15+ Years",
      price: "$7,500–$10,000",
      priceSuffix: "/mo",
      hours: "160 hrs/month",
      badge: null,
      highlight: false,
      position: "right" as const,
      features: [
        "Project management focus",
        "Manages up to 15 developers",
        "CTO-level strategic oversight",
        "Priority support & fast response",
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
          <motion.div {...fadeUp(0)} className="absolute left-[80px] top-[80px] z-10 flex flex-col">
            <div className="flex items-center gap-4 mb-2">
              <h1 className="font-heading text-[52px] font-bold text-white tracking-tight">
                Choose Your <span className="text-pres-accent">Plan</span>
              </h1>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pres-accent/15 border border-pres-accent/30 text-pres-accent text-[13px] font-bold tracking-widest uppercase">
                <ShieldCheck className="w-4 h-4" /> 14-Day Risk-Free Trial
              </span>
            </div>
            <p className="text-[19px] text-pres-text-muted">
              All plans include 160 dedicated hours/month. Scale up or pause anytime.
            </p>
          </motion.div>

          {/* 3-Column Tier Cards Grid */}
          <TooltipProvider>
            <div className="absolute left-[80px] right-[80px] top-[215px] bottom-[75px] z-10 grid grid-cols-3 gap-8 items-stretch">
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
                        {/* Top Corner Badge for Best Value */}
                        {tier.badge && (
                          <div className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl rounded-tr-3xl bg-gradient-to-r from-amber-500 to-pres-accent text-pres-bg pres-dark-safe-accent text-[13px] font-black tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                            <Award className="w-4 h-4 fill-current" />
                            <span>{tier.badge}</span>
                          </div>
                        )}

                        <div>
                          {/* Tier Title */}
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-[17px] font-bold uppercase tracking-[0.14em] text-white/70">
                              {tier.name}
                            </h3>
                          </div>

                          {/* Experience Subtitle */}
                          <p className="text-[16px] font-medium text-pres-accent mb-4">
                            {tier.experience} Experience
                          </p>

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
