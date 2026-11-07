import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Terminal, Cpu, Code2 } from "lucide-react";

export const FragileCodeMonitorOverlay: React.FC = () => {
  // Terminal glitch log lines streaming on the monitor
  const terminalLines = [
    { text: "POST /v1/chat/completions HTTP/1.1", status: "200 OK", color: "text-emerald-400" },
    { text: "eval(untrusted_llm_payload) -> AST corrupt", status: "CRITICAL", color: "text-rose-400 font-bold" },
    { text: "TypeError: Cannot read properties of undefined (reading 'auth')", status: "ERR", color: "text-rose-400" },
    { text: "Pipeline fallback: 0 unit tests matched", status: "WARN", color: "text-amber-400" },
    { text: "Memory spike: 1.8GB uncollected buffer", status: "LEAK", color: "text-rose-400" },
    { text: "git blame: 94% code authored by AI-bot", status: "UNKNOWN", color: "text-amber-300 font-semibold" },
  ];

  return (
    <>
      {/* 1. Terminal Monitor Glitch Stream over the Laptop Screen (Directly on the physical monitor surface) */}
      <div 
        className="absolute left-[620px] top-[615px] w-[275px] h-[280px] pointer-events-none z-10 overflow-hidden rounded-xl border border-cyan-500/30 bg-[#060a14]/90 backdrop-blur-[2px] shadow-[0_0_35px_rgba(6,182,212,0.35)] flex flex-col justify-between p-3 select-none"
        style={{
          transform: "perspective(800px) rotateY(-18deg) rotateX(12deg) skewY(-2deg)",
          transformOrigin: "bottom left",
        }}
      >
        {/* CRT Scanline effect */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 z-20"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 255, 255, 0.2) 3px, rgba(0, 255, 255, 0.2) 4px)",
          }}
        />

        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-cyan-500/20 pb-1.5 relative z-10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-300 uppercase">
              AI_GEN_EXECUTION.LOG
            </span>
          </div>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
            UNVERIFIED
          </span>
        </div>

        {/* Streaming Logs */}
        <div className="flex flex-col gap-1.5 my-auto relative z-10 font-mono text-[9.5px]">
          {terminalLines.map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: [0, 1, 0.9], x: 0 }}
              transition={{
                delay: 0.8 + idx * 0.4,
                duration: 0.5,
              }}
              className="flex items-center justify-between gap-1"
            >
              <span className={`truncate ${line.color}`}>{line.text}</span>
              <span className="text-[8px] px-1 rounded bg-black/60 border border-white/10 shrink-0 text-slate-300">
                {line.status}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Terminal Footer Alert */}
        <div className="relative z-10 pt-1.5 border-t border-cyan-500/20 flex items-center justify-between text-[9px] font-mono text-slate-400">
          <span className="flex items-center gap-1 text-rose-400 font-semibold">
            <AlertTriangle className="w-3 h-3" /> Zero Test Coverage
          </span>
          <span className="text-cyan-400 animate-pulse">HALTED</span>
        </div>
      </div>

      {/* 2. Monitor Reflection Aura over the engineers */}
      <motion.div
        className="absolute left-[300px] top-[260px] w-[500px] h-[500px] rounded-full pointer-events-none z-[8]"
        animate={{
          opacity: [0.15, 0.28, 0.18],
          scale: [0.98, 1.04, 0.98],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.35) 0%, rgba(244, 63, 94, 0.2) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
    </>
  );
};
