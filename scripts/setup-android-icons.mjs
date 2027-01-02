import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const resDir = path.join(root, 'android', 'app', 'src', 'main', 'res');
const srcIcon = path.join(root, 'assets-android', 'icon-512.png');
const srcFg = path.join(root, 'assets-android', 'icon-foreground-1024.png');
const srcNotif = path.join(root, 'assets-android', 'ic_stat_onesignal_default.png');

if (!fs.existsSync(resDir)) {
  console.log('[In-Folio] Carpeta android/ aún no existe; omite iconos.');
  process.exit(0);
}

const mipmaps = ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi'];
for (const mm of mipmaps) {
  const dir = path.join(resDir, mm);
  fs.mkdirSync(dir, { recursive: true });
  if (fs.existsSync(srcIcon)) {
    fs.copyFileSync(srcIcon, path.join(dir, 'ic_launcher.png'));
    fs.copyFileSync(srcIcon, path.join(dir, 'ic_launcher_round.png'));
  }
  if (fs.existsSync(srcFg)) {
    fs.copyFileSync(srcFg, path.join(dir, 'ic_launcher_foreground.png'));
  }
}

// Icono pequeño monocromo de notificaciones OneSignal en Android
if (fs.existsSync(srcNotif)) {
  for (const dr of ['drawable', 'drawable-mdpi', 'drawable-hdpi', 'drawable-xhdpi', 'drawable-xxhdpi', 'drawable-xxxhdpi']) {
    const dDir = path.join(resDir, dr);
    fs.mkdirSync(dDir, { recursive: true });
    fs.copyFileSync(srcNotif, path.join(dDir, 'ic_stat_onesignal_default.png'));
  }
}

// Fondo sólido burdeos In-Folio para iconos adaptativos de Android 8+
const valuesDir = path.join(resDir, 'values');
fs.mkdirSync(valuesDir, { recursive: true });
fs.writeFileSync(
  path.join(valuesDir, 'ic_launcher_background.xml'),
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#7A3232</color>\n</resources>\n`,
  'utf8'
);

console.log('[In-Folio] Iconos adaptativos y de notificación aplicados correctamente.');
