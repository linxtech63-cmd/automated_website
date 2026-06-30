import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

const colors = {
  primary: "#0F172A",
  blue: "#2563EB",
  amber: "#F59E0B",
  teal: "#14B8A6",
  light: "#F8FAFC",
  text: "#111827",
  muted: "#64748B"
};

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function svg(width, height, body) {
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="blueprint" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#EFF6FF"/>
        <stop offset="1" stop-color="#DBEAFE"/>
      </linearGradient>
      <linearGradient id="dark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0F172A"/>
        <stop offset="1" stop-color="#1E293B"/>
      </linearGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#0F172A" flood-opacity="0.14"/>
      </filter>
      <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
        <path d="M44 0H0V44" fill="none" stroke="#93C5FD" stroke-width="1" opacity="0.45"/>
      </pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="${colors.light}"/>
    ${body}
  </svg>`;
}

function blueprintBackground(width, height) {
  return `
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#blueprint)"/>
    <rect x="0" y="0" width="${width}" height="${height}" fill="url(#grid)"/>
    <g opacity="0.6" stroke="#2563EB" stroke-width="3" fill="none">
      <path d="M96 160H520V432H96Z"/>
      <path d="M184 160V432M336 160V432M96 272H520"/>
      <path d="M640 190H1060V520H640Z"/>
      <path d="M720 190V520M880 190V520M640 342H1060"/>
      <path d="M132 540H500M132 580H420M132 620H470"/>
    </g>`;
}

function estimateTable(x, y, width, rows, title = "Estimate Summary") {
  const rowHeight = 36;
  const lines = rows
    .map((row, index) => {
      const top = y + 74 + index * rowHeight;
      return `
        <rect x="${x}" y="${top}" width="${width}" height="${rowHeight}" fill="${index % 2 === 0 ? "#FFFFFF" : "#F8FAFC"}"/>
        <text x="${x + 24}" y="${top + 23}" font-size="14" fill="${colors.text}" font-family="Arial, sans-serif">${esc(row[0])}</text>
        <text x="${x + width - 260}" y="${top + 23}" font-size="14" fill="${colors.muted}" font-family="Arial, sans-serif">${esc(row[1])}</text>
        <text x="${x + width - 126}" y="${top + 23}" font-size="14" font-weight="700" fill="${colors.text}" font-family="Arial, sans-serif">${esc(row[2])}</text>
      `;
    })
    .join("");

  return `
    <g filter="url(#shadow)">
      <rect x="${x}" y="${y}" width="${width}" height="${120 + rows.length * rowHeight}" rx="22" fill="#FFFFFF" stroke="#CBD5E1"/>
      <rect x="${x}" y="${y}" width="${width}" height="64" rx="22" fill="#0F172A"/>
      <text x="${x + 24}" y="${y + 40}" font-size="22" font-weight="800" fill="#FFFFFF" font-family="Arial, sans-serif">${esc(title)}</text>
      <text x="${x + width - 252}" y="${y + 40}" font-size="13" font-weight="700" fill="#F59E0B" font-family="Arial, sans-serif">DEVIGITAL SYSTEMS LLC</text>
      <rect x="${x}" y="${y + 64}" width="${width}" height="36" fill="#E2E8F0"/>
      <text x="${x + 24}" y="${y + 87}" font-size="12" font-weight="700" fill="${colors.muted}" font-family="Arial, sans-serif">ITEM</text>
      <text x="${x + width - 260}" y="${y + 87}" font-size="12" font-weight="700" fill="${colors.muted}" font-family="Arial, sans-serif">QTY / UNIT</text>
      <text x="${x + width - 126}" y="${y + 87}" font-size="12" font-weight="700" fill="${colors.muted}" font-family="Arial, sans-serif">TOTAL</text>
      ${lines}
      <rect x="${x + 24}" y="${y + 84 + rows.length * rowHeight}" width="${width - 48}" height="1" fill="#CBD5E1"/>
      <text x="${x + 24}" y="${y + 114 + rows.length * rowHeight}" font-size="13" fill="${colors.muted}" font-family="Arial, sans-serif">Scope notes, assumptions, quantities, units, and cost columns</text>
    </g>`;
}

function calculator(x, y) {
  const buttons = Array.from({ length: 12 })
    .map((_, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      return `<rect x="${x + 24 + col * 44}" y="${y + 86 + row * 40}" width="28" height="24" rx="6" fill="${index % 4 === 0 ? "#DBEAFE" : "#E2E8F0"}"/>`;
    })
    .join("");

  return `
    <g filter="url(#shadow)">
      <rect x="${x}" y="${y}" width="180" height="260" rx="26" fill="#FFFFFF" stroke="#CBD5E1"/>
      <rect x="${x + 24}" y="${y + 26}" width="132" height="42" rx="10" fill="#0F172A"/>
      <text x="${x + 102}" y="${y + 54}" font-size="20" font-weight="800" fill="#14B8A6" text-anchor="middle" font-family="Arial, sans-serif">128.45</text>
      ${buttons}
    </g>`;
}

