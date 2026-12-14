import React, { useEffect, useRef } from "react";
import { Link2, Presentation } from "lucide-react";
import { toast } from "sonner";
import { presentationSound } from "@/lib/presentationSound";

interface ShareMenuProps {
  currentIndex: number;
  onClose: () => void;
}

/**
 * Share menu with current slide deep-link (?slide=N) and entire deck link (/).
 */
export const ShareMenu: React.FC<ShareMenuProps> = ({ currentIndex, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const timer = setTimeout(() => {
      window.addEventListener("mousedown", handleOutsideDown);
    }, 10);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousedown", handleOutsideDown);
    };
  }, [onClose]);

  const copyUrl = async (url: string, label: string) => {
    presentationSound.play("click");
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        toast.success(label, {
          description: url,
          duration: 2200,
        });
        onClose();
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      toast.error("Failed to copy link");
      onClose();
    }
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const search = typeof window !== "undefined" ? window.location.search : "";
  const params = new URLSearchParams(search);
  params.set("slide", String(currentIndex + 1));
  const slidePath = `${pathname}?${params.toString()}`;
  const slideUrl = `${origin}${slidePath}`;
  const deckUrl = `${origin}${pathname}`;

  return (
    <div
      ref={containerRef}
      role="menu"
      aria-label="Share menu"
      className="absolute top-full right-0 mt-2.5 min-w-[270px] rounded-2xl bg-black/90 backdrop-blur-xl border border-white/15 p-1.5 shadow-2xl z-[300] text-white flex flex-col gap-1 pointer-events-auto"
    >
      <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-white/40 border-b border-white/10 mb-0.5">
        Share Presentation
      </div>

      <button
        type="button"
        role="menuitem"
        onClick={() => copyUrl(slideUrl, "Slide link copied")}
        className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer group"
      >
        <Link2 className="w-4 h-4 text-[#FFAE00] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-white/95">
            Copy current slide link
          </div>
          <div className="text-[11px] font-mono text-white/50 truncate">
            {slidePath}
          </div>
        </div>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => copyUrl(deckUrl, "Presentation link copied")}
        className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/10 text-left transition-colors cursor-pointer group"
      >
        <Presentation className="w-4 h-4 text-[#FFAE00] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-white/95">
            Share entire deck
          </div>
          <div className="text-[11px] font-mono text-white/50 truncate">
            {pathname} · starts from slide 1
          </div>
        </div>
      </button>
    </div>
  );
};
