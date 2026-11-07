import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Shield, MessageSquare, Zap, Users, RefreshCw, CheckCircle2, ChevronRight, Eye } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { presentationEase } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";

interface WhatsIncludedSlideProps {
  onNavigate?: (index: number) => void;
}

export const WhatsIncludedSlide: React.FC<WhatsIncludedSlideProps> = () => {
  const cards = [
    {
      num: "01",
      icon: Clock,
      title: "160 hrs/month",
      desc: "Guaranteed dedicated hours — full-time commitment to your project.",
      highlight: "Full-Time Dedicated",
      accentColor: "#F59E0B", // Warm Amber
      bgGradient: "from-[#FFFBEB] via-[#FFFFFF] to-[#FEF3C7]",
      badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
      iconBg: "bg-amber-500/15 border-amber-400 text-amber-600",
      accentBorder: "border-amber-400/80 shadow-[0_20px_60px_rgba(245,158,11,0.25)]",
    },
    {
      num: "02",
      icon: Shield,
      title: "7-Stage Vetting",
      desc: "Technical tests, live coding, English fluency, culture fit, and 4 more stages — only top 5% pass.",
      highlight: "Top 5% Elite Pass Rate",
      accentColor: "#10B981", // Emerald
      bgGradient: "from-[#ECFDF5] via-[#FFFFFF] to-[#D1FAE5]",
      badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
      iconBg: "bg-emerald-500/15 border-emerald-400 text-emerald-600",
      accentBorder: "border-emerald-400/80 shadow-[0_20px_60px_rgba(16,185,129,0.25)]",
    },
    {
      num: "03",
      icon: MessageSquare,
      title: "Direct Communication",
      desc: "Slack, Teams, or your preferred tool — no middlemen, no delays.",
      highlight: "Direct in your Slack",
      accentColor: "#0284C7", // Cyan / Sky
      bgGradient: "from-[#F0F9FF] via-[#FFFFFF] to-[#E0F2FE]",
      badgeBg: "bg-sky-100 text-sky-900 border-sky-300",
      iconBg: "bg-sky-500/15 border-sky-400 text-sky-600",
      accentBorder: "border-sky-400/80 shadow-[0_20px_60px_rgba(2,132,199,0.25)]",
    },
    {
      num: "04",
      icon: Zap,
      title: "Hire in 20 Minutes",
      desc: "Pre-vetted bench talent ready to start immediately. Niche roles filled within 30 days.",
      highlight: "Zero Recruiter Lag",
      accentColor: "#8B5CF6", // Purple / Violet
      bgGradient: "from-[#F5F3FF] via-[#FFFFFF] to-[#EDE9FE]",
      badgeBg: "bg-purple-100 text-purple-900 border-purple-300",
      iconBg: "bg-purple-500/15 border-purple-400 text-purple-600",
      accentBorder: "border-purple-400/80 shadow-[0_20px_60px_rgba(139,92,246,0.25)]",
    },
    {
      num: "05",
      icon: Users,
      title: "Flexible Scaling",
      desc: "Add or reduce team members as your project evolves. No lock-in.",
      highlight: "Instant Elastic Scale",
      accentColor: "#EC4899", // Rose / Pink
      bgGradient: "from-[#FDF2F8] via-[#FFFFFF] to-[#FCE7F3]",
      badgeBg: "bg-pink-100 text-pink-900 border-pink-300",
      iconBg: "bg-pink-500/15 border-pink-400 text-pink-600",
      accentBorder: "border-pink-400/80 shadow-[0_20px_60px_rgba(236,72,153,0.25)]",
    },
    {
      num: "06",
      icon: RefreshCw,
      title: "Free Replacement",
      desc: "Not satisfied? We'll replace the developer at no extra cost.",
      highlight: "100% Risk Protected",
      accentColor: "#F97316", // Coral Orange
      bgGradient: "from-[#FFF7ED] via-[#FFFFFF] to-[#FFEDD5]",
      badgeBg: "bg-orange-100 text-orange-900 border-orange-300",
      iconBg: "bg-orange-500/15 border-orange-400 text-orange-600",
      accentBorder: "border-orange-400/80 shadow-[0_20px_60px_rgba(249,115,22,0.25)]",
    },
  ];

  // Stage: 0 to 5 = spotlighting individual cards (0=160 hrs, 1=7-stage vetting, ..., 5=free replacement)
  // Stage: 6 = Grand finale with all 6 cards docked in full 3x2 grid view!
  const [stage, setStage] = useState<number>(0);
  const [isGridMode, setIsGridMode] = useState<boolean>(false);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Play pendulum signboard entry sound on slide mount
  useEffect(() => {
    const timer = setTimeout(() => {
      presentationSound.play("pendulumDrop");
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  // Spotlight card sound triggers:
  // When switching cards, play cardSlideSnap sound; when transitioning to grid finale, play counterSwell resolution chord!
  useEffect(() => {
    if (stage < 6 && !isGridMode) {
      presentationSound.play("cardSlideSnap", stage);
    } else if (stage === 6 || isGridMode) {
      presentationSound.play("counterSwell");
    }
  }, [stage, isGridMode]);

  // Automated progression:
  // Each card displays in center for ~1.7s before gliding out to the left
  // until card 6 finishes, then seamlessly switches to the 3x2 grid!
  useEffect(() => {
    if (isGridMode || stage >= 6) return;

    autoPlayTimerRef.current = setTimeout(() => {
      presentationSound.play("cardWhooshOut", stage);
      setStage((prev) => {
        if (prev >= 5) {
          setIsGridMode(true);
          return 6;
        }
        return prev + 1;
      });
    }, 1700);

    return () => {
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    };
  }, [stage, isGridMode]);

  // Slide navigation gate integration:
  // Presenter tapping Next or Spacebar can advance card-by-card or advance to the grand finale grid!
  useEffect(() => {
    const tooltipText = isGridMode
      ? "Continue to next slide"
      : `Guarantee ${stage + 1} of 6 (or Skip to Grid)`;

    window.__slideNavigationGate = {
      trigger: () => {
        if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
        if (!isGridMode && stage < 5) {
          presentationSound.play("cardWhooshOut", stage);
          setStage((s) => s + 1);
          return true; // consumed gate step
        }
        if (!isGridMode && stage === 5) {
          setIsGridMode(true);
          setStage(6);
          return true; // consumed gate step to reveal grid
        }
        return false; // let presentation engine advance to next slide
      },
      tooltip: tooltipText,
      step: stage + 1,
      totalSteps: 7,
    };

    return () => {
      delete window.__slideNavigationGate;
    };
  }, [stage, isGridMode]);

  const handleSkipToGrid = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    setIsGridMode(true);
    setStage(6);
  };

  const currentHeroCard = cards[Math.min(stage, 5)];
  const HeroIcon = currentHeroCard?.icon;

  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center select-none">
        <SlideHeader />

        {/* Ambient subtle backdrops */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] rounded-full bg-pres-accent/[0.04] blur-[190px] pointer-events-none" />

        {/* PENDULUM SIGNBOARD: Suspended on dual cables with damped harmonic swing */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none">
          {/* Dual steel / amber hanging wires */}
          <div className="flex justify-between w-[380px] h-[55px]">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="origin-top w-[2px] h-full bg-gradient-to-b from-white/40 via-amber-400/60 to-amber-400"
            />
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="origin-top w-[2px] h-full bg-gradient-to-b from-white/40 via-amber-400/60 to-amber-400"
            />
          </div>

          {/* Swinging Signboard Container: Damped oscillation */}
          <motion.div
            initial={{ y: -80, rotate: -14, opacity: 0 }}
            animate={{
              y: 0,
              rotate: [0, 10, -7, 4, -2, 0],
              opacity: 1,
            }}
            transition={{
              y: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
              rotate: { duration: 2.8, ease: "easeOut", delay: 0.15 },
              opacity: { duration: 0.35 },
            }}
            style={{ transformOrigin: "top center" }}
            className="relative px-12 py-4 rounded-3xl bg-[#0d0e15]/95 border-2 border-amber-400/50 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_25px_rgba(255,173,1,0.15)] flex flex-col items-center"
          >
            {/* Hanging mounting brackets */}
            <div className="absolute -top-3 left-[48px] w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow-md" />
            <div className="absolute -top-3 right-[48px] w-4 h-4 rounded-full bg-amber-400 border-2 border-white shadow-md" />

            <h1 className="font-heading text-[52px] font-extrabold tracking-tight text-white leading-none text-center">
              What's <span className="text-pres-accent">Included</span>
            </h1>
            <p className="text-[17px] text-pres-text-muted font-normal mt-1 text-center">
              Every plan comes with these guarantees — no extra charges.
            </p>
          </motion.div>
        </div>

        {/* View All / Skip Pill (Positioned cleanly at bottom right with plenty of breathing room) */}
        {!isGridMode && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            type="button"
            onClick={handleSkipToGrid}
            className="absolute bottom-[44px] right-[80px] z-30 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0d0e15]/90 border border-white/20 text-white/80 hover:text-white hover:border-pres-accent/60 hover:bg-pres-accent/15 transition-all shadow-lg text-[14px] font-bold tracking-wide"
          >
            <Eye className="w-4 h-4 text-pres-accent" />
            <span>Show All 6 Guarantees</span>
            <ChevronRight className="w-4 h-4 text-white/50" />
          </motion.button>
        )}

        {/* MAIN STAGE CONTENT */}
        <div className="relative z-10 w-full px-[100px] pt-[150px] flex flex-col items-center justify-center min-h-[750px]">
          
          {/* MODE 1: Individual Center Spotlight Carousel */}
          {!isGridMode && (
            <div className="relative w-full max-w-[760px] h-[460px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage}
                  initial={{ x: 650, opacity: 0, scale: 0.88, rotate: 4 }}
                  animate={{ x: 0, opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ x: -650, opacity: 0, scale: 0.88, rotate: -4 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`w-[680px] p-10 rounded-[32px] bg-gradient-to-br ${currentHeroCard.bgGradient} border-2 ${currentHeroCard.accentBorder} flex flex-col justify-between`}
                >
                  <div>
                    {/* Top Header: Badge, Step Number & Hero Icon */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center shadow-md ${currentHeroCard.iconBg}`}>
                          {HeroIcon && <HeroIcon className="w-8 h-8 stroke-[2.4]" />}
                        </div>
                        <div>
                          <span
                            className="font-mono text-[13px] font-black uppercase tracking-[0.2em]"
                            style={{ color: currentHeroCard.accentColor }}
                          >
                            GUARANTEE {currentHeroCard.num} OF 06
                          </span>
                          <div className="text-[14px] text-gray-500 font-bold">
                            Institutional SLA Standard
                          </div>
                        </div>
                      </div>

                      <div className={`px-4 py-1.5 rounded-full border font-black text-[13px] tracking-wide uppercase shadow-sm ${currentHeroCard.badgeBg}`}>
                        {currentHeroCard.highlight}
                      </div>
                    </div>

                    {/* Card Title */}
                    <h2 className="text-[44px] font-black font-heading text-slate-900 mb-4 leading-tight tracking-tight">
                      {currentHeroCard.title}
                    </h2>

                    {/* Card Description */}
                    <p className="text-[22px] text-slate-700 leading-relaxed font-semibold">
                      {currentHeroCard.desc}
                    </p>
                  </div>

                  {/* Progress Indicator dots at bottom of card */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-200 mt-6">
                    <div className="flex items-center gap-2">
                      {cards.map((c, i) => (
                        <div
                          key={i}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            i === stage
                              ? "w-8 shadow-sm"
                              : i < stage
                              ? "w-2.5 bg-slate-400"
                              : "w-2.5 bg-slate-200"
                          }`}
                          style={i === stage ? { backgroundColor: currentHeroCard.accentColor } : {}}
                        />
                      ))}
                    </div>

                    <span className="text-[13px] font-mono text-slate-400 font-bold">
                      CLICK / SPACE TO STEP
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* MODE 2: Grand Finale — Full 3×2 Grid Layout */}
          {isGridMode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: presentationEase }}
              className="w-full flex flex-col items-center"
            >
              <div className="grid grid-cols-3 gap-6 w-full mb-8">
                {cards.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 30, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        delay: idx * 0.08,
                        duration: 0.45,
                        type: "spring",
                        stiffness: 220,
                        damping: 20,
                      }}
                      whileHover={{
                        boxShadow: "0 20px 40px -4px rgba(0,0,0,0.95), 0 0 25px rgba(255,173,1,0.18)",
                        borderColor: "#ffffff",
                      }}
                      className="bg-[#0f1015]/95 border-2 border-white/10 rounded-3xl p-8 flex flex-col justify-start min-h-[220px] shadow-xl transition-all duration-300 group cursor-default"
                    >
                      {/* Icon Node in golden outline box */}
                      <div className="w-12 h-12 rounded-xl bg-pres-accent/10 border border-pres-accent/30 flex items-center justify-center text-pres-accent mb-6 group-hover:border-pres-accent group-hover:bg-pres-accent/20 transition-all shrink-0">
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </div>

                      <h3 className="text-[25px] font-bold font-heading text-white mb-2 leading-snug tracking-tight">
                        {item.title}
                      </h3>

                      <p className="text-[17px] text-white/70 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom Guarantee Banner */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                className="flex items-center justify-center gap-3 px-6 py-2 rounded-full bg-black/60 border border-white/15 text-white/80 text-[18px]"
              >
                <CheckCircle2 className="w-5 h-5 text-pres-accent shrink-0" />
                <span>14-day trial with money-back guarantee (conditions apply).</span>
              </motion.div>
            </motion.div>
          )}

        </div>

        {/* Bottom subtle accent hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};

export default WhatsIncludedSlide;
