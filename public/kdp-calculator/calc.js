// KDP paperback print cost, royalty, spine and cover figures for Amazon.com.
// Rates and paper calipers are transcribed from KDP Help (see the sources block on the page)
// and kept in one place so the page and any test can read the same numbers.

export const TRIM_SIZES = [
  { id: '5x8', label: '5 × 8 in', w: 5, h: 8 },
  { id: '5.06x7.81', label: '5.06 × 7.81 in', w: 5.06, h: 7.81 },
  { id: '5.25x8', label: '5.25 × 8 in', w: 5.25, h: 8 },
  { id: '5.25x8.25', label: '5.25 × 8.25 in', w: 5.25, h: 8.25 },
  { id: '5.5x8.5', label: '5.5 × 8.5 in', w: 5.5, h: 8.5 },
  { id: '6x9', label: '6 × 9 in', w: 6, h: 9 },
  { id: '6.14x9.21', label: '6.14 × 9.21 in', w: 6.14, h: 9.21 },
  { id: '6.69x9.61', label: '6.69 × 9.61 in', w: 6.69, h: 9.61 },
  { id: '7x10', label: '7 × 10 in', w: 7, h: 10 },
  { id: '7.44x9.69', label: '7.44 × 9.69 in', w: 7.44, h: 9.69 },
  { id: '7.5x9.25', label: '7.5 × 9.25 in', w: 7.5, h: 9.25 },
  { id: '8x10', label: '8 × 10 in', w: 8, h: 10 },
  { id: '8.25x6', label: '8.25 × 6 in (landscape)', w: 8.25, h: 6 },
  { id: '8.25x8.25', label: '8.25 × 8.25 in', w: 8.25, h: 8.25 },
  { id: '8.25x11', label: '8.25 × 11 in', w: 8.25, h: 11 },
  { id: '8.27x11.69', label: '8.27 × 11.69 in (A4)', w: 8.27, h: 11.69 },
  { id: '8.5x8.5', label: '8.5 × 8.5 in', w: 8.5, h: 8.5 },
  { id: '8.5x11', label: '8.5 × 11 in', w: 8.5, h: 11 }
];

export const PAPERS = {
  'bw-white': { id: 'bw-white', label: 'Black ink, white paper', ink: 'bw', caliper: 0.002252, minPages: 24, maxPages: 828 },
  'bw-cream': { id: 'bw-cream', label: 'Black ink, cream paper', ink: 'bw', caliper: 0.0025, minPages: 24, maxPages: 828 },
  'standard-color': { id: 'standard-color', label: 'Standard color, white paper', ink: 'standard', caliper: 0.002252, minPages: 72, maxPages: 600 },
  'premium-color': { id: 'premium-color', label: 'Premium color, white paper', ink: 'premium', caliper: 0.002347, minPages: 24, maxPages: 828 }
};

// Amazon.com printing cost. KDP: "Fixed cost + (page count × per page cost)", with a flat fee
// for short black-ink books (24–110 pages) and for very short premium-color books (24–40 pages).
const INK_RATES = {
  bw: { flatPages: 110, regular: { flat: 2.3, fixed: 1.0, perPage: 0.012 }, large: { flat: 2.84, fixed: 1.0, perPage: 0.017 } },
  premium: { flatPages: 40, regular: { flat: 3.6, fixed: 1.0, perPage: 0.065 }, large: { flat: 4.2, fixed: 1.0, perPage: 0.08 } },
  standard: { flatPages: 0, regular: { flat: 0, fixed: 1.0, perPage: 0.0255 }, large: { flat: 0, fixed: 1.0, perPage: 0.0402 } }
};

export const ROYALTY = { high: 0.6, low: 0.5, threshold: 9.99, lowMax: 9.98, expanded: 0.4, maxList: 250 };
export const BLEED = 0.125;

export function isLargeTrim(trim) {
  return trim.w > 6.12 || trim.h > 9;
}

