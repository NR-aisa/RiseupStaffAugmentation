import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, CalendarCheck, Linkedin, Github } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import qrCodeImg from "@/assets/qr-code.png";
import { fadeUp, scaleIn } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";
import { consumeContactEntranceSkip } from "@/lib/rocketHandoff";

interface PricingCTASlideProps {
  onNavigate?: (index: number) => void;
}

const liquidWavePoints = (level: number, phase: number): string[] => {
  const pts: string[] = [];
  for (let x = 0; x <= 100; x += 5) {
    const waveAmp = level <= 0 || level >= 100 ? 0 : 5;
    const y = level + Math.sin((x / 100) * Math.PI * 3 + phase) * waveAmp;
    pts.push(`${x}% ${y.toFixed(2)}%`);
  }
  return pts;
};

const liquidButtonPolygon = (level: number, phase: number): string => {
  const pts = liquidWavePoints(level, phase);
  return `polygon(${pts.join(", ")}, 100% 105%, 0% 105%)`;
};

const liquidInverseButtonPolygon = (level: number, phase: number): string => {
  const pts = liquidWavePoints(level, phase);
  return `polygon(0% -5%, 100% -5%, ${[...pts].reverse().join(", ")})`;
};

const LIQUID_IDLE_CLIP = liquidButtonPolygon(104, 0);
const LIQUID_INVERSE_IDLE_CLIP = liquidInverseButtonPolygon(104, 0);

const LIQUID_RISE_FRAMES = Array.from({ length: 14 }, (_, i) => {
  const progress = i / 13;
  return liquidButtonPolygon(104 - 108 * progress, progress * Math.PI * 4);
});

const LIQUID_INVERSE_RISE_FRAMES = Array.from({ length: 14 }, (_, i) => {
  const progress = i / 13;
  return liquidInverseButtonPolygon(104 - 108 * progress, progress * Math.PI * 4);
});

const LiquidWaterButton: React.FC<{
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  label: string;
  onClickSound?: () => void;
  className?: string;
}> = ({
  href,
  onClick,
  label,
  onClickSound,
  className = "px-8 py-3.5 rounded-xl text-[20px] font-bold",
}) => {
  const [hovered, setHovered] = useState(false);

  const renderContent = (isWhite: boolean) => (
    <span
      className={`inline-flex items-center justify-center gap-2.5 ${
        isWhite ? "text-white" : "text-[#0b0b0e]"
      }`}
      style={
        isWhite
          ? {
              textShadow:
                "0 1px 1px rgba(120, 60, 0, 0.45), 0 2px 5px rgba(90, 42, 0, 0.25)",
            }
          : undefined
      }
    >
      <span>{label}</span>
    </span>
  );

  const sharedProps = {
    "aria-label": label,
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      onClickSound?.();
      onClick?.(e);
    },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
    className: `relative overflow-hidden inline-flex items-center justify-center bg-white text-[#0b0b0e] font-heading transition-all active:scale-95 border border-white/85 hover:border-[#FFAD01] cursor-pointer ${className}`,
    style: {
      boxShadow: hovered
        ? "0 10px 28px rgba(255, 173, 1, 0.38)"
        : "0 8px 24px rgba(255, 255, 255, 0.16)",
    },
  };

  const innerLayers = (
    <>
      <span className="opacity-0 select-none inline-flex items-center justify-center gap-2.5">
        <span>{label}</span>
      </span>

      <motion.span
        aria-hidden="true"
        initial={{ clipPath: LIQUID_INVERSE_IDLE_CLIP }}
        animate={{
          clipPath: hovered ? LIQUID_INVERSE_RISE_FRAMES : LIQUID_INVERSE_IDLE_CLIP,
        }}
        transition={{
          duration: hovered ? 0.65 : 0.38,
          ease: [0.25, 1, 0.5, 1],
        }}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
      >
        {renderContent(false)}
      </motion.span>

      <motion.span
        aria-hidden="true"
        initial={{ clipPath: LIQUID_IDLE_CLIP }}
        animate={{
          clipPath: hovered ? LIQUID_RISE_FRAMES : LIQUID_IDLE_CLIP,
        }}
        transition={{
          duration: hovered ? 0.65 : 0.38,
          ease: [0.25, 1, 0.5, 1],
        }}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        style={{
          background:
            "linear-gradient(180deg, var(--theme-accent-glow, #FFE066) 0%, var(--theme-accent, #FFAD01) 45%, var(--theme-accent-dark, #E69300) 100%)",
        }}
      >
        {renderContent(true)}
      </motion.span>
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...sharedProps}>
        {innerLayers}
      </a>
    );
  }

  return (
    <button type="button" {...sharedProps}>
      {innerLayers}
    </button>
  );
};