function hardHat(x, y, scale = 1) {
  return `
    <g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M28 92C32 42 66 16 118 16C170 16 204 42 208 92Z" fill="#F59E0B"/>
      <path d="M52 92V52C68 36 88 28 118 28C148 28 168 36 184 52V92" fill="none" stroke="#92400E" stroke-width="8" opacity="0.45"/>
      <rect x="18" y="86" width="204" height="28" rx="14" fill="#D97706"/>
      <rect x="82" y="14" width="72" height="88" rx="18" fill="#FBBF24" opacity="0.85"/>
    </g>`;
}

function heroImage() {
  return svg(
    1400,
    1000,
    `
    ${blueprintBackground(1400, 1000)}
    <g transform="rotate(-6 650 520)">
      ${estimateTable(560, 220, 560, [
        ["Concrete slab", "4,820 SF", "$38,450"],
        ["Drywall assembly", "12,400 SF", "$72,880"],
        ["Electrical rough-in", "1 LS", "$44,200"],
        ["HVAC ductwork", "2,760 LF", "$58,900"],
        ["Roofing system", "9,300 SF", "$61,750"]
      ])}
    </g>
    ${calculator(200, 548)}
    ${hardHat(238, 226, 1.15)}
    <g filter="url(#shadow)" transform="rotate(8 980 690)">
      <rect x="840" y="600" width="330" height="210" rx="24" fill="#FFFFFF" stroke="#CBD5E1"/>
      <rect x="866" y="626" width="278" height="158" rx="16" fill="#EFF6FF"/>
      <path d="M900 744H1120M900 704H1110M900 668H1080" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
      <circle cx="1050" cy="714" r="30" fill="#14B8A6" opacity="0.8"/>
    </g>
    <g filter="url(#shadow)">
      <rect x="88" y="92" width="360" height="92" rx="24" fill="#FFFFFF"/>
      <text x="116" y="130" font-size="18" font-weight="800" fill="${colors.primary}" font-family="Arial, sans-serif">Bid-ready takeoffs</text>
      <text x="116" y="158" font-size="14" fill="${colors.muted}" font-family="Arial, sans-serif">Quantities, units, cost breakdowns</text>
    </g>`
  );
}

function professionalReview() {
  return svg(
    1200,
    900,
    `
    <rect width="1200" height="900" fill="#F8FAFC"/>
    ${blueprintBackground(1200, 900)}
    <g filter="url(#shadow)">
      <rect x="132" y="120" width="936" height="660" rx="32" fill="#FFFFFF" stroke="#CBD5E1"/>
      <rect x="188" y="178" width="520" height="422" rx="18" fill="#EFF6FF" stroke="#BFDBFE"/>
      <path d="M238 260H642M238 342H642M238 424H642M340 212V552M504 212V552" stroke="#2563EB" stroke-width="4" opacity="0.55"/>
      <path d="M770 214H1004M770 262H944M770 310H982M770 402H1004M770 450H934" stroke="#CBD5E1" stroke-width="16" stroke-linecap="round"/>
      <circle cx="838" cy="604" r="52" fill="#F59E0B"/>
      <path d="M740 690C820 624 902 624 980 690" stroke="#0F172A" stroke-width="32" stroke-linecap="round"/>
      <rect x="300" y="650" width="360" height="40" rx="20" fill="#0F172A"/>
      <text x="188" y="708" font-size="28" font-weight="800" fill="${colors.primary}" font-family="Arial, sans-serif">Plan review and scope notes</text>
    </g>`
  );
}

function estimateImage(title, accent = colors.blue) {
  return svg(
    1000,
    750,
    `
    <rect width="1000" height="750" fill="#F8FAFC"/>
    ${estimateTable(90, 82, 820, [
      ["Site preparation", "1 LS", "$12,450"],
      ["Material takeoff", "3,240 SF", "$28,720"],
      ["Labor estimate", "186 HRS", "$16,920"],
      ["Equipment allowance", "1 LS", "$8,650"],
      ["Scope contingency", "1 LS", "$6,140"]
    ], title)}
    <circle cx="826" cy="630" r="54" fill="${accent}" opacity="0.14"/>
    <circle cx="884" cy="642" r="28" fill="${colors.amber}" opacity="0.35"/>`
  );
}

