# StudyFlow AI (versión 100% gratis)

Apuntes (texto o foto) → material organizado por temas → audio por secciones.
Esta versión usa **Google Gemini** (capa gratuita, sin tarjeta de crédito) en vez de una API paga.

## Estructura

```
index.html      ← la app (frontend)
api/ai.js        ← función serverless que llama a Gemini de forma gratuita y segura
package.json
```

## Cómo desplegarla, paso a paso

### 1. Conseguir tu API key gratis de Gemini
1. Andá a https://aistudio.google.com
2. Entrá con tu cuenta de Google (no pide tarjeta).
3. En el menú lateral, "Get API key" → "Create API key".
4. Copiá la key (empieza con `AIza...`). Guardala, no la compartas.

### 2. Subir el proyecto a Vercel
1. Creá cuenta gratis en https://vercel.com (podés entrar con GitHub).
2. Subí esta carpeta a un repositorio de GitHub, o usá `vercel deploy` desde la terminal sin pasar por GitHub.
3. En Vercel: "Add New Project" → elegí el repo → Deploy.

### 3. Cargar la API key en Vercel
1. Project Settings → Environment Variables.
2. Agregá: `GEMINI_API_KEY` = la key que copiaste antes.
3. Volvé a hacer deploy (Deployments → Redeploy) para que tome la variable.

Listo. Tu URL de Vercel (algo como `studyflow-ai.vercel.app`) sirve la app completa, con HTTPS.

## Sobre los límites gratuitos

Gemini 2.5 Flash en capa gratuita da varios cientos de pedidos por día, más que suficiente para uso personal o de un grupo de estudio chico. Si alguna vez ves un error 429, significa que llegaste al límite del día — vuelve a funcionar al otro día sin que tengas que pagar nada.

Un detalle a tener en cuenta: en la capa gratuita, Google puede usar lo que mandás para mejorar sus modelos. Si tus apuntes no tienen información sensible (lo normal para apuntes de estudio), no es un problema.

## Costos reales de este proyecto

- Hosting en Vercel: gratis.
- IA (Gemini): gratis, dentro de los límites diarios.
- OCR (Tesseract.js): gratis, corre en el navegador.
- Audio (Web Speech API): gratis, nativo del navegador.

**Total: $0.**

## Próximo paso: hacerla instalable (PWA)

Ya está hecho. La app incluye:
- `manifest.json` con nombre, colores e íconos.
- `sw.js` (service worker) que cachea la app para que abra rápido y funcione con mala conexión.
- Íconos en `/icons` (incluye versión "maskable" para Android y `apple-touch-icon` para iOS).
- Un botón "📲 Instalar app en el celular" que aparece automáticamente en Chrome/Android cuando el navegador detecta que la app es instalable.

**En Android (Chrome):** al entrar a la app vas a ver el botón de instalar, o también podés hacerlo desde el menú ⋮ → "Agregar a pantalla de inicio".

**En iPhone (Safari):** Safari no soporta el botón automático. Hay que abrir la app, tocar el ícono de compartir (□↑) y elegir "Agregar a pantalla de inicio". Los meta tags ya están puestos para que se vea bien (ícono, pantalla completa, sin barra de Safari).

Una vez instalada, abre como una app normal: ícono propio, pantalla completa, sin barra de navegador.

