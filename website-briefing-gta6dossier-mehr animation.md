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

- Framework: **Astro** (statisch; Client-JS nur für Countdown, Sprachumschalter und das Motion-Design aus Abschnitt 6)
- Styling: Tailwind CSS
- Hosting: Cloudflare Pages, Auto-Deploy via Git-Push (GitHub-Repo)
- Zweisprachigkeit über Astro-i18n-Routing, Inhalte als Content Collections (Markdown), damit die News-Pipeline später nur .md-Files pushen muss
- YouTube-Embeds über `youtube-nocookie.com` mit Lazy-Loading (lite-youtube-embed oder Facade-Pattern), Ladezeit und DSGVO
- Lighthouse-Ziel: 90+ Mobile in Performance, 95+ in Accessibility, Best Practices und SEO (siehe Abschnitt 6)
- SEO-Grundausstattung: Meta-Tags, Open Graph mit Brand-Grafik, Sitemap, strukturierte Daten (Organization + VideoObject für eingebettete Videos)
- Keyword-Fokus DE: "GTA 6 News deutsch", "GTA 6 Release", "GTA 6 Preis", "GTA 6 Editionen". EN analog

## 6. Animation und Motion Design

**Referenz:** https://labs.chaingpt.org/ – dieses Motion-Level ist das Ziel (gestaffelte Scroll-Reveals, Parallax, gepinnte Sektionen, Marquees, Count-ups), umgesetzt aber deutlich performanter als die Referenz.

**Ebenen-Trennung im Hero (Voraussetzung):** Hero-Hintergrund als Bild OHNE Sonne (liegt vor). Sonne, Glow und Neon-Grid als eigene animierbare Ebenen (CSS/SVG/Canvas), nicht im Bild.

**Erlaubte Technik:** GSAP + ScrollTrigger als einzige Animationsbibliothek (lokal gebundlet, kein CDN), ergänzt durch CSS-Keyframes. Keine weiteren Motion-Libraries (kein AOS, Framer Motion, Lottie, Three.js). Keine MP4-Video-Loops; das animierte Hero-Grid läuft als leichtgewichtiges Canvas- oder CSS-Element.

**Effekt-Katalog Phase 1:**
- Hero-Entrance: Headline, Sub und CTAs staggern beim Laden ein; Sonne steigt auf, Glow pulsiert dauerhaft (Zyklus 4–6 s)
- Neon-Grid: endlos auf den Betrachter zulaufende Gitterlinien (Canvas oder CSS-Keyframes)
- Scroll-Parallax im Hero: Sonne, Berge/Palmen-Bild und Grid scrollen mit unterschiedlichen Geschwindigkeiten
- Scroll-Reveals: alle Sektionen, Video-Karten und Säulen staggern beim Reinscrollen ein (ScrollTrigger, batch)
- Marquee-Ticker zwischen Hero und Videos: durchlaufender Text "GTA VI · 19. NOVEMBER 2026 · VICE CITY AWAITS ·" in Outline-Typo
- Countdown: Zahlen zählen beim ersten Viewport-Kontakt hoch, danach Sekunden-Tick mit sanftem Übergang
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

## 8. Arbeitsauftrag Phase 1

Baue die Site komplett mit den Seiten Home, Videos, Über (DE und EN) plus Impressum/Datenschutz als Platzhalter-Templates. Setze das Motion-Design aus Abschnitt 6 vollständig um (Ebenen-Trennung, Grid-Animation, Sonnen-Glow, Scroll-Reveals, Reduced-Motion-Support). Verwende Dummy-Video-IDs, die ich später ersetze. Liefere ein deploybares Repo mit README (Setup, Content-Pflege, Deployment auf Cloudflare Pages in maximal 10 Schritten).
