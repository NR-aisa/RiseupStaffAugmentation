import React, { useState } from "react";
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
  Calendar,
  Filter,
  GitPullRequest,
  Activity,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Check
} from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";

interface PricingHowItWorksSlideProps {
  onNavigate?: (index: number) => void;
}

export const PricingHowItWorksSlide: React.FC<PricingHowItWorksSlideProps> = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      num: "01",
      stepTag: "STEP 01",
      badge: "ALIGNMENT",
      icon: MessageSquare,
      title: "Discovery Call",
      desc: "Share your requirements, tech stack, and team culture. We'll recommend the right tier.",
      time: "Day 1",
      durationBadge: "15-Min Zoom",
      accent: "#f59e0b", // Amber
      accentBorder: "rgba(245, 158, 11, 0.4)",
      glowColor: "rgba(245, 158, 11, 0.25)",
      pillTag: "Scope Lock",
      visualBadges: ["React / Node / Python", "Timezone Fit", "Tier Matching"],
      deliverable: "Custom Tier Proposal in 24h",
    },
    {
      num: "02",
      stepTag: "STEP 02",
      badge: "SELECTION",
      icon: UserCheck,
      title: "7-Stage Vetting",
      desc: "We present candidates who passed our 7-stage assessment. You interview & select.",
      time: "7 to 21 days",
      durationBadge: "Top 5% Talent",
      accent: "#10b981", // Emerald
      accentBorder: "rgba(16, 185, 129, 0.4)",
      glowColor: "rgba(16, 185, 129, 0.25)",
      pillTag: "Vetted Bench",
      visualBadges: ["Live System Design", "Blind Code Audit", "Peer Approval"],
      deliverable: "Pre-screened Candidate Profiles",
    },
    {
      num: "03",
      stepTag: "STEP 03",
      badge: "DEPLOYMENT",
      icon: Rocket,
      title: "Onboarding",
      desc: "Your new team member joins your tools, attends standups, and starts contributing.",
      time: "Day 6–14",
      durationBadge: "Sprint Zero Launch",
      accent: "#0ea5e9", // Sky Blue
      accentBorder: "rgba(14, 165, 233, 0.4)",
      glowColor: "rgba(14, 165, 233, 0.25)",
      pillTag: "Day 1 In Slack",
      visualBadges: ["Slack / Repo Access", "First PR in Week 1", "Daily Standups"],
      deliverable: "Active in Your Daily Workflow",
    },
    {
      num: "04",
      stepTag: "STEP 04",
      badge: "MONITORING",
      icon: HeartHandshake,
      title: "Ongoing Support",
      desc: "Continuous performance monitoring, monthly check-ins, and scaling as needed.",
      time: "Ongoing",
      durationBadge: "Zero Lock-In",
      accent: "#a855f7", // Purple
      accentBorder: "rgba(168, 85, 247, 0.4)",
      glowColor: "rgba(168, 85, 247, 0.25)",
      pillTag: "99.8% Velocity",
      visualBadges: ["Monthly Code Audit", "Free Replacement", "Elastic Scaling"],
      deliverable: "Guaranteed Performance SLA",
    },
  ];

  const handleStepHover = (idx: number | null) => {
    setActiveStep(idx);
    if (idx !== null) {
      presentationSound.play("hoverNode");
    }
  };

  return (
    <ScaledSlide>
      <div 
        className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex flex-col justify-between p-0 select-none"
      >
        <SlideHeader />

        {/* Subtle Ambient Background Mesh */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, transparent, transparent 32px, rgba(245, 158, 11, 0.03) 32px, rgba(245, 158, 11, 0.03) 33px)",
          }}
        />

        {/* Ambient Top Glow */}
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[1000px] h-[220px] bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-transparent blur-[100px] rounded-full pointer-events-none z-[1]" />

        {/* Header Section */}
        <motion.div 
          {...fadeUp(0)} 
          className="relative z-20 pt-[80px] flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[12px] font-bold tracking-[0.2em] uppercase mb-2.5 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Engagement Journey</span>
          </div>
          
          <h1 className="text-[62px] font-extrabold font-heading tracking-tight text-white leading-none">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Works</span>
          </h1>

          <p className="mt-2.5 text-[20px] text-slate-300 font-medium">
            From first call to productive developer — <span className="text-amber-400 font-semibold underline decoration-amber-500/40 underline-offset-4">in under 2 weeks</span>.
          </p>
        </motion.div>

        {/* Main Central Stage: Interactive Glowing Pipeline with Floating Stations */}
        <div className="relative z-20 px-[100px] flex-grow flex flex-col justify-center my-auto">
          
          {/* THE GLOWING PIPELINE TRACK (Centered horizontally across all 4 nodes) */}
          <div className="relative w-full mb-12">
            
            {/* The Background Track Beam */}
            <div className="h-[6px] w-full bg-gradient-to-r from-amber-500/30 via-sky-500/30 to-purple-500/30 rounded-full shadow-[0_0_16px_rgba(245,158,11,0.25)] relative">
              {/* Traveling Glowing Laser Energy Pulse */}
              <motion.div
                className="absolute top-[-4px] h-[14px] w-[200px] rounded-full bg-gradient-to-r from-transparent via-amber-300 to-white shadow-[0_0_28px_#f59e0b,0_0_50px_#f59e0b]"
                animate={{
                  left: ["-10%", "110%"],
                  opacity: [0, 1, 1, 0]
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>

            {/* Stage Progress Nodes on the Line */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-[135px]">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                const isHovered = activeStep === idx;

                return (
                  <motion.div
                    key={idx}
                    className="relative flex flex-col items-center cursor-pointer group"
                    onMouseEnter={() => handleStepHover(idx)}
                    onMouseLeave={() => handleStepHover(null)}
                    whileHover={{ scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    {/* Glowing Aura Ring */}
                    <div 
                      className={`absolute -inset-2.5 rounded-full blur-md transition-opacity duration-300 ${
                        isHovered ? "opacity-100" : "opacity-40"
                      }`}
                      style={{ backgroundColor: step.accent }}
                    />

                    {/* Node Circle */}
                    <div 
                      className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl"
                      style={{
                        backgroundColor: isHovered ? step.accent : "#0f1118",
                        border: `3px solid ${step.accent}`,
                        boxShadow: `0 0 24px ${step.glowColor}`,
                        color: isHovered ? "#000" : step.accent,
                      }}
                    >
                      <Icon className="w-7 h-7 transition-colors" />
                    </div>

                    {/* Step Number Badge directly below node */}
                    <div 
                      className="absolute -bottom-7 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold tracking-widest uppercase shadow-md whitespace-nowrap"
                      style={{
                        backgroundColor: `${step.accent}20`,
                        color: step.accent,
                        border: `1px solid ${step.accent}50`
                      }}
                    >
                      {step.stepTag}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 4 Interactive Glassmorphic Stage Pods */}
          <div className="grid grid-cols-4 gap-6 pt-6">
            {steps.map((step, idx) => {
              const isHovered = activeStep === idx;
              const hasHoverState = activeStep !== null;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ 
                    opacity: hasHoverState ? (isHovered ? 1 : 0.6) : 1,
                    y: isHovered ? -8 : 0,
                    scale: isHovered ? 1.02 : 1
                  }}
                  transition={{ delay: 0.15 + idx * 0.1, duration: 0.4 }}
                  onMouseEnter={() => handleStepHover(idx)}
                  onMouseLeave={() => handleStepHover(null)}
                  className={`group relative rounded-2xl p-6 transition-all duration-300 cursor-pointer backdrop-blur-xl border flex flex-col justify-between ${
                    isHovered 
                      ? "bg-gradient-to-b from-white/[0.1] via-[#12141e]/95 to-[#0b0c12]/98 shadow-[0_20px_40px_rgba(0,0,0,0.8)]" 
                      : "bg-[#0f1118]/85 shadow-[0_10px_25px_rgba(0,0,0,0.5)]"
                  }`}
                  style={{
                    borderColor: isHovered ? step.accent : step.accentBorder,
                    boxShadow: isHovered ? `0 0 30px ${step.glowColor}, inset 0 1px 0 rgba(255,255,255,0.15)` : "inset 0 1px 0 rgba(255,255,255,0.05)"
                  }}
                >
                  {/* Top Glowing Color Accent Bar */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-300"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${step.accent}, transparent)`
                    }}
                  />

                  {/* Pod Header: Title & Duration Badge */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span 
                        className="text-[11px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: `${step.accent}15`,
                          color: step.accent,
                          border: `1px solid ${step.accent}30`
                        }}
                      >
                        {step.pillTag}
                      </span>

                      <span className="text-[12px] font-mono font-bold text-slate-300 bg-white/[0.05] px-2.5 py-0.5 rounded-full border border-white/10">
                        {step.time}
                      </span>
                    </div>

                    <h3 className="text-[22px] font-bold font-heading text-white tracking-tight">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-[13.5px] text-slate-300 leading-snug">
                      {step.desc}
                    </p>
                  </div>

                  {/* Deliverable Micro-Badges */}
                  <div className="my-4 pt-3 border-t border-white/[0.08] flex flex-col gap-1.5">
                    {step.visualBadges.map((badge, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-[12px] text-slate-300">
                        <Check className="w-3.5 h-3.5 shrink-0" style={{ color: step.accent }} />
                        <span className="truncate">{badge}</span>
                      </div>
                    ))}
                  </div>

                  {/* Deliverable Footer Tag */}
                  <div 
                    className="rounded-lg p-2.5 text-center text-[12px] font-semibold transition-colors border"
                    style={{
                      backgroundColor: isHovered ? `${step.accent}20` : `${step.accent}10`,
                      borderColor: `${step.accent}35`,
                      color: isHovered ? "#fff" : step.accent
                    }}
                  >
                    <span>{step.deliverable}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Bottom SLA Bar */}
        <motion.div 
          {...fadeUp(0.5)}
          className="relative z-20 pb-[36px] flex justify-center"
        >
          <div className="flex items-center gap-3 px-6 py-2 rounded-full bg-[#12141c]/90 border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-[13.5px]">
              <Zap className="w-4 h-4 fill-amber-400 text-amber-400 animate-bounce" />
              <span>Riseup Speed SLA:</span>
            </div>
            <span className="text-[13.5px] text-slate-300">
              Dedicated team ready to ship code within <strong className="text-white font-bold underline decoration-amber-400">14 calendar days</strong> or full refund of upfront fees.
            </span>
          </div>
        </motion.div>

        {/* Bottom subtle accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
      </div>
    </ScaledSlide>
  );
};
