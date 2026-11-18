import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Clock,
  CheckCircle2,
  Flame,
  ArrowUpRight,
  Gift,
  Award,
} from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { RocketAnimation } from "@/components/presentation/RocketAnimation";
import { presentationSound } from "@/lib/presentationSound";
import { fadeUp } from "@/lib/presentationMotion";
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

  // Audio orchestrator for the 3 benefit rows + bottom underground banner
  useEffect(() => {
    const timers: number[] = [];

    // Row 0: Icon enters 0.6s (nodeReveal), text expands 0.95s (whoosh/slide)
    timers.push(
      window.setTimeout(() => {
        presentationSound.play("nodeReveal", 0);
      }, 600)
    );
    timers.push(
      window.setTimeout(() => {
        presentationSound.play("tagPop");
      }, 950)
    );

    // Row 1: Icon enters 1.8s (nodeReveal), text expands 2.15s (tagPop)
    timers.push(
      window.setTimeout(() => {
        presentationSound.play("nodeReveal", 1);
      }, 1800)
    );
    timers.push(
      window.setTimeout(() => {
        presentationSound.play("tagPop");
      }, 2150)
    );

    // Row 2: Icon enters 3.0s (nodeReveal), text expands 3.35s (tagPop)
    timers.push(
      window.setTimeout(() => {
        presentationSound.play("nodeReveal", 2);
      }, 3000)
    );
    timers.push(
      window.setTimeout(() => {
        presentationSound.play("tagPop");
      }, 3350)
    );

    // Underground banner: Rises at 4.2s with counterSwell / chime
    timers.push(
      window.setTimeout(() => {
        presentationSound.play("counterSwell");
      }, 4200)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const features = [
    {
      icon: Shield,
      title: "Zero Risk",
      desc: "Cancel anytime. No lock-in contracts.",
      color: "#FFAD01",
      iconDelay: 0.6,
      textDelay: 0.95,
    },
    {
      icon: Clock,
      title: "20 Min Onboarding",
      desc: "Developer matched & shipping in under an hour.",
      color: "#38bdf8",
      iconDelay: 1.8,
      textDelay: 2.15,
    },
    {
      icon: Award,
      title: "Top 5% Engineers",
      desc: "Rigorously vetted. Only the best pass.",
      color: "#34d399",
      iconDelay: 3.0,
      textDelay: 3.35,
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
                  <h3 className="font-['Poppins',sans-serif] text-[18px] font-medium text-pres-accent mb-3 tracking-normal">
                    3+ Years Coding · 1+ Year Industry
                  </h3>

                  {/* Discounted price banner if present */}
                  {(starterDiscounted || starterOffer?.featured) && (
                    <div className="flex items-center gap-2.5 mb-1.5 font-['Poppins',sans-serif]">
                      {starterDiscounted && (
                        <span className="text-[19px] text-pres-text-muted line-through">$1,900/mo</span>
                      )}
                      <span className="rounded-full bg-pres-accent px-2.5 py-0.5 text-[12px] font-bold text-pres-bg pres-dark-safe-accent">
                        {offerBadgeText("starter")}
                      </span>
                    </div>
                  )}

                  {/* Clean Price Amount */}
                  <div className="flex items-baseline gap-1.5 mb-3 font-['Poppins',sans-serif]">
                    <span className="font-heading text-[54px] font-black leading-none text-white tracking-tight">
                      {starterDiscounted ? formatOfferPrice(starterOffer!.amount!) : "$1,900"}
                    </span>
                    <span className="text-[20px] text-white/60 font-semibold">/mo</span>
                  </div>

                  {/* Badges: 160 hrs/month + deposit */}
                  <div className="flex items-center gap-2.5 mb-5 font-['Poppins',sans-serif]">
                    <span className="px-3 py-1 rounded-xl bg-pres-accent/15 border border-pres-accent/35 text-pres-accent font-mono text-[13px] font-bold">
                      160 hrs/month
                    </span>
                    <span className="text-[14px] text-white/70 font-normal">
                      + $2K onboarding deposit
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-5 font-['Poppins',sans-serif]">
                    {tierChecklist.map((item) => (
                      <li
                        key={item}
                        className="group/item flex items-center gap-3 px-2.5 py-1.5 rounded-xl transition-all duration-300 hover:bg-white/[0.06] hover:translate-x-1.5 cursor-pointer"
                      >
                        <div className="w-5 h-5 rounded-full bg-pres-accent/20 border border-pres-accent/50 flex items-center justify-center shrink-0 shadow-[0_0_8px_rgba(255,173,1,0.25)] transition-all duration-300 group-hover/item:scale-125 group-hover/item:bg-pres-accent group-hover/item:shadow-[0_0_14px_rgba(255,173,1,0.7)] group-hover/item:border-amber-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-pres-accent transition-colors duration-300 group-hover/item:text-slate-950 stroke-[2.5]" />
                        </div>
                        <span className="text-[17px] font-normal text-white/90 group-hover/item:text-white transition-colors tracking-normal">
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
                <motion.div
                  {...fadeUp(0.22)}
                  className="p-5 rounded-2xl bg-[#0f1015]/90 border border-white/10 flex flex-col items-center justify-center text-center shadow-lg"
                >
                  <div className="font-heading text-[44px] font-black leading-none text-pres-accent mb-2">
                    3x
                  </div>
                  <div className="text-[15px] font-bold text-white/80">
                    Faster than hiring
                  </div>
                </motion.div>

                <motion.div
                  {...fadeUp(0.28)}
                  className="p-5 rounded-2xl bg-[#0f1015]/90 border border-white/10 flex flex-col items-center justify-center text-center shadow-lg"
                >
                  <div className="font-heading text-[44px] font-black leading-none text-pres-accent mb-2">
                    160h
                  </div>
                  <div className="text-[15px] font-bold text-white/80">
                    Pure dev time/mo
                  </div>
                </motion.div>

                {/* Third Card: Redesigned to clearly show 100% FREE BONUS Value so it is never confused for extra charges */}
                <motion.div
                  {...fadeUp(0.34)}
                  className="p-5 rounded-2xl bg-gradient-to-b from-[#141820] to-[#0f1015] border-2 border-emerald-500/40 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-[0_0_25px_rgba(16,185,129,0.12)]"
                >
                  <div className="absolute top-0 right-0 left-0 bg-emerald-500/20 text-emerald-300 border-b border-emerald-500/30 py-0.5 text-[11px] font-extrabold tracking-wider uppercase">
                    100% Free Bonus
                  </div>
                  <div className="mt-2.5 flex items-baseline gap-1">
                    <span className="font-heading text-[38px] font-black leading-none text-emerald-400">
                      $10,000
                    </span>
                    <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-300/80">
                      Value
                    </span>
                  </div>
                  <div className="text-[14px] font-bold text-white mt-1">
                    Chief Architect Included
                  </div>
                </motion.div>
              </div>

              {/* 3 Horizontal Benefit Rows: Two-Phase Sequential Reveal (Icon first from left -> Text expands with sound) */}
              <div className="space-y-3.5">
                {features.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="px-5 py-4 rounded-2xl bg-[#0f1015]/90 border border-white/10 flex items-center gap-5 hover:border-pres-accent/40 transition-colors shadow-sm overflow-hidden"
                    >
                      {/* Phase 1: High-impact Glowing Badge slides in from the left */}
                      <motion.div
                        initial={{ opacity: 0, x: -60, scale: 0.6 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                          delay: item.iconDelay,
                          duration: 0.55,
                          type: "spring",
                          stiffness: 240,
                          damping: 18,
                        }}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
                        style={{
                          backgroundColor: `${item.color}22`,
                          borderColor: `${item.color}88`,
                          borderWidth: "1.5px",
                          boxShadow: `0 0 16px ${item.color}40`,
                          color: item.color,
                        }}
                      >
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </motion.div>

                      {/* Phase 2: Benefit text reveals and expands from the icon */}
                      <motion.div
                        initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{
                          delay: item.textDelay,
                          duration: 0.5,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="flex-1"
                      >
                        <h4 className="text-[20px] font-extrabold font-heading text-white leading-tight tracking-tight">
                          {item.title}
                        </h4>
                        <p className="text-[15px] font-medium text-white/80 mt-0.5">
                          {item.desc}
                        </p>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* Urgency Banner: Rises from underground with satisfying audio */}
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 4.2,
                  duration: 0.75,
                  type: "spring",
                  stiffness: 160,
                  damping: 18,
                }}
                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-pres-accent/[0.12] via-[#161410] to-transparent border border-pres-accent/40 flex items-center justify-between shadow-[0_4px_25px_rgba(255,173,1,0.15)]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-pres-accent/20 border border-pres-accent/40 flex items-center justify-center text-pres-accent shrink-0">
                    <Flame className="w-5 h-5 text-pres-accent fill-pres-accent/30" />
                  </div>
                  <div>
                    <span className="text-[17px] font-black text-white block tracking-wide">
                      Limited Slots This Quarter
                    </span>
                    <span className="text-[14px] font-medium text-white/70">
                      We cap clients to maintain quality. Start today before spots fill.
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-pres-accent shrink-0 stroke-[2.5]" />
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
