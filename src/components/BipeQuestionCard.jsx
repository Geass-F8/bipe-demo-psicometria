import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BIPE_DIMENSIONS, BIPE_VECTORS, BIPE_LIKERT_SCALE } from '../data/testsBipe';

export default function BipeQuestionCard({ item, value = {}, onChangeVector }) {
  const dimMeta = BIPE_DIMENSIONS[item.dimension] || { label: item.dimension, color: '#6366f1' };
  const answeredCount = BIPE_VECTORS.filter((v) => value[v.key] !== undefined).length;
  const firstScale = BIPE_LIKERT_SCALE[0];
  const lastScale = BIPE_LIKERT_SCALE[BIPE_LIKERT_SCALE.length - 1];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.5rem',
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(15, 23, 42, 0.55)',
        border: '1px solid var(--border-glass)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <span
            className="badge"
            style={{
              background: `${dimMeta.color}22`,
              color: dimMeta.color,
              border: `1px solid ${dimMeta.color}55`
            }}
          >
            {dimMeta.label}
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Evalúa las 4 perspectivas ({firstScale.label} = {firstScale.text} · {lastScale.label} = {lastScale.text})
          </span>
        </div>

        <span
          className={`badge ${answeredCount === 4 ? 'badge-success' : 'badge-warning'}`}
          style={{ fontSize: '0.74rem' }}
        >
          {answeredCount} / 4 perspectivas
        </span>
      </div>

      {BIPE_VECTORS.map((vec) => {
        const selectedVal = value[vec.key];
        const promptText = item[vec.promptKey];

        return (
          <div
            key={vec.key}
            style={{
              padding: '1.05rem 1.2rem',
              borderRadius: 'var(--radius-md)',
              background: selectedVal !== undefined ? vec.bg : 'rgba(15, 23, 42, 0.55)',
              border: `1px solid ${selectedVal !== undefined ? vec.border : 'var(--border-glass)'}`,
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '0.4rem',
              flexWrap: 'wrap'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '24px',
                  height: '24px',
                  borderRadius: '6px',
                  background: vec.color,
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: 800
                }}>
                  {vec.code}
                </span>
                <span style={{ fontWeight: 700, fontSize: '0.92rem', color: vec.color }}>
                  {vec.label}
                </span>
              </div>

              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {vec.helper}
              </span>
            </div>

            <p style={{
              fontSize: '1.02rem',
              fontWeight: 600,
              color: '#fff',
              lineHeight: 1.45,
              marginBottom: '0.8rem'
            }}>
              {promptText}
            </p>

            <div
              role="radiogroup"
              aria-label={`${vec.label}: ${promptText}`}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                gap: '0.45rem'
              }}
            >
              {BIPE_LIKERT_SCALE.map((opt) => {
                const isSelected = selectedVal === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onChangeVector(vec.key, opt.value)}
                    style={{
                      padding: '0.55rem 0.2rem',
                      minWidth: 0,
                      borderRadius: 'var(--radius-sm)',
                      border: isSelected ? `2px solid ${vec.color}` : '1px solid var(--border-glass)',
                      background: isSelected ? `${vec.color}33` : 'rgba(15, 23, 42, 0.7)',
                      color: isSelected ? '#fff' : 'var(--text-main)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.15rem',
                      transition: 'all 0.15s ease',
                      fontFamily: 'inherit'
                    }}
                  >
                    <span style={{
                      fontSize: '1.05rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}>
                      {opt.label}
                      {isSelected && <CheckCircle2 size={14} color={vec.color} />}
                    </span>
                    <span style={{
                      fontSize: '0.66rem',
                      color: isSelected ? '#e2e8f0' : 'var(--text-muted)',
                      textAlign: 'center',
                      lineHeight: 1.15,
                      minWidth: 0,
                      wordBreak: 'break-word'
                    }}>
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