export const ContactSlideContent: React.FC<{ immediate?: boolean }> = ({ immediate = false }) => {
  const animFade = (delay: number) => (immediate ? {} : fadeUp(delay));
  const animScale = (delay: number) => (immediate ? {} : scaleIn(delay));

  return (
    <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
      <SlideHeader />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-pres-accent/[0.04] blur-[160px]" />

      <div className="relative z-10 w-full max-w-[1320px] px-12 flex items-center justify-center gap-24">
        {/* LEFT: QR Code Card */}
        <motion.div {...animScale(0.08)} className="flex flex-col items-center gap-5 shrink-0">
          <div className="p-4 rounded-[30px] bg-[#141418] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="bg-white rounded-[22px] p-5">
              <img
                src={qrCodeImg}
                alt="QR code to connect with RiseupAsia"
                loading="eager"
                decoding="sync"
                className="w-[420px] h-[420px] object-contain block"
              />
            </div>
          </div>
          <span className="text-[20px] text-white/50 font-medium tracking-wide">
            Scan to connect
          </span>
        </motion.div>

        {/* RIGHT: RiseupAsia Contact Info & Direct Actions */}
        <div className="flex flex-col justify-center">
          <motion.div
            {...animFade(0.05)}
            className="text-[16px] font-mono font-semibold tracking-[0.28em] uppercase text-white/50 mb-3"
          >
            LET&apos;S BUILD TOGETHER
          </motion.div>

          <motion.h1
            {...animFade(0.1)}
            className="font-heading text-[64px] font-black tracking-tight leading-none mb-4"
          >
            <span className="text-white">Riseup</span>
            <span className="text-pres-accent">Asia</span>
          </motion.h1>

          <motion.div
            {...animFade(0.14)}
            className="w-20 h-[4px] rounded-full bg-pres-accent mb-6"
          />

          {/* Contact Rows */}
          <div className="space-y-6 mb-10">
            {/* Address */}
            <motion.div {...animFade(0.18)} className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/30 text-pres-accent flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="text-[22px] text-white/80 leading-snug font-normal">
                30 N Gould St, STE R, Sheridan,
                <br />
                Wyoming 82801, United States
              </div>
            </motion.div>

            {/* Email */}
            <motion.div {...animFade(0.24)} className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/30 text-pres-accent flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@riseup-asia.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => presentationSound.play("click")}
                className="text-[22px] text-white/80 hover:text-pres-accent transition-colors"
              >
                info@riseup-asia.com
              </a>
            </motion.div>

            {/* Call Now */}
            <motion.div {...animFade(0.30)} className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/30 text-pres-accent flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <LiquidWaterButton
                href="https://call.rasia.pro/riseup-offical-v1"
                label="Call Now"
                onClickSound={() => presentationSound.play("click")}
              />
            </motion.div>

            {/* Schedule a Call */}
            <motion.div {...animFade(0.36)} className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/30 text-pres-accent flex items-center justify-center shrink-0">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <LiquidWaterButton
                href="https://meet.rasia.pro/intro-call"
                label="Schedule a Call"
                onClickSound={() => presentationSound.play("launch")}
              />
            </motion.div>
          </div>

          {/* Bottom Social Icons: LinkedIn, Email, GitHub */}
          <motion.div {...animFade(0.42)} className="flex items-center gap-6 text-white/50">
            <a
              href="https://www.linkedin.com/company/riseup-asia/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RiseupAsia LinkedIn"
              onClick={() => presentationSound.play("click")}
              className="hover:text-pres-accent transition-colors"
            >
              <Linkedin className="w-8 h-8" strokeWidth={1.75} />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info@riseup-asia.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email RiseupAsia"
              onClick={() => presentationSound.play("click")}
              className="hover:text-pres-accent transition-colors"
            >
              <Mail className="w-8 h-8" strokeWidth={1.75} />
            </a>
            <a
              href="https://github.com/riseup-asia"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RiseupAsia GitHub"
              onClick={() => presentationSound.play("click")}
              className="hover:text-pres-accent transition-colors"
            >
              <Github className="w-8 h-8" strokeWidth={1.75} />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

/**
 * Slide 13 — Contact / Closing CTA.
 * Ported with LiquidWaterButton & rocket curtain handoff from Managed Service Presentation.
 */
export const PricingCTASlide: React.FC<PricingCTASlideProps> = () => {
  const [immediate] = useState(() => consumeContactEntranceSkip());
  return (
    <ScaledSlide>
      <ContactSlideContent immediate={immediate} />
    </ScaledSlide>
  );
};

export default PricingCTASlide;
