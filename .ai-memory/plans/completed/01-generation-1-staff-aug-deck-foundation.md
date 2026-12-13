# Generation 1 Completed Plan — Staff Augmentation Deck Foundation (2026-09-23 .. 2026-10-06)

> Synthesized from early `.lovable/plan/*.md` milestone records.

## Key Decisions & Completed Milestones

1. **Cover Photo & Link Fixes (`2026-09-23`):** Replaced low-res `marek.png` with high-res Marek portrait across both cover variants (`cover=1` & `cover=2`) and fixed final slide "Schedule a Call" URL to point to the meeting booking link instead of the hiring link.
2. **CTA Slide Contact Restack (`2026-09-23`):** Restacked the final CTA slide contact block into a clean vertical left-aligned stack (email, Call Now, Schedule a Call).
3. **Alim Expert Value & Trial Note (`2026-09-27`):**
   - Aligned Slide 8 (Starter for Founders) Alim expert value from `$11,999/mo` to `$9,999/mo` matching Slide 4 (`PremiumExpertSlideV2`).
   - Added `"14-day trial with money-back guarantee (conditions apply)."` below the six cards on What's Included.
   - Added `pres-dark-safe-accent` for dark text on amber highlights (`$10K/mo Expert.`) so mobile dark mode preserves contrast.
4. **Founder Pain Copywriting & Navigation Fix (`2026-10-05`):** Rewrote cover hook (`"Save 80% hiring efforts"`), zoomed Marek's portrait, and fixed Navigation HUD event propagation.
5. **Deterministic Cover Rotation & Typography Scale (`2026-10-06`):**
   - Replaced `Math.random()` cover selection with deterministic persisted alternation (`coverRotation`).
   - Enlarged Marek portrait, differentiated headlines between Cover V1 and V3, removed visible "Switch to Cover V1" debug label, fixed LinkedIn URLs on Marek recommendation cards, and scaled up typography across slides 2, 3, 9, 10, 11 and the Contact slide.
