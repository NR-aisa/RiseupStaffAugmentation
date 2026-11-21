import React from "react";
import { THEME_PRESETS, applyTheme, getActiveTheme } from "@/lib/themeEngine";
import { Check } from "lucide-react";
import { toast } from "sonner";

interface ThemeMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThemeMenu: React.FC<ThemeMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const currentTheme = getActiveTheme();

  const handleSelect = (themeId: string, name: string) => {
    applyTheme(themeId);
    toast.success(`Theme set to ${name}`);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="absolute right-0 top-full mt-2 w-80 rounded-2xl bg-[#0b0d17]/95 border border-white/20 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)] backdrop-blur-xl text-white font-sans z-[300] animate-in fade-in slide-in-from-top-2 duration-150"
    >
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
        <h3 className="font-heading font-bold text-sm tracking-wide text-white">
          Themes ({THEME_PRESETS.length} palettes)
        </h3>
        <span className="text-[11px] font-mono text-white/40">Instant Switch</span>
      </div>

      <div className="max-h-[360px] overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
        {THEME_PRESETS.map((t) => {
          const isSelected = t.id === currentTheme;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelect(t.id, t.name)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all text-left cursor-pointer border ${
                isSelected
                  ? "bg-white/15 border-white/40 text-white"
                  : "bg-white/[0.03] border-white/5 hover:bg-white/10 hover:border-white/20 text-white/80 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {/* Palette Swatch Preview */}
                <div className="flex items-center -space-x-1">
                  {t.swatch.slice(0, 3).map((hex, i) => (
                    <span
                      key={i}
                      className="w-3.5 h-3.5 rounded-full border border-black/40 shadow-sm"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <div>
                  <div className="text-xs font-bold leading-tight flex items-center gap-1.5">
                    {t.name}
                    {t.appearance === "light" && (
                      <span className="text-[9px] px-1 py-0.2 bg-white/20 rounded font-mono">
                        Light
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-white/40 line-clamp-1">
                    {t.description}
                  </div>
                </div>
              </div>

              {isSelected && <Check className="w-4 h-4 text-pres-accent stroke-[3] shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
