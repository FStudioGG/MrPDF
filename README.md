# MrPDF

Ferramentas de PDF gratuitas, rápidas e **open source**: juntar, dividir, comprimir, converter, assinar, proteger, fazer OCR e muito mais, **100% no navegador**.

Sem backend. Sem login. Sem pagamento. Sem anúncios. Nenhum arquivo é enviado para qualquer servidor: todo o processamento acontece localmente, em JavaScript, dentro da própria aba do navegador.

## Ferramentas

**Essenciais**
- Juntar PDF
- Dividir PDF
- Comprimir PDF
- Organizar páginas (reordenar, girar, excluir, duplicar, extrair)
- Imagem → PDF
- PDF → Imagem
- Reparar PDF

**Editor de PDF**
- Editor completo (texto, imagem, formas, destaques, carimbos, QR Code)
- Assinar PDF (desenhar, digitar ou enviar assinatura)
- Marca d'água (texto ou imagem)
- Numeração de páginas
- Proteger / remover senha (criptografia AES-256)

**Conversores**
- Word ↔ PDF
- Excel ↔ PDF
- PDF → PowerPoint
- HTML ↔ PDF
- TXT ↔ PDF
- Markdown → PDF
- PDF → SVG

**OCR e scanner**
- OCR (reconhecimento de texto em PDFs escaneados, com geração de PDF pesquisável)
- Scanner por câmera (captura, recorte, filtros e junção em PDF)

## Como funciona

Não existe build step nem bundler: é um site estático de páginas HTML, com CSS e JavaScript puro (ES modules quando necessário). Cada ferramenta carrega, sob demanda, bibliotecas open source por CDN para fazer o trabalho pesado, e tudo roda no dispositivo de quem usa, nunca em um servidor:

- [`@cantoo/pdf-lib`](https://github.com/cantoo-scribe/pdf-lib): criação, edição e criptografia de PDF
- [`pdf.js`](https://github.com/mozilla/pdf.js): renderização e extração de texto de PDF (mantido pela Mozilla)
- [`Tesseract.js`](https://github.com/naptha/tesseract.js): OCR via WebAssembly
- [`jsPDF`](https://github.com/parallax/jsPDF) + [`html2canvas`](https://github.com/niklasvh/html2canvas): HTML → PDF
- [`mammoth`](https://github.com/mwilliamson/mammoth.js): Word → HTML
- [`docx`](https://github.com/dolanmiu/docx): geração de arquivos Word
- [`SheetJS (xlsx)`](https://github.com/SheetJS/sheetjs): leitura/geração de planilhas
- [`pptxgenjs`](https://github.com/gitbrent/PptxGenJS): geração de PowerPoint
- [`marked`](https://github.com/markedjs/marked): Markdown → HTML
- [`JSZip`](https://github.com/Stuk/jszip): empacotamento de múltiplos arquivos
- [`SortableJS`](https://github.com/SortableJS/Sortable): reordenação de páginas por arrastar

Nenhuma dessas ferramentas usa inteligência artificial. Todas as funcionalidades (como detecção de página em branco, correção de perspectiva ou remoção de página duplicada) usam heurísticas e algoritmos determinísticos.

## Rodando localmente

Por ser um site estático, basta servir a pasta com qualquer servidor HTTP simples:

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Depois acesse `http://localhost:8000`.

> Abrir `index.html` direto como arquivo (`file://`) tende a falhar em algumas ferramentas, pois ES modules e `fetch` exigem um servidor HTTP.

## Estrutura do projeto

```
├── index.html              # Página inicial
├── sobre.html               # Sobre / open source
├── 404.html
├── ferramentas/              # Uma página por ferramenta
├── assets/
│   ├── css/style.css        # Design system
│   ├── js/
│   │   ├── utils.js          # Helpers compartilhados (dropzone, toast, PDF helpers...)
│   │   └── layout.js         # Header, footer, ícones, catálogo de ferramentas
│   └── img/                  # Logo, favicon, ícones
├── manifest.webmanifest
├── robots.txt
└── sitemap.xml
```

## Contribuindo

Pull requests são bem-vindos! Abra uma issue descrevendo o bug ou a ideia antes de mudanças maiores.

## Licença

[MIT](LICENSE). Use, copie, modifique e redistribua livremente.
