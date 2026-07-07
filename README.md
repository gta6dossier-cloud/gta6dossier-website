# gta6dossier.com

Brand-Hub-Website für **GTA6Dossier** – ein zweisprachiges (DE/EN) Faceless-Content-Projekt
zu GTA 6 News und Analysen. Statische Astro-Site im fotorealistischen Neon-Miami-Look
(Video-Loop-Hero); die Retro-Sonne existiert nur noch als Logo-Mark im Favicon.

**Stack:** [Astro](https://astro.build) · Tailwind CSS 4 · GSAP/ScrollTrigger · Cloudflare Pages
**Briefing:** [website-briefing-gta6dossier-video.md](website-briefing-gta6dossier-video.md) (Phase 1b)

## Setup

Voraussetzung: Node.js 20+

```bash
npm install     # Abhängigkeiten installieren
npm run dev     # Dev-Server auf http://localhost:4321
npm run build   # Produktions-Build nach dist/
npm run preview # Produktions-Build lokal testen
```

## Seitenstruktur

| Seite | DE | EN |
|---|---|---|
| Home (Hero, Countdown, neueste Videos, Kanäle) | `/` | `/en/` |
| Videos | `/videos/` | `/en/videos/` |
| Über | `/ueber/` | `/en/about/` |
| News (Phase 2, nur Route vorbereitet) | `/news/` | – |
| Impressum / Datenschutz (Platzhalter, nur DE) | `/impressum/`, `/datenschutz/` | – |

## Content-Pflege

### Video hinzufügen oder ersetzen

Videos liegen als Markdown-Dateien in `src/content/videos/de/` bzw. `src/content/videos/en/`.
Eine Datei pro Video:

```markdown
---
title: 'Titel des Videos'
youtubeId: 'dQw4w9WgXcQ'   # echte YouTube-Video-ID (11 Zeichen)
lang: de                    # de oder en
pubDate: 2026-07-04
duration: '1:32'
description: 'Kurzbeschreibung für SEO/strukturierte Daten.'
---
```

**Wichtig:** Alle aktuellen `youtubeId`-Werte (`dummyDE0001` …) sind Platzhalter und
müssen durch echte IDs ersetzt werden. Die Thumbnails sind aktuell Platzhalter-Grafiken;
optional kann pro Video ein `thumbnail`-Feld ergänzt werden.

Die Videos werden nach `pubDate` sortiert; die Home zeigt die neuesten drei der
jeweiligen Sprache.

### News (Phase 2)

Die Collection `src/content/news/` ist vorbereitet (Schema in
[src/content.config.ts](src/content.config.ts)). Die Python-Digest-Pipeline muss später
nur `.md`-Dateien in diesen Ordner pushen; die Route `/news/` zeigt bisher einen
Platzhalter.

### Impressum & Datenschutz

[src/pages/impressum.astro](src/pages/impressum.astro) und
[src/pages/datenschutz.astro](src/pages/datenschutz.astro) sind Platzhalter-Templates.
Alle mit `[…]` markierten Stellen mit den endgültigen Angaben füllen, danach das
`noindex` in beiden Dateien entfernen.

### Design-Assets

Der Hero läuft als stummer Video-Loop (`src/assets/hero-loop.mp4`, 1920×1080, 2,3 MB).
Poster-Standbild und Thumbnail-Platzhalter werden per
`node scripts/prepare-assets.mjs` direkt aus dem Loop extrahiert (benötigt einmalig
`npm i --no-save ffmpeg-static`). Astro erzeugt beim Build responsive WebP-Varianten.
Das Video lädt erst nach dem `load`-Event und nur ohne `prefers-reduced-motion` /
`Save-Data` – der LCP liegt immer auf dem Poster-Bild.

## Deployment auf Cloudflare Pages (10 Schritte)

1. GitHub-Repository anlegen (z. B. `gta6dossier-website`).
2. Lokales Repo verknüpfen: `git remote add origin <repo-url>` und `git push -u origin main`.
3. Im [Cloudflare-Dashboard](https://dash.cloudflare.com) anmelden.
4. **Workers & Pages → Create → Pages → Connect to Git** wählen.
5. Das GitHub-Repo autorisieren und auswählen.
6. Build-Einstellungen: Framework-Preset **Astro**, Build command `npm run build`, Output directory `dist`.
7. **Save and Deploy** klicken – der erste Build läuft automatisch.
8. Unter **Custom domains** die Domain `gta6dossier.com` hinzufügen (DNS läuft über Cloudflare).
9. Optional: **Cloudflare Web Analytics** (cookielos) im Dashboard aktivieren.
10. Fertig. Jeder `git push` auf `main` deployt ab jetzt automatisch.

## Technische Hinweise

- **DSGVO:** YouTube-Embeds laden erst nach Klick (Facade) von `youtube-nocookie.com`.
  Fonts (Anton, Poppins) sind self-hosted via Fontsource – kein Google-Fonts-Request,
  keine Cookies, kein Tracking.
- **Motion Design:** GSAP + ScrollTrigger (lokal gebundelt, lazy als eigener Chunk via
  [src/scripts/motion.ts](src/scripts/motion.ts)) plus CSS-Keyframes; animiert werden nur
  `transform`/`opacity`. Effekte: Hero-Entrance-Stagger, Hero-Exit (Scrub), Scroll-Reveals
  (Batch), Marquee-Ticker, Countdown-Leuchtschild mit Count-up.
  `prefers-reduced-motion: reduce` deaktiviert sämtliche Animationen; ohne JS bleibt
  alles sichtbar.
- **Lighthouse (Mobile, gemessen):** Performance 92, Accessibility 96,
  Best Practices 100, SEO 100.
- **SEO:** Meta/Open-Graph-Tags, `hreflang`-Alternates, Sitemap
  (`/sitemap-index.xml`), strukturierte Daten (Organization + VideoObject).
