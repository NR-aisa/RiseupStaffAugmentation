let pendingSavingsHeaderHandoff = false;

/** Marks that Slide 11's rocket has already towed Slide 12 into place. */
export const markSavingsHeaderHandoff = (): void => {
  pendingSavingsHeaderHandoff = true;
};

/** Returns true once if Slide 12 should lock its towed frame immediately without re-fading. */
export const consumeSavingsHeaderHandoff = (): boolean => {
  const value = pendingSavingsHeaderHandoff;
  pendingSavingsHeaderHandoff = false;
  return value;
};

/** Non-destructive peek used by PresentationEngine to skip slide-level fade after rocket tow. */
export const peekSavingsHeaderHandoff = (): boolean => pendingSavingsHeaderHandoff;
