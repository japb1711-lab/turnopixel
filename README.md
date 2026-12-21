# 🎮 TurnoPixel · Horarios Médicos en Tiempo Real

App PWA móvil-first (Android / iOS / Web) diseñada para **Dr. Andrés Paredes Biffi (Radiólogo)** y **Dra. Cinthya León Vega (Pediatra)** en Lima, Perú.

Incluye:
- Reloj en vivo (`America/Lima`), estaciones de Perú (*Verano, Otoño, Invierno, Primavera*) y cielo de mañana / tarde / atardecer / noche.
- Escenas pixel-art animadas (skins médicos estilo *One Piece* y *Sonic*).
- Fechas especiales automáticas: **Aniversario (11/01/2020)**, **Cumpleaños Andrés (17/11/1989)** y **Cumpleaños Cinthya (10/05/1990)**.
- Clima y sensación térmica en vivo por sede (Open-Meteo, sin API key).
- Sincronización en tiempo real entre dos celulares con **Google Firebase (Firestore + Auth Anónimo)**.
- `icon-generator.html`: **Lienzo de íconos** para convertir cualquier imagen cuadrada en todos los PNG exactos para Android.

---

## Paso 1 · Conectar Google Firebase (Para que NO quede en modo local)

Puedes **reutilizar el mismo proyecto Firebase de CrecePixel** o crear un proyecto nuevo llamado `turnopixel`. TurnoPixel usa la colección separada `turnopixel_families` para no mezclar datos.

1. Ingresa a [Firebase Console](https://console.firebase.google.com/).
2. En **Compilación (Build) → Authentication → Sign-in method**:
   - Activa **Anónimo** → Guardar.
3. En **Compilación (Build) → Firestore Database**:
   - Si es un proyecto nuevo, crea la base de datos en modo producción (ubicación sugerida: `southamerica-east1` o `us-central1`).
   - Ve a la pestaña **Reglas (Rules)** y pega el contenido de `firestore.rules`:
     ```
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /turnopixel_families/{familyId} {
           allow read, write: if request.auth != null;
           match /{subcollection=**} {
             allow read, write: if request.auth != null;
           }
         }
       }
     }
     ```
   - Pulsa **Publicar**.
4. Ve a ⚙️ **Configuración del proyecto → Tus apps → Agregar app Web (`</>`)**:
   - Ponle nombre `TurnoPixel` (no hace falta marcar Hosting).
   - Copia el objeto `firebaseConfig` (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
5. Abre `firebase-config.js` en este repositorio y pega esos valores. (O déjalo vacío y pégalo directo dentro de la app en **Ajustes → Firebase Nube**.)

---

## Paso 2 · Subir el código a GitHub y activar GitHub Pages

### Opción rápida (sin terminal, directo desde el navegador):
1. Crea un repositorio nuevo en GitHub llamado `turnopixel` (público o privado según tu plan).
2. Haz clic en **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta (incluyendo `icons/`, `index.html`, `firebase-config.js`, `manifest.json`, `sw.js`, `icon-generator.html`, `firestore.rules`, `firebase.json`).
3. Haz clic en **Commit changes**.
4. Ve a **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → **Save**.
5. En ~1 minuto tu app estará viva en:
   `https://TU-USUARIO.github.io/turnopixel/`

### Opción con Git (desde tu ASUS TUF):
```bash
git init
git add .
git commit -m "Versión inicial TurnoPixel con Firebase y PWA"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/turnopixel.git
git push -u origin main
```

---

## Paso 3 · Personalizar los íconos (opcional)

La carpeta `./icons/` ya trae íconos pixel-art listos (`icon-512.png`, `icon-192.png`, `icon-maskable-512.png`, `apple-touch-icon-180.png`, `favicon-64.png`, `favicon-32.png`).

Si quieres usar cualquiera de los **lienzos de íconos ilustrados** en alta resolución:
1. Abre `icon-generator.html` en tu navegador (o en `https://TU-USUARIO.github.io/turnopixel/icon-generator.html`).
2. Arrastra tu imagen cuadrada (1:1).
3. Ajusta el zoom del **Maskable** para que los personajes queden dentro del círculo dorado.
4. Pulsa **Descargar todos los PNG** y reemplaza los archivos dentro de `icons/` en GitHub.

---

## Paso 4 · Instalar como App en tu celular y el de Cinthya

1. Abre `https://TU-USUARIO.github.io/turnopixel/` en **Google Chrome** en ambos celulares.
2. Pulsa **⋮ (Menú) → Instalar app** (o el botón **📲 Instalar App** en **Ajustes**).
3. En **Ajustes**:
   - En tu celular elige **💙 Soy Andrés**.
   - En el celular de tu esposa elige **💗 Soy Cinthya**.
   - Verifica que arriba aparezca el indicador verde **🟢 Firebase**.
4. ¡Listo! Cada cambio de turno o estado (*Trabajando*, *Viajando al trabajo*, *Yendo a casa*, *En casa*) se sincroniza al instante en ambos teléfonos.

*(Opcional: Si algún día deseas empaquetarla como `.apk`, pega la URL de GitHub Pages en [PWABuilder](https://www.pwabuilder.com/) — ya incluye `manifest.json` e íconos `maskable` 512×512 listos).*
