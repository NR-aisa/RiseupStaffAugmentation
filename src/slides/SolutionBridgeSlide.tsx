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

        {/* Option 1: 3D Desktop Studio Mockup with Engineer Browsing & Pyramid Reveal */}
        {split && (
          <motion.div
            className="absolute z-10"
            style={{ right: 40, top: 85, width: 1260, transformPerspective: 1600 }}
            initial={{ opacity: 0, x: 180, scale: 0.90, rotateY: 14 }}
            animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.0, ease: presentationEase }}
          >
            {/* The Ultra-Realistic 3D Desktop Studio Display Monitor */}
            <div className="relative w-full rounded-[28px] p-4 bg-[#14151f] border-2 border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
              {/* Monitor Bezel Gloss & Lighting Highlights */}
              <div className="pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]" />

              {/* Monitor Inner Screen: Browser Chrome UI */}
              <div className="relative rounded-2xl bg-[#08090e] border border-white/10 overflow-hidden shadow-2xl">
                {/* Browser Top Navigation Bar */}
                <div className="h-11 bg-[#10121a] border-b border-white/10 px-4 flex items-center justify-between select-none">
                  {/* Traffic Light Window Controls */}
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]" />
                    <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]" />
                    <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]" />
                  </div>

                  {/* Browser URL Search Bar */}
                  <div className="flex items-center gap-2 px-4 py-1 rounded-lg bg-[#08090e] border border-white/10 text-[12px] font-mono text-white/70 w-[440px] justify-center shadow-inner">
                    <Lock className="w-3 h-3 text-emerald-400" />
                    <span className="text-white/40">https://</span>
                    <span className="text-white font-semibold">riseup.asia</span>
                    <span className="text-pres-accent">/vetting/top-5-percent</span>
                  </div>

                  {/* Engineer Session Status */}
                  <div className="flex items-center gap-2 text-[11px] font-mono text-white/50">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>ENGINEER SESSION LIVE</span>
                  </div>
                </div>

                {/* Browser Page Viewport: Active Engineer Workspace */}
                <div className="relative p-7 min-h-[580px] flex items-center justify-between overflow-hidden">
                  {/* Ambient Workspace Radial Glow */}
                  <div className="pointer-events-none absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-pres-accent/[0.08] blur-[120px]" />

                  {/* Simulated Engineer Browsing Cursor Animation */}
                  <motion.div
                    className="pointer-events-none absolute z-30 flex items-center gap-1.5"
                    animate={{
                      x: [100, 260, 220, 290, 240],
                      y: [340, 200, 150, 80, 40],
                    }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                    }}
                  >
                    <MousePointer className="w-5 h-5 text-pres-accent fill-pres-accent drop-shadow-[0_2px_8px_rgba(255,173,1,0.8)]" />
                    <span className="px-2 py-0.5 rounded-md bg-black/85 border border-pres-accent/40 text-[10px] font-mono text-pres-accent font-bold shadow-md">
                      Senior Architect Review
                    </span>
                  </motion.div>

                  {/* Left Column: Heading & Live Pyramid Visual */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="flex items-center gap-2 mb-3">
                      <h2 className="font-heading text-[30px] font-bold text-white tracking-tight">
                        How We Find the Top 5%
                      </h2>
                      <span className="px-2.5 py-0.5 rounded-full bg-pres-accent/15 border border-pres-accent/40 text-[11px] font-mono font-bold text-pres-accent">
                        STRICT VETTING
                      </span>
                    </div>
                    <PyramidVisual className="w-[480px] shrink-0" litCount={litCount} />
                  </div>

                  {/* Right Column: Dynamic Stage Reveals */}
                  <div className="flex flex-col justify-center gap-6 pl-6 w-[560px]">
                    <div className="h-[48px]">{litCount >= 5 && <Phrase index={0} />}</div>
                    <div className="h-[48px]">{litCount >= 4 && <Phrase index={1} />}</div>
                    <div className="h-[48px]">{litCount >= 3 && <Phrase index={2} />}</div>
                    <div className="h-[48px]">{litCount >= 2 && <StageLine index={1} />}</div>
                    <div className="h-[48px]">{litCount >= 1 && <StageLine index={0} />}</div>
                  </div>
                </div>
              </div>

              {/* Monitor Stand Base with Desk Shadow */}
              <div className="w-44 h-3.5 mx-auto mt-2 rounded-full bg-[#0a0b10] border border-white/10 shadow-lg" />
            </div>
          </motion.div>
        )}

        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </section>
    </ScaledSlide>
  );
};
