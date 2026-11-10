import React, { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, fadeIn, presentationEase } from "@/lib/presentationMotion";
import { slide5CostImage } from "@/assets/slide5CostImageData";
import { slide5CostAltImage } from "@/assets/slide5CostAltImageData";
import { Slide5ImageVariant, getInitialSlide5Variant } from "@/lib/slide5Rotation";
import { Clock, RefreshCw, Moon, Banknote, SearchCheck, RotateCcw } from "lucide-react";
import { presentationSound } from "@/lib/presentationSound";

const UNPRICED_POINTS = [
  {
    icon: Clock,
    title: "Customers who stop waiting.",
    desc: "Lost pipeline, missed ship dates, and early churn you can't reverse.",
    dropDelay: 3.2, // 3rd (last to drop, fills top)
  },
  {
    icon: RefreshCw,
    title: "A team stuck rewriting.",
    desc: "Senior engineering capacity burned fixing fragile spaghetti code.",
    dropDelay: 2.5, // 2nd (middle)
  },
  {
    icon: Moon,
    title: "Nights you never get back.",
    desc: "Midnight outages, founder stress, and lost momentum for months.",
    dropDelay: 1.8, // 1st (first to drop all the way to the bottom)
  },
];

// Sequential Icon-to-Text expansion chips:
// Choreography:
// 1. Icon appears first with smooth spring pop
// 2. Clear deliberate time gap
// 3. Text & capsule unfold gracefully from behind the icon
// Fixed container height (min-h-[120px]) ensures ZERO pushing/shifting of the $35,000 counter.
const BREAKDOWN_BUBBLES = [
  {
    icon: Banknote,
    label: "3 mo sunk salary",
    amount: "~$24k",
    borderColor: "#FFFFFF",
    glowColor: "rgba(255, 255, 255, 0.35)",
    iconBg: "bg-white/10",
    iconColor: "text-white",
    dotColor: "#FFFFFF",
    iconDelay: 8.2, // 3rd (last to appear, on row 1 left)
    unfoldDelay: 8.8,
    textDelay: 9.05,
  },
  {
    icon: SearchCheck,
    label: "Recruiting & vetting",
    amount: "~$5k",
    borderColor: "#FFAD01",
    glowColor: "rgba(255, 173, 1, 0.40)",
    iconBg: "bg-[#FFAD01]/15",
    iconColor: "text-[#FFAD01]",
    dotColor: "#FFAD01",
    iconDelay: 6.5, // 2nd (middle, on row 1 right)
    unfoldDelay: 7.1,
    textDelay: 7.35,
  },
  {
    icon: RotateCcw,
    label: "Severance & restart",
    amount: "~$6k",
    borderColor: "#94A3B8",
    glowColor: "rgba(148, 163, 184, 0.35)",
    iconBg: "bg-slate-400/15",
    iconColor: "text-slate-300",
    dotColor: "#CBD5E1",
    iconDelay: 4.8, // 1st (starts first from the bottom row 2!)
    unfoldDelay: 5.4,
    textDelay: 5.65,
  },
];

// Rolling counter from 0 to 35,000 with satisfying ascending Liquid Marimba drops
const CounterNumber = ({ target }: { target: number }) => {
  const spring = useSpring(0, { stiffness: 35, damping: 22 });
  const [displayValue, setDisplayValue] = useState("$0");
  const lastTickThreshold = useRef(0);
  const swellPlayed = useRef(false);

  useEffect(() => {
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
  }, [spring, target]);

  return <span>{displayValue}</span>;
};

