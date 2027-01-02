import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const wwwDir = path.join(root, 'www');
fs.mkdirSync(wwwDir, { recursive: true });

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return false;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyRecursive(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
  return true;
}

// Empaqueta obras y recuerdos dentro de www/ si están en la raíz del repositorio
for (const folder of ['artworks', 'recuerdos']) {
  const srcFolder = path.join(root, folder);
  if (fs.existsSync(srcFolder)) {
    copyRecursive(srcFolder, path.join(wwwDir, folder));
    console.log(`[In-Folio] Carpeta ${folder}/ empaquetada dentro de www/${folder}/`);
  }
}

console.log('[In-Folio] Activos locales listos en www/');
