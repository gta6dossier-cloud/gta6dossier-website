# Website-Briefing: gta6dossier.com

## 1. Projekt und Zweck

Brand-Hub-Website für **GTA6Dossier**, ein zweisprachiges (DE/EN) Faceless-Content-Projekt zu GTA 6 News und Analysen auf YouTube (primär), TikTok, Instagram und X. Die Website ist kein CMS-Blog, sondern eine statische Brand-Site mit drei Aufgaben:

1. Zentraler Link-Hub für alle Kanäle (das "offizielle Zuhause" der Marke)
2. Glaubwürdigkeit und Wiedererkennung gegenüber Zuschauern, Plattformen und potenziellen Partnern
3. SEO-Präsenz für die Suchbegriffe rund um "GTA 6 News deutsch" vor dem Release am 19. November 2026

Zielgruppe: GTA-6-interessierte Gamer, 16 bis 40, deutschsprachig (primär) und englischsprachig (sekundär). Mobile-first, die Mehrheit kommt über Social-Media-Links auf dem Smartphone.

## 2. Seitenstruktur

| Seite | Pfad | Inhalt |
|---|---|---|
| Home | `/` | Hero mit Brand-Statement, neueste Videos (YouTube-Embeds), Kanal-Links, Countdown zum Release 19.11.2026 |
| Videos | `/videos` | Grid der letzten Videos (YouTube-Embeds oder Thumbnails mit Link), Filter DE/EN optional |
| Über | `/ueber` | Kurzvorstellung des Projekts (faceless, kein Personenbezug), redaktioneller Anspruch: recherchierte Fakten statt Clickbait, Quellen-Transparenz |
| News (Phase 2) | `/news` | Markdown-basierte Kurzmeldungen, später automatisch aus Python-Digest-Pipeline befüllt. In Phase 1 nur als Route vorbereiten, nicht bauen |
| Impressum | `/impressum` | Pflichtseite nach § 5 TMG/DDG, Inhalt liefere ich separat |
| Datenschutz | `/datenschutz` | Pflichtseite DSGVO, Inhalt liefere ich separat. Wichtig: YouTube-Embeds nur mit Zwei-Klick-Lösung oder youtube-nocookie.com |

Englische Varianten: `/en`, `/en/videos`, `/en/about`. Sprachumschalter im Header. Impressum und Datenschutz bleiben nur deutsch.

## 3. Branding (fix, nicht interpretieren)

**Ästhetik:** Synthwave / Neon-Miami / Vice City. Dunkler Grund, Neon-Akzente, Glow-Effekte. Kein Corporate-Look, kein Flat-Minimal-Design.

**Farbpalette:**
- Neon-Pink `#FF2D95` (Primär-Akzent)
- Cyan `#00E5FF` (Sekundär-Akzent)
- Amber `#FFB300` (Highlights, CTAs)
- Deep Purple `#1A0B2E` bis `#2D1B4E` (Hintergründe)
- Signatur-Gradient: Pink zu Orange (`#FF2D95` → `#FF8A00`) mit Neon-Glow, für Headlines und Buttons

**Typografie:**
- Headlines: Anton oder Bebas Neue (Google Fonts)
- Sub-Headlines: Montserrat Black oder Poppins ExtraBold
- Fließtext: Poppins oder Inter, Regular/Medium, sehr gute Lesbarkeit auf dunklem Grund

**Bildsprache:** Keine Screenshots aus Leaks. Nur eigene generierte Grafiken im Synthwave-Stil (Palmen-Silhouetten, Neon-Grid, Sonnenuntergang) oder offizielles Rockstar-Material sparsam und mit Quellenangabe.

## 4. Pflicht-Elemente

- **Disclaimer im Footer jeder Seite (DE und EN):** "GTA6Dossier ist ein unabhängiges Fan-Projekt und steht in keiner Verbindung zu Rockstar Games oder Take-Two Interactive. Alle Marken gehören ihren jeweiligen Inhabern." / englisches Pendant
- Social-Icons im Header und Footer: YouTube, TikTok, Instagram, X (alle @gta6dossier)
- Release-Countdown auf der Home (Ziel: 19. November 2026), rein clientseitig
- Kein Cookie-Banner nötig, solange keine Tracking-Cookies gesetzt werden: kein Google Analytics, stattdessen Cloudflare Web Analytics (cookielos) oder gar nichts in Phase 1

