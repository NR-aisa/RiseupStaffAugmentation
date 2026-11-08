import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeIn, fadeUp, presentationEase } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";
import { Check, X } from "lucide-react";
import {
  setDiagnosticAnswer,
  getDiagnosticAnswers,
  subscribeDiagnostic,
  DiagnosticBottleneck,
} from "@/lib/diagnosticStore";
import {
  PainBeats,
  PainBeat,
  PainHighlightColor,
  PainHighlightStyle,
} from "@/components/presentation/PainBeats";
import { slide2OutageImage } from "@/assets/slide2OutageImageData";
import { slide2OutageAltImage } from "@/assets/slide2OutageAltImageData";
import { slide3FragileImage } from "@/assets/slide3FragileImageData";
import { slide3FragileAltImage } from "@/assets/slide3FragileAltImageData";
import { slide4HiringImage } from "@/assets/slide4HiringImageData";
import { getInitialSlide2Variant, Slide2ImageVariant } from "@/lib/slide2Rotation";
import { getInitialSlide3Variant, Slide3ImageVariant } from "@/lib/slide3Rotation";
import { HiringSinkholeAnimation } from "@/components/presentation/HiringSinkholeAnimation";

interface ProblemSlideProps {
  onNavigate?: (index: number) => void;
}

type Problem = {
  id: DiagnosticBottleneck;
  questionText: string;
  subText: string;
  eyebrow: string;
  /** FB-06: plain human copywriting (owner direction Oct 19: write it, confirm on review).
   *  Beats are the staging structure — headline fragments below stay as-is. */
  beats: PainBeat[];
  short: string;
  metric: string;
  metricLabel: string;
  resolution: string;
  image: string;
  imageAlt: string;
  /** FB-08: middle-segment highlight color, configurable yellow/red */
  highlight: PainHighlightColor;
  /** FB-11: each slide gets a different highlight treatment */
  highlightStyle: PainHighlightStyle;
  highlightIndex: number;
  /** FB-11: mirrored layouts — text block alternates sides */
  align: "left" | "right";
  /** Batch 47 (owner, red-marked screenshot): heading only — no
   *  eyebrow, short line, metric or resolution on this slide */
  bare?: boolean;
  /** Batch 53: flip the photo horizontally — for photos composed with
   *  the subject on one side and dark copy space on the other, so the
   *  subject lands opposite the text block. */
  imageFlip?: boolean;
  imageClassName?: string;
  overlayClassName?: string;
  /** Staged dynamic overlay fade: clear on entrance, softly blends as text emerges */
  stagedOverlay?: boolean;
};

