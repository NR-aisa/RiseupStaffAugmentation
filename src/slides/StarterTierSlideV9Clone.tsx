import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Clock,
  CheckCircle2,
  Flame,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { RocketAnimation } from "@/components/presentation/RocketAnimation";
import { presentationSound } from "@/lib/presentationSound";
import { fadeUp, staggerDelay } from "@/lib/presentationMotion";
import { UsdNote } from "@/components/presentation/UsdNote";
import {
  getUrlOffer,
  isDiscounted,
  formatOfferPrice,
  offerBadgeText,
} from "@/lib/urlOffers";

interface StarterTierSlideV9CloneProps {
  onNavigate?: (index: number) => void;
}

export const StarterTierSlideV9Clone: React.FC<StarterTierSlideV9CloneProps> = () => {
  const [showBonusCard, setShowBonusCard] = useState(false);
  const [rocketActive, setRocketActive] = useState(false);
  const [gateStep, setGateStep] = useState<number>(0);

  const starterOffer = getUrlOffer("starter");
  const starterDiscounted = isDiscounted("starter");

  // Multi-beat gate:
  // Step 0 -> Press Next: Drops Chief Architect Bonus card with a punchy bounce into the blank space!
  // Step 1 -> Press Next: Launches the illustrated 3D Rocket with its sound!
  // Step 2 -> Press Next: Advances presentation to the next slide smoothly.
  useEffect(() => {
    const tooltipText =
      gateStep === 0
        ? "Reveal bonus (1 of 2)"
        : gateStep === 1
        ? "Launch rocket (2 of 2)"
        : "Continue";

    window.__slideNavigationGate = {
      trigger: () => {
        if (gateStep === 0) {
          presentationSound.play("reveal");
          setShowBonusCard(true);
          setGateStep(1);
          return true; // handled, don't leave slide yet
        }
        if (gateStep === 1) {
          presentationSound.play("launch");
          setRocketActive(true);
          setGateStep(2);
          return true; // handled, launch rocket
        }
        return false; // unblock advance to next slide
      },
      tooltip: tooltipText,
      step: gateStep,
      totalSteps: 2,
    };

    return () => {
      window.__slideNavigationGate = undefined;
    };
  }, [gateStep]);

  const metrics = [
    {
      value: "3x",
      label: "Faster than hiring",
    },
    {
      value: "160h",
      label: "Pure dev time/mo",
    },
    {
      value: "$9,999",
      label: "Expert bonus included",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Zero Risk",
      desc: "Cancel anytime. No lock-in contracts.",
    },
    {
      icon: Clock,
      title: "20 Min Onboarding",
      desc: "Developer matched & shipping in under an hour.",
    },
    {
      icon: CheckCircle2,
      title: "Top 5% Engineers",
      desc: "Rigorously vetted. Only the best pass.",
    },
  ];

  const tierChecklist = [
    "3+ yrs coding, 1+ yr industry exp",
    "160 dedicated hours/month",
    "Tech-stack specific developer",
    "Task guidance from senior lead",
    "Daily standups & Slack access",
    "Weekly progress reports",
  ];

  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
        {/* The Illustrated Retro 3D Rocket Animation with sound */}
        <RocketAnimation
          active={rocketActive}
          flyingLabel="Growth booster"
          onComplete={() => setRocketActive(false)}
        />

        <SlideHeader />

        {/* Ambient subtle glow */}
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] rounded-full bg-pres-accent/[0.03] blur-[180px] pointer-events-none" />

        {/* Main Content Container */}
        <div className="relative z-10 w-full px-[100px] flex flex-col justify-center">
          
          {/* Header row matching exact reference UI */}
          <div className="mb-7">
            <motion.h1
              {...fadeUp(0)}
              className="font-heading text-[56px] font-bold tracking-tight text-white leading-none mb-2.5"
            >
              Zero Risk. <span className="text-pres-accent">All Upside.</span>
            </motion.h1>
            <motion.p
              {...fadeUp(0.08)}
              className="text-[19px] text-pres-text-muted font-normal"
            >
              We removed every excuse not to start. No contracts. No hiring risk. Just results.
            </motion.p>
          </div>

          {/* 2-Column Main Layout */}
          <div className="flex gap-8 w-full items-stretch">
            
            {/* Left Column: Pricing Card with Gold Border & STARTER Flag */}
            <motion.div
              {...fadeUp(0.16)}
              className="w-[520px] shrink-0"
            >
              <div className="relative h-full min-h-[640px] p-7 rounded-3xl bg-[#0e0f14]/95 border-2 border-pres-accent/80 shadow-[0_0_35px_rgba(255,173,1,0.12)] flex flex-col justify-between">
                
                {/* Top Corner Flag: STARTER */}
                <div className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl rounded-tr-3xl bg-pres-accent text-pres-bg pres-dark-safe-accent text-[13px] font-black tracking-wider uppercase shadow-md">
                  STARTER
                </div>

                <div>
                  {/* Eyebrow */}
                  <span className="text-[13px] font-bold tracking-widest text-pres-text-dim uppercase mb-0.5 block">
                    TIER 1
                  </span>

                  {/* Experience Subtitle */}
                  <h3 className="text-[18px] font-bold text-pres-accent mb-3">
                    3+ Years Coding · 1+ Year Industry
                  </h3>

                  {/* Discounted price banner if present */}
                  {(starterDiscounted || starterOffer?.featured) && (
                    <div className="flex items-center gap-2.5 mb-1.5">
                      {starterDiscounted && (
                        <span className="text-[19px] text-pres-text-muted line-through">$1,900/mo</span>
                      )}
                      <span className="rounded-full bg-pres-accent px-2.5 py-0.5 text-[12px] font-bold text-pres-bg pres-dark-safe-accent">
                        {offerBadgeText("starter")}
                      </span>
                    </div>
                  )}

                  {/* Clean Price Amount */}
                  <div className="flex items-baseline gap-1.5 mb-3">
                    <span className="font-heading text-[54px] font-black leading-none text-white tracking-tight">
                      {starterDiscounted ? formatOfferPrice(starterOffer!.amount!) : "$1,900"}
                    </span>
                    <span className="text-[20px] text-white/60 font-semibold">/mo</span>
                  </div>

                  {/* Badges: 160 hrs/month + deposit */}
                  <div className="flex items-center gap-2.5 mb-5">
                    <span className="px-3 py-1 rounded-xl bg-pres-accent/15 border border-pres-accent/35 text-pres-accent font-mono text-[13px] font-bold">
                      160 hrs/month
                    </span>
                    <span className="text-[13px] text-white/50 font-medium">
                      + $2K onboarding deposit
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-5">
                    {tierChecklist.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-pres-accent shrink-0" />
                        <span className="text-[16px] font-medium text-white/90">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Blank Reserved Space: Chief Architect Bonus Drops Here With Bounce on Next press */}
                <div className="relative min-h-[105px] w-full flex items-center justify-center">
                  <AnimatePresence>
                    {showBonusCard && (
                      <motion.div
                        initial={{ y: -80, opacity: 0, scale: 0.85 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{
                          type: "spring",
                          damping: 12,
                          stiffness: 180,
                          mass: 0.8,
                        }}
                        className="w-full p-3.5 rounded-2xl bg-white/[0.04] border border-pres-accent/40 backdrop-blur-md shadow-[0_8px_30px_rgba(255,173,1,0.12)]"
                      >
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[13px] font-black text-white uppercase tracking-wider">
                            Chief Architect Bonus Included
                          </span>
                          <Sparkles className="w-3.5 h-3.5 text-pres-accent" />
                        </div>
                        <p className="text-[15px] font-bold text-white mb-0.5">
                          Alim Ul Karim · 20+ Yr Enterprise Veteran
                        </p>
                        <p className="text-[13px] text-white/75 mb-1.5">
                          Kickoff audit included · <span className="text-white font-semibold">$2,500/M</span> value FREE
                        </p>
                        <div className="text-[12px] font-semibold text-white/75 bg-white/5 border border-white/10 px-2 py-1 rounded-lg text-center">
                          Upgrade to Tier 2 or 3 for ongoing weekly architecture hours
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Right Column: 3 Stat Cards + 3 Feature Rows + Urgency Banner */}
            <div className="flex-1 flex flex-col justify-between gap-5">
              
              {/* Top 3 Stat Cards */}
              <div className="grid grid-cols-3 gap-5">
                {metrics.map((m, idx) => (
                  <motion.div
                    key={m.label}
                    {...fadeUp(staggerDelay(idx, 0.22, 0.06))}
                    className="p-6 rounded-2xl bg-[#0f1015]/80 border border-white/10 flex flex-col items-center justify-center text-center shadow-lg"
                  >
                    <div className="font-heading text-[44px] font-black leading-none text-pres-accent mb-2">
                      {m.value}
                    </div>
                    <div className="text-[15px] font-medium text-white/70">
                      {m.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* 3 Horizontal Benefit Rows */}
              <div className="space-y-3.5">
                {features.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      {...fadeUp(staggerDelay(idx, 0.38, 0.06))}
                      className="px-6 py-4 rounded-2xl bg-[#0f1015]/80 border border-white/10 flex items-center gap-4 hover:border-pres-accent/30 transition-colors shadow-sm"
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
                  );
                })}
              </div>

              {/* Urgency Banner: Limited Slots This Quarter */}
              <motion.div
                {...fadeUp(0.52)}
                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-pres-accent/[0.08] via-[#14120e] to-transparent border border-pres-accent/30 flex items-center justify-between shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <Flame className="w-5 h-5 text-pres-accent shrink-0" />
                  <div>
                    <span className="text-[17px] font-bold text-white block">
                      Limited Slots This Quarter
                    </span>
                    <span className="text-[14px] text-white/60">
                      We cap clients to maintain quality. Start today before spots fill.
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-pres-accent shrink-0" />
              </motion.div>
            </div>
          </div>
        </div>

        <UsdNote />

        {/* Bottom subtle accent hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};

export default StarterTierSlideV9Clone;
