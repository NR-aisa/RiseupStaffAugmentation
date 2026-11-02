import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Clock,
  BadgeCheck,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, staggerDelay } from "@/lib/presentationMotion";
import { UsdNote } from "@/components/presentation/UsdNote";
import {
  getUrlOffer,
  isDiscounted,
  formatOfferPrice,
  offerBadgeText,
} from "@/lib/urlOffers";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface StarterTierSlideV9CloneProps {
  onNavigate?: (index: number) => void;
}

export const StarterTierSlideV9Clone: React.FC<StarterTierSlideV9CloneProps> = () => {
  const [showAlimUpsell, setShowAlimUpsell] = useState(false);

  const starterOffer = getUrlOffer("starter");
  const starterDiscounted = isDiscounted("starter");

  // Keep original metrics copy from this slide
  const results = [
    {
      metric: "80%",
      label: "Hiring effort saved",
      tooltip: "Save 80% hiring effort, skip 3 month recruiting cycles, start in 20 minutes",
    },
    {
      metric: "160 hrs",
      label: "Pure dev time/M",
      tooltip: "160 dedicated hours per month fixing fragile vibe code and shipping roadmap features",
    },
    {
      metric: "$2,500/M",
      label: "Chief Architect Bonus",
      tooltip: "Your Tier 1 architect bonus is worth $2,500/M, up to $10,000/M on higher tiers",
    },
  ];

  // Keep original guarantees copy from this slide
  const guarantees = [
    {
      icon: BadgeCheck,
      title: "1+ Year Industry Experience",
      desc: "A full year shipping in production.",
      tooltip: "One full year building real products with production teams. A real engineer, not a trainee.",
    },
    {
      icon: Clock,
      title: "Startup Benefit",
      desc: "Senior output at a startup price.",
      tooltip: "80% less hiring effort. Matched and shipping fast, no recruiting cycle.",
    },
    {
      icon: Shield,
      title: "Stop Waking at Night",
      desc: "Seniors keep production stable.",
      tooltip: "Architecture guardrails stop AI bugs before they reach production.",
    },
  ];

  // Keep original Tier 1 checklist copy
  const tierChecklist = [
    "Fixes fragile vibe & AI code",
    "Starts in 20 minutes",
    "Works in your timezone & stack",
    "Slack, GitHub & Jira access",
  ];

  return (
    <TooltipProvider>
      <ScaledSlide>
        <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
          <SlideHeader />

          {/* Ambient subtle glow */}
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] rounded-full bg-pres-accent/[0.03] blur-[180px] pointer-events-none" />

          {/* Main Content Container */}
          <div className="relative z-10 w-full px-[100px] flex flex-col justify-center">
            
            {/* Header row with original text: Startup Offer */}
            <div className="mb-8">
              <motion.h1
                {...fadeUp(0)}
                className="font-heading text-[58px] font-bold tracking-tight text-white leading-none mb-3"
              >
                <span className="text-pres-accent">Startup</span> Offer
              </motion.h1>
            </div>

            {/* 2-Column Main Layout: styled with the reference UI's crisp cards */}
            <div className="flex gap-8 w-full items-stretch">
              
              {/* Left Column: Pricing Card with Gold Border & STARTER Flag (Reference UI structure) */}
              <motion.div
                {...fadeUp(0.16)}
                className="w-[520px] shrink-0"
              >
                <div className="relative h-full p-8 rounded-3xl bg-[#0e0f14]/95 border-2 border-pres-accent/80 shadow-[0_0_35px_rgba(255,173,1,0.12)] flex flex-col justify-between">
                  
                  {/* Top Corner Flag: STARTER */}
                  <div className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl rounded-tr-3xl bg-pres-accent text-pres-bg pres-dark-safe-accent text-[13px] font-black tracking-wider uppercase shadow-md">
                    STARTER
                  </div>

                  <div>
                    {/* Eyebrow */}
                    <span className="text-[14px] font-bold tracking-widest text-pres-text-dim uppercase mb-1 block">
                      TIER 1
                    </span>

                    {/* Experience Subtitle - Original Content */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="mb-4 cursor-pointer">
                          <h3 className="text-[19px] font-bold text-pres-accent">
                            1+ Year Industry Experience
                          </h3>
                          <p className="text-[14px] text-white/60 mt-0.5">
                            3+ years coding · 1+ year in industry
                          </p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-[340px] p-4 text-left">
                        <div className="text-[16px] text-pres-text-muted">
                          Doing coding for 3 years, plus one full year shipping
                          real products with production teams. A real engineer,
                          not a trainee.
                        </div>
                      </TooltipContent>
                    </Tooltip>

                    {/* Discounted price banner if present */}
                    {(starterDiscounted || starterOffer?.featured) && (
                      <div className="flex items-center gap-2.5 mb-2">
                        {starterDiscounted && (
                          <span className="text-[20px] text-pres-text-muted line-through">$1,900/mo</span>
                        )}
                        <span className="rounded-full bg-pres-accent px-2.5 py-0.5 text-[13px] font-bold text-pres-bg pres-dark-safe-accent">
                          {offerBadgeText("starter")}
                        </span>
                      </div>
                    )}

                    {/* Clean Price Amount */}
                    <div className="flex items-baseline gap-1.5 mb-4">
                      <span className="font-heading text-[58px] font-black leading-none text-white tracking-tight">
                        {starterDiscounted ? formatOfferPrice(starterOffer!.amount!) : "$1,900"}
                      </span>
                      <span className="text-[22px] text-white/60 font-semibold">/mo</span>
                    </div>

                    {/* Badges: 160 hrs/month + deposit */}
                    <div className="flex items-center gap-3 mb-6">
                      <span className="px-3 py-1 rounded-xl bg-pres-accent/15 border border-pres-accent/35 text-pres-accent font-mono text-[14px] font-bold">
                        160 hrs/M
                      </span>
                      <span className="text-[14px] text-white/50 font-medium">
                        + $2K onboarding deposit
                      </span>
                    </div>

                    {/* Feature Checklist - Original Content */}
                    <ul className="space-y-3.5 mb-6">
                      {tierChecklist.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-pres-accent shrink-0" />
                          <span className="text-[17px] font-medium text-white/90">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Alim Upsell Card (Interactive Click-Only Reveal) */}
                    {showAlimUpsell ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35 }}
                        className="p-4 rounded-2xl bg-white/[0.04] border border-pres-accent/30 backdrop-blur-md"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[15px] font-bold text-white uppercase tracking-wider">
                            Chief Architect Bonus Included
                          </span>
                          <Sparkles className="w-3.5 h-3.5 text-pres-accent" />
                        </div>
                        <p className="text-[16px] font-bold text-white mb-0.5">
                          Alim Ul Karim · 20+ Yr Enterprise Veteran
                        </p>
                        <p className="text-[14px] text-white/75 mb-2">
                          Kickoff audit included · <span className="text-white font-semibold">$2,500/M</span> value FREE
                        </p>
                        <div className="text-[13px] font-semibold text-white/70 bg-white/5 px-2 py-1 rounded-lg text-center">
                          Upgrade to Tier 2 or 3 for ongoing weekly architecture hours
                        </div>
                      </motion.div>
                    ) : (
                      <div
                        onClick={() => setShowAlimUpsell(true)}
                        className="p-3 rounded-xl bg-white/[0.03] border border-dashed border-white/20 text-center text-[15px] text-white/60 hover:text-pres-accent hover:border-pres-accent/40 cursor-pointer transition-colors"
                      >
                        Click to view Chief Architect Bonus
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Right Column: 3 Stat Cards + 3 Feature Rows + Bottom Guarantee (Reference UI layout applied to original content) */}
              <div className="flex-1 flex flex-col justify-between gap-5">
                
                {/* Top 3 Stat Cards in reference box layout */}
                <div className="grid grid-cols-3 gap-5">
                  {results.map((m, idx) => (
                    <Tooltip key={m.label}>
                      <TooltipTrigger asChild>
                        <motion.div
                          {...fadeUp(staggerDelay(idx, 0.22, 0.06))}
                          className="p-6 rounded-2xl bg-[#0f1015]/80 border border-white/10 flex flex-col items-center justify-center text-center shadow-lg cursor-pointer hover:border-pres-accent/30 transition-colors"
                        >
                          <div className="font-heading text-[44px] font-black leading-none text-pres-accent mb-2">
                            {m.metric}
                          </div>
                          <div className="text-[15px] font-medium text-white/70">
                            {m.label}
                          </div>
                        </motion.div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="max-w-[320px] p-3 text-center text-[15px]">
                        {m.tooltip}
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>

                {/* 3 Horizontal Benefit Rows in reference style */}
                <div className="space-y-3.5">
                  {guarantees.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <Tooltip key={item.title}>
                        <TooltipTrigger asChild>
                          <motion.div
                            {...fadeUp(staggerDelay(idx, 0.38, 0.06))}
                            className="px-6 py-4 rounded-2xl bg-[#0f1015]/80 border border-white/10 flex items-center gap-4 hover:border-pres-accent/30 transition-colors shadow-sm cursor-pointer"
                          >
                            <div className="w-10 h-10 rounded-xl bg-pres-accent/10 border border-pres-accent/25 flex items-center justify-center text-pres-accent shrink-0">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="text-[19px] font-bold font-heading text-white leading-tight">
                                {item.title}
                              </h4>
                              <p className="text-[15px] text-white/70 mt-0.5">
                                {item.desc}
                              </p>
                            </div>
                          </motion.div>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-[340px] p-4 text-left">
                          <div className="text-[15px] text-pres-text-muted">
                            {item.tooltip}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    );
                  })}
                </div>

                {/* Bottom Guarantee Banner */}
                <motion.div
                  {...fadeUp(0.52)}
                  className="px-6 py-4 rounded-2xl bg-[#0f1015]/60 border border-white/10 flex items-center justify-between text-[16px] text-white/70"
                >
                  <span>Backed by RISE ASIA LLC 14 Day Money Back Guarantee</span>
                  <span className="text-white/80 font-semibold">100% Risk Free</span>
                </motion.div>
              </div>
            </div>
          </div>

          <UsdNote />

          {/* Bottom subtle accent hairline */}
          <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
        </div>
      </ScaledSlide>
    </TooltipProvider>
  );
};

export default StarterTierSlideV9Clone;
