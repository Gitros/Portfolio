// Generuje CV w PDF (PL i EN) przez Edge w trybie headless.
//
//   node cv/build.mjs
//
// Wersje publiczne (bez telefonu) trafiają do portfolio/public/cv/.
// Jeśli istnieje cv/private.json z polem "phone", powstają też wersje z telefonem
// w cv/out/ (folder w .gitignore) do wysyłania bezpośrednio rekruterom.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { content, email } from "./content.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "out");
const publicDir = join(here, "..", "portfolio", "public", "cv");

const edgeCandidates = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
];
const browser = edgeCandidates.find((p) => existsSync(p));
if (!browser) throw new Error("Nie znaleziono Edge ani Chrome.");

const privatePath = join(here, "private.json");
const phone = existsSync(privatePath) ? JSON.parse(readFileSync(privatePath, "utf8")).phone : null;

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// słowa z łącznikiem (AZ-104, e-sport) nie mogą się łamać w połowie
const nb = (s) => esc(s).replace(/(\S*-\S*)/g, '<span class="nb">$1</span>');

const icon = (paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;

const icons = {
  phone: icon(
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  ),
  mail: icon('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>'),
  pin: icon('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  github: icon(
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  ),
  linkedin: icon(
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  ),
  globe: icon(
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  ),
};

const css = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Montserrat", "Segoe UI", sans-serif; color: #3f3f46; font-size: 8.4pt; line-height: 1.5; }
a { color: inherit; text-decoration: none; }
.page { width: 210mm; height: 297mm; display: grid; grid-template-columns: 1fr 66mm; overflow: hidden; position: relative; break-after: page; }
.page:last-child { break-after: auto; }
.main { padding: 15mm 9mm 12mm 14mm; position: relative; }
.side { background: #f4f4f5; padding: 15mm 7mm 12mm 7mm; border-left: 1px solid #e4e4e7; }

.name { font-weight: 300; font-size: 30pt; line-height: 1.08; letter-spacing: 0.1em; text-transform: uppercase; color: #27272a; }
.role { margin-top: 3.5mm; font-weight: 600; font-size: 10.5pt; letter-spacing: 0.1em; text-transform: uppercase; color: #7e22ce; }
.accent-bar { width: 14mm; height: 1.2mm; background: #9333ea; margin-top: 4mm; }

/* odstępy liter najwyżej ok. 0.1em: przy większych systemy rekrutacyjne czytają nagłówki jako "K O N T A K T" */
h2 { font-size: 10.5pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #27272a; padding-bottom: 1.6mm; border-bottom: 1px solid #d4d4d8; margin: 8mm 0 3.5mm; }
.side h2 { font-size: 9.5pt; margin-top: 6mm; }
.side h2:first-child, .main > h2:first-child { margin-top: 0; }

.about { text-align: justify; color: #52525b; }

.timeline { border-left: 1px solid #d4d4d8; margin-left: 1mm; }
.entry { position: relative; padding-left: 5mm; margin-bottom: 5mm; }
.entry:last-child { margin-bottom: 0; }
.entry::before { content: ""; position: absolute; left: -1.25mm; top: 1.1mm; width: 2.2mm; height: 2.2mm; background: #9333ea; }
.date { font-size: 7.6pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: #7e22ce; }
.title { font-size: 9.8pt; font-weight: 700; color: #18181b; margin-top: 0.4mm; }
.org { font-weight: 600; color: #52525b; }
.note { font-size: 7.6pt; font-style: italic; color: #71717a; }
.stack { font-size: 7.6pt; font-weight: 500; color: #6b21a8; margin-top: 0.6mm; }
.link { font-size: 7.6pt; color: #71717a; text-decoration: underline; text-decoration-color: #d4d4d8; }
ul { margin-top: 1.4mm; padding-left: 3.6mm; }
li { margin-bottom: 0.8mm; color: #3f3f46; }
li::marker { color: #a855f7; }
.more { margin-top: 6mm; font-size: 7.8pt; color: #71717a; font-style: italic; }

.contact { list-style: none; padding: 0; margin: 0; }
.contact li { display: flex; align-items: center; gap: 2.2mm; margin-bottom: 1.8mm; font-size: 7.6pt; white-space: nowrap; }
.contact svg { width: 3.4mm; height: 3.4mm; flex: none; color: #7e22ce; }

.edu { margin-bottom: 3mm; }
.edu:last-child { margin-bottom: 0; }
.edu .org { color: #18181b; font-weight: 700; font-size: 8.2pt; line-height: 1.35; margin: 0.5mm 0 0.6mm; }
.edu p, .small { font-size: 7.8pt; color: #52525b; }

.skill { margin-bottom: 1.4mm; font-size: 7.8pt; }
.skill b { display: block; font-weight: 700; color: #18181b; font-size: 7.4pt; letter-spacing: 0.08em; text-transform: uppercase; }
.skill span { color: #52525b; }

.lang { display: flex; justify-content: space-between; font-size: 7.8pt; margin-bottom: 1mm; }
.lang span:last-child { color: #71717a; }

.cert { margin-bottom: 3mm; font-size: 7.8pt; }
.cert:last-child, .cert:has(+ h2) { margin-bottom: 0; }
.cert b { display: block; color: #18181b; font-weight: 600; line-height: 1.35; }
.cert .when { color: #7e22ce; font-size: 7.4pt; font-weight: 600; }

.nb { white-space: nowrap; }
.clause { position: absolute; left: 14mm; right: 9mm; bottom: 10mm; font-size: 6.4pt; line-height: 1.4; color: #a1a1aa; text-align: justify; }
`;

function list(items) {
  return `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
}

function certList(items) {
  return items
    .map((x) => `<div class="cert"><b>${nb(x.name)}</b><span class="when">${esc(x.date)}</span></div>`)
    .join("");
}

function render(c, { withPhone }) {
  const h = c.headings;
  const contactItems = [
    withPhone && phone ? [icons.phone, esc(phone), `tel:${phone.replace(/\s/g, "")}`] : null,
    [icons.mail, esc(email), `mailto:${email}`],
    [icons.pin, esc(c.location), null],
    [icons.globe, esc(c.links.portfolio.label), c.links.portfolio.href],
    [icons.github, esc(c.links.github.label), c.links.github.href],
    [icons.linkedin, esc(c.links.linkedin.label), c.links.linkedin.href],
  ].filter(Boolean);

  const contactHtml = `<ul class="contact">${contactItems
    .map(([ic, label, href]) => `<li>${ic}${href ? `<a href="${esc(href)}">${label}</a>` : `<span>${label}</span>`}</li>`)
    .join("")}</ul>`;

  const experienceHtml = c.experience
    .map(
      (e) => `<div class="entry">
        <div class="date">${esc(e.date)}</div>
        <div class="title">${esc(e.title)}</div>
        <div class="org">${esc(e.org)}</div>
        ${e.note ? `<div class="note">${esc(e.note)}</div>` : ""}
        ${list(e.bullets)}
      </div>`,
    )
    .join("");

  const projectsHtml = c.projects
    .map(
      (p) => `<div class="entry">
        <div class="title">${esc(p.name)} <span class="org">· ${esc(p.role)}</span></div>
        <div class="stack">${esc(p.stack)}</div>
        <a class="link" href="${esc(p.link.href)}">${esc(p.link.label)}</a>
        ${list(p.bullets)}
      </div>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<title>Jakub Owczarek – CV</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=block" rel="stylesheet">
<style>${css}</style>
</head>
<body>
  <section class="page">
    <div class="main">
      <div class="name">Jakub<br>Owczarek</div>
      <div class="role">${esc(c.title)}</div>
      <div class="accent-bar"></div>
      <h2>${esc(h.about)}</h2>
      <p class="about">${esc(c.about)}</p>
      <h2>${esc(h.experience)}</h2>
      <div class="timeline">${experienceHtml}</div>
    </div>
    <aside class="side">
      <h2>${esc(h.contact)}</h2>
      ${contactHtml}
      <h2>${esc(h.certificates)}</h2>
      ${certList(c.certificates)}
      <h2>${esc(h.education)}</h2>
      ${c.education
        .map(
          (e) =>
            `<div class="edu"><div class="date">${esc(e.date)}</div><div class="org">${esc(e.org)}</div>${e.lines
              .map((l) => `<p>${esc(l)}</p>`)
              .join("")}</div>`,
        )
        .join("")}
      <h2>${esc(h.skills)}</h2>
      ${c.skills.map(([k, v]) => `<div class="skill"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("")}
    </aside>
  </section>
  <section class="page">
    <div class="main">
      <h2>${esc(h.projects)}</h2>
      <div class="timeline">${projectsHtml}</div>
      <p class="more">${nb(c.projectsMore)}</p>
      <p class="clause">${esc(c.clause)}</p>
    </div>
    <aside class="side">
      <h2>${esc(h.languages)}</h2>
      ${c.languages.map(([k, v]) => `<div class="lang"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join("")}
      <h2>${esc(h.qualifications)}</h2>
      ${certList(c.qualifications)}
      <h2>${esc(h.interests)}</h2>
      <p class="small">${nb(c.interests)}</p>
    </aside>
  </section>
</body>
</html>`;
}

function print(htmlPath, pdfPath) {
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=15000",
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: "ignore" },
  );
  if (!existsSync(pdfPath)) throw new Error(`Nie powstał plik ${pdfPath}`);
}

mkdirSync(outDir, { recursive: true });
mkdirSync(publicDir, { recursive: true });

for (const c of Object.values(content)) {
  const variants = [{ withPhone: false, dir: publicDir, suffix: "" }];
  if (phone) variants.push({ withPhone: true, dir: outDir, suffix: "_tel" });

  for (const v of variants) {
    const base = c.file.replace(/\.pdf$/, v.suffix);
    const htmlPath = join(outDir, `${base}.html`);
    const pdfPath = join(v.dir, `${base}.pdf`);
    writeFileSync(htmlPath, render(c, v), "utf8");
    print(htmlPath, pdfPath);
    console.log("OK", pdfPath);
  }
}
