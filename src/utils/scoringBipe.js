import { BIPE_ITEMS, BIPE_DIMENSIONS } from '../data/testsBipe.js';

export const BIPE_ALPHA = 0.6;
export const BIPE_BETA = 0.5;

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * Normaliza una respuesta Likert [1..5] según la polaridad del reactivo (+1 o -1).
 */
export function normalizeByPolarity(value, polarity = 1) {
  if (typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) {
    throw new RangeError(`Valor Likert inválido (se esperaba número en [1, 5]): ${value}`);
  }
  if (value < 1 || value > 5) {
    throw new RangeError(`Valor Likert fuera de rango [1, 5]: ${value}`);
  }
  if (polarity === -1) return 6 - value;
  if (polarity === 1) return value;
  throw new RangeError(`Polaridad inválida (esperado 1 o -1): ${polarity}`);
}

export function classifyRiskLevel(stressIndex, gapScore) {
  if (stressIndex >= 3.8 || gapScore >= 1.5) return 'ALTO';
  if ((stressIndex >= 2.8 && stressIndex < 3.8) || (gapScore >= 0.8 && gapScore < 1.5)) {
    return 'MODERADO';
  }
  return 'BAJO';
}

export function classifyBehaviorDynamic(gapScore, interestScore) {
  if (gapScore >= 1.0) {
    return {
      code: 'DEMANDA_ALTA',
      label: 'Demanda ambiental alta',
      detail: 'Requiere soporte explícito del entorno en esta dimensión; de lo contrario, activa conducta reactiva.'
    };
  }
  if (gapScore <= -1.0) {
    return {
      code: 'SOBRECOMPENSACION',
      label: 'Sobrecompensación habitual',
      detail: interestScore < 2.5
        ? 'Despliega más conducta de la que necesita internamente con bajo interés genuino (riesgo de fatiga).'
        : 'Despliega más conducta de la que necesita internamente para sostener el desempeño.'
    };
  }
  return {
    code: 'COHERENCIA',
    label: 'Coherencia estilo-necesidad',
    detail: 'Equilibrio funcional entre expectativa interna y ejecución cotidiana.'
  };
}

export function computeDimensionMetrics(dimensionKey, normalizedResponses, constants = {}) {
  const alpha = constants.alpha ?? BIPE_ALPHA;
  const beta = constants.beta ?? BIPE_BETA;

  if (!normalizedResponses || normalizedResponses.length === 0) {
    throw new Error(`No hay respuestas para la dimensión ${dimensionKey}`);
  }

  let weightSum = 0;
  let uSum = 0;
  let nSum = 0;
  let eSum = 0;
  let iSum = 0;

  for (const r of normalizedResponses) {
    const w = Number(r.weight ?? 1.0);
    weightSum += w;
    uSum += w * r.usual;
    nSum += w * r.needs;
    eSum += w * r.stress;
    iSum += w * r.interest;
  }

  const usualRaw = uSum / weightSum;
  const needsRaw = nSum / weightSum;
  const stressRepRaw = eSum / weightSum;
  const interestRaw = iSum / weightSum;

  const gapRaw = needsRaw - usualRaw;
  const tension = Math.max(0, gapRaw);
  const stressLatent = Math.min(5.0, Math.max(1.0, needsRaw + beta * tension));
  const stressIndexRaw = alpha * stressRepRaw + (1 - alpha) * stressLatent;
  const alignmentRaw = (usualRaw + interestRaw) / 2 - 0.25 * Math.abs(usualRaw - interestRaw);

  const usual_score = round2(usualRaw);
  const needs_score = round2(needsRaw);
  const stress_reported = round2(stressRepRaw);
  const interest_score = round2(interestRaw);
  const gap_score = round2(gapRaw);
  const stress_latent = round2(stressLatent);
  const stress_index = round2(stressIndexRaw);
  const alignment_index = round2(alignmentRaw);

  const risk_level = classifyRiskLevel(stressIndexRaw, gapRaw);
  const dynamic = classifyBehaviorDynamic(gapRaw, interestRaw);
  const burnout_risk = (usualRaw >= 3.5 && interestRaw < 2.5) || (gapRaw <= -1.0 && interestRaw < 2.5);

  const dimMeta = BIPE_DIMENSIONS[dimensionKey] || { label: dimensionKey, shortLabel: dimensionKey };

  const parts = [
    `${dynamic.label}: ${dynamic.detail}`,
    `Índice de estrés proyectado ${stress_index.toFixed(2)} (${risk_level}) y alineación motivacional ${alignment_index.toFixed(2)}.`
  ];
  if (burnout_risk) {
    parts.push('Alerta de desgaste: alto despliegue conductual frente a bajo interés intrínseco.');
  }

  return {
    dimension: dimensionKey,
    label: dimMeta.label,
    shortLabel: dimMeta.shortLabel,
    color: dimMeta.color || '#6366f1',
    usual_score,
    needs_score,
    stress_reported,
    interest_score,
    gap_score,
    stress_latent,
    stress_index,
    alignment_index,
    risk_level,
    dynamic_code: dynamic.code,
    dynamic_label: dynamic.label,
    burnout_risk,
    diagnostic_summary: parts.join(' ')
  };
}

