import React from "react";
import { COVER_RECOMMENDATIONS, PricingCoverShared, CoverCopy } from "./PricingCoverShared";

const COPY_B: CoverCopy = {
  label: "Staff Augmentation",
  line1: "Senior Engineers",
  line2: "In 20 Minutes.",
  body: "Skip 3-month hiring cycles. Get a proven engineer shipping now.",
  chips: ["No Recruiting Risk", "Your Timezone", "Chief Architect"],
  headline: {
    line1: "Senior Engineers",
    line2: "In 20 Minutes.",
    fillWord: "20",
    fillPercent: 100,
    fadeWord: "In",
    labelWord: "Minutes.",
    labelTone: "white",
    labelClassName: "inline-flex justify-center items-baseline mx-[0.22em] w-[400px]",
  },
};

interface Props {
  onNavigate?: (index: number) => void;
  onToggleCover?: () => void;
  coverVariant?: string;
  isActive?: boolean;
}

export const PricingCoverV3: React.FC<Props> = ({ onNavigate, isActive }) => (
  <PricingCoverShared copy={COPY_B} recommendations={COVER_RECOMMENDATIONS.v3} onNavigate={onNavigate} isActive={isActive} />
);
