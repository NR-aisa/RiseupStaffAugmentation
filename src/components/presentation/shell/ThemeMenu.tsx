import React, { useEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";
import { toast } from "sonner";
import { presentationSound } from "@/lib/presentationSound";
import { THEME_PRESETS, applyTheme, getActiveTheme } from "@/lib/themeEngine";

interface ThemeMenuProps {
  onClose: () => void;
}

/**
 * Theme Palette Panel — preserves all Riseup Presentation theme presets.
 */
export const ThemeMenu: React.FC<ThemeMenuProps> = ({ onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentTheme, setCurrentTheme] = useState(() => getActiveTheme());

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

  const selectTheme = (themeId: string, name: string) => {
    presentationSound.play("click");
    setCurrentTheme(themeId);
    applyTheme(themeId);
    toast.success(`Theme set to ${name}`);
    onClose();
  };

  return (
    <div
      ref={containerRef}
      role="menu"
      aria-label="Theme palette menu"
      className="absolute top-full right-0 mt-2.5 w-[280px] max-h-[380px] overflow-y-auto rounded-2xl bg-black/90 backdrop-blur-xl border border-white/15 p-2 shadow-2xl z-[300] text-white flex flex-col gap-1 pointer-events-auto"
    >
      <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 border-b border-white/10 mb-1">
        <div className="flex items-center gap-2">
          <Palette className="w-3.5 h-3.5 text-[#FFAE00]" />
          <span className="text-[11px] font-bold tracking-wider font-heading uppercase text-white/70">
            Themes ({THEME_PRESETS.length})
          </span>
        </div>
        <span className="text-[10px] font-mono text-white/40">Instant Switch</span>
      </div>

      <div className="flex flex-col gap-0.5">
        {THEME_PRESETS.map((theme) => {
          const isSelected = currentTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              role="menuitem"
              onClick={() => selectTheme(theme.id, theme.name)}
              className={`flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-[12.5px] transition-colors cursor-pointer ${
                isSelected
                  ? "bg-white/15 text-white font-semibold"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex items-center -space-x-1 shrink-0">
                  {theme.swatch.slice(0, 3).map((hex, i) => (
                    <span
                      key={i}
                      className="w-3 h-3 rounded-full border border-black/40"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <div className="min-w-0">
                  <div className="truncate flex items-center gap-1.5">
                    <span>{theme.name}</span>
                    {theme.appearance === "light" && (
                      <span className="text-[9px] px-1 py-0.2 bg-white/20 rounded font-mono">
                        Light
                      </span>
                    )}
                  </div>
                </div>
              </div>
              {isSelected && <Check className="w-3.5 h-3.5 text-[#FFAE00] shrink-0" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
