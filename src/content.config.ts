import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Videos: eine Markdown-Datei pro Video.
 * Die Video-IDs sind in Phase 1 Dummys und werden später ersetzt.
 */
const videos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    youtubeId: z.string(),
    lang: z.enum(['de', 'en']),
    pubDate: z.coerce.date(),
    /** Anzeige-Dauer, z. B. "1:32" */
    duration: z.string(),
    description: z.string().optional(),
    /** Optionales eigenes Thumbnail (sonst Platzhalter-Grafik) */
    thumbnail: z.string().optional(),
  }),
});

/**
 * News (Phase 2): Collection ist vorbereitet, damit die
 * Python-Digest-Pipeline später nur .md-Dateien pushen muss.
 * In Phase 1 bleibt sie leer.
 */
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['de', 'en']),
    pubDate: z.coerce.date(),
    description: z.string().optional(),
    sources: z.array(z.string().url()).optional(),
  }),
});

export const collections = { videos, news };
