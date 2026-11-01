import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle, Clock, ShieldCheck, Zap, Users, ArrowRight } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { fadeUp, presentationEase, staggerDelay } from "@/lib/presentationMotion";
import { TIER_FEATURE_GROUPS, TIER_DIFFERENTIATORS } from "@/data/tierFeatures";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type TierSummary = {
  name: string;
  experience: string;
  price: string;
  priceSuffix: string;
  hours: string;
  badge: string | null;
  wasPrice?: string | null;
  offerBadge?: string | null;
};

const KEYS = ["growth", "skilled", "leadership"] as const;
const AUDIENCE = [
  "For teams that need a reliable engineer to stabilise code and ship weekly.",
  "For products that need senior engineers to fix AI built logic and lead the stack.",
  "For companies that need CTO level oversight, a managed team and 24/7 assurance.",
];

// Graphical role scope card for each tier
const SCOPE_CONFIG = [
  {
    role: "Full-Time Dedicated Developer",
    scopeBadge: "Direct Execution",
    velocity: "100% Autonomous",
    icon: Zap,
    teamDiagram: "Developer ➔ Directly in your Slack & Sprints ➔ Daily PRs",
  },
  {
    role: "Senior Full-Stack Anchor",
    scopeBadge: "Mentorship & Stack Lead",
    velocity: "Manages 3–5 Devs",
    icon: Award,
    teamDiagram: "Senior Engineer ➔ Mentors Team ➔ Chief Architect Review",
  },
  {
    role: "Technical Lead & Delivery Lead",
    scopeBadge: "CTO-Level Strategy",
    velocity: "Leads Up to 15 Devs",
    icon: Users,
    teamDiagram: "Tech Lead + 2 QA Engineers ➔ Manages 15 Devs ➔ 24/7 SLA",
  },
];

interface Props {
  tiers: TierSummary[];
  index: number;
  onSelect: (index: number) => void;
  onCompare: () => void;
}

