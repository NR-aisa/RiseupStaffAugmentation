import React from "react";

interface ProgressBarProps {
  currentIndex: number;
  totalSlides: number;
}

/**
 * Thin gold bar at the extreme bottom edge of the viewport.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ currentIndex, totalSlides }) => {
  const percent = totalSlides > 0 ? Math.min(100, Math.max(0, ((currentIndex + 1) / totalSlides) * 100)) : 0;

  return (
    <div
      style={{ zoom: "var(--ui-inv-zoom, 1)" }}
      className="fixed bottom-0 left-0 right-0 h-[3px] z-[200] pointer-events-none overflow-hidden"
      role="progressbar"
      aria-label="Presentation progress"
      aria-valuenow={currentIndex + 1}
      aria-valuemin={1}
      aria-valuemax={totalSlides}
    >
      <div
        className="h-full transition-all duration-300 ease-out"
        style={{
          width: `${percent}%`,
          backgroundColor: "#FFAE00",
          boxShadow: "0 0 8px rgba(255, 174, 0, 0.4)",
        }}
      />
    </div>
  );
};
