import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, staggerDelay } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";
import { UsdNote } from "@/components/presentation/UsdNote";

interface PricingSavingsSlideProps {
  onNavigate?: (index: number) => void;
}

export const PricingSavingsSlide: React.FC<PricingSavingsSlideProps> = () => {
  const [savingsCount, setSavingsCount] = useState(0);
  const [effortCount, setEffortCount] = useState(0);

  // 1. Dynamic Counter Increment for 76% and 80% with smooth easing
  useEffect(() => {
    let animFrame: number;
    const startTime = performance.now();
    const duration = 1200; // 1.2s smooth count up

    const updateCounters = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, Math.max(0, (elapsed - 200) / duration));
      // Ease out quartic for sleek deceleration
      const ease = 1 - Math.pow(1 - progress, 4);

      setSavingsCount(Math.round(ease * 76));
      setEffortCount(Math.round(ease * 80));

      if (progress < 1) {
        animFrame = requestAnimationFrame(updateCounters);
      }
    };

    animFrame = requestAnimationFrame(updateCounters);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  // 2. Audio orchestration: Slash on drop & strike + Whoosh on right savings badge entrance
  useEffect(() => {
    const timers: number[] = [];

    // Card 0 (Starter): Drop & Cut at 0.7s, Whoosh badge at 1.08s
    // Card 1 (Mid): Drop & Cut at 1.4s, Whoosh badge at 1.78s
    // Card 2 (Skilled): Drop & Cut at 2.1s, Whoosh badge at 2.48s
    // Card 3 (Leadership): Drop & Cut at 2.8s, Whoosh badge at 3.18s
    [0, 1, 2, 3].forEach((idx) => {
      const baseDelay = 0.7 + idx * 0.7;

      // Drop slash cut sound
      timers.push(
        window.setTimeout(() => {
          presentationSound.play("slashCut", idx);
        }, Math.round((baseDelay + 0.16) * 1000))
      );

      // Whoosh badge sound
      timers.push(
        window.setTimeout(() => {
          presentationSound.play("whooshFast");
        }, Math.round((baseDelay + 0.38) * 1000))
      );
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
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
              const baseDelay = 0.7 + idx * 0.7;
              const usDropDelay = baseDelay;
              const slashLineDelay = baseDelay + 0.16;
              const badgeWhooshDelay = baseDelay + 0.38;

              return (
                <motion.div
                  key={idx}
                  {...fadeUp(staggerDelay(idx, 0.18, 0.07), 14)}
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
                      initial={{ opacity: 0, x: 140, scale: 0.85 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{
                        delay: badgeWhooshDelay,
                        duration: 0.5,
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                      }}
                      className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pres-accent/20 via-pres-accent/15 to-transparent border border-pres-accent/50 text-white shadow-[0_0_20px_rgba(255,173,1,0.25)] flex items-center gap-1.5"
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
                        initial={{ opacity: 0, scale: 2.2, y: -30, filter: "blur(6px)" }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                          delay: usDropDelay,
                          duration: 0.42,
                          type: "spring",
                          stiffness: 300,
                          damping: 20,
                        }}
                        className="relative text-white/50 font-medium"
                      >
                        <span className="text-white/40 mr-1.5">US</span>
                        <span>{item.usRate}</span>

                        {/* Slash Line: Rapidly cuts through the text with metallic blade sound */}
                        <motion.span
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{
                            delay: slashLineDelay,
                            duration: 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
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
      </div>
    </ScaledSlide>
  );
};

export default PricingSavingsSlide;
