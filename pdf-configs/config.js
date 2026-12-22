module.exports = {
  stylesheet: "./pdf-configs/style.css",
  body_class: "markdown-body",
  // PDF のタイトルを原稿の見出し 1 にする(指定しないと localhost の URL になる)
  script: [{ content: "document.title = document.querySelector('h1').textContent;" }],
  marked_options: {
    headerIds: false,
    smartypants: true,
  },
  pdf_options: {
    format: "A4",
    margin: "20mm 20mm",
    printBackground: true,
    headerTemplate: "<style>\n  section {\n    margin: 0 auto;\n    font-size: 9px;\n  }\n</style>",
    footerTemplate:
      '<section>\n  <div>\n    <span class="pageNumber"></span>\n    / <span class="totalPages"></span>\n  </div>\n</section>',
  },
  stylesheet_encoding: "utf-8",
  launch_options: {
    // GitHub Actions環境でのサンドボックス問題を解決
    // 注意: --single-process はフォントレンダリングが壊れる事があるため使わない
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--no-first-run",
      "--no-zygote",
    ],
  },
};