const problems: Problem[] = [
  {
    id: "outage",
    questionText: "Have you ever faced midnight production outages while customers were waiting?",
    subText: "$18,500/mo bleed in churn & founder sleepless nights.",
    eyebrow: "Problem 01 · Production Risk",
    // Split-hook title design (Batches 39–42, owner direction Oct 20):
    // no marker highlight in this design, so highlightIndex is -1.
    // The block is PACKED — negative top margins interlock the lines
    // and every line carries the reference's strong soft shadow.
    // Batch 42 (owner: "update slide 2 with same word"): the heading
    // now carries the reference's EXACT words — বাংলাদেশ যেখানে /
    // copy business / জন্য বিখ্যাত — so the design can be judged 1:1.
    // Batch 43 (owner: "why you add dot after Bangladesh?"): there is
    // NO dot in the reference — pixel analysis of his image proved
    // the red mark is the tittle of the "i" in "business" (a 25×24
    // cluster at x≈699,y≈361, directly above the 21px "i" stem at
    // x≈701), rising into the notch between the white words because
    // the lines are packed. The invented dotAfter is removed.
    // Batch 44 (owner: "the gap — copy business and top and bottom
    // words gap is not matching"): fresh pixel gap analysis of the
    // reference — line 1 ink bottom → hook body top = 14px air,
    // hook ink bottom → closing line ink top = 26px OVERLAP (the
    // closing line tucks INTO the hook's band). Scaled to this
    // slide (×0.786): +11px air on top, 20px overlap below. A PIL
    // Batch 46 (owner: "fix it"): the Bengali face is now Noto Sans
    // Bengali 900 — a traditional text face whose proportions
    // (ink width/height 6.67, ink starting 0.20em into the em) match
    // both the reference's class and what the owner's screen
    // actually rendered, unlike Baloo Da 2's rounded, compressed
    // forms (7.94, ink at 0.45em). EVERYTHING was re-solved against
    // Noto's measured ink: sizes 106 / 56 / 87px (band ratios 0.83 /
    // 0.53 / 0.68 of the hook), margins hook −39px, closing −5px —
    // verified in the stack simulation at exactly +11px top air and
    // the closing line's ink top 4px below the hook's baseline.
    // Bengali set in Noto Sans Bengali 900 (loaded by PainBeats'
    // BengaliFontLoader and index.html), the hook in Plus Jakarta
    // Sans 800.
    // the original. Indents follow the reference's rightward cascade
    // (line 1 +20% of hook width, closing line +45%).
    // Batch 49 (owner picked the copy): the slide now speaks to the
    // SaaS owner who vibe coded his app — deadline coming, production
    // down, no sleep. "Deadline" + small "coming" / hook "production
    // is down" / closing "no sleep tonight", all Plus Jakarta Sans
    // 800, sizes and gaps solved from PJS ink boxes and verified in
    // the stack simulation (top air +11px, closing ink top = hook
    // baseline +4px): 96 + 41 / 94 / 63px, margins −5 / −7px,
    // cascade indents 171 / 385px (20% / 45% of the hook's 856px).
    // Batch 50 (owner): word-by-word entrance (wordAnim) — Deadline
    // from the left, coming from the right, the hook's words
    // alternating sides, the closing line's words dropping down,
    // one word every 0.5s; every word carries a soft drop shadow
    // (WORD_SHADOW in PainBeats) instead of the old line shadow.
    // Batch 98 (owner Oct 29: "ektu gap hobe line to line"): the two
    // packed negative margins are now small positive gaps — hook
    // and closing lines each mt-[10px], so a little air sits
    // between the lines instead of the interlock. Indents (171 /
    // 385px), sizes, wordAnim, wordColors and the "sleep"
    // selection box are untouched.
    beats: [
      {
        text: "Deadline",
        size: "md",
        sizePx: 96,
        smallAfter: "coming",
        smallSizePx: 41,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 800,
        wordAnim: true,
        indentClass: "ml-[171px]",
        className:
          "whitespace-nowrap",
      },
      {
        text: "production is down",
        size: "xl",
        sizePx: 94,
        hook: true,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 800,
        wordAnim: true,
        // Batch 82 (owner): hook recoloured word by word — production
        // in our yellow, is in white, down in the hook red.
        wordColors: {
          production: "#FFAD01",
          is: "#FFFFFF",
          down: "#FF0000",
        },
        className:
          "whitespace-nowrap mt-[10px]",
      },
      {
        text: "no sleep tonight",
        size: "md",
        sizePx: 63,
        soft: true,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 800,
        wordAnim: true,
        // Batch 82 (owner): "sleep" gets the slide 3 "explain"
        // selection-box animation (same device, same timing logic).
        selectWords: ["sleep"],
        fillWords: ["sleep"],
        indentClass: "ml-[385px]",
        className:
          "whitespace-nowrap mt-[10px]",
      },
    ],
    short: "Your customers find the bug before you do.",
    metric: "$18,500/M",
    metricLabel: "Outage & Churn Bleed",
    resolution: "Every hour down loses customers you paid to win.",
    image: slide2OutageImage,
    imageAlt: "Engineering team in a late-night office collaborating around code monitors to resolve a critical production issue",
    highlight: "red",
    highlightStyle: "marker",
    highlightIndex: -1,
    align: "left",
    bare: true,
    imageFlip: false,
    imageClassName: "object-right object-cover",
    overlayClassName: "problem-story-overlay-slide2-clarity",
    stagedOverlay: true,
  },
  {
    id: "architecture",
    questionText: "Is your team struggling to explain, audit, or scale fragile AI-generated code?",
    subText: "Velocity drops 3x. Architectural debt chokes your roadmap.",
    eyebrow: "Problem 02 · Technical Debt",
    beats: [
      {
        text: "Nobody can",
        sizePx: 118,
        fontFamily: "'Ubuntu', sans-serif",
        fontWeight: 800,
        className: "whitespace-nowrap pain-headline-shadow",
      },
      {
        text: "explain what",
        selectWords: ["explain"],
        fillWords: ["explain"],
        sizePx: 118,
        fontFamily: "'Ubuntu', sans-serif",
        fontWeight: 800,
        className: "whitespace-nowrap pain-headline-shadow mt-[34px]",
      },
      {
        text: "the AI wrote.",
        selectWords: ["AI"],
        sizePx: 118,
        fontFamily: "'Ubuntu', sans-serif",
        fontWeight: 800,
        className: "whitespace-nowrap pain-headline-shadow mt-[34px]",
      },
    ],
    short: "Nobody can explain what the AI wrote.",
    metric: "3× Slower",
    metricLabel: "Velocity & Bug Bleed",
    resolution: "Shortcuts today, stalled releases tomorrow.",
    image: slide3FragileImage,
    imageAlt: "Developers working together over computer code on a monitor",
    highlight: "yellow",
    highlightStyle: "marker",
    highlightIndex: -1,
    // Batch 52 (owner): right-side gradient-pill title, heading only
    // (plan: gradient-pill-title-slide3-plan.md). Supersedes Batch 51's
    // left placement of the old layout.
    // Batch 62 (owner): the pill device is replaced by the design-tool
    // SELECTION BOX (amber outline + corner handles + mouse arrow) on
    // "explain" and "AI" — see SelectWord in PainBeats.
    align: "right",
    bare: true,
    imageFlip: true,
    imageClassName: "",
    overlayClassName: "problem-story-overlay-slide3-clarity",
  },
  {
    id: "hiring",
    questionText: "Have you burned 3+ months trying to hire local engineers who couldn't deliver?",
    subText: "Sunk salary, wasted recruiting fees, zero delivery guarantee.",
    eyebrow: "Problem 03 · Hiring Drag",
    beats: [
      {
        text: "Hiring",
        tileAt: 1,
        // Batch 82 (owner: hourglass does not read as hiring).
        tileSymbol: "person",
        sizePx: 176,
        fontFamily: "'Ubuntu', sans-serif",
        fontWeight: 700,
        className: "whitespace-nowrap pain-headline-shadow",
      },
      {
        text: "Sinkhole",
        objectAt: 5,
        objectKind: "blackhole",
        sizePx: 176,
        fontFamily: "'Ubuntu', sans-serif",
        fontWeight: 700,
        className: "whitespace-nowrap pain-headline-shadow mt-[10px]",
      },
    ],
    short: "Three months to hire. Zero guarantee they deliver.",
    metric: "Save 80%",
    metricLabel: "Recruiting Time Saved",
    resolution: "Every empty seat pushes the roadmap back.",
    image: slide4HiringImage,
    imageAlt: "A developer typing code on a laptop and external monitor at an office desk",
    highlight: "yellow",
    highlightStyle: "drag",
    highlightIndex: -1,
    align: "left",
    bare: true,
    imageFlip: false,
    imageClassName: "object-right object-cover",
    overlayClassName: "problem-story-overlay-slide4-clarity",
    // Batch 57 (owner): letter-object title, heading only — the "i" of
    // Hiring becomes an amber hourglass tile, the "o" of Sinkhole an
    // object letter (plan: letter-object-title-slide4-plan.md).
    // Batch 58 (owner): the "o" is the REAL M87 black hole photo
    // (oversized, radial-masked); the tile is enlarged to overlap its
    // neighbours like the reference's tile.
    // Photo verified: subject right, dark copy space left — no flip.
  },
];

