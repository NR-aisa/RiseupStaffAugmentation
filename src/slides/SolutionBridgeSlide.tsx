import engineerWorkstation3d from "@/assets/engineer_workstation_3d.jpg";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { presentationEase } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";
import { MarkerHighlight } from "@/components/presentation/reveal";
import { PyramidVisual } from "@/components/presentation/PyramidVisual";
import { MousePointer, Globe, Lock, ShieldCheck, Sparkles, Terminal } from "lucide-react";

interface SolutionBridgeSlideProps {
  onNavigate?: (index: number) => void;
}

interface PhraseDef {
  before: string;
  focus: string;
  after: string;
  focus2?: string;
}

// Phrase markers match the pyramid tiers: Gold (bg-pres-accent)
// for "5%" (Level 5), Coral Red (hsl(350, 75%, 55%)) for "Missing"
// (Level 4), and Vibrant Amber (hsl(35, 90%, 55%)) for "Save" and
// "Hiring" (Level 3). Amber/gold highlights use pres-dark-safe-accent
// for dark text; coral red uses white text.
const PHRASES: PhraseDef[] = [
  { before: "Find Top ", focus: "5%", after: " Talent" },
  { before: "Avoid ", focus: "Missing", after: " Deadlines" },
  { before: "", focus: "Save", after: " Time ", focus2: "Hiring" },
];

const Phrase: React.FC<{ index: number }> = ({ index }) => {
  const p = PHRASES[index];
  return (
    <motion.div
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: presentationEase }}
      className="font-heading text-[40px] leading-tight text-white"
    >
      {p.before}
      {index === 0 && (
        <MarkerHighlight
          colorClassName="bg-pres-accent"
          className="pres-dark-safe-accent px-2"
          delay={0.25}
        >
          {p.focus}
        </MarkerHighlight>
      )}
      {index === 1 && (
        <MarkerHighlight
          colorClassName="bg-[hsl(350,75%,55%)]"
          className="px-2 text-white"
          delay={0.25}
        >
          {p.focus}
        </MarkerHighlight>
      )}
      {index === 2 && (
        <MarkerHighlight
          colorClassName="bg-[hsl(35,90%,55%)]"
          className="pres-dark-safe-accent px-2"
          delay={0.25}
        >
          {p.focus}
        </MarkerHighlight>
      )}
      {p.after}
      {p.focus2 && (
        <MarkerHighlight
          colorClassName="bg-[hsl(35,90%,55%)]"
          className="pres-dark-safe-accent px-2"
          delay={0.45}
        >
          {p.focus2}
        </MarkerHighlight>
      )}
    </motion.div>
  );
};

/**
 * StageLine — the big text for pyramid levels 1 and 2 (owner direction
 * Oct 20: EVERY level gets a big text that comes up with it, like the
 * phrase levels — lighting only the legend row was too subtle).
 * Index 0 pairs with level 1, index 1 with level 2.
 */
const STAGE_TEXTS = ["Initial Sign Up", "Training & Assessment"];

const StageLine: React.FC<{ index: number }> = ({ index }) => (
  <motion.div
    initial={{ opacity: 0, x: 48 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, ease: presentationEase }}
    className="font-heading text-[40px] font-semibold leading-tight text-white"
  >
    {STAGE_TEXTS[index]}
  </motion.div>
);

/**
 * SolutionBridgeSlide (FB-12, FB-13) — replaces the standalone "We have
 * solutions for you." slide AND the separate pyramid slide with one
 * continuous beat.
 *
 * The solution line opens big and centered. On Next it shrinks and glides
 * left while the hiring pyramid rises on the right (all levels dimmed).
 * Each further Next press lights one pyramid level BOTTOM to TOP — bright
 * and slightly bigger, earlier levels stay lit — and every level brings its
 * own big text on the right: level 1 "Initial Sign-Up", level 2 "Training
 * & Assessment", level 3 "Save Time Hiring", level 4 "Avoid Missing
 * Deadlines", level 5 "Find Top 5% Talent". Only when the pyramid is
 * complete does Next move on to the next slide.
 * (Owner-approved walk, Oct 20 — supersedes the earlier one-by-one and
 * all-at-once variants.)
 */
