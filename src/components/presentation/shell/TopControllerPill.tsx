import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  Palette,
  Video,
  VideoOff,
  Volume2,
  VolumeX,
  Menu,
  Maximize,
  Minimize,
  Download,
} from "lucide-react";
import { ShareMenu } from "./ShareMenu";
import { ThemeMenu } from "./ThemeMenu";
import { SoundMenu } from "./SoundMenu";
import { PresenterMenu } from "./PresenterMenu";
import { presentationSound } from "@/lib/presentationSound";

interface TopControllerPillProps {
  currentIndex: number;
  totalSlides: number;
  activeSubStep?: number | null;
  totalSubSteps?: number;
  onNavigate: (index: number, step?: number) => void;
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  onOpenOverview: () => void;
  onOpenOutline: () => void;
  onOpenShortcuts: () => void;
  onToggleCamera: () => void;
  cameraStream: MediaStream | null;
  isInstallable?: boolean;
  onInstallPwa?: () => void;
  onPanelOpenChange?: (open: boolean) => void;
}

type ActivePanel = "share" | "theme" | "sound" | "presenter" | null;

export const TopControllerPill: React.FC<TopControllerPillProps> = ({
  currentIndex,
  totalSlides,
  activeSubStep = null,
  totalSubSteps = 0,
  onNavigate,
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
  onOpenOverview,
  onOpenOutline,
  onOpenShortcuts,
  onToggleCamera,
  cameraStream,
  isInstallable = false,
  onInstallPwa,
  onPanelOpenChange,
}) => {
  const pillRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundMuted, setSoundMuted] = useState(() => presentationSound.isMuted());

  const [activePanel, setActivePanel] = useState<ActivePanel>(null);

  useEffect(() => {
    onPanelOpenChange?.(activePanel !== null);
  }, [activePanel, onPanelOpenChange]);
  const [isLatched, setIsLatched] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isEditingCounter, setIsEditingCounter] = useState(false);
  const [counterInputValue, setCounterInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return presentationSound.subscribe(setSoundMuted);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    presentationSound.play("click");
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const hasSubStep = totalSubSteps > 0 && typeof activeSubStep === "number" && activeSubStep >= 1;
  const currentCounterText = hasSubStep ? `${currentIndex + 1}.${activeSubStep}` : String(currentIndex + 1);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activePanel) {
        e.preventDefault();
        e.stopPropagation();
        setActivePanel(null);
        setIsLatched(false);
      }
    };
    const handleOpenJumper = () => {
      setIsEditingCounter(true);
      setCounterInputValue(currentCounterText);
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 10);
    };
    const handleToggleTheme = () => {
      setActivePanel((prev) => {
        const closing = prev === "theme";
        setIsLatched(!closing);
        return closing ? null : "theme";
      });
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("riseup:open-jumper", handleOpenJumper);
    window.addEventListener("riseup:toggle-theme-menu", handleToggleTheme);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("riseup:open-jumper", handleOpenJumper);
      window.removeEventListener("riseup:toggle-theme-menu", handleToggleTheme);
    };
  }, [activePanel, currentCounterText]);

  const handlePanelHover = (panel: ActivePanel) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!isLatched) {
      setActivePanel(panel);
    }
  };

  const handlePanelClick = (panel: ActivePanel) => {
    presentationSound.play("click");
    if (activePanel === panel) {
      if (isLatched) {
        setActivePanel(null);
        setIsLatched(false);
      } else {
        setIsLatched(true);
      }
    } else {
      setActivePanel(panel);
      setIsLatched(true);
    }
  };

  const handlePillMouseLeave = () => {
    if (!isLatched) {
      closeTimerRef.current = setTimeout(() => {
        setActivePanel(null);
      }, 200);
    }
  };

  const commitJump = () => {
    const raw = counterInputValue.trim();
    if (raw.includes(".")) {
      const parts = raw.split(".");
      const sIdx = parseInt(parts[0], 10);
      const stepNo = parseInt(parts[1], 10);
      if (!isNaN(sIdx) && sIdx >= 1 && sIdx <= totalSlides) {
        onNavigate(sIdx - 1, isNaN(stepNo) ? undefined : stepNo);
      }
    } else {
      const parsed = parseInt(raw, 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= totalSlides) {
        onNavigate(parsed - 1);
      }
    }
    setIsEditingCounter(false);
    setCounterInputValue("");
  };

  const counterLabel = hasSubStep
    ? `${currentIndex + 1}.${activeSubStep} / ${totalSlides}`
    : `${currentIndex + 1} / ${totalSlides}`;

  const handleCounterClick = () => {
    setIsEditingCounter(true);
    setCounterInputValue(hasSubStep ? `${currentIndex + 1}.${activeSubStep}` : String(currentIndex + 1));
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 10);
  };

  return (
    <div
      ref={pillRef}
      onMouseEnter={() => {
        if (closeTimerRef.current) {
          clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
      }}
      onMouseLeave={handlePillMouseLeave}
      style={{ zoom: "var(--ui-inv-zoom, 1)" }}
      className="presentation-controls fixed top-5 right-5 z-[250] pointer-events-auto select-none"
    >
      <div className="flex items-center gap-0.5 bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/15 px-1.5 py-1 rounded-full shadow-lg text-white transition-all duration-300 ease-out">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label="Previous slide"
          className={`p-1 rounded-full transition-colors ${
            !canGoPrev
              ? "opacity-30 cursor-not-allowed text-white/40"
              : "text-white/85 hover:text-[#FFAE00] cursor-pointer"
          }`}
          title="Previous (ArrowLeft)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {isEditingCounter ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              commitJump();
            }}
            className="inline-flex items-center"
          >
            <input
              ref={inputRef}
              type="text"
              inputMode="decimal"
              value={counterInputValue}
              onChange={(e) => setCounterInputValue(e.target.value)}
              onBlur={commitJump}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setIsEditingCounter(false);
                }
              }}
              className="w-14 px-1 py-0.5 text-center bg-white/20 text-white rounded font-mono text-xs focus:outline-none focus:ring-1 focus:ring-[#FFAE00]"
              aria-label="Jump to slide number"
            />
          </form>
        ) : (
          <button
            type="button"
            onClick={handleCounterClick}
            title="Click to jump to slide (J)"
            aria-label={`Slide ${hasSubStep ? `${currentIndex + 1}.${activeSubStep}` : currentIndex + 1} of ${totalSlides}. Click to jump.`}
            className="px-1.5 text-xs font-medium tracking-wider text-white/80 font-mono hover:text-[#FFAE00] transition-colors cursor-pointer rounded py-0.5 tabular-nums"
          >
            {counterLabel}
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Next slide"
          className={`p-1 rounded-full transition-colors ${
            !canGoNext
              ? "opacity-30 cursor-not-allowed text-white/40"
              : "text-white/85 hover:text-[#FFAE00] cursor-pointer"
          }`}
          title="Next (Space / ArrowRight)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-0.5">
          <div className="w-[1px] h-3.5 bg-white/15 mx-0.5" />

          <button
            type="button"
            onClick={() => handlePanelClick("share")}
            onMouseEnter={() => handlePanelHover("share")}
            aria-label="Share slide"
            className={`p-1 rounded-full transition-colors cursor-pointer ${
              activePanel === "share"
                ? "bg-[#FFAE00] text-black shadow-sm"
                : "text-white/80 hover:text-[#FFAE00]"
            }`}
            title="Share presentation"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => handlePanelClick("theme")}
            onMouseEnter={() => handlePanelHover("theme")}
            aria-label="Theme palette"
            className={`p-1 rounded-full transition-colors cursor-pointer ${
              activePanel === "theme"
                ? "bg-[#FFAE00] text-black shadow-sm"
                : "text-white/80 hover:text-[#FFAE00]"
            }`}
            title="Theme palette (T)"
          >
            <Palette className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleCamera}
            aria-label={cameraStream ? "Stop camera" : "Start camera"}
            className={`p-1 rounded-full cursor-pointer transition-colors ${
              cameraStream
                ? "text-red-400 bg-red-500/20"
                : "text-white/80 hover:text-[#FFAE00]"
            }`}
            title={cameraStream ? "Hide camera (C / I)" : "Start camera (C / I)"}
          >
            {cameraStream ? <VideoOff className="w-3.5 h-3.5" /> : <Video className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => handlePanelClick("sound")}
            onMouseEnter={() => handlePanelHover("sound")}
            aria-label={soundMuted ? "Sound muted" : "Sound settings"}
            className={`p-1 rounded-full transition-colors cursor-pointer ${
              activePanel === "sound"
                ? "bg-[#FFAE00] text-black shadow-sm"
                : soundMuted
                  ? "text-red-400 hover:text-red-300"
                  : "text-white/80 hover:text-[#FFAE00]"
            }`}
            title="Sound settings"
          >
            {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <div className="w-[1px] h-3.5 bg-white/15 mx-0.5" />

          <button
            type="button"
            onClick={() => handlePanelClick("presenter")}
            onMouseEnter={() => handlePanelHover("presenter")}
            aria-label="Presenter menu"
            className={`p-1 rounded-full transition-colors cursor-pointer ${
              activePanel === "presenter"
                ? "bg-[#FFAE00] text-black shadow-sm"
                : "text-white/80 hover:text-[#FFAE00]"
            }`}
            title="Presenter menu"
          >
            <Menu className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          className="p-1 rounded-full text-white/80 hover:text-[#FFAE00] transition-colors cursor-pointer"
          title={isFullscreen ? "Exit fullscreen (F)" : "Enter fullscreen (F)"}
        >
          {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
        </button>

        {isInstallable && onInstallPwa && (
          <>
            <div className="w-[1px] h-3.5 bg-white/15 mx-0.5" />
            <button
              type="button"
              onClick={onInstallPwa}
              aria-label="Install App"
              className="p-1 rounded-full text-amber-300 hover:text-amber-200 cursor-pointer animate-pulse"
              title="Install App (Offline)"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>

      {activePanel === "share" && (
        <ShareMenu
          currentIndex={currentIndex}
          onClose={() => {
            setActivePanel(null);
            setIsLatched(false);
          }}
        />
      )}

      {activePanel === "theme" && (
        <ThemeMenu
          onClose={() => {
            setActivePanel(null);
            setIsLatched(false);
          }}
        />
      )}

      {activePanel === "sound" && (
        <SoundMenu
          onClose={() => {
            setActivePanel(null);
            setIsLatched(false);
          }}
        />
      )}

      {activePanel === "presenter" && (
        <PresenterMenu
          onClose={() => {
            setActivePanel(null);
            setIsLatched(false);
          }}
          onOpenOverview={onOpenOverview}
          onOpenOutline={onOpenOutline}
          onOpenShortcuts={onOpenShortcuts}
          onToggleCamera={onToggleCamera}
          onToggleFullscreen={toggleFullscreen}
          isFullscreen={isFullscreen}
          hasCamera={Boolean(cameraStream)}
        />
      )}
    </div>
  );
};
