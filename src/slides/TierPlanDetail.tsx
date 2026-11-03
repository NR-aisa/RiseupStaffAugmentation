import React from "react";
import { motion } from "framer-motion";
import { Award, Clock, ShieldCheck, Zap, Users, ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import { presentationEase } from "@/lib/presentationMotion";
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

const SCOPE_CONFIG = [
  {
    role: "Dedicated Full-Stack Developer",
    scopeBadge: "DIRECT EXECUTION",
    icon: Zap,
    teamDiagram: "Developer ➔ Directly in your Slack & Sprints ➔ Daily PRs",
  },
  {
    role: "Senior Engineering Anchor",
    scopeBadge: "MENTORSHIP & ARCHITECTURE",
    icon: Award,
    teamDiagram: "Senior Engineer ➔ Mentors 3–5 Devs ➔ Chief Architect Review",
  },
  {
    role: "Technical Lead & Delivery Lead",
    scopeBadge: "FRACTIONAL CTO STRATEGY",
    icon: Users,
    teamDiagram: "Tech Lead + 2 QA Engineers ➔ Manages 15 Devs ➔ Priority Support",
  },
];

interface Props {
  tiers: TierSummary[];
  index: number;
  onSelect: (index: number) => void;
  onCompare: () => void;
}

// Dynamic Animated Checkmark with clean, subtle presence
const DynamicCheck: React.FC<{ delay: number; size?: "sm" | "md" }> = ({ delay, size = "md" }) => {
  const iconDim = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.15, 1], opacity: 1 }}
      transition={{
        delay,
        duration: 0.35,
        ease: [0.34, 1.2, 0.64, 1],
      }}
      className="relative flex items-center justify-center shrink-0"
    >
      <CheckCircle2 className={`${iconDim} text-pres-accent/90`} />
    </motion.div>
  );
};

