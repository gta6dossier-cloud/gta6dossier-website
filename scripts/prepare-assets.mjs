/**
 * Einmalige Asset-Aufbereitung aus den Design-Quelldateien.
 * Aufruf: node scripts/prepare-assets.mjs <pfad-hero-quelle.jpg> <pfad-thumb-quelle.jpg> <pfad-og-quelle.png>
 *
 * - Hero-Himmel: oberer Bildteil OHNE Neon-Grid (das Grid wird als
 *   animierte CSS-Ebene gerendert, siehe Briefing Sektion 6)
 * - Thumbnail-Platzhalter: 16:9, 640px breit
 * - OG-Image: 1200x630 für Open Graph
 */
import sharp from 'sharp';

const [heroSrc, thumbSrc, ogSrc] = process.argv.slice(2);

const heroMeta = await sharp(heroSrc).metadata();
const skyHeight = Math.round(heroMeta.height * 0.74);
await sharp(heroSrc)
  .extract({ left: 0, top: 0, width: heroMeta.width, height: skyHeight })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile('src/assets/hero-sky.jpg');
console.log(`hero-sky.jpg: ${heroMeta.width}x${skyHeight}`);

await sharp(thumbSrc)
  .resize(640, 360, { fit: 'cover' })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile('src/assets/thumb-placeholder.jpg');
console.log('thumb-placeholder.jpg: 640x360');

await sharp(ogSrc)
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og-image.jpg');
console.log('og-image.jpg: 1200x630');
