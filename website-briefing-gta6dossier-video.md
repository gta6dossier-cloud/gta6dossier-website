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

**Ästhetik:** Fotorealistisches Neon-Miami bei Dämmerung: nasse, reflektierende Straßen, Art-Deco-Fassaden mit Neon-Beleuchtung, Palmen-Silhouetten vor Sonnenuntergangshimmel, Lichtspuren und Glow. KEIN Retro-Synthwave-Grid und KEINE gestreifte Retro-Sonne auf der Website; die Retro-Sonne existiert ausschließlich als Logo-Mark in Avatar und Favicon. Kein Corporate-Look, kein Flat-Minimal-Design.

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

**Bildsprache:** Keine Screenshots aus Leaks. Eigene generierte fotorealistische Neon-Miami-Motive (nasse Straßen, Art-Deco-Neon, Palmen, Sonnenuntergang, belebte Straßenszenen mit Menschen und Sportwagen als Ambiente) oder offizielles Rockstar-Material sparsam und mit Quellenangabe. Harte Regel für alle generierten Bilder: kein lesbarer Text, keine "Vice City"- oder "VI"-Schriftzüge, keine lesbaren Kennzeichen, keine Imitation offizieller GTA-6-Artworks. Das finale Hero-Bild liegt vor.

## 4. Pflicht-Elemente

- **Disclaimer im Footer jeder Seite (DE und EN):** "GTA6Dossier ist ein unabhängiges Fan-Projekt und steht in keiner Verbindung zu Rockstar Games oder Take-Two Interactive. Alle Marken gehören ihren jeweiligen Inhabern." / englisches Pendant
- Social-Icons im Header und Footer: YouTube, TikTok, Instagram, X (alle @gta6dossier)
- Release-Countdown auf der Home (Ziel: 19. November 2026), rein clientseitig
- Kein Cookie-Banner nötig, solange keine Tracking-Cookies gesetzt werden: kein Google Analytics, stattdessen Cloudflare Web Analytics (cookielos) oder gar nichts in Phase 1

## 5. Technik-Vorgaben

- Framework: **Astro** (statisch; Client-JS nur für Countdown, Sprachumschalter und das Motion-Design aus Abschnitt 6)
- Styling: Tailwind CSS
- Hosting: Cloudflare Pages, Auto-Deploy via Git-Push (GitHub-Repo)
- Zweisprachigkeit über Astro-i18n-Routing, Inhalte als Content Collections (Markdown), damit die News-Pipeline später nur .md-Files pushen muss
- YouTube-Embeds über `youtube-nocookie.com` mit Lazy-Loading (lite-youtube-embed oder Facade-Pattern), Ladezeit und DSGVO
- Lighthouse-Ziel: 90+ Mobile in Performance, 95+ in Accessibility, Best Practices und SEO (siehe Abschnitt 6)
- SEO-Grundausstattung: Meta-Tags, Open Graph mit Brand-Grafik, Sitemap, strukturierte Daten (Organization + VideoObject für eingebettete Videos)
- Keyword-Fokus DE: "GTA 6 News deutsch", "GTA 6 Release", "GTA 6 Preis", "GTA 6 Editionen". EN analog

## 6. Animation und Motion Design

**Referenz:** https://labs.chaingpt.org/ (dieses Motion-Level ist das Ziel: gestaffelte Scroll-Reveals, Marquees, Count-ups, umgesetzt aber deutlich performanter als die Referenz).

**Hero-Basis: Video-Loop (NEU, ersetzt Standbild plus CSS-Lichteffekte):** Der Hero läuft als nahtloser stummer Video-Loop `hero-loop.mp4` (liegt bereits in `src/assets/`, 1920×1080 @ 24 fps, CRF 27, 2,3 MB, ohne Tonspur). Einbindung per Vite-Import als `<video autoplay muted loop playsinline preload="metadata">` mit `object-cover` über die volle Hero-Fläche. Pflichten:
- Poster-Attribut mit dem optimierten Hero-Standbild (WebP/AVIF), damit der LCP auf dem Bild liegt, nicht auf dem Video
- Bei `prefers-reduced-motion: reduce` oder aktivem `Save-Data`-Header wird nur das Standbild gerendert, kein Video-Request
- Der dunkle Overlay-Scrim für Textlesbarkeit bleibt über dem Video erhalten
- Die bisherigen CSS-Overlay-Effekte im Hero (Neon-Flackern, Reflexions-Sweep, Licht-Bokeh) entfallen ersatzlos, das Video liefert die Lichtanimation

