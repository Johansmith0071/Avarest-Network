import puppeteer from 'puppeteer';

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char] ?? char);
}

export async function renderStampPaperPdf(title: string, body: string) {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  try {
    const page = await browser.newPage();
    const safeBody = escapeHtml(body).replace(/\n/g, '<br />');
    await page.setContent(`<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8" />
  <style>
    @page { size: A4; margin: 28mm 22mm 24mm; }
    body { font-family: "Noto Sans Bengali", "Nirmala UI", Arial, sans-serif; color: #111827; line-height: 1.75; }
    .stamp { border: 2px solid #166534; min-height: 92vh; padding: 28px; position: relative; }
    .brand { color: #166534; font-size: 13px; letter-spacing: .04em; text-align: center; font-weight: 700; }
    h1 { text-align: center; margin: 18px 0 28px; font-size: 24px; }
    .content { white-space: normal; font-size: 15px; }
    footer { position: fixed; bottom: 10mm; left: 22mm; right: 22mm; font-size: 10px; color: #64748b; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <section class="stamp">
    <div class="brand">AVAREST LEGAL — BANGLADESH STAMP PAPER DRAFT</div>
    <h1>${escapeHtml(title)}</h1>
    <div class="content">${safeBody}</div>
  </section>
  <footer><span>মানব যাচাই প্রয়োজন</span><span>Avarest Legal</span></footer>
</body>
</html>`, { waitUntil: 'networkidle0' });
    return Buffer.from(await page.pdf({ format: 'A4', printBackground: true }));
  } finally {
    await browser.close();
  }
}