export const TierPlanDetail: React.FC<Props> = ({ tiers, index, onSelect, onCompare }) => {
  const tier = tiers[index];
  const key = KEYS[index];
  const scope = SCOPE_CONFIG[index];
  const ScopeIcon = scope.icon;

  let checkCounter = 0;

  return (
    <ScaledSlide>
      <section className="slide-dark-bg relative h-[1080px] w-[1920px] overflow-hidden font-sans text-pres-text select-none">
        <SlideHeader />

        {/* Ambient subtle lighting - softened */}
        <div className="pointer-events-none absolute right-[-100px] top-[120px] h-[550px] w-[700px] rounded-full bg-pres-accent/[0.04] blur-[180px]" />
        <div className="pointer-events-none absolute left-[-100px] bottom-[100px] h-[450px] w-[550px] rounded-full bg-pres-accent/[0.03] blur-[160px]" />

        {/* MAIN TWO-COLUMN EXECUTIVE SPEC SHEET CONTAINER */}
        <div className="absolute left-[80px] right-[80px] top-[110px] bottom-[90px] flex gap-8 items-stretch">
          
          {/* LEFT COLUMN: Executive Tier Identity Card */}
          <motion.div
            key={`left-${index}`}
            initial={{ opacity: 0, y: -28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="w-[620px] shrink-0 p-8 rounded-3xl bg-[#0d0d12]/95 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col justify-start gap-4"
          >
            <div>
              {/* Badge */}
              <div className="flex items-center gap-2 mb-3">
                {tier.badge ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-pres-accent text-pres-bg pres-dark-safe-accent text-[12px] font-black uppercase tracking-wider shadow-sm">
                    <Award className="w-3.5 h-3.5 fill-current" /> {tier.badge}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-[12px] font-bold uppercase tracking-wider">
                    {scope.scopeBadge}
                  </span>
                )}
                <span className="text-[13px] font-semibold text-pres-accent tracking-wider uppercase">
                  ● {tier.experience} Experience
                </span>
              </div>

              {/* Title */}
              <h1 className="font-heading text-[52px] font-bold leading-[1.08] text-white tracking-tight mb-2">
                {tier.name}
              </h1>

              {/* URL Offer Struck Price if present */}
              {tier.wasPrice && (
                <div className="mt-2 flex items-center gap-3">
                  <span className="text-[20px] text-pres-text-muted line-through font-mono">
                    {tier.wasPrice}{tier.priceSuffix}
                  </span>
                  {tier.offerBadge && (
                    <span className="pres-dark-safe-accent rounded-full bg-pres-accent px-2.5 py-0.5 font-heading text-[13px] font-bold text-pres-bg">
                      {tier.offerBadge}
                    </span>
                  )}
                </div>
              )}

              {/* Clean White Price Amount */}
              <div className="flex items-baseline gap-2 my-3">
                <span className="font-heading text-[62px] font-black leading-none tracking-tight text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.18)]">
                  {tier.price}
                </span>
                <span className="text-[24px] font-semibold text-white/70">
                  {tier.priceSuffix}
                </span>
              </div>

              {/* High-Definition 160 hrs Commitment Badge */}
              <div className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-black/60 border border-pres-accent/40 shadow-inner mb-6">
                <span className="h-2 w-2 rounded-full bg-pres-accent animate-pulse" />
                <span className="font-mono text-[16px] font-bold tracking-wide text-white">
                  {tier.hours.toUpperCase()} · FULL TIME
                </span>
              </div>

              {/* Audience Mission Box */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.55 }}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 mb-5 relative hover:border-pres-accent/40 transition-colors"
              >
                <p className="text-[19px] leading-[1.45] text-white/90 font-medium">
                  “{AUDIENCE[index]}”
                </p>
              </motion.div>

              {/* Graphical Team Workflow Integration */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.55 }}
                className="p-4 rounded-xl bg-black/50 border border-pres-accent/25 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-pres-accent/15 border border-pres-accent/30 flex items-center justify-center text-pres-accent shrink-0">
                  <ScopeIcon className="w-5 h-5" />
                </div>
                <div className="text-[14px] font-mono text-white/85 leading-snug">
                  <span className="text-pres-accent font-bold">Workflow:</span> {scope.teamDiagram}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Specification & Superpower Matrix */}
          <motion.div
            key={`right-${index}`}
            initial={{ opacity: 0, y: -28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 p-8 rounded-3xl bg-[#0d0d12]/95 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col justify-between"
          >
            <div>
              {/* Core Superpowers Banner Unfurling from Above */}
              <motion.div
                initial={{ opacity: 0, y: -45, scaleY: 0.85 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-pres-accent/[0.08] via-[#141312] to-transparent border border-pres-accent/25 shadow-lg relative overflow-hidden"
              >
                {/* Subtle soft backdrop glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 w-40 h-40 rounded-full bg-pres-accent/[0.06] blur-2xl" />

                <div className="flex items-center gap-2 text-pres-accent/90 text-[13px] font-bold uppercase tracking-widest mb-4">
                  <ShieldCheck className="w-4 h-4" /> Core Superpowers Included
                </div>
                <div className="space-y-4">
                  {TIER_DIFFERENTIATORS[key].map((d, dIdx) => {
                    const currentDelay = 0.38 + dIdx * 0.22;
                    return (
                      <motion.div
                        key={d.text}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: currentDelay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center gap-4 group/item"
                      >
                        <DynamicCheck delay={currentDelay} size="md" />
                        <span className="text-[22px] font-bold text-white leading-relaxed group-hover/item:text-pres-accent transition-colors">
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
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Grouped Feature Matrices Falling like cascading banners */}
              <div className="space-y-6">
                {TIER_FEATURE_GROUPS.filter((group) => group.label !== "Delivery").map((group, gi) => {
                  const included = group.rows.filter((row) => row[key] !== false);
                  if (included.length === 0) return null;
                  const groupDelay = 0.95 + gi * 0.35;

                  return (
                    <motion.div
                      key={`${index}-${group.label}`}
                      initial={{ opacity: 0, y: -30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: groupDelay, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="mb-3 flex items-center gap-2.5">
                        <span aria-hidden className="h-3.5 w-1 rounded-full bg-pres-accent/80" />
                        <span className="font-heading text-[15px] font-bold uppercase tracking-[0.18em] text-white/70">
                          {group.label}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white/[0.02] border border-white/10 overflow-hidden divide-y divide-white/5 shadow-sm">
                        {included.map((row) => {
                          const v = row[key];
                          checkCounter++;
                          const itemDelay = groupDelay + 0.12 + (checkCounter * 0.16);
                          return (
                            <motion.div
                              key={row.feature}
                              initial={{ opacity: 0, x: -16 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: itemDelay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                              className="flex items-center justify-between px-5 py-3.5 hover:bg-white/[0.04] transition-all group"
                            >
                              <div className="flex items-center gap-3.5">
                                <DynamicCheck delay={itemDelay} size="sm" />
                                <span className="text-[17px] font-medium text-white/90 group-hover:text-white transition-colors">
                                  {row.feature}
                                </span>
                              </div>
                              {typeof v === "string" && (
                                <motion.span
                                  initial={{ scale: 0.7, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ delay: itemDelay + 0.15, duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
                                  className="rounded-md bg-pres-accent/10 border border-pres-accent/30 px-2.5 py-0.5 font-mono text-[13px] font-bold text-pres-accent uppercase shadow-sm group-hover:border-pres-accent/50 group-hover:bg-pres-accent/20 transition-all"
                                >
                                  {v}
                                </motion.span>
                              )}
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Shared Delivery Line with smooth delayed fade */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="pt-4 mt-4 border-t border-white/10 text-[15px] text-pres-text-muted flex items-center justify-between"
            >
              <div>
                <span className="text-white/80 font-semibold">Every plan includes:</span>{" "}
                {TIER_FEATURE_GROUPS.find((g) => g.label === "Delivery")!
                  .rows.map((row) => row.feature)
                  .join(", ")}
                .
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Centered Bottom Navigation Dock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: presentationEase }}
          className="absolute bottom-[22px] left-1/2 -translate-x-1/2 z-30"
        >
          <TooltipProvider delayDuration={300}>
            <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-[#090a10]/90 border border-white/15 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.85)]">
              {tiers.map((t, i) =>
                i === index ? null : (
                  <Tooltip key={t.name}>
                    <TooltipTrigger asChild>
                      <motion.button
                        type="button"
                        onClick={() => onSelect(i)}
                        whileHover={{ y: -2, scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.25, ease: presentationEase }}
                        className="py-2 px-6 rounded-xl border border-white/10 bg-white/[0.04] text-center font-heading text-[16px] font-semibold text-white/80 hover:border-pres-accent/60 hover:text-pres-accent hover:bg-pres-accent/10 transition-all"
                      >
                        {t.name.replace(/^Tier\s+[^\s—–-]+\s*[—–-]\s*/i, "").replace(/^[—–-]\s*/, "")}
                      </motion.button>
                    </TooltipTrigger>
                    <TooltipContent side="top" sideOffset={12} className="max-w-[300px] p-4 text-left bg-black/95 border border-pres-accent/30 shadow-2xl">
                      <div className="font-heading text-[16px] font-bold text-white">{t.name}</div>
                      <div className="mt-1 text-[13px] text-pres-text-muted">{AUDIENCE[i]}</div>
                      <div className="mt-1.5 text-[14px] text-pres-accent font-bold">{t.price}{t.priceSuffix}</div>
                    </TooltipContent>
                  </Tooltip>
                )
              )}
              <div className="h-5 w-px bg-white/15 mx-1" />
              <motion.button
                type="button"
                onClick={onCompare}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: presentationEase }}
                className="py-2 px-6 rounded-xl border border-pres-accent/50 bg-pres-accent/15 text-center font-heading text-[16px] font-bold text-pres-accent hover:bg-pres-accent hover:text-pres-bg transition-all shadow-sm"
              >
                Compare All →
              </motion.button>
            </div>
          </TooltipProvider>
        </motion.div>

        {/* Bottom subtle accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-transparent via-pres-accent to-transparent opacity-80" />
      </section>
    </ScaledSlide>
  );
};
export default TierPlanDetail;
