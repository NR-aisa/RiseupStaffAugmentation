"""Folder-21 and Awansoft Playwright browser-side JavaScript probes and DOM guards."""

JS_IS_VISIBLE = """
const isVis = (el) => {
  if (!el) return false;
  const st = window.getComputedStyle(el);
  if (st.display === 'none' || st.visibility === 'hidden' || st.pointerEvents === 'none') return false;
  if (parseFloat(st.opacity || '1') <= 0.05) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
};
"""

JS_FIND_TARGETS = JS_IS_VISIBLE + """
const findTargetNodes = (xpaths, cssList, isOnlyInteractive) => {
  const out = [];
  for (const xp of (xpaths || [])) {
    try {
      const snap = document.evaluate(xp, document, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
      for (let i = 0; i < snap.snapshotLength; i++) {
        const node = snap.snapshotItem(i);
        if (!node || node.nodeType !== 1) continue;
        const disabled = Boolean(node.disabled) || node.getAttribute('aria-disabled') === 'true';
        if (isVis(node) && (!isOnlyInteractive || !disabled)) out.push(node);
      }
    } catch (_) {}
  }
  if (out.length > 0) return out;
  for (const sel of (cssList || [])) {
    try {
      for (const node of document.querySelectorAll(sel)) {
        const disabled = Boolean(node.disabled) || node.getAttribute('aria-disabled') === 'true';
        if (isVis(node) && (!isOnlyInteractive || !disabled)) out.push(node);
      }
    } catch (_) {}
  }
  return out;
};
"""

JS_CHECK_UNOCCLUDED_POINT = JS_FIND_TARGETS + """
({ xpaths, cssSelectors, avoidTexts, checkOcclusion }) => {
  const nodes = findTargetNodes(xpaths, cssSelectors, true);
  if (nodes.length === 0) return { ok: false, reason: 'not_found', hitText: '' };
  const el = nodes[0];
  el.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
  const r = el.getBoundingClientRect();
  if (!checkOcclusion) return { ok: true, x: r.left + r.width / 2, y: r.top + r.height / 2, hitText: '' };
  const isBlocked = (hit) => {
    if (!hit) return true;
    const txt = (hit.innerText || hit.textContent || hit.getAttribute('aria-label') || '').trim().toLowerCase();
    if ((avoidTexts || []).some((a) => txt.includes(a))) return true;
    return !(hit === el || el.contains(hit) || hit.contains(el));
  };
  const probes = [[0.5, 0.5], [0.25, 0.25], [0.25, 0.75], [0.75, 0.25], [0.15, 0.5]];
  let lastHit = '';
  for (const [rx, ry] of probes) {
    const cx = r.left + r.width * rx;
    const cy = r.top + r.height * ry;
    if (cx < 0 || cy < 0 || cx > window.innerWidth || cy > window.innerHeight) continue;
    const hit = document.elementFromPoint(cx, cy);
    if (hit) lastHit = (hit.innerText || hit.textContent || hit.getAttribute('aria-label') || hit.tagName).trim();
    if (!isBlocked(hit)) return { ok: true, x: cx, y: cy, hitText: '' };
  }
  return { ok: false, reason: 'occluded', hitText: lastHit };
}
"""

JS_SET_NATIVE_INPUT = JS_FIND_TARGETS + """
({ xpaths, cssSelectors, value }) => {
  const nodes = findTargetNodes(xpaths, cssSelectors, true);
  if (nodes.length === 0) return false;
  const el = nodes[0];
  el.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
  el.focus();
  const proto = el.tagName === 'TEXTAREA' ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
  const desc = Object.getOwnPropertyDescriptor(proto, 'value');
  if (desc && desc.set) { desc.set.call(el, value); } else { el.value = value; }
  if (el._valueTracker) { el._valueTracker.setValue('__agm_reset__'); }
  el.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
  el.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
  return el.value === value;
}
"""

JS_SAMPLE_COMPUTED_STYLE_AND_PSEUDO = """
(selector) => {
  const el = document.querySelector(selector);
  if (!el) return { found: false };
  el.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'nearest' });
  const cs = window.getComputedStyle(el);
  const b = window.getComputedStyle(el, '::before');
  const a = window.getComputedStyle(el, '::after');
  const rect = el.getBoundingClientRect();
  return {
    found: true,
    rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
    self: { fontFamily: cs.fontFamily, fontSize: cs.fontSize, color: cs.color, opacity: cs.opacity, backgroundImage: cs.backgroundImage, backgroundClip: cs.backgroundClip, borderWidth: cs.borderWidth },
    before: { content: b.content, borderWidth: b.borderWidth, transform: b.transform, opacity: b.opacity, backgroundImage: b.backgroundImage },
    after: { content: a.content, borderWidth: a.borderWidth, transform: a.transform, opacity: a.opacity, backgroundImage: a.backgroundImage }
  };
}
"""

