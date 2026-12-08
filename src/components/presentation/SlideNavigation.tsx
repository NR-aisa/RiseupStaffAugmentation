import "@/types/navigation";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, Share2, Maximize, Minimize, Check, Volume2, VolumeX, Video, VideoOff, ShieldAlert, Download, Palette, Menu, Grid } from "lucide-react";
import { toast } from "sonner";
import { presentationSound } from "@/lib/presentationSound";
import { CameraBubble } from "@/components/presentation/CameraBubble";
import { OverviewGrid } from "@/components/presentation/OverviewGrid";
import { SlideOutline } from "@/components/presentation/SlideOutline";
import { ThemeMenu } from "@/components/presentation/ThemeMenu";
import { PresenterMenu } from "@/components/presentation/PresenterMenu";
import { KeyboardShortcutsModal } from "@/components/presentation/KeyboardShortcutsModal";
import { SLIDE_REGISTRY } from "@/lib/slideRegistry";

interface SlideNavigationProps {
  currentIndex: number;
  totalSlides: number;
  onNavigate: (index: number) => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const SlideNavigation: React.FC<SlideNavigationProps> = ({
  currentIndex,
  totalSlides,
  onNavigate,
  onNext,
  onPrev,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [gateTooltip, setGateTooltip] = useState<string | null>(null);
  const [gateStep, setGateStep] = useState<number | null>(null);
  const [soundMuted, setSoundMuted] = useState(() => presentationSound.isMuted());
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<null | "denied" | "notfound" | "other">(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [hasVisitedPyramid, setHasVisitedPyramid] = useState(false);

  // Shell Spec: Overview, Outline, Themes, Presenter, Shortcuts State
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [presenterOpen, setPresenterOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [jumpInputOpen, setJumpInputOpen] = useState(false);
  const [jumpInputValue, setJumpInputValue] = useState("");
  const jumpInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentIndex >= 5) {
      setHasVisitedPyramid(true);
    }
  }, [currentIndex]);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  }, []);

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setIsInstallable(false);
      setDeferredPrompt(null);
      toast.success("Riseup Pitch Deck installed successfully!");
    }
  };

  useEffect(() => presentationSound.subscribe(setSoundMuted), []);

  const [visitedSlides, setVisitedSlides] = useState<Set<number>>(() => new Set([currentIndex]));
  useEffect(() => {
    setVisitedSlides((prev) => {
      if (prev.has(currentIndex)) return prev;
      const next = new Set(prev);
      next.add(currentIndex);
      return next;
    });
  }, [currentIndex]);

  // Stop the webcam if the navigation unmounts while it is live
  useEffect(() => {
    return () => {
      setCameraStream((s) => {
        if (s) s.getTracks().forEach((tr) => tr.stop());
        return null;
      });
    };
  }, []);

  // Poll for interactive gate tooltip state (Batch 87: also track the
  // gate step, so the pyramid sub-dots can light up as steps are reached)
  useEffect(() => {
    const updateGate = () => {
      if (typeof window === "undefined") return;
      const gate = window.__slideNavigationGate;
      if (gate && gate.tooltip) {
        setGateTooltip(gate.tooltip);
      } else {
        setGateTooltip(null);
      }
      setGateStep(typeof gate?.step === "number" ? gate.step : null);
    };

    updateGate();
    const timer = setInterval(updateGate, 250);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < totalSlides - 1;

  const goPrev = useCallback(() => {
    if (onPrev) {
      onPrev();
      return;
    }
    if (canGoPrev) {
      onNavigate(currentIndex - 1);
    }
  }, [canGoPrev, currentIndex, onNavigate, onPrev]);

  const goNext = useCallback(() => {
    if (onNext) {
      onNext();
      return;
    }
    const gate = window.__slideNavigationGate;
    if (gate && typeof gate.trigger === "function") {
      const isHandled = gate.trigger();
      if (isHandled) {
        return;
      }
    }

    if (canGoNext) {
      onNavigate(currentIndex + 1);
    }
  }, [canGoNext, currentIndex, onNavigate, onNext]);

  // Fullscreen toggle
  const toggleFullscreen = useCallback(() => {
    presentationSound.play("click");
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
      }
    }
  }, []);


  // Touch swipe support
  useEffect(() => {
    let startX = 0;
    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const deltaX = e.changedTouches[0].clientX - startX;
      const deltaY = e.changedTouches[0].clientY - startY;

      if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
        if (deltaX < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goNext, goPrev]);

  // Share handler
  const handleShare = () => {
    presentationSound.play("click");
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleSound = () => {
    const nextMuted = !soundMuted;
    presentationSound.setMuted(nextMuted);
    if (!nextMuted) presentationSound.play("reveal");
  };

  // FB-05: "Start camera" presenter webcam overlay (mirrors the reference deck).
  // Not a recorder: opens the device webcam as a draggable bubble over the slides.
  const toggleCamera = useCallback(async () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((tr) => tr.stop());
      setCameraStream(null);
      return;
    }
    setCameraError(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      stream.getVideoTracks()[0]?.addEventListener("ended", () => setCameraStream(null));
      setCameraStream(stream);
    } catch (err) {
      // Batch 101: name the failure instead of one generic notice.
      // NotAllowedError = permission denied; NotFoundError /
      // OverconstrainedError = no matching camera; anything else
      // (unsupported API, blocked frame) = other.
      const name = (err as { name?: string } | null)?.name;
      setCameraError(
        name === "NotAllowedError"
          ? "denied"
          : name === "NotFoundError" || name === "OverconstrainedError"
            ? "notfound"
            : "other",
      );
    }
  }, [cameraStream]);

  // Keyboard navigation & Shell Spec Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      // Comparison overlay owns the keyboard while open
      if (window.__comparisonOpen) return;

      // Shell Spec: Overview Grid Toggle 'g' or 'G'
      if ((e.key === "g" || e.key === "G") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setOverviewOpen((v) => !v);
        setThemeOpen(false);
        setPresenterOpen(false);
        return;
      }

      // Shell Spec: Outline Sidebar Toggle 'Ctrl+1' / 'Cmd+1'
      if ((e.ctrlKey || e.metaKey) && e.key === "1") {
        e.preventDefault();
        setOutlineOpen((v) => !v);
        return;
      }

      // Shell Spec: Theme Picker Toggle 't' or 'T'
      if ((e.key === "t" || e.key === "T") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setThemeOpen((v) => !v);
        setPresenterOpen(false);
        return;
      }

      // Shell Spec: Shortcuts Map '/'
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setShortcutsOpen((v) => !v);
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      } else if ((e.key === "c" || e.key === "C") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        // Batch 101 (owner: camera shortcuts): C toggles the camera,
        // mirroring F for fullscreen. Modifier-guarded so Ctrl+C
        // (copy) is never hijacked.
        e.preventDefault();
        toggleCamera();
      } else if ((e.key === "m" || e.key === "M") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        presentationSound.setMuted(!presentationSound.isMuted());
      } else if (e.key === "Home") {
        e.preventDefault();
        onNavigate(0);
      } else if (e.key === "End") {
        e.preventDefault();
        onNavigate(totalSlides - 1);
      } else if (e.key === "Escape") {
        setIsFullscreen(false);
        setOverviewOpen(false);
        setOutlineOpen(false);
        setThemeOpen(false);
        setPresenterOpen(false);
        setShortcutsOpen(false);
        setJumpInputOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, toggleFullscreen, toggleCamera, onNavigate, totalSlides]);

  // Mouse Back (button 3) and Forward (button 4) hardware button navigation
  useEffect(() => {
    const handleMouseAux = (e: MouseEvent) => {
      // If the comparison overlay is open, let its own listener handle button 3 to close it
      if (window.__comparisonOpen) return;

      if (e.button === 3) {
        // Standard mouse Back button
        e.preventDefault();
        e.stopPropagation();
        goPrev();
      } else if (e.button === 4) {
        // Standard mouse Forward button
        e.preventDefault();
        e.stopPropagation();
        goNext();
      }
    };

    // Listen on pointerup / mouseup with capture to reliably intercept hardware button clicks
    window.addEventListener("mouseup", handleMouseAux, { capture: true });
    window.addEventListener("pointerup", handleMouseAux, { capture: true });
    return () => {
      window.removeEventListener("mouseup", handleMouseAux, { capture: true });
      window.removeEventListener("pointerup", handleMouseAux, { capture: true });
    };
  }, [goNext, goPrev]);

  // Browser History Back/Forward (popstate) navigation support
  useEffect(() => {
    const handlePopState = () => {
      if (window.__comparisonOpen) return;

      try {
        const params = new URLSearchParams(window.location.search);
        const slideParam = params.get("slide");
        if (slideParam) {
          const parsed = parseInt(slideParam, 10);
          if (!isNaN(parsed) && parsed >= 1 && parsed <= totalSlides) {
            const targetIndex = parsed - 1;
            if (targetIndex !== currentIndex) {
              onNavigate(targetIndex);
            }
          }
        }
      } catch {
        // Ignore iframe sandbox restrictions
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [currentIndex, totalSlides, onNavigate]);

  const stopCamera = useCallback(() => {
    setCameraStream((s) => {
      if (s) s.getTracks().forEach((tr) => tr.stop());
      return null;
    });
  }, []);

  return (
    <>
      {/* Top-Right Control Bar */}
      <div className="presentation-controls fixed top-6 right-6 z-[250] pointer-events-auto flex items-center gap-1 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 shadow-2xl text-white">
        {/* Previous */}
        <button
          type="button"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Previous slide"
          className="presentation-control p-1.5 rounded-full disabled:opacity-30 disabled:cursor-not-allowed text-white/90 hover:text-pres-accent cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Counter (Editable textbox on click) */}
        {jumpInputOpen ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const num = parseInt(jumpInputValue, 10);
              if (!isNaN(num) && num >= 1 && num <= totalSlides) {
                onNavigate(num - 1);
              }
              setJumpInputOpen(false);
            }}
            className="inline-block"
          >
            <input
              ref={jumpInputRef}
              type="text"
              value={jumpInputValue}
              onChange={(e) => setJumpInputValue(e.target.value)}
              onBlur={() => setJumpInputOpen(false)}
              className="w-12 px-1 text-center text-xs font-mono font-bold bg-white/20 border border-pres-accent rounded text-white focus:outline-none"
              autoFocus
            />
          </form>
        ) : (
          <span
            onClick={() => {
              setJumpInputValue((currentIndex + 1).toString());
              setJumpInputOpen(true);
            }}
            title="Click to jump to slide number"
            className="px-2 text-xs font-medium tracking-wider text-white/70 font-mono select-none hover:text-pres-accent cursor-pointer"
          >
            {gateStep !== null ? `${currentIndex + 1}.${gateStep}` : currentIndex + 1} / {totalSlides}
          </span>
        )}

        {/* Next */}
        <button
          type="button"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Next slide"
          className="presentation-control p-1.5 rounded-full disabled:opacity-30 disabled:cursor-not-allowed text-white/90 hover:text-pres-accent cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Divider */}
        <div className="w-[1px] h-4 bg-white/20 mx-1" />

        {/* Overview Grid Toggle */}
        <button
          type="button"
          onClick={() => {
            setOverviewOpen((v) => !v);
            setThemeOpen(false);
            setPresenterOpen(false);
          }}
          aria-label="Overview Grid"
          className={`presentation-control p-1.5 rounded-full cursor-pointer ${
            overviewOpen ? "text-pres-accent bg-white/10" : "text-white/90 hover:text-pres-accent"
          }`}
          title="Slide Overview (G)"
        >
          <Grid className="w-4 h-4" />
        </button>

        {/* Theme Palette Toggle */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setThemeOpen((v) => !v);
              setPresenterOpen(false);
            }}
            aria-label="Theme palette"
            className={`presentation-control p-1.5 rounded-full cursor-pointer ${
              themeOpen ? "text-pres-accent bg-white/10" : "text-white/90 hover:text-pres-accent"
            }`}
            title="Theme Palette (T)"
          >
            <Palette className="w-4 h-4" />
          </button>
          <ThemeMenu isOpen={themeOpen} onClose={() => setThemeOpen(false)} />
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundMuted ? "Enable presentation sound" : "Mute presentation sound"}
          className="presentation-control p-1.5 rounded-full text-white/90 hover:text-pres-accent cursor-pointer"
          title={soundMuted ? "Enable sound" : "Mute sound"}
        >
          {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {/* Camera (FB-05) */}
        <button
          type="button"
          onClick={toggleCamera}
          aria-label={cameraStream ? "Stop camera" : "Start camera"}
          className={`presentation-control p-1.5 rounded-full cursor-pointer ${
            cameraStream ? "text-red-400 hover:text-red-300" : "text-white/90 hover:text-pres-accent"
          }`}
          title={cameraStream ? "Stop camera (C)" : "Start camera (C)"}
        >
          {cameraStream ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
        </button>

        {/* Presenter Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setPresenterOpen((v) => !v);
              setThemeOpen(false);
            }}
            aria-label="Presenter menu"
            className={`presentation-control p-1.5 rounded-full cursor-pointer ${
              presenterOpen ? "text-pres-accent bg-white/10" : "text-white/90 hover:text-pres-accent"
            }`}
            title="Presenter Menu"
          >
            <Menu className="w-4 h-4" />
          </button>
          <PresenterMenu
            isOpen={presenterOpen}
            onClose={() => setPresenterOpen(false)}
            onOpenOverview={() => setOverviewOpen(true)}
            onOpenOutline={() => setOutlineOpen(true)}
            onOpenTheme={() => setThemeOpen(true)}
            onOpenShortcuts={() => setShortcutsOpen(true)}
          />
        </div>

        <div className="w-[1px] h-4 bg-white/20 mx-1" />

        {/* Share */}
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share slide"
          className="presentation-control p-1.5 rounded-full text-white/90 hover:text-pres-accent cursor-pointer"
          title="Copy link"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Share2 className="w-4 h-4" />}
        </button>

        {/* Divider */}
        <div className="w-[1px] h-4 bg-white/20 mx-1" />

        {/* Fullscreen */}
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Toggle fullscreen"
          className="presentation-control p-1.5 rounded-full text-white/90 hover:text-pres-accent cursor-pointer"
          title="Fullscreen (F)"
        >
          {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
        </button>

        {/* PWA Install Button (When prompt is available) */}
        {isInstallable && (
          <>
            <div className="w-[1px] h-4 bg-white/20 mx-1" />
            <button
              type="button"
              onClick={handleInstallPwa}
              aria-label="Install App"
              className="presentation-control p-1.5 rounded-full text-amber-300 hover:text-amber-200 cursor-pointer animate-pulse"
              title="Install App (Offline)"
            >
              <Download className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Interactive Gate Tooltip Bubble - Top Right */}
      {gateTooltip && (
        <div
          key={gateTooltip}
          className="gate-hint fixed top-[78px] right-7 z-[250] pointer-events-none"
        >
          <span className="text-[13px] font-medium tracking-wide text-white/55">
            {gateTooltip}
          </span>
        </div>
      )}

      {/* Camera bubble overlay */}
      {cameraStream && <CameraBubble stream={cameraStream} onClose={stopCamera} />}

      {/* Camera unavailable notice (mirrors the reference deck) */}
      {cameraError !== null && (
        <div className="fixed bottom-8 left-1/2 z-[300] -translate-x-1/2 pointer-events-auto">
          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-pres-surface/95 px-6 py-4 shadow-2xl backdrop-blur-md">
            <ShieldAlert className="h-8 w-8 shrink-0 text-pres-accent" />
            <div>
              <div className="font-heading text-[18px] font-bold text-white">
                {cameraError === "denied" ? "Camera permission denied" : "Camera unavailable"}
              </div>
              <div className="text-[15px] text-pres-text-muted">
                {cameraError === "denied"
                  ? "Camera permission was denied. Allow camera access in your browser, then try again."
                  : cameraError === "notfound"
                    ? "No camera found on this device."
                    : "The camera could not be started. If this is a preview frame, open the deployed link directly and try again."}
              </div>
            </div>
            <div className="flex items-center gap-2 pl-2">
              <button
                type="button"
                onClick={toggleCamera}
                className="rounded-full bg-pres-accent px-4 py-1.5 text-[15px] font-bold text-pres-bg pres-dark-safe-accent cursor-pointer"
              >
                Try again
              </button>
              <button
                type="button"
                onClick={() => setCameraError(null)}
                className="rounded-full border border-white/20 px-4 py-1.5 text-[15px] font-semibold text-white/80 hover:text-white cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Dot Navigation - Sleek, compact, well clear of slide content */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[250] pointer-events-auto flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 shadow-xl">
        {Array.from({ length: totalSlides }).map((_, idx) => {
          const isActive = idx === currentIndex;
          const isVisited = visitedSlides.has(idx);
          return (
            <React.Fragment key={idx}>
              <span className="group relative flex">
                <button
                  type="button"
                  onClick={() => onNavigate(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`presentation-dot transition-all duration-300 rounded-full cursor-pointer ${
                    isActive
                      ? "w-7 h-2 bg-pres-accent shadow-[0_0_10px_rgba(255,173,1,0.5)]"
                      : isVisited
                        ? "w-2 h-2 bg-white hover:bg-white/90"
                        : "w-2 h-2 bg-white/30 hover:bg-white/70"
                  }`}
                />
                <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-3 py-1.5 text-[13px] font-medium text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {`${idx + 1}. ${["Cover", "Outage Panic", "Fragile AI Code", "Hiring Sinkhole", "The True Cost", "The Solutions", "Pricing Tiers", "What's Included", "Chief Architect", "How It Works", "Startup Offer", "Cost Savings", "Contact"][idx] ?? "Presentation"}`}
                </span>
              </span>
              {/* Sub-dots for multi-step slides (Slide 6 Pyramid, Slide 8 What's Included, Slide 9 Chief Architect) */}
              {((idx === 5 && (currentIndex === 5 || hasVisitedPyramid)) ||
                ((idx === 7 || idx === 8) && (currentIndex === idx || visitedSlides.has(idx)))) && (
                <span className="flex items-center gap-1.5 mx-0.5" role="group" aria-label={`Slide ${idx + 1} steps`}>
                  {(idx === 5
                    ? ["Reveal solution", "Initial Sign Up", "Training & Assessment", "Save Time Hiring", "Avoid Missing Deadlines", "Find Top 5% Talent"]
                    : idx === 7
                      ? ["160 hrs/month", "Chief Architect", "7-Stage Vetting", "Hire in 20 Min", "Free Replacement", "All Guarantees"]
                      : ["The Architect", "Delivery Standards", "Tier 1 — Starter", "Tier 2 — Growth", "Tier 3.A — Skilled", "Tier 3.B — Leadership"]
                  ).map((label, i) => {
                    const stepNo = i + 1;
                    const isSubActive = currentIndex === idx && gateStep === stepNo;
                    const isSubVisited = (currentIndex > idx) || (currentIndex === idx && gateStep !== null && gateStep > stepNo);
                    return (
                      <span key={stepNo} className="group relative flex">
                        <button
                          type="button"
                          aria-label={`Step ${stepNo}: ${label}`}
                          onClick={() => {
                            if (currentIndex !== idx) {
                              onNavigate(idx);
                              setTimeout(() => {
                                const gate = window.__slideNavigationGate;
                                if (gate && typeof gate.goToStep === "function") {
                                  gate.goToStep(stepNo);
                                }
                              }, 150);
                            } else {
                              const gate = window.__slideNavigationGate;
                              if (gate && typeof gate.goToStep === "function") {
                                gate.goToStep(stepNo);
                              }
                            }
                          }}
                          className={`rounded-full transition-all duration-300 cursor-pointer ${
                            isSubActive
                              ? "w-4 h-2 bg-pres-accent shadow-[0_0_8px_rgba(255,173,1,0.6)]"
                              : isSubVisited
                                ? "w-2 h-2 bg-white hover:bg-white/90"
                                : "w-1.5 h-1.5 bg-white/30 hover:bg-white/70"
                          }`}
                        />
                        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-3 py-1.5 text-[13px] font-medium text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                          {`${idx + 1}.${stepNo} ${label}`}
                        </span>
                      </span>
                    );
                  })}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Gold Progress Bar at extreme bottom edge (Spec 03 Section 3) */}
      <div className="fixed bottom-0 left-0 right-0 h-[3px] bg-white/10 z-[300] pointer-events-none">
        <div
          className="h-full bg-pres-accent transition-all duration-300 ease-out shadow-[0_0_10px_rgba(255,173,1,0.8)]"
          style={{ width: `${((currentIndex + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Left-edge Outline Tab Button */}
      <button
        type="button"
        onClick={() => setOutlineOpen(true)}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-[250] bg-black/70 hover:bg-black/90 border border-l-0 border-white/20 rounded-r-xl px-2 py-4 text-white/50 hover:text-white transition-all shadow-xl text-xs font-mono [writing-mode:vertical-lr] cursor-pointer"
        title="Open slide outline (Ctrl+1)"
      >
        SLIDES
      </button>

      {/* Overlays */}
      <OverviewGrid
        isOpen={overviewOpen}
        currentIndex={currentIndex}
        onClose={() => setOverviewOpen(false)}
        onSelectSlide={onNavigate}
      />

      <SlideOutline
        isOpen={outlineOpen}
        currentIndex={currentIndex}
        onClose={() => setOutlineOpen(false)}
        onSelectSlide={onNavigate}
      />

      <KeyboardShortcutsModal
        isOpen={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
      />
    </>
  );
};
