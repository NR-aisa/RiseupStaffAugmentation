export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  appearance: "dark" | "light";
  swatch: string[];
  tokens: {
    accent: string; // HSL triplet "H S% L%"
    bg: string;
    text: string;
  };
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "bright-gold",
    name: "Bright Gold",
    description: "Riseup signature — vivid amber on near-black, max contrast.",
    appearance: "dark",
    swatch: ["#0A0A14", "#FFAD01", "#FFF1D6", "#E85D3A"],
    tokens: {
      accent: "41 100% 50%",
      bg: "240 20% 4%",
      text: "0 0% 100%",
    },
  },
  {
    id: "noir-gold",
    name: "Noir & Gold",
    description: "Muted gold on noir black — calmer, editorial.",
    appearance: "dark",
    swatch: ["#0D0D0D", "#C9A84C", "#F5E6C0", "#9B6B3F"],
    tokens: {
      accent: "43 53% 54%",
      bg: "0 0% 5%",
      text: "42 78% 86%",
    },
  },
  {
    id: "vscode-dark",
    name: "VS Code Dark+",
    description: "Editor-classic — azure accent on charcoal.",
    appearance: "dark",
    swatch: ["#1E1E1E", "#0A84FF", "#D4D4D4", "#CE9178"],
    tokens: {
      accent: "210 100% 52%",
      bg: "0 0% 12%",
      text: "0 0% 83%",
    },
  },
  {
    id: "dracula",
    name: "Dracula",
    description: "Dark vampire purple, pink ember, mint cream.",
    appearance: "dark",
    swatch: ["#282A36", "#BD93F9", "#F8F8F2", "#FF79C6"],
    tokens: {
      accent: "265 89% 78%",
      bg: "231 15% 18%",
      text: "60 30% 96%",
    },
  },
  {
    id: "monokai",
    name: "Monokai",
    description: "Lime green on warm black, amber ember.",
    appearance: "dark",
    swatch: ["#272822", "#A6E22E", "#F8F8F2", "#FD971F"],
    tokens: {
      accent: "81 74% 53%",
      bg: "67 8% 14%",
      text: "60 30% 96%",
    },
  },
  {
    id: "github-light",
    name: "GitHub Light",
    description: "Daytime — blue accent on white, AA-tuned.",
    appearance: "light",
    swatch: ["#FFFFFF", "#0969DA", "#1F2328", "#CF222E"],
    tokens: {
      accent: "212 92% 45%",
      bg: "0 0% 100%",
      text: "214 13% 14%",
    },
  },
  {
    id: "paper-ink",
    name: "Paper & Ink",
    description: "Warm cream paper, espresso ink — print-friendly.",
    appearance: "light",
    swatch: ["#FAF6EC", "#8A5A0E", "#1F1A12", "#C04A24"],
    tokens: {
      accent: "37 81% 30%",
      bg: "44 57% 95%",
      text: "34 26% 10%",
    },
  },
  {
    id: "macos-sonoma",
    name: "macOS Sonoma",
    description: "System blue on graphite, sunset ember.",
    appearance: "dark",
    swatch: ["#1D1D1F", "#0A84FF", "#F5F5F7", "#FF6F3C"],
    tokens: {
      accent: "210 100% 52%",
      bg: "240 3% 12%",
      text: "240 6% 97%",
    },
  },
  {
    id: "windows-11",
    name: "Windows 11",
    description: "Fluent — cyan-blue accent, mica surfaces.",
    appearance: "dark",
    swatch: ["#202020", "#60CDFF", "#FFFFFF", "#0078D4"],
    tokens: {
      accent: "199 100% 69%",
      bg: "0 0% 13%",
      text: "0 0% 100%",
    },
  },
  {
    id: "navy-blue",
    name: "Navy Blue",
    description: "Deep navy with cyan/orange data-viz palette.",
    appearance: "dark",
    swatch: ["#1A2840", "#06B6D4", "#F1F5F9", "#F59E0B"],
    tokens: {
      accent: "188 95% 43%",
      bg: "217 42% 18%",
      text: "210 40% 96%",
    },
  },
];

const THEME_STORAGE_KEY = "riseup.theme.v1";

export function getActiveTheme(): string {
  if (typeof window === "undefined") return "bright-gold";
  try {
    const sp = new URLSearchParams(window.location.search);
    const fromUrl = sp.get("theme");
    if (fromUrl && THEME_PRESETS.some((p) => p.id === fromUrl)) return fromUrl;
  } catch {
    /* blocked */
  }
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && THEME_PRESETS.some((p) => p.id === stored)) return stored;
  } catch {
    /* blocked */
  }
  return "bright-gold";
}

export function applyTheme(themeId: string): void {
  const preset = THEME_PRESETS.find((p) => p.id === themeId) || THEME_PRESETS[0];
  document.documentElement.setAttribute("data-theme", preset.id);
  document.documentElement.style.setProperty("--pres-accent", preset.tokens.accent);
  document.documentElement.style.setProperty("--pres-bg", preset.tokens.bg);
  document.documentElement.style.setProperty("--pres-text", preset.tokens.text);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preset.id);
  } catch {
    /* blocked */
  }
}