JS_CHECK_HORIZONTAL_OVERFLOW = JS_IS_VISIBLE + """
() => {
  const innerWidth = window.innerWidth;
  const scrollWidth = document.documentElement.scrollWidth;
  const overflowPx = Math.max(0, scrollWidth - innerWidth);
  const offenders = [];
  if (overflowPx > 0) {
    for (const el of document.querySelectorAll('body *')) {
      if (!isVis(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > innerWidth + 1) {
        offenders.push({
          tag: el.tagName.toLowerCase(),
          id: el.id || '',
          right: Math.round(r.right),
          innerWidth,
        });
        if (offenders.length >= 10) break;
      }
    }
  }
  return {
    isOk: overflowPx <= 0,
    innerWidth,
    scrollWidth,
    overflowPx,
    offenders,
  };
}
"""

JS_CHECK_CONTRAST_PAIRS = JS_IS_VISIBLE + """
(options) => {
  const cfg = options || {};
  const minRatio = typeof cfg.minRatio === 'number' ? cfg.minRatio : 4.5;
  const maxSamples = typeof cfg.maxSamples === 'number' ? cfg.maxSamples : 40;
  const parseRgba = (css) => {
    const m = (css || '').match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/i);
    if (!m) return null;
    return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
  };
  const effectiveBg = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const bg = parseRgba(window.getComputedStyle(cur).backgroundColor);
      if (bg && bg[3] > 0.1) return bg;
      cur = cur.parentElement;
    }
    return [255, 255, 255, 1];
  };
  const luminance = ([r, g, b]) => {
    const ch = [r, g, b].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  const ratioOf = (fg, bg) => {
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const selector = cfg.selector || 'h1, h2, h3, button, a, label, [role="tab"]';
  const lowContrast = [];
  let checked = 0;
  for (const el of document.querySelectorAll(selector)) {
    if (checked >= maxSamples) break;
    if (!isVis(el)) continue;
    const text = (el.innerText || el.textContent || '').trim();
    if (!text) continue;
    const fg = parseRgba(window.getComputedStyle(el).color);
    if (!fg || fg[3] <= 0.1) continue;
    const bg = effectiveBg(el);
    const ratio = ratioOf(fg, bg);
    checked += 1;
    if (ratio < minRatio) {
      lowContrast.push({
        tag: el.tagName.toLowerCase(),
        id: el.id || '',
        text: text.slice(0, 48),
        ratio: Number(ratio.toFixed(2)),
        minRatio,
      });
    }
  }
  return {
    isOk: lowContrast.length === 0,
    checkedCount: checked,
    lowContrast,
  };
}
"""

JS_CHECK_BROKEN_MEDIA_AND_LINKS = """
() => {
  const brokenImages = [];
  for (const img of document.querySelectorAll('img')) {
    if (!img.complete || img.naturalWidth === 0) {
      brokenImages.push({ src: img.getAttribute('src') || '', alt: img.getAttribute('alt') || '' });
    }
  }
  const brokenLinks = [];
  for (const a of document.querySelectorAll('a')) {
    const href = (a.getAttribute('href') || '').trim();
    if (!href || href === '#' || href.toLowerCase().startsWith('javascript:')) {
      brokenLinks.push({ href, text: (a.textContent || '').trim().slice(0, 48) });
      continue;
    }
    if (href.startsWith('#') && href.length > 1) {
      const targetId = href.slice(1);
      if (!document.getElementById(targetId)) {
        brokenLinks.push({ href, text: (a.textContent || '').trim().slice(0, 48) });
      }
    }
  }
  return {
    isOk: brokenImages.length === 0 && brokenLinks.length === 0,
    imageCount: document.querySelectorAll('img').length,
    linkCount: document.querySelectorAll('a').length,
    brokenImages,
    brokenLinks,
  };
}
"""

JS_RUN_DOM_AUDIT = (
    "(options) => {\n"
    + JS_CHECK_UNOCCLUDED_POINT.replace("\n({ xpaths,", "\nconst checkUnoccluded = ({ xpaths,")
    + "\nconst checkOverflow = "
    + JS_CHECK_HORIZONTAL_OVERFLOW.replace(JS_IS_VISIBLE, "").strip()
    + ";\nconst checkContrast = "
    + JS_CHECK_CONTRAST_PAIRS.replace(JS_IS_VISIBLE, "").strip()
    + ";\nconst checkMediaAndLinks = "
    + JS_CHECK_BROKEN_MEDIA_AND_LINKS.strip()
    + """;
const cfg = options || {};
const overflow = checkOverflow();
const contrast = checkContrast({ minRatio: cfg.minContrastRatio || 4.5 });
const mediaLinks = checkMediaAndLinks();
const occlusion = [];
for (const sel of (cfg.selectors || [])) {
  const res = checkUnoccluded({ xpaths: [], cssSelectors: [sel], avoidTexts: [], checkOcclusion: true });
  if (!res.ok) occlusion.push({ selector: sel, reason: res.reason, hitText: res.hitText || '' });
}
const isOk = overflow.isOk && mediaLinks.isOk && occlusion.length === 0;
return { isOk, overflow, contrast, mediaLinks, occlusion };
}
"""
)