export function scoreBipe(answersMap, items = BIPE_ITEMS) {
  const grouped = {};
  const requiredVectors = ['usual', 'needs', 'stress', 'interest'];

  for (const item of items) {
    const ans = answersMap?.[item.id];
    if (!ans || typeof ans !== 'object') {
      throw new Error(`Falta respuesta para el reactivo ${item.id}`);
    }

    for (const vecKey of requiredVectors) {
      if (!Object.prototype.hasOwnProperty.call(ans, vecKey) || ans[vecKey] === undefined || ans[vecKey] === null) {
        throw new Error(`Falta la perspectiva '${vecKey}' en el reactivo ${item.id}`);
      }
    }

    const norm = {
      itemId: item.id,
      weight: item.weight ?? 1.0,
      usual: normalizeByPolarity(ans.usual, item.polarity),
      needs: normalizeByPolarity(ans.needs, item.polarity),
      stress: normalizeByPolarity(ans.stress, item.polarity),
      interest: normalizeByPolarity(ans.interest, item.polarity)
    };

    if (!grouped[item.dimension]) grouped[item.dimension] = [];
    grouped[item.dimension].push(norm);
  }

  const dimensionOrder = Object.keys(BIPE_DIMENSIONS);
  const dimensions = dimensionOrder
    .filter((dim) => grouped[dim]?.length)
    .map((dim) => computeDimensionMetrics(dim, grouped[dim]));

  const byDimension = Object.fromEntries(dimensions.map((d) => [d.dimension, d]));

  const avgStressIndex = round2(
    dimensions.reduce((acc, d) => acc + d.stress_index, 0) / (dimensions.length || 1)
  );
  const avgAlignment = round2(
    dimensions.reduce((acc, d) => acc + d.alignment_index, 0) / (dimensions.length || 1)
  );

  const highRiskDims = dimensions.filter((d) => d.risk_level === 'ALTO').map((d) => d.label);
  const moderateRiskDims = dimensions.filter((d) => d.risk_level === 'MODERADO').map((d) => d.label);
  const burnoutDims = dimensions.filter((d) => d.burnout_risk).map((d) => d.label);

  const sortedByStress = [...dimensions].sort((a, b) => b.stress_index - a.stress_index);
  const sortedByAlignment = [...dimensions].sort((a, b) => b.alignment_index - a.alignment_index);

  const globalRisk = highRiskDims.length > 0 ? 'ALTO' : moderateRiskDims.length > 0 ? 'MODERADO' : 'BAJO';

  let executiveSummary = `Perfil con riesgo global de estrés ${globalRisk} (promedio ${avgStressIndex.toFixed(2)}/5.00) y alineación motivacional media de ${avgAlignment.toFixed(2)}/5.00. `;
  if (highRiskDims.length > 0) {
    executiveSummary += `Focos prioritarios de tensión en: ${highRiskDims.join(', ')}. `;
  } else if (moderateRiskDims.length > 0) {
    executiveSummary += `Zonas de atención moderada en: ${moderateRiskDims.join(', ')}. `;
  } else {
    executiveSummary += 'Equilibrio estable entre estilo habitual y necesidades del entorno en todas las dimensiones. ';
  }
  if (sortedByAlignment[0]) {
    executiveSummary += `Mayor sintonía vocacional en ${sortedByAlignment[0].label} (${sortedByAlignment[0].alignment_index.toFixed(2)}).`;
  }
  if (burnoutDims.length > 0) {
    executiveSummary += ` Riesgo de desgaste motivacional detectado en: ${burnoutDims.join(', ')}.`;
  }

  return {
    dimensions,
    byDimension,
    globalSummary: {
      globalRisk,
      avgStressIndex,
      avgAlignment,
      highRiskDims,
      moderateRiskDims,
      burnoutDims,
      topStressDimension: sortedByStress[0]?.label || '',
      topAlignmentDimension: sortedByAlignment[0]?.label || '',
      executiveSummary
    }
  };
}
