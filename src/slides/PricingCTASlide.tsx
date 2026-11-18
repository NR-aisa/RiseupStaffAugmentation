import React from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, CalendarCheck, Linkedin, Github } from "lucide-react";
import { ScaledSlide } from "@/components/presentation/ScaledSlide";
import { SlideHeader } from "@/components/presentation/SlideHeader";
import qrCodeImg from "@/assets/qr-code.png";
import { fadeUp, scaleIn } from "@/lib/presentationMotion";
import { presentationSound } from "@/lib/presentationSound";

interface PricingCTASlideProps {
  onNavigate?: (index: number) => void;
}

/**
 * Slide 13 — Contact / Closing CTA.
 * Exact Riseup-Asia Contact Layout & Direct Links matching design.
 */
export const PricingCTASlide: React.FC<PricingCTASlideProps> = () => (
  <ScaledSlide>
    <div className="slide-dark-bg relative w-[1920px] h-[1080px] overflow-hidden text-white font-sans flex items-center justify-center">
      <SlideHeader />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-pres-accent/[0.04] blur-[160px]" />

      <div className="relative z-10 w-full max-w-[1320px] px-12 flex items-center justify-center gap-24">
        {/* LEFT: QR Code Card */}
        <motion.div {...scaleIn(0.08)} className="flex flex-col items-center gap-5 shrink-0">
          <div className="p-4 rounded-[30px] bg-[#141418] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="bg-white rounded-[22px] p-5">
              <img
                src={qrCodeImg}
                alt="QR code to connect with RiseupAsia"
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
            {...fadeUp(0.05)}
            className="text-[16px] font-mono font-semibold tracking-[0.28em] uppercase text-white/50 mb-3"
          >
            LET&apos;S BUILD TOGETHER
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-heading text-[64px] font-black tracking-tight leading-none mb-4"
          >
            <span className="text-white">Riseup</span>
            <span className="text-pres-accent">Asia</span>
          </motion.h1>

          <motion.div
            {...fadeUp(0.14)}
            className="w-20 h-[4px] rounded-full bg-pres-accent mb-6"
          />

          {/* Contact Rows */}
          <div className="space-y-6 mb-10">
            {/* Address */}
            <motion.div {...fadeUp(0.18)} className="flex items-start gap-5">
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
            <motion.div {...fadeUp(0.24)} className="flex items-center gap-5">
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
            <motion.div {...fadeUp(0.30)} className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/30 text-pres-accent flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <a
                href="https://call.rasia.pro/riseup-offical-v1"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => presentationSound.play("click")}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-pres-accent hover:bg-amber-400 text-[#0b0b0e] font-heading font-bold text-[20px] shadow-[0_8px_24px_rgba(255,173,1,0.28)] transition-all active:scale-95"
              >
                Call Now
              </a>
            </motion.div>

            {/* Schedule a Call */}
            <motion.div {...fadeUp(0.36)} className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-xl bg-pres-accent/15 border border-pres-accent/30 text-pres-accent flex items-center justify-center shrink-0">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <a
                href="https://meet.rasia.pro/intro-call"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => presentationSound.play("launch")}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-pres-accent hover:bg-amber-400 text-[#0b0b0e] font-heading font-bold text-[20px] shadow-[0_8px_24px_rgba(255,173,1,0.28)] transition-all active:scale-95"
              >
                Schedule a Call
              </a>
            </motion.div>
          </div>

          {/* Bottom Social Icons: LinkedIn, Email, GitHub */}
          <motion.div {...fadeUp(0.42)} className="flex items-center gap-6 text-white/50">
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
  </ScaledSlide>
);
