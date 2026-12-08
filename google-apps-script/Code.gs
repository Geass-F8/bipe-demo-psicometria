/**
 * Google Apps Script — Recolector de Muestras Piloto BIPE
 *
 * Instrucciones:
 * 1. Crea o abre una hoja de Google Sheets.
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Pega este código completo y guarda.
 * 4. Haz clic en Implementar -> Nueva implementación -> Tipo: Aplicación web.
 * 5. En "Quién tiene acceso", selecciona "Cualquier usuario" (Anyone).
 * 6. Copia la URL generada (.../exec) y configúrala en GitHub (Variable VITE_GSHEET_WEBHOOK_URL)
 *    o agrégala al enlace del demo como ?webhook=TU_URL_EXEC
 */

const ITEM_IDS = [
  'EST_01', 'EST_02', 'EST_03',
  'AUT_01', 'AUT_02', 'AUT_03',
  'VIN_01', 'VIN_02', 'VIN_03',
  'ANA_01', 'ANA_02', 'ANA_03'
];

const DIMENSIONS = [
  'Estructura_y_Normativa',
  'Autonomia_e_Iniciativa',
  'Vinculo_y_Colaboracion',
  'Analisis_y_Riesgo'
];

function buildHeaders() {
  const headers = [
    'submitted_at', 'session_id', 'alias', 'age', 'gender',
    'education', 'role_context', 'duration_seconds',
    'global_risk', 'avg_stress_index', 'avg_alignment'
  ];

  for (const dim of DIMENSIONS) {
    headers.push(
      `${dim}_U`, `${dim}_N`, `${dim}_E_rep`, `${dim}_I`,
      `${dim}_gap`, `${dim}_stress_index`, `${dim}_alignment`,
      `${dim}_risk`, `${dim}_dynamic`, `${dim}_burnout`
    );
  }

  for (const itemId of ITEM_IDS) {
    headers.push(`${itemId}_U`, `${itemId}_N`, `${itemId}_E`, `${itemId}_I`);
  }

  headers.push('raw_json');
  return headers;
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'BIPE Sample Collector' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const rawText = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawText);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('Muestras_BIPE') || ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(buildHeaders());
      sheet.setFrozenRows(1);
    }

    const p = data.participant || {};
    const g = data.global_summary || {};
    const dimsByKey = {};
    (data.dimension_results || []).forEach(function(d) {
      dimsByKey[d.dimension] = d;
    });
    const rawAns = data.raw_answers || {};

    const row = [
      data.submitted_at || new Date().toISOString(),
      data.session_id || '',
      p.alias || '',
      p.age || '',
      p.gender || '',
      p.education || '',
      p.role_context || '',
      data.duration_seconds || 0,
      g.globalRisk || '',
      g.avgStressIndex ?? '',
      g.avgAlignment ?? ''
    ];

    for (const dim of DIMENSIONS) {
      const d = dimsByKey[dim] || {};
      row.push(
        d.usual_score ?? '',
        d.needs_score ?? '',
        d.stress_reported ?? '',
        d.interest_score ?? '',
        d.gap_score ?? '',
        d.stress_index ?? '',
        d.alignment_index ?? '',
        d.risk_level || '',
        d.dynamic_code || '',
        d.burnout_risk ? 'SI' : 'NO'
      );
    }

    for (const itemId of ITEM_IDS) {
      const a = rawAns[itemId] || {};
      row.push(a.usual ?? '', a.needs ?? '', a.stress ?? '', a.interest ?? '');
    }

    row.push(rawText);
    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, message: 'Muestra guardada en Google Sheets.' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
