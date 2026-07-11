/**
 * Generates a branded SVG data URI as a stand-in for real photography.
 * Swap GALLERY_IMAGES sources for real files in /public/images once available —
 * everything that consumes this (grid + lightbox) works unchanged with real <img> URLs.
 */
export function placeholderImage(label: string, w = 1200, h = 900) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#efeae0" />
          <stop offset="55%" stop-color="#d4b483" />
          <stop offset="100%" stop-color="#7c5a34" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)" />
      <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle"
        font-family="Georgia, serif" font-size="${Math.round(w / 26)}" fill="#211f1c" opacity="0.55">
        ${label}
      </text>
    </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
