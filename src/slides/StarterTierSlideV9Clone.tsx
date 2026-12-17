import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Check, Plus, Equal, Flame } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { presentationSound } from "@/lib/presentationSound";
import { fadeUp } from "@/lib/presentationMotion";
import { UsdNote } from "@/components/presentation/UsdNote";
import { getUrlOffer, isDiscounted, formatOfferPrice } from "@/lib/urlOffers";

interface StarterTierSlideV9CloneProps {
  onNavigate?: (index: number) => void;
}

export const StarterTierSlideV9Clone: React.FC<StarterTierSlideV9CloneProps> = () => {
  // 1: Low Risk card | 2: + All Upside ($10,000) | 3: + -> = Merged Outcome (clean exit to Slide 12)
  const [step, setStep] = useState<number>(1);

  const starterOffer = getUrlOffer("starter");
  const starterDiscounted = isDiscounted("starter");
  const starterPrice = starterDiscounted ? formatOfferPrice(starterOffer!.amount!) : "$1,900";

  // Auto-reveal Beat 1 -> Beat 2 shortly after slide opens
  useEffect(() => {
    const t = window.setTimeout(() => {
      setStep((s) => {
        if (s < 2) {
          presentationSound.play("nodeReveal", 1);
          return 2;
        }
        return s;
      });
    }, 950);
    return () => window.clearTimeout(t);
  }, []);

  // Multi-beat gate wired to Shell sub-dots & Next/Prev keys (no rocket on Slide 11 -> Slide 12)
  useEffect(() => {
    const tooltipText =
      step < 2
        ? "Reveal All Upside (1 of 2)"
        : step === 2
        ? "Combine Risk + Upside (2 of 2)"
        : "Continue to Cost Savings";

    window.__slideNavigationGate = {
      trigger: () => {
        if (step < 2) {
          presentationSound.play("nodeReveal", 1);
          setStep(2);
          return true;
        }
        if (step === 2) {
          presentationSound.play("counterSwell");
          setStep(3);
          return true;
        }
        return false; // Step 3 advances normally to Slide 12
      },
      prev: () => {
        if (step === 3) {
          setStep(2);
          return true;
        }
        return false;
      },
      goToStep: (targetStep: number) => {
        const clamped = Math.max(1, Math.min(3, targetStep));
        setStep(clamped);
      },
      tooltip: tooltipText,
      step,
      totalSteps: 3,
    };

    return () => {
      window.__slideNavigationGate = undefined;
    };
  }, [step]);

  const isMerged = step >= 3;

  const lowRiskItems = [
    { title: "Flexible cancellation", desc: "Month-to-month terms with prior notice" },
    { title: "Fast onboarding kickoff", desc: "Initial match in ~20 mins, per stack fit" },
    { title: "Pre-vetted engineers", desc: "Screened via our 7-stage evaluation" },
  ];

  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
        <SlideHeader />

        {/* Subtle warm ambient radial glow */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[960px] h-[540px] rounded-full bg-pres-accent/[0.04] blur-[160px]" />

        <div className="relative z-10 w-full max-w-[1520px] px-[80px] flex flex-col justify-center">
          {/* Clean Header */}
          <div className="mb-10">
            <motion.h1
              {...fadeUp(0)}
              className="font-heading text-[64px] font-black tracking-tight text-white leading-none mb-3"
            >
              Low Risk. <span className="text-pres-accent">All Upside.</span>
            </motion.h1>
            <motion.p
              {...fadeUp(0.08)}
              className="text-[22px] text-pres-text-muted font-normal"
            >
              Structured safeguards so you can start with confidence.
            </motion.p>
          </div>

          <AnimatePresence mode="wait">
            {!isMerged ? (
              <motion.div
                key="equation-view"
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex items-stretch justify-center gap-6 w-full"
              >
                {/* LEFT CARD: Low Risk */}
                <motion.div
                  initial={{ opacity: 0, x: -70 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 rounded-[28px] bg-[#11131b]/95 border border-white/12 p-10 flex flex-col justify-center shadow-[0_24px_55px_rgba(0,0,0,0.55)]"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-400/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                    <h2 className="font-heading text-[38px] font-bold text-white tracking-tight">
                      Low Risk
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {lowRiskItems.map((item) => (
                      <div
                        key={item.title}
                        className="group/item flex items-start gap-4 px-4 py-3 -mx-4 rounded-xl border border-transparent hover:border-amber-400/40 hover:bg-white/[0.06] transition-all duration-300 ease-out cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-full border border-indigo-300/40 bg-indigo-400/10 flex items-center justify-center text-indigo-300 shrink-0 mt-0.5 transition-all duration-300 group-hover/item:scale-110 group-hover/item:bg-gradient-to-tr group-hover/item:from-amber-200 group-hover/item:to-teal-200 group-hover/item:border-white group-hover/item:shadow-[0_0_12px_rgba(255,255,255,0.45)] group-hover/item:text-slate-950">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </div>
                        <div>
                          <div className="text-[22px] font-bold text-white leading-tight group-hover/item:text-amber-300 transition-colors">
                            {item.title}
                          </div>
                          <div className="text-[16px] text-white/55 group-hover/item:text-white/80 transition-colors mt-1">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* CENTER '+' OPERATOR BADGE */}
                <div className="flex items-center justify-center z-20 -mx-3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
                    animate={
                      step >= 2
                        ? { opacity: 1, scale: 1, rotate: 0 }
                        : { opacity: 0, scale: 0.4, rotate: -90 }
                    }
                    transition={{ duration: 0.45, type: "spring", stiffness: 260, damping: 18 }}
                    className="w-14 h-14 rounded-full bg-[#1a150b] border-2 border-pres-accent text-pres-accent flex items-center justify-center shadow-[0_0_24px_rgba(255,173,1,0.3)]"
                  >
                    <Plus className="w-7 h-7 stroke-[2.8]" />
                  </motion.div>
                </div>

                {/* RIGHT CARD: All upside ($10,000) */}
                <motion.div
                  initial={{ opacity: 0, x: 70 }}
                  animate={step >= 2 ? { opacity: 1, x: 0 } : { opacity: 0, x: 70 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 rounded-[28px] bg-gradient-to-br from-[#1f180b]/95 to-[#12100a]/95 border-2 border-pres-accent/70 p-10 flex flex-col justify-center shadow-[0_24px_55px_rgba(0,0,0,0.55)]"
                >
                  <div className="text-[30px] font-bold text-pres-accent font-heading mb-2">
                    All upside
                  </div>
                  <div
                    className="font-heading text-[104px] font-black leading-none text-white tracking-tight mb-3"
                    style={{ textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)" }}
                  >
                    $10,000
                  </div>
                  <div className="text-[23px] text-white/85 font-medium mb-8">
                    of Chief Architect guidance, included
                  </div>

                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-pres-accent/12 border border-pres-accent/35 text-[16px] font-semibold text-amber-100">
                      <span className="w-2.5 h-2.5 rounded-full bg-pres-accent shrink-0" />
                      3x faster than hiring
                    </div>
                    <br />
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-pres-accent/12 border border-pres-accent/35 text-[16px] font-semibold text-amber-100">
                      <span className="w-2.5 h-2.5 rounded-full bg-pres-accent shrink-0" />
                      160h of dev time every month
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              /* MERGED OUTCOME CARD (+ -> = Unified Package) */
              <motion.div
                key="merged-outcome"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 22 }}
                className="mx-auto w-full max-w-[1160px] rounded-[32px] bg-gradient-to-br from-[#191610] via-[#10121a] to-[#0b0d14] border-2 border-pres-accent p-11 shadow-[0_0_45px_rgba(255,173,1,0.18)]"
              >
                <div className="flex items-center justify-between gap-8 mb-8 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-pres-accent text-pres-bg pres-dark-safe-accent flex items-center justify-center shrink-0">
                      <Equal className="w-6 h-6 stroke-[3]" />
                    </div>
                    <h2 className="font-heading text-[40px] font-black text-white leading-tight">
                      Your Engineering Advantage
                    </h2>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[13px] font-bold uppercase tracking-wider mb-1.5">
                      Flexible Terms
                    </span>
                    <div
                      className="font-heading text-[52px] font-black text-white leading-none"
                      style={{ textShadow: "0 2px 10px rgba(0, 0, 0, 0.45)" }}
                    >
                      {starterPrice}
                      <span className="text-[22px] font-semibold text-white/60">/mo</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-center">
                    <div className="text-[24px] font-bold text-white leading-snug">
                      Flexible Notice · Pre-Vetted
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/[0.04] border border-emerald-500/35 flex items-center justify-center text-center">
                    <div className="text-[24px] font-bold text-emerald-300 leading-snug">
                      Up to $10,000 Value Included
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/[0.04] border border-pres-accent/40 flex items-center justify-center text-center">
                    <div className="text-[24px] font-bold text-pres-accent leading-snug">
                      160h/mo · Fast Kickoff
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Pill */}
          <div className="mt-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#1a1409] border border-pres-accent/35 text-pres-accent text-[16px] font-semibold">
              <Flame className="w-4 h-4 text-pres-accent fill-pres-accent/30" />
              <span>Limited slots this quarter</span>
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
