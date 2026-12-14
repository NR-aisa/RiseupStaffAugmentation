export interface SlideNavigationGate {
  trigger: () => boolean;
  prev?: () => boolean;
  /** Jump the slide gate to an exact 1-based sub-step. */
  goToStep?: (step: number) => void;
  tooltip?: string;
  step?: number;
  totalSteps?: number;
  subSteps?: string[];
  locked?: boolean;
}

declare global {
  interface Window {
    __slideNavigationGate?: SlideNavigationGate;
    __comparisonOpen?: boolean;
    __closeOverlay?: () => void;
    __goToSlide?: (index: number, step?: number) => void;
  }
}
