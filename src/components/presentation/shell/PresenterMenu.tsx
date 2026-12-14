import React, { useEffect, useRef } from "react";
import { Grid, ListOrdered, Keyboard, Video, Maximize, Minimize } from "lucide-react";
import { presentationSound } from "@/lib/presentationSound";

interface PresenterMenuProps {
  onClose: () => void;
  onOpenOverview: () => void;
  onOpenOutline: () => void;
  onOpenShortcuts: () => void;
  onToggleCamera: () => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
  hasCamera: boolean;
}

export const PresenterMenu: React.FC<PresenterMenuProps> = ({
  onClose,
  onOpenOverview,
  onOpenOutline,
  onOpenShortcuts,
  onToggleCamera,
  onToggleFullscreen,
  isFullscreen,
  hasCamera,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const timer = setTimeout(() => {
      window.addEventListener("mousedown", handleOutsideDown);
    }, 10);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousedown", handleOutsideDown);
    };
  }, [onClose]);

  const handleAction = (e: React.MouseEvent, action: () => void) => {
    e.preventDefault();
    e.stopPropagation();
    presentationSound.play("click");
    onClose();
    requestAnimationFrame(() => {
      action();
    });
  };

  return (
    <div
      ref={containerRef}
      role="menu"
      aria-label="Presenter menu"
      className="absolute top-full right-0 mt-2.5 w-[250px] rounded-2xl bg-black/90 backdrop-blur-xl border border-white/15 p-2 shadow-2xl z-[300] text-white flex flex-col gap-1 pointer-events-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-white/40 border-b border-white/10 mb-0.5">
        Presenter Tools
      </div>

      <button
        type="button"
        role="menuitem"
        onClick={(e) => handleAction(e, onOpenOverview)}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Grid className="w-4 h-4 text-[#FFAE00]" />
          <span className="text-[13px] font-semibold text-white/90">Slide Overview</span>
        </div>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-white/60">G</kbd>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={(e) => handleAction(e, onOpenOutline)}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <ListOrdered className="w-4 h-4 text-[#FFAE00]" />
          <span className="text-[13px] font-semibold text-white/90">Table of Contents</span>
        </div>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-white/60">Ctrl+1</kbd>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={(e) => handleAction(e, onOpenShortcuts)}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Keyboard className="w-4 h-4 text-[#FFAE00]" />
          <span className="text-[13px] font-semibold text-white/90">Keyboard Shortcuts</span>
        </div>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-white/60">/</kbd>
      </button>

      <div className="my-1 border-t border-white/10" />

      <button
        type="button"
        role="menuitem"
        onClick={(e) => handleAction(e, onToggleCamera)}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Video className={`w-4 h-4 ${hasCamera ? "text-red-400" : "text-[#FFAE00]"}`} />
          <span className="text-[13px] font-semibold text-white/90">
            {hasCamera ? "Stop Camera" : "Start Camera"}
          </span>
        </div>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-white/60">C / I</kbd>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={(e) => handleAction(e, onToggleFullscreen)}
        className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          {isFullscreen ? (
            <Minimize className="w-4 h-4 text-[#FFAE00]" />
          ) : (
            <Maximize className="w-4 h-4 text-[#FFAE00]" />
          )}
          <span className="text-[13px] font-semibold text-white/90">
            {isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          </span>
        </div>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-white/60">F</kbd>
      </button>
    </div>
  );
};
