export type Lang = 'de' | 'en';

export const socials = {
  youtube: 'https://youtube.com/@gta6dossier',
  tiktok: 'https://tiktok.com/@gta6dossier',
  instagram: 'https://instagram.com/gta6dossier',
  x: 'https://x.com/gta6dossier',
} as const;

/** Routen je Sprache (Quelle für Nav, Footer und Sprachumschalter) */
export const routes: Record<Lang, Record<string, string>> = {
  de: {
    home: '/',
    videos: '/videos/',
    about: '/ueber/',
    news: '/news/',
    impressum: '/impressum/',
    datenschutz: '/datenschutz/',
  },
  en: {
    home: '/en/',
    videos: '/en/videos/',
    about: '/en/about/',
  },
};

/** Pfad-Zuordnung DE ↔ EN für Sprachumschalter und hreflang */
export const altPaths: Record<string, string> = {
  '/': '/en/',
  '/videos/': '/en/videos/',
  '/ueber/': '/en/about/',
  '/en/': '/',
  '/en/videos/': '/videos/',
  '/en/about/': '/ueber/',
};

export const ui = {
  de: {
    'nav.videos': 'Videos',
    'nav.about': 'Über',
    'footer.impressum': 'Impressum',
    'footer.datenschutz': 'Datenschutz',
    'footer.disclaimer':
      'GTA6Dossier ist ein unabhängiges Fan-Projekt und steht in keiner Verbindung zu Rockstar Games oder Take-Two Interactive. Alle Marken gehören ihren jeweiligen Inhabern.',
    'countdown.days': 'Tage',
    'countdown.hours': 'Std',
    'countdown.minutes': 'Min',
    'countdown.seconds': 'Sek',
    'countdown.release': 'Release · 19. November 2026',
    'countdown.aria': 'Countdown zum Release am 19. November 2026',
    'videos.consent':
      'Klick auf ein Video lädt den Player von youtube-nocookie.com. Erst dann wird eine Verbindung zu YouTube hergestellt.',
    'videos.play': 'Video abspielen',
  },
  en: {
    'nav.videos': 'Videos',
    'nav.about': 'About',
    'footer.impressum': 'Impressum',
    'footer.datenschutz': 'Privacy (German)',
    'footer.disclaimer':
      'GTA6Dossier is an independent fan project and is not affiliated with Rockstar Games or Take-Two Interactive. All trademarks belong to their respective owners.',
    'countdown.days': 'Days',
    'countdown.hours': 'Hrs',
    'countdown.minutes': 'Min',
    'countdown.seconds': 'Sec',
    'countdown.release': 'Release · November 19, 2026',
    'countdown.aria': 'Countdown to release on November 19, 2026',
    'videos.consent':
      'Clicking a video loads the player from youtube-nocookie.com. Only then is a connection to YouTube established.',
    'videos.play': 'Play video',
  },
} as const;

export function t(lang: Lang, key: keyof (typeof ui)['de']): string {
  return ui[lang][key];
}

/** Liefert den Pfad der jeweils anderen Sprache (Fallback: Startseite) */
export function altPath(lang: Lang, pathname: string): string {
  const normalized = pathname.endsWith('/') ? pathname : pathname + '/';
  const alt = altPaths[normalized];
  if (alt) return alt;
  return lang === 'de' ? '/en/' : '/';
}

/** "1:32" → ISO-8601-Dauer "PT1M32S" (für schema.org VideoObject) */
export function toIsoDuration(duration: string): string {
  const parts = duration.split(':').map(Number);
  if (parts.length === 3) return `PT${parts[0]}H${parts[1]}M${parts[2]}S`;
  return `PT${parts[0]}M${parts[1]}S`;
}
