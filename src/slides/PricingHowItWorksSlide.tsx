import React, { useState } from "react";
import { motion } from "framer-motion";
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
  ShieldAlert,
  Terminal,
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
      badge: "ALIGNMENT",
      icon: MessageSquare,
      title: "Discovery Call",
      desc: "Share your requirements, tech stack, and team culture. We'll recommend the right tier.",
      time: "Day 1",
      accent: "#f59e0b", // Amber
      accentBorder: "rgba(245, 158, 11, 0.45)",
      glowColor: "rgba(245, 158, 11, 0.28)",
      metric: "15-Min Scope Audit",
      visualType: "discovery",
      specList: [
        "Tech Stack & Architecture Audit",
        "Timezone & Culture Alignment",
        "Immediate Developer Tier Matching"
      ],
    },
    {
      num: "STAGE 02",
      badge: "SELECTION",
      icon: UserCheck,
      title: "7-Stage Vetting",
      desc: "We present candidates who passed our 7-stage assessment. You interview & select.",
      time: "7 to 21 days",
      accent: "#10b981", // Emerald
      accentBorder: "rgba(16, 185, 129, 0.45)",
      glowColor: "rgba(16, 185, 129, 0.28)",
      metric: "Top 5% Acceptance Rate",
      visualType: "vetting",
      specList: [
        "Live System Design Pass",
        "Rigorous Blind Code Review",
        "Senior Peer Interview Approval"
      ],
    },
    {
      num: "STAGE 03",
      badge: "DEPLOYMENT",
      icon: Rocket,
      title: "Onboarding",
      desc: "Your new team member joins your tools, attends standups, and starts contributing.",
      time: "Day 6–14",
      accent: "#0ea5e9", // Sky Blue
      accentBorder: "rgba(14, 165, 233, 0.45)",
      glowColor: "rgba(14, 165, 233, 0.28)",
      metric: "Direct Tool Integration",
      visualType: "onboarding",
      specList: [
        "Instant Slack, GitHub & Jira Setup",
        "First Production PR in Week 1",
        "Daily Standup & Sprint Sync"
      ],
    },
    {
      num: "STAGE 04",
      badge: "MONITORING",
      icon: HeartHandshake,
      title: "Ongoing Support",
      desc: "Continuous performance monitoring, monthly check-ins, and scaling as needed.",
      time: "Ongoing",
      accent: "#a855f7", // Purple
      accentBorder: "rgba(168, 85, 247, 0.45)",
      glowColor: "rgba(168, 85, 247, 0.28)",
      metric: "Zero-Risk Retention",
      visualType: "support",
      specList: [
        "Monthly Code Quality Audits",
        "Free & Fast Talent Replacement",
        "Elastic Team Scaling on Demand"
      ],
    },
  ];

  const handleStepHover = (idx: number | null) => {
    setActiveStep(idx);
    if (idx !== null) {
      presentationSound.play("hoverNode");
    }
  };

  // Dedicated graphic UI widget for each stage
  const renderStageWidget = (type: string, accent: string, isHovered: boolean) => {
    switch (type) {
      case "discovery":
        return (
          <div className="w-full bg-[#0d0f18]/90 rounded-xl p-3 border border-white/10 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                <Calendar className="w-3.5 h-3.5" /> Discovery Session
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">15 MIN</span>
            </div>
            {/* Tech Stack Mini Tags */}
            <div className="flex flex-wrap gap-1.5 mt-0.5">
              {["React", "Node.js", "Python", "AWS", "Go"].map((tech) => (
                <span 
                  key={tech} 
                  className="px-2 py-0.5 text-[10px] font-mono font-medium rounded bg-white/[0.05] border border-white/10 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        );

      case "vetting":
        return (
          <div className="w-full bg-[#0d0f18]/90 rounded-xl p-3 border border-white/10 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Filter className="w-3.5 h-3.5" /> 7-Gate Funnel
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-black text-[10.5px]">
                TOP 5% ONLY
              </span>
            </div>
            {/* 7 Interactive Stage Dots */}
            <div className="grid grid-cols-7 gap-1 mt-0.5">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <div 
                  key={num}
                  className={`h-5 rounded flex items-center justify-center text-[9px] font-mono font-bold transition-all ${
                    num <= 6 
                      ? "bg-emerald-500/25 text-emerald-300 border border-emerald-500/40" 
                      : "bg-emerald-500 text-slate-950 font-black shadow-[0_0_8px_#10b981]"
                  }`}
                  title={`Stage ${num}`}
                >
                  {num}
                </div>
              ))}
            </div>
          </div>
        );

      case "onboarding":
        return (
          <div className="w-full bg-[#0d0f18]/90 rounded-xl p-3 border border-white/10 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-sky-400 font-semibold">
                <GitPullRequest className="w-3.5 h-3.5" /> Sprint Integration
              </span>
              <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold text-[10px]">
                DAY 1 SYNC
              </span>
            </div>
            {/* Connected Tool Pills */}
            <div className="grid grid-cols-3 gap-1.5 mt-0.5 text-center">
              {[
                { name: "Slack", color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
                { name: "GitHub", color: "text-slate-200 bg-white/10 border-white/20" },
                { name: "Jira", color: "text-sky-400 bg-sky-500/10 border-sky-500/20" },
              ].map((tool) => (
                <div 
                  key={tool.name}
                  className={`py-1 text-[10px] font-mono font-semibold rounded border ${tool.color}`}
                >
                  {tool.name}
                </div>
              ))}
            </div>
          </div>
        );

      case "support":
        return (
          <div className="w-full bg-[#0d0f18]/90 rounded-xl p-3 border border-white/10 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="flex items-center gap-1.5 text-purple-400 font-semibold">
                <Activity className="w-3.5 h-3.5" /> Live Team Health
              </span>
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                99.8% VELOCITY
              </span>
            </div>
            {/* Live Uptime & Review Metric */}
            <div className="flex items-center justify-between mt-0.5 px-2 py-1 bg-white/[0.04] rounded border border-white/5 text-[10.5px] font-mono text-slate-300">
              <span>Monthly Health Audit</span>
              <span className="text-purple-300 font-bold">100% Guaranteed</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <ScaledSlide>
      <div 
        className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center select-none"
        style={{ perspective: "1500px" }}
      >
        <SlideHeader />

        {/* Dynamic Dark Cyber Background */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 25%, rgba(245, 158, 11, 0.1) 0%, transparent 55%), linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />

        {/* 3D Horizon Floor Plane with Perspective Grid */}
        <div 
          className="absolute left-[-20%] right-[-20%] bottom-[-180px] h-[580px] z-[2] pointer-events-none opacity-35"
          style={{
            transform: "rotateX(78deg)",
            transformOrigin: "bottom center",
            backgroundImage: "linear-gradient(rgba(245, 158, 11, 0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 158, 11, 0.18) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to top, rgba(0,0,0,1) 15%, rgba(0,0,0,0) 85%)",
            WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,1) 15%, rgba(0,0,0,0) 85%)"
          }}
        />

        {/* Ambient Overhead Glow */}
        <div className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[1000px] h-[220px] bg-gradient-to-r from-amber-500/10 via-amber-400/20 to-purple-500/10 blur-[100px] rounded-full pointer-events-none z-[2]" />

        {/* Slide Header Section */}
        <motion.div 
          {...fadeUp(0)} 
          className="absolute left-0 right-0 top-[75px] z-20 flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[12.5px] font-bold tracking-[0.22em] uppercase mb-2.5 shadow-[0_0_24px_rgba(245,158,11,0.25)]">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>End-to-End Delivery Architecture</span>
          </div>
          
          <h1 className="text-[62px] font-extrabold font-heading tracking-tight text-white leading-none">
            How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Works</span>
          </h1>

          <p className="mt-3 text-[20px] text-slate-300 font-medium tracking-wide">
            From first call to productive developer — <span className="text-amber-400 font-semibold underline decoration-amber-500/40 underline-offset-4">in under 2 weeks</span>.
          </p>
        </motion.div>

        {/* Active Laser Conduit - Positioned higher with connector ports into each card */}
        <div className="absolute left-[130px] right-[130px] top-[345px] z-10 pointer-events-none">
          {/* Main glowing laser track */}
          <div className="relative w-full h-[5px] bg-gradient-to-r from-amber-500/50 via-sky-500/50 to-purple-500/50 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.5)]">
            {/* Continuously traveling high-intensity pulse */}
            <motion.div
              className="absolute top-[-4px] h-[13px] w-[180px] rounded-full bg-gradient-to-r from-transparent via-amber-300 to-white shadow-[0_0_30px_#f59e0b,0_0_55px_#f59e0b]"
              animate={{
                left: ["-8%", "108%"],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </div>

          {/* 4 Illuminated Conduit Coupling Ports */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-[150px]">
            {steps.map((s, i) => (
              <div 
                key={i} 
                className="w-4 h-4 rounded-full ring-4 ring-black/80 flex items-center justify-center shadow-[0_0_16px_currentColor]"
                style={{ backgroundColor: s.accent, color: s.accent }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
            ))}
          </div>
        </div>

        {/* 4 Balanced 3D Isometric Gateways */}
        <div 
          className="absolute left-[70px] right-[70px] top-[230px] bottom-[115px] grid grid-cols-4 gap-6 z-20"
          style={{ transformStyle: "preserve-3d" }}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isHovered = activeStep === idx;
            const hasHoverState = activeStep !== null;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 60, rotateX: 10 }}
                animate={{ 
                  opacity: hasHoverState ? (isHovered ? 1 : 0.65) : 1, 
                  y: isHovered ? -16 : 0,
                  rotateX: isHovered ? 0 : 4,
                  scale: isHovered ? 1.03 : 1
                }}
                transition={{
                  delay: 0.2 + idx * 0.12,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1]
                }}
                onMouseEnter={() => handleStepHover(idx)}
                onMouseLeave={() => handleStepHover(null)}
                className="relative group cursor-pointer h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* 3D Pedestal Floor Glow Projection */}
                <div 
                  className="absolute -bottom-6 left-4 right-4 h-10 rounded-full blur-xl transition-all duration-500 opacity-70 pointer-events-none"
                  style={{
                    backgroundColor: isHovered ? step.accent : "rgba(0,0,0,0.85)",
                    transform: isHovered ? "scale(1.2)" : "scale(0.95)"
                  }}
                />

                {/* Glass Portal Card */}
                <div 
                  className={`relative h-full flex flex-col justify-between rounded-2xl p-6 transition-all duration-500 backdrop-blur-2xl overflow-hidden border ${
                    isHovered 
                      ? "bg-gradient-to-b from-white/[0.14] via-slate-900/95 to-black/98 shadow-[0_26px_60px_rgba(0,0,0,0.9)]" 
                      : "bg-gradient-to-b from-white/[0.06] via-[#10121a]/90 to-[#0a0c12]/98 shadow-[0_18px_40px_rgba(0,0,0,0.7)]"
                  }`}
                  style={{
                    borderColor: isHovered ? step.accent : step.accentBorder,
                    boxShadow: isHovered 
                      ? `0 0 35px ${step.glowColor}, inset 0 1px 1px rgba(255,255,255,0.25)` 
                      : `inset 0 1px 0 rgba(255,255,255,0.08)`,
                    transform: "translateZ(30px)"
                  }}
                >
                  {/* Top Glowing Edge Accent Line */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-[3px] transition-all duration-500"
                    style={{
                      background: isHovered 
                        ? `linear-gradient(90deg, transparent, ${step.accent}, transparent)` 
                        : `linear-gradient(90deg, transparent, ${step.accent}99, transparent)`
                    }}
                  />

                  {/* Header: Stage Number & Badge */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span 
                        className="text-[11.5px] font-black tracking-[0.2em] uppercase font-mono px-2.5 py-0.5 rounded"
                        style={{ 
                          color: step.accent,
                          backgroundColor: `${step.accent}18`,
                          border: `1px solid ${step.accent}50`
                        }}
                      >
                        {step.num}
                      </span>

                      <span className="text-[10.5px] font-bold tracking-wider text-slate-400 uppercase bg-white/[0.04] px-2.5 py-0.5 rounded-full border border-white/[0.08]">
                        {step.badge}
                      </span>
                    </div>

                    {/* 3D Floating Reactor Icon */}
                    <div className="relative my-2 flex items-center justify-center">
                      {/* Concentric Rotating Dash Ring */}
                      <motion.div 
                        className="absolute w-[80px] h-[80px] rounded-full border border-dashed transition-all duration-700 pointer-events-none"
                        style={{ 
                          borderColor: isHovered ? step.accent : "rgba(255,255,255,0.15)",
                          transform: isHovered ? "rotate(180deg) scale(1.15)" : "rotate(0deg) scale(1)"
                        }}
                      />

                      {/* Disc Reactor Body */}
                      <div 
                        className="relative z-10 flex h-[66px] w-[66px] items-center justify-center rounded-2xl transition-all duration-500 shadow-xl"
                        style={{
                          backgroundColor: isHovered ? `${step.accent}30` : "#141722",
                          border: `2px solid ${isHovered ? step.accent : step.accentBorder}`,
                          boxShadow: isHovered ? `0 0 28px ${step.glowColor}` : "0 4px 18px rgba(0,0,0,0.6)"
                        }}
                      >
                        <Icon 
                          className="w-7 h-7 transition-transform duration-300" 
                          style={{ 
                            color: step.accent,
                            transform: isHovered ? "scale(1.15)" : "scale(1)"
                          }} 
                        />
                      </div>
                    </div>

                    {/* Stage Title & Metric */}
                    <div className="mt-2 text-center">
                      <h3 className="text-[23px] font-bold font-heading text-white tracking-tight leading-snug">
                        {step.title}
                      </h3>
                      <div 
                        className="mt-0.5 text-[12.5px] font-semibold tracking-wide"
                        style={{ color: step.accent }}
                      >
                        {step.metric}
                      </div>
                    </div>

                    {/* Description Paragraph */}
                    <p className="mt-2.5 text-[13.5px] text-slate-300 leading-snug text-center">
                      {step.desc}
                    </p>
                  </div>

                  {/* Middle Custom Graphic Widget (Eliminates dead space) */}
                  <div className="my-2.5">
                    {renderStageWidget(step.visualType, step.accent, isHovered)}
                  </div>

                  {/* Bottom Deliverables & Timeline */}
                  <div>
                    {/* Deliverables Checklist */}
                    <div className="pt-2.5 border-t border-white/[0.08] flex flex-col gap-1">
                      {step.specList.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2 text-[11.5px] text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: step.accent }} />
                          <span className="truncate">{spec}</span>
                        </div>
                      ))}
                    </div>

                    {/* Timeline Footer Tag */}
                    <div className="mt-3.5 flex items-center justify-between pt-2.5 border-t border-white/[0.06]">
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400">Timeline:</span>
                      </div>

                      <div 
                        className="px-3 py-1 rounded-full text-[12px] font-bold tracking-wide flex items-center gap-1 shadow-sm"
                        style={{
                          backgroundColor: isHovered ? `${step.accent}30` : `${step.accent}18`,
                          color: step.accent,
                          border: `1px solid ${step.accent}55`
                        }}
                      >
                        <span>{step.time}</span>
                      </div>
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
