import "@/types/navigation";
import React, { useEffect, useState, useCallback } from "react";
import { ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { presentationSound } from "@/lib/presentationSound";
import {
  CameraBubble,
  CAMERA_SIZE_STEPS,
  type CameraMode,
  type CameraShape,
} from "@/components/presentation/CameraBubble";
import { ProgressBar } from "./shell/ProgressBar";
import { TopControllerPill } from "./shell/TopControllerPill";
import { OverviewGridModal } from "./shell/OverviewGridModal";
import { SlideOutlineDrawer } from "./shell/SlideOutlineDrawer";
import { KeyboardShortcutsModal } from "./shell/KeyboardShortcutsModal";

interface SlideNavigationProps {
  currentIndex: number;
  totalSlides: number;
  onNavigate: (index: number, step?: number) => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export interface SlideMetadata {
  title: string;
  section: string;
  description: string;
  subSteps?: string[];
}

export const SLIDES_METADATA: SlideMetadata[] = [
  {
    title: "Cover",
    section: "OPENING",
    description: "Riseup Asia staff augmentation & managed engineering scale.",
  },
  {
    title: "Outage Panic",
    section: "PROBLEMS",
    description: "Production goes down at midnight with nobody accountable to fix it.",
  },
  {
    title: "Fragile AI Code",
    section: "PROBLEMS",
    description: "Unvetted AI-generated code piling up brittle technical debt.",
  },
  {
    title: "Hiring Sinkhole",
    section: "PROBLEMS",
    description: "Recruiting delays, inflated salaries, and sunk interview hours.",
  },
  {
    title: "The True Cost",
    section: "PROBLEMS",
    description: "$35,000+ lost per bad hire before a single feature ships.",
  },
  {
    title: "The Solutions",
    section: "SOLUTIONS",
    description: "5-level vetting pyramid and senior engineering transformation.",
    subSteps: [
      "Reveal solution",
      "Initial Sign Up",
      "Training & Assessment",
      "Save Time Hiring",
      "Avoid Missing Deadlines",
      "Find Top 5% Talent",
    ],
  },
  {
    title: "Pricing Tiers",
    section: "OFFERING",
    description: "Transparent dedicated developer & leadership plans across 4 tiers.",
  },
  {
    title: "What's Included",
    section: "OFFERING",
    description: "160 dedicated hours/month, Chief Architect, 7-stage vetting, and SLA commitments.",
    subSteps: [
      "160 hrs/month",
      "Chief Architect",
      "7-Stage Vetting",
      "Rapid Bench Match",
      "Free Replacement",
      "All Commitments",
    ],
  },
  {
    title: "Chief Architect",
    section: "OFFERING",
    description: "Executive architecture oversight and delivery standards across all tiers.",
    subSteps: [
      "The Architect",
      "Delivery Standards",
      "Tier 1 — Starter",
      "Tier 2 — Growth",
      "Tier 3.A — Skilled",
      "Tier 3.B — Leadership",
    ],
  },
  {
    title: "How It Works",
    section: "PROCESS",
    description: "Discovery call, 7-stage vetting, onboarding, and ongoing support.",
    subSteps: ["Discovery Call", "7-Stage Vetting", "Onboarding", "Ongoing Support"],
  },
  {
    title: "Zero Risk. All Upside.",
    section: "OFFERING",
    description: "Low-risk safeguards combined with $10,000 Chief Architect upside.",
    subSteps: ["Low Risk", "All Upside", "Merged Outcome"],
  },
  {
    title: "Pay Less. Ship More.",
    section: "VALUE",
    description: "Up to 76% cost savings and 80% less hiring effort vs US rates.",
  },
  {
    title: "Contact",
    section: "CLOSE",
    description: "QR scan, direct phone call, or schedule a call to start.",
  },
];

export const SlideNavigation: React.FC<SlideNavigationProps> = ({
  currentIndex,
  totalSlides,
  onNavigate,
  onNext,
  onPrev,
}) => {
  const [gateTooltip, setGateTooltip] = useState<string | null>(null);
  const [gateStep, setGateStep] = useState<number | null>(null);
  const [gateSubSteps, setGateSubSteps] = useState<string[] | null>(null);
  const [isGateLocked, setIsGateLocked] = useState(false);

  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<null | "denied" | "notfound" | "other">(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("on");
  const [cameraSizeIndex, setCameraSizeIndex] = useState<number>(1);
  const [cameraShape, setCameraShape] = useState<CameraShape>("rect");
  const [cameraHalo, setCameraHalo] = useState<boolean>(false);
  const [cameraAutoFrame, setCameraAutoFrame] = useState<boolean>(false);
  const [cameraCinematicIdx, setCameraCinematicIdx] = useState<number>(0);

  const [visitedSlides, setVisitedSlides] = useState<Set<number>>(() => new Set([currentIndex]));
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isOutlineOpen, setIsOutlineOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isTopMenuOpen, setIsTopMenuOpen] = useState(false);

  useEffect(() => {
    setVisitedSlides((prev) => {
      if (prev.has(currentIndex)) return prev;
      const next = new Set(prev);
      next.add(currentIndex);
      return next;
    });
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

  useEffect(() => {
    return () => {
      setCameraStream((s) => {
        if (s) s.getTracks().forEach((tr) => tr.stop());
        return null;
      });
    };
  }, []);

  useEffect(() => {
    setIsGateLocked(false);

    const updateGate = () => {
      if (typeof window === "undefined") return;
      const gate = window.__slideNavigationGate;
      const nextTooltip = gate?.tooltip ?? null;
      setGateTooltip((prev) => (prev === nextTooltip ? prev : nextTooltip));

      const nextStep = typeof gate?.step === "number" ? gate.step : null;
      setGateStep((prev) => (prev === nextStep ? prev : nextStep));

      const nextSubSteps =
        Array.isArray(gate?.subSteps) && gate.subSteps.length > 0 ? gate.subSteps : null;
      setGateSubSteps((prev) => {
        if (!prev && !nextSubSteps) return prev;
        if (
          prev &&
          nextSubSteps &&
          prev.length === nextSubSteps.length &&
          prev.every((v, i) => v === nextSubSteps[i])
        ) {
          return prev;
        }
        return nextSubSteps;
      });

      const nextLocked = Boolean(gate?.locked);
      setIsGateLocked((prev) => (prev === nextLocked ? prev : nextLocked));
    };

    updateGate();
    const timer = setInterval(updateGate, 100);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < totalSlides - 1;

  const goPrev = useCallback(() => {
    const gate = window.__slideNavigationGate;
    if (gate && typeof gate.prev === "function") {
      if (gate.prev()) return;
    }
    if (onPrev) {
      onPrev();
      return;
    }
    if (canGoPrev) {
      onNavigate(currentIndex - 1);
    }
  }, [canGoPrev, currentIndex, onNavigate, onPrev]);

  const goNext = useCallback(() => {
    const gate = window.__slideNavigationGate;
    if (gate && typeof gate.trigger === "function") {
      if (gate.trigger()) return;
    }
    if (onNext) {
      onNext();
      return;
    }
    if (canGoNext) {
      onNavigate(currentIndex + 1, 1);
    }
  }, [canGoNext, currentIndex, onNavigate, onNext]);

  const toggleFullscreen = useCallback(() => {
    presentationSound.play("click");
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let startTime = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const deltaX = e.changedTouches[0].clientX - startX;
      const deltaY = e.changedTouches[0].clientY - startY;
      const duration = Date.now() - startTime;

      if (Math.abs(deltaX) > 80 && Math.abs(deltaX) > Math.abs(deltaY) * 2 && duration < 500) {
        if (deltaX < 0) goNext();
        else goPrev();
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goNext, goPrev]);

  const startCamera = useCallback(async (initialMode: CameraMode = "on") => {
    setCameraError(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      stream.getVideoTracks()[0]?.addEventListener("ended", () => {
        setCameraStream(null);
        setCameraMode("on");
      });
      setCameraMode(initialMode);
      setCameraStream(stream);
    } catch (err) {
      const name = (err as { name?: string } | null)?.name;
      setCameraError(
        name === "NotAllowedError"
          ? "denied"
          : name === "NotFoundError" || name === "OverconstrainedError"
            ? "notfound"
            : "other",
      );
    }
  }, []);

  const toggleCamera = useCallback(async () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((tr) => tr.stop());
      setCameraStream(null);
      setCameraMode("on");
      return;
    }
    await startCamera("on");
  }, [cameraStream, startCamera]);

  const stepCameraSizeUp = useCallback(() => {
    setCameraSizeIndex((prev) => Math.min(CAMERA_SIZE_STEPS.length - 1, prev + 1));
  }, []);

  const stepCameraSizeDown = useCallback(() => {
    setCameraSizeIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const exitCameraExpandedMode = useCallback(() => {
    setCameraMode((prev) => {
      if (prev === "fullscreen" || prev === "stage") {
        presentationSound.play("whooshFast", 0.75);
        return "on";
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;
      if (window.__comparisonOpen) return;

      if (isOverviewOpen || isOutlineOpen || isShortcutsOpen) {
        if (e.key === "Escape") {
          setIsOverviewOpen(false);
          setIsOutlineOpen(false);
          setIsShortcutsOpen(false);
        } else if ((e.key === "g" || e.key === "G") && !e.ctrlKey && !e.metaKey && !e.altKey) {
          setIsOverviewOpen(false);
        }
        return;
      }

      const hasMod = e.ctrlKey || e.metaKey || e.altKey;

      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      } else if (!hasMod && e.shiftKey && (e.key === "f" || e.key === "F") && cameraStream) {
        e.preventDefault();
        setCameraAutoFrame((v) => !v);
      } else if (!hasMod && (e.key === "f" || e.key === "F")) {
        e.preventDefault();
        if (cameraStream && (cameraMode === "fullscreen" || cameraMode === "stage")) {
          setCameraAutoFrame((v) => !v);
        } else {
          toggleFullscreen();
        }
      } else if (!hasMod && (e.key === "i" || e.key === "I" || e.key === "c" || e.key === "C")) {
        e.preventDefault();
        toggleCamera();
      } else if (!hasMod && (e.key === "m" || e.key === "M") && cameraStream) {
        e.preventDefault();
        setCameraMode((prev) => (prev === "tray" ? "on" : "tray"));
      } else if (!hasMod && (e.key === "p" || e.key === "P")) {
        e.preventDefault();
        if (!cameraStream) {
          startCamera("fullscreen");
        } else if (cameraMode === "fullscreen") {
          exitCameraExpandedMode();
        } else {
          setCameraMode("fullscreen");
        }
      } else if (!hasMod && e.key === "[" && cameraStream) {
        e.preventDefault();
        exitCameraExpandedMode();
      } else if (!hasMod && e.key === "]" && cameraStream) {
        e.preventDefault();
        setCameraCinematicIdx((prev) => (prev + 1) % 3);
      } else if (!hasMod && (e.key === "+" || e.key === "=") && cameraStream) {
        e.preventDefault();
        stepCameraSizeUp();
      } else if (!hasMod && (e.key === "-" || e.key === "_") && cameraStream) {
        e.preventDefault();
        stepCameraSizeDown();
      } else if (!hasMod && (e.key === "o" || e.key === "O") && cameraStream) {
        e.preventDefault();
        setCameraShape((prev) => (prev === "rect" ? "circle" : "rect"));
      } else if (!hasMod && (e.key === "h" || e.key === "H") && cameraStream) {
        e.preventDefault();
        setCameraHalo((prev) => !prev);
      } else if (!hasMod && (e.key === "j" || e.key === "J")) {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("riseup:open-jumper"));
      } else if (!hasMod && (e.key === "t" || e.key === "T")) {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("riseup:toggle-theme-menu"));
      } else if ((e.key === "g" || e.key === "G") && !hasMod) {
        e.preventDefault();
        setIsOverviewOpen(true);
      } else if (e.key === "1" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setIsOutlineOpen(true);
      } else if (e.key === "/" && !hasMod) {
        e.preventDefault();
        setIsShortcutsOpen(true);
      } else if (e.key === "Home") {
        e.preventDefault();
        onNavigate(0);
      } else if (e.key === "End") {
        e.preventDefault();
        onNavigate(totalSlides - 1);
      } else if (e.key === "1" && !hasMod && cameraStream) {
        e.preventDefault();
        if (cameraMode === "stage") exitCameraExpandedMode();
        else setCameraMode("stage");
      } else if (/^[1-9]$/.test(e.key) && !hasMod) {
        const target = parseInt(e.key, 10) - 1;
        if (target >= 0 && target < totalSlides) {
          e.preventDefault();
          onNavigate(target);
        }
      } else if (e.key === "Escape") {
        if (cameraStream && (cameraMode === "fullscreen" || cameraMode === "stage")) {
          e.preventDefault();
          exitCameraExpandedMode();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    goNext,
    goPrev,
    toggleFullscreen,
    toggleCamera,
    startCamera,
    stepCameraSizeUp,
    stepCameraSizeDown,
    exitCameraExpandedMode,
    cameraStream,
    cameraMode,
    isOverviewOpen,
    isOutlineOpen,
    isShortcutsOpen,
    onNavigate,
    totalSlides,
  ]);

  useEffect(() => {
    const handleMouseAux = (e: MouseEvent) => {
      if (window.__comparisonOpen) return;

      const gate = window.__slideNavigationGate;
      if (gate?.locked || isGateLocked) {
        if (e.button === 2 || e.button === 3 || e.button === 4) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
      }

      if (e.button === 3) {
        e.preventDefault();
        e.stopPropagation();
        goPrev();
      } else if (e.button === 4) {
        e.preventDefault();
        e.stopPropagation();
        goNext();
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (window.__comparisonOpen) return;
      if (isOverviewOpen || isOutlineOpen || isShortcutsOpen || isTopMenuOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (["INPUT", "TEXTAREA", "A"].includes(target.tagName) ||
          target.closest(".presentation-controls, a, input, textarea"))
      ) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      const gate = window.__slideNavigationGate;
      if (gate?.locked || isGateLocked) return;
      goNext();
    };

    const handleCanvasClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.defaultPrevented) return;
      if (window.__comparisonOpen) return;
      if (isOverviewOpen || isOutlineOpen || isShortcutsOpen || isTopMenuOpen) return;

      const target = e.target as HTMLElement | null;
      if (!target || !target.closest(".presentation-slide-canvas")) return;
      if (
        ["INPUT", "TEXTAREA", "SELECT", "A", "BUTTON"].includes(target.tagName) ||
        target.closest("button, a, input, textarea, select, [role='button'], [role='dialog'], .presentation-controls")
      ) {
        return;
      }

      const gate = window.__slideNavigationGate;
      if (gate?.locked || isGateLocked) return;
      goNext();
    };

    window.addEventListener("mouseup", handleMouseAux, { capture: true });
    window.addEventListener("contextmenu", handleContextMenu, { capture: true });
    window.addEventListener("click", handleCanvasClick);
    return () => {
      window.removeEventListener("mouseup", handleMouseAux, { capture: true });
      window.removeEventListener("contextmenu", handleContextMenu, { capture: true });
      window.removeEventListener("click", handleCanvasClick);
    };
  }, [goNext, goPrev, isGateLocked, isOverviewOpen, isOutlineOpen, isShortcutsOpen, isTopMenuOpen]);

  const stopCamera = useCallback(() => {
    setCameraStream((s) => {
      if (s) s.getTracks().forEach((tr) => tr.stop());
      return null;
    });
    setCameraMode("on");
  }, []);

  return (
    <>
      <ProgressBar currentIndex={currentIndex} totalSlides={totalSlides} />

      <TopControllerPill
        currentIndex={currentIndex}
        totalSlides={totalSlides}
        activeSubStep={gateStep}
        totalSubSteps={
          gateSubSteps && gateSubSteps.length > 0
            ? gateSubSteps.length
            : SLIDES_METADATA[currentIndex]?.subSteps?.length ?? 0
        }
        onNavigate={onNavigate}
        onPrev={goPrev}
        onNext={goNext}
        canGoPrev={canGoPrev}
        canGoNext={canGoNext}
        onOpenOverview={() => setIsOverviewOpen(true)}
        onOpenOutline={() => setIsOutlineOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onToggleCamera={toggleCamera}
        cameraStream={cameraStream}
        isInstallable={isInstallable}
        onInstallPwa={handleInstallPwa}
        onPanelOpenChange={setIsTopMenuOpen}
      />

      <OverviewGridModal
        isOpen={isOverviewOpen}
        currentIndex={currentIndex}
        onNavigate={onNavigate}
        onClose={() => setIsOverviewOpen(false)}
      />

      <SlideOutlineDrawer
        isOpen={isOutlineOpen}
        currentIndex={currentIndex}
        onNavigate={onNavigate}
        onClose={() => setIsOutlineOpen(false)}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {gateTooltip && !isTopMenuOpen && (
        <div
          key={gateTooltip}
          className="gate-hint fixed top-[78px] right-7 z-[240] pointer-events-none"
        >
          <span className="text-[13px] font-medium tracking-wide text-white/55">
            {gateTooltip}
          </span>
        </div>
      )}

      {cameraStream && (
        <CameraBubble
          stream={cameraStream}
          mode={cameraMode}
          sizeIndex={cameraSizeIndex}
          shape={cameraShape}
          halo={cameraHalo}
          autoFrame={cameraAutoFrame}
          cinematicIdx={cameraCinematicIdx}
          onClose={stopCamera}
          onToggleMinimize={() => setCameraMode((m) => (m === "tray" ? "on" : "tray"))}
          onStepSizeUp={stepCameraSizeUp}
          onStepSizeDown={stepCameraSizeDown}
          onToggleShape={() => setCameraShape((s) => (s === "rect" ? "circle" : "rect"))}
          onToggleHalo={() => setCameraHalo((h) => !h)}
          onToggleFullscreenMode={() =>
            setCameraMode((m) => {
              if (m === "fullscreen" || m === "stage") {
                presentationSound.play("whooshFast", 0.75);
                return "on";
              }
              return "fullscreen";
            })
          }
        />
      )}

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

      {/* Left-edge Outline Tab Button */}
      <button
        type="button"
        onClick={() => setIsOutlineOpen(true)}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-[250] bg-black/70 hover:bg-black/90 border border-l-0 border-white/20 rounded-r-xl px-2 py-4 text-white/50 hover:text-white transition-all shadow-xl text-xs font-mono [writing-mode:vertical-lr] cursor-pointer"
        title="Open slide outline (Ctrl+1)"
      >
        SLIDES
      </button>

      {/* Bottom Dot Navigation — Progressive exposure with sub-steps */}
      <div
        style={{ zoom: "var(--ui-inv-zoom, 1)" }}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[250] pointer-events-auto flex items-center gap-2 bg-black/75 backdrop-blur-md px-4 py-2 rounded-full border border-white/15 shadow-2xl"
      >
        {SLIDES_METADATA.slice(0, totalSlides).map((slideMeta, idx) => {
          const isActive = idx === currentIndex;
          const isPassed = idx < currentIndex;
          const isTravelledOrActive = isActive || isPassed || visitedSlides.has(idx);
          const subSteps = isActive && gateSubSteps && gateSubSteps.length > 0 ? gateSubSteps : slideMeta.subSteps;
          const hasSubSteps = isTravelledOrActive && Array.isArray(subSteps) && subSteps.length > 0;

          const prevMeta = idx > 0 ? SLIDES_METADATA[idx - 1] : null;
          const prevTravelled = idx > 0 && (idx - 1 < currentIndex || visitedSlides.has(idx - 1));
          const prevHadSubSteps = Boolean(prevTravelled && prevMeta?.subSteps && prevMeta.subSteps.length > 0);
          const showDivider = idx > 0 && (prevHadSubSteps || hasSubSteps);

          return (
            <React.Fragment key={idx}>
              {showDivider && <div className="w-[1px] h-3 bg-white/15 mx-0.5" />}

              <div className="flex items-center gap-1.5" role="group" aria-label={`Slide ${idx + 1}: ${slideMeta.title}`}>
                <span className="group relative flex items-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (isActive) {
                        window.__slideNavigationGate?.goToStep?.(1);
                      }
                      onNavigate(idx, 1);
                    }}
                    aria-label={`Go to slide ${idx + 1}: ${slideMeta.title}`}
                    className={`presentation-dot transition-all duration-300 rounded-full cursor-pointer ${
                      isActive
                        ? "w-6 h-2 bg-pres-accent shadow-[0_0_10px_rgba(255,173,1,0.6)]"
                        : isPassed
                        ? "w-2.5 h-2.5 bg-white shadow-[0_0_4px_rgba(255,255,255,0.4)] hover:bg-white"
                        : "w-2 h-2 bg-white/30 hover:bg-white/70"
                    }`}
                  />
                  <span className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-3 py-1.5 text-[12px] font-medium text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 z-50">
                    {`${idx + 1}. ${slideMeta.title}`}
                  </span>
                </span>

                {hasSubSteps && (
                  <span className="flex items-center gap-1 pl-1 border-l border-white/15" role="group" aria-label={`${slideMeta.title} segments`}>
                    {subSteps.map((label, subIdx) => {
                      const stepNo = subIdx + 1;
                      const isCurrentStep = isActive && gateStep === stepNo;
                      const isStepReached = isPassed || (isActive && gateStep !== null && gateStep >= stepNo);

                      return (
                        <span key={stepNo} className="group relative flex items-center">
                          <button
                            type="button"
                            aria-label={`Slide ${idx + 1} • Segment ${stepNo}: ${label}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate(idx, stepNo);
                            }}
                            className={`presentation-subdot rounded-full transition-all duration-300 cursor-pointer ${
                              isCurrentStep
                                ? "w-3.5 h-2 bg-pres-accent shadow-[0_0_8px_rgba(255,173,1,0.75)]"
                                : isStepReached
                                ? "w-2 h-2 bg-white shadow-[0_0_4px_rgba(255,255,255,0.4)] hover:bg-white"
                                : "w-1.5 h-1.5 bg-white/25 hover:bg-white/60"
                            }`}
                          />
                          <span className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-3 py-1.5 text-[12px] font-medium text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 z-50">
                            {`${idx + 1}.${stepNo} ${label}`}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};
