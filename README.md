# gta6dossier.com

Brand-Hub-Website für **GTA6Dossier** – ein zweisprachiges (DE/EN) Faceless-Content-Projekt
zu GTA 6 News und Analysen. Statische Astro-Site im Synthwave/Vice-City-Look.

**Stack:** [Astro](https://astro.build) · Tailwind CSS 4 · Cloudflare Pages
**Briefing:** [website-briefing-gta6dossier.md](website-briefing-gta6dossier.md)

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

Die Bilder wurden aus dem Design-Prototyp extrahiert und optimiert
(`scripts/prepare-assets.mjs`): Hero-Himmel ohne Sonne/Grid (`src/assets/hero-sky.jpg`),
Thumbnail-Platzhalter (`src/assets/thumb-placeholder.jpg`), OG-Image
(`public/og-image.jpg`). Astro erzeugt daraus beim Build responsive WebP-Varianten.
Retro-Sonne und Neon-Grid sind reine CSS-Ebenen (animierbar, siehe
[src/styles/global.css](src/styles/global.css)).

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
- **Motion Design:** Nur `transform`/`opacity`-Animationen, keine JS-Animations-Bibliotheken.
  Scroll-Reveals nativ per CSS Scroll-Driven Animations mit IntersectionObserver-Fallback.
  `prefers-reduced-motion: reduce` deaktiviert sämtliche Animationen.
- **SEO:** Meta/Open-Graph-Tags, `hreflang`-Alternates, Sitemap
  (`/sitemap-index.xml`), strukturierte Daten (Organization + VideoObject).
