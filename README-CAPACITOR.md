# In-Folio — App Android Nativa (Capacitor 7 + OneSignal Push · v3.13.1)

Proyecto 100% enfocado en **Capacitor 7** para compilar **In-Folio** como APK nativo de Android con:
- **Notificaciones Push nativas** vía `@onesignal/capacitor-plugin` + Firebase (FCM), conectadas a tu mismo backend `Code-v3.9.gs` y tu mismo App ID de OneSignal (`7b301530-0da7-4d20-80c0-569a97b6bf36`).
- **Icono adaptativo burdeos/dorado** e **icono de notificación monocromo** de In-Folio.
- **Barra de estado sincronizada** con los 10 temas y **botón Atrás inteligente** de Android.
- **Empaquetado automático** de tus carpetas locales `artworks/` y `recuerdos/` dentro del APK.

---

## Paso 1 — Configurar Firebase + OneSignal (una sola vez, 5 minutos, gratis)

1. Entra a [Firebase Console](https://console.firebase.google.com/) y crea un proyecto (plan gratuito *Spark*, puedes desactivar Google Analytics).
2. Haz clic en el icono de **Android** (*Añadir app*) y usa exactamente este nombre de paquete:
   `com.infolio.lecturacompartida`
3. Descarga el archivo **`google-services.json`**.
4. En Firebase, ve a **Configuración del proyecto → Cuentas de servicio** y haz clic en **Generar nueva clave privada** (descargará un `.json` de cuenta de servicio).
5. Entra a tu panel de **OneSignal** (en tu misma app `7b301530-0da7-4d20-80c0-569a97b6bf36`), ve a **Settings → Platforms → Google Android (FCM)** y sube esa **clave privada de cuenta de servicio**.

---

## Paso 2 — Compilar el APK en GitHub Actions (sin instalar Android Studio)

1. Sube el contenido de este ZIP a la raíz de tu repositorio `PoisonedIsa/libreria-compartida` (si usas un repo privado aparte, copia también tus carpetas `artworks/` y `recuerdos/`).
2. Para no exponer tu archivo de Firebase en un repo público, ve en GitHub a **Settings → Secrets and variables → Actions → New repository secret**:
   - **Name**: `GOOGLE_SERVICES_JSON`
   - **Secret**: pega el contenido completo de tu archivo `google-services.json`.
   *(Si tu repositorio es privado, también puedes simplemente colocar `google-services.json` en la raíz).*
3. Ve a la pestaña **Actions → Build In-Folio Android APK (Capacitor + Push) → Run workflow**.
4. Espera ~3–4 minutos y descarga **`In-Folio-v3.13.1-APK`** desde *Artifacts*. Descomprime e instala `In-Folio-v3.13.1.apk` en Android.

---

## Opción alternativa — Compilar en tu PC (Node 20 + Java 21 + Android Studio Ladybug+)

1. Coloca `google-services.json` en la raíz de este proyecto.
2. Ejecuta:
```bash
npm install
npm run sync:assets
npx cap add android
npm run android:prepare
npx cap open android
```
3. En Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
