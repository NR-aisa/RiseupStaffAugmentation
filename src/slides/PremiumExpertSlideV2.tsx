import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Gift, Clock, DollarSign, Sparkles, CheckCircle2 } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import alimImg from "@/assets/alim-updated.webp";
import { fadeUp, staggerDelay } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";

interface PremiumExpertSlideV2Props {
  onNavigate?: (index: number) => void;
}

const STAT_CARDS = [
  {
    icon: Clock,
    title: "Dedicated Hours",
    value: "2–4 hrs/week",
    sub: "Varies by tier",
    highlight: false,
  },
  {
    icon: DollarSign,
    title: "Market Rate",
    value: "$625/hr",
    sub: "Standard enterprise CTO rate",
    highlight: false,
  },
  {
    icon: Gift,
    title: "Monthly Value",
    value: "Up to $10K",
    sub: "Included BONUS with your tier",
    highlight: true,
  },
];

const TIER_BONUSES = [
  {
    tier: "Tier 1 — Starter",
    pay: "$1,900/mo",
    bonus: "$5,000/mo FREE",
    hours: "2 hrs/wk",
    tag: "2 months only",
    highlight: false,
  },
  {
    tier: "Tier 2 — Growth",
    pay: "$4,299/mo",
    bonus: "$5,000/mo FREE",
    hours: "2 hrs/wk",
    tag: null,
    highlight: false,
  },
  {
    tier: "Tier 3.A — Skilled",
    pay: "$6,800/mo",
    bonus: "$7,500/mo FREE",
    hours: "3 hrs/wk",
    tag: null,
    highlight: false,
  },
  {
    tier: "Tier 3.B — Leadership",
    pay: "$7,500/mo",
    bonus: "$10,000/mo FREE",
    hours: "4 hrs/wk",
    tag: null,
    highlight: true,
  },
];

