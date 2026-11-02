// @vitest-environment jsdom
import { describe, it, expect, beforeAll } from "vitest";
import { render, act } from "@testing-library/react";
import React from "react";
import { BadHireConsolidatedSlide } from "./BadHireConsolidatedSlide";
import { SolutionBridgeSlide } from "./SolutionBridgeSlide";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

describe("Slide 5: BadHireConsolidatedSlide styling", () => {
  it("renders the $35,000 money counter in white text with neutral drop-shadow and ambient glow", () => {
    const { container } = render(<BadHireConsolidatedSlide />);

    // Check counter container element: text-white and neutral drop-shadow
    const counterEl = container.querySelector(".font-price");
    expect(counterEl).not.toBeNull();
    expect(counterEl?.className).toContain("text-white");
    expect(counterEl?.className).toContain("drop-shadow-[0_10px_35px_rgba(255,255,255,");
    expect(counterEl?.className).not.toContain("rgba(255,173,1,");

    // Ensure it does not have inline amber text gradient
    const counterStyle = counterEl?.getAttribute("style") || "";
    expect(counterStyle).not.toContain("linear-gradient");
    expect(counterStyle).not.toContain("#FFB300");

    // Check ambient glow element is present
    const ambientGlow = container.querySelector(".rounded-full");
    expect(ambientGlow).not.toBeNull();
  });
});

describe("Slide 6: SolutionBridgeSlide phrase highlights", () => {
  it("renders Gold for 5%, Coral Red for Missing, and Vibrant Amber for Save/Hiring", () => {
    const { container } = render(<SolutionBridgeSlide />);

    // Trigger navigation gate step to reveal pyramid and all levels (step 6 = all lit)
    act(() => {
      window.__slideNavigationGate?.goToStep(6);
    });

    // Check for "5%" highlight (Gold: bg-pres-accent)
    const goldMarker = container.querySelector(".bg-pres-accent");
    expect(goldMarker).not.toBeNull();
    const goldTextParent = goldMarker?.closest(".pres-dark-safe-accent");
    expect(goldTextParent?.textContent).toContain("5%");

    // Check for "Missing" highlight (Coral Red: bg-[hsl(350,75%,55%)])
    const coralMarker = container.querySelector('.bg-\\[hsl\\(350\\,75\\%\\,55\\%\\)\\]');
    expect(coralMarker).not.toBeNull();
    const coralTextParent = coralMarker?.closest(".text-white");
    expect(coralTextParent?.textContent).toContain("Missing");

    // Check for "Save" and "Hiring" highlights (Vibrant Amber: bg-[hsl(35,90%,55%)])
    const amberMarkers = container.querySelectorAll('.bg-\\[hsl\\(35\\,90\\%\\,55\\%\\)\\]');
    expect(amberMarkers.length).toBe(2);
    const saveHighlight = Array.from(amberMarkers).find(el => el.parentElement?.textContent?.includes("Save"));
    const hiringHighlight = Array.from(amberMarkers).find(el => el.parentElement?.textContent?.includes("Hiring"));
    expect(saveHighlight).toBeDefined();
    expect(hiringHighlight).toBeDefined();
  });
});