const ProblemStorySlide: React.FC<{
  problem: Problem;
  onNavigate?: (index: number) => void;
  slideIndex?: number;
  imageVariant?: Slide2ImageVariant | Slide3ImageVariant;
}> = ({ problem, onNavigate, slideIndex, imageVariant }) => {
  const isSlide3 = problem.id === "architecture";
  // The user rule: the text must be placed on the side of the monitors so it NEVER covers human faces.
  // In Slide 3 Variant 1 (2 people, mirrored): monitor is on the left -> text on left (mirrored = false).
  // In Slide 3 Variant 2 (3 people): monitors are on the left -> text on left (mirrored = false).
  const mirrored = isSlide3 ? false : problem.align === "right";
  const beatsEnd = 0.15 + (problem.beats.length - 1) * 0.55;

  const currentSlide2Variant = (imageVariant as Slide2ImageVariant) || getInitialSlide2Variant();
  const currentSlide3Variant = (imageVariant as Slide3ImageVariant) || getInitialSlide3Variant();

  const isSlide3Variant1 = problem.id === "architecture" && currentSlide3Variant === "1";

  const activeImage = problem.id === "outage"
    ? (currentSlide2Variant === "2" ? slide2OutageAltImage : slide2OutageImage)
    : problem.id === "architecture"
      ? (currentSlide3Variant === "2" ? slide3FragileAltImage : slide3FragileImage)
      : problem.image;

  const [answers, setAnswers] = useState(getDiagnosticAnswers());
  const [pulsePrompt, setPulsePrompt] = useState(false);
  // Only reveal question card after clicking Next (Spacebar / Right Arrow / Next Button)
  // If the user already answered previously, show it immediately.
  const [isQuestionVisible, setIsQuestionVisible] = useState(() => {
    const existing = getDiagnosticAnswers()[problem.id];
    return existing !== undefined && existing !== null;
  });

  useEffect(() => {
    return subscribeDiagnostic(() => {
      setAnswers(getDiagnosticAnswers());
    });
  }, []);

  const currentAnswer = answers[problem.id];

  // Navigation Gate for Problem Slides (Slide 2, 3, 4):
  // 1st Next press: reveals the Diagnostic Question card with a satisfying sound effect.
  // 2nd Next press: if unanswered, pulses the card and prevents advancing until answered.
  useEffect(() => {
    window.__slideNavigationGate = {
      trigger: () => {
        // Step 1: If question card is not revealed yet, reveal it now with sound!
        if (!isQuestionVisible) {
          presentationSound.play("pendulumDrop");
          setIsQuestionVisible(true);
          return true; // gate intercepts and reveals card
        }

        // Step 2: If question card is visible but not answered yet, pulse it
        const latest = getDiagnosticAnswers()[problem.id];
        if (latest === undefined || latest === null) {
          presentationSound.play("tagPop");
          setPulsePrompt(true);
          setTimeout(() => setPulsePrompt(false), 900);
          return true; // gate intercepts and blocks advancing
        }

        return false; // gate allows advancing to next slide
      },
      tooltip: !isQuestionVisible 
        ? "Click Next to reveal diagnostic question" 
        : "Answer the discovery check to advance",
      step: (currentAnswer !== undefined && currentAnswer !== null) ? 2 : (isQuestionVisible ? 1 : 0),
      totalSteps: 2,
    };
    return () => {
      window.__slideNavigationGate = undefined;
    };
  }, [problem.id, isQuestionVisible, currentAnswer]);

  const handleAnswer = (ans: boolean) => {
    presentationSound.play("reveal");
    setDiagnosticAnswer(problem.id, ans);
    if (onNavigate && typeof slideIndex === "number") {
      setTimeout(() => {
        onNavigate(slideIndex + 1);
      }, 300);
    }
  };

  return (
    <ScaledSlide>
      <div className="slide-dark-bg problem-story relative w-[1920px] h-[1080px] overflow-hidden text-pres-text font-sans">
        <motion.img
          {...fadeIn(0)}
          src={activeImage}
          alt={problem.imageAlt}
          width={1920}
          height={1088}
          loading="eager"
          className={`absolute inset-0 w-full h-full object-cover ${problem.imageClassName || ""}`}
          style={
            (problem.imageFlip && (problem.id !== "architecture" || currentSlide3Variant === "1"))
              ? { transform: "scaleX(-1)" }
              : undefined
          }
        />
        <motion.div
          initial={problem.stagedOverlay ? { opacity: 0.05 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={
            problem.stagedOverlay
              ? { delay: 1.5, duration: 2.4, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.3 }
          }
          className={`absolute inset-0 ${
            isSlide3
              ? "problem-story-overlay"
              : problem.overlayClassName || (mirrored ? "problem-story-overlay-right" : "problem-story-overlay")
          }`}
        />
        <SlideHeader />

        {/* Cinematic Problem Text */}
        <div
          className={`relative z-10 h-full flex flex-col justify-center pt-[40px] ${
            mirrored
              ? "pl-[980px] pr-[100px] text-right items-end"
              : "pl-[100px] pr-[980px] text-left items-start"
          }`}
        >
          {!problem.bare && (
            <motion.p
              {...fadeUp(0.03, 14)}
              className="text-[20px] font-semibold uppercase text-pres-text-muted"
            >
              {problem.eyebrow}
            </motion.p>
          )}

          <div className={problem.bare ? "" : "mt-5"}>
            <PainBeats
              beats={problem.beats}
              highlight={problem.highlight}
              highlightStyle={problem.highlightStyle}
              highlightIndex={problem.highlightIndex}
            />
          </div>

          {!problem.bare && (
            <motion.p
              {...fadeUp(beatsEnd + 0.55, 20)}
              className="mt-7 text-[30px] leading-snug text-pres-text/90"
            >
              {problem.short}
            </motion.p>
          )}

          {!problem.bare && (
            <motion.div
              {...fadeUp(beatsEnd + 0.85, 18)}
              className={`mt-11 flex items-end gap-7 ${
                mirrored ? "flex-row-reverse text-right" : ""
              }`}
            >
              <div>
                <div className="font-heading font-bold text-[66px] leading-none text-pres-accent">
                  {problem.metric}
                </div>
                <div className="mt-3 text-[18px] font-semibold uppercase text-pres-text-muted">
                  {problem.metricLabel}
                </div>
              </div>
              <div className="mb-1 h-[70px] w-px bg-pres-text/15" />
              <p className="mb-1 max-w-[340px] text-[20px] leading-relaxed text-pres-text-muted">
                {problem.resolution}
              </p>
            </motion.div>
          )}
        </div>

        {/* Diagnostic Self-Persuasion Question Bar (mirrors to right when content is left, or left when content is right) */}
        <AnimatePresence>
          {isQuestionVisible && (
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.92 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: pulsePrompt ? [1, 1.05, 0.98, 1.03, 1] : 1,
                borderColor: pulsePrompt ? "#ffffff" : "rgba(255, 173, 1, 0.45)",
              }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{
                duration: pulsePrompt ? 0.6 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`absolute bottom-[40px] z-20 ${
                mirrored ? "left-[100px]" : "right-[100px]"
              } w-[620px] p-5 rounded-3xl bg-[#000000] border-2 border-amber-400/50 shadow-[0_25px_60px_rgba(0,0,0,1),0_0_25px_rgba(255,173,1,0.2)] flex flex-col gap-3 font-['Poppins',sans-serif] ${
                pulsePrompt ? "ring-4 ring-pres-accent shadow-[0_0_45px_rgba(255,173,1,0.85)]" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-pres-accent animate-ping" />
                  <span className="text-[12.5px] font-mono font-black uppercase tracking-wider text-pres-accent">
                    DISCOVERY DIAGNOSTIC CHECK
                  </span>
                </div>
                <span className="text-[12.5px] font-mono font-semibold text-white/60">
                  {problem.id === "outage" ? "Step 1 of 3" : problem.id === "architecture" ? "Step 2 of 3" : "Step 3 of 3"}
                </span>
              </div>

              <p className="text-[17.5px] font-semibold text-white leading-snug">
                "{problem.questionText}"
              </p>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleAnswer(true)}
                  className={`flex-1 py-3 px-5 rounded-2xl text-[15px] font-extrabold flex items-center justify-center gap-2 transition-all shadow-md ${
                    currentAnswer === true
                      ? "bg-pres-accent text-pres-bg pres-dark-safe-accent shadow-[0_0_25px_rgba(255,173,1,0.7)] border-2 border-white scale-[1.02]"
                      : "bg-pres-accent/20 hover:bg-pres-accent/30 text-white border border-pres-accent/50 hover:border-pres-accent"
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3] text-pres-accent" />
                  <span className={currentAnswer === true ? "text-pres-bg" : "text-white"}>
                    YES — WE STRUGGLE WITH THIS
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswer(false)}
                  className={`py-3 px-5 rounded-2xl text-[14.5px] font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    currentAnswer === false
                      ? "bg-white/30 text-white border border-white/40"
                      : "bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10"
                  }`}
                >
                  <X className="w-4 h-4" />
                  <span>NOT OUR ISSUE</span>
                </button>
              </div>

              {currentAnswer === true && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="text-[13px] font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-3.5 py-1.5 rounded-xl flex items-center gap-2"
                >
                  <span>✓ Verified client bottleneck · Tailoring executive tier...</span>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};

export const OutagePanicSlide: React.FC<ProblemSlideProps & { imageVariant?: Slide2ImageVariant }> = ({ onNavigate, imageVariant }) => (
  <ProblemStorySlide problem={problems[0]} onNavigate={onNavigate} slideIndex={1} imageVariant={imageVariant} />
);
export const FragileCodeSlide: React.FC<ProblemSlideProps & { imageVariant?: Slide3ImageVariant }> = ({ onNavigate, imageVariant }) => (
  <ProblemStorySlide problem={problems[1]} onNavigate={onNavigate} slideIndex={2} imageVariant={imageVariant} />
);
export const HiringSinkholeSlide: React.FC<ProblemSlideProps> = ({ onNavigate }) => (
  <ProblemStorySlide problem={problems[2]} onNavigate={onNavigate} slideIndex={3} />
);

// Kept as the first problem export for compatibility with existing imports.
export const PainPointsSlide = OutagePanicSlide;
