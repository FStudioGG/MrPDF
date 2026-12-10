(function (global) {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function formatBytes(bytes) {
    if (bytes === 0 || bytes === undefined || bytes === null) return '0 KB';
    const units = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    const val = bytes / Math.pow(1024, i);
    return (i === 0 ? val.toFixed(0) : val.toFixed(val < 10 ? 2 : 1)) + ' ' + units[i];
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function uid() {
    return 'id-' + Math.random().toString(36).slice(2, 10);
  }

  function ensureToastStack() {
    let stack = $('#toast-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toast-stack';
      document.body.appendChild(stack);
    }
    return stack;
  }
  function toast(message, type) {
    const stack = ensureToastStack();
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' error' : '');
    el.textContent = message;
    stack.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 250);
    }, 3800);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function downloadBytes(bytes, filename, mime) {
    downloadBlob(new Blob([bytes], { type: mime || 'application/octet-stream' }), filename);
  }

  function baseName(filename) {
    return (filename || 'documento').replace(/\.[^/.]+$/, '');
  }

  function readAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(r.error);
      r.readAsArrayBuffer(file);
    });
  }

  function readAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(r.error);
      r.readAsDataURL(file);
    });
  }

  function readAsText(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = () => reject(r.error);
      r.readAsText(file);
    });
  }

  function setupDropzone(zone, opts) {
    opts = opts || {};
    let input = zone.querySelector('input[type=file]');
    if (!input) {
      input = document.createElement('input');
      input.type = 'file';
      if (opts.accept) input.accept = opts.accept;
      if (opts.multiple) input.multiple = true;
      zone.appendChild(input);
    }
    const open = (e) => {
      if (e && e.target.closest('button')) return;
      input.value = '';
      input.click();
    };
    zone.addEventListener('click', open);
    zone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    input.addEventListener('change', () => {
      if (input.files && input.files.length) opts.onFiles && opts.onFiles(Array.from(input.files));
    });
    ['dragenter', 'dragover'].forEach((ev) => zone.addEventListener(ev, (e) => {
      e.preventDefault(); e.stopPropagation(); zone.classList.add('dragover');
    }));
    ['dragleave', 'drop'].forEach((ev) => zone.addEventListener(ev, (e) => {
      e.preventDefault(); e.stopPropagation(); zone.classList.remove('dragover');
    }));
    zone.addEventListener('drop', (e) => {
      const files = Array.from(e.dataTransfer.files || []);
      if (files.length) opts.onFiles && opts.onFiles(files);
    });
    return input;
  }

  function onPasteFiles(cb) {
    document.addEventListener('paste', (e) => {
      const items = Array.from(e.clipboardData.files || []);
      if (items.length) cb(items);
    });
  }

  function setProgress(wrapEl, pct, label) {
    const bar = wrapEl.querySelector('.progress-bar > i');
    const lab = wrapEl.querySelector('.progress-label .pct');
    if (bar) bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
    if (lab) lab.textContent = Math.round(pct) + '%';
    if (label) {
      const txt = wrapEl.querySelector('.progress-label .txt');
      if (txt) txt.textContent = label;
    }
  }

  let pdfjsPromise = null;
  function loadPdfJs() {
    if (!pdfjsPromise) {
      pdfjsPromise = import('https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.min.mjs').then((lib) => {
        lib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.worker.min.mjs';
        return lib;
      });
    }
    return pdfjsPromise;
  }

  async function renderPdfThumbnails(bytes, { scale = 0.34, onPage } = {}) {
    const pdfjsLib = await loadPdfJs();
    const pdf = await pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
    const out = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      out.push({ canvas, pageIndex: i - 1, width: viewport.width, height: viewport.height });
      onPage && onPage(i, pdf.numPages);
    }
    return out;
  }

  let sortableLoader = null;
  function loadSortable() {
    if (!sortableLoader) {
      sortableLoader = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/sortablejs@1.15.7/Sortable.min.js';
        s.onload = () => resolve(global.Sortable);
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return sortableLoader;
  }

  async function makeSortable(container, options) {
    const Sortable = await loadSortable();
    return Sortable.create(container, Object.assign({ animation: 150, ghostClass: 'dragging' }, options || {}));
  }

  const scriptLoaders = {};
  function loadScript(src) {
    if (!scriptLoaders[src]) {
      scriptLoaders[src] = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Falha ao carregar ' + src));
        document.head.appendChild(s);
      });
    }
    return scriptLoaders[src];
  }

  let jsPdfLoader = null;
  function loadJsPdfHtml() {
    if (!jsPdfLoader) {
      jsPdfLoader = Promise.all([
        loadScript('https://cdn.jsdelivr.net/npm/jspdf@3.0.3/dist/jspdf.umd.min.js'),
        loadScript('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'),
      ]).then(() => global.jspdf.jsPDF);
    }
    return jsPdfLoader;
  }

  async function htmlToPdfBytes(el, opts) {
    opts = opts || {};
    const jsPDF = await loadJsPdfHtml();
    const doc = new jsPDF(opts.orientation || 'p', 'pt', opts.pageSize || 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = opts.margin != null ? opts.margin : 36;
    return new Promise((resolve, reject) => {
      try {
        doc.html(el, {
          callback: function (doc) {
            resolve(new Uint8Array(doc.output('arraybuffer')));
          },
          margin: [margin, margin, margin, margin],
          autoPaging: 'text',
          width: pageWidth - margin * 2,
          windowWidth: opts.windowWidth || 760,
          html2canvas: { scale: opts.scale || 0.84, useCORS: true },
        });
      } catch (e) { reject(e); }
    });
  }

  function confirmModal(opts) {
    return new Promise(function (resolve) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:300;padding:20px;';
      wrap.innerHTML =
        '<div class="panel" style="width:min(420px,92vw);background:var(--bg-elevated);">' +
        '<h2 style="margin-bottom:10px;">' + escapeHtml(opts.title || '') + '</h2>' +
        '<p style="color:var(--text-muted);font-size:14.5px;line-height:1.6;">' + escapeHtml(opts.message || '') + '</p>' +
        '<div class="flex gap-8" style="margin-top:20px;justify-content:flex-end;">' +
        '<button class="btn btn-secondary" id="cmCancel">' + escapeHtml(opts.cancelText || 'Cancelar') + '</button>' +
        '<button class="btn btn-primary" id="cmOk">' + escapeHtml(opts.confirmText || 'Continuar') + '</button>' +
        '</div></div>';
      document.body.appendChild(wrap);
      function close(result) { wrap.remove(); resolve(result); }
      wrap.querySelector('#cmCancel').addEventListener('click', function () { close(false); });
      wrap.querySelector('#cmOk').addEventListener('click', function () { close(true); });
      wrap.addEventListener('click', function (e) { if (e.target === wrap) close(false); });
    });
  }

  global.MrPDFUtils = {
    $, $$, formatBytes, escapeHtml, uid, toast, downloadBlob, downloadBytes, baseName,
    readAsArrayBuffer, readAsDataURL, readAsText, setupDropzone, onPasteFiles,
    setProgress, loadPdfJs, renderPdfThumbnails, makeSortable, loadScript, loadJsPdfHtml, htmlToPdfBytes,
    confirmModal,
  };
})(window);
