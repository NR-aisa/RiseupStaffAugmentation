import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  UserCheck, 
  Rocket, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Layers, 
  Zap, 
  ChevronRight,
  TrendingUp,
  Cpu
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
      num: "STAGE 01",
      badge: "ALIGNMENT GATE",
      icon: MessageSquare,
      title: "Discovery Call",
      desc: "Share your requirements, tech stack, and team culture. We'll recommend the right tier.",
      time: "Day 1",
      accent: "#f59e0b", // Amber
      accentBorder: "rgba(245, 158, 11, 0.45)",
      glowColor: "rgba(245, 158, 11, 0.25)",
      metric: "15-Min Scope Audit",
      subline: "Tech Stack & Role Spec Lock",
      techPill: "Stack Alignment",
      specList: ["Tech Stack Mapping", "Culture & Timezone Fit", "Immediate Tier Matching"],
    },
    {
      num: "STAGE 02",
      badge: "SELECTION GATE",
      icon: UserCheck,
      title: "7-Stage Vetting",
      desc: "We present candidates who passed our 7-stage assessment. You interview & select.",
      time: "7 to 21 days",
      accent: "#10b981", // Emerald
      accentBorder: "rgba(16, 185, 129, 0.45)",
      glowColor: "rgba(16, 185, 129, 0.25)",
      metric: "Top 5% Acceptance Rate",
      subline: "Live Coding & English Fluency",
      techPill: "Pre-Tested Talent",
      specList: ["Live System Design Test", "Deep Code Review Pass", "Senior Peer Interview"],
    },
    {
      num: "STAGE 03",
      badge: "DEPLOYMENT GATE",
      icon: Rocket,
      title: "Onboarding",
      desc: "Your new team member joins your tools, attends standups, and starts contributing.",
      time: "Day 6–14",
      accent: "#0ea5e9", // Sky Blue
      accentBorder: "rgba(14, 165, 233, 0.45)",
      glowColor: "rgba(14, 165, 233, 0.25)",
      metric: "Direct Tool Integration",
      subline: "Slack, GitHub, Jira & Standups",
      techPill: "Sprint Zero Launch",
      specList: ["Instant Slack & Repo Access", "First PR in Week 1", "Bi-directional Sync"],
    },
    {
      num: "STAGE 04",
      badge: "MONITORING GATE",
      icon: HeartHandshake,
      title: "Ongoing Support",
      desc: "Continuous performance monitoring, monthly check-ins, and scaling as needed.",
      time: "Ongoing",
      accent: "#a855f7", // Purple
      accentBorder: "rgba(168, 85, 247, 0.45)",
      glowColor: "rgba(168, 85, 247, 0.25)",
      metric: "Zero-Risk Retention",
      subline: "Continuous Health & Scale",
      techPill: "Account Manager Sync",
      specList: ["Monthly Quality Audits", "Free Developer Replacement", "Flexible Team Scaling"],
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
        className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center select-none"
        style={{ perspective: "1400px" }}
      >
        <SlideHeader />

        {/* Ambient Dark Tech Background Grid */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 30%, rgba(245, 158, 11, 0.08) 0%, transparent 60%), linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />

        {/* Atmospheric 3D Horizon Floor Plane (Tilted Grid Base) */}
        <div 
          className="absolute left-[-20%] right-[-20%] bottom-[-160px] h-[550px] z-[2] pointer-events-none opacity-30"
          style={{
            transform: "rotateX(75deg)",
            transformOrigin: "bottom center",
            backgroundImage: "linear-gradient(rgba(245, 158, 11, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 158, 11, 0.15) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to top, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 80%)",
            WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1) 10%, rgba(0,0,0,0) 80%)"
          }}
        />

        {/* Floating Top Energy Particles / Ambient Aura */}
        <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[900px] h-[250px] bg-gradient-to-r from-amber-500/10 via-amber-400/15 to-transparent blur-[90px] rounded-full pointer-events-none z-[2]" />

        {/* Slide Title & Subtitle */}
        <motion.div 
          {...fadeUp(0)} 
          className="absolute left-0 right-0 top-[80px] z-20 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[13px] font-bold tracking-[0.2em] uppercase mb-3 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>End-to-End Delivery Architecture</span>
          </div>
          
          <h1 className="text-[64px] font-extrabold font-heading tracking-tight text-white leading-none">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Works</span>
          </h1>

          <p className="mt-3.5 text-[21px] text-slate-300 font-medium tracking-wide">
            From first call to productive developer — <span className="text-amber-400 font-semibold underline decoration-amber-500/40 underline-offset-4">in under 2 weeks</span>.
          </p>
        </motion.div>

        {/* 3D Beam / Pipeline Conduit connecting the 4 Stage Portals */}
        <div className="absolute left-[160px] right-[160px] top-[395px] z-10 pointer-events-none">
          {/* Main luminous track */}
          <div className="relative w-full h-[6px] bg-gradient-to-r from-amber-500/40 via-sky-500/40 to-purple-500/40 rounded-full shadow-[0_0_24px_rgba(245,158,11,0.4)]">
            {/* Animated Laser Pulse traveling continuously across */}
            <motion.div
              className="absolute top-[-3px] h-[12px] w-[160px] rounded-full bg-gradient-to-r from-transparent via-amber-300 to-white shadow-[0_0_28px_#f59e0b,0_0_50px_#f59e0b]"
              animate={{
                left: ["-5%", "105%"],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          {/* Milestone markers along the conduit */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-[140px]">
            {steps.map((s, i) => (
              <div 
                key={i} 
                className="w-3.5 h-3.5 rounded-full shadow-[0_0_14px_currentColor]"
                style={{ backgroundColor: s.accent, color: s.accent }}
              />
            ))}
          </div>
        </div>

        {/* The 4 3D Isometric Gateways / Elevated Stage Pedestals */}
        <div 
          className="absolute left-[80px] right-[80px] top-[240px] bottom-[110px] grid grid-cols-4 gap-6 z-20"
          style={{ transformStyle: "preserve-3d" }}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isHovered = activeStep === idx;
            const hasHoverState = activeStep !== null;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 70, rotateX: 12 }}
                animate={{ 
                  opacity: hasHoverState ? (isHovered ? 1 : 0.7) : 1, 
                  y: isHovered ? -14 : 0,
                  rotateX: isHovered ? 0 : 5,
                  scale: isHovered ? 1.03 : 1
                }}
                transition={{
                  delay: 0.25 + idx * 0.14,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1]
                }}
                onMouseEnter={() => handleStepHover(idx)}
                onMouseLeave={() => handleStepHover(null)}
                className="relative group cursor-pointer"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* 3D Pedestal Base Shadow Projection */}
                <div 
                  className="absolute -bottom-8 left-6 right-6 h-12 rounded-full blur-xl transition-all duration-500 opacity-60 pointer-events-none"
                  style={{
                    backgroundColor: isHovered ? step.accent : "rgba(0,0,0,0.8)",
                    transform: isHovered ? "scale(1.2)" : "scale(1)"
                  }}
                />

                {/* 3D Glass Gateway Card */}
                <div 
                  className={`relative h-full flex flex-col rounded-2xl p-7 transition-all duration-500 backdrop-blur-xl overflow-hidden border ${
                    isHovered 
                      ? "bg-gradient-to-b from-white/[0.12] via-slate-900/90 to-black/95 shadow-[0_24px_50px_rgba(0,0,0,0.8)]" 
                      : "bg-gradient-to-b from-white/[0.05] via-[#0f1118]/85 to-[#090b10]/95 shadow-[0_16px_36px_rgba(0,0,0,0.6)]"
                  }`}
                  style={{
                    borderColor: isHovered ? step.accent : step.accentBorder,
                    boxShadow: isHovered ? `0 0 35px ${step.glowColor}, inset 0 1px 1px rgba(255,255,255,0.2)` : `inset 0 1px 0 rgba(255,255,255,0.06)`,
                    transform: "translateZ(30px)"
                  }}
                >
                  {/* Top Glowing Edge Accent Line */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-[3px] transition-all duration-500"
                    style={{
                      background: isHovered 
                        ? `linear-gradient(90deg, transparent, ${step.accent}, transparent)` 
                        : `linear-gradient(90deg, transparent, ${step.accent}88, transparent)`
                    }}
                  />

                  {/* Stage Number & Badge Bar */}
                  <div className="flex items-center justify-between mb-4">
                    <span 
                      className="text-[12px] font-black tracking-[0.2em] uppercase font-mono px-2.5 py-0.5 rounded"
                      style={{ 
                        color: step.accent,
                        backgroundColor: `${step.accent}15`,
                        border: `1px solid ${step.accent}40`
                      }}
                    >
                      {step.num}
                    </span>

                    <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/[0.08]">
                      {step.badge}
                    </span>
                  </div>

                  {/* 3D Floating Icon Reactor Core */}
                  <div className="relative my-2 flex items-center justify-center">
                    {/* Concentric Pulsing Orbit Ring */}
                    <motion.div 
                      className="absolute w-[86px] h-[86px] rounded-full border border-dashed transition-all duration-700 pointer-events-none"
                      style={{ 
                        borderColor: isHovered ? step.accent : "rgba(255,255,255,0.12)",
                        transform: isHovered ? "rotate(180deg) scale(1.15)" : "rotate(0deg) scale(1)"
                      }}
                    />

                    {/* Central Icon Disc with 3D Depth */}
                    <div 
                      className="relative z-10 flex h-[74px] w-[74px] items-center justify-center rounded-2xl transition-all duration-500 shadow-xl"
                      style={{
                        backgroundColor: isHovered ? `${step.accent}25` : "#141721",
                        border: `2px solid ${isHovered ? step.accent : step.accentBorder}`,
                        boxShadow: isHovered ? `0 0 28px ${step.glowColor}` : "0 4px 16px rgba(0,0,0,0.5)"
                      }}
                    >
                      <Icon 
                        className="w-8 h-8 transition-transform duration-300" 
                        style={{ 
                          color: step.accent,
                          transform: isHovered ? "scale(1.15)" : "scale(1)"
                        }} 
                      />
                    </div>
                  </div>

                  {/* Step Title & Subline */}
                  <div className="mt-4 text-center">
                    <h3 className="text-[25px] font-bold font-heading text-white tracking-tight leading-snug">
                      {step.title}
                    </h3>
                    <div 
                      className="mt-1 text-[13px] font-semibold tracking-wide"
                      style={{ color: step.accent }}
                    >
                      {step.metric}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-[14.5px] text-slate-300 leading-relaxed text-center flex-grow">
                    {step.desc}
                  </p>

                  {/* Mini Architectural Specifications (The Creative 3D Details) */}
                  <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex flex-col gap-1.5">
                    {step.specList.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-[12px] text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: step.accent }} />
                        <span className="truncate">{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Timeline Pill */}
                  <div className="mt-5 flex items-center justify-between pt-3 border-t border-white/[0.06]">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-[12px] font-mono tracking-wider uppercase text-slate-400">Timeline:</span>
                    </div>

                    <div 
                      className="px-3 py-1 rounded-full text-[13px] font-bold tracking-wide flex items-center gap-1.5 shadow-sm"
                      style={{
                        backgroundColor: isHovered ? `${step.accent}25` : `${step.accent}15`,
                        color: step.accent,
                        border: `1px solid ${step.accent}50`
                      }}
                    >
                      <span>{step.time}</span>
                    </div>
                  </div>

                  {/* Corner Accent Graphic */}
                  <div 
                    className="absolute bottom-2 right-2 w-2 h-2 rounded-full opacity-60"
                    style={{ backgroundColor: step.accent }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Status Guarantee Anchor */}
        <motion.div 
          {...fadeUp(0.6)}
          className="absolute bottom-[44px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-6 py-2 rounded-full bg-[#12141c]/95 border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.8)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-[13.5px]">
            <Zap className="w-4 h-4 fill-amber-400 text-amber-400 animate-bounce" />
            <span>Riseup Speed SLA:</span>
          </div>
          <span className="text-[13.5px] text-slate-300">
            Dedicated team ready to ship code within <strong className="text-white font-bold underline decoration-amber-400">14 calendar days</strong> or full refund of upfront fees.
          </span>
        </motion.div>

        {/* Ambient Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
      </div>
    </ScaledSlide>
  );
};