function projectImage(title, subtitle, accent = colors.blue) {
  return svg(
    1100,
    825,
    `
    <rect width="1100" height="825" fill="#F8FAFC"/>
    <rect x="0" y="0" width="1100" height="360" fill="url(#dark)"/>
    <circle cx="920" cy="150" r="140" fill="${accent}" opacity="0.22"/>
    <g filter="url(#shadow)">
      <rect x="110" y="184" width="880" height="492" rx="34" fill="#FFFFFF"/>
      <rect x="178" y="254" width="188" height="342" rx="18" fill="#DBEAFE"/>
      <rect x="404" y="208" width="254" height="388" rx="18" fill="#E2E8F0"/>
      <rect x="696" y="300" width="226" height="296" rx="18" fill="#BFDBFE"/>
      ${Array.from({ length: 20 })
        .map((_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          return `<rect x="${428 + col * 42}" y="${252 + row * 64}" width="22" height="28" rx="4" fill="#FFFFFF"/>`;
        })
        .join("")}
      <rect x="164" y="620" width="760" height="22" rx="11" fill="#0F172A"/>
    </g>
    <text x="110" y="746" font-size="34" font-weight="800" fill="${colors.primary}" font-family="Arial, sans-serif">${esc(title)}</text>
    <text x="110" y="786" font-size="20" fill="${colors.muted}" font-family="Arial, sans-serif">${esc(subtitle)}</text>`
  );
}

function tradeImage(title, accent, symbol) {
  return svg(
    900,
    675,
    `
    <rect width="900" height="675" fill="#F8FAFC"/>
    <rect x="56" y="56" width="788" height="500" rx="32" fill="#FFFFFF" stroke="#CBD5E1" filter="url(#shadow)"/>
    <rect x="100" y="108" width="700" height="300" rx="20" fill="#EFF6FF"/>
    <rect x="100" y="108" width="700" height="300" rx="20" fill="url(#grid)" opacity="0.7"/>
    <path d="M160 206H742M160 294H742M240 154V372M420 154V372M600 154V372" stroke="${accent}" stroke-width="7" stroke-linecap="round" opacity="0.65"/>
    <circle cx="664" cy="256" r="70" fill="${accent}" opacity="0.15"/>
    <text x="664" y="282" font-size="76" font-weight="800" fill="${accent}" text-anchor="middle" font-family="Arial, sans-serif">${esc(symbol)}</text>
    <text x="100" y="482" font-size="32" font-weight="800" fill="${colors.primary}" font-family="Arial, sans-serif">${esc(title)}</text>
    <text x="100" y="522" font-size="18" fill="${colors.muted}" font-family="Arial, sans-serif">Trade-specific quantity and cost review</text>`
  );
}

function hardHatImage() {
  return svg(
    1000,
    750,
    `
    ${blueprintBackground(1000, 750)}
    ${hardHat(360, 170, 1.35)}
    ${calculator(148, 378)}
    <g filter="url(#shadow)">
      <rect x="486" y="392" width="360" height="162" rx="24" fill="#FFFFFF"/>
      <text x="520" y="438" font-size="28" font-weight="800" fill="${colors.primary}" font-family="Arial, sans-serif">Plan Desk</text>
      <text x="520" y="478" font-size="17" fill="${colors.muted}" font-family="Arial, sans-serif">Hard hat on plans with measuring tools</text>
    </g>`
  );
}

function markupImage() {
  return svg(
    1000,
    750,
    `
    <rect width="1000" height="750" fill="#F8FAFC"/>
    <g filter="url(#shadow)">
      <rect x="100" y="90" width="800" height="540" rx="30" fill="#FFFFFF" stroke="#CBD5E1"/>
      <rect x="146" y="142" width="708" height="400" rx="20" fill="#EFF6FF"/>
      <path d="M198 244H794M198 344H794M198 444H794M310 178V514M508 178V514M690 178V514" stroke="#2563EB" stroke-width="5" opacity="0.48"/>
      <path d="M250 462C346 306 500 304 612 420C670 480 730 472 782 398" stroke="#F59E0B" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="612" cy="420" r="22" fill="#14B8A6"/>
      <rect x="190" y="570" width="360" height="18" rx="9" fill="#CBD5E1"/>
      <rect x="190" y="600" width="260" height="18" rx="9" fill="#CBD5E1"/>
    </g>`
  );
}

