let pendingContactEntranceSkip = false;

/** Marks that Slide 12's rocket curtain has already towed the Contact slide into place. */
export const markContactEntranceSkip = (): void => {
  pendingContactEntranceSkip = true;
};

/** Returns true once if Slide 13 (Contact) should lock immediately without re-animating. */
export const consumeContactEntranceSkip = (): boolean => {
  const value = pendingContactEntranceSkip;
  pendingContactEntranceSkip = false;
  return value;
};

/** Non-destructive peek used by PresentationEngine to skip slide-level fade after rocket tow. */
export const peekContactEntranceSkip = (): boolean => pendingContactEntranceSkip;
