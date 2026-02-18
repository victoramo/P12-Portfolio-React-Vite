// helpers.jsx

/**
 * Convertit une couleur HEX vers rgba(...)
 * Supporte: #RGB, #RRGGBB, #RRGGBBAA (ou sans #)
 * @param {string} hex
 * @param {number} alpha 0..1 (optionnel)
 * @returns {string} rgba(r,g,b,a)
 */
export const hexToRgba = (hex, alpha = 1) => {
  if (!hex || typeof hex !== "string") return `rgba(0, 0, 0, ${clamp01(alpha)})`;

  let h = hex.trim().replace(/^#/, "");

  // #RGB -> #RRGGBB
  if (h.length === 3) {
    h = h.split("").map((c) => c + c).join("");
  }

  // #RRGGBBAA -> extraire l'alpha depuis AA (et multiplier par alpha param)
  if (h.length === 8) {
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const aFromHex = parseInt(h.slice(6, 8), 16) / 255;

    if ([r, g, b].some(Number.isNaN)) {
      return `rgba(0, 0, 0, ${clamp01(alpha)})`;
    }
    return `rgba(${r}, ${g}, ${b}, ${clamp01(aFromHex * alpha)})`;
  }

  // #RRGGBB
  if (h.length === 6) {
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);

    if ([r, g, b].some(Number.isNaN)) {
      return `rgba(0, 0, 0, ${clamp01(alpha)})`;
    }
    return `rgba(${r}, ${g}, ${b}, ${clamp01(alpha)})`;
  }

  // Format inattendu -> fallback
  return `rgba(0, 0, 0, ${clamp01(alpha)})`;
};

const clamp01 = (n) => {
  const v = Number(n);
  if (Number.isNaN(v)) return 1;
  return Math.min(1, Math.max(0, v));
};