export const SolutionBridgeSlide: React.FC<SolutionBridgeSlideProps> = () => {
  const [split, setSplit] = useState(false);
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const step = !split ? 0 : litCount + 1;
    const tooltips = [
      "Reveal solution",
      "Level 1 (1 of 5)",
      "Level 2 (2 of 5)",
      "Level 3 (3 of 5)",
      "Level 4 (4 of 5)",
      "Level 5 (5 of 5)",
      "Continue",
    ];
    window.__slideNavigationGate = {
      // Batch 87: sub-dot jumps — tapping sub-dot N (1..6) lands exactly
      // on that pyramid step: 1 = reveal, 2..6 = levels 1..5. Works both
      // ways, so the dots can be tapped in order one by one or jumped
      // to directly. Sound only when moving forward.
      goToStep: (target: number) => {
        if (target < 1 || target > 6) return;
        if (target > step) presentationSound.play("reveal");
        setSplit(true);
        setLitCount(target - 1);
      },
      trigger: () => {
        if (!split) {
          presentationSound.play("reveal");
          setSplit(true);
          return true;
        }
        // Owner-approved plan (Oct 20): walk the pyramid BOTTOM to TOP,
        // one level per Next press; only when all 5 levels are lit does
        // the gate release to slide 6.
        if (litCount < 5) {
          presentationSound.play("reveal");
          setLitCount((c) => c + 1);
          return true;
        }
        return false;
      },
      tooltip: tooltips[step],
      step,
      totalSteps: 6,
    };
    return () => {
      window.__slideNavigationGate = undefined;
    };
  }, [split, litCount]);

  return (
    <ScaledSlide>
      <section className="slide-dark-bg relative h-[1080px] w-[1920px] overflow-hidden font-sans text-pres-text">
        <SlideHeader />

        <div className="absolute left-1/2 top-1/2 h-[430px] w-[1080px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pres-accent/5 blur-[150px]" />

        {/* The solution line: one continuous element, big center -> small left */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <motion.h1
            className="whitespace-nowrap font-heading font-bold text-pres-text"
            style={{ fontSize: 124, transformPerspective: 1400 }}
            initial={{ x: 0, y: 0, scale: 1, rotateY: 0, opacity: 0 }}
            animate={
              split
                ? { x: -640, y: -300, scale: 0.32, rotateY: 0, opacity: 1 }
                : { x: 0, y: 0, scale: 1, rotateY: 0, opacity: 1 }
            }
            transition={{ duration: 0.9, ease: presentationEase }}
          >
            We have <span className="text-pres-accent">solutions</span> for you.
          </motion.h1>
        </div>

        {/* Option B: 3D Graphical Cartoon Over-The-Shoulder Engineer Workstation */}
        {split && (
          <motion.div
            className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: presentationEase }}
          >
            {/* The 3D Graphical Cartoon Engineer Background Scene */}
            <div className="absolute inset-0 z-0">
              <img
                src={engineerWorkstation3d}
                alt="3D Cartoon Engineer at Workstation"
                className="w-full h-full object-cover brightness-[0.70] contrast-[1.12]"
              />
              {/* Radial gradient vignette to blend edges cleanly with dark presentation deck */}
              <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#08090f]/60 to-[#08090f] pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090f] via-transparent to-[#08090f]/80 pointer-events-none" />
            </div>

            {/* Content Layer: Integrated on the Engineer's Ultrawide Display Viewport */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: presentationEase }}
              className="relative z-10 w-[1480px] h-[720px] rounded-[32px] bg-[#07080e]/85 border-2 border-white/20 backdrop-blur-md shadow-[0_0_80px_rgba(0,0,0,0.95)] p-8 flex flex-col justify-between -mt-8"
            >
              {/* Screen Top Header: Browser Chrome + Vetting Session Meta */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 select-none">
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
                  <span className="w-3.5 h-3.5 rounded-full bg-[#27c93f] border border-[#1aab29]" />
                  <span className="ml-3 text-[13px] font-mono font-bold text-white/50 tracking-wider uppercase">
                    SENIOR ARCHITECT WORKSTATION · VETTING ENGINE
                  </span>
                </div>

                <div className="flex items-center gap-2 px-4 py-1.5 rounded-xl bg-black/60 border border-white/15 text-[13px] font-mono text-white/80 shadow-inner">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-white/40">https://</span>
                  <span className="text-white font-bold">riseup.asia</span>
                  <span className="text-pres-accent">/vetting/top-5-percent</span>
                </div>

                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-[12px] font-mono font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>TOP 1% ACTIVE EVALUATION</span>
                </div>
              </div>

              {/* Main Content: Pyramid Visual on Left & Live Stage Revelations on Right */}
              <div className="flex items-center justify-between gap-12 flex-1 px-6 pt-4">
                {/* Left: Heading & Interactive Pyramid */}
                <div className="flex flex-col items-center shrink-0">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="font-heading text-[34px] font-extrabold text-white tracking-tight drop-shadow-md">
                      How We Find the Top 5%
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-pres-accent/20 border border-pres-accent/50 text-pres-accent text-[12px] font-mono font-bold tracking-wider">
                      5-STAGE VETTING
                    </span>
                  </div>
                  <PyramidVisual className="w-[520px] shrink-0" litCount={litCount} />
                </div>

                {/* Right: Dynamic Stage Phrases */}
                <div className="flex flex-col justify-center gap-8 pl-8 flex-1 max-w-[620px]">
                  <div className="h-[52px]">{litCount >= 5 && <Phrase index={0} />}</div>
                  <div className="h-[52px]">{litCount >= 4 && <Phrase index={1} />}</div>
                  <div className="h-[52px]">{litCount >= 3 && <Phrase index={2} />}</div>
                  <div className="h-[52px]">{litCount >= 2 && <StageLine index={1} />}</div>
                  <div className="h-[52px]">{litCount >= 1 && <StageLine index={0} />}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </section>
    </ScaledSlide>
  );
};
