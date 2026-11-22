import React from "react";
import { motion } from "framer-motion";
import { GitPullRequest, Database, ShieldCheck, ChevronRight } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import alimImg from "@/assets/alim-updated.webp";
import { fadeUp, staggerDelay } from "@/lib/presentationMotion";

interface ArchitectAuthoritySlideProps {
  onNavigate?: (index: number) => void;
}

const PILLARS = [
  {
    icon: GitPullRequest,
    title: "Mandatory PR Audits",
    metric: "100% Code Reviewed",
    desc: "Every critical merge passes senior review before staging or production.",
  },
  {
    icon: Database,
    title: "System & DB Scalability",
    metric: "10M+ Users Benchmark",
    desc: "Clean schemas and indexing built to handle exponential data growth.",
  },
  {
    icon: ShieldCheck,
    title: "Zero 'Fragile AI' Debt",
    metric: "Strict Engineering SLA",
    desc: "Rigorous standards prevent unvetted AI copy-paste code from breaking production.",
  },
];

export const ArchitectAuthoritySlide: React.FC<ArchitectAuthoritySlideProps> = ({ onNavigate }) => {
  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
        <SlideHeader />

        {/* Subtle background glow */}
        <div className="pointer-events-none absolute top-1/4 right-1/4 w-[900px] h-[500px] rounded-full bg-pres-accent/[0.04] blur-[180px]" />

        <div className="relative z-10 w-full px-[100px] pt-[20px] flex flex-col justify-center">
          
          {/* Slide Headline - Big, punchy, minimal noise */}
          <div className="mb-10">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pres-accent/15 border border-pres-accent/35 text-pres-accent text-[14px] font-bold tracking-wider uppercase mb-3"
            >
              <span>Quality Assurance</span>
            </motion.div>

            <motion.div {...fadeUp(0.08)} className="flex items-end justify-between">
              <h1 className="font-heading text-[58px] font-bold tracking-tight text-white leading-tight">
                Architect-Led{" "}
                <span className="relative inline-block px-3.5 py-0.5 ml-1 mr-1 rounded-xl bg-pres-accent text-pres-bg pres-dark-safe-accent font-extrabold shadow-[0_0_25px_rgba(255,173,1,0.35)]">
                  Delivery
                </span>{" "}
                Standards
              </h1>
              <p className="text-[20px] text-white/80 font-medium pb-2">
                Every developer you hire is governed by veteran enterprise leadership.
              </p>
            </motion.div>
          </div>

          {/* Main Layout: Architect Focus Card (Left) + 3 Crisp Pillars (Right) */}
          <div className="flex gap-10 mb-10 items-stretch">
            
            {/* Chief Architect Profile Hero Card */}
            <motion.div
              {...fadeUp(0.16)}
              className="w-[540px] shrink-0 p-8 rounded-3xl bg-pres-surface/95 border-2 border-white/10 shadow-2xl flex flex-col justify-between hover:border-pres-accent/40 transition-colors"
            >
              <div className="flex items-center gap-7">
                <div className="w-[170px] h-[195px] rounded-2xl overflow-hidden shrink-0 border-2 border-white/20 bg-black/60 shadow-xl">
                  <img src={alimImg} alt="Alim Ul Karim" className="w-full h-full object-cover object-top scale-105" />
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-pres-accent/20 border border-pres-accent/40 text-pres-accent text-[13px] font-bold uppercase tracking-wider mb-2">
                    Chief Software Architect
                  </span>
                  <h2 className="font-heading text-[34px] font-black text-white leading-none mb-2">
                    Alim Ul Karim
                  </h2>
                  <p className="text-[18px] font-bold text-white/80">
                    20+ Years Enterprise System Design
                  </p>
                </div>
              </div>

              {/* 2 Clean Institutional Stats */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-5">
                <div className="rounded-2xl bg-black/50 border border-white/10 p-5">
                  <span className="text-[13px] font-mono uppercase text-pres-text-muted block mb-1.5 font-semibold">
                    Scale Record
                  </span>
                  <span className="text-[24px] font-black text-white block">
                    10M+ Users
                  </span>
                </div>
                <div className="rounded-2xl bg-black/50 border border-white/10 p-5">
                  <span className="text-[13px] font-mono uppercase text-pres-text-muted block mb-1.5 font-semibold">
                    Vetting Standard
                  </span>
                  <span className="text-[24px] font-black text-pres-accent block">
                    Top 5% Elite
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 3 Pillars - Big bold typography, high contrast, zero tiny text */}
            <div className="flex-1 flex flex-col justify-between gap-5">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    {...fadeUp(0.22 + idx * 0.1)}
                    className="p-7 rounded-3xl bg-pres-surface/95 border-2 border-white/10 shadow-xl flex items-center justify-between gap-8 hover:border-pres-accent/40 hover:bg-[#16171f] transition-all"
                  >
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-pres-accent/15 border border-pres-accent/35 flex items-center justify-center shrink-0 text-pres-accent shadow-inner">
                        <Icon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-heading text-[26px] font-black text-white tracking-tight mb-1">
                          {pillar.title}
                        </h3>
                        <p className="text-[17px] text-white/85 font-normal leading-snug max-w-[620px]">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="inline-block px-4 py-1.5 rounded-xl bg-white/[0.06] border border-white/15 text-white font-mono text-[14px] font-bold">
                        {pillar.metric}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom Next Indicator */}
          <motion.div
            {...fadeUp(0.5)}
            className="rounded-2xl bg-white/[0.04] border border-white/10 px-8 py-4 flex items-center justify-between"
          >
            <span className="text-[17px] font-medium text-white/90">
              Next: Select the dedicated developer level tailored to your roadmap.
            </span>
            <div className="flex items-center gap-2 text-pres-accent font-bold text-[16px]">
              <span>Choose Your Engineering Plan</span>
              <ChevronRight className="w-5 h-5" />
            </div>
          </motion.div>
        </div>

        {/* Subtle accent hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};

export default ArchitectAuthoritySlide;
