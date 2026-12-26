import React, { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, fadeIn, presentationEase } from "@/lib/presentationMotion";
import { slide5CostImage } from "@/assets/slide5CostImageData";
import { slide5CostAltImage } from "@/assets/slide5CostAltImageData";
import { Slide5ImageVariant, getInitialSlide5Variant } from "@/lib/slide5Rotation";
import { Clock, RefreshCw, Moon } from "lucide-react";
import { presentationSound } from "@/lib/presentationSound";

const UNPRICED_POINTS = [
  {
    icon: Clock,
    title: "Customers who stop waiting.",
    desc: "Lost pipeline, missed ship dates, and early churn you can't reverse.",
    dropDelay: 2.8, // 3rd (last to drop, fills top)
  },
  {
    icon: RefreshCw,
    title: "A team stuck rewriting.",
    desc: "Senior engineering capacity burned fixing fragile spaghetti code.",
    dropDelay: 2.1, // 2nd (middle)
  },
  {
    icon: Moon,
    title: "Nights you never get back.",
    desc: "Midnight outages, founder stress, and lost momentum for months.",
    dropDelay: 1.4, // 1st (first to drop all the way to the bottom)
  },
];

// Rolling counter from 0 to 35,000 with satisfying ascending Liquid Marimba drops
const CounterNumber = ({ target, snap }: { target: number; snap?: boolean }) => {
  const spring = useSpring(0, { stiffness: 35, damping: 22 });
  const [displayValue, setDisplayValue] = useState("$0");
  const lastTickThreshold = useRef(0);
  const swellPlayed = useRef(false);

  useEffect(() => {
    if (snap) {
      spring.jump(target);
      setDisplayValue(`$${target.toLocaleString("en-US")}`);
      return;
    }

    // Start counter right away as the primary anchor on slide entrance
    const timer = setTimeout(() => {
      spring.set(target);
    }, 380);

    const unsubscribe = spring.on("change", (latest) => {
      setDisplayValue(`$${Math.round(latest).toLocaleString("en-US")}`);

      // Play ascending marimba droplet every ~$2,400 step as the number climbs
      const currentMilestone = Math.floor(latest / 2400);
      if (currentMilestone > lastTickThreshold.current && latest < target * 0.98) {
        lastTickThreshold.current = currentMilestone;
        const progress = Math.min(1, latest / target);
        presentationSound.play("marimbaDrop", progress);
      }

      // Play soft satisfying resolution chord when target $35,000 is reached
      if (latest >= target * 0.98 && !swellPlayed.current) {
        swellPlayed.current = true;
        presentationSound.play("counterSwell");
      }
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [spring, target, snap]);

  return <span>{displayValue}</span>;
};

export const BadHireConsolidatedSlide: React.FC<{
  imageVariant?: Slide5ImageVariant;
}> = ({ imageVariant }) => {
  const [isSnapped, setIsSnapped] = useState(false);
  const autoCompleteTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // Allow full animation sequence to finish (last card ends at ~4.08s) before unlocking auto-advance
    autoCompleteTimerRef.current = window.setTimeout(() => setIsSnapped(true), 4200);
    return () => {
      if (autoCompleteTimerRef.current !== null) {
        window.clearTimeout(autoCompleteTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    window.__slideNavigationGate = {
      trigger: () => {
        if (!isSnapped) {
          if (autoCompleteTimerRef.current !== null) {
            window.clearTimeout(autoCompleteTimerRef.current);
            autoCompleteTimerRef.current = null;
          }
          setIsSnapped(true);
          return true;
        }
        return false;
      },
      tooltip: isSnapped ? "Continue" : "Finish animation",
    };
    return () => {
      delete window.__slideNavigationGate;
    };
  }, [isSnapped]);

  let paramVariant: Slide5ImageVariant | null = null;
  if (typeof window !== "undefined") {
    const p = new URLSearchParams(window.location.search).get("v5img");
    if (p === "1" || p === "2") paramVariant = p;
  }
  const currentVariant = paramVariant || imageVariant || getInitialSlide5Variant();
  const activeImage = currentVariant === "2" ? slide5CostAltImage : slide5CostImage;

  return (
    <ScaledSlide>
      <div className="slide-dark-bg problem-story relative w-[1920px] h-[1080px] overflow-hidden text-pres-text font-sans">
        {/* Background photo: starts 100% crystal clear, fades smoothly as writing emerges */}
        <motion.img
          src={activeImage}
          alt="Late-night office workspace depicting bad hire cost context"
          width={1920}
          height={1088}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dynamic seamless blend overlay: begins completely transparent so the photo is crystal clear, then smoothly settles with balanced contrast */}
        <motion.div
          key={isSnapped ? "overlay-snapped" : "overlay-anim"}
          initial={isSnapped ? false : { opacity: 0 }}
          animate={{ opacity: 0.82 }}
          transition={isSnapped ? { duration: 0 } : { delay: 0.7, duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 problem-story-overlay-slide5-blend pointer-events-none"
        />

        <SlideHeader />

        {/* Ambient neutral radial glow behind the money metric */}
        <motion.div
          key={isSnapped ? "glow-snapped" : "glow-anim"}
          initial={isSnapped ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={isSnapped ? { duration: 0 } : { delay: 1.2, duration: 1.5 }}
          className="absolute left-[180px] top-[280px] w-[550px] h-[450px] pointer-events-none rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.02) 55%, transparent 75%)",
          }}
        />

        <div className="relative z-10 h-full flex items-center px-[100px] pt-[40px]">
          {/* Left Column: The Quantifiable $35,000 Sunk Capital */}
          <div className="w-[840px] shrink-0 flex flex-col items-start pr-12">
            {/* Clean white counter number with subtle neutral glow: position is permanently locked and stable */}
            <motion.div
              key={isSnapped ? "counter-snapped" : "counter-anim"}
              initial={isSnapped ? false : fadeUp(0.2, 24).initial}
              animate={{ opacity: 1, y: 0 }}
              transition={isSnapped ? { duration: 0 } : fadeUp(0.2, 24).transition}
              className="font-price text-[152px] font-extrabold leading-none tracking-tight mb-3 text-white drop-shadow-[0_10px_35px_rgba(255,255,255,0.22)]"
            >
              <CounterNumber target={35000} snap={isSnapped} />
            </motion.div>

            <motion.p
              key={isSnapped ? "subtitle-snapped" : "subtitle-anim"}
              initial={isSnapped ? false : fadeUp(0.38, 20).initial}
              animate={{ opacity: 1, y: 0 }}
              transition={isSnapped ? { duration: 0 } : fadeUp(0.38, 20).transition}
              className="text-[32px] font-semibold text-white/90 mb-9 leading-snug max-w-[680px]"
            >
              lost in direct capital on one bad hire
            </motion.p>

            {/* Punchline */}
            <motion.div
              key={isSnapped ? "punchline-snapped" : "punchline-anim"}
              initial={isSnapped ? false : fadeUp(1.2, 16).initial}
              animate={{ opacity: 1, y: 0 }}
              transition={isSnapped ? { duration: 0 } : fadeUp(1.2, 16).transition}
              className="px-6 py-3.5 rounded-2xl bg-[#0e1017]/85 border border-white/12 text-[22px] font-heading font-medium text-white/85 shadow-xl backdrop-blur-md"
            >
              <span className="text-pres-accent font-bold">And that is only</span> what you can count on a spreadsheet.
            </motion.div>
          </div>

          {/* Right Column: The Uncountable Hidden Toll - Stepper Timeline Folder Reveal */}
          <div className="flex-1 flex flex-col justify-center gap-5 pl-2">
            <motion.p
              key={isSnapped ? "right-title-snapped" : "right-title-anim"}
              initial={isSnapped ? false : fadeUp(1.6, 16).initial}
              animate={{ opacity: 1, y: 0 }}
              transition={isSnapped ? { duration: 0 } : fadeUp(1.6, 16).transition}
              className="text-[19px] uppercase tracking-[0.22em] font-bold text-white/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] mb-1 ml-[82px]"
            >
              What the money doesn't cover
            </motion.p>

            <div className="relative flex flex-col gap-5">
              {/* Vertical timeline spine connecting the icon nodes - extended above and below like reference UI */}
              <motion.div
                key={isSnapped ? "spine-snapped" : "spine-anim"}
                initial={isSnapped ? false : fadeIn(1.6).initial}
                animate={{ opacity: 1 }}
                transition={isSnapped ? { duration: 0 } : fadeIn(1.6).transition}
                className="absolute left-[30px] -top-16 -bottom-16 w-[2px] bg-gradient-to-b from-transparent via-pres-accent/60 to-transparent pointer-events-none"
              />

              {UNPRICED_POINTS.map((pt, i) => {
                const Icon = pt.icon;
                const landTime = pt.dropDelay + 0.55; // Moment icon finishes dropping onto its station
                // Distance to drop along the line (drops from the top of the timeline downwards)
                const dropDistance = -80 - i * 45;

                return (
                  <div key={pt.title} className="relative flex items-center gap-5">
                    {/* Icon container: drops down along the line track */}
                    <div className="relative z-10 w-[62px] h-[62px] shrink-0">
                      {/* Landing shockwave pulse */}
                      {!isSnapped && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: [0, 0.8, 0], scale: [0.6, 1.4, 1.8] }}
                          transition={{
                            duration: 0.75,
                            delay: landTime,
                            ease: "easeOut",
                          }}
                          className="absolute inset-[-4px] rounded-full border border-pres-accent/80 pointer-events-none"
                        />
                      )}

                      {/* Dropping circular icon node */}
                      <motion.div
                        key={isSnapped ? `node-snapped-${i}` : `node-anim-${i}`}
                        initial={isSnapped ? false : { y: dropDistance, opacity: 0, scale: 0.7 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={
                          isSnapped
                            ? { duration: 0 }
                            : {
                                y: {
                                  type: "spring",
                                  stiffness: 170,
                                  damping: 20,
                                  delay: pt.dropDelay,
                                },
                                opacity: { duration: 0.28, delay: pt.dropDelay },
                                scale: { duration: 0.45, delay: pt.dropDelay },
                              }
                        }
                        className="w-full h-full rounded-full bg-[#12131a] border border-pres-accent/60 flex items-center justify-center text-pres-accent shadow-[0_0_24px_rgba(255,173,1,0.35)]"
                      >
                        <Icon className="w-7 h-7" />
                      </motion.div>
                    </div>

                    {/* Folder card: solid high-contrast dark card preventing background bleed */}
                    <motion.div
                      key={isSnapped ? `card-snapped-${i}` : `card-anim-${i}`}
                      initial={isSnapped ? false : { opacity: 0, x: -28, scaleX: 0.85 }}
                      animate={{ opacity: 1, x: 0, scaleX: 1 }}
                      transition={
                        isSnapped
                          ? { duration: 0 }
                          : {
                              duration: 0.65,
                              delay: landTime + 0.08,
                              ease: [0.16, 1, 0.3, 1],
                            }
                      }
                      style={{ transformOrigin: "left center" }}
                      className="group relative flex-1 px-7 py-5 rounded-2xl bg-[#0b0c12]/96 border border-white/15 hover:border-pres-accent/60 backdrop-blur-xl transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.65)] overflow-hidden"
                    >
                      {/* Emergence light sweep */}
                      {!isSnapped && (
                        <motion.div
                          initial={{ x: "-100%", opacity: 0.6 }}
                          animate={{ x: "100%", opacity: 0 }}
                          transition={{
                            duration: 0.85,
                            delay: landTime + 0.12,
                            ease: "easeOut",
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-pres-accent/20 to-transparent pointer-events-none"
                        />
                      )}

                      <div className="py-1">
                        <h3 className="text-[28px] font-bold font-heading text-white leading-snug mb-1.5 flex items-center gap-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                          {pt.title}
                        </h3>
                        <p className="text-[19px] text-white/85 leading-relaxed font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
                          {pt.desc}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom subtle accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};
export default BadHireConsolidatedSlide;
