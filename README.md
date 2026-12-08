# BIPE — Demo Digital Piloto (GitHub Pages)

Aplicación web pública enfocada únicamente en la prueba **BIPE (Perfil Conductual de Doble Perspectiva — Modelo Inspirado en Birkman)** para aplicar evaluaciones piloto y recopilar muestras.

## Características

- **Flujo exclusivo para el evaluado:** Registro breve de datos piloto + explicación de las 4 perspectivas (**U**, **N**, **E**, **I**) + cuestionario de 12 reactivos (48 respuestas) con guardado automático de borrador en `localStorage`.
- **Recopilación en Google Sheets:** Envía automáticamente los resultados globales, métricas por dimensión y las 48 respuestas crudas a Google Sheets vía Apps Script (`google-apps-script/Code.gs`).
- **Respaldo descargable:** Permite al participante o aplicador descargar un archivo `.json` estructurado al finalizar.

## Conectar Google Sheets (Opcional, ~3 minutos)

1. Abre una hoja nueva en Google Sheets.
2. Entra a **Extensiones → Apps Script** y pega el contenido de [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
3. Haz clic en **Implementar → Nueva implementación → Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
4. Copia la URL generada (`https://script.google.com/macros/s/.../exec`).
5. Para activarla en tu sitio de GitHub Pages tienes dos formas:
   - **Permanente (recomendado):** En tu repositorio de GitHub ve a **Settings → Secrets and variables → Actions → Variables** y crea `VITE_GSHEET_WEBHOOK_URL` con la URL del script, luego vuelve a ejecutar el workflow de **Actions**.
   - **Inmediata sin recompilar:** Comparte el enlace añadiendo `?webhook=TU_URL_EXEC` al final (el navegador lo recordará en ese dispositivo).

## Desarrollo Local

```bash
npm install
npm test
npm run dev
```
