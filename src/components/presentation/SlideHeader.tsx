import React from "react";
import logoImg from "@/assets/riseup-asia-logo.png";
import { presentationSound } from "@/lib/presentationSound";

/**
 * Brand lockup — the Riseup Asia logo, on its own.
 * Clicking the logo navigates to the home slide (Slide 1 / Cover).
 */
export const SlideHeader: React.FC = () => {
  const handleLogoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window !== "undefined" && typeof window.__goToSlide === "function") {
      window.__goToSlide(0);
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-20 pointer-events-none px-[60px] py-[36px] flex items-center justify-between">
      <div className="flex flex-col items-start pointer-events-auto">
        <button
          type="button"
          onClick={handleLogoClick}
          className="cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none"
          aria-label="Return to Home Cover"
        >
          <img
            src={logoImg}
            alt="Riseup Asia"
            className="h-[54px] w-auto object-contain"
          />
        </button>
      </div>
    </header>
  );
};
