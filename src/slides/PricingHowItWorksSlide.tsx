import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  UserCheck, 
  Rocket, 
  HeartHandshake, 
  CheckCircle2, 
  Clock, 
  Zap, 
  ChevronRight,
  ChevronLeft,
  Play,
  RotateCcw,
  Check,
  Calendar,
  Filter,
  GitPullRequest,
  Activity,
  Layers,
  ArrowRight
} from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";

interface PricingHowItWorksSlideProps {
  onNavigate?: (index: number) => void;
}

export const PricingHowItWorksSlide: React.FC<PricingHowItWorksSlideProps> = () => {
  // 0 = Step 1, 1 = Step 2, 2 = Step 3, 3 = Step 4, 4 = Complete Flow (All 4)
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const steps = [
    {
      num: "01",
      stepTag: "STEP 01",
      badge: "ALIGNMENT PHASE",
      emoji: "📞",
      icon: MessageSquare,
      title: "Discovery Call",
      desc: "Share your requirements, tech stack, and team culture. We'll recommend the right tier.",
      time: "Day 1",
      milestone: "Hours 0–24",
      accent: "#f59e0b", // Brand Amber
      accentBorder: "rgba(245, 158, 11, 0.45)",
      glowColor: "rgba(245, 158, 11, 0.18)",
      pillTag: "Scope Lock",
      outcome: "Custom Tier Proposal Delivered in 24 Hours",
      bullets: [
        "Tech stack and architecture scope lock",
        "Timezone overlap & culture assessment",
        "Accurate monthly rate & tier match"
      ],
      metaPills: ["15-Min Scope Call", "Senior Architect Match", "NDA Protected"]
    },
    {
      num: "02",
      stepTag: "STEP 02",
      badge: "VETTING & MATCHING",
      emoji: "🎯",
      icon: UserCheck,
      title: "7-Stage Vetting",
      desc: "We present candidates who passed our 7-stage assessment. You interview & select.",
      time: "7 to 21 days",
      milestone: "Days 2–7",
      accent: "#10b981", // Emerald
      accentBorder: "rgba(16, 185, 129, 0.45)",
      glowColor: "rgba(16, 185, 129, 0.18)",
      pillTag: "Top 5% Talent",
      outcome: "2-3 Pre-Vetted Elite Engineers to Interview",
      bullets: [
        "Live 90-minute system design & coding test",
        "Deep GitHub repo & blind code audit",
        "Executive communication & English fluency"
      ],
      metaPills: ["Top 5% Acceptance", "Zero Client Screening", "Instant Interview"]
    },
    {
      num: "03",
      stepTag: "STEP 03",
      badge: "DEPLOYMENT & INTEGRATION",
      emoji: "🚀",
      icon: Rocket,
      title: "Onboarding",
      desc: "Your new team member joins your tools, attends standups, and starts contributing.",
      time: "Day 6–14",
      milestone: "Week 2 Launch",
      accent: "#38bdf8", // Sky Blue
      accentBorder: "rgba(56, 189, 248, 0.45)",
      glowColor: "rgba(56, 189, 248, 0.18)",
      pillTag: "Sprint Zero",
      outcome: "First Production PR Merged in Week 1",
      bullets: [
        "Direct access to Slack, GitHub, Jira & tools",
        "Integrated into daily standups & sprint plan",
        "Riseup onboarding buddy ensures zero lag"
      ],
      metaPills: ["Day 1 In Slack", "PR in First Sprint", "Direct Ownership"]
    },
    {
      num: "04",
      stepTag: "STEP 04",
      badge: "ONGOING SCALE",
      emoji: "🤝",
      icon: HeartHandshake,
      title: "Ongoing Support",
      desc: "Continuous performance monitoring, monthly check-ins, and scaling as needed.",
      time: "Ongoing",
      milestone: "Day 15 & Beyond",
      accent: "#c084fc", // Purple
      accentBorder: "rgba(192, 132, 252, 0.45)",
      glowColor: "rgba(192, 132, 252, 0.18)",
      pillTag: "Flexible Terms",
      outcome: "Scoped Performance SLA & Replacement",
      bullets: [
        "Monthly code quality & velocity reviews",
        "Dedicated Account Executive support",
        "Flexible scale up or down per notice terms"
      ],
      metaPills: ["SLA Backed", "Replacement Included", "Elastic Team"]
    },
  ];

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        const next = (prev + 1) % (steps.length + 1);
        presentationSound.play("hoverNode");
        return next;
      });
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const goToStep = (idx: number) => {
    setIsPlaying(false);
    setCurrentStep(idx);
    presentationSound.play("hoverNode");
  };

  const isAllView = currentStep === 4;
  const activeData = isAllView ? null : steps[currentStep];

  // Laser line progress percentage
  const progressPercent = isAllView 
    ? 100 
    : (currentStep / (steps.length - 1)) * 100;

  // Keyboard navigation & slide navigation gate integration:
  // Pressing Enter, Spacebar, or ArrowRight advances through the 4 steps and the Complete Flow view before leaving the slide.
  // Pressing ArrowLeft or ArrowUp steps backwards through the steps first.
  useEffect(() => {
    const tooltipText = isAllView
      ? "Continue to next slide"
      : `Step ${currentStep + 1} of 4 (Enter to advance)`;

    window.__slideNavigationGate = {
      trigger: () => {
        setIsPlaying(false);
        if (currentStep < steps.length) {
          // Advance to next step (0 -> 1 -> 2 -> 3 -> 4)
          const next = currentStep + 1;
          setCurrentStep(next);
          presentationSound.play("hoverNode", next);
          return true; // consumed gate step
        }
        return false; // let presentation advance to slide 11
      },
      goToStep: (targetStep: number) => {
        setIsPlaying(false);
        setCurrentStep(targetStep);
      },
      tooltip: tooltipText,
      step: currentStep + 1,
      totalSteps: 5,
    };

    return () => {
      delete window.__slideNavigationGate;
    };
  }, [currentStep, isAllView, steps.length]);

  // Backward navigation with ArrowLeft / ArrowUp:
  // Intercept ArrowLeft on this slide if currentStep > 0 to step backward before changing slides.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;
      if (window.__comparisonOpen) return;

      if ((e.key === "ArrowLeft" || e.key === "ArrowUp") && currentStep > 0) {
        e.preventDefault();
        e.stopPropagation();
        setIsPlaying(false);
        const prev = currentStep - 1;
        setCurrentStep(prev);
        presentationSound.play("hoverNode", prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [currentStep]);

  return (
    <ScaledSlide>
      <div 
        className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex flex-col justify-between p-0 select-none"
      >
        <SlideHeader />

        {/* Ambient Dark Texture */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 20%, rgba(245, 158, 11, 0.1) 0%, transparent 60%), repeating-linear-gradient(-45deg, transparent, transparent 32px, rgba(245, 158, 11, 0.03) 32px, rgba(245, 158, 11, 0.03) 33px)",
          }}
        />

        {/* Ambient Glow */}
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[900px] h-[200px] bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-transparent blur-[90px] rounded-full pointer-events-none z-[1]" />

        {/* Header Section - Clean Minimal Title */}
        <motion.div 
          {...fadeUp(0)} 
          className="relative z-20 pt-[65px] flex flex-col items-center text-center"
        >
          <h1 className="text-[58px] font-extrabold font-heading tracking-tight text-white leading-none">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Works</span>
          </h1>

          <p className="mt-2 text-[22px] text-slate-100 font-semibold tracking-wide">
            From first call to productive developer
          </p>
        </motion.div>

        {/* PROGRESSIVE LASER TIMELINE TRACK (Ample clearance from subtitle and well above card) */}
        <div className="relative z-30 px-[160px] pt-[75px] pb-[16px]">
          <div className="relative w-full">
            {/* Step Station Nodes along the track */}
            <div className="relative w-full flex justify-between px-0">
              {/* Base Wire Track & Glowing Active Track running horizontally underneath the floating balls */}
              <div className="absolute top-[62px] left-0 right-0 h-[4px] pointer-events-none">
                <div className="h-[4px] w-full bg-white/[0.12] rounded-full" />
                <motion.div 
                  className="absolute top-0 left-0 h-[4px] rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.5)]"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isCurrent = currentStep === idx;
                const isPassed = currentStep > idx || isAllView;

                return (
                  <div
                    key={idx}
                    onClick={() => goToStep(idx)}
                    className="relative flex flex-col items-center cursor-pointer group"
                  >
                    {/* Floating Ball with undulating wave motion */}
                    <motion.div
                      className="relative flex flex-col items-center"
                      animate={{
                        y: isCurrent ? [-10, -18, -10] : [-5, 5, -5],
                      }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.4,
                      }}
                    >
                      {/* Floating Bouncing Emoji Drop Indicator above the active node */}
                      <AnimatePresence>
                        {isCurrent && (
                          <motion.div
                            key={`emoji-${idx}`}
                            initial={{ y: -45, scale: 0, opacity: 0 }}
                            animate={{ 
                              y: [ -45, 0, -12, 0, -4, 0 ],
                              scale: 1, 
                              opacity: 1 
                            }}
                            exit={{ y: -20, scale: 0, opacity: 0 }}
                            transition={{ 
                              duration: 0.75,
                              ease: [0.25, 1, 0.5, 1],
                              times: [0, 0.45, 0.65, 0.8, 0.9, 1]
                            }}
                            className="absolute -top-[48px] z-30 flex items-center justify-center w-10 h-10 rounded-full bg-[#161824]/95 border-2 border-amber-400 shadow-[0_8px_20px_rgba(0,0,0,0.8),0_0_15px_rgba(245,158,11,0.4)] pointer-events-none"
                          >
                            <Icon className="w-5 h-5 stroke-[2.2]" style={{ color: step.accent }} />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Node Circle - Floating cleanly above the track line */}
                      <motion.div 
                        className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                          isCurrent 
                            ? "ring-4 ring-amber-400/40 bg-[#161824] text-amber-400" 
                            : isPassed 
                              ? "bg-[#141724] text-white/90 opacity-100" 
                              : "bg-[#0f111a] text-white/40 opacity-70 hover:opacity-100"
                        }`}
                        style={{
                          border: isCurrent 
                            ? "2.5px solid #f59e0b" 
                            : isPassed 
                              ? "2px solid rgba(245, 158, 11, 0.5)" 
                              : "2px solid rgba(255,255,255,0.18)",
                          boxShadow: isCurrent 
                            ? "0 0 22px rgba(245, 158, 11, 0.35), 0 8px 16px rgba(0,0,0,0.6)" 
                            : isPassed
                              ? "0 4px 12px rgba(0,0,0,0.5)"
                              : "none"
                        }}
                        whileHover={{
                          borderColor: "#f59e0b",
                          boxShadow: "0 0 16px rgba(245, 158, 11, 0.25)"
                        }}
                      >
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </motion.div>
                    </motion.div>

                    {/* Step Label cleanly below the line with HIGH CONTRAST */}
                    <div className="mt-4 text-center">
                      <span 
                        className={`text-[12px] font-mono font-bold tracking-wider uppercase block ${
                          isCurrent ? "font-black text-amber-400" : "text-slate-400"
                        }`}
                      >
                        {step.stepTag}
                      </span>
                      <span className="text-[14px] font-bold text-white block mt-0.5">
                        {step.title}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Complete Flow (All 4) Button Node - Professional Layers Icon */}
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  goToStep(4);
                }}
                className="relative flex flex-col items-center cursor-pointer group"
              >
                {/* Floating Ball with wave motion */}
                <motion.div
                  className="relative flex flex-col items-center"
                  animate={{
                    y: isAllView ? [-6, -12, -6] : [-4, 4, -4],
                  }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 4 * 0.4,
                  }}
                >
                  {/* Subtle Layer Indicator for All 4 (toned down, non-bloated halo) */}
                  <AnimatePresence>
                    {isAllView && (
                      <motion.div
                        key="badge-all"
                        initial={{ y: -24, scale: 0.7, opacity: 0 }}
                        animate={{ y: 0, scale: 1, opacity: 1 }}
                        exit={{ y: -16, scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute -top-[42px] z-30 flex items-center justify-center w-8 h-8 rounded-full bg-[#161824]/95 border border-amber-400/60 shadow-md pointer-events-none text-amber-300"
                      >
                        <Layers className="w-4 h-4 stroke-[2.2]" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div
                    className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                      isAllView
                        ? "ring-2 ring-amber-400/35 bg-[#1e1910] border-2 border-amber-400 text-amber-300"
                        : "bg-[#141724] border-2 border-white/20 text-white/70 hover:text-white hover:border-amber-400/70"
                    }`}
                  >
                    <Layers className="w-6 h-6 stroke-[2.2]" />
                  </motion.div>
                </motion.div>

                <div className="mt-4 text-center">
                  <span className={`text-[12px] font-mono font-bold tracking-wider uppercase block ${isAllView ? "text-amber-400" : "text-slate-400"}`}>
                    ALL 4
                  </span>
                  <span className="text-[14px] font-bold text-white block mt-0.5">
                    Complete Flow
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DYNAMIC CONTENT AREA */}
        <div className="relative z-20 px-[80px] flex-grow flex items-center justify-center my-1">
          <AnimatePresence mode="wait">
            {!isAllView && activeData ? (() => {
              const ActiveIcon = activeData.icon;
              return (
              /* VIEW MODE A: SINGLE STEP SPOTLIGHT CARD */
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[1280px] bg-gradient-to-br from-white/[0.08] via-[#121420]/95 to-[#0a0c14]/98 rounded-3xl p-10 border shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl relative overflow-hidden"
                style={{
                  borderColor: activeData.accentBorder,
                  boxShadow: `0 0 28px ${activeData.glowColor}, inset 0 1px 1px rgba(255,255,255,0.2)`,
                }}
              >
                {/* Top Hairline */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${activeData.accent}, transparent)` }}
                />

                <div className="grid grid-cols-12 gap-10 items-center">
                  {/* Left Column: Unified Eyebrow + Brand Icon + Outcome Readout */}
                  <div className="col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 mb-4 text-[13px] font-mono font-bold tracking-widest uppercase">
                        <span style={{ color: activeData.accent }}>{activeData.badge}</span>
                        <span className="text-white/30">·</span>
                        <span className="inline-flex items-center gap-1.5 text-white/75">
                          <Clock className="w-3.5 h-3.5" style={{ color: activeData.accent }} />
                          {activeData.time}
                        </span>
                      </div>

                      <div className="flex items-center gap-4">
                        <motion.div
                          key={`hero-icon-${currentStep}`}
                          initial={{ y: -24, opacity: 0, scale: 0.5 }}
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border"
                          style={{
                            backgroundColor: `${activeData.accent}1A`,
                            borderColor: `${activeData.accent}55`,
                            color: activeData.accent,
                          }}
                        >
                          <ActiveIcon className="w-7 h-7 stroke-[2.2]" />
                        </motion.div>
                        <h2 className="text-[48px] font-bold font-heading text-white tracking-tight leading-tight">
                          {activeData.title}
                        </h2>
                      </div>

                      <p className="mt-4 text-[22px] text-slate-100 leading-relaxed font-normal">
                        {activeData.desc}
                      </p>
                    </div>

                    {/* Clean Metric Outcome Readout (non-button left-accent strip) */}
                    <div
                      className="mt-8 pl-4 py-1 border-l-2 flex items-start gap-3"
                      style={{ borderColor: activeData.accent }}
                    >
                      <Zap className="w-5 h-5 shrink-0 mt-1" style={{ color: activeData.accent }} />
                      <div>
                        <span className="text-[12px] font-mono uppercase tracking-wider text-slate-400 font-semibold block">
                          Milestone Outcome
                        </span>
                        <strong className="text-[19px] text-white font-bold">{activeData.outcome}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Clean Checklist + Single Metadata Line */}
                  <div className="col-span-5 bg-[#0d101a]/95 rounded-2xl p-7 border border-white/12 shadow-inner flex flex-col justify-between">
                    <h4 className="text-[14px] font-mono uppercase tracking-wider text-slate-300 font-bold mb-5 flex items-center justify-between">
                      <span>Execution Protocol</span>
                      <span className="text-[13px] font-bold" style={{ color: activeData.accent }}>
                        Verified SLA
                      </span>
                    </h4>

                    <div className="flex flex-col gap-4">
                      {activeData.bullets.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-3.5 text-[18px] text-white font-medium leading-snug">
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: `${activeData.accent}28`, color: activeData.accent }}
                          >
                            <Check className="w-4 h-4 font-bold" />
                          </div>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/[0.1] text-[13.5px] font-mono text-white/65">
                      {activeData.metaPills.join(" · ")}
                    </div>
                  </div>
                </div>
              </motion.div>
              );
            })() : (
              /* VIEW MODE B: GRAND FINALE (Showcase all 4 together - enlarged cards for maximum clarity and focus) */
              <motion.div
                key="all"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-[1720px] grid grid-cols-4 gap-6"
              >
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToStep(idx);
                      }}
                      className="group rounded-2xl p-7 bg-[#0c0e16]/95 border border-white/12 hover:border-white/30 backdrop-blur-xl flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-[0_14px_38px_rgba(0,0,0,0.8)] hover:-translate-y-1 min-h-[340px]"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className="text-[13.5px] font-mono font-bold tracking-wider px-3 py-1 rounded-md border"
                            style={{
                              backgroundColor: `${step.accent}18`,
                              color: step.accent,
                              borderColor: `${step.accent}40`,
                            }}
                          >
                            {step.stepTag}
                          </span>
                          <span className="text-[14px] font-mono font-semibold text-white/85 bg-white/[0.06] px-3 py-1 rounded-md border border-white/15">
                            {step.time}
                          </span>
                        </div>

                        <div className="flex items-center gap-3.5 my-4">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border p-2.5 transition-colors"
                            style={{
                              backgroundColor: `${step.accent}15`,
                              color: step.accent,
                              borderColor: `${step.accent}45`,
                            }}
                          >
                            <Icon className="w-6 h-6 stroke-[2.2]" />
                          </div>
                          <h3 className="text-[26px] font-bold font-heading text-white tracking-tight">
                            {step.title}
                          </h3>
                        </div>

                        <p className="text-[17.5px] text-slate-200 mt-3 leading-relaxed font-normal">
                          {step.desc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/[0.08]">
                        <div
                          className="pl-3.5 py-2 border-l-2 text-[14.5px] font-semibold text-white/90 bg-white/[0.03] rounded-r-lg"
                          style={{ borderColor: step.accent }}
                        >
                          {step.outcome}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Control / SLA Bar — positioned cleanly above bottom floating dot pill */}
        <motion.div
          {...fadeUp(0.6)}
          className="relative z-20 pb-[84px] flex items-center justify-between px-[100px]"
        >
          {/* Left: SLA summary without font collision or bottom-bar overlap */}
          <div className="flex items-center gap-3 px-5 py-2 rounded-full bg-[#12141c]/95 border border-white/15 shadow-lg text-[14.5px] font-sans text-slate-200 backdrop-blur-md">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
            <span>
              Riseup Speed SLA:{" "}
              <strong className="text-white font-semibold">Active in 14 Calendar Days</strong>{" "}
              under scoped onboarding terms.
            </span>
          </div>

          {/* Right: Autoplay Toggle Controller */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(!isPlaying);
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-mono border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white transition-colors cursor-pointer"
            >
              <Play className={`w-3.5 h-3.5 ${isPlaying ? "text-amber-400" : "text-slate-400"}`} />
              <span>{isPlaying ? "Auto-Advancing" : "Paused"}</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToStep(0);
              }}
              className="p-1.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white transition-colors cursor-pointer"
              title="Restart from Step 1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        {/* Bottom accent glow */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
      </div>
    </ScaledSlide>
  );
};
