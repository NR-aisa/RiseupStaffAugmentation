import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Users, DollarSign, AlertCircle, FileX, ArrowRight, UserX, XCircle } from "lucide-react";

export const HiringSinkholeAnimation: React.FC = () => {
  const [days, setDays] = useState(0);
  const [resumes, setResumes] = useState(0);
  const [interviewHours, setInterviewHours] = useState(0);

  // Counter swell animation on slide entrance
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2400; // 2.4s

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);

      setDays(Math.floor(ease * 84));
      setResumes(Math.floor(ease * 142));
      setInterviewHours(Math.floor(ease * 65));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(step);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const frictionPills = [
    { text: "Candidate Ghosted After Offer", icon: UserX, delay: 1.4 },
    { text: "Failed Live System Architecture", icon: FileX, delay: 2.1 },
    { text: "$240k+ Demand + 20% Agency Fee", icon: XCircle, delay: 2.8 },
  ];

  return (
    <div className="absolute right-[80px] bottom-[50px] z-20 flex flex-col items-end gap-3.5 pointer-events-none select-none">
      
      {/* Real-time Startup Loss HUD: The Recruitment Drain Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-[440px] p-5 rounded-3xl bg-[#090b14]/95 border border-amber-500/35 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(255,173,1,0.18)] flex flex-col gap-3.5"
      >
        {/* HUD Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <span className="text-[12px] font-mono font-black tracking-widest text-rose-400 uppercase">
              RECRUITMENT SINKHOLE METRICS
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
            AVG. IN-HOUSE
          </span>
        </div>

        {/* 3 Metric Counters */}
        <div className="grid grid-cols-3 gap-3 text-center">
          
          {/* Days Sunk */}
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col items-center">
            <Clock className="w-4 h-4 text-amber-400 mb-1" />
            <span className="font-heading text-[32px] font-extrabold text-white leading-none">
              {days}<span className="text-[18px] text-amber-400 font-bold">d</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase mt-1">
              Time Sunk
            </span>
          </div>

          {/* Resumes Screened */}
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col items-center">
            <Users className="w-4 h-4 text-sky-400 mb-1" />
            <span className="font-heading text-[32px] font-extrabold text-white leading-none">
              {resumes}
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase mt-1">
              Resumes
            </span>
          </div>

          {/* Founder Hours Wasted */}
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col items-center">
            <AlertCircle className="w-4 h-4 text-rose-400 mb-1" />
            <span className="font-heading text-[32px] font-extrabold text-white leading-none">
              {interviewHours}<span className="text-[18px] text-rose-400 font-bold">h</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase mt-1">
              CTO Hours
            </span>
          </div>

        </div>

        {/* Summary Impact Pill */}
        <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-between text-[12.5px] font-mono text-rose-300">
          <span>Net Product Delay:</span>
          <strong className="text-white font-extrabold">1 full quarter lost</strong>
        </div>
      </motion.div>

      {/* Floating Ghosting / Friction Badges Sucking Inward */}
      <div className="flex flex-col gap-2.5 w-[380px]">
        {frictionPills.map((pill, idx) => {
          const Icon = pill.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: [0, 1, 0.85], x: 0, scale: 1 }}
              transition={{
                delay: pill.delay,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="px-4 py-2.5 rounded-2xl bg-[#090b12]/85 border border-rose-500/30 backdrop-blur-xl shadow-lg flex items-center gap-3 text-[13px] text-slate-200"
            >
              <div className="w-6 h-6 rounded-lg bg-rose-500/20 flex items-center justify-center shrink-0 text-rose-400">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <span className="font-medium truncate">{pill.text}</span>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
