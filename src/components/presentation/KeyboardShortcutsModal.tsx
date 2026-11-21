import React from "react";
import { X, Command } from "lucide-react";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: "→ / Space / Enter", desc: "Next slide / Advance interactive gate" },
    { key: "← / Backspace", desc: "Previous slide" },
    { key: "G", desc: "Toggle full-deck Overview grid" },
    { key: "Ctrl + 1", desc: "Toggle left-edge Slide Outline (TOC)" },
    { key: "T", desc: "Toggle Theme palette picker" },
    { key: "F", desc: "Toggle Fullscreen mode" },
    { key: "C", desc: "Toggle Presenter Webcam bubble" },
    { key: "Esc", desc: "Close dialogs / exit fullscreen" },
    { key: "2 – 9", desc: "Type slide number to jump instantly" },
    { key: "/", desc: "Open this keyboard shortcuts dialog" },
  ];

  return (
    <div
      className="fixed inset-0 z-[600] flex items-center justify-center bg-black/80 backdrop-blur-md p-6 select-none"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[620px] rounded-3xl bg-[#090b12] border border-white/20 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.95)] text-white font-sans space-y-5"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-pres-accent/20 border border-pres-accent/30 text-pres-accent">
              <Command className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-black text-white">
                Keyboard Shortcuts
              </h2>
              <p className="text-xs text-white/50 font-mono">
                Master presentation controls
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1 custom-scrollbar">
          {shortcuts.map((s, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5"
            >
              <span className="text-sm font-medium text-white/80">{s.desc}</span>
              <kbd className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-mono font-bold text-pres-accent">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-white/40 font-mono">
          <span>Press [Esc] to exit</span>
          <span>Riseup Shell Specification compliant</span>
        </div>
      </div>
    </div>
  );
};
