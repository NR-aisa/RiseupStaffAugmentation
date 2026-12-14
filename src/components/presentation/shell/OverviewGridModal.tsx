import React, { useState, useEffect, useRef } from "react";
import { Search, X, CheckCircle2 } from "lucide-react";
import { SLIDES_METADATA } from "@/components/presentation/SlideNavigation";
import { SLIDE_REGISTRY } from "@/lib/slideRegistry";
import { presentationSound } from "@/lib/presentationSound";

interface OverviewGridModalProps {
  isOpen: boolean;
  currentIndex: number;
  onNavigate: (index: number, step?: number) => void;
  onClose: () => void;
}

export const OverviewGridModal: React.FC<OverviewGridModalProps> = ({
  isOpen,
  currentIndex,
  onNavigate,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setSearchQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" ||
        (e.key === "g" && !e.ctrlKey && !e.metaKey && !e.altKey && document.activeElement !== searchInputRef.current)
      ) {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        e.stopPropagation();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = searchQuery.toLowerCase().trim();

  // Build section groups from Riseup Presentation's 13-slide registry + metadata
  const sectionOrder = Array.from(new Set(SLIDES_METADATA.map((s) => s.section)));
  const groupedSections = sectionOrder
    .map((sec) => {
      const slides = SLIDES_METADATA.map((meta, idx) => ({
        ...meta,
        index: idx,
        keywords: SLIDE_REGISTRY[idx]?.keywords ?? [],
      })).filter(
        (s) =>
          s.section === sec &&
          (q === "" ||
            s.title.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.section.toLowerCase().includes(q) ||
            s.keywords.some((k) => k.toLowerCase().includes(q)) ||
            s.subSteps?.some((sub) => sub.toLowerCase().includes(q))),
      );
      return { section: sec, slides };
    })
    .filter((grp) => grp.slides.length > 0);

  const totalMatchingSlides = groupedSections.reduce((acc, grp) => acc + grp.slides.length, 0);

  const handleSelectSlide = (index: number, step?: number) => {
    presentationSound.play("transition");
    onNavigate(index, step);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Slide overview"
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-3xl bg-[#0c0d12] border border-white/15 shadow-2xl overflow-hidden pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
        style={{ overscrollBehavior: "contain", touchAction: "pan-y" }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-white/10 bg-white/[0.02]">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold font-heading text-white">Slide Overview</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFAE00]/15 border border-[#FFAE00]/30 text-[#FFAE00] font-mono text-xs font-semibold">
                {totalMatchingSlides} / {SLIDES_METADATA.length} slides
              </span>
            </div>
            <p className="text-xs text-white/50 mt-1">
              Jump to any slide or search by title, section, or keyword.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search slides... (/)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 sm:w-64 pl-9 pr-8 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#FFAE00] focus:ring-1 focus:ring-[#FFAE00] transition-all font-sans"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close overview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-6">
          {groupedSections.length === 0 ? (
            <div className="py-16 text-center text-white/50">
              <p className="text-base font-semibold">No slides match &ldquo;{searchQuery}&rdquo;</p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="mt-3 text-xs text-[#FFAE00] hover:underline cursor-pointer"
              >
                Clear search filter
              </button>
            </div>
          ) : (
            groupedSections.map((group) => (
              <div key={group.section} className="space-y-3">
                <div className="text-[11px] font-mono tracking-wider uppercase text-white/45 font-bold">
                  {group.section}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {group.slides.map((slide) => {
                    const isCurrent = slide.index === currentIndex;
                    const slideNo = String(slide.index + 1).padStart(2, "0");
                    return (
                      <button
                        key={slide.index}
                        type="button"
                        onClick={() => handleSelectSlide(slide.index)}
                        className={`group relative flex flex-col justify-between p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                          isCurrent
                            ? "bg-white/10 border-2 border-[#FFAE00] shadow-[0_0_20px_rgba(255,174,0,0.2)]"
                            : "bg-white/[0.03] border border-white/10 hover:bg-white/[0.07] hover:border-white/20"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-xs font-bold text-white/40 group-hover:text-white/70 transition-colors">
                              SLIDE {slideNo}
                            </span>
                            {isCurrent && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFAE00]/20 text-[#FFAE00] text-[10px] font-bold font-mono">
                                <CheckCircle2 className="w-3 h-3" /> CURRENT
                              </span>
                            )}
                          </div>
                          <div className="text-sm font-bold font-heading text-white group-hover:text-[#FFAE00] transition-colors leading-snug">
                            {slide.title}
                          </div>
                          <p className="text-xs text-white/60 mt-1.5 leading-relaxed line-clamp-2">
                            {slide.description}
                          </p>
                        </div>

                        {slide.subSteps && slide.subSteps.length > 0 && (
                          <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5">
                            {slide.subSteps.map((step, sIdx) => (
                              <span
                                key={sIdx}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSelectSlide(slide.index, sIdx + 1);
                                }}
                                className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 hover:bg-pres-accent hover:text-black text-white/70 font-mono transition-colors cursor-pointer"
                              >
                                {slide.index + 1}.{sIdx + 1} {step}
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between px-6 py-3 border-t border-white/10 bg-white/[0.02] text-[11px] font-mono text-white/40">
          <div className="flex items-center gap-3">
            <span>← → Navigate</span>
            <span>·</span>
            <span>Enter Open</span>
            <span>·</span>
            <span>Esc Close</span>
          </div>
          <div className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">G</kbd>
            <span>Toggle Overview</span>
          </div>
        </div>
      </div>
    </div>
  );
};