export const PremiumExpertSlideV2: React.FC<PremiumExpertSlideV2Props> = () => {
  // Sequentially pop up the 4 bonus tier rows from bottom to top with relaxed, authoritative woosh sounds
  useEffect(() => {
    const timers: number[] = [];
    // 4 rows: from bottom to top (Tier 3.B at 0.8s, Tier 3.A at 1.5s, Tier 2 at 2.2s, Tier 1 at 2.9s)
    [0, 1, 2, 3].forEach((_, stepIdx) => {
      const delayMs = Math.round((0.8 + stepIdx * 0.7) * 1000);
      const timer = window.setTimeout(() => {
        presentationSound.play("nodeReveal", stepIdx);
      }, delayMs);
      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
  <ScaledSlide>
    <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
      <SlideHeader />
      
      {/* Ambient subtle warm gold illumination */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] rounded-full bg-pres-accent/[0.04] blur-[190px]" />

      <div className="relative z-10 w-full px-[80px] pt-[30px] flex flex-col justify-center">
        
        {/* Eyebrow Pill + Headline */}
        <div className="mb-6">
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pres-accent/15 border border-pres-accent/35 text-pres-accent text-[13px] font-bold tracking-widest uppercase mb-3"
          >
            <Gift className="w-4 h-4 fill-current" />
            <span>Bonus Value — Included With Every Tier</span>
          </motion.div>

          <motion.div {...fadeUp(0.08)} className="flex items-baseline justify-between">
            <h1 className="font-heading text-[54px] font-bold tracking-tight text-white leading-tight">
              Buy Any Tier, Get a{" "}
              <span className="relative inline-block px-3 py-0.5 ml-1 mr-1 rounded-xl bg-pres-accent text-pres-bg pres-dark-safe-accent font-extrabold shadow-[0_0_25px_rgba(255,173,1,0.35)]">
                $10K/mo Expert
              </span>{" "}
              Bonus
            </h1>
            <span className="text-[17px] text-pres-text-muted font-medium">
              You pay for execution. Architecture oversight is included at no extra cost.
            </span>
          </motion.div>
        </div>

        {/* Top Section: Alim Card (Left) + 3 Valuation Metric Cards (Right) */}
        <div className="flex gap-7 mb-6 items-stretch">
          
          {/* Alim Ul Karim Profile Card - Prominent, extra-large portrait photo */}
          <motion.div
            {...fadeUp(0.16)}
            className="w-[620px] shrink-0 p-6 rounded-3xl bg-pres-surface/90 border border-white/10 shadow-2xl flex items-center gap-7 hover:border-pres-accent/40 transition-colors"
          >
            <div className="w-[235px] h-[265px] rounded-2xl overflow-hidden shrink-0 border border-white/15 bg-black/60 shadow-lg">
              <img src={alimImg} alt="Alim Ul Karim" className="w-full h-full object-cover object-top scale-105" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-[13px] font-bold uppercase tracking-wider mb-2.5 w-fit">
                <Sparkles className="w-4 h-4 text-pres-accent" /> Included Chief Architect
              </div>
              <h2 className="font-heading text-[32px] font-bold text-white leading-tight mb-0.5">Alim Ul Karim</h2>
              <p className="text-[18px] font-semibold text-pres-accent mb-3.5">Chief Software Engineer · 20+ Yrs</p>
              <ul className="space-y-2 text-[16px] text-white/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-pres-accent shrink-0" />
                  <span>Architect for 10M+ user platforms</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-pres-accent shrink-0" />
                  <span>Personally vets and guides every dev</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* 3 Valuation Metric Cards */}
          <div className="flex-1 grid grid-cols-3 gap-5">
            {STAT_CARDS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.title}
                  {...fadeUp(staggerDelay(i, 0.22, 0.08))}
                  className={`p-6 rounded-3xl border flex flex-col justify-center transition-all ${
                    stat.highlight
                      ? "bg-gradient-to-b from-[#1c1810] via-pres-surface to-[#0e0e12] border-pres-accent/60 shadow-[0_0_35px_rgba(255,173,1,0.18)]"
                      : "bg-pres-surface/85 border-white/10 shadow-xl"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        stat.highlight
                          ? "bg-pres-accent text-pres-bg pres-dark-safe-accent shadow-sm"
                          : "bg-pres-accent/15 text-pres-accent"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[14px] font-bold uppercase tracking-wider text-pres-text-muted">
                      {stat.title}
                    </span>
                  </div>
                  <div
                    className={`font-heading text-[44px] font-black leading-none mb-2 ${
                      stat.highlight ? "text-pres-accent" : "text-white"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <p className="text-[15px] text-white/70 font-medium">{stat.sub}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Section: FREE Expert Bonus Tier Breakdown Table */}
        <motion.div
          {...fadeUp(0.38)}
          className="rounded-3xl bg-[#0b0c11]/95 border border-white/10 p-6 shadow-2xl backdrop-blur-xl"
        >
          {/* Table Header */}
          <div className="flex items-center justify-between pb-4 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-pres-accent/20 border border-pres-accent/40 flex items-center justify-center text-pres-accent text-[14px]">
                🎁
              </span>
              <div>
                <span className="font-heading text-[18px] font-bold uppercase tracking-wider text-white">
                  FREE Expert Bonus — Included With Every Tier
                </span>
                <p className="text-[13px] text-pres-text-muted">
                  Direct senior architecture guidance bundled automatically into your monthly cycle.
                </p>
              </div>
            </div>
            <span className="text-[13px] font-mono font-semibold uppercase tracking-wider text-pres-accent/90 bg-pres-accent/10 px-3 py-1 rounded-full border border-pres-accent/25">
              $0 Additional Invoice
            </span>
          </div>

          {/* Rows - Graphically pop up one after another from bottom to top with relaxed whoosh pacing */}
          <div className="space-y-2.5">
            {TIER_BONUSES.map((tb, idx) => {
              // Pop up from bottom to top: Tier 3.B (idx 3) pops first at 0.8s, up to Tier 1 (idx 0) at 2.9s
              const invertedIndex = (TIER_BONUSES.length - 1) - idx;
              const delay = 0.8 + invertedIndex * 0.7;
              return (
                <motion.div
                  key={tb.tier}
                  initial={{ opacity: 0, y: 40, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay,
                    duration: 0.65,
                    type: "spring",
                    stiffness: 180,
                    damping: 20,
                  }}
                  className={`flex items-center justify-between px-6 py-3.5 rounded-2xl border transition-all ${
                    tb.highlight
                      ? "bg-pres-accent/[0.08] border-pres-accent/40 shadow-sm"
                      : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Tier Name */}
                  <div className="w-[260px] font-heading text-[19px] font-bold text-white tracking-tight">
                    {tb.tier}
                  </div>

                  {/* You Pay */}
                  <div className="flex items-center gap-2 w-[240px]">
                    <span className="text-[14px] text-pres-text-muted font-medium">You pay</span>
                    <span className="font-heading text-[20px] font-bold text-white">{tb.pay}</span>
                  </div>

                  {/* Arrow */}
                  <div className="text-pres-accent/60 font-bold text-[18px]">→</div>

                  {/* You Get Bonus Chip */}
                  <div className="w-[280px] flex items-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 font-mono text-[16px] font-bold tracking-tight shadow-sm">
                      🎁 {tb.bonus}
                    </span>
                  </div>

                  {/* Hours dedicated */}
                  <div className="w-[140px] text-right font-mono text-[15px] font-bold text-white/90">
                    {tb.hours}
                  </div>

                  {/* Tag or Included indicator */}
                  <div className="w-[150px] text-right">
                    {tb.tag ? (
                      <span className="inline-block px-3 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[12px] font-bold uppercase tracking-wider">
                        {tb.tag}
                      </span>
                    ) : (
                      <span className="text-[13px] font-semibold text-white/60">
                        Standard
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom subtle accent hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
    </div>
  </ScaledSlide>
  );
};

export default PremiumExpertSlideV2;
