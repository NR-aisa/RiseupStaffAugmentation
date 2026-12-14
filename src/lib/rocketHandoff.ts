let pendingSavingsHeaderHandoff = false;

/** Marks that Slide 11's rocket has already towed Slide 12's header into place. */
export const markSavingsHeaderHandoff = (): void => {
  pendingSavingsHeaderHandoff = true;
};

/** Returns true once if Slide 12 should lock its header in place immediately after rocket pull-up. */
export const consumeSavingsHeaderHandoff = (): boolean => {
  const value = pendingSavingsHeaderHandoff;
  pendingSavingsHeaderHandoff = false;
  return value;
};
