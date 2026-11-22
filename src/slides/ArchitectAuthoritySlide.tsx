import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, GitPullRequest, Database, Award, CheckCircle2, ChevronRight, Lock } from "lucide-react";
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
    desc: "Every critical merge passes senior architectural vetting before hitting your staging or production pipelines.",
  },
  {
    icon: Database,
    title: "System & Data Scalability",
    desc: "Clean schemas, high-throughput indexing, and microservice boundaries designed to scale past 10M+ users.",
  },
  {
    icon: ShieldCheck,
    title: "Zero 'Fragile AI' Debt",
    desc: "Rigorous code review prevents brittle copy-paste patterns and unvetted AI-generated vulnerabilities.",
  },
];

export const ArchitectAuthoritySlide: React.FC<ArchitectAuthoritySlideProps> = ({ onNavigate }) => {
  return (
    <ScaledSlide>
      <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
        <SlideHeader />

        {/* Ambient subtle warm gold illumination */}
        <div className="pointer-events-none absolute top-1/4 right-1/4 w-[900px] h-[500px] rounded-full bg-pres-accent/[0.04] blur-[180px]" />

        <div className="relative z-10 w-full px-[80px] pt-[30px] flex flex-col justify-center">
          
          {/* Eyebrow Pill + Headline */}
          <div className="mb-8">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pres-accent/15 border border-pres-accent/35 text-pres-accent text-[13px] font-bold tracking-widest uppercase mb-3"
            >
              <Award className="w-4 h-4 fill-current" />
              <span>Institutional Engineering Standards</span>
            </motion.div>

            <motion.div {...fadeUp(0.08)} className="flex items-baseline justify-between">
              <h1 className="font-heading text-[54px] font-bold tracking-tight text-white leading-tight">
                Architect-Led{" "}
                <span className="relative inline-block px-3 py-0.5 ml-1 mr-1 rounded-xl bg-pres-accent text-pres-bg pres-dark-safe-accent font-extrabold shadow-[0_0_25px_rgba(255,173,1,0.35)]">
                  Delivery
                </span>{" "}
                Standards
              </h1>
              <span className="text-[18px] text-pres-text-muted font-medium">
                You don't just hire a developer. Every line shipped is governed by veteran leadership.
              </span>
            </motion.div>
          </div>

          {/* Main Content: Architect Profile Card (Left) + 3 Governance Pillars (Right) */}
          <div className="flex gap-8 mb-8 items-stretch">
            
            {/* Chief Architect Profile Anchor Card */}
            <motion.div
              {...fadeUp(0.16)}
              className="w-[580px] shrink-0 p-7 rounded-3xl bg-pres-surface/90 border border-white/10 shadow-2xl flex flex-col justify-between hover:border-pres-accent/40 transition-colors relative overflow-hidden"
            >
              <div className="flex items-center gap-6">
                <div className="w-[190px] h-[220px] rounded-2xl overflow-hidden shrink-0 border border-white/15 bg-black/60 shadow-lg">
                  <img src={alimImg} alt="Alim Ul Karim" className="w-full h-full object-cover object-top scale-105" />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-pres-accent/15 border border-pres-accent/30 text-pres-accent text-[12px] font-bold uppercase tracking-wider mb-2.5 w-fit">
                    Chief Software Architect
                  </div>
                  <h2 className="font-heading text-[30px] font-bold text-white leading-tight mb-1">Alim Ul Karim</h2>
                  <p className="text-[16px] font-semibold text-white/70 mb-3">20+ Years Enterprise System Design</p>
                  <p className="text-[14px] text-white/80 leading-relaxed">
                    Personally vets every candidate, establishes repository design rules, and conducts ongoing code reviews.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-black/40 border border-white/10 p-3.5">
                  <span className="text-[11px] font-mono uppercase text-pres-text-muted block mb-1">Scale Record</span>
                  <span className="text-[17px] font-bold text-white">10M+ User Platforms</span>
                </div>
                <div className="rounded-xl bg-black/40 border border-white/10 p-3.5">
                  <span className="text-[11px] font-mono uppercase text-pres-text-muted block mb-1">Engineering Benchmark</span>
                  <span className="text-[17px] font-bold text-pres-accent">Top 5% Elite Code</span>
                </div>
              </div>
            </motion.div>

            {/* 3 Governance Pillars (Right) */}
            <div className="flex-1 flex flex-col justify-between gap-4">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    {...fadeUp(0.22 + idx * 0.1)}
                    className="p-6 rounded-3xl bg-[#0b0c11]/95 border border-white/10 shadow-xl flex items-center gap-6 hover:border-pres-accent/35 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-pres-accent/15 border border-pres-accent/35 flex items-center justify-center shrink-0 text-pres-accent">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-heading text-[22px] font-bold text-white mb-1.5 flex items-center gap-2.5">
                        {pillar.title}
                      </h3>
                      <p className="text-[15.5px] text-white/75 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom Bridge Banner Leading to Pricing */}
          <motion.div
            {...fadeUp(0.5)}
            className="rounded-2xl bg-gradient-to-r from-white/[0.04] via-white/[0.07] to-white/[0.04] border border-white/15 px-8 py-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-pres-accent animate-pulse" />
              <span className="text-[16px] font-medium text-white/90">
                Next: Choose the dedicated developer tier that matches your current sprint velocity.
              </span>
            </div>
            <div className="flex items-center gap-2 text-pres-accent font-bold text-[15px]">
              <span>Review Engineering Tiers</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </motion.div>
        </div>

        {/* Bottom subtle accent hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </div>
    </ScaledSlide>
  );
};

export default ArchitectAuthoritySlide;
