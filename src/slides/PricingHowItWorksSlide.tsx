import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  UserCheck, 
  Rocket, 
  HeartHandshake, 
  Sparkles, 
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
  // Active stage: 0 = Step 1, 1 = Step 2, 2 = Step 3, 3 = Step 4, 4 = Grand Finale (All 4 Active)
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
      accentBorder: "rgba(245, 158, 11, 0.5)",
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
      accentBorder: "rgba(16, 185, 129, 0.5)",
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
      accentBorder: "rgba(14, 165, 233, 0.5)",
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
      accentBorder: "rgba(168, 85, 247, 0.5)",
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

  // Auto-play timer for progressive stepping
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        const next = (prev + 1) % (steps.length + 1); // 0 -> 1 -> 2 -> 3 -> 4 (All) -> 0
        presentationSound.play("hoverNode");
        return next;
      });
    }, 4200);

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
    : ((currentStep) / (steps.length - 1)) * 100;

  return (
    <ScaledSlide>
      <div 
        className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex flex-col justify-between p-0 select-none"
      >
        <SlideHeader />

        {/* Ambient Dark Tech Texture */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 20%, rgba(245, 158, 11, 0.1) 0%, transparent 60%), repeating-linear-gradient(-45deg, transparent, transparent 32px, rgba(245, 158, 11, 0.03) 32px, rgba(245, 158, 11, 0.03) 33px)",
          }}
        />

        {/* Ambient Glow */}
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[900px] h-[220px] bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-transparent blur-[90px] rounded-full pointer-events-none z-[1]" />

        {/* Header Section */}
        <motion.div 
          {...fadeUp(0)} 
          className="relative z-20 pt-[75px] flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[12px] font-bold tracking-[0.2em] uppercase mb-2 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Progressive Storyline Timeline</span>
          </div>
          
          <h1 className="text-[60px] font-extrabold font-heading tracking-tight text-white leading-none">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Works</span>
          </h1>

          <p className="mt-2.5 text-[20px] text-slate-300 font-medium">
            From first call to productive developer — <span className="text-amber-400 font-semibold underline decoration-amber-500/40 underline-offset-4">in under 2 weeks</span>.
          </p>
        </motion.div>

        {/* PROGRESSIVE LASER TIMELINE TRACK (Interactive stepper bar) */}
        <div className="relative z-20 px-[140px] pt-4">
          <div className="relative w-full">
            {/* Gray Background Base Wire */}
            <div className="h-[6px] w-full bg-white/[0.08] rounded-full" />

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
                    {/* Node Circle */}
                    <motion.div 
                      className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                        isCurrent 
                          ? "ring-4 ring-white/30 scale-110" 
                          : isPassed 
                            ? "opacity-100" 
                            : "opacity-45 hover:opacity-80"
                      }`}
                      style={{
                        backgroundColor: isCurrent ? step.accent : (isPassed ? "#121520" : "#0c0d14"),
                        border: `2.5px solid ${isPassed ? step.accent : "rgba(255,255,255,0.2)"}`,
                        color: isCurrent ? "#000" : (isPassed ? step.accent : "#888"),
                        boxShadow: isCurrent ? `0 0 30px ${step.glowColor}` : "none"
                      }}
                      whileHover={{ scale: 1.12 }}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>

                    {/* Step Label below */}
                    <div className="mt-2 text-center">
                      <span 
                        className={`text-[12px] font-mono font-bold tracking-wider uppercase block ${
                          isCurrent ? "font-black" : "text-slate-400"
                        }`}
                        style={{ color: isCurrent ? step.accent : undefined }}
                      >
                        {step.stepTag}
                      </span>
                      <span className="text-[13px] font-semibold text-white/90 block">
                        {step.title}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Step 5: "Show All" Node Button */}
              <div
                onClick={() => goToStep(4)}
                className="relative flex flex-col items-center cursor-pointer group"
              >
                <motion.div 
                  className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                    isAllView ? "ring-4 ring-amber-400/40 scale-110 bg-amber-500 text-black" : "bg-[#121520] border-2 border-white/20 text-slate-300 hover:border-amber-400"
                  }`}
                  whileHover={{ scale: 1.12 }}
                >
                  <Sparkles className="w-6 h-6" />
                </motion.div>
                <div className="mt-2 text-center">
                  <span className={`text-[12px] font-mono font-bold tracking-wider uppercase block ${isAllView ? "text-amber-400" : "text-slate-400"}`}>
                    ALL 4
                  </span>
                  <span className="text-[13px] font-semibold text-white/90 block">
                    Complete Flow
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* DYNAMIC CONTENT AREA */}
        <div className="relative z-20 px-[120px] flex-grow flex items-center justify-center my-3">
          <AnimatePresence mode="wait">
            {!isAllView && activeData ? (
              /* VIEW MODE A: SINGLE STEP SPOTLIGHT CARD (Rich detail, high focus) */
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[1250px] bg-gradient-to-br from-white/[0.08] via-[#0f111a]/95 to-[#08090e]/98 rounded-3xl p-10 border shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl relative overflow-hidden"
                style={{
                  borderColor: activeData.accentBorder,
                  boxShadow: `0 0 45px ${activeData.glowColor}, inset 0 1px 1px rgba(255,255,255,0.2)`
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
                            backgroundColor: `${activeData.accent}20`,
                            color: activeData.accent,
                            border: `1px solid ${activeData.accent}50`
                          }}
                        >
                          {activeData.badge}
                        </span>

                        <span className="text-[13px] font-mono font-semibold text-slate-300 bg-white/[0.05] px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" style={{ color: activeData.accent }} />
                          {activeData.time}
                        </span>
                      </div>

                      <h2 className="text-[44px] font-bold font-heading text-white tracking-tight leading-tight">
                        {activeData.title}
                      </h2>

                      <p className="mt-3 text-[19px] text-slate-300 leading-relaxed font-light">
                        {activeData.desc}
                      </p>
                    </div>

                    {/* Key Outcome Highlight Banner */}
                    <div 
                      className="mt-6 p-4 rounded-xl border flex items-center gap-3"
                      style={{
                        backgroundColor: `${activeData.accent}12`,
                        borderColor: `${activeData.accent}35`,
                      }}
                    >
                      <Zap className="w-5 h-5 shrink-0" style={{ color: activeData.accent }} />
                      <div>
                        <span className="text-[11.5px] font-mono uppercase tracking-wider text-slate-400 block">Milestone Outcome</span>
                        <strong className="text-[16px] text-white font-bold">{activeData.outcome}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Execution Checklist & Fast Pills */}
                  <div className="col-span-5 bg-[#090b12]/90 rounded-2xl p-6 border border-white/10 shadow-inner flex flex-col justify-between">
                    <h4 className="text-[14px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-4 flex items-center justify-between">
                      <span>Execution Protocol</span>
                      <span className="text-[11px] font-bold" style={{ color: activeData.accent }}>Verified SLA</span>
                    </h4>

                    {/* Bullets */}
                    <div className="flex flex-col gap-3">
                      {activeData.bullets.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-3 text-[15px] text-slate-200">
                          <div 
                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ backgroundColor: `${activeData.accent}25`, color: activeData.accent }}
                          >
                            <Check className="w-3.5 h-3.5 font-bold" />
                          </div>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>

                    {/* Meta Badges */}
                    <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-white/[0.08]">
                      {activeData.metaPills.map((pill, pIdx) => (
                        <span 
                          key={pIdx}
                          className="px-2.5 py-1 text-[12px] font-mono font-medium rounded bg-white/[0.04] border border-white/10 text-slate-300"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Bottom Step Indicator Navigation inside card */}
                <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {steps.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={() => goToStep(dotIdx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          currentStep === dotIdx ? "w-8 bg-amber-400" : "w-2 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => goToStep((currentStep - 1 + steps.length) % steps.length)}
                      className="px-4 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-[13px] font-semibold text-slate-300 transition-colors flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Previous
                    </button>
                    <button
                      onClick={() => goToStep((currentStep + 1) % (steps.length + 1))}
                      className="px-5 py-1.5 rounded-lg text-[13px] font-bold text-slate-950 transition-all flex items-center gap-1.5 shadow-md"
                      style={{ backgroundColor: activeData.accent }}
                    >
                      Next Step <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* VIEW MODE B: GRAND FINALE (All 4 cards simultaneously displayed) */
              <motion.div
                key="all"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45 }}
                className="w-full grid grid-cols-4 gap-5"
              >
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={idx}
                      onClick={() => goToStep(idx)}
                      className="rounded-2xl p-6 bg-gradient-to-b from-white/[0.07] via-[#0e1017]/95 to-[#08090f]/98 border backdrop-blur-xl flex flex-col justify-between cursor-pointer hover:-translate-y-1.5 transition-all shadow-xl"
                      style={{
                        borderColor: step.accentBorder,
                        boxShadow: `0 8px 30px rgba(0,0,0,0.6)`
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span 
                            className="text-[11px] font-mono font-bold tracking-wider px-2 py-0.5 rounded"
                            style={{ backgroundColor: `${step.accent}20`, color: step.accent }}
                          >
                            {step.stepTag}
                          </span>
                          <span className="text-[11.5px] font-mono text-slate-300 bg-white/[0.05] px-2 py-0.5 rounded border border-white/10">
                            {step.time}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 my-2">
                          <div 
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${step.accent}20`, color: step.accent, border: `1px solid ${step.accent}40` }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-[20px] font-bold font-heading text-white">{step.title}</h3>
                        </div>

                        <p className="text-[13px] text-slate-300 mt-2 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/[0.08]">
                        <div 
                          className="p-2 rounded text-[11.5px] font-bold text-center"
                          style={{ backgroundColor: `${step.accent}15`, color: step.accent }}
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
          className="relative z-20 pb-[30px] flex items-center justify-between px-[140px]"
        >
          {/* Left: SLA badge */}
          <div className="flex items-center gap-2.5 px-5 py-1.5 rounded-full bg-[#12141c]/90 border border-white/10 shadow-lg text-[13px] text-slate-300 backdrop-blur-md">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Riseup Speed SLA: <strong className="text-white">Active in 14 Calendar Days</strong> or 100% refund.</span>
          </div>

          {/* Right: Autoplay Toggle Controller */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-mono border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 transition-colors"
            >
              <Play className={`w-3 h-3 ${isPlaying ? "text-amber-400" : "text-slate-400"}`} />
              <span>{isPlaying ? "Auto-Advancing" : "Paused"}</span>
            </button>
            <button
              onClick={() => goToStep(0)}
              className="p-1 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 transition-colors"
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
