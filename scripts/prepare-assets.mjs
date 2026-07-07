/**
 * Einmalige Asset-Aufbereitung (Phase 1b, Hero-Video-Loop).
 * Aufruf: node scripts/prepare-assets.mjs [pfad-og-quelle.png]
 *
 * Benötigt einmalig ffmpeg (z. B. `npm i --no-save ffmpeg-static`).
 *
 * - Hero-Poster: erster Frame aus src/assets/hero-loop.mp4, damit der
 *   LCP auf dem Standbild liegt und der Video-Start nahtlos wirkt
 * - Thumbnail-Platzhalter: Frame aus dem Loop, 16:9, 640px breit
 * - OG-Image: 1200x630 (nur wenn eine Quelldatei übergeben wird)
 */
import { execFileSync } from 'node:child_process';
import { unlinkSync } from 'node:fs';
import sharp from 'sharp';
import ffmpeg from 'ffmpeg-static';

const [ogSrc] = process.argv.slice(2);
const video = 'src/assets/hero-loop.mp4';

const grabFrame = (time, out) =>
  execFileSync(ffmpeg, ['-y', '-ss', time, '-i', video, '-frames:v', '1', out]);

grabFrame('0', 'scripts/.frame-poster.png');
await sharp('scripts/.frame-poster.png')
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('src/assets/hero-poster.jpg');
unlinkSync('scripts/.frame-poster.png');
console.log('hero-poster.jpg erzeugt (Frame 0)');

grabFrame('2', 'scripts/.frame-thumb.png');
await sharp('scripts/.frame-thumb.png')
  .resize(640, 360, { fit: 'cover' })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile('src/assets/thumb-placeholder.jpg');
unlinkSync('scripts/.frame-thumb.png');
console.log('thumb-placeholder.jpg erzeugt (Frame bei 2s)');

if (ogSrc) {
  await sharp(ogSrc)
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile('public/og-image.jpg');
  console.log('og-image.jpg erzeugt');
}
