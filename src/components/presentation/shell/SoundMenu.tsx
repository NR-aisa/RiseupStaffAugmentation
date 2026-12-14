import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Volume1, Play } from "lucide-react";
import { presentationSound } from "@/lib/presentationSound";

interface SoundMenuProps {
  onClose: () => void;
}

/**
 * Sound Settings Panel — Mute toggle, volume presets, and preview sound.
 */
export const SoundMenu: React.FC<SoundMenuProps> = ({ onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(() => presentationSound.isMuted());
  const [volume, setVolume] = useState(() => (presentationSound.isMuted() ? 0 : 100));

  useEffect(() => {
    return presentationSound.subscribe((mutedState) => {
      setIsMuted(mutedState);
      if (mutedState) {
        setVolume(0);
      } else if (volume === 0) {
        setVolume(100);
      }
    });
  }, [volume]);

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

  const toggleMute = () => {
    const nextMuted = !isMuted;
    presentationSound.setMuted(nextMuted);
    setIsMuted(nextMuted);
    if (nextMuted) {
      setVolume(0);
    } else {
      setVolume(100);
      presentationSound.play("click");
    }
  };

  const applyPreset = (presetPercent: number) => {
    setVolume(presetPercent);
    if (presetPercent === 0) {
      presentationSound.setMuted(true);
      setIsMuted(true);
    } else {
      presentationSound.setMuted(false);
      setIsMuted(false);
      presentationSound.play("click");
    }
  };

  const handleTestSound = () => {
    presentationSound.play("transition");
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Sound settings panel"
      className="absolute top-full right-0 mt-2.5 w-[250px] rounded-2xl bg-black/90 backdrop-blur-xl border border-white/15 p-3.5 shadow-2xl z-[300] text-white flex flex-col gap-3 pointer-events-auto"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-red-400" />
          ) : volume < 50 ? (
            <Volume1 className="w-4 h-4 text-[#FFAE00]" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#FFAE00]" />
          )}
          <span className="text-[12px] font-bold tracking-wider font-heading uppercase text-white/90">
            Sound Settings
          </span>
        </div>
        <button
          type="button"
          onClick={toggleMute}
          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
            isMuted
              ? "bg-red-500/20 text-red-300 border border-red-500/40"
              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
          }`}
        >
          {isMuted ? "Muted" : "Active"}
        </button>
      </div>

      <div>
        <div className="flex items-center justify-between text-[11px] text-white/60 mb-1 font-mono">
          <span>VOLUME</span>
          <span className="text-white font-bold">{isMuted ? "0%" : `${volume}%`}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={isMuted ? 0 : volume}
          onChange={(e) => applyPreset(parseInt(e.target.value, 10))}
          className="w-full accent-[#FFAE00] cursor-pointer bg-white/20 h-1.5 rounded-lg"
          aria-label="Presentation volume slider"
        />
      </div>

      <div>
        <div className="text-[10px] font-mono text-white/50 mb-1.5 uppercase">Presets</div>
        <div className="grid grid-cols-5 gap-1">
          {[0, 30, 50, 80, 100].map((preset) => {
            const isSelected = isMuted ? preset === 0 : volume === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`py-1 text-[11px] font-mono font-medium rounded-md transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#FFAE00] text-black font-bold shadow-sm"
                    : "bg-white/5 text-white/70 hover:bg-white/15 hover:text-white"
                }`}
              >
                {preset}%
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={handleTestSound}
        className="w-full mt-1 flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[12px] font-semibold text-white/90 hover:text-white transition-all cursor-pointer"
      >
        <Play className="w-3.5 h-3.5 text-[#FFAE00]" />
        <span>Test sound (preview)</span>
      </button>
    </div>
  );
};
