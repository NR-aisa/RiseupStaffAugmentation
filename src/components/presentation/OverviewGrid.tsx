import React, { useState, useEffect, useRef } from "react";
import { Search, X, Check } from "lucide-react";
import { SLIDE_REGISTRY, SlideMeta } from "@/lib/slideRegistry";

interface OverviewGridProps {
  isOpen: boolean;
  currentIndex: number;
  onClose: () => void;
  onSelectSlide: (index: number) => void;
}

export const OverviewGrid: React.FC<OverviewGridProps> = ({
  isOpen,
  currentIndex,
  onClose,
  onSelectSlide,
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  // Keyboard navigation inside Overview
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "g" || e.key === "G") {
        if (e.target instanceof HTMLInputElement && e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanQuery = query.toLowerCase().trim();
  const filtered = cleanQuery
    ? SLIDE_REGISTRY.filter(
        (s) =>
          s.title.toLowerCase().includes(cleanQuery) ||
          s.section.toLowerCase().includes(cleanQuery) ||
          s.keywords.some((k) => k.toLowerCase().includes(cleanQuery)) ||
          s.number.toString() === cleanQuery
      )
    : SLIDE_REGISTRY;

  // Group by sections
  const sections = Array.from(new Set(filtered.map((s) => s.section)));

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/85 backdrop-blur-xl p-6 select-none"
      onClick={onClose}
    >
      <div
        ref={containerRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1240px] max-h-[90vh] flex flex-col rounded-3xl bg-[#090b12] border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden text-white font-sans"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <h2 className="text-[22px] font-heading font-black tracking-tight text-white">
              Slide Overview
            </h2>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-pres-accent/20 text-pres-accent border border-pres-accent/40">
              {filtered.length} / {SLIDE_REGISTRY.length} slides
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, section... (/)"
              className="w-full pl-10 pr-9 py-2 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-white/40 focus:outline-none focus:border-pres-accent transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Close overview (Esc / G)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Grid (Isolate scroll) */}
        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-7 custom-scrollbar overscroll-contain">
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-lg text-white/70">
                No slides match "<span className="text-pres-accent font-bold">{query}</span>".
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 px-4 py-2 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-all text-sm"
              >
                Clear search
              </button>
            </div>
          ) : (
            sections.map((sectionName) => {
              const sectionSlides = filtered.filter((s) => s.section === sectionName);
              return (
                <div key={sectionName} className="space-y-3">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-white/40 uppercase">
                    {sectionName} ({sectionSlides.length})
                  </h3>
                  <div className="grid grid-cols-4 gap-4">
                    {sectionSlides.map((slide) => {
                      const isCurrent = slide.index === currentIndex;
                      return (
                        <div
                          key={slide.index}
                          onClick={() => {
                            onSelectSlide(slide.index);
                            onClose();
                          }}
                          className={`group relative rounded-2xl p-4 transition-all duration-200 cursor-pointer border ${
                            isCurrent
                              ? "bg-pres-accent/15 border-pres-accent shadow-[0_0_20px_rgba(255,173,1,0.35)]"
                              : "bg-white/[0.04] border-white/10 hover:border-white/30 hover:bg-white/[0.08]"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-mono font-bold text-white/50 group-hover:text-white transition-colors">
                              #{slide.number.toString().padStart(2, "0")}
                            </span>
                            {isCurrent && (
                              <span className="flex items-center gap-1 text-[11px] font-mono font-black text-pres-accent px-2 py-0.5 rounded-md bg-pres-accent/20 border border-pres-accent/30">
                                <Check className="w-3 h-3 stroke-[3]" /> CURRENT
                              </span>
                            )}
                          </div>
                          <div className="font-heading font-bold text-[16px] leading-tight text-white group-hover:text-pres-accent transition-colors">
                            {slide.title}
                          </div>
                          <div className="mt-2 text-[12px] text-white/40 font-mono">
                            {slide.section}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-8 py-4 border-t border-white/10 bg-white/[0.02] text-xs font-mono text-white/40">
          <div>Press [G] or [Esc] to close · [/] to search</div>
          <div>Click card to jump immediately</div>
        </div>
      </div>
    </div>
  );
};
