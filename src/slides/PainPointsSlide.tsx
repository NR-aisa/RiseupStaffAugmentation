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
import { slide2OutageCloseupImage } from "@/assets/slide2OutageCloseupImageData";
import { slide2OutageAltCloseupImage } from "@/assets/slide2OutageAltCloseupImageData";
import { slide3FragileImage } from "@/assets/slide3FragileImageData";
import { slide3FragileAltImage } from "@/assets/slide3FragileAltImageData";
import { slide3FragileCloseupImage } from "@/assets/slide3FragileCloseupImageData";
import { slide3FragileAltCloseupImage } from "@/assets/slide3FragileAltCloseupImageData";
import { slide4HiringImage } from "@/assets/slide4HiringImageData";
import { slide4HiringCloseupImage } from "@/assets/slide4HiringCloseupImageData";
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
    questionText: "Production outage keeping you up at night?",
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
    stagedOverlay: false,
  },
  {
    id: "architecture",
    questionText: "Struggling to explain fragile AI-generated code?",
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
    questionText: "Have you hired a very good engineer in last 3 months?",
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
  const isSlide2 = problem.id === "outage";
  const isSlide3 = problem.id === "architecture";
  const isSlide4 = problem.id === "hiring";

  const currentSlide2Variant = (imageVariant as Slide2ImageVariant) || getInitialSlide2Variant();
  const currentSlide3Variant = (imageVariant as Slide3ImageVariant) || getInitialSlide3Variant();

  // The user rule: the text must be placed on the side of the monitors so it NEVER covers human faces.
  // In Slide 3 Variant 1: original image has developers on left, dark monitor on right -> text on right (mirrored = true).
  // In Slide 3 Variant 2 (3 people): monitors are on the left -> text on left (mirrored = false).
  const mirrored = isSlide3
    ? (currentSlide3Variant === "1" ? true : false)
    : problem.align === "right";
  const beatsEnd = 0.15 + (problem.beats.length - 1) * 0.55;

  const isSlide3Variant1 = problem.id === "architecture" && currentSlide3Variant === "1";

  const activeImage = problem.id === "outage"
    ? (currentSlide2Variant === "2" ? slide2OutageAltImage : slide2OutageImage)
    : problem.id === "architecture"
      ? (currentSlide3Variant === "2" ? slide3FragileAltImage : slide3FragileImage)
      : problem.image;

  const activeSlide2Closeup = currentSlide2Variant === "2" 
    ? slide2OutageAltCloseupImage 
    : slide2OutageCloseupImage;

  const activeSlide3Closeup = currentSlide3Variant === "2"
    ? slide3FragileAltCloseupImage
    : slide3FragileCloseupImage;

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
  // 1st Next press: triggers the roller coaster cinematic transition to the closeup and reveals the question!
  // 2nd Next press: if unanswered, pulses the question card and prevents advancing.
  const isNoQuestionMode = typeof window !== "undefined" && (() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      return sp.has("noQuestion") || sp.has("noQuestions") || sp.has("skipQuestions") || sp.get("questions") === "false";
    } catch { return false; }
  })();

  useEffect(() => {
    if (isNoQuestionMode) {
      window.__slideNavigationGate = undefined;
      return;
    }
    window.__slideNavigationGate = {
      trigger: () => {
        // Step 1: If question is not revealed yet, trigger the Roller Coaster transition with transition sound!
        if (!isQuestionVisible) {
          presentationSound.play("transition");
          setIsQuestionVisible(true);
          return true; // gate intercepts and reveals card
        }

        // Step 2: If question is visible but not answered yet, pulse it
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
        ? "Click Next to experience the transition" 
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

  useEffect(() => {
    if (!isQuestionVisible || isNoQuestionMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "y" || e.key === "Y") {
        e.preventDefault();
        handleAnswer(true);
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        handleAnswer(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isQuestionVisible, isNoQuestionMode]);

  return (
    <ScaledSlide>
      <div className="slide-dark-bg problem-story relative w-[1920px] h-[1080px] overflow-hidden text-pres-text font-sans">
        {/* 3D Roller Coaster Traveling Background Scene */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ perspective: 1200, perspectiveOrigin: "60% 50%" }}
        >
          {/* Base Image: Dive & Fly-through into the monitor / girl with laptop / colleagues */}
          <motion.img
            {...fadeIn(0)}
            src={activeImage}
            alt={problem.imageAlt}
            width={1920}
            height={1088}
            loading="eager"
            animate={
              (isSlide2 || isSlide3 || isSlide4) && isQuestionVisible
                ? {
                    scale: isSlide4 ? 3.4 : 3.6,
                    x: isSlide4 ? -480 : isSlide3 ? (currentSlide3Variant === "2" ? -350 : -900) : -320,
                    y: isSlide4 ? -70 : isSlide3 ? (currentSlide3Variant === "2" ? -60 : -140) : -120,
                    opacity: [1, 0.8, 0], // Smooth crossfade so screen never drops to black!
                    filter: "blur(18px) brightness(1.3)",
                  }
                : {
                    scale: 1,
                    x: 0,
                    y: 0,
                    opacity: 1,
                    filter: [
                      "blur(0px) brightness(1.15) contrast(1.05)",
                      "blur(0px) brightness(0.68) contrast(1.15)",
                    ],
                  }
            }
            transition={{
              duration: (isSlide2 || isSlide3 || isSlide4) && !isQuestionVisible ? 3.0 : (isSlide4 ? 1.35 : 1.1),
              times: [0, 1],
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`absolute inset-0 w-full h-full object-cover ${
              isSlide3
                ? (currentSlide3Variant === "2" ? "object-left object-cover" : "object-[88%_center]")
                : isSlide4
                  ? "object-[70%_center] object-cover"
                  : (problem.imageClassName || "")
            }`}
            style={{
              transformOrigin: isSlide4
                ? "78% 50%" // Zooms smoothly into the 2 colleagues sitting in background on right
                : isSlide3
                  ? (currentSlide3Variant === "2" ? "35% 55%" : "94% 48%")
                  : "62% 48%",
              transform: isSlide3
                ? (currentSlide3Variant === "2" ? undefined : "scale(1.04)")
                : undefined,
              ...(problem.id === "architecture"
                ? undefined
                : (problem.imageFlip ? { transform: "scaleX(-1)" } : undefined)),
            }}
          />

          {/* Destination Closeup Image for Slide 2 */}
          {isSlide2 && (
            <motion.img
              src={activeSlide2Closeup}
              alt="Outage Deployment Failed Monitor on Desk"
              width={1920}
              height={1088}
              loading="eager"
              initial={{
                scale: 1.4,
                x: 300,
                opacity: 0,
                filter: "blur(20px) brightness(1.2)",
              }}
              animate={
                isQuestionVisible
                  ? {
                      scale: 1,
                      x: 0,
                      opacity: [0.3, 1, 1], // Enters immediately at start of zoom, never leaving a black gap!
                      filter: [
                        "blur(14px) brightness(1.2)",
                        "blur(6px) brightness(1.1)",
                        "blur(0px) brightness(0.82) contrast(1.10)", // Calibrated brightness so environment doesn't look pitch black
                      ],
                    }
                  : {
                      scale: 1.4,
                      x: 300,
                      opacity: 0,
                      filter: "blur(20px) brightness(1.2)",
                    }
              }
              transition={{
                duration: 1.6,
                times: [0, 0.45, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transformOrigin: "40% 50%" }}
            />
          )}

          {/* Destination Closeup Image for Slide 3 */}
          {isSlide3 && activeSlide3Closeup && (
            <motion.img
              key={`s3-closeup-${currentSlide3Variant}`}
              src={activeSlide3Closeup}
              alt="Fragile AI Code Review Closeup"
              width={1920}
              height={1088}
              loading="eager"
              initial={{
                scale: 1.5,
                x: currentSlide3Variant === "2" ? -180 : 180,
                opacity: 0,
                filter: "blur(20px) brightness(1.2)",
              }}
              animate={
                isQuestionVisible
                  ? {
                      scale: 1,
                      x: 0,
                      opacity: [0.3, 1, 1],
                      filter: [
                        "blur(14px) brightness(1.2)",
                        "blur(6px) brightness(1.1)",
                        "blur(0px) brightness(0.68) contrast(1.15)", // Dynamically darkens as the words arrive matching slide 2 spec
                      ],
                    }
                  : {
                      scale: 1.5,
                      x: currentSlide3Variant === "2" ? -180 : 180,
                      opacity: 0,
                      filter: "blur(20px) brightness(1.2)",
                    }
              }
              transition={{
                duration: 1.6,
                times: [0, 0.45, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transformOrigin: currentSlide3Variant === "2" ? "40% 50%" : "60% 50%" }}
            />
          )}

          {/* Destination Closeup Image for Slide 4 */}
          {isSlide4 && (
            <motion.img
              src={slide4HiringCloseupImage}
              alt="Hiring Drag Colleagues Office Transition View"
              width={1920}
              height={1088}
              loading="eager"
              initial={{
                scale: 1.45,
                x: 120,
                opacity: 0,
                filter: "blur(20px) brightness(1.2)",
              }}
              animate={
                isQuestionVisible
                  ? {
                      scale: 1,
                      x: 0,
                      opacity: [0.3, 1, 1],
                      filter: [
                        "blur(14px) brightness(1.2)",
                        "blur(6px) brightness(1.1)",
                        "blur(0px) brightness(0.68) contrast(1.15)", // Dynamically darkens as the words arrive matching slide 2 spec
                      ],
                    }
                  : {
                      scale: 1.45,
                      x: 120,
                      opacity: 0,
                      filter: "blur(20px) brightness(1.2)",
                    }
              }
              transition={{
                duration: 1.6,
                times: [0, 0.45, 1],
                ease: [0.18, 0.9, 0.3, 1],
              }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transformOrigin: "50% 50%" }}
            />
          )}

          {/* High-speed motion streak / warp light flash during transition */}
          {(isSlide2 || isSlide3 || isSlide4) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={
                isQuestionVisible
                  ? { opacity: [0, 0.45, 0] }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.9, times: [0, 0.35, 1], ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-600/25 via-amber-500/20 to-transparent mix-blend-screen"
            />
          )}
        </div>

        {/* Staged dynamic contrast overlay: Starts completely transparent while traveling bright, then smoothly dims down that side as words drop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: isQuestionVisible && (isSlide2 || isSlide3 || isSlide4) ? 0.72 : 0,
          }}
          transition={{
            duration: 1.3,
            delay: 0.65, // Stays bright during initial travel, then gradually dims into dark theme as the question drops
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`pointer-events-none absolute inset-0 z-10 ${
            mirrored
              ? "bg-gradient-to-l from-[#06070a]/95 via-[#06070a]/80 via-55% to-transparent w-full"
              : "bg-gradient-to-r from-[#06070a]/95 via-[#06070a]/80 via-55% to-transparent w-full"
          }`}
        />

        {/* Ambient slide overlay for initial resting state: darkens smoothly as headline words enter and settle */}
        <motion.div
          initial={{ opacity: 0.15 }}
          animate={{
            opacity: isQuestionVisible && (isSlide2 || isSlide3 || isSlide4) ? 0 : 0.95,
          }}
          transition={{
            duration: isSlide2 || isSlide3 || isSlide4 ? 3.0 : 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`absolute inset-0 ${
            mirrored ? "problem-story-overlay-right" : "problem-story-overlay"
          }`}
        />
        <SlideHeader />

        {/* Cinematic Problem Text: Zooms out to top tiny space while preserving exact sentences */}
        <motion.div
          animate={
            isQuestionVisible && (isSlide2 || isSlide3 || isSlide4)
              ? {
                  scale: isSlide4 ? 0.45 : isSlide3 ? 0.30 : 0.72,
                  x: isSlide4
                    ? 0
                    : isSlide3
                      ? (mirrored ? -30 : 520)
                      : -20,
                  y: isSlide4
                    ? -125
                    : isSlide3
                      ? 460
                      : -10,
                  opacity: isSlide3 ? 0 : 0.95,
                }
              : {
                  scale: 1,
                  x: 0,
                  y: 0,
                  opacity: 1,
                }
          }
          transition={{
            duration: isSlide4 ? 1.2 : 0.95,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{ transformOrigin: isSlide3 ? (mirrored ? "right bottom" : "left bottom") : "100px 300px" }}
          className={`relative z-20 h-full flex flex-col justify-center pt-[40px] pointer-events-none ${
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
        </motion.div>

        {/* Roller Coaster Word-by-Word Question: Pure, Ultra-Minimal (No Box, No Tiny Writings, 100% Focus) */}
        <AnimatePresence>
          {isQuestionVisible && !isNoQuestionMode && (isSlide2 || isSlide3 || isSlide4) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: isSlide3 ? -30 : 30 }}
              animate={{
                opacity: 1,
                scale: pulsePrompt ? [1, 1.04, 0.98, 1.02, 1] : 1,
                x: 0,
              }}
              exit={{ opacity: 0, scale: 0.9, x: isSlide3 ? -20 : 20 }}
              transition={{
                duration: pulsePrompt ? 0.45 : 0.7,
                delay: 0.55, // Synchronized with the gradual darkening of that side
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`absolute ${
                isSlide3 ? "left-[100px]" : isSlide2 ? "right-[100px]" : "right-[70px]"
              } top-[50%] -translate-y-1/2 z-30 ${
                isSlide2 
                  ? "p-10 rounded-3xl bg-[#090b12]/80 border border-white/15 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] max-w-[760px]"
                  : isSlide3
                    ? "p-9 rounded-3xl bg-[#080a11]/88 border border-white/15 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.88),0_0_40px_rgba(255,173,1,0.06)] max-w-[780px]"
                    : isSlide4 ? "max-w-[760px]" : "max-w-[680px]"
              } flex flex-col items-start gap-7 font-sans`}
            >
              {/* Contextual Eyebrow Badge for Slide 3 */}
              {isSlide3 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.4 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[13px] font-mono font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>Problem 02 · Architectural Bottleneck</span>
                </motion.div>
              )}

              {/* Word-by-Word Drops Animation: Bold, Clean & Massive Impact */}
              <div
                className={`font-heading font-black ${
                  isSlide4 ? "text-[52px]" : isSlide2 ? "text-[58px]" : "text-[52px]"
                } leading-[1.16] text-white tracking-tight flex flex-wrap gap-x-3.5 gap-y-2`}
                style={{
                  filter: "drop-shadow(0 10px 30px rgba(0, 0, 0, 0.95)) drop-shadow(0 2px 8px rgba(0, 0, 0, 0.9))",
                }}
              >
                {(isSlide4
                  ? ["Have", "you", "hired", "a", "very", "good", "engineer", "in", "last", "3", "months?"]
                  : isSlide3
                    ? ["Struggling", "to", "explain", "fragile", "AI-generated", "code?"]
                    : ["Did", "this", "happen", "to", "you?"]
                ).map((word, idx) => {
                  const isAccent = isSlide4
                    ? (word.toLowerCase().includes("hired") || word.toLowerCase().includes("engineer") || word.toLowerCase().includes("months"))
                    : isSlide3
                      ? (word.toLowerCase().includes("fragile") || word.toLowerCase().includes("ai"))
                      : (word.toLowerCase().includes("this") || word.toLowerCase().includes("happen"));
                  const dropDelay = 0.65 + idx * (isSlide4 ? 0.12 : isSlide3 ? 0.16 : 0.22);
                  return (
                    <motion.span
                      key={idx}
                      className="inline-block"
                      initial={{ opacity: 0, y: -40, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        delay: dropDelay,
                        duration: 0.5,
                        ease: presentationEase,
                      }}
                    >
                      <span
                        className={
                          isAccent
                            ? "text-[#FFAD01]"
                            : "text-white"
                        }
                      >
                        {word}
                      </span>
                    </motion.span>
                  );
                })}
              </div>

              {/* Slide 3 Bleed Metric & Context Subtext */}
              {isSlide3 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col gap-3 pt-4 border-t border-white/10 w-full"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="px-3 py-1 rounded-lg bg-red-500/20 border border-red-500/35 text-red-400 font-mono text-[13.5px] font-bold tracking-wide flex items-center gap-1.5">
                      <span>⚡</span> 3× Slower Velocity
                    </div>
                    <div className="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono text-[13.5px] font-medium flex items-center gap-1.5">
                      <span>⚠️</span> AI Hallucination Debt
                    </div>
                  </div>
                  <p className="text-[16.5px] text-white/75 leading-relaxed font-normal">
                    Velocity drops 3× when developers spend days prompting AI to fix unvetted spaghetti architecture instead of shipping features.
                  </p>
                </motion.div>
              )}

              {/* Clean, Prominent Interactive Buttons directly below the question */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay:
                    0.65 +
                    (isSlide4 ? 11 * 0.12 : isSlide3 ? 6 * 0.16 : 5 * 0.22) +
                    (isSlide3 ? 0.35 : 0.25),
                  duration: 0.45,
                }}
                className="flex items-center gap-5 pt-1 font-['Poppins',sans-serif]"
              >
                <button
                  type="button"
                  onClick={() => handleAnswer(true)}
                  className={`py-3.5 px-8 rounded-2xl text-[18px] font-bold flex items-center justify-center gap-3 transition-all shadow-xl cursor-pointer ${
                    currentAnswer === true
                      ? "bg-pres-accent text-pres-bg pres-dark-safe-accent shadow-[0_0_35px_rgba(255,173,1,0.9)] border-2 border-white scale-[1.04]"
                      : "bg-pres-accent text-pres-bg pres-dark-safe-accent hover:brightness-110 shadow-[0_0_25px_rgba(255,173,1,0.45)] hover:scale-[1.03]"
                  }`}
                >
                  <Check className="w-5 h-5 stroke-[3]" />
                  <span>{isSlide2 ? "Yes — It Happened" : "Yes"}</span>
                  <kbd className="inline-flex items-center justify-center min-w-[24px] h-[22px] px-1.5 text-[12px] font-mono font-bold rounded-md bg-black/15 border border-black/25 shadow-[inset_0_-1px_0_rgba(0,0,0,0.35),0_1px_1px_rgba(0,0,0,0.15)] text-[#181208] tracking-wider ml-1">
                    Y
                  </kbd>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswer(false)}
                  className={`py-3.5 px-7 rounded-2xl text-[18px] font-semibold flex items-center justify-center gap-3 transition-all shadow-md cursor-pointer ${
                    currentAnswer === false
                      ? "bg-white/30 text-white border-2 border-white/70 scale-[1.02]"
                      : "bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 hover:border-white/40 hover:scale-[1.02] backdrop-blur-md"
                  }`}
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                  <span>No</span>
                  <kbd className="inline-flex items-center justify-center min-w-[24px] h-[22px] px-1.5 text-[12px] font-mono font-bold rounded-md bg-white/15 border border-white/25 shadow-[inset_0_-1px_0_rgba(255,255,255,0.2),0_1px_2px_rgba(0,0,0,0.5)] text-white/90 tracking-wider ml-1">
                    N
                  </kbd>
                </button>
              </motion.div>
            </motion.div>
          )}

          {/* Standard Question Card for other slides (if any) */}
          {isQuestionVisible && !isNoQuestionMode && !isSlide2 && !isSlide3 && !isSlide4 && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: pulsePrompt ? [1, 1.04, 0.98, 1.02, 1] : 1,
                borderColor: pulsePrompt ? "#ffffff" : "rgba(255, 173, 1, 0.6)",
              }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{
                duration: pulsePrompt ? 0.5 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`absolute ${
                mirrored ? "left-[90px]" : "right-[90px]"
              } top-1/2 -translate-y-1/2 z-30 w-[580px] p-9 rounded-[28px] bg-[#0c0d12]/95 border-2 border-amber-400/60 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.95),0_0_35px_rgba(255,173,1,0.22)] flex flex-col gap-6 font-['Poppins',sans-serif] ${
                pulsePrompt ? "ring-4 ring-pres-accent shadow-[0_0_50px_rgba(255,173,1,0.9)]" : ""
              }`}
            >
              <h3 className="text-[34px] font-bold text-white leading-[1.22] font-['Ubuntu',sans-serif] tracking-tight">
                {problem.questionText}
              </h3>

              <div className="flex items-center gap-5 pt-2 font-['Poppins',sans-serif]">
                <button
                  type="button"
                  onClick={() => handleAnswer(true)}
                  className={`flex-1 py-4 px-6 rounded-2xl text-[22px] font-bold flex items-center justify-center gap-3 transition-all shadow-lg cursor-pointer ${
                    currentAnswer === true
                      ? "bg-pres-accent text-pres-bg pres-dark-safe-accent shadow-[0_0_30px_rgba(255,173,1,0.8)] border-2 border-white scale-[1.03]"
                      : "bg-pres-accent/20 hover:bg-pres-accent text-pres-accent hover:text-black border-2 border-pres-accent/60 hover:border-pres-accent hover:scale-[1.02]"
                  }`}
                >
                  <span>Yes</span>
                  <kbd className="inline-flex items-center justify-center min-w-[26px] h-[24px] px-1.5 text-[12px] font-mono font-bold rounded-md bg-black/15 border border-black/25 shadow-[inset_0_-1px_0_rgba(0,0,0,0.35),0_1px_1px_rgba(0,0,0,0.15)] text-current tracking-wider ml-1">
                    Y
                  </kbd>
                </button>

                <button
                  type="button"
                  onClick={() => handleAnswer(false)}
                  className={`flex-1 py-4 px-6 rounded-2xl text-[22px] font-semibold flex items-center justify-center gap-3 transition-all shadow-md cursor-pointer ${
                    currentAnswer === false
                      ? "bg-white/30 text-white border-2 border-white/60 scale-[1.02]"
                      : "bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border-2 border-white/20 hover:border-white/40 hover:scale-[1.02]"
                  }`}
                >
                  <span>No</span>
                  <kbd className="inline-flex items-center justify-center min-w-[26px] h-[24px] px-1.5 text-[12px] font-mono font-bold rounded-md bg-white/15 border border-white/25 shadow-[inset_0_-1px_0_rgba(255,255,255,0.2),0_1px_2px_rgba(0,0,0,0.5)] text-white/90 tracking-wider ml-1">
                    N
                  </kbd>
                </button>
              </div>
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
