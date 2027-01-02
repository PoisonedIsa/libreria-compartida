import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const targetPath = path.join(root, 'android', 'app', 'google-services.json');
const rootFile = path.join(root, 'google-services.json');
const envSecret = (process.env.GOOGLE_SERVICES_JSON || '').trim();

if (!fs.existsSync(path.join(root, 'android', 'app'))) {
  console.log('[In-Folio] Carpeta android/app aún no existe; omite Firebase.');
  process.exit(0);
}

if (envSecret) {
  let content = envSecret;
  if (!content.startsWith('{')) {
    content = Buffer.from(content, 'base64').toString('utf8');
  }
  JSON.parse(content); // validar JSON antes de escribir
  fs.writeFileSync(targetPath, content, 'utf8');
  console.log('[In-Folio] google-services.json aplicado desde el secreto GOOGLE_SERVICES_JSON.');
} else if (fs.existsSync(rootFile)) {
  JSON.parse(fs.readFileSync(rootFile, 'utf8'));
  fs.copyFileSync(rootFile, targetPath);
  console.log('[In-Folio] google-services.json copiado desde la raíz a android/app/.');
} else {
  console.warn('[In-Folio] AVISO: No se encontró google-services.json (ni secreto GOOGLE_SERVICES_JSON). El APK compilará, pero las notificaciones push no se registrarán hasta añadirlo.');
}
