const fs = require('node:fs').promises;
const path = require('node:path');
const util = require('node:util');
const styleText = util.styleText;

// Obrazy rastrowe optymalizujemy w docs/ i static/. SVG obsługuje `svgo`
// (patrz skrypt `optimize-images` w package.json).
const EXT_JPEG = '.jpeg';
const EXT_JPG = '.jpg';
const EXT_PNG = '.png';

const extensions = new Set([
  EXT_JPEG,
  EXT_JPG,
  EXT_PNG
]);
const roots = [
  path.resolve('docs'),
  path.resolve('static')
];

// W `sharp` opcje `effort`, `quality` i `colours` włączają paletę (stratną
// kwantyzację), a PNG ma być kompresowany bezstratnie, więc ich nie używamy.
const pngOptions = {
  adaptiveFiltering: true,
  compressionLevel: 9
};
const jpegOptions = {
  mozjpeg: true,
  quality: 80
};
// JPEG jest kompresją stratną: bez progu każde kolejne uruchomienie zmniejszałoby
// plik o ułamek procenta kosztem jakości. PNG (bezstratny) nadpisujemy zawsze,
// gdy wynik jest mniejszy.
const JPEG_MIN_SAVING_RATIO = 0.05;

const logError = (message, error) => {
  console.error(styleText('red', message), error);
};

const collectFiles = async (dir) => {
  let entries;

  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch (error) {
    logError(`❌ Cannot read directory ${dir}:`, error);
    return [];
  }

  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      try {
        files.push(...(await collectFiles(fullPath)));
      } catch (error) {
        logError(`❌ Cannot scan directory ${fullPath}:`, error);
      }

      continue;
    }

    if (extensions.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
};

const optimizeFile = async (sharp, file) => {
  const original = await fs.readFile(file);
  // rotate() stosuje orientację EXIF, bo metadane są usuwane przy zapisie;
  // keepIccProfile() zachowuje profil kolorów, żeby barwy się nie zmieniły.
  const image = sharp(original).rotate().keepIccProfile();
  const isPng = path.extname(file).toLowerCase() === EXT_PNG;
  const result = isPng
    ? await image.png(pngOptions).toBuffer()
    : await image.jpeg(jpegOptions).toBuffer();

  const maxSize = isPng
    ? original.length - 1
    : Math.floor(original.length * (1 - JPEG_MIN_SAVING_RATIO));

  if (result.length > maxSize) {
    return {
      after: original.length,
      before: original.length,
      file,
      written: false
    };
  }

  await fs.writeFile(file, result);

  return {
    after: result.length,
    before: original.length,
    file,
    written: true
  };
};

const main = async () => {
  let sharp;

  try {
    sharp = require('sharp');
  } catch (error) {
    logError('❌ Cannot load "sharp". Run "npm ci" in documentation/.', error);
    process.exitCode = 1;
    return;
  }

  let files;

  try {
    files = (await Promise.all(roots.map(collectFiles))).flat();
  } catch (error) {
    logError('❌ Error while searching for images:', error);
    process.exitCode = 1;
    return;
  }

  if (files.length === 0) {
    console.log(styleText('yellow', '⚠️  No images found to optimize.'));
    return;
  }

  console.log(styleText('green', `✅ Optimizing ${files.length} images...`));

  let failed = 0;
  let savedBytes = 0;
  let written = 0;

  for (const file of files) {
    const relative = path.relative(process.cwd(), file);

    try {
      const result = await optimizeFile(sharp, file);

      if (result.written === false) {
        console.log(`  - Skipped (no worthwhile saving): ${relative}`);
        continue;
      }

      written += 1;
      savedBytes += result.before - result.after;
      console.log(
        styleText(
          'green',
          `  ✔ Optimized: ${relative} (${result.before} → ${result.after} B)`
        )
      );
    } catch (error) {
      failed += 1;
      logError(`❌ Error processing ${relative}:`, error);
    }
  }

  const summary = `${written} of ${files.length} images optimized, saved ${savedBytes} B`;

  if (failed > 0) {
    console.error(styleText('red', `\n❌ ${summary}; ${failed} failed.`));
    process.exitCode = 1;
    return;
  }

  console.log(styleText('green', `\n✅ Done: ${summary}.`));
};

main().catch((error) => {
  logError('❌ Unexpected error:', error);
  process.exitCode = 1;
});