export const TierPlanDetail: React.FC<Props> = ({ tiers, index, onSelect, onCompare }) => {
  const tier = tiers[index];
  const key = KEYS[index];
  const scope = SCOPE_CONFIG[index];
  const ScopeIcon = scope.icon;

  return (
    <ScaledSlide>
      <section className="slide-dark-bg relative h-[1080px] w-[1920px] overflow-hidden font-sans text-pres-text">
        <SlideHeader />
        
        {/* Soft background ambient glow */}
        <div className="pointer-events-none absolute right-[-150px] top-[100px] h-[700px] w-[900px] rounded-full bg-pres-accent/8 blur-[180px]" />

        {/* LEFT COLUMN: Tier Identity & Visual Superpower Card */}
        <motion.div key={`head-${index}`} {...fadeUp(0.02, 18)} className="absolute bottom-[70px] left-[80px] top-[130px] flex w-[580px] flex-col justify-between">
          <div>
            {tier.badge && (
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pres-accent/40 bg-pres-accent/15 px-4 py-1.5 font-heading text-[16px] font-bold text-pres-accent uppercase tracking-wider shadow-sm">
                <Award className="h-4 w-4 fill-current" /> {tier.badge}
              </div>
            )}
            
            <h1 className="font-heading text-[60px] font-bold leading-[1.05] text-white">
              {tier.name}
            </h1>
            
            <p className="mt-2 text-[20px] font-semibold uppercase tracking-wider text-pres-accent">
              {tier.experience} Experience
            </p>

            {/* Glowing Price */}
            <div className="mt-6 flex items-baseline gap-2">
              <span
                className="font-heading text-[66px] font-black leading-none"
                style={{
                  background: "linear-gradient(135deg, #FFFFFF 15%, #FFE082 45%, #FFB300 80%, #FF8F00 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 4px 20px rgba(255,173,1,0.4))",
                }}
              >
                {tier.price}
              </span>
              <span className="text-[26px] font-medium text-white/60">{tier.priceSuffix}</span>
            </div>

            {/* High Definition 160 hrs badge */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-pres-accent/40 bg-black/60 px-4 py-2 font-mono text-[18px] font-bold text-white shadow-inner">
              <span className="h-2.5 w-2.5 rounded-full bg-pres-accent animate-pulse" />
              <span>{tier.hours.toUpperCase()}</span>
            </div>

            {/* Audience framing */}
            <div className="mt-8 p-6 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <p className="text-[22px] leading-[1.4] text-white/85 font-medium">
                “{AUDIENCE[index]}”
              </p>
            </div>

            {/* Team workflow mini-banner */}
            <div className="mt-5 p-4 rounded-xl bg-pres-surface border border-pres-accent/30 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-pres-accent/15 border border-pres-accent/30 flex items-center justify-center text-pres-accent shrink-0">
                <ScopeIcon className="w-5 h-5" />
              </div>
              <div className="text-[15px] font-mono text-white/90">
                <span className="text-pres-accent font-bold">Workflow:</span> {scope.teamDiagram}
              </div>
            </div>
          </div>

          {/* Navigation between tiers */}
          <TooltipProvider delayDuration={300}>
            <div className="flex flex-wrap gap-3 mt-6">
              {tiers.map((t, i) =>
                i === index ? null : (
                  <Tooltip key={t.name}>
                    <TooltipTrigger asChild>
                      <motion.button
                        type="button"
                        onClick={() => onSelect(i)}
                        whileHover={{ y: -4, scale: 1.02 }}
                        transition={{ duration: 0.35, ease: presentationEase }}
                        className="rounded-full border border-white/20 bg-black/40 px-6 py-3 font-heading text-[19px] font-semibold text-white/70 transition-all hover:border-pres-accent hover:text-pres-accent hover:shadow-[0_0_25px_rgba(255,173,1,0.25)]"
                      >
                        {t.name.replace(/^Tier\s+\S+\s+/, "")}
                      </motion.button>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="max-w-[320px] p-4 text-left bg-black/95 border border-pres-accent/30">
                      <div className="flex items-center gap-2">
                        <span className="font-heading text-[18px] font-bold text-white">{t.name}</span>
                        {t.badge && (
                          <span className="pres-dark-safe-accent rounded-full bg-pres-accent px-2 py-0.5 font-heading text-[11px] font-bold text-pres-bg">
                            {t.badge}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-[15px] text-pres-text-muted">{AUDIENCE[i]}</div>
                      <div className="mt-2 text-[15px] text-pres-accent font-bold">
                        {t.price}{t.priceSuffix}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                )
              )}
              <motion.button
                type="button"
                onClick={onCompare}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.35, ease: presentationEase }}
                className="rounded-full border border-pres-accent/60 bg-pres-accent/10 px-6 py-3 font-heading text-[19px] font-semibold text-pres-accent transition-all hover:bg-pres-accent hover:text-pres-bg hover:shadow-[0_0_30px_rgba(255,173,1,0.35)]"
              >
                Compare all plans →
              </motion.button>
            </div>
          </TooltipProvider>
        </motion.div>

        {/* RIGHT COLUMN: Feature Breakdown & Differentiators */}
        <div className="absolute bottom-[70px] left-[710px] right-[80px] top-[130px] flex flex-col justify-start gap-[24px]">
          {/* Top Focus Spotlight: The 3 Key Differentiators */}
          <motion.div
            key={`focus-${index}`}
            {...fadeUp(0.12, 20)}
            className="flex flex-col gap-3.5 rounded-3xl bg-gradient-to-r from-pres-accent/10 via-white/[0.04] to-transparent border border-pres-accent/30 p-6 shadow-xl"
          >
            <div className="flex items-center gap-2 text-pres-accent text-[14px] font-bold uppercase tracking-widest mb-1">
              <ShieldCheck className="w-4 h-4" /> Core Superpowers Included
            </div>
            {TIER_DIFFERENTIATORS[key].map((d) => (
              <div key={d.text} className="flex items-center gap-3.5">
                <div className="w-7 h-7 rounded-full bg-pres-accent/20 border border-pres-accent/40 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(255,173,1,0.2)]">
                  <CheckCircle className="h-4 w-4 text-pres-accent" />
                </div>
                <span className="text-[26px] font-bold leading-tight text-white">
                  {d.highlight ? (
                    <>
                      {d.text.split(d.highlight)[0]}
                      <span className="text-pres-accent">{d.highlight}</span>
                      {d.text.split(d.highlight)[1]}
                    </>
                  ) : (
                    d.text
                  )}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Grouped Capabilities Table */}
          {TIER_FEATURE_GROUPS.filter((group) => group.label !== "Delivery").map((group, gi) => {
            const included = group.rows.filter((row) => row[key] !== false);
            if (included.length === 0) return null;
            return (
              <motion.div key={`${index}-${group.label}`} {...fadeUp(staggerDelay(gi, 0.2, 0.08), 20)}>
                <div className="mb-3 flex items-center gap-3">
                  <span aria-hidden className="h-[20px] w-[5px] shrink-0 rounded-full bg-pres-accent" />
                  <span className="font-heading text-[18px] font-bold uppercase tracking-[0.18em] text-white/70">
                    {group.label}
                  </span>
                </div>
                <div className="flex flex-col rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden">
                  {included.map((row, rIdx) => {
                    const v = row[key];
                    return (
                      <div
                        key={row.feature}
                        className={`flex items-center gap-3.5 px-5 py-3 transition-colors hover:bg-white/[0.04] ${
                          rIdx < included.length - 1 ? "border-b border-white/5" : ""
                        }`}
                      >
                        <CheckCircle className="h-5 w-5 shrink-0 text-pres-accent/90" />
                        <span className="flex-1 text-[19px] font-medium text-white/90 leading-tight">
                          {row.feature}
                        </span>
                        {typeof v === "string" && (
                          <span className="whitespace-nowrap rounded-lg bg-pres-accent/15 border border-pres-accent/30 px-3 py-1 font-mono text-[16px] font-bold text-pres-accent">
                            {v}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}

          {/* Delivery footer banner */}
          <motion.p key={`shared-${index}`} {...fadeUp(0.4, 18)} className="mt-auto text-[16px] leading-snug text-pres-text-muted">
            <span className="text-white/80 font-semibold">Every plan includes:</span>{" "}
            {TIER_FEATURE_GROUPS.find((g) => g.label === "Delivery")!
              .rows.map((row) => row.feature)
              .join(", ")}
            .
          </motion.p>
        </div>
      </section>
    </ScaledSlide>
  );
};
export default TierPlanDetail;
