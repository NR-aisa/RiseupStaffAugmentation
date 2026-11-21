import React from "react";
import { Grid, HelpCircle, Palette, Sparkles, BookOpen } from "lucide-react";

interface PresenterMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOverview: () => void;
  onOpenOutline: () => void;
  onOpenTheme: () => void;
  onOpenShortcuts: () => void;
}

export const PresenterMenu: React.FC<PresenterMenuProps> = ({
  isOpen,
  onClose,
  onOpenOverview,
  onOpenOutline,
  onOpenTheme,
  onOpenShortcuts,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="absolute right-0 top-full mt-2 w-72 rounded-2xl bg-[#0b0d17]/95 border border-white/20 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] backdrop-blur-xl text-white font-sans z-[300] animate-in fade-in slide-in-from-top-2 duration-150 space-y-1"
    >
      <div className="px-3 py-2 border-b border-white/10 mb-1">
        <h3 className="font-heading font-black text-xs uppercase tracking-wider text-white/50">
          Presenter Menu
        </h3>
      </div>

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenOverview();
        }}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-white/10 text-white/90 hover:text-white transition-all text-xs font-semibold cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Grid className="w-4 h-4 text-pres-accent" />
          <span>Slide Overview</span>
        </div>
        <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white/10 text-white/60">
          G
        </kbd>
      </button>

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenOutline();
        }}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-white/10 text-white/90 hover:text-white transition-all text-xs font-semibold cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-4 h-4 text-blue-400" />
          <span>Slide Outline</span>
        </div>
        <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white/10 text-white/60">
          Ctrl+1
        </kbd>
      </button>

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenTheme();
        }}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-white/10 text-white/90 hover:text-white transition-all text-xs font-semibold cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <Palette className="w-4 h-4 text-purple-400" />
          <span>Theme Palettes</span>
        </div>
        <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white/10 text-white/60">
          T
        </kbd>
      </button>

      <button
        type="button"
        onClick={() => {
          onClose();
          onOpenShortcuts();
        }}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-white/10 text-white/90 hover:text-white transition-all text-xs font-semibold cursor-pointer"
      >
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-4 h-4 text-emerald-400" />
          <span>Keyboard Map</span>
        </div>
        <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white/10 text-white/60">
          /
        </kbd>
      </button>
    </div>
  );
};
