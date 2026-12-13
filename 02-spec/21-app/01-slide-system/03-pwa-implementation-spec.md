# PWA Implementation Specification — Riseup Pitch Deck

> **Target Platform:** Vite + React 18 + TypeScript + Tailwind CSS  
> **Status:** Approved Specification  
> **Scope:** Progressive Web App (PWA) offline presentation capabilities, installability, asset caching, and standalone full-screen presentation mode.

---

## 1. Executive Summary & Goals

The Riseup pitch deck is an interactive, browser-based sales presentation application. Implementing Progressive Web App (PWA) capabilities ensures:
1. **100% Offline Resilience:** Founders, sales reps, and executives can present the deck in client meeting rooms, flights, or trade shows with zero or unstable Wi-Fi.
2. **Native App-like Experience:** Add to Home Screen (Mobile/Tablet) and Installable Desktop App (Chrome / Safari / Edge) running in distraction-free `standalone` or `fullscreen` window mode without browser URL bars.
3. **Instant Loading:** Zero-latency slide switches with pre-cached assets (fonts, audio clips, and optimized images).
4. **Hardware Performance & Smooth 60 FPS Transitions:** Eliminating network fetch delays during Framer Motion animations.

---

## 2. Technical Stack & Plugin Architecture

We recommend using **`vite-plugin-pwa`** with **Workbox**:
- **Package:** `vite-plugin-pwa` (^0.21.x)
- **Caching Engine:** Google Workbox (integrated directly into the Vite build lifecycle)
- **Registration Mode:** `autoUpdate` (transparent background updates when newer deck versions deploy).

### 2.1 Package Dependencies to Install
```json
{
  "devDependencies": {
    "vite-plugin-pwa": "^0.21.1"
  }
}
```

---

## 3. Web App Manifest Specification (`manifest.webmanifest`)

The manifest defines identity, appearance, launch behavior, and icons.

```json
{
  "name": "Riseup Asia — Staff Augmentation & Engineering",
  "short_name": "Riseup Deck",
  "description": "Interactive pitch presentation for Riseup Asia software engineering & staff augmentation services.",
  "start_url": "/?pwa=true",
  "scope": "/",
  "display": "standalone",
  "orientation": "landscape",
  "background_color": "#07080d",
  "theme_color": "#07080d",
  "categories": ["business", "productivity"],
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/favicon.ico",
      "sizes": "48x48",
      "type": "image/x-icon"
    }
  ],
  "shortcuts": [
    {
      "name": "Pricing & Tiers",
      "short_name": "Pricing",
      "url": "/?slide=7",
      "icons": [{ "src": "/icons/icon-192x192.png", "sizes": "192x192" }]
    },
    {
      "name": "Book Consultation",
      "short_name": "Contact",
      "url": "/?slide=13",
      "icons": [{ "src": "/icons/icon-192x192.png", "sizes": "192x192" }]
    }
  ]
}
```

> [!IMPORTANT]
> - `orientation: landscape` ensures mobile devices immediately enter widescreen presentation orientation.
> - `theme_color: #07080d` aligns with the project rule that the presentation is natively dark.

---

## 4. Service Worker & Caching Strategy

```
               ┌────────────────────────────────────────────────────────┐
               │                     User Request                       │
               └──────────────────────────┬─────────────────────────────┘
                                          │
                 ┌────────────────────────┴────────────────────────┐
                 ▼                                                 ▼
      Static Assets & JS/CSS Bundles                    External CDN Fonts & Audio
         (Cache-First / Pre-cached)                     (Stale-While-Revalidate)
                 │                                                 │
                 ▼                                                 ▼
      Workbox Precaching Manifest                      Runtime Cache with Expiry
  (HTML, JS, CSS, bundled WebP/JPGs)             (Google Fonts, audio/slash-cut.mp3)
```

### 4.1 Caching Tiers

| Asset Type | Strategy | Cache Name | Expiration / Notes |
| :--- | :--- | :--- | :--- |
| **HTML, JS, CSS (`dist/`)** | **Precache (Cache-First)** | `workbox-precache-*` | Generated at build time with file hashes. Updates automatically. |
| **Slide Images & SVGs** | **Precache / Cache-First** | `deck-images-v1` | Cached with 30-day max age; max 60 entries. |
| **Audio Clips (`/public/audio/*`, `slash-cut.mp3`)** | **Cache-First** | `deck-audio-v1` | Essential for presentation sound effects without buffering. |
| **Google Web Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`)** | **Stale-While-Revalidate** | `google-fonts-cache` | Cached for 365 days; avoids font flashing or fallback shifts. |

---

## 5. Configuration Implementation Plan

### Step 1: Update `vite.config.ts`
```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ mode }) => ({
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.ico",
        "slash-cut.mp3",
        "audio/*.mp3",
        "spec/assets/favicon.ico"
      ],
      manifest: {
        name: "Riseup Asia — Staff Augmentation Deck",
        short_name: "Riseup Deck",
        theme_color: "#07080d",
        background_color: "#07080d",
        display: "standalone",
        orientation: "landscape",
        icons: [
          {
            src: "/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,jpg,mp3}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "google-fonts-stylesheets",
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-webfonts",
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
              },
            },
          },
        ],
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
```

### Step 2: Update `index.html` Head Metadata
Add standard PWA mobile web app tags to `<head>`:
```html
<link rel="apple-touch-icon" href="/icons/icon-192x192.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Riseup">
<meta name="theme-color" content="#07080d">
```

### Step 3: Install & Update Prompt Component (`src/components/presentation/PwaInstallPrompt.tsx`)
Create a lightweight, dark-themed discreet banner in the presentation control bar:
- Listens to `beforeinstallprompt` event.
- Exposes an **"Install Deck App"** button inside the slide navigation or settings dock.
- Allows presenting offline without browser tabs and chrome.

---

## 6. Asset & Icon Requirements Checklist

- [ ] `public/icons/icon-192x192.png` (PNG format, high DPI Riseup Bolt/Favicon mark)
- [ ] `public/icons/icon-512x512.png` (PNG format, high-res splash icon)
- [ ] Maskable icon variants with proper 15% safe-zone margin.
- [ ] Retain both favicon masters per project rules (`public/spec/assets/favicon.ico` and `public/favicon.ico`).

---

## 7. Verification & Acceptance Criteria

1. **Lighthouse Audit:**
   - PWA check passes with installable badge.
   - Offline check passes: Disconnecting network in Chrome DevTools retains complete slide deck navigation without errors.
2. **Audio & Media Offline Check:**
   - `slash-cut.mp3` and tag sounds trigger seamlessly in offline mode.
3. **Responsive Presentation Ratio:**
   - Fullscreen/standalone launches automatically maintain the 16:9 canvas scaling via `ScaledSlide`.
