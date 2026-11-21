import React, { useState, useEffect, useRef } from "react";
import { Search, X, ChevronRight, Check } from "lucide-react";
import { SLIDE_REGISTRY } from "@/lib/slideRegistry";

interface SlideOutlineProps {
  isOpen: boolean;
  currentIndex: number;
  onClose: () => void;
  onSelectSlide: (index: number) => void;
}

export const SlideOutline: React.FC<SlideOutlineProps> = ({
  isOpen,
  currentIndex,
  onClose,
  onSelectSlide,
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const cleanQuery = query.toLowerCase().trim();
  const filtered = cleanQuery
    ? SLIDE_REGISTRY.filter(
        (s) =>
          s.title.toLowerCase().includes(cleanQuery) ||
          s.section.toLowerCase().includes(cleanQuery) ||
          s.number.toString() === cleanQuery
      )
    : SLIDE_REGISTRY;

  return (
    <div
      className="fixed inset-0 z-[400] flex bg-black/60 backdrop-blur-sm select-none"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[360px] h-full bg-[#0a0c14] border-r border-white/15 flex flex-col shadow-[20px_0_50px_rgba(0,0,0,0.8)] text-white font-sans animate-in slide-in-from-left duration-200"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div>
            <h2 className="font-heading font-black text-lg tracking-tight text-white">
              SLIDES ({SLIDE_REGISTRY.length})
            </h2>
            <p className="text-xs text-white/40 font-mono">Outline / Table of Contents</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-white/10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search slides..."
              className="w-full pl-9 pr-8 py-2 text-sm bg-white/10 border border-white/15 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-pres-accent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Slide List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
          {filtered.map((slide) => {
            const isCurrent = slide.index === currentIndex;
            return (
              <button
                key={slide.index}
                type="button"
                onClick={() => {
                  onSelectSlide(slide.index);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-pres-accent/20 border border-pres-accent/40 text-pres-accent shadow-lg"
                    : "hover:bg-white/10 text-white/80 hover:text-white border border-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isCurrent ? "text-pres-accent" : "text-white/40"
                    }`}
                  >
                    #{slide.number.toString().padStart(2, "0")}
                  </span>
                  <div>
                    <div className="text-sm font-semibold">{slide.title}</div>
                    <div className="text-[11px] font-mono text-white/40">{slide.section}</div>
                  </div>
                </div>
                {isCurrent ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/60" />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-white/[0.02] text-xs font-mono text-white/40 flex items-center justify-between">
          <span>{SLIDE_REGISTRY.length} SLIDES</span>
          <span>CTRL+1 TO TOGGLE</span>
        </div>
      </div>
    </div>
  );
};
