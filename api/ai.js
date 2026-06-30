// api/ai.js
// Función serverless GRATIS (Vercel + Gemini free tier).
// Recibe pedidos del frontend, agrega la API key de Gemini de forma segura,
// y reenvía la llamada a Google AI Studio. No requiere tarjeta de crédito.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido. Usá POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Falta configurar GEMINI_API_KEY en las variables de entorno del proyecto en Vercel.'
    });
  }

  const { system, prompt } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: 'Falta el campo "prompt" en el pedido.' });
  }

  try {
    const model = 'gemini-2.5-flash'; // modelo gratuito, sin tarjeta de crédito
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const body = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    };
    if (system) {
      body.system_instruction = { parts: [{ text: system }] };
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'La API de Gemini devolvió un error.'
      });
    }

    const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    return res.status(200).json({ text });
  } catch (err) {
    return res.status(500).json({ error: 'Error de red al llamar a Gemini: ' + err.message });
  }
}
