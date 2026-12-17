import { TRIM_SIZES, PAPERS, summarize } from './calc.js';

const $ = (id) => document.getElementById(id);

const usd2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
const int = new Intl.NumberFormat('en-US');
const fixed = (value, places) => value.toFixed(places);

const inputs = {
  trim: $('trim'),
  pages: $('pages'),
  paper: $('paper'),
  price: $('price')
};

function readForm() {
  const trim = TRIM_SIZES.find((size) => size.id === inputs.trim.value) ?? TRIM_SIZES[5];
  const paper = PAPERS[inputs.paper.value] ?? PAPERS['bw-white'];
  const pages = Math.max(0, Math.round(Number(inputs.pages.value) || 0));
  const price = Number(inputs.price.value) || 0;
  return { trim, paper, pages, price };
}

function drawCover(trim, cover) {
  const scale = 316 / cover.w;
  const padX = 16;
  const padY = 30;
  const bleed = 0.125 * scale;
  const trimW = trim.w * scale;
  const spine = Math.max(2, cover.spine * scale);
  const w = trimW * 2 + spine;
  const h = cover.h * scale;
  const frontX = padX + trimW + spine;
  const top = padY;
  const bottom = padY + h;
  const viewW = Math.ceil(w + padX + 42);
  const viewH = Math.ceil(h + padY + 34);

  return `<svg viewBox="0 0 ${viewW} ${viewH}" role="img" aria-label="Cover plan: full cover ${fixed(cover.w, 2)} by ${fixed(cover.h, 2)} inches with a ${fixed(cover.spine, 3)} inch spine.">
  <rect x="${padX}" y="${top}" width="${w}" height="${h}" class="cv-bleed"/>
  <rect x="${padX}" y="${top}" width="${trimW}" height="${h}" class="cv-panel"/>
  <rect x="${padX + trimW}" y="${top}" width="${spine}" height="${h}" class="cv-spine"/>
  <rect x="${frontX}" y="${top}" width="${trimW}" height="${h}" class="cv-panel"/>
  <rect x="${padX + bleed}" y="${top + bleed}" width="${w - bleed * 2}" height="${h - bleed * 2}" class="cv-trim"/>
  <line x1="${padX}" y1="${top - 10}" x2="${padX + w}" y2="${top - 10}" class="cv-dim"/>
  <line x1="${padX}" y1="${top - 14}" x2="${padX}" y2="${top - 6}" class="cv-dim"/>
  <line x1="${padX + w}" y1="${top - 14}" x2="${padX + w}" y2="${top - 6}" class="cv-dim"/>
  <text x="${padX + w / 2}" y="${top - 16}" class="cv-label" text-anchor="middle">${fixed(cover.w, 3)} in</text>
  <line x1="${padX + w + 10}" y1="${top}" x2="${padX + w + 10}" y2="${bottom}" class="cv-dim"/>
  <line x1="${padX + w + 6}" y1="${top}" x2="${padX + w + 14}" y2="${top}" class="cv-dim"/>
  <line x1="${padX + w + 6}" y1="${bottom}" x2="${padX + w + 14}" y2="${bottom}" class="cv-dim"/>
  <text x="${padX + w + 26}" y="${top + h / 2}" class="cv-label" text-anchor="middle" transform="rotate(90 ${padX + w + 26} ${top + h / 2})">${fixed(cover.h, 3)} in</text>
  <text x="${padX + trimW / 2}" y="${top + h / 2}" class="cv-panel-label" text-anchor="middle">BACK</text>
  <text x="${frontX + trimW / 2}" y="${top + h / 2}" class="cv-panel-label" text-anchor="middle">FRONT</text>
  <text x="${padX + w / 2}" y="${bottom + 18}" class="cv-spine-label" text-anchor="middle">spine ${fixed(cover.spine, 3)} in</text>
</svg>`;
}

function render() {
  const { trim, paper, pages, price } = readForm();
  const result = summarize({ trim, pages, paper, price });

  $('printCost').textContent = usd2.format(result.print);
  $('printFormula').textContent = result.cost.flat
    ? `Flat fee for 24–${result.cost.flatLimit} pages at ${result.large ? 'large' : 'regular'} trim`
    : `$1.00 + ${pages} × $${result.cost.perPage} per page`;

  $('royaltyRate').textContent = `${Math.round(result.rate * 100)}%`;
  $('royaltyRateNote').textContent = result.rate === 0.6
    ? 'List price is $9.99 or more'
    : 'List prices of $9.98 or less pay 50%';

  $('royalty').textContent = usd2.format(result.royalty);
  $('margin').textContent = price > 0 ? `${result.marginPct.toFixed(1)}% of list price` : '—';
  $('expanded').textContent = usd2.format(result.expanded);
  $('minList').textContent = usd2.format(result.minList);

  $('spine').textContent = `${fixed(result.spine, 3)} in`;
  $('spineMm').textContent = `${fixed(result.spine * 25.4, 1)} mm · ${pages} × ${paper.caliper} in`;
  $('cover').textContent = `${fixed(result.cover.w, 3)} × ${fixed(result.cover.h, 3)} in`;
  $('coverPx').textContent = `${int.format(Math.round(result.cover.w * 300))} × ${int.format(Math.round(result.cover.h * 300))} px at 300 DPI`;
  $('gutter').textContent = `${fixed(result.gutter, 3)} in`;
  $('gutterNote').textContent = 'minimum inside margin for this page count';
  $('spineText').textContent = result.spineText ? 'Allowed' : 'Not allowed';
  $('spineTextNote').textContent = result.spineText
    ? 'keep 0.0625 in clear either side of the fold'
    : 'KDP prints spine text from 79 pages up';

  $('trimClass').textContent = result.large
    ? 'Large trim: over 6.12 in wide or 9 in tall, so the higher printing cost.'
    : 'Regular trim: the lower printing cost.';
  $('paperClass').textContent = `${paper.minPages} – ${paper.maxPages} pages on KDP.`;

  const tip = $('thresholdTip');
  if (price > 0 && price < 9.99 && result.atThreshold > result.royalty) {
    const gain = result.atThreshold - result.royalty;
    tip.hidden = false;
    tip.innerHTML = `<strong>$${price.toFixed(2)} is in the 50% band.</strong> The same book at $9.99 keeps ${usd2.format(result.atThreshold)} a copy — ${usd2.format(gain)} more than ${usd2.format(result.royalty)}.`;
  } else {
    tip.hidden = true;
  }

  const list = $('warnings');
  list.innerHTML = result.warnings.map((warning) => `<li class="w-${warning.level}">${warning.text}</li>`).join('');
  list.hidden = result.warnings.length === 0;

  $('coverPlan').innerHTML = drawCover(trim, result.cover);

  $('liveSummary').textContent = `${trim.label}, ${pages} pages, ${paper.label}: ${usd2.format(result.print)} to print, ${usd2.format(result.royalty)} royalty, spine ${fixed(result.spine, 3)} inches.`;
}

function syncDefaults() {
  const paper = PAPERS[inputs.paper.value];
  inputs.pages.min = String(paper.minPages);
  inputs.pages.max = String(paper.maxPages);
}

Object.values(inputs).forEach((field) => {
  field.addEventListener('input', () => {
    if (field === inputs.paper) syncDefaults();
    render();
  });
  field.addEventListener('change', render);
});

$('reset').addEventListener('click', () => {
  inputs.trim.value = '6x9';
  inputs.pages.value = '300';
  inputs.paper.value = 'bw-white';
  inputs.price.value = '12.99';
  syncDefaults();
  render();
});

syncDefaults();
render();