export function printCost(pages, paper, large) {
  const rates = INK_RATES[paper.ink][large ? 'large' : 'regular'];
  if (pages <= INK_RATES[paper.ink].flatPages) return rates.flat;
  return rates.fixed + pages * rates.perPage;
}

export function royaltyRate(price) {
  return price >= ROYALTY.threshold ? ROYALTY.high : ROYALTY.low;
}

// KDP refuses a list price whose royalty would not cover printing. The rate steps up at $9.99,
// so the floor is either printing ÷ 50% (when that already lands at or below $9.98)
// or $9.99 / printing ÷ 60%, whichever is higher.
export function minimumListPrice(print) {
  const atLowRate = print / ROYALTY.low;
  if (atLowRate <= ROYALTY.lowMax) return atLowRate;
  return Math.max(ROYALTY.threshold, print / ROYALTY.high);
}

export function spineWidth(pages, paper) {
  return pages * paper.caliper;
}

export function coverSize(trim, pages, paper) {
  const spine = spineWidth(pages, paper);
  return {
    spine,
    w: trim.w * 2 + spine + BLEED * 2,
    h: trim.h + BLEED * 2
  };
}

export function gutterMargin(pages) {
  if (pages <= 150) return 0.375;
  if (pages <= 300) return 0.5;
  if (pages <= 500) return 0.625;
  if (pages <= 700) return 0.75;
  return 0.875;
}

const round = (value, places) => {
  const factor = 10 ** places;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

export function summarize({ trim, pages, paper, price }) {
  const large = isLargeTrim(trim);
  const printRaw = printCost(pages, paper, large);
  const print = round(printRaw, 4);
  const rate = royaltyRate(price);
  const royaltyRaw = rate * price - print;
  const royalty = round(royaltyRaw, 2);
  const expanded = round(ROYALTY.expanded * price - print, 2);
  const minList = round(minimumListPrice(print), 2);
  const cover = coverSize(trim, pages, paper);
  const atThreshold = round(ROYALTY.high * ROYALTY.threshold - print, 2);
  const marginPct = price > 0 ? round((royalty / price) * 100, 1) : 0;

  const warnings = [];
  if (pages < paper.minPages) {
    warnings.push({ level: 'error', text: `${paper.label} needs at least ${paper.minPages} pages on KDP.` });
  }
  if (pages > paper.maxPages) {
    warnings.push({ level: 'error', text: `KDP's page limit for ${paper.label.toLowerCase()} is ${paper.maxPages} pages. Thick interiors at large trims have a lower limit; the KDP previewer shows the exact figure.` });
  }
  if (price > ROYALTY.maxList) {
    warnings.push({ level: 'error', text: `KDP's maximum list price on Amazon.com is $${ROYALTY.maxList}.` });
  }
  if (price > 0 && price < minList) {
    warnings.push({ level: 'warn', text: `Below the $${minList.toFixed(2)} minimum: at this price the royalty does not cover printing, and KDP will not accept it.` });
  }
  if (price >= ROYALTY.threshold && atThreshold > royalty) {
    warnings.push({ level: 'info', text: 'A lower price can earn more. The rate steps up at $9.99; check the figure at that price before you go higher.' });
  }
  if (royalty >= 0 && expanded < 0) {
    warnings.push({ level: 'info', text: `Expanded Distribution pays 40%, so at this price it would lose ${Math.abs(expanded).toFixed(2)} USD a copy. Leave it off unless a wider retail listing is worth that.` });
  }

  const rateRow = INK_RATES[paper.ink][large ? 'large' : 'regular'];
  const flat = pages <= INK_RATES[paper.ink].flatPages;

  return {
    large,
    printRaw,
    print,
    cost: { flat, fixed: rateRow.fixed, perPage: rateRow.perPage, flatLimit: INK_RATES[paper.ink].flatPages },
    rate,
    royalty,
    expanded,
    minList,
    marginPct,
    cover,
    spine: cover.spine,
    gutter: gutterMargin(pages),
    spineText: pages >= 79,
    atThreshold,
    belowMinimum: price > 0 && price < minList,
    warnings
  };
}