**Erlaubte Technik:** GSAP + ScrollTrigger als einzige Animationsbibliothek (lokal gebundlet, kein CDN), ergänzt durch CSS-Keyframes. Keine weiteren Motion-Libraries (kein AOS, Framer Motion, Lottie, Three.js). Der Hero-Loop ist die einzige zulässige Videodatei der Site; keine weiteren Autoplay-Videos, insbesondere nicht unterhalb des Folds.

**Effekt-Katalog (aktualisiert):**
- Hero-Entrance: Headline, Sub und CTAs staggern beim Laden über dem Video ein
- Hero-Exit: dezentes Scale/Fade des Hero-Blocks beim Rausscrollen (transform/opacity via ScrollTrigger)
- Scroll-Reveals: alle Sektionen, Video-Karten und Säulen staggern beim Reinscrollen ein (ScrollTrigger, batch)
- Marquee-Ticker zwischen Hero und Videos: durchlaufender Text "GTA VI · 19. NOVEMBER 2026 ·" in Neon-Outline-Typo
- Countdown: als Neon-Leuchtschild gestaltet (Glow-Rahmen), Zahlen zählen beim ersten Viewport-Kontakt hoch, danach Sekunden-Tick mit sanftem Übergang
- Sektions-Übergänge: dezente Gradient-Blends statt harter Kanten

**Nicht verhandelbare Leitplanken:**
- Ausschließlich `transform` und `opacity` animieren (GPU-beschleunigt, kein Layout-Reflow)
- GSAP lazy initialisieren, Animationen unterhalb des Folds erst bei Bedarf
- `prefers-reduced-motion: reduce` deaktiviert sämtliche Animationen vollständig, Inhalte bleiben ohne JS voll zugänglich
- Lighthouse-Ziel 90+ Mobile (Performance), 95+ in Accessibility/Best Practices/SEO
- Dosierung: flüssig und hochwertig statt Effekt-Dauerfeuer; die Referenz gibt das Motion-Level vor, nicht die Ladezeit

## 7. Was die Site NICHT ist

- Kein Blog-CMS, kein Backend, keine Datenbank, kein Login
- Keine Kommentarfunktion
- Kein Newsletter in Phase 1 (Route ggf. vorbereiten)
- Keine Werbung/AdSense auf der Website selbst (Monetarisierung läuft über die Plattformen)

## 8. Arbeitsauftrag: Update des bestehenden Builds (Phase 1b)

Dies ist ein UPDATE des bereits umgesetzten Astro-Projekts, KEIN Neuaufbau. Bestehende Seitenstruktur, i18n, Content Collections, Impressum/Datenschutz-Templates und das Cloudflare-Pages-Deployment bleiben unangetastet. Änderungsumfang:

1. Hero auf den Video-Loop aus Sektion 6 umstellen: `hero-loop.mp4` mit Poster-Fallback, Reduced-Motion- und Save-Data-Weiche, Overlay-Scrim bleibt
2. Obsolet gewordene Hero-Overlay-Effekte (Neon-Flackern, Reflexions-Sweep, Bokeh) samt zugehörigem CSS/JS restlos entfernen
3. Übrige Animationen (Entrance-Stagger, Hero-Exit, Scroll-Reveals, Marquee, Countdown-Leuchtschild) gegen den aktualisierten Effekt-Katalog in Sektion 6 prüfen und angleichen
4. Lighthouse erneut messen: 90+ Mobile Performance bleibt bindend; LCP muss auf dem Poster-Bild liegen, das Video darf den Initial Load nicht blockieren
5. Änderungen als eigener Commit (oder Feature-Branch) mit aussagekräftiger Message, danach Build und Deploy verifizieren