## 5. Technik-Vorgaben

- Framework: **Astro** (statisch, kein Client-JS außer Countdown und Sprachumschalter)
- Styling: Tailwind CSS
- Hosting: Cloudflare Pages, Auto-Deploy via Git-Push (GitHub-Repo)
- Zweisprachigkeit über Astro-i18n-Routing, Inhalte als Content Collections (Markdown), damit die News-Pipeline später nur .md-Files pushen muss
- YouTube-Embeds über `youtube-nocookie.com` mit Lazy-Loading (lite-youtube-embed oder Facade-Pattern), Ladezeit und DSGVO
- Lighthouse-Ziel: 95+ auf Mobile in allen Kategorien
- SEO-Grundausstattung: Meta-Tags, Open Graph mit Brand-Grafik, Sitemap, strukturierte Daten (Organization + VideoObject für eingebettete Videos)
- Keyword-Fokus DE: "GTA 6 News deutsch", "GTA 6 Release", "GTA 6 Preis", "GTA 6 Editionen". EN analog

## 6. Animation und Motion Design

**Ebenen-Trennung im Hero (Voraussetzung):** Der Hero-Hintergrund wird als Bild OHNE Sonne geliefert (leerer Himmel). Die Retro-Sonne wird als eigenes CSS/SVG-Element davor gerendert, damit sie animierbar bleibt. Das Neon-Grid am Horizont ebenfalls als CSS-Ebene, nicht im Bild.

**Permanente Animationen (maximal zwei gleichzeitig):**
- Neon-Grid: endlos auf den Betrachter zulaufende Gitterlinien (CSS-Keyframes, das ikonische Synthwave-Element)
- Sonnen-Glow: langsames, subtiles Pulsieren (Zyklus 4 bis 6 Sekunden)

**Einmalige / interaktive Animationen:**
- Scroll-Reveals: Sektionen und Video-Karten faden/sliden beim Reinscrollen ein. Umsetzung nativ per CSS Scroll-Driven Animations, IntersectionObserver als Fallback für Browser ohne Support
- Optionales Parallax: Sonne scrollt langsamer als Vordergrund-Ebenen
- Hover: Glow-Verstärkung auf Karten und Buttons (bereits im Prototyp angelegt)
- Countdown: sanfter Übergang beim Sekundenwechsel (Slide oder Flip)

**Nicht verhandelbare Leitplanken:**
- Ausschließlich `transform` und `opacity` animieren (GPU-beschleunigt, kein Layout-Reflow)
- Keine JS-Animations-Bibliotheken (kein GSAP, kein AOS, kein Framer Motion), alles CSS-nativ plus maximal ein kleiner IntersectionObserver
- `prefers-reduced-motion: reduce` deaktiviert sämtliche Animationen vollständig
- Lighthouse-Ziel 95+ Mobile gilt unverändert, Animationen dürfen es nicht reißen
- Dosierung: dezent statt Dauerfeuer, Referenz ist ein stilvolles Vice-City-Intro, kein Casino

## 7. Was die Site NICHT ist

- Kein Blog-CMS, kein Backend, keine Datenbank, kein Login
- Keine Kommentarfunktion
- Kein Newsletter in Phase 1 (Route ggf. vorbereiten)
- Keine Werbung/AdSense auf der Website selbst (Monetarisierung läuft über die Plattformen)

## 8. Arbeitsauftrag Phase 1

Baue die Site komplett mit den Seiten Home, Videos, Über (DE und EN) plus Impressum/Datenschutz als Platzhalter-Templates. Setze das Motion-Design aus Abschnitt 6 vollständig um (Ebenen-Trennung, Grid-Animation, Sonnen-Glow, Scroll-Reveals, Reduced-Motion-Support). Verwende Dummy-Video-IDs, die ich später ersetze. Liefere ein deploybares Repo mit README (Setup, Content-Pflege, Deployment auf Cloudflare Pages in maximal 10 Schritten).
