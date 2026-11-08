import React from "react";
import { motion } from "framer-motion";
import { Clock, Shield, MessageSquare, Zap, Users, RefreshCw, CheckCircle2 } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, staggerDelay } from "@/lib/presentationMotion";

interface WhatsIncludedSlideProps {
  onNavigate?: (index: number) => void;
}

export const WhatsIncludedSlide: React.FC<WhatsIncludedSlideProps> = () => {
  const cards = [
    {
      icon: Clock,
      title: "160 hrs/month",
      desc: "Guaranteed dedicated hours — full-time commitment to your project.",
    },
    {
      icon: Shield,
      title: "7-Stage Vetting",
      desc: "Technical tests, live coding, English fluency, culture fit, and 4 more stages — only top 5% pass.",
    },
    {
      icon: MessageSquare,
      title: "Direct Communication",
      desc: "Slack, Teams, or your preferred tool — no middlemen, no delays.",
    },
    {
      icon: Zap,
      title: "Hire in 20 Minutes",
      desc: "Pre-vetted bench talent ready to start immediately. Niche roles filled within 30 days.",
    },
    {
      icon: Users,
      title: "Flexible Scaling",
      desc: "Add or reduce team members as your project evolves. No lock-in.",
    },
    {
      icon: RefreshCw,
      title: "Free Replacement",
      desc: "Not satisfied? We'll replace the developer at no extra cost.",
    },
  ];

  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
        <SlideHeader />

        {/* Subtle ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[550px] rounded-full bg-pres-accent/[0.03] blur-[180px] pointer-events-none" />

        {/* Main Content Wrapper */}
        <div className="relative z-10 w-full px-[100px] flex flex-col justify-center">
          {/* Header */}
          <div className="mb-10">
            <motion.h1
              {...fadeUp(0)}
              className="font-heading text-[58px] font-bold tracking-tight text-white mb-2 leading-none"
            >
              What's <span className="text-pres-accent">Included</span>
            </motion.h1>
            <motion.p
              {...fadeUp(0.08)}
              className="text-[20px] text-pres-text-muted font-normal"
            >
              Every plan comes with these guarantees — no extra charges.
            </motion.p>
          </div>

          {/* 3×2 Grid of High-End Guarantee Cards matching the reference layout */}
          <div className="grid grid-cols-3 gap-6 w-full mb-10">
            {cards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp(staggerDelay(idx, 0.16, 0.055))}
                  className="bg-[#0f1015]/90 border border-white/10 hover:border-pres-accent/40 rounded-3xl p-8 flex flex-col justify-start min-h-[220px] shadow-xl hover:shadow-[0_0_30px_rgba(255,173,1,0.12)] transition-all duration-[400ms] group"
                >
                  {/* Icon Node in subtle golden outline box */}
                  <div className="w-12 h-12 rounded-xl bg-pres-accent/10 border border-pres-accent/25 flex items-center justify-center text-pres-accent mb-6 group-hover:border-pres-accent/50 group-hover:bg-pres-accent/15 transition-colors shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-[24px] font-bold font-heading text-white mb-2.5 leading-snug tracking-tight">
                    {item.title}
                  </h3>
                  
                  <p className="text-[17px] text-white/70 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Footnote matching reference UI */}
          <motion.div
            {...fadeUp(0.5, 12)}
            className="flex items-center justify-center gap-2.5 text-white/60 text-[18px]"
          >
            <CheckCircle2 className="w-5 h-5 text-pres-accent shrink-0" />
            <span>14-day trial with money-back guarantee (conditions apply).</span>
          </motion.div>
        </div>

        {/* Bottom subtle accent hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};

export default WhatsIncludedSlide;