export const BadHireConsolidatedSlide: React.FC<{
  imageVariant?: Slide5ImageVariant;
}> = ({ imageVariant }) => {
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
        {/* Background photo: starts 100% crystal clear with natural brightness, dims down into night */}
        <motion.img
          src={activeImage}
          alt="Late-night office workspace depicting bad hire cost context"
          width={1920}
          height={1088}
          loading="eager"
          initial={{ filter: "blur(0px) brightness(1.15) contrast(1.05)" }}
          animate={{ filter: "blur(0px) brightness(0.72) contrast(1.15)" }}
          transition={{ delay: 0.8, duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dynamic seamless blend overlay: begins completely transparent so the photo is crystal clear, then smoothly darkens */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.90 }}
          transition={{ delay: 0.8, duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 problem-story-overlay-slide5-blend pointer-events-none"
        />

        {/* Reference UI micro-dot mesh texture across the slide canvas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.8, ease: "easeOut" }}
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255, 173, 1, 0.12) 1.2px, transparent 1.6px)",
            backgroundSize: "16px 16px",
            WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 50%, black 35%, transparent 85%)",
            maskImage: "radial-gradient(ellipse 90% 80% at 50% 50%, black 35%, transparent 85%)",
          }}
        />
        <SlideHeader />

        {/* Ambient neutral radial glow behind the money metric */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.5 }}
          className="absolute left-[200px] top-[300px] w-[500px] h-[400px] pointer-events-none rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255, 255, 255, 0.10) 0%, rgba(255, 255, 255, 0.02) 55%, transparent 75%)",
          }}
        />

        <div className="relative z-10 h-full flex items-center px-[100px] pt-[40px]">
          {/* Left Column: The Quantifiable $35,000 Sunk Capital */}
          <div className="w-[840px] shrink-0 flex flex-col items-start pr-12">
            {/* Sequential Icon -> Time Gap -> Text Unfolding Chips:
                Row 1 contains Chip 1 & Chip 2; Row 2 contains Chip 3.
                Explicit 2-row layout guarantees Chip 3 starts and unfolds directly on Row 2
                with zero awkward wrapping, bouncing, or sudden dropping from Row 1. */}
            <div className="flex flex-col gap-y-3 mb-6 h-[124px] w-full">
              {/* Row 1: 3 mo sunk salary + Recruiting & vetting */}
              <div className="flex items-center gap-x-3.5 h-[52px]">
                {BREAKDOWN_BUBBLES.slice(0, 2).map((bubble) => {
                  const ChipIcon = bubble.icon;
                  return (
                    <div key={bubble.label} className="relative flex items-center h-[52px]">
                      {/* The Unfolding Container: pill container holding icon and sliding text */}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: bubble.iconDelay,
                          duration: 0.45,
                          type: "spring",
                          stiffness: 280,
                          damping: 18,
                        }}
                        className="flex items-center overflow-hidden rounded-full border shadow-xl backdrop-blur-xl bg-[#0b0c14]/94 h-[50px]"
                        style={{
                          borderColor: bubble.borderColor,
                          boxShadow: `0 0 16px ${bubble.glowColor}, 0 8px 24px rgba(0,0,0,0.5)`,
                        }}
                      >
                        {/* 1. Graphic Icon: presents first */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${bubble.iconBg} ${bubble.iconColor} ml-1 my-1`}>
                          <ChipIcon className="w-5 h-5" />
                        </div>

                        {/* 2. Text Content: unfolds smoothly from behind the icon after a deliberate time gap */}
                        <motion.div
                          initial={{ maxWidth: 0, opacity: 0, x: -16, filter: "blur(4px)" }}
                          animate={{ maxWidth: "320px", opacity: 1, x: 0, filter: "blur(0px)" }}
                          transition={{
                            delay: bubble.unfoldDelay,
                            duration: 0.65,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex items-center gap-2.5 pl-2 pr-5 py-2 whitespace-nowrap overflow-hidden"
                        >
                          {/* Status bullet matching the border tone */}
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                            style={{ backgroundColor: bubble.dotColor }}
                          />
                          <span className="text-[19px] font-medium tracking-tight text-white/95">
                            {bubble.label}
                          </span>
                          <span className="text-[20px] font-bold font-mono text-white ml-0.5">
                            {bubble.amount}
                          </span>
                        </motion.div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              {/* Row 2: Severance & restart (starts on its own row, rises into place smoothly) */}
              <div className="flex items-center h-[52px]">
                {BREAKDOWN_BUBBLES.slice(2).map((bubble) => {
                  const ChipIcon = bubble.icon;
                  return (
                    <div key={bubble.label} className="relative flex items-center h-[52px]">
                      {/* The Unfolding Container: pill container holding icon and sliding text */}
                      <motion.div
                        initial={{ opacity: 0, y: 16, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: bubble.iconDelay,
                          duration: 0.5,
                          type: "spring",
                          stiffness: 260,
                          damping: 18,
                        }}
                        className="flex items-center overflow-hidden rounded-full border shadow-xl backdrop-blur-xl bg-[#0b0c14]/94 h-[50px]"
                        style={{
                          borderColor: bubble.borderColor,
                          boxShadow: `0 0 16px ${bubble.glowColor}, 0 8px 24px rgba(0,0,0,0.5)`,
                        }}
                      >
                        {/* 1. Graphic Icon: presents first */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${bubble.iconBg} ${bubble.iconColor} ml-1 my-1`}>
                          <ChipIcon className="w-5 h-5" />
                        </div>

                        {/* 2. Text Content: unfolds smoothly from behind the icon after a deliberate time gap */}
                        <motion.div
                          initial={{ maxWidth: 0, opacity: 0, x: -16, filter: "blur(4px)" }}
                          animate={{ maxWidth: "320px", opacity: 1, x: 0, filter: "blur(0px)" }}
                          transition={{
                            delay: bubble.unfoldDelay,
                            duration: 0.65,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex items-center gap-2.5 pl-2 pr-5 py-2 whitespace-nowrap overflow-hidden"
                        >
                          {/* Status bullet matching the border tone */}
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                            style={{ backgroundColor: bubble.dotColor }}
                          />
                          <span className="text-[19px] font-medium tracking-tight text-white/95">
                            {bubble.label}
                          </span>
                          <span className="text-[20px] font-bold font-mono text-white ml-0.5">
                            {bubble.amount}
                          </span>
                        </motion.div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean white counter number with subtle neutral glow: position is permanently locked and stable */}
            <motion.div
              initial={{ opacity: 0, y: 24, color: "#0b0c14" }}
              animate={{
                opacity: 1,
                y: 0,
                color: ["#0b0c14", "#0b0c14", "#ffffff"],
              }}
              transition={{
                delay: 0.2,
                duration: 2.8,
                times: [0, 0.25, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-price text-[148px] font-extrabold leading-none tracking-tight mb-2 text-white drop-shadow-[0_10px_35px_rgba(255,255,255,0.22)]"
            >
              <CounterNumber target={35000} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20, color: "#1e293b" }}
              animate={{
                opacity: 1,
                y: 0,
                color: ["#1e293b", "#1e293b", "rgba(255, 255, 255, 0.90)"],
              }}
              transition={{
                delay: 0.38,
                duration: 2.6,
                times: [0, 0.25, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[28px] font-semibold mb-8"
            >
              lost in direct capital on one bad hire
            </motion.p>

            {/* Punchline */}
            <motion.div
              {...fadeUp(4.4, 16)}
              className="px-5 py-3 rounded-xl bg-pres-surface/80 border border-white/10 text-[22px] font-heading font-medium text-white/80"
            >
              <span className="text-pres-accent font-bold">And that is only</span> what you can count on a spreadsheet.
            </motion.div>
          </div>

          {/* Elegant vertical hairline divider */}
          <motion.div {...fadeIn(1.5)} className="h-[460px] w-px bg-gradient-to-b from-transparent via-pres-accent/30 to-transparent shrink-0 mx-[40px]" />

          {/* Right Column: The Uncountable Hidden Toll - Stepper Timeline Folder Reveal */}
          <div className="flex-1 flex flex-col justify-center gap-5 pl-2">
            <motion.p
              {...fadeUp(1.6, 16)}
              className="text-[19px] uppercase tracking-[0.22em] font-bold text-white/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] mb-1 ml-[82px]"
            >
              What the money doesn't cover
            </motion.p>

            <div className="relative flex flex-col gap-5">
              {/* Vertical timeline spine connecting the icon nodes - extended above and below like reference UI */}
              <motion.div
                {...fadeIn(1.6)}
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

                      {/* Dropping circular icon node */}
                      <motion.div
                        initial={{ y: dropDistance, opacity: 0, scale: 0.7 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{
                          y: {
                            type: "spring",
                            stiffness: 170,
                            damping: 20,
                            delay: pt.dropDelay,
                          },
                          opacity: { duration: 0.28, delay: pt.dropDelay },
                          scale: { duration: 0.45, delay: pt.dropDelay },
                        }}
                        className="w-full h-full rounded-full bg-[#12131a] border border-pres-accent/60 flex items-center justify-center text-pres-accent shadow-[0_0_24px_rgba(255,173,1,0.35)]"
                      >
                        <Icon className="w-7 h-7" />
                      </motion.div>
                    </div>

                    {/* Folder card: solid high-contrast dark card preventing background bleed */}
                    <motion.div
                      initial={{ opacity: 0, x: -28, scaleX: 0.85 }}
                      animate={{ opacity: 1, x: 0, scaleX: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: landTime + 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: "left center" }}
                      className="group relative flex-1 px-7 py-5 rounded-2xl bg-[#0b0c12]/96 border border-white/15 hover:border-pres-accent/60 backdrop-blur-xl transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.65)] overflow-hidden"
                    >
                      {/* Emergence light sweep */}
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
