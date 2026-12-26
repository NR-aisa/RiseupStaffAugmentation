import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { IllustratedRocket } from "@/components/presentation/RocketAnimation";
import { fadeUp } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";
import { UsdNote } from "@/components/presentation/UsdNote";
import { ContactSlideContent } from "@/slides/PricingCTASlide";
import { markContactEntranceSkip } from "@/lib/rocketHandoff";

interface PricingSavingsSlideProps {
  onNavigate?: (index: number) => void;
}

export const PricingSavingsSlide: React.FC<PricingSavingsSlideProps> = ({ onNavigate }) => {
  const [savingsCount, setSavingsCount] = useState(0);
  const [effortCount, setEffortCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isSnapped, setIsSnapped] = useState(false);
  const [isRocketCurtainActive, setIsRocketCurtainActive] = useState(false);
  const isRocketCurtainRef = useRef(false);
  const rocketTimerRef = useRef<number | null>(null);
  const completeTimerRef = useRef<number | null>(null);
  const snappedRef = useRef(false);
  const soundTimersRef = useRef<number[]>([]);

  useEffect(() => {
    completeTimerRef.current = window.setTimeout(() => setIsComplete(true), 6600);
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
      if (rocketTimerRef.current !== null) {
        window.clearTimeout(rocketTimerRef.current);
      }
    };
  }, []);

  const navigateToContactFromRocket = useCallback(() => {
    if (rocketTimerRef.current !== null) {
      window.clearTimeout(rocketTimerRef.current);
      rocketTimerRef.current = null;
    }
    markContactEntranceSkip();
    isRocketCurtainRef.current = false;
    setIsRocketCurtainActive(false);
    window.__slideNavigationGate = undefined;
    if (onNavigate) {
      onNavigate(12);
    } else if (typeof window !== "undefined" && window.__goToSlide) {
      window.__goToSlide(12);
    }
  }, [onNavigate]);

  const triggerRocketToContact = useCallback(() => {
    if (isRocketCurtainRef.current) {
      navigateToContactFromRocket();
      return;
    }
    isRocketCurtainRef.current = true;
    setIsRocketCurtainActive(true);
    presentationSound.play("rocket");
    rocketTimerRef.current = window.setTimeout(() => {
      navigateToContactFromRocket();
    }, 4250);
  }, [navigateToContactFromRocket]);

  useEffect(() => {
    window.__slideNavigationGate = {
      trigger: () => {
        if (!isComplete) {
          snappedRef.current = true;
          if (completeTimerRef.current !== null) {
            window.clearTimeout(completeTimerRef.current);
            completeTimerRef.current = null;
          }
          soundTimersRef.current.forEach((t) => window.clearTimeout(t));
          soundTimersRef.current = [];
          setIsComplete(true);
          setIsSnapped(true);
          setSavingsCount(76);
          setEffortCount(80);
          return true;
        }
        triggerRocketToContact();
        return true;
      },
      tooltip: isRocketCurtainActive
        ? "Pulling Contact Page..."
        : isComplete
        ? "Launch Rocket to Contact"
        : "Show Final State",
    };
    return () => {
      delete window.__slideNavigationGate;
    };
  }, [isComplete, isRocketCurtainActive, triggerRocketToContact]);

  // 1. Slower, measured Dynamic Counter Increment with satisfying liquid marimba acoustic ticks
  useEffect(() => {
    let animFrame: number;
    const startTime = performance.now();
    const duration = 2100; // 2.1s slower, measured count-up
    let lastPlayedPct = -1;

    const updateCounters = (now: number) => {
      if (snappedRef.current) return;
      const elapsed = now - startTime;
      const progress = Math.min(1, Math.max(0, (elapsed - 200) / duration));
      // Ease out quartic for sleek, deliberate deceleration
      const ease = 1 - Math.pow(1 - progress, 3.5);

      const curSavings = Math.round(ease * 76);
      const curEffort = Math.round(ease * 80);

      setSavingsCount(curSavings);
      setEffortCount(curEffort);

      // Play subtle liquid marimba tick every 4% increment for tactile auditory feedback
      if (curSavings !== lastPlayedPct && (curSavings === 38 || curSavings === 76)) {
        lastPlayedPct = curSavings;
        presentationSound.play("marimbaDrop", curSavings / 76);
      }

      if (progress < 1) {
        animFrame = requestAnimationFrame(updateCounters);
      } else {
        // Grand completion acoustic chime when reaching 76% & 80%
        presentationSound.play("counterSwell");
      }
    };

    animFrame = requestAnimationFrame(updateCounters);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  // 2. Right Side Animation: Begins strictly AFTER the left side completes (starting at 2.4s)
  // US rate is visible first (clean, uncut), then cuts with the user's authentic slash sound, followed by whoosh badge!
  useEffect(() => {
    const timers: number[] = [];
    const rightSideStart = 2.4; // Begins strictly after left finishes

    [0, 1, 2, 3].forEach((idx) => {
      const baseDelay = rightSideStart + idx * 0.95;

      if (idx === 0 || idx === 3) {
        timers.push(
          window.setTimeout(() => {
            if (!snappedRef.current) presentationSound.play("slashCut", idx);
          }, Math.round((baseDelay + 0.55) * 1000))
        );
      }

      if (idx === 0) {
        timers.push(
          window.setTimeout(() => {
            if (!snappedRef.current) presentationSound.play("whooshFast");
          }, Math.round((baseDelay + 0.82) * 1000))
        );
      }
    });

    soundTimersRef.current = timers;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      soundTimersRef.current = [];
    };
  }, []);
  const comparisons = [
    {
      role: "Starter Developer",
      tier: "Tier 1",
      usRate: "$6,000 to $8,000/M",
      riseUpRate: "$1,900/M",
      savings: "Up to 76% Savings",
      savingsPct: "76%",
    },
    {
      role: "Mid Level Developer",
      tier: "Tier 2",
      usRate: "$10,000 to $15,000/M",
      riseUpRate: "$4,299/M",
      savings: "Up to 71% Savings",
      savingsPct: "71%",
    },
    {
      role: "Skilled Expert",
      tier: "Tier 3.A",
      usRate: "$18,000 to $25,000/M",
      riseUpRate: "$6,800 to $8,000/M",
      savings: "Up to 68% Savings",
      savingsPct: "68%",
    },
    {
      role: "Tech Leadership",
      tier: "Tier 3.B",
      usRate: "$22,000 to $30,000/M",
      riseUpRate: "$7,500 to $10,000/M",
      savings: "Up to 67% Savings",
      savingsPct: "67%",
    },
  ];

  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
        <SlideHeader />

        {/* Ambient right glow */}
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[700px] h-[600px] rounded-full bg-pres-accent/5 blur-[160px] pointer-events-none" />

        {/* Flexbox Centered Main Content Wrapper */}
        <div className="relative z-10 w-full max-w-[1760px] px-[80px] flex items-center justify-between gap-16">
          {/* Left Column (Title & Value Callout) */}
          <div className="w-[650px] flex flex-col justify-center">
            {/* Title Area */}
            <div className="mb-10">
              <motion.h1
                {...fadeUp(0)}
                className="pres-title font-bold font-heading tracking-tight text-white mb-4"
              >
                Pay <span className="text-pres-accent">Less.</span>
                <br />
                Ship <span className="text-pres-accent">More.</span>
              </motion.h1>
              <p className="text-[26px] text-pres-text-muted">Top talent, a fraction of US rates.</p>
              
              {/* Dynamic incremental 76% counter */}
              <motion.div {...fadeUp(0.12)} className="mt-6 inline-block">
                <span className="font-heading text-[38px] font-extrabold text-pres-accent flex items-baseline gap-2">
                  <span>{savingsCount}%</span>
                  <span className="text-[32px] font-bold text-pres-accent/90">saving</span>
                </span>
              </motion.div>
            </div>

            {/* Dynamic incremental 80% Hiring effort saved */}
            <motion.div
              {...fadeUp(0.2)}
              className="p-9 rounded-3xl bg-pres-surface/80 border border-pres-accent/30 shadow-2xl backdrop-blur-md max-w-[480px]"
            >
              <div className="text-[68px] font-extrabold font-heading text-white leading-none mb-3 tabular-nums">
                {effortCount}%
              </div>
              <div className="text-[30px] font-bold font-heading text-white mb-2">Hiring effort saved</div>
              <p className="text-[22px] text-pres-text-muted">We source, vet, and match. You skip the recruiting cycle.</p>
            </motion.div>
          </div>

          {/* Right Column: 4 Tier Cards with Zoom-out Drop Slash Cut + Whoosh Badge */}
          <div className="flex-1 max-w-[960px] flex flex-col justify-center gap-5">
            {comparisons.map((item, idx) => {
              // Right side starts strictly after left side finishes (2.4s) unless snapped immediately via click/Next
              const cardBaseDelay = 2.4 + idx * 0.95;
              const usShowDelay = cardBaseDelay;
              const slashLineDelay = cardBaseDelay + 0.55;
              const badgeWhooshDelay = cardBaseDelay + 0.82;

              return (
                <motion.div
                  key={isSnapped ? `card-snapped-${idx}` : `card-anim-${idx}`}
                  initial={isSnapped ? false : fadeUp(cardBaseDelay, 14).initial}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    isSnapped
                      ? { duration: 0 }
                      : { ...fadeUp(cardBaseDelay, 14).transition }
                  }
                  className="px-8 py-5 rounded-2xl bg-pres-surface/80 border border-white/10 hover:border-pres-accent/30 backdrop-blur-md shadow-xl overflow-hidden relative"
                >
                  {/* Top Row: Role + Tier on Left, Sliding Whoosh Badge on Right */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3.5">
                      <span className="text-[30px] font-bold font-heading text-white">{item.role}</span>
                      <span className="text-[17px] font-bold px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15">
                        {item.tier}
                      </span>
                    </div>

                    {/* Golden Savings Badge: Slides in from the right with fast whoosh sound */}
                    <motion.div
                      key={isSnapped ? `badge-snapped-${idx}` : `badge-anim-${idx}`}
                      initial={isSnapped ? false : { opacity: 0, x: 140, scale: 0.85 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={
                        isSnapped
                          ? { duration: 0 }
                          : {
                              delay: badgeWhooshDelay,
                              duration: 0.5,
                              type: "spring",
                              stiffness: 260,
                              damping: 18,
                            }
                      }
                      className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pres-accent/12 via-pres-accent/8 to-transparent border border-pres-accent/35 text-white shadow-[0_0_8px_rgba(255,173,1,0.08)] flex items-center gap-1.5"
                    >
                      <span className="text-[19px] font-medium text-white/90">Up to</span>
                      <span className="text-[20px] font-black text-pres-accent">
                        {item.savingsPct}
                      </span>
                      <span className="text-[19px] font-bold text-white tracking-wide">
                        Savings
                      </span>
                    </motion.div>
                  </div>

                  {/* Bottom Row: US Rate (Drops with Zoom-out & Slashes with blade sound) vs Riseup Rate */}
                  <div className="flex items-center justify-between text-[22px] pt-1">
                    {/* US Rate: Zoom-out drop from screen foreground into card + knife slash cut */}
                    <div className="relative inline-flex items-center">
                      <motion.div
                        key={isSnapped ? `us-snapped-${idx}` : `us-anim-${idx}`}
                        initial={isSnapped ? false : { opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          isSnapped
                            ? { duration: 0 }
                            : {
                                delay: usShowDelay,
                                duration: 0.42,
                                type: "spring",
                                stiffness: 300,
                                damping: 20,
                              }
                        }
                        className="relative text-white/50 font-medium"
                      >
                        <span className="text-white/40 mr-1.5">US</span>
                        <span>{item.usRate}</span>

                        {/* Slash Line: Rapidly cuts through the text with metallic blade sound */}
                        <motion.span
                          key={isSnapped ? `slash-snapped-${idx}` : `slash-anim-${idx}`}
                          initial={isSnapped ? false : { width: 0 }}
                          animate={{ width: "100%" }}
                          transition={
                            isSnapped
                              ? { duration: 0 }
                              : {
                                  delay: slashLineDelay,
                                  duration: 0.28,
                                  ease: [0.16, 1, 0.3, 1],
                                }
                          }
                          className="absolute left-0 top-1/2 -translate-y-1/2 h-[2.5px] bg-gradient-to-r from-rose-500 via-red-400 to-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.8)] pointer-events-none"
                        />
                      </motion.div>
                    </div>

                    {/* Riseup Rate: Sharp, prominent white price */}
                    <span className="text-white font-extrabold text-[24px] tracking-tight">
                      {item.riseUpRate}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <UsdNote />

        {/* Bottom subtle accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />

        {/* ROCKET CURTAIN PULL OVERLAY: 3D Rocket lifts Contact Page curtain from bottom to top */}
        <AnimatePresence>
          {isRocketCurtainActive && (
            <motion.div
              key="rocket-contact-curtain"
              initial={{ y: 1120 }}
              animate={{
                y: [1120, 880, 888, 876, 440, 0],
                x: [0, 0, -2, 2, 0, 0],
              }}
              transition={{
                duration: 4.2,
                times: [0, 0.16, 0.24, 0.32, 0.68, 1],
                ease: "easeInOut",
              }}
              className="absolute inset-0 z-[90] pointer-events-none"
            >
              {/* Illustrated 3D Rocket anchored atop the curtain's leading edge */}
              <div className="absolute -top-[198px] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-30">
                <div className="relative">
                  <IllustratedRocket />
                  {/* Floating Banner Tag */}
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [0, 1.1, 1], opacity: 1 }}
                    transition={{ delay: 0.75, duration: 0.45, ease: "easeOut" }}
                    className="pres-dark-safe-accent absolute top-[82px] left-[132px] whitespace-nowrap rounded-full bg-pres-accent px-4 py-1.5 font-heading text-[20px] font-bold uppercase text-pres-bg shadow-[0_0_20px_rgba(255,173,1,0.6)] border border-amber-300"
                  >
                    Grow With Us
                  </motion.span>
                </div>
                {/* Thruster Exhaust & Gold Curtain-Pull Tether Beam */}
                <div className="-mt-12 h-[120px] w-[54px] rounded-full bg-gradient-to-b from-sky-400/50 via-[#FFAD01]/35 to-transparent blur-xl" />
                <div className="w-[3px] h-[28px] -mt-[52px] bg-gradient-to-b from-white via-[#FFAD01] to-[#FFAD01] shadow-[0_0_12px_rgba(255,173,1,0.9)] rounded-full" />
              </div>

              {/* Rising Curtain Frame holding the Contact Page seamlessly */}
              <div className="relative w-[1920px] h-[1080px] border-t-[3px] border-[#FFAD01] shadow-[0_-24px_65px_rgba(255,173,1,0.28)] overflow-hidden">
                <ContactSlideContent immediate={true} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ScaledSlide>
  );
};

export default PricingSavingsSlide;
