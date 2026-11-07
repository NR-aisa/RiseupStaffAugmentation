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
      icon: MessageSquare,
      title: "Discovery Call",
      desc: "Share your requirements, tech stack, and team culture. We'll recommend the right tier.",
      time: "Day 1",
      milestone: "Hours 0–24",
      accent: "#f59e0b", // Amber
      accentBorder: "rgba(245, 158, 11, 0.6)",
      glowColor: "rgba(245, 158, 11, 0.35)",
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
      icon: UserCheck,
      title: "7-Stage Vetting",
      desc: "We present candidates who passed our 7-stage assessment. You interview & select.",
      time: "7 to 21 days",
      milestone: "Days 2–7",
      accent: "#10b981", // Emerald
      accentBorder: "rgba(16, 185, 129, 0.6)",
      glowColor: "rgba(16, 185, 129, 0.35)",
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
      icon: Rocket,
      title: "Onboarding",
      desc: "Your new team member joins your tools, attends standups, and starts contributing.",
      time: "Day 6–14",
      milestone: "Week 2 Launch",
      accent: "#0ea5e9", // Sky Blue
      accentBorder: "rgba(14, 165, 233, 0.6)",
      glowColor: "rgba(14, 165, 233, 0.35)",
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
      badge: "GUARANTEED SCALE",
      icon: HeartHandshake,
      title: "Ongoing Support",
      desc: "Continuous performance monitoring, monthly check-ins, and scaling as needed.",
      time: "Ongoing",
      milestone: "Day 15 & Beyond",
      accent: "#a855f7", // Purple
      accentBorder: "rgba(168, 85, 247, 0.6)",
      glowColor: "rgba(168, 85, 247, 0.35)",
      pillTag: "Zero Lock-In",
      outcome: "100% Performance Guarantee & Free Replacement",
      bullets: [
        "Monthly code quality & velocity reviews",
        "Dedicated Account Executive support",
        "Instant flexible scale up or down without penalty"
      ],
      metaPills: ["99.8% Retention", "Free Replacement", "Elastic Team"]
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

        {/* Header Section - Clean Professional Badge, No Sparkles */}
        <motion.div 
          {...fadeUp(0)} 
          className="relative z-20 pt-[85px] flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-[12px] font-bold tracking-[0.2em] uppercase mb-2 shadow-[0_0_15px_rgba(245,158,11,0.25)]">
            <span>DELIVERY PROCESS & TIMELINE</span>
          </div>
          
          <h1 className="text-[58px] font-extrabold font-heading tracking-tight text-white leading-none">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Works</span>
          </h1>

          {/* High-Contrast Subline with crisp white & amber text */}
          <p className="mt-2.5 text-[21px] text-slate-100 font-semibold tracking-wide">
            From first call to productive developer — <span className="text-amber-400 font-bold underline decoration-amber-400/60 underline-offset-4">in under 2 weeks</span>.
          </p>
        </motion.div>

        {/* PROGRESSIVE LASER TIMELINE TRACK (Shifted downward for comfortable clearance) */}
        <div className="relative z-20 px-[160px] pt-[75px]">
          <div className="relative w-full">
            {/* Base Wire Track */}
            <div className="h-[6px] w-full bg-white/[0.12] rounded-full" />

            {/* Glowing Active Laser Track filling up as steps advance */}
            <motion.div 
              className="absolute top-0 left-0 h-[6px] rounded-full bg-gradient-to-r from-amber-500 via-emerald-400 to-sky-400 shadow-[0_0_20px_#f59e0b]"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Step Station Nodes along the track */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-0">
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
                    {/* Node Circle - Position static on hover, only glowing shadow */}
                    <motion.div 
                      className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                        isCurrent 
                          ? "ring-4 ring-white/40" 
                          : isPassed 
                            ? "opacity-100" 
                            : "opacity-60 hover:opacity-100"
                      }`}
                      style={{
                        backgroundColor: isCurrent ? step.accent : (isPassed ? "#141724" : "#0f111a"),
                        border: `2.5px solid ${isPassed ? step.accent : "rgba(255,255,255,0.3)"}`,
                        color: isCurrent ? "#000" : (isPassed ? step.accent : "#a0aec0"),
                        boxShadow: isCurrent 
                          ? `0 0 32px ${step.glowColor}, 0 0 16px ${step.accent}` 
                          : "none"
                      }}
                      whileHover={{
                        boxShadow: `0 0 28px ${step.glowColor}, 0 0 14px ${step.accent}`
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>

                    {/* Step Label below node with HIGH CONTRAST */}
                    <div className="mt-2.5 text-center">
                      <span 
                        className={`text-[12px] font-mono font-bold tracking-wider uppercase block ${
                          isCurrent ? "font-black" : "text-slate-300"
                        }`}
                        style={{ color: isCurrent ? step.accent : undefined }}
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

              {/* Complete Flow (All 4) Button Node - Professional Layers Icon, No Sparkles */}
              <div
                onClick={() => goToStep(4)}
                className="relative flex flex-col items-center cursor-pointer group"
              >
                <motion.div 
                  className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                    isAllView 
                      ? "ring-4 ring-amber-400/50 bg-amber-400 text-black shadow-[0_0_25px_#f59e0b]" 
                      : "bg-[#141724] border-2 border-white/30 text-white hover:border-amber-400"
                  }`}
                  whileHover={{
                    boxShadow: "0 0 28px rgba(245, 158, 11, 0.4), 0 0 14px #f59e0b"
                  }}
                >
                  <Layers className="w-6 h-6" />
                </motion.div>
                <div className="mt-2.5 text-center">
                  <span className={`text-[12px] font-mono font-bold tracking-wider uppercase block ${isAllView ? "text-amber-400" : "text-slate-300"}`}>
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
        <div className="relative z-20 px-[120px] flex-grow flex items-center justify-center my-2">
          <AnimatePresence mode="wait">
            {!isAllView && activeData ? (
              /* VIEW MODE A: SINGLE STEP SPOTLIGHT CARD */
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[1250px] bg-gradient-to-br from-white/[0.1] via-[#121420]/95 to-[#0a0c14]/98 rounded-3xl p-9 border shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl relative overflow-hidden"
                style={{
                  borderColor: activeData.accentBorder,
                  boxShadow: `0 0 45px ${activeData.glowColor}, inset 0 1px 1px rgba(255,255,255,0.25)`
                }}
              >
                {/* Glowing Top Stripe */}
                <div 
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${activeData.accent}, transparent)` }}
                />

                <div className="grid grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Stage Info & Big Deliverable */}
                  <div className="col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span 
                          className="px-3 py-1 rounded-full text-[12px] font-mono font-black tracking-widest uppercase"
                          style={{
                            backgroundColor: `${activeData.accent}25`,
                            color: activeData.accent,
                            border: `1px solid ${activeData.accent}60`
                          }}
                        >
                          {activeData.badge}
                        </span>

                        <span className="text-[13.5px] font-mono font-bold text-white bg-white/[0.08] px-3 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
                          <Clock className="w-4 h-4" style={{ color: activeData.accent }} />
                          {activeData.time}
                        </span>
                      </div>

                      <h2 className="text-[44px] font-bold font-heading text-white tracking-tight leading-tight">
                        {activeData.title}
                      </h2>

                      {/* Crisp high-contrast description text */}
                      <p className="mt-3 text-[20px] text-slate-100 leading-relaxed font-normal">
                        {activeData.desc}
                      </p>
                    </div>

                    {/* Key Outcome Highlight Banner */}
                    <div 
                      className="mt-6 p-4 rounded-xl border flex items-center gap-3"
                      style={{
                        backgroundColor: `${activeData.accent}18`,
                        borderColor: `${activeData.accent}50`,
                      }}
                    >
                      <Zap className="w-5 h-5 shrink-0" style={{ color: activeData.accent }} />
                      <div>
                        <span className="text-[11.5px] font-mono uppercase tracking-wider text-slate-300 font-semibold block">Milestone Outcome</span>
                        <strong className="text-[17px] text-white font-extrabold">{activeData.outcome}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Execution Checklist & Fast Pills */}
                  <div className="col-span-5 bg-[#0d101a]/95 rounded-2xl p-6 border border-white/15 shadow-inner flex flex-col justify-between">
                    <h4 className="text-[14px] font-mono uppercase tracking-wider text-slate-200 font-bold mb-4 flex items-center justify-between">
                      <span>Execution Protocol</span>
                      <span className="text-[12px] font-black" style={{ color: activeData.accent }}>Verified SLA</span>
                    </h4>

                    {/* High-Contrast Bullets */}
                    <div className="flex flex-col gap-3">
                      {activeData.bullets.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-3 text-[15.5px] text-white font-medium">
                          <div 
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: `${activeData.accent}30`, color: activeData.accent }}
                          >
                            <Check className="w-3.5 h-3.5 font-bold" />
                          </div>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    {/* High-Contrast Meta Badges */}
                    <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/[0.12]">
                      {activeData.metaPills.map((pill, pIdx) => (
                        <span 
                          key={pIdx}
                          className="px-3 py-1 text-[12.5px] font-mono font-semibold rounded bg-white/[0.08] border border-white/20 text-white"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Bottom Step Indicator Navigation */}
                <div className="mt-7 pt-4 border-t border-white/[0.1] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {steps.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={() => goToStep(dotIdx)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          currentStep === dotIdx ? "w-9 bg-amber-400" : "w-2.5 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => goToStep((currentStep - 1 + steps.length) % steps.length)}
                      className="px-4 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/15 border border-white/20 text-[13.5px] font-bold text-white transition-colors flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Previous
                    </button>
                    <button
                      onClick={() => goToStep((currentStep + 1) % (steps.length + 1))}
                      className="px-5 py-1.5 rounded-lg text-[13.5px] font-bold text-slate-950 transition-all flex items-center gap-1.5 shadow-md"
                      style={{ backgroundColor: activeData.accent }}
                    >
                      Next Step <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* VIEW MODE B: GRAND FINALE (All 4 cards simultaneously displayed with High-Contrast Typography) */
              <motion.div
                key="all"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="w-full grid grid-cols-4 gap-5"
              >
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={idx}
                      onClick={() => goToStep(idx)}
                      className="group rounded-2xl p-6 bg-gradient-to-b from-white/[0.1] via-[#121422]/98 to-[#0b0c16]/98 border backdrop-blur-xl flex flex-col justify-between cursor-pointer transition-shadow duration-300 shadow-xl hover:shadow-[0_0_35px_rgba(255,255,255,0.15)]"
                      style={{
                        borderColor: step.accentBorder,
                        boxShadow: `0 8px 30px rgba(0,0,0,0.7)`
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span 
                            className="text-[12px] font-mono font-black tracking-wider px-2.5 py-0.5 rounded"
                            style={{ backgroundColor: `${step.accent}25`, color: step.accent }}
                          >
                            {step.stepTag}
                          </span>
                          <span className="text-[12.5px] font-mono font-bold text-white bg-white/[0.08] px-2.5 py-0.5 rounded border border-white/20">
                            {step.time}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 my-2.5">
                          <div 
                            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${step.accent}25`, color: step.accent, border: `1.5px solid ${step.accent}60` }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-[22px] font-bold font-heading text-white">{step.title}</h3>
                        </div>

                        {/* Crisp readable description */}
                        <p className="text-[14.5px] text-slate-200 mt-2.5 leading-relaxed font-normal">
                          {step.desc}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-white/[0.1]">
                        <div 
                          className="p-2.5 rounded-lg text-[12.5px] font-extrabold text-center"
                          style={{ backgroundColor: `${step.accent}20`, color: step.accent }}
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

        {/* Bottom Control / SLA Bar */}
        <motion.div 
          {...fadeUp(0.6)}
          className="relative z-20 pb-[28px] flex items-center justify-between px-[140px]"
        >
          {/* Left: SLA badge */}
          <div className="flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-[#12141c]/90 border border-white/15 shadow-lg text-[13.5px] text-slate-200 backdrop-blur-md">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Riseup Speed SLA: <strong className="text-white font-bold underline decoration-amber-400">Active in 14 Calendar Days</strong> or 100% refund.</span>
          </div>

          {/* Right: Autoplay Toggle Controller */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-mono border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white transition-colors"
            >
              <Play className={`w-3 h-3 ${isPlaying ? "text-amber-400" : "text-slate-400"}`} />
              <span>{isPlaying ? "Auto-Advancing" : "Paused"}</span>
            </button>
            <button
              onClick={() => goToStep(0)}
              className="p-1 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white transition-colors"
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
