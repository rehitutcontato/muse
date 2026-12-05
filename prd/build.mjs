// Build: concatena os .md do PRD, gera HTML estilizado e PDF (via Edge headless)
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const dir = dirname(fileURLToPath(import.meta.url));
const files = readdirSync(dir).filter(f => /^\d\d_.*\.md$/.test(f)).sort();
const md = files.map(f => readFileSync(join(dir, f), 'utf8')).join('\n\n');
writeFileSync(join(dir, '..', 'PRD_Projeto_PASSO_Muse.md'), md);

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>PRD — Projeto PASSO · Muse</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script src="https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"></script>
<style>
@page {
  size: A4;
  margin: 20mm 16mm 20mm 16mm;
  @top-left { content: "PROJETO PASSO · PRD — muse.ai"; font-family: "Segoe UI", system-ui, sans-serif; font-size: 7.5pt; color: #8A8A96; }
  @top-right { content: "Conceito independente · v1.0"; font-family: "Segoe UI", system-ui, sans-serif; font-size: 7.5pt; color: #8A8A96; }
  @bottom-left { content: "Você dá a meta. O Muse dá os passos."; font-family: "Segoe UI", system-ui, sans-serif; font-size: 7.5pt; color: #8A8A96; font-style: italic; }
  @bottom-right { content: "Página " counter(page) " de " counter(pages); font-family: "Segoe UI", system-ui, sans-serif; font-size: 7.5pt; color: #5B5B66; font-weight: 600; }
}
@page :first {
  margin: 16mm;
  @top-left { content: none; }
  @top-right { content: none; }
  @bottom-left { content: none; }
  @bottom-right { content: none; }
}
:root { --blue:#0064E0; --ink:#17171A; --muted:#5B5B66; --cream:#F7F1E8; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif; color: var(--ink); font-size: 10.5pt; line-height: 1.5; margin: 0; }
h1 { font-size: 22pt; letter-spacing: -.02em; margin: 0 0 10pt; padding-bottom: 6pt; border-bottom: 3px solid var(--blue); break-after: avoid; }
h2 { font-size: 14.5pt; margin: 18pt 0 6pt; color: var(--blue); break-after: avoid; }
h3 { font-size: 12pt; margin: 12pt 0 4pt; break-after: avoid; }
p, li { orphans: 3; widows: 3; }
table { width: 100%; border-collapse: collapse; margin: 8pt 0 12pt; font-size: 9pt; break-inside: auto; }
tr { break-inside: avoid; }
th { background: #EEF4FF; text-align: left; font-weight: 600; }
th, td { border: 1px solid #D9DEE8; padding: 4pt 6pt; vertical-align: top; }
code { font-family: Consolas, "Cascadia Mono", monospace; font-size: 8.8pt; background: #F3F4F7; padding: 0 3px; border-radius: 3px; }
pre { background: #F6F7FA; border: 1px solid #E3E6EE; border-radius: 6px; padding: 8pt 10pt; overflow: hidden; white-space: pre-wrap; break-inside: avoid; }
pre code { background: none; padding: 0; }
blockquote { margin: 10pt 0; padding: 6pt 12pt; border-left: 4px solid var(--blue); background: #F4F8FF; }
.alert { margin: 10pt 0; padding: 8pt 12pt; border-radius: 6px; border-left: 5px solid; break-inside: avoid; }
.alert b.t { display:block; font-size: 8.5pt; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 2pt; }
.alert.note { border-color:#0064E0; background:#F1F6FF; } .alert.important { border-color:#7A3FF2; background:#F6F1FF; }
.alert.warning { border-color:#B26A00; background:#FFF7EA; } .alert.caution { border-color:#C62828; background:#FFF1F1; } .alert.tip { border-color:#1E9E5A; background:#EFFAF3; }
.pagebreak { break-after: page; height: 0; }
.mermaid { text-align: center; margin: 10pt 0; break-inside: avoid; }
.mermaid svg { max-height: 190mm; max-width: 100% !important; height: auto; }
.katex-display { margin: 10pt 0; }
.cover { height: 250mm; display: flex; flex-direction: column; justify-content: center; padding: 0 10mm;
  background: radial-gradient(120% 80% at 85% 15%, #E6F0FF 0%, transparent 55%), radial-gradient(90% 70% at 10% 95%, #F7E9D8 0%, transparent 60%); border-radius: 14px; }
.cover h1 { font-size: 46pt; border: none; letter-spacing: -.04em; margin-bottom: 4pt;
  background: linear-gradient(225deg,#0040DC 0%,#0064E0 30%,#0082FB 75%); -webkit-background-clip: text; color: transparent; }
.cover h2 { color: var(--ink); font-size: 18pt; margin: 0 0 4pt; } .cover h3 { color: var(--muted); font-weight: 500; margin-bottom: 24pt; }
.cover blockquote { font-size: 16pt; border: none; background: none; padding: 0; margin-top: 30pt; color: var(--blue); }
.end { text-align: center; margin-top: 30pt; color: var(--muted); }
</style></head><body><main id="out"></main>
<script id="src" type="text/plain">${md.replace(/<\/script>/g, '<\\/script>')}</script>
<script>
let src = document.getElementById('src').textContent;
const math = [];
src = src.replace(/\\$\\$([\\s\\S]+?)\\$\\$/g, (_, m) => { math.push(m); return '@@MATH' + (math.length - 1) + '@@'; });
src = src.replace(/^> \\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\\]\\s*\\n((?:>.*\\n?)*)/gm, (_, k, body) => {
  const labels = { NOTE:'Nota', TIP:'Dica', IMPORTANT:'Importante', WARNING:'Atenção', CAUTION:'Cuidado' };
  const inner = body.replace(/^> ?/gm, '');
  return '<div class="alert ' + k.toLowerCase() + '"><b class="t">' + labels[k] + '</b>\\n\\n' + inner + '\\n</div>\\n';
});
const renderer = new marked.Renderer();
const baseCode = renderer.code.bind(renderer);
renderer.code = (code, lang) => lang === 'mermaid' ? '<div class="mermaid">' + code + '</div>' : baseCode(code, lang);
let out = marked.parse(src, { renderer, gfm: true });
out = out.replace(/@@MATH(\\d+)@@/g, (_, i) => katex.renderToString(math[+i], { displayMode: true, throwOnError: false }));
document.getElementById('out').innerHTML = out;
mermaid.initialize({ startOnLoad: false, theme: 'neutral', fontFamily: 'Segoe UI, sans-serif' });
mermaid.run({ querySelector: '.mermaid' }).finally(() => { document.title = 'READY'; });
</script></body></html>`;
const htmlPath = join(dir, '..', 'PRD_Projeto_PASSO_Muse.html');
writeFileSync(htmlPath, html);

const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const pdfPath = join(dir, '..', 'PRD_Projeto_PASSO_Muse.pdf');
execFileSync(edge, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=30000',
  `--print-to-pdf=${pdfPath}`, 'file:///' + htmlPath.replace(/\\/g, '/')], { stdio: 'inherit' });
console.log('OK', pdfPath);
