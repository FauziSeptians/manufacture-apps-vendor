import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import {
  CATEGORIES,
  FACILITIES_HIGHLIGHT,
  HIGHLIGHT_MATERIALS,
  PARTNER_BRANDS,
  PROCESS_STEPS,
  SERVICES,
  STATS,
} from '../src/data/content.ts';
import { product } from '../src/data/product.ts';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUTPUT_PDF = path.join(PUBLIC_DIR, 'katalog-wartiwan.pdf');
const TEMP_HTML = path.join(ROOT, '.tmp-catalog-print.html');

const EDGE_PATHS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];

const browserPath = EDGE_PATHS.find((p) => fs.existsSync(p));
if (!browserPath) {
  throw new Error(
    'Microsoft Edge atau Google Chrome tidak ditemukan untuk render PDF.'
  );
}

const imageCache = new Map();
const toOptimizedDataUrl = async (publicAssetPath, width = 560) => {
  const key = `${publicAssetPath}:${width}`;
  if (imageCache.has(key)) return imageCache.get(key);

  const cleanPath = publicAssetPath.replace(/^\/+/, '');
  const absPath = path.join(PUBLIC_DIR, cleanPath);
  const buffer = await sharp(absPath)
    .resize({ width, withoutEnlargement: true })
    .flatten({ background: '#E3E5E8' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();

  const dataUrl = `data:image/jpeg;base64,${buffer.toString('base64')}`;
  imageCache.set(key, dataUrl);
  return dataUrl;
};

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const TONE_BG = {
  gold: '#C9A24A',
  'silver-light': '#E3E5E8',
  silver: '#CDD0D4',
};

const categoryOverviewCards = (
  await Promise.all(
    CATEGORIES.map(
      async (cat) => `
    <div class="cat-card" style="background:${TONE_BG[cat.tone]};">
      <div class="cat-top">
        <span>${esc(cat.n)}</span>
        <span>MOQ 50 PCS</span>
      </div>
      <div class="cat-img-wrap">
        <img src="${await toOptimizedDataUrl(cat.image, 520)}" alt="${esc(cat.name)}" />
      </div>
      <div class="cat-body">
        <div class="cat-title">${esc(cat.name)}</div>
        <div class="cat-desc">${esc(cat.desc)}</div>
      </div>
    </div>
  `
    )
  )
).join('');

const categoryDetailPages = (
  await Promise.all(
    CATEGORIES.map(async (cat) => {
      const items = product[cat.productKey] || [];
      const itemCards = (
        await Promise.all(
          items.map(
            async (item, idx) => `
      <div class="prod-card">
        <div class="prod-img-wrap">
          <img src="${await toOptimizedDataUrl(item.url, 460)}" alt="${esc(item.title)}" />
        </div>
        <div class="prod-meta">
          <div class="prod-num">${String(idx + 1).padStart(2, '0')} · MOQ 50 PCS</div>
          <div class="prod-title">${esc(item.title)}</div>
        </div>
      </div>
    `
          )
        )
      ).join('');

      return `
    <section class="page detail-page">
      <div class="detail-header">
        <div>
          <div class="label">${esc(cat.n)} — KOLEKSI ${esc(cat.name.toUpperCase())}</div>
          <h2 class="h2">${esc(cat.name)}</h2>
        </div>
        <div class="detail-header-right">
          <p class="muted-p">${esc(cat.desc)}</p>
          <div class="badge-row">
            <span class="badge-dark">Minimal Order 50 pcs</span>
            <span class="badge-outline">Custom Bordir &amp; Sablon</span>
            <span class="badge-outline">${items.length} Artikel</span>
          </div>
        </div>
      </div>
      <div class="prod-grid">
        ${itemCards}
      </div>
      <div class="page-footer">
        <span>PT. WARTIWAN INDUSTRI NUSANTARA — KATALOG OEM &amp; B2B</span>
        <span>KATEGORI ${esc(cat.n)}: ${esc(cat.name.toUpperCase())}</span>
      </div>
    </section>
  `;
    })
  )
).join('');

const coverImg1 = await toOptimizedDataUrl('/assets/product/backpack/backpack18.png', 600);
const coverImg2 = await toOptimizedDataUrl('/assets/facility/tempat produksi.png', 600);
const coverImg3 = await toOptimizedDataUrl('/assets/product/waistbag/waistbag11.png', 600);

const facilityCardsHtml = (
  await Promise.all(
    FACILITIES_HIGHLIGHT.map(
      async (f) => `
        <div class="fac-card">
          <div class="fac-img">
            <img src="${await toOptimizedDataUrl(f.image, 600)}" alt="${esc(f.title)}" />
          </div>
          <div class="fac-title">${esc(f.title)}</div>
          <div class="fac-desc">${esc(f.desc)}</div>
        </div>`
    )
  )
).join('');

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Katalog Produk — PT. Wartiwan Industri Nusantara</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #FAFAF8;
      color: #16161A;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      font-size: 13px;
      line-height: 1.5;
    }
    .font-display, .h1, .h2, .h3, .stat-val, .cat-title, .prod-title {
      font-family: 'Anton', Impact, sans-serif;
      font-weight: 400;
      text-transform: uppercase;
    }
    .label {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }
    .page {
      width: 210mm;
      min-height: 297mm;
      padding: 16mm 14mm 14mm;
      position: relative;
      background: #FAFAF8;
      page-break-after: always;
      break-after: page;
      display: flex;
      flex-direction: column;
    }
    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }

    /* PAGE 1: COVER */
    .cover-page {
      padding: 0;
      background: #FAFAF8;
      justify-content: space-between;
    }
    .cover-hero {
      background: #C9A24A;
      color: #16161A;
      padding: 20mm 14mm 16mm;
      text-align: center;
      border-bottom: 1.5px solid #16161A;
    }
    .cover-wordmark {
      font-family: 'Anton', Impact, sans-serif;
      font-size: 128px;
      line-height: 0.9;
      letter-spacing: -0.01em;
      text-transform: uppercase;
      margin: 10px 0 0;
    }
    .cover-intro {
      padding: 14mm 14mm 10mm;
      border-bottom: 1.5px solid #16161A;
    }
    .cover-tagline {
      font-size: 24px;
      line-height: 1.3;
      font-weight: 500;
      margin: 0 0 10px;
      max-width: 160mm;
    }
    .cover-sub {
      font-size: 13px;
      color: #4A4D52;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      border-bottom: 1.5px solid #16161A;
    }
    .stat-cell {
      padding: 10mm 6mm;
      border-right: 1.5px solid #16161A;
    }
    .stat-cell:last-child {
      border-right: none;
    }
    .stat-val {
      font-size: 42px;
      line-height: 1;
    }
    .stat-lbl {
      font-size: 11px;
      color: #4A4D52;
      margin-top: 4px;
    }
    .cover-preview {
      padding: 10mm 14mm;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      flex: 1;
    }
    .cover-preview-box {
      border-radius: 4px;
      overflow: hidden;
      background: #E3E5E8;
      border: 1px solid #16161A;
      position: relative;
      height: 52mm;
    }
    .cover-preview-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .cover-footer {
      background: #16161A;
      color: #FAFAF8;
      padding: 10mm 14mm;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
    }
    .cover-footer strong {
      color: #D9B45A;
      font-weight: 600;
    }

    /* PAGE 2: PROFILE, SERVICES, PROCESS, MATERIAL */
    .h2 {
      font-size: 40px;
      line-height: 0.96;
      margin: 6px 0 0;
    }
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1.25fr;
      gap: 12mm;
      align-items: start;
    }
    .service-row {
      display: flex;
      gap: 12px;
      align-items: baseline;
      padding: 8px 0;
      border-top: 1.5px solid #16161A;
      font-size: 12px;
    }
    .service-row:last-child {
      border-bottom: 1.5px solid #16161A;
    }
    .service-num {
      font-family: 'Anton', Impact, sans-serif;
      font-size: 18px;
      min-width: 24px;
    }
    .dark-block {
      background: #16161A;
      color: #FAFAF8;
      padding: 10mm;
      border-radius: 4px;
      margin-top: 8mm;
    }
    .process-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-top: 6mm;
    }
    .process-step {
      border-top: 1.5px solid #D9B45A;
      padding-top: 8px;
    }
    .process-num {
      font-family: 'Anton', Impact, sans-serif;
      font-size: 30px;
      color: #D9B45A;
      line-height: 1;
    }
    .process-title {
      font-family: 'Anton', Impact, sans-serif;
      font-size: 16px;
      margin: 6px 0 4px;
      text-transform: uppercase;
    }
    .process-desc {
      font-size: 10.5px;
      color: #C9CCD0;
      line-height: 1.4;
    }
    .mat-section {
      margin-top: 8mm;
    }
    .mat-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px 14px;
      margin-top: 4mm;
    }
    .mat-row {
      border-top: 1.5px solid #16161A;
      padding: 8px 0;
    }
    .mat-name {
      font-family: 'Anton', Impact, sans-serif;
      font-size: 20px;
      line-height: 1.1;
      text-transform: uppercase;
    }
    .mat-desc {
      font-size: 11px;
      color: #4A4D52;
      margin-top: 2px;
    }
    .partner-strip {
      margin-top: auto;
      padding-top: 6mm;
    }
    .partner-grid {
      display: grid;
      grid-template-columns: repeat(9, 1fr);
      border-top: 1.5px solid #16161A;
      border-left: 1.5px solid #16161A;
      margin-top: 6px;
    }
    .partner-cell {
      border-right: 1.5px solid #16161A;
      border-bottom: 1.5px solid #16161A;
      padding: 6px 3px;
      text-align: center;
      font-family: 'Anton', Impact, sans-serif;
      font-size: 11px;
      text-transform: uppercase;
    }

    /* PAGE 3: 8 CATEGORIES OVERVIEW */
    .cat-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-top: 8mm;
      flex: 1;
    }
    .cat-card {
      border-radius: 4px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 8px;
      border: 1px solid rgba(22, 22, 26, 0.15);
    }
    .cat-top {
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.08em;
    }
    .cat-img-wrap {
      width: 100%;
      aspect-ratio: 4 / 5;
      border-radius: 3px;
      overflow: hidden;
      background: rgba(0, 0, 0, 0.05);
    }
    .cat-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .cat-title {
      font-size: 20px;
      line-height: 1;
    }
    .cat-desc {
      font-size: 10px;
      line-height: 1.35;
      margin-top: 3px;
    }

    /* DETAIL PAGES */
    .detail-page {
      padding-bottom: 16mm;
    }
    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12mm;
      border-bottom: 1.5px solid #16161A;
      padding-bottom: 6mm;
      margin-bottom: 6mm;
    }
    .detail-header-right {
      max-width: 90mm;
    }
    .muted-p {
      margin: 0 0 6px;
      font-size: 11.5px;
      color: #4A4D52;
    }
    .badge-row {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
    .badge-dark {
      background: #16161A;
      color: #FAFAF8;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 9.5px;
      font-weight: 600;
    }
    .badge-outline {
      border: 1px solid #16161A;
      color: #16161A;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 9.5px;
      font-weight: 500;
    }
    .prod-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
    .prod-card {
      border: 1.5px solid #16161A;
      border-radius: 4px;
      padding: 6px;
      background: #FAFAF8;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .prod-img-wrap {
      width: 100%;
      aspect-ratio: 4 / 5;
      background: #E3E5E8;
      border-radius: 2px;
      overflow: hidden;
    }
    .prod-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .prod-meta {
      padding-top: 5px;
    }
    .prod-num {
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: #4A4D52;
    }
    .prod-title {
      font-size: 14px;
      line-height: 1.1;
      margin-top: 2px;
    }

    /* LAST PAGE: FACILITIES & CONTACT */
    .fac-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-top: 6mm;
    }
    .fac-card {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .fac-img {
      width: 100%;
      aspect-ratio: 4 / 5;
      border-radius: 4px;
      overflow: hidden;
      border: 1px solid #16161A;
    }
    .fac-img img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .fac-title {
      font-family: 'Anton', Impact, sans-serif;
      font-size: 18px;
      text-transform: uppercase;
    }
    .fac-desc {
      font-size: 10.5px;
      color: #4A4D52;
    }
    .contact-box {
      background: #C9A24A;
      color: #16161A;
      border: 1.5px solid #16161A;
      border-radius: 4px;
      padding: 10mm;
      margin-top: auto;
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 10mm;
      align-items: center;
    }
    .contact-info-item {
      border-top: 1.5px solid #16161A;
      padding: 6px 0;
      font-size: 11.5px;
    }
    .contact-info-item:last-child {
      border-bottom: 1.5px solid #16161A;
    }

    .page-footer {
      margin-top: auto;
      padding-top: 5mm;
      border-top: 1px solid #CDD0D4;
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: #4A4D52;
    }
  </style>
</head>
<body>

  <!-- PAGE 1: COVER -->
  <section class="page cover-page">
    <div>
      <div class="cover-hero">
        <div class="label">Pabrik Tas Bandung · OEM &amp; B2B · Katalog Produk 2026</div>
        <h1 class="cover-wordmark">WARTIWAN</h1>
      </div>

      <div class="cover-intro">
        <p class="cover-tagline">
          Pabrik tas untuk brand fashion. Dari sampel sampai produksi massal, di satu tempat.
        </p>
        <div class="cover-sub">
          PT. Wartiwan Industri Nusantara · Minimal order 50 pcs · Kapasitas 10.000+ unit per bulan
        </div>
      </div>

      <div class="stats-grid">
        ${STATS.map(
          (s) => `
          <div class="stat-cell">
            <div class="stat-val">${esc(s.value)}</div>
            <div class="stat-lbl">${esc(s.label)}</div>
          </div>`
        ).join('')}
      </div>
    </div>

    <div class="cover-preview">
      <div class="cover-preview-box">
        <img src="${coverImg1}" alt="Backpack" />
      </div>
      <div class="cover-preview-box">
        <img src="${coverImg2}" alt="Area Produksi" />
      </div>
      <div class="cover-preview-box">
        <img src="${coverImg3}" alt="Waistbag" />
      </div>
    </div>

    <div class="cover-footer">
      <span><strong>PT. WARTIWAN INDUSTRI NUSANTARA</strong> · Cibiru, Kota Bandung, Jawa Barat</span>
      <span><strong>wartiwanindustri.com</strong> · WA 0812-2070-9584</span>
    </div>
  </section>

  <!-- PAGE 2: PROFILE, SERVICES, PROCESS, MATERIALS, PARTNERS -->
  <section class="page">
    <div class="two-col">
      <div>
        <div class="label">01 — Profil &amp; Layanan</div>
        <h2 class="h2">Pabrik tas Bandung untuk brand fashion &amp; merchandise.</h2>
        <p class="muted-p" style="margin-top:10px;">
          PT. Wartiwan Industri Nusantara adalah pabrik tas dan konveksi tas B2B &amp; OEM di Cibiru, Kota Bandung, Jawa Barat. Kami memproduksi tas custom untuk brand fashion, olahraga, dan merchandise perusahaan sejak 2001.
        </p>
      </div>
      <div>
        ${SERVICES.map(
          (s) => `
          <div class="service-row">
            <span class="service-num">${esc(s.n)}</span>
            <span>${esc(s.text)}</span>
          </div>`
        ).join('')}
      </div>
    </div>

    <div class="dark-block">
      <div class="label" style="color:#D9B45A;">02 — Alur Produksi</div>
      <h2 class="h2" style="color:#FAFAF8;font-size:32px;">Dari brief sampai kirim.</h2>
      <div class="process-grid">
        ${PROCESS_STEPS.map(
          (step) => `
          <div class="process-step">
            <div class="process-num">${esc(step.n)}</div>
            <div class="process-title">${esc(step.title)}</div>
            <div class="process-desc">${esc(step.desc)}</div>
          </div>`
        ).join('')}
      </div>
    </div>

    <div class="mat-section">
      <div class="label">03 — Material Teknis &amp; Aksesoris</div>
      <div class="mat-grid">
        ${HIGHLIGHT_MATERIALS.map(
          (m) => `
          <div class="mat-row">
            <div class="mat-name">${esc(m.name)}</div>
            <div class="mat-desc">${esc(m.desc)}</div>
          </div>`
        ).join('')}
      </div>
    </div>

    <div class="partner-strip">
      <div class="label">04 — Dipercaya Brand Fashion &amp; Olahraga</div>
      <div class="partner-grid">
        ${PARTNER_BRANDS.map(
          (b) => `<div class="partner-cell">${esc(b.name)}</div>`
        ).join('')}
      </div>
    </div>

    <div class="page-footer">
      <span>PT. WARTIWAN INDUSTRI NUSANTARA</span>
      <span>PROFIL &amp; KAPABILITAS PRODUKSI</span>
    </div>
  </section>

  <!-- PAGE 3: 8 CATEGORIES OVERVIEW -->
  <section class="page">
    <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10mm;">
      <div>
        <div class="label">05 — Ringkasan Katalog</div>
        <h2 class="h2">8 Lini tas untuk brand Anda.</h2>
      </div>
      <p class="muted-p" style="max-width:75mm;">
        Semua lini dapat dibuat custom sesuai desain, pola, material, serta bordir/sablon brand Anda. Minimal order 50 pcs per artikel.
      </p>
    </div>

    <div class="cat-grid">
      ${categoryOverviewCards}
    </div>

    <div class="page-footer">
      <span>PT. WARTIWAN INDUSTRI NUSANTARA</span>
      <span>8 KATEGORI PRODUK CUSTOM OEM</span>
    </div>
  </section>

  <!-- PAGES 4+: PRODUCT DETAIL PAGES -->
  ${categoryDetailPages}

  <!-- LAST PAGE: FACILITIES & CONTACT -->
  <section class="page">
    <div>
      <div class="label">06 — Fasilitas Pabrik</div>
      <h2 class="h2">Semua dikerjakan di satu pabrik.</h2>
      <p class="muted-p" style="margin-top:6px;">
        Mulai dari ruang sampel, bordir otomatis, sablon, bartack, hingga lini perakitan massal dan quality control.
      </p>
    </div>

    <div class="fac-grid">
      ${facilityCardsHtml}
    </div>

    <div class="contact-box">
      <div>
        <div class="label">07 — Mulai Produksi</div>
        <h2 class="h2" style="font-size:36px;">Siap produksi bersama kami?</h2>
        <p style="margin:8px 0 0;font-size:12px;">
          Kirimkan referensi desain, jenis tas, dan perkiraan jumlah order. Tim kami siap membantu estimasi biaya dan pembuatan sampel.
        </p>
      </div>
      <div>
        <div class="contact-info-item"><strong>WhatsApp:</strong> +62 812-2070-9584</div>
        <div class="contact-info-item"><strong>Email:</strong> wartiwanindustrial@gmail.com</div>
        <div class="contact-info-item"><strong>Website:</strong> https://www.wartiwanindustri.com</div>
        <div class="contact-info-item"><strong>Alamat:</strong> Jl. Mekarjati RT 03 RW 05, Pasir Biru, Kec. Cibiru, Kota Bandung 40615</div>
      </div>
    </div>

    <div class="page-footer">
      <span>© 2026 PT. WARTIWAN INDUSTRI NUSANTARA</span>
      <span>BANDUNG · JAWA BARAT · INDONESIA</span>
    </div>
  </section>

</body>
</html>`;

fs.writeFileSync(TEMP_HTML, html, 'utf8');

try {
  execFileSync(
    browserPath,
    [
      '--headless',
      '--disable-gpu',
      '--no-sandbox',
      '--allow-file-access-from-files',
      `--print-to-pdf=${OUTPUT_PDF}`,
      '--no-pdf-header-footer',
      pathToFileURL(TEMP_HTML).href,
    ],
    { stdio: 'inherit' }
  );
  const stats = fs.statSync(OUTPUT_PDF);
  console.log(
    `Generated ${OUTPUT_PDF} (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`
  );
} finally {
  if (fs.existsSync(TEMP_HTML)) {
    fs.unlinkSync(TEMP_HTML);
  }
}
