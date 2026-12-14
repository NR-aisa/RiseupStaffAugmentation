import React, { useState, useEffect, useRef } from "react";
import { X, Search, ChevronRight, Check } from "lucide-react";
import { SLIDES_METADATA } from "@/components/presentation/SlideNavigation";
import { presentationSound } from "@/lib/presentationSound";

interface SlideOutlineDrawerProps {
  isOpen: boolean;
  currentIndex: number;
  onNavigate: (index: number, step?: number) => void;
  onClose: () => void;
}

export const SlideOutlineDrawer: React.FC<SlideOutlineDrawerProps> = ({
  isOpen,
  currentIndex,
  onNavigate,
  onClose,
}) => {
  const [search, setSearch] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || (e.key === "1" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = search.toLowerCase().trim();
  const filteredSlides = SLIDES_METADATA.map((s, idx) => ({
    ...s,
    originalIndex: idx,
  })).filter(
    (s) =>
      s.title.toLowerCase().includes(q) ||
      `slide ${s.originalIndex + 1}`.includes(q) ||
      s.section.toLowerCase().includes(q) ||
      s.subSteps?.some((sub) => sub.toLowerCase().includes(q)),
  );

  const handleSelect = (idx: number, step?: number) => {
    presentationSound.play("transition");
    onNavigate(idx, step);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[500] flex bg-black/60 backdrop-blur-sm pointer-events-auto"
      onClick={onClose}
    >
      <div
        className="w-80 sm:w-96 h-full bg-[#0c0d12]/95 border-r border-white/15 shadow-2xl flex flex-col pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div>
            <div className="text-sm font-bold font-heading text-white">Table of Contents</div>
            <div className="text-[11px] font-mono text-white/50">Press Ctrl+1 to toggle</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 border-b border-white/10">
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Filter outline..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#FFAE00]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredSlides.map((slide) => {
            const isCurrent = slide.originalIndex === currentIndex;
            const slideNo = String(slide.originalIndex + 1).padStart(2, "0");
            return (
              <div key={slide.originalIndex} className="rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => handleSelect(slide.originalIndex)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                    isCurrent
                      ? "bg-[#FFAE00]/15 text-[#FFAE00] border border-[#FFAE00]/30 font-semibold"
                      : "hover:bg-white/5 text-white/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-[11px] font-mono font-bold text-white/40">
                      {slideNo}
                    </span>
                    <span className="text-xs truncate">{slide.title}</span>
                  </div>
                  {isCurrent ? (
                    <Check className="w-3.5 h-3.5 text-[#FFAE00] shrink-0" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-white/30 shrink-0" />
                  )}
                </button>

                {slide.subSteps && slide.subSteps.length > 0 && (
                  <div className="pl-6 pr-2 py-1 space-y-1">
                    {slide.subSteps.map((step, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => handleSelect(slide.originalIndex, sIdx + 1)}
                        className="w-full text-left text-[11px] text-white/50 hover:text-white py-1 px-2 rounded-lg hover:bg-white/5 truncate block cursor-pointer transition-colors"
                      >
                        {slide.originalIndex + 1}.{sIdx + 1} {step}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
