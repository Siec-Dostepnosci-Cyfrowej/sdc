const fs = require('node:fs').promises;
const path = require('node:path');
const util = require('node:util');
const styleText = util.styleText;

// Obrazy rastrowe (PNG, JPG, JPEG) optymalizujemy w docs/ i static/.
// SVG obsługuje `svgo` (patrz skrypt `optimize-images` w package.json).
const roots = ['docs', 'static'].map((dir) => path.resolve(dir));

// Generowane diagramy Mermaid nadpisuje CI, więc ich nie ruszamy.
const excluded = [path.resolve('static/img/diagrams')];

const extensions = new Set(['.png', '.jpg', '.jpeg']);

async function collectFiles(dir) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (excluded.includes(fullPath)) continue;
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (extensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

async function optimizeFile(sharp, file) {
  const original = await fs.readFile(file);
  // rotate() stosuje orientację EXIF, bo metadane są usuwane przy zapisie.
  // keepIccProfile() zachowuje profil kolorów, żeby barwy się nie zmieniły.
  const image = sharp(original).rotate().keepIccProfile();
  const ext = path.extname(file).toLowerCase();

  const result =
    ext === '.png'
      ? await image
          // Bez opcji `effort`/`quality`/`colours`: w `sharp` włączają one paletę
          // (kwantyzację kolorów), a PNG ma być kompresowany bezstratnie.
          .png({ compressionLevel: 9, adaptiveFiltering: true })
          .toBuffer()
      : await image.jpeg({ quality: 80, mozjpeg: true }).toBuffer();

  // Nie nadpisujemy pliku, jeśli oszczędność jest mniejsza niż 5%. JPEG jest
  // kompresją stratną, więc ponowne uruchomienia nie mogą go stopniowo pogarszać.
  if (result.length > original.length * 0.95) {
    return { file, before: original.length, after: original.length, written: false };
  }

  await fs.writeFile(file, result);
  return { file, before: original.length, after: result.length, written: true };
}

(async () => {
  let sharp;
  try {
    sharp = require('sharp');
  } catch (error) {
    console.error(
      styleText('red', '❌ Cannot load "sharp". Run "npm ci" in documentation/.'),
      error,
    );
    process.exitCode = 1;
    return;
  }

  const files = (await Promise.all(roots.map(collectFiles))).flat();

  if (files.length === 0) {
    console.log(styleText('yellow', '⚠️  No images found to optimize.'));
    return;
  }

  console.log(styleText('green', `✅ Optimizing ${files.length} images...`));

  let written = 0;
  let savedBytes = 0;

  for (const file of files) {
    try {
      const result = await optimizeFile(sharp, file);
      const relative = path.relative(process.cwd(), file);
      if (result.written) {
        written += 1;
        savedBytes += result.before - result.after;
        console.log(
          styleText(
            'green',
            `  ✔ Optimized: ${relative} (${result.before} → ${result.after} B)`,
          ),
        );
      } else {
        console.log(`  - Skipped (already optimal): ${relative}`);
      }
    } catch (error) {
      console.error(styleText('red', `❌ Error processing ${file}:`), error);
      process.exitCode = 1;
    }
  }

  console.log(
    styleText(
      'green',
      `\n✅ Done: ${written} of ${files.length} images optimized, saved ${savedBytes} B.`,
    ),
  );
})();