function ogImage() {
  return svg(
    1200,
    630,
    `
    <rect width="1200" height="630" fill="#0F172A"/>
    <rect x="0" y="0" width="1200" height="630" fill="url(#grid)" opacity="0.12"/>
    <circle cx="972" cy="168" r="168" fill="#2563EB" opacity="0.28"/>
    <circle cx="998" cy="432" r="112" fill="#F59E0B" opacity="0.24"/>
    <text x="84" y="168" font-size="30" font-weight="800" fill="#F59E0B" font-family="Arial, sans-serif">DEVIGITAL SYSTEMS LLC</text>
    <text x="84" y="284" font-size="62" font-weight="800" fill="#FFFFFF" font-family="Arial, sans-serif">Construction Estimating</text>
    <text x="84" y="354" font-size="62" font-weight="800" fill="#FFFFFF" font-family="Arial, sans-serif">and Cost Takeoffs</text>
    <text x="84" y="440" font-size="26" fill="#CBD5E1" font-family="Arial, sans-serif">Material takeoff, quantity takeoff, bid preparation, and outsourced estimating support.</text>
    <rect x="84" y="496" width="240" height="54" rx="16" fill="#2563EB"/>
    <text x="204" y="531" font-size="19" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Arial, sans-serif">Get Free Estimate</text>`
  );
}

const assets = [
  ["public/images/hero/blueprints-calculator-tools.png", heroImage(), "png"],
  ["public/images/hero/hard-hat-on-plans.png", hardHatImage(), "png"],
  ["public/images/hero/estimate-sheet-preview.png", estimateImage("Estimate Sheet Preview", colors.teal), "png"],
  ["public/images/hero/plan-markup-screenshot.png", markupImage(), "png"],
  ["public/images/hero/professional-reviewing-plans.png", professionalReview(), "png"],
  ["public/images/samples/residential-estimate-sample.png", estimateImage("Residential Estimate", colors.blue), "png"],
  ["public/images/samples/commercial-estimate-sample.png", estimateImage("Commercial Estimate", colors.teal), "png"],
  ["public/images/samples/concrete-estimate-sample.png", estimateImage("Concrete Estimate", colors.amber), "png"],
  ["public/images/samples/drywall-takeoff-sample.png", estimateImage("Drywall Takeoff", colors.blue), "png"],
  ["public/images/samples/roofing-estimate-sample.png", estimateImage("Roofing Estimate", colors.teal), "png"],
  ["public/images/samples/mep-estimate-sample.png", estimateImage("MEP Estimate", colors.amber), "png"],
  ["public/images/portfolio/residential-project-rendering.png", projectImage("Residential Project", "Home estimating visual", colors.blue), "png"],
  ["public/images/portfolio/commercial-project-rendering.png", projectImage("Commercial Project", "Office estimating visual", colors.teal), "png"],
  ["public/images/portfolio/residential-home-estimate.png", projectImage("Residential Home Estimate", "Framing, finishes, exterior scope", colors.blue), "png"],
  ["public/images/portfolio/commercial-office-estimate.png", projectImage("Commercial Office Estimate", "Multi-trade bid support", colors.teal), "png"],
  ["public/images/portfolio/retail-store-fit-out-estimate.png", projectImage("Retail Store Fit-Out", "Tenant improvement scope", colors.amber), "png"],
  ["public/images/portfolio/industrial-warehouse-estimate.png", projectImage("Industrial Warehouse", "Concrete, steel, shell scope", colors.blue), "png"],
  ["public/images/portfolio/restaurant-build-estimate.png", projectImage("Restaurant Build Estimate", "Kitchen, dining, MEP scope", colors.teal), "png"],
  ["public/images/portfolio/university-building-estimate.png", projectImage("University Building", "Institutional estimating scope", colors.amber), "png"],
  ["public/images/icons/trade-hvac.png", tradeImage("HVAC Estimating", colors.blue, "HVAC"), "png"],
  ["public/images/icons/trade-electrical.png", tradeImage("Electrical Estimating", colors.amber, "E"), "png"],
  ["public/images/icons/trade-plumbing.png", tradeImage("Plumbing Estimating", colors.teal, "P"), "png"],
  ["public/images/icons/trade-concrete.png", tradeImage("Concrete Estimating", colors.blue, "C"), "png"],
  ["public/images/icons/trade-roofing.png", tradeImage("Roofing Estimating", colors.amber, "R"), "png"],
  ["public/images/icons/trade-drywall.png", tradeImage("Drywall Estimating", colors.teal, "D"), "png"],
  ["public/og/default-og.jpg", ogImage(), "jpg"]
];

for (const [relativePath, source, format] of assets) {
  const outPath = path.join(root, relativePath);
  await mkdir(path.dirname(outPath), { recursive: true });
  const pipeline = sharp(Buffer.from(source));
  if (format === "jpg") {
    await pipeline.jpeg({ quality: 88, progressive: true }).toFile(outPath);
  } else {
    await pipeline.png({ compressionLevel: 9 }).toFile(outPath);
  }
}

console.log(`Generated ${assets.length} original placeholder assets.`);
