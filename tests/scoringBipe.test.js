import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeByPolarity,
  computeDimensionMetrics,
  scoreBipe
} from '../src/utils/scoringBipe.js';
import { BIPE_ITEMS } from '../src/data/testsBipe.js';

test('Criterio 1: Inversión de polaridad (polarity = -1)', () => {
  assert.equal(normalizeByPolarity(5, -1), 1);
  assert.equal(normalizeByPolarity(4, -1), 2);
  assert.equal(normalizeByPolarity(3, -1), 3);
  assert.equal(normalizeByPolarity(2, -1), 4);
  assert.equal(normalizeByPolarity(1, -1), 5);
  assert.equal(normalizeByPolarity(5, 1), 5);
});

test('Criterio 2: Detección de tensión latente (Needs=5, Usual=1, Stress_rep=2 -> gap=4, stress_index=3.2, ALTO)', () => {
  const res = computeDimensionMetrics('Estructura_y_Normativa', [
    { usual: 1, needs: 5, stress: 2, interest: 3, weight: 1.0 }
  ]);
  assert.equal(res.gap_score, 4.0);
  assert.equal(res.stress_latent, 5.0);
  assert.equal(res.stress_index, 3.2);
  assert.equal(res.risk_level, 'ALTO');
  assert.equal(res.dynamic_code, 'DEMANDA_ALTA');
});

test('Criterio 3: Alineación vocacional penalizada cuando U=5 e I=1 vs U=4 e I=4', () => {
  const misaligned = computeDimensionMetrics('Autonomia_e_Iniciativa', [
    { usual: 5, needs: 3, stress: 2, interest: 1, weight: 1.0 }
  ]);
  const aligned = computeDimensionMetrics('Autonomia_e_Iniciativa', [
    { usual: 4, needs: 4, stress: 2, interest: 4, weight: 1.0 }
  ]);
  assert.equal(misaligned.alignment_index, 2.0);
  assert.equal(aligned.alignment_index, 4.0);
  assert.ok(misaligned.alignment_index < aligned.alignment_index);
  assert.equal(misaligned.burnout_risk, true);
});

test('Criterio 4: Validación de integridad (reactivos faltantes o valores fuera de 1..5)', () => {
  assert.throws(() => normalizeByPolarity(0, 1), RangeError);
  assert.throws(() => normalizeByPolarity(6, 1), RangeError);
  assert.throws(() => normalizeByPolarity(Number.NaN, 1), RangeError);
  assert.throws(() => normalizeByPolarity(null, 1), RangeError);

  const partial = { EST_01: { usual: 3, needs: 3, stress: 3, interest: 3 } };
  assert.throws(() => scoreBipe(partial), /Falta respuesta/);
});

test('Criterio 5: Calificación completa de los 12 reactivos semilla con inversión de polaridad', () => {
  const answers = {};
  for (const item of BIPE_ITEMS) {
    if (item.dimension === 'Estructura_y_Normativa') {
      const target = item.polarity === 1 ? 5 : 1;
      const low = item.polarity === 1 ? 1 : 5;
      answers[item.id] = { usual: low, needs: target, stress: item.polarity === 1 ? 2 : 4, interest: 3 };
    } else {
      answers[item.id] = { usual: 3, needs: 3, stress: 2, interest: 4 };
    }
  }

  const report = scoreBipe(answers);
  assert.equal(report.dimensions.length, 4);
  assert.equal(report.byDimension.Estructura_y_Normativa.usual_score, 1.0);
  assert.equal(report.byDimension.Estructura_y_Normativa.needs_score, 5.0);
  assert.equal(report.byDimension.Estructura_y_Normativa.gap_score, 4.0);
  assert.equal(report.byDimension.Estructura_y_Normativa.stress_index, 3.2);
  assert.equal(report.byDimension.Estructura_y_Normativa.risk_level, 'ALTO');
  assert.equal(report.globalSummary.globalRisk, 'ALTO');
});
