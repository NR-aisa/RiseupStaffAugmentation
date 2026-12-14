import React, { useEffect } from "react";
import { X, Keyboard } from "lucide-react";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShortcutItem {
  keys: string[];
  description: string;
}

const SHORTCUT_GROUPS: { category: string; items: ShortcutItem[] }[] = [
  {
    category: "Deck Navigation",
    items: [
      { keys: ["Space", "→", "Enter"], description: "Next slide or advance interactive beat" },
      { keys: ["←"], description: "Previous slide or step back" },
      { keys: ["Home", "End"], description: "Jump to first / last slide" },
      { keys: ["1 – 9"], description: "Direct jump to slide 1–9 (when camera off)" },
      { keys: ["J"], description: "Jump to slide / sub-step counter input" },
    ],
  },
  {
    category: "Overlays & Presenter Tools",
    items: [
      { keys: ["G"], description: "Open / close Slide Overview Grid" },
      { keys: ["Ctrl", "1"], description: "Toggle Table of Contents Outline" },
      { keys: ["T"], description: "Open / close Theme Palette" },
      { keys: ["/"], description: "Open Keyboard Shortcuts sheet (or focus search)" },
      { keys: ["F"], description: "Enter / exit Fullscreen mode" },
      { keys: ["Esc"], description: "Close open overlays, camera fullscreen, or exit fullscreen" },
    ],
  },
  {
    category: "Presenter Camera",
    items: [
      { keys: ["C", "I"], description: "Toggle Presenter Camera on / off" },
      { keys: ["+", "−"], description: "Step camera overlay size up / down (S → XL)" },
      { keys: ["M"], description: "Minimise / restore camera tray (stream stays live)" },
      { keys: ["P"], description: "Enter / exit camera fullscreen (auto-starts camera)" },
      { keys: ["[", "]"], description: "Exit camera fullscreen / cycle cinematic frame" },
      { keys: ["O", "H"], description: "Toggle circle frame / vignette halo glow" },
      { keys: ["1"], description: "Toggle camera stage-fill (while camera active)" },
      { keys: ["Shift", "F"], description: "Toggle camera auto-frame zoom (F in cam fullscreen)" },
    ],
  },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[500] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 pointer-events-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-[#0c0d12] border border-white/15 p-6 shadow-2xl flex flex-col gap-5 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#FFAE00]/15 flex items-center justify-center text-[#FFAE00]">
              <Keyboard className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-heading text-white">Keyboard Shortcuts</h2>
              <p className="text-xs text-white/50">Control the presentation seamlessly</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close shortcuts dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {SHORTCUT_GROUPS.map((group) => (
            <div key={group.category} className="space-y-2">
              <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#FFAE00] font-bold">
                {group.category}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                {group.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-1 px-2.5 rounded-lg bg-white/[0.03] text-xs"
                  >
                    <span className="text-white/80">{item.description}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      {item.keys.map((k, kIdx) => (
                        <kbd
                          key={kIdx}
                          className="px-2 py-0.5 rounded bg-white/10 border border-white/10 font-mono text-[11px] text-white/90 shadow-sm"
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-[11px] text-white/40 pt-2 border-t border-white/10 font-mono">
          Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/70">Esc</kbd> anytime to dismiss
        </div>
      </div>
    </div>
  );
};
