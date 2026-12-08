"use client";

interface PrintColoringButtonProps {
  imageUrl: string;
  title: string;
}

export default function PrintColoringButton({ imageUrl, title }: PrintColoringButtonProps) {
  const handlePrint = () => {
    const absoluteUrl = new URL(imageUrl, window.location.origin).href;
    const safeTitle = title.replace(/[<>&"]/g, (ch) =>
      ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch === "&" ? "&amp;" : "&quot;"
    );

    const printWindow = window.open("", "_blank", "width=900,height=1100");
    if (!printWindow) {
      window.print();
      return;
    }

    printWindow.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${safeTitle} — Tiny Animal Worlds</title>
  <style>
    @page { size: portrait; margin: 0.35in; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%;
      height: 100%;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .sheet {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    img {
      max-width: 100%;
      max-height: 94vh;
      width: auto;
      height: auto;
      object-fit: contain;
      display: block;
    }
    .credit {
      margin-top: 8px;
      font-size: 10px;
      color: #888;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="sheet">
    <img src="${absoluteUrl}" alt="${safeTitle}" onload="setTimeout(function(){ window.focus(); window.print(); }, 180);" />
    <p class="credit">Free for personal &amp; classroom use — tinyanimalworlds.com</p>
  </div>
</body>
</html>`);
    printWindow.document.close();
  };

  return (
    <button
      type="button"
      onClick={handlePrint}
      className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-pill bg-white text-cocoa border-2 border-blush text-sm font-semibold hover:border-rose hover:text-rose transition-all shadow-cozy hover:shadow-hover"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6v-8z" />
      </svg>
      Print Full Page
    </button>
  );
}
