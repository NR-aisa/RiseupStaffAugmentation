import React, { useMemo, useState, useEffect, useCallback } from "react";
import { PresentationEngine } from "@/components/presentation/PresentationEngine";
import { PricingCoverV3 } from "@/slides/PricingCoverV3";
import { PricingCoverV1 } from "@/slides/PricingCoverV1";
import { OutagePanicSlide, FragileCodeSlide, HiringSinkholeSlide } from "@/slides/PainPointsSlide";
import { SolutionBridgeSlide } from "@/slides/SolutionBridgeSlide";
import { BadHireConsolidatedSlide } from "@/slides/BadHireConsolidatedSlide";
import { PricingTiersSlide } from "@/slides/PricingTiersSlide";
import { PremiumExpertSlideV2 } from "@/slides/PremiumExpertSlideV2";
import { PricingSavingsSlide } from "@/slides/PricingSavingsSlide";
import { WhatsIncludedSlide } from "@/slides/WhatsIncludedSlide";
import { PricingHowItWorksSlide } from "@/slides/PricingHowItWorksSlide";
import { StarterTierSlideV9Clone } from "@/slides/StarterTierSlideV9Clone";
import { PricingCTASlide } from "@/slides/PricingCTASlide";
import "@/types/navigation";
import { preloadSlideImages } from "@/lib/preloadImages";
import { nextCoverOnReturn } from "@/lib/coverRotation";
import { getInitialSlide2Variant, nextSlide2Image, Slide2ImageVariant } from "@/lib/slide2Rotation";
import { getInitialSlide3Variant, nextSlide3Image, Slide3ImageVariant } from "@/lib/slide3Rotation";
import { getInitialSlide5Variant, nextSlide5Image, Slide5ImageVariant } from "@/lib/slide5Rotation";
import { presentationSound } from "@/lib/presentationSound";
import { applyTheme, getActiveTheme } from "@/lib/themeEngine";

preloadSlideImages();

