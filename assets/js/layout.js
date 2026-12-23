(function () {
  'use strict';
  const BASE = window.MRPDF_BASE !== undefined ? window.MRPDF_BASE : '';

  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    chevronRight: '<path d="M9 6l6 6-6 6"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.35 4.7-4.58 4.95.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/>',
    heart: '<path d="M12 20s-7-4.35-9.5-8.5C.86 8.1 2.3 4.5 5.8 4a5 5 0 0 1 6.2 2.6A5 5 0 0 1 18.2 4c3.5.5 4.94 4.1 3.3 7.5C19 15.65 12 20 12 20Z"/>',
    merge: '<rect x="3" y="4" width="9" height="12" rx="1.5"/><rect x="9" y="8" width="9" height="12" rx="1.5" fill="none"/><path d="M21 12h-4m0 0 2-2m-2 2 2 2" />',
    split: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 12h16" stroke-dasharray="2.5 2.5"/><path d="M9 12l-2.5 3M15 12l2.5 3"/>',
    organize: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
    compress: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    repair: '<path d="M14.5 6.5a4 4 0 0 1-5.3 5.3L4 17l1.5 1.5 5.2-5.2a4 4 0 0 1 5.3-5.3L19 5l-2-2z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="1.6"/><circle cx="8.5" cy="9.5" r="1.7"/><path d="M4 17l5-5 3 3 3-4 5 6"/>',
    editor: '<path d="M4 20h4L19.5 8.5a2 2 0 0 0 0-2.8l-.7-.7a2 2 0 0 0-2.8 0L4 16.5V20Z"/><path d="M14 6l3 3"/>',
    sign: '<path d="M3 17c2.5 1 4-3 5.5-3S10 17 12 17s2-5.5 4-5.5 2 3.5 4 1.5"/><path d="M4 21h16"/>',
    watermark: '<path d="M12 3s6 6.2 6 10.5a6 6 0 1 1-12 0C6 9.2 12 3 12 3Z"/>',
    hash: '<path d="M5 9h14M5 15h14M9 4 7 20M17 4l-2 16"/>',
    doc: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    docHeader: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8 7.3h8" stroke-width="2.4"/><path d="M8 12h8M8 15.5h5"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16M10 3v18M15 3v18"/>',
    slide: '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 21h8M7 9h5M7 12.5h8"/>',
    code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>',
    markdown: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M6.5 15V9l3 3 3-3v6M16 9v6m-2.5-2.5L16 15l2.5-2.5"/>',
    vector: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6h8M7.3 7.7 11 16M16.7 7.7 13 16"/>',
    ocr: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M21 21l-4.6-4.6"/><path d="M7.5 10.5h6M8.3 13h4.4"/>',
    camera: '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="1.8"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    unlock: '<rect x="4.5" y="10.5" width="15" height="10" rx="1.8"/><path d="M8 10.5V7a4 4 0 0 1 7.4-2.1"/>',
    upload: '<path d="M12 16V5M7.5 9.5 12 5l4.5 4.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    download: '<path d="M12 4v11M7.5 11.5 12 16l4.5-4.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    trash: '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"/>',
    duplicate: '<rect x="3" y="7" width="12" height="14" rx="1.5"/><path d="M8 7V5a1.5 1.5 0 0 1 1.5-1.5H19A1.5 1.5 0 0 1 20.5 5v12a1.5 1.5 0 0 1-1.5 1.5h-2"/>',
    rotate: '<path d="M4 10a8 8 0 1 1 1.7 7.2"/><path d="M4 5v5h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><circle cx="12" cy="16" r="0.2" fill="currentColor"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.2" fill="currentColor"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 7.7-7 10-4-2.3-7-5.5-7-10V6Z"/><path d="M9 12l2 2 4-4"/>',
    zap: '<path d="M13 3 4 14h6l-1 7 9-11h-6l1-7Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/>',
    dots: '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
    file: '<path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/>',
    link: '<path d="M9 15l6-6"/><path d="M8.5 11.5 7 13a3.5 3.5 0 0 0 5 5l2-2M15.5 12.5 17 11a3.5 3.5 0 0 0-5-5l-2 2"/>',
    stamp: '<path d="M8 13h8l2 6H6Z"/><path d="M9 13V9a3 3 0 0 1 6 0v4"/><path d="M4 21h16"/>',
  };

  function icon(name, cls) {
    return '<svg class="' + (cls || 'ico') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }
  window.mrpdfIcon = icon;

  const TOOLS = [
    { cat: 'Organizar PDF', items: [
      { id: 'juntar', href: 'ferramentas/juntar-pdf.html', icon: 'merge', title: 'Juntar PDF', desc: 'Combine vários PDFs em um único arquivo, na ordem que preferir.' },
      { id: 'dividir', href: 'ferramentas/dividir-pdf.html', icon: 'split', title: 'Dividir PDF', desc: 'Separe um PDF por intervalos de página ou em arquivos individuais.' },
      { id: 'organizar', href: 'ferramentas/organizar-pdf.html', icon: 'organize', title: 'Organizar páginas', desc: 'Reordene, gire, duplique, extraia ou exclua páginas com miniaturas.' },
      { id: 'comprimir', href: 'ferramentas/comprimir-pdf.html', icon: 'compress', title: 'Comprimir PDF', desc: 'Reduza o tamanho do arquivo escolhendo o nível de compressão.' },
      { id: 'reparar', href: 'ferramentas/reparar-pdf.html', icon: 'repair', title: 'Reparar PDF', desc: 'Tenta corrigir um PDF corrompido ou com estrutura inválida.', badge: 'beta' },
    ]},
    { cat: 'Imagem', items: [
      { id: 'img2pdf', href: 'ferramentas/imagem-para-pdf.html', icon: 'image', title: 'Imagem para PDF', desc: 'PNG, JPG, WEBP, BMP, GIF e mais, direto em um PDF.' },
      { id: 'pdf2img', href: 'ferramentas/pdf-para-imagem.html', icon: 'image', title: 'PDF para Imagem', desc: 'Exporte cada página do PDF como JPG ou PNG.' },
    ]},
    { cat: 'Editar PDF', items: [
      { id: 'editor', href: 'ferramentas/editor-pdf.html', icon: 'editor', title: 'Editor de PDF', desc: 'Texto, imagens, formas, destaques, carimbos e QR Code nas páginas.' },
      { id: 'assinar', href: 'ferramentas/assinar-pdf.html', icon: 'sign', title: 'Assinar PDF', desc: 'Desenhe, digite ou envie sua assinatura e posicione no documento.' },
      { id: 'marcadagua', href: 'ferramentas/marca-dagua.html', icon: 'watermark', title: "Marca d'água", desc: 'Texto ou imagem, com opacidade, ângulo e posição ajustáveis.' },
      { id: 'numerar', href: 'ferramentas/numerar-paginas.html', icon: 'hash', title: 'Numerar páginas', desc: 'Numeração automática com posição, formato e número inicial.' },
    ]},
    { cat: 'Converter', items: [
      { id: 'word2pdf', href: 'ferramentas/word-para-pdf.html', icon: 'docHeader', title: 'Word para PDF', desc: 'Converta documentos .docx em PDF.' },
      { id: 'pdf2word', href: 'ferramentas/pdf-para-word.html', icon: 'doc', title: 'PDF para Word', desc: 'Extraia o texto do PDF para um arquivo .docx editável.', badge: 'beta' },
      { id: 'excel2pdf', href: 'ferramentas/excel-para-pdf.html', icon: 'sheet', title: 'Excel para PDF', desc: 'Converta planilhas .xlsx em um PDF paginado.' },
      { id: 'pdf2excel', href: 'ferramentas/pdf-para-excel.html', icon: 'sheet', title: 'PDF para Excel', desc: 'Extraia tabelas e texto do PDF para uma planilha .xlsx.', badge: 'beta' },
      { id: 'pdf2ppt', href: 'ferramentas/pdf-para-powerpoint.html', icon: 'slide', title: 'PDF para PowerPoint', desc: 'Cada página do PDF vira um slide .pptx.' },
      { id: 'html2pdf', href: 'ferramentas/html-para-pdf.html', icon: 'code', title: 'HTML para PDF', desc: 'Converta uma página ou arquivo HTML em PDF.' },
      { id: 'pdf2html', href: 'ferramentas/pdf-para-html.html', icon: 'code', title: 'PDF para HTML', desc: 'Gere uma página HTML a partir do texto do PDF.' },
      { id: 'txt2pdf', href: 'ferramentas/txt-para-pdf.html', icon: 'doc', title: 'TXT para PDF', desc: 'Transforme um arquivo de texto simples em PDF.' },
      { id: 'pdf2txt', href: 'ferramentas/pdf-para-txt.html', icon: 'doc', title: 'PDF para TXT', desc: 'Extraia todo o texto do PDF em um arquivo .txt.' },
      { id: 'md2pdf', href: 'ferramentas/markdown-para-pdf.html', icon: 'markdown', title: 'Markdown para PDF', desc: 'Converta arquivos .md formatados em PDF.' },
      { id: 'pdf2svg', href: 'ferramentas/pdf-para-svg.html', icon: 'vector', title: 'PDF para SVG', desc: 'Exporte páginas do PDF como arquivos de imagem SVG.' },
    ]},
    { cat: 'OCR & Scanner', items: [
      { id: 'ocr', href: 'ferramentas/ocr-pdf.html', icon: 'ocr', title: 'OCR (texto pesquisável)', desc: 'Reconheça o texto de PDFs digitalizados e torne-o pesquisável.' },
      { id: 'scanner', href: 'ferramentas/scanner.html', icon: 'camera', title: 'Scanner por câmera', desc: 'Capture fotos de documentos e gere um PDF, com recorte e filtros.' },
    ]},
    { cat: 'Segurança', items: [
      { id: 'seguranca', href: 'ferramentas/seguranca-pdf.html', icon: 'lock', title: 'Proteger / desproteger PDF', desc: 'Defina senha e permissões (AES-256) ou remova a senha de um PDF.' },
    ]},
  ];
  window.MRPDF_TOOLS = TOOLS;
  function flatTools() { return TOOLS.flatMap((g) => g.items); }
  window.mrpdfFindTool = (id) => flatTools().find((t) => t.id === id);

  function megaMenuHtml() {
    return TOOLS.map((group) => (
      '<div class="mega-group"><h4>' + group.cat + '</h4>' +
      group.items.map((t) => (
        '<a href="' + BASE + t.href + '">' + icon(t.icon, 'ico') + '<span>' + t.title + '</span></a>'
      )).join('') +
      '</div>'
    )).join('');
  }

  function headerHtml(activeHref) {
    return (
      '<div class="container">' +
      '<a class="brand" href="' + BASE + 'index.html">' +
      '<img src="' + BASE + 'assets/img/logo.svg" alt="" width="36" height="36">MrPDF</a>' +
      '<nav class="main-nav" id="mainNav">' +
      '<ul>' +
      '<li class="has-mega" id="toolsMenuItem"><a href="#" class="nav-link" id="toolsMenuBtn" aria-expanded="false">Ferramentas ' + icon('chevron') + '</a>' +
      '<div class="mega">' + megaMenuHtml() + '</div></li>' +
      '<li><a class="nav-link" href="' + BASE + 'index.html#como-funciona">Como funciona</a></li>' +
      '<li><a class="nav-link" href="' + BASE + 'sobre.html">Sobre / Open source</a></li>' +
      '<li><a class="nav-link" href="https://github.com/FStudioGG/MrPDF" target="_blank" rel="noopener">GitHub</a></li>' +
      '</ul>' +
      '</nav>' +
      '<div class="header-actions">' +
      '<button class="theme-toggle" id="themeToggle" aria-label="Alternar tema claro/escuro">' +
      icon('sun', 'icon-sun') + icon('moon', 'icon-moon') +
      '</button>' +
      '<a href="' + BASE + 'index.html#ferramentas" class="btn btn-primary btn-sm hide-mobile">Ver ferramentas</a>' +
      '<button class="mobile-toggle" id="mobileToggle" aria-label="Abrir menu">' + icon('menu') + '</button>' +
      '</div>' +
      '</div>'
    );
  }

  function footerHtml() {
    return (
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand">' +
      '<div class="brand" style="margin-bottom:12px;"><img src="' + BASE + 'assets/img/logo.svg" alt="" width="32" height="32">MrPDF</div>' +
      '<p>Ferramentas de PDF rápidas, gratuitas e open source. Tudo roda no seu navegador, nenhum arquivo é enviado para qualquer servidor.</p>' +
      '<div class="footer-social">' +
      '<a href="https://github.com/FStudioGG/MrPDF" target="_blank" rel="noopener" aria-label="GitHub">' + icon('github') + '</a>' +
      '</div></div>' +
      '<div class="footer-col"><h4>Organizar</h4><ul>' +
      '<li><a href="' + BASE + 'ferramentas/juntar-pdf.html">Juntar PDF</a></li>' +
      '<li><a href="' + BASE + 'ferramentas/dividir-pdf.html">Dividir PDF</a></li>' +
      '<li><a href="' + BASE + 'ferramentas/organizar-pdf.html">Organizar páginas</a></li>' +
      '<li><a href="' + BASE + 'ferramentas/comprimir-pdf.html">Comprimir PDF</a></li>' +
      '</ul></div>' +
      '<div class="footer-col"><h4>Converter</h4><ul>' +
      '<li><a href="' + BASE + 'ferramentas/imagem-para-pdf.html">Imagem para PDF</a></li>' +
      '<li><a href="' + BASE + 'ferramentas/word-para-pdf.html">Word para PDF</a></li>' +
      '<li><a href="' + BASE + 'ferramentas/pdf-para-excel.html">PDF para Excel</a></li>' +
      '<li><a href="' + BASE + 'index.html#ferramentas">Ver todas →</a></li>' +
      '</ul></div>' +
      '<div class="footer-col"><h4>Projeto</h4><ul>' +
      '<li><a href="' + BASE + 'sobre.html">Sobre o MrPDF</a></li>' +
      '<li><a href="https://github.com/FStudioGG/MrPDF" target="_blank" rel="noopener">Código-fonte</a></li>' +
      '<li><a href="https://github.com/FStudioGG/MrPDF/issues" target="_blank" rel="noopener">Relatar um problema</a></li>' +
      '</ul></div>' +
      '</div>' +
      '<div class="footer-bottom">' +
      '<span>© <span id="yearNow"></span> MrPDF, um projeto FStudio.</span>' +
      '</div></div>'
    );
  }

  function inject() {
    const h = document.getElementById('site-header');
    const f = document.getElementById('site-footer');
    if (h) h.innerHTML = headerHtml();
    if (f) f.innerHTML = footerHtml();
    const y = document.getElementById('yearNow');
    if (y) y.textContent = new Date().getFullYear();

    const mobileToggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('mainNav');
    if (mobileToggle && nav) {
      mobileToggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        mobileToggle.innerHTML = open ? icon('close') : icon('menu');
      });
    }
    const toolsItem = document.getElementById('toolsMenuItem');
    const toolsBtn = document.getElementById('toolsMenuBtn');
    if (toolsItem && toolsBtn) {
      toolsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const open = toolsItem.classList.toggle('open');
        toolsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', (e) => {
        if (!toolsItem.contains(e.target)) { toolsItem.classList.remove('open'); toolsBtn.setAttribute('aria-expanded', 'false'); }
      });
    }

    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    function applyTheme(t) { root.setAttribute('data-theme', t); try { localStorage.setItem('mrpdf-theme', t); } catch (e) {} }
    let saved;
    try { saved = localStorage.getItem('mrpdf-theme'); } catch (e) {}
    if (saved) applyTheme(saved);
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) applyTheme('dark');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      });
    }

    function findBetaToolByHref(rawHref) {
      if (!rawHref || rawHref === '#' || rawHref.indexOf('.html') === -1) return null;
      try {
        const url = new URL(rawHref, window.location.href);
        return flatTools().find((t) => url.pathname.endsWith('/' + t.href));
      } catch (e) { return null; }
    }

    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || a.dataset.betaConfirmed === '1') return;
      const tool = findBetaToolByHref(a.getAttribute('href'));
      if (!tool || tool.badge !== 'beta') return;
      e.preventDefault();
      window.MrPDFUtils.confirmModal({
        title: 'Recurso em beta',
        message: 'A ferramenta "' + tool.title + '" ainda está em fase de testes e pode não funcionar perfeitamente em todos os casos. Use por sua conta e risco.',
        confirmText: 'Continuar mesmo assim',
        cancelText: 'Cancelar',
      }).then((ok) => {
        if (ok) { a.dataset.betaConfirmed = '1'; a.click(); }
      });
    });

    document.querySelectorAll('.faq-item').forEach((item) => {
      const wrap = item.querySelector('.faq-a-wrap');
      if (!wrap) return;
      wrap.inert = !item.open;
      item.addEventListener('toggle', () => { wrap.inert = !item.open; });
    });

    initScrollReveal();
  }

  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    const selector = '.tool-grid > a, .feature-grid > .feature, .steps-grid > .step, .faq-item, .cta-banner, section > .container > .section-head';
    const targets = Array.from(document.querySelectorAll(selector)).filter((el) => !el.dataset.revealed);
    if (!targets.length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    targets.forEach((el) => {
      el.dataset.revealed = '1';
      el.classList.add('reveal');
      if (!reduced) {
        const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'));
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 7) * 55 + 'ms';
      }
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    targets.forEach((el) => io.observe(el));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
