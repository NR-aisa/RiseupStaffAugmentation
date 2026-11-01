import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, fadeIn, presentationEase } from "@/lib/presentationMotion";
import { slide5CostImage } from "@/assets/slide5CostImageData";
import { AlertTriangle, Clock, RefreshCw, Moon } from "lucide-react";

const UNPRICED_POINTS = [
  {
    icon: Clock,
    title: "Customers who stop waiting.",
    desc: "Lost pipeline, missed ship dates, and early churn you can't reverse.",
    delay: 0.65,
  },
  {
    icon: RefreshCw,
    title: "A team stuck rewriting.",
    desc: "Senior engineering capacity burned fixing fragile spaghetti code.",
    delay: 1.05,
  },
  {
    icon: Moon,
    title: "Nights you never get back.",
    desc: "Midnight outages, founder stress, and lost momentum for months.",
    delay: 1.45,
  },
];

const BREAKDOWN_CHIPS = [
  "3 mo sunk salary ~$24k",
  "Recruiting & vetting ~$5k",
  "Severance & restart ~$6k",
];

// Rolling counter from 0 to 35,000
const CounterNumber = ({ target }: { target: number }) => {
  const spring = useSpring(0, { stiffness: 45, damping: 20 });
  const [displayValue, setDisplayValue] = useState("$0");

  useEffect(() => {
    spring.set(target);
    const unsubscribe = spring.on("change", (latest) => {
      setDisplayValue(`$${Math.round(latest).toLocaleString("en-US")}`);
    });
    return () => unsubscribe();
  }, [spring, target]);

  return <span>{displayValue}</span>;
};

export const BadHireConsolidatedSlide: React.FC = () => {
  return (
    <ScaledSlide>
      <div className="slide-dark-bg problem-story relative w-[1920px] h-[1080px] overflow-hidden text-pres-text font-sans">
        {/* Background photo & balanced cinematic layering */}
        <motion.img
          {...fadeIn(0)}
          src={slide5CostImage}
          alt="Exhausted founder surrounded by financial invoices and calculator at night"
          width={1920}
          height={1088}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-65"
        />
        {/* Soft edge fade: keep left dark for metrics while letting the founder and desk documents show naturally */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50" />
        <SlideHeader />

        {/* Ambient warm radial glow behind the money metric */}
        <div
          className="absolute left-[200px] top-[300px] w-[500px] h-[400px] pointer-events-none rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255, 173, 1, 0.16) 0%, rgba(255, 173, 1, 0.03) 55%, transparent 75%)",
          }}
        />

        <div className="relative z-10 h-full flex items-center px-[100px] pt-[40px]">
          {/* Left Column: The Quantifiable $35,000 Sunk Capital */}
          <div className="w-[840px] shrink-0 flex flex-col items-start pr-12">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pres-accent/10 border border-pres-accent/30 text-pres-accent text-[16px] font-semibold tracking-wider uppercase mb-6"
            >
              <AlertTriangle className="w-4 h-4" />
              The True Cost of a Cheap Hire
            </motion.div>

            {/* Glowing gold shimmer number */}
            <motion.div
              {...fadeUp(0.12)}
              className="font-price text-[148px] font-extrabold leading-none tracking-tight mb-2 drop-shadow-[0_10px_35px_rgba(255,173,1,0.35)]"
              style={{
                background: "linear-gradient(135deg, #FFFFFF 0%, #FFE082 30%, #FFB300 70%, #FF8F00 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              <CounterNumber target={35000} />
            </motion.div>

            <motion.p
              {...fadeUp(0.22)}
              className="text-[28px] font-semibold text-white/90 mb-6"
            >
              lost in direct capital on one bad hire
            </motion.p>

            {/* Micro-cost breakdown pills */}
            <motion.div
              {...fadeUp(0.3)}
              className="flex flex-wrap gap-2.5 mb-8"
            >
              {BREAKDOWN_CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/70 text-[15px] font-mono tracking-tight"
                >
                  {chip}
                </span>
              ))}
            </motion.div>

            {/* Punchline */}
            <motion.div
              {...fadeUp(0.4)}
              className="px-5 py-3 rounded-xl bg-pres-surface/80 border border-white/10 text-[22px] font-heading font-medium text-white/80"
            >
              <span className="text-pres-accent font-bold">And that is only</span> what you can count on a spreadsheet.
            </motion.div>
          </div>

          {/* Elegant vertical hairline divider */}
          <div className="h-[460px] w-px bg-gradient-to-b from-transparent via-pres-accent/30 to-transparent shrink-0 mx-[40px]" />

          {/* Right Column: The Uncountable Hidden Toll - Sequential Reveal */}
          <div className="flex-1 flex flex-col justify-center gap-5 pl-4">
            <motion.p
              {...fadeUp(0.45)}
              className="text-[18px] uppercase tracking-[0.2em] font-semibold text-pres-text-muted mb-1"
            >
              What the money doesn't cover
            </motion.p>

            {UNPRICED_POINTS.map((pt, i) => {
              const Icon = pt.icon;
              return (
                <motion.div
                  key={pt.title}
                  initial={{ opacity: 0, x: 36, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: pt.delay,
                    ease: [0.16, 1, 0.3, 1], // Keynote-grade snappy ease-out
                  }}
                  className="group relative p-6 rounded-2xl bg-[#0e0e12]/85 border border-white/10 hover:border-pres-accent/50 backdrop-blur-md transition-all duration-300 shadow-xl flex items-start gap-5 overflow-hidden"
                >
                  {/* Subtle arrival glow pulse on reveal */}
                  <motion.div
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.9, delay: pt.delay }}
                    className="absolute inset-0 bg-pres-accent/10 pointer-events-none"
                  />

                  <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/30 flex items-center justify-center text-pres-accent shrink-0 group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,173,1,0.15)]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[26px] font-bold font-heading text-white leading-tight mb-1.5 flex items-center gap-2">
                      {pt.title}
                    </h3>
                    <p className="text-[17px] text-pres-text-muted leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom subtle accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};
export default BadHireConsolidatedSlide;
