// Landing audit — paste the function below into mcp__chrome-devtools__evaluate_script.
// Run it twice: at desktop width (1440) and at phone width (390, after emulate/resize).
// Returns { verdict, viewport, findings[] }. verdict: FAIL > WARN > OK.
// FAIL = broken for a visitor (horizontal scroll on a phone, missing/duplicate H1, broken image).
// WARN = craft rule broken (two filled CTAs in one band, low contrast, tiny tap targets, overused font).
async () => {
  const W = window.innerWidth;
  const phone = W <= 480;
  const findings = [];
  const add = (level, check, detail) => findings.push({ level, check, detail });

  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const label = (el) => {
    const id = el.id ? '#' + el.id : '';
    const cls = (el.className && el.className.toString ? el.className.toString() : '').trim().split(/\s+/).slice(0, 2).join('.');
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${id}${cls ? '.' + cls : ''}${text ? ` "${text}"` : ''}`;
  };
  const rgba = (s) => {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  // Effective background: nearest ancestor with an opaque colour. A background image or
  // gradient on the way makes the answer unknowable from CSS alone — return null.
  const backdrop = (el) => {
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;
      const c = rgba(cs.backgroundColor);
      if (c && c.a >= 0.95) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };

  // 1. Exactly one H1.
  const h1s = [...document.querySelectorAll('h1')].filter(visible);
  if (h1s.length !== 1) add('FAIL', 'h1-count', `${h1s.length} visible <h1> — a landing page has exactly one`);

  // 2. No horizontal scroll.
  const sw = document.documentElement.scrollWidth;
  if (sw > W + 1) {
    const wide = [...document.body.querySelectorAll('*')]
      .filter((el) => visible(el) && el.getBoundingClientRect().right > W + 1)
      .filter((el) => !el.closest('[data-allow-overflow]'))
      .slice(0, 5).map(label);
    add('FAIL', 'horizontal-overflow', `page is ${sw}px wide in a ${W}px viewport; widest: ${wide.join(' | ')}`);
  }

  // 3. Bands: [data-band] if the page marks them, else top-level header/section/footer.
  let bands = [...document.querySelectorAll('[data-band]')];
  if (!bands.length) bands = [...document.querySelectorAll('body > header, body > section, body > footer, main > section, main > header, body > main > *')];
  bands = bands.filter(visible);
  if (!bands.length) add('WARN', 'bands', 'no bands found — mark each full-width section with data-band="<name>"');

  // 4. One filled CTA per band. "Filled" = button-like element whose own background differs from the band's.
  for (const band of bands) {
    const bandBg = backdrop(band) || { r: 255, g: 255, b: 255, a: 1 };
    const filled = [...band.querySelectorAll('a, button, [role="button"], input[type="submit"]')]
      .filter(visible)
      .filter((el) => {
        if (el.closest('nav') && !band.matches('nav')) return false;
        const c = rgba(getComputedStyle(el).backgroundColor);
        const r = el.getBoundingClientRect();
        if (!c || c.a < 0.6 || r.height < 28) return false;
        return Math.abs(c.r - bandBg.r) + Math.abs(c.g - bandBg.g) + Math.abs(c.b - bandBg.b) > 30;
      });
    if (filled.length > 1) {
      add('WARN', 'filled-cta-per-band', `band ${band.dataset.band || label(band)} has ${filled.length} filled buttons: ${filled.slice(0, 4).map(label).join(' | ')} — keep one filled, make the rest ghost/text`);
    }
  }

  // 5. Contrast of text (WCAG AA): 4.5:1, or 3:1 for large text (>= 24px, or >= 18.66px bold).
  const lowContrast = [];
  let unknownBg = 0;
  const textEls = [...document.body.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,a,button,span,label,small,figcaption,td,th,blockquote,cite,dt,dd')]
    .filter((el) => visible(el) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  for (const el of textEls) {
    if (el.closest('[aria-hidden="true"], [data-decorative]')) continue;
    const cs = getComputedStyle(el);
    const fg = rgba(cs.color);
    const bg = backdrop(el);
    if (!fg) continue;
    if (!bg) { unknownBg++; continue; }
    const size = parseFloat(cs.fontSize);
    const bold = parseInt(cs.fontWeight, 10) >= 700;
    const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
    const got = ratio(fg, bg);
    if (got < need) lowContrast.push(`${label(el)} ${got.toFixed(2)}:1 (need ${need})`);
  }
  if (lowContrast.length) add('WARN', 'contrast', `${lowContrast.length} text elements below WCAG AA: ${lowContrast.slice(0, 5).join(' | ')}`);
  if (unknownBg) add('INFO', 'contrast-unknown', `${unknownBg} text elements sit on an image or gradient — check those by eye in the screenshot`);

  // 6. Tiny text.
  const tiny = textEls.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 12);
  if (tiny.length) add('WARN', 'tiny-text', `${tiny.length} text elements under 12px: ${tiny.slice(0, 4).map(label).join(' | ')}`);

  // 7. Line length of body copy: ~45–75 characters reads best; over 90 tires the eye.
  const longLines = [...document.querySelectorAll('p')].filter(visible).filter((p) => {
    const cs = getComputedStyle(p);
    const perLine = p.getBoundingClientRect().width / (parseFloat(cs.fontSize) * 0.5);
    return p.textContent.trim().length > 120 && perLine > 90;
  });
  if (longLines.length) add('WARN', 'line-length', `${longLines.length} paragraphs run past ~90 characters a line: ${longLines.slice(0, 3).map(label).join(' | ')} — cap with max-width: 65ch`);

  // 8. Tap targets on a phone: 44×44 minimum (links inside running text are exempt).
  if (phone) {
    const small = [...document.querySelectorAll('a, button, input, select, textarea, [role="button"], summary')]
      .filter(visible)
      .filter((el) => !(el.tagName === 'A' && el.closest('p, li') && getComputedStyle(el).display === 'inline'))
      .filter((el) => { const r = el.getBoundingClientRect(); return r.height < 44 || r.width < 44; });
    if (small.length) add('WARN', 'tap-targets', `${small.length} targets under 44×44px: ${small.slice(0, 5).map((el) => { const r = el.getBoundingClientRect(); return `${label(el)} ${Math.round(r.width)}×${Math.round(r.height)}`; }).join(' | ')}`);
  }

  // 9. Images: alt text present, nothing broken.
  const imgs = [...document.images];
  const noAlt = imgs.filter((i) => !i.hasAttribute('alt'));
  const broken = imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src'));
  if (noAlt.length) add('WARN', 'img-alt', `${noAlt.length} <img> without alt (use alt="" for decoration)`);
  if (broken.length) add('FAIL', 'img-broken', `${broken.length} images failed to load: ${broken.slice(0, 3).map((i) => i.getAttribute('src')).join(' | ')}`);

  // 10. Overused fonts (workspace rule in CLAUDE.md).
  const BANNED = ['inter', 'roboto', 'arial', 'fraunces', 'system-ui', '-apple-system', 'blinkmacsystemfont', 'segoe ui', 'helvetica'];
  for (const [name, el] of [['body', document.body], ['h1', h1s[0]]]) {
    if (!el) continue;
    const first = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase();
    if (BANNED.includes(first)) add('WARN', 'font', `${name} is set in ${first} — overused; pick a face from the DESIGN.md or the brand`);
  }

  const verdict = findings.some((f) => f.level === 'FAIL') ? 'FAIL' : findings.some((f) => f.level === 'WARN') ? 'WARN' : 'OK';
  return { verdict, viewport: `${W}×${window.innerHeight}`, bands: bands.length, findings };
}