const Index = () => {
  // Initialize theme from URL or storage
  useEffect(() => {
    applyTheme(getActiveTheme());
  }, []);
  // Alternate between the two available covers on every full page load.
  const [coverVariant, setCoverVariant] = useState<"1" | "2">(() => {
    let last: string | null = null;
    try { last = localStorage.getItem("riseup_last_cover"); } catch { /* blocked */ }
    if (!last) { try { last = sessionStorage.getItem("riseup_last_cover"); } catch { /* blocked */ } }
    if (!last) { const m = /riseup_cover_(1|2)/.exec(window.name || ""); if (m) last = m[1]; }
    return last === "1" ? "2" : "1";
  });

  useEffect(() => {
    try { localStorage.setItem("riseup_last_cover", coverVariant); } catch { /* blocked */ }
    try { sessionStorage.setItem("riseup_last_cover", coverVariant); } catch { /* blocked */ }
    try { window.name = `riseup_cover_${coverVariant}`; } catch { /* blocked */ }
  }, [coverVariant]);

  // Alternate between the two available images for slide 2 on reload and return
  const [slide2Variant, setSlide2Variant] = useState<Slide2ImageVariant>(() => getInitialSlide2Variant());

  useEffect(() => {
    try { localStorage.setItem("riseup_last_slide2_img", slide2Variant); } catch { /* blocked */ }
    try { sessionStorage.setItem("riseup_last_slide2_img", slide2Variant); } catch { /* blocked */ }
    try { window.name = `riseup_slide2_img_${slide2Variant}`; } catch { /* blocked */ }
  }, [slide2Variant]);

  // Alternate between the two available images for slide 3 on reload and return
  const [slide3Variant, setSlide3Variant] = useState<Slide3ImageVariant>(() => getInitialSlide3Variant());

  useEffect(() => {
    try { localStorage.setItem("riseup_last_slide3_img", slide3Variant); } catch { /* blocked */ }
    try { sessionStorage.setItem("riseup_last_slide3_img", slide3Variant); } catch { /* blocked */ }
    try { window.name = `riseup_slide3_img_${slide3Variant}`; } catch { /* blocked */ }
  }, [slide3Variant]);

  // Alternate between the two available images for slide 5 on reload and return
  const [slide5Variant, setSlide5Variant] = useState<Slide5ImageVariant>(() => getInitialSlide5Variant());

  useEffect(() => {
    try { localStorage.setItem("riseup_last_slide5_img", slide5Variant); } catch { /* blocked */ }
    try { sessionStorage.setItem("riseup_last_slide5_img", slide5Variant); } catch { /* blocked */ }
    try { window.name = `riseup_slide5_img_${slide5Variant}`; } catch { /* blocked */ }
  }, [slide5Variant]);


  // Clean the legacy cover parameter on initial mount. The slide
  // parameter is intentionally KEPT: it is the deck's deep-link
  // (?slide=6 opens slide 6) and is written on every slide change.
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      let changed = false;
      if (params.has("cover")) {
        params.delete("cover");
        changed = true;
      }
      if (changed) {
        const cleanQuery = params.toString();
        const cleanUrl = cleanQuery ? `${window.location.pathname}?${cleanQuery}` : window.location.pathname;
        window.history.replaceState(null, "", cleanUrl);
      }
    } catch {
      // Ignore sandboxed iframe history security restrictions
    }
  }, []);

  // Cover Component wrapper — both variants stay mounted and crossfade on
  // toggle, so the headline never passes through an empty/invisible state
  // when returning to the cover (A4).
  const CoverWrapper = useCallback(
    (props: { onNavigate?: (index: number) => void }) => {
      const showV1 = coverVariant === "2";
      return (
        <div className="relative h-full w-full">
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: showV1 ? 0 : 1, pointerEvents: showV1 ? "none" : "auto" }}
            aria-hidden={showV1}
          >
            <PricingCoverV3 {...props} coverVariant="3" isActive={!showV1} />
          </div>
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: showV1 ? 1 : 0, pointerEvents: showV1 ? "auto" : "none" }}
            aria-hidden={!showV1}
          >
            <PricingCoverV1 {...props} coverVariant="1" isActive={showV1} />
          </div>
        </div>
      );
    },
    [coverVariant]
  );

  const OutageSlideWrapper = useCallback(
    (props: { onNavigate?: (index: number) => void }) => {
      return <OutagePanicSlide {...props} imageVariant={slide2Variant} />;
    },
    [slide2Variant]
  );

  const FragileCodeSlideWrapper = useCallback(
    (props: { onNavigate?: (index: number) => void }) => {
      return <FragileCodeSlide {...props} imageVariant={slide3Variant} />;
    },
    [slide3Variant]
  );

  const BadHireSlideWrapper = useCallback(
    (props: { onNavigate?: (index: number) => void }) => {
      return <BadHireConsolidatedSlide {...props} imageVariant={slide5Variant} />;
    },
    [slide5Variant]
  );

  const slides = useMemo(() => {
    return [
      CoverWrapper,
      OutageSlideWrapper,
      FragileCodeSlideWrapper,
      HiringSinkholeSlide,
      BadHireSlideWrapper,
      SolutionBridgeSlide,
      PricingTiersSlide,
      WhatsIncludedSlide,
      PremiumExpertSlideV2,
      PricingHowItWorksSlide,
      StarterTierSlideV9Clone,
      PricingSavingsSlide,
      PricingCTASlide,
    ];
  }, [CoverWrapper, OutageSlideWrapper, FragileCodeSlideWrapper, BadHireSlideWrapper]);

  const totalSlides = slides.length;

  // Initialize from the URL's ?slide= parameter when present and valid
  // (1-based: ?slide=6 opens slide 6); otherwise start on the cover.
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    try {
      const parsed = parseInt(
        new URLSearchParams(window.location.search).get("slide") || "",
        10
      );
      if (!isNaN(parsed) && parsed >= 1 && parsed <= totalSlides) {
        return parsed - 1;
      }
    } catch {
      // Ignore sandboxed iframe location restrictions
    }
    return 0;
  });
  const [direction, setDirection] = useState<number>(1);

  // Core navigation handler: updates state cleanly in memory
  const handleNavigate = useCallback(
    (newIndex: number, step?: number) => {
      if (newIndex === currentIndex) {
        if (typeof step === "number") {
          const gate = window.__slideNavigationGate;
          if (gate && typeof gate.goToStep === "function") {
            gate.goToStep(step);
            return;
          }
        }
        const gate = window.__slideNavigationGate;
        if (gate && typeof gate.trigger === "function") {
          const isHandled = gate.trigger();
          if (isHandled) {
            return;
          }
          if (currentIndex < totalSlides - 1) {
            setDirection(1);
            setCurrentIndex(currentIndex + 1);
          }
        }
        return;
      }

      if (newIndex > currentIndex && typeof step !== "number") {
        const gate = window.__slideNavigationGate;
        if (gate && typeof gate.trigger === "function") {
          const isHandled = gate.trigger();
          if (isHandled) {
            return;
          }
        }
      }
      if (newIndex >= 0 && newIndex < totalSlides) {
        presentationSound.play("transition");
        // Returning to slide 1 from any other slide shows the other cover.
        if (newIndex === 0) setCoverVariant((prev) => nextCoverOnReturn(prev));
        // Returning to slide 2 from any other slide shows the other image.
        if (newIndex === 1) setSlide2Variant((prev) => nextSlide2Image(prev));
        // Returning to slide 3 from any other slide shows the other image.
        if (newIndex === 2) setSlide3Variant((prev) => nextSlide3Image(prev));
        // Returning to slide 5 from any other slide shows the other image.
        if (newIndex === 4) setSlide5Variant((prev) => nextSlide5Image(prev));
        setDirection(newIndex > currentIndex ? 1 : -1);
        setCurrentIndex(newIndex);
        if (typeof step === "number") {
          window.setTimeout(() => {
            window.__slideNavigationGate?.goToStep?.(step);
          }, 120);
        }
      }
    },
    [totalSlides, currentIndex]
  );

  // Next slide handler (incorporates interactive navigation gate)
  const handleNext = useCallback(() => {
    const gate = window.__slideNavigationGate;
    if (gate && typeof gate.trigger === "function") {
      const isHandled = gate.trigger();
      if (isHandled) {
        return;
      }
    }

    if (currentIndex < totalSlides - 1) {
      handleNavigate(currentIndex + 1);
    }
  }, [currentIndex, totalSlides, handleNavigate]);

  // Previous slide handler (incorporates interactive navigation gate prevTrigger)
  const handlePrev = useCallback(() => {
    const gate = window.__slideNavigationGate as { prevTrigger?: () => boolean } | undefined;
    if (gate && typeof gate.prevTrigger === "function") {
      const isHandled = gate.prevTrigger();
      if (isHandled) {
        return;
      }
    }

    if (currentIndex > 0) {
      handleNavigate(currentIndex - 1);
    }
  }, [currentIndex, handleNavigate]);

  // Expose global slide jump so SlideHeader Riseup logo can navigate to home slide
  useEffect(() => {
    window.__goToSlide = (targetIndex: number) => {
      if (targetIndex === -1) {
        handleNavigate(totalSlides - 1);
      } else {
        handleNavigate(targetIndex);
      }
    };
    return () => {
      delete window.__goToSlide;
    };
  }, [handleNavigate, totalSlides]);

  // Keep the slide number in the URL (?slide=N) on every slide change so reload stays on the current page
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      params.set("slide", (currentIndex + 1).toString());
      const next = `${window.location.pathname}?${params.toString()}`;
      const current = `${window.location.pathname}${window.location.search}`;
      if (next !== current) {
        window.history.replaceState(null, "", next);
      }
    } catch {
      // Ignore sandboxed iframe history security restrictions
    }
  }, [currentIndex]);

  return (
    <PresentationEngine
      slides={slides}
      currentIndex={currentIndex}
      direction={direction}
      onNavigate={handleNavigate}
      onNext={handleNext}
      onPrev={handlePrev}
    />
  );
};

export default Index;
