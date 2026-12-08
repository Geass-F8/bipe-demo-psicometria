import { BIPE_ALPHA, BIPE_BETA } from './scoringBipe.js';

const DEFAULT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbz-gf776n9SPUwqQTtjATtD4GjzTiqmYBYinuIVjd0MVH43sxI1oW2S1cVHNKzfzzBhQQ/exec';
const WEBHOOK_STORAGE_KEY = 'bipe_demo_webhook_override_v1';

/**
 * Obtiene la URL del webhook de Google Apps Script (variable de build, ?webhook= o valor por defecto).
 */
export function resolveWebhookUrl() {
  const envUrl = (import.meta.env?.VITE_GSHEET_WEBHOOK_URL || '').trim();

  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const paramUrl = params.get('webhook');
      if (paramUrl && paramUrl.startsWith('https://script.google.com/')) {
        localStorage.setItem(WEBHOOK_STORAGE_KEY, paramUrl);
        return paramUrl;
      }
      const cached = localStorage.getItem(WEBHOOK_STORAGE_KEY);
      if (!envUrl && cached && cached.startsWith('https://script.google.com/')) {
        return cached;
      }
    } catch (_) {
      // Ignorar errores de acceso a URL/localStorage
    }
  }

  return envUrl || DEFAULT_WEBHOOK_URL;
}

/**
 * Construye el payload estructurado de muestra BIPE listo para Google Sheets y respaldo JSON.
 */
export function buildSamplePayload({ sessionId, participant, answers, computed, durationSeconds }) {
  return {
    session_id: sessionId,
    submitted_at: new Date().toISOString(),
    duration_seconds: Number(durationSeconds || 0),
    engine_config: {
      version: '1.0.0',
      alpha: BIPE_ALPHA,
      beta: BIPE_BETA
    },
    participant: {
      alias: participant.alias || 'Anónimo',
      age: Number(participant.age) || null,
      gender: participant.gender || '',
      education: participant.education || '',
      role_context: participant.roleContext || ''
    },
    global_summary: computed.globalSummary,
    dimension_results: computed.dimensions,
    raw_answers: answers
  };
}

/**
 * Envía el payload al Web App de Google Apps Script usando text/plain para evitar preflight CORS.
 */
export async function submitSampleToGoogleSheets(payload, webhookUrl = resolveWebhookUrl()) {
  if (!webhookUrl) {
    return { status: 'unconfigured', message: 'Webhook de Google Sheets no configurado.' };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `El servidor respondió con código HTTP ${response.status}.`
      };
    }

    let serverData = null;
    try {
      serverData = await response.json();
    } catch (_) {
      // Si el Apps Script devolvió texto simple, sigue siendo OK
    }

    return {
      status: 'sent',
      message: serverData?.message || 'Muestra registrada correctamente en Google Sheets.'
    };
  } catch (err) {
    return {
      status: 'error',
      message: err?.message || 'No se pudo conectar con Google Sheets. Puedes descargar el archivo JSON de respaldo.'
    };
  }
}

/**
 * Descarga un archivo JSON estructurado con las respuestas y puntajes BIPE.
 */
export function downloadSampleJson(payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const safeAlias = (payload?.participant?.alias || 'muestra').toLowerCase().replace(/[^a-z0-9]+/g, '_');
  a.download = `bipe_muestra_${safeAlias}_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
