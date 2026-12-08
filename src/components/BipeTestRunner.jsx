import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { BIPE_ITEMS } from '../data/testsBipe';
import BipeQuestionCard from './BipeQuestionCard';

export default function BipeTestRunner({ sessionId, participant, onComplete, onCancel }) {
  const draftKey = `bipe_demo_draft_${sessionId}`;
  const hydratedRef = useRef(false);

  const [answers, setAnswers] = useState(() => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // Ignorar borrador inválido
    }
    return {};
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    hydratedRef.current = true;
    const interval = setInterval(() => {
      setTimerSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      if (Object.keys(answers).length > 0) {
        localStorage.setItem(draftKey, JSON.stringify(answers));
      }
    } catch (_) {
      // Ignorar errores de cuota
    }
  }, [answers, draftKey]);

  const totalItems = BIPE_ITEMS.length;
  const currentItem = BIPE_ITEMS[currentIndex];

  const isItemComplete = (item) => {
    const val = answers[item?.id];
    return Boolean(
      val &&
      val.usual !== undefined &&
      val.needs !== undefined &&
      val.stress !== undefined &&
      val.interest !== undefined
    );
  };

  const handleSelectVector = (itemId, vecKey, optVal) => {
    setAnswers((prev) => ({
      ...prev,
      [itemId]: {
        ...(prev[itemId] || {}),
        [vecKey]: optVal
      }
    }));
    setErrorMsg('');
  };

  const handleNext = () => {
    if (!isItemComplete(currentItem)) {
      setErrorMsg('Por favor responde las 4 perspectivas (Usual, Necesidad, Estrés e Interés) antes de continuar.');
      return;
    }
    if (currentIndex < totalItems - 1) {
      setCurrentIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setErrorMsg('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCancelClick = () => {
    const hasProgress = Object.values(answers).some(
      (val) => val && Object.values(val).some((v) => v !== undefined)
    );
    if (hasProgress && !window.confirm('Tienes respuestas registradas. ¿Seguro que deseas salir?')) {
      return;
    }
    onCancel();
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    const unansweredCount = BIPE_ITEMS.filter((it) => !isItemComplete(it)).length;
    if (unansweredCount > 0) {
      setErrorMsg(`Faltan perspectivas por responder en ${unansweredCount} reactivo(s). Completa el 100% para finalizar.`);
      return;
    }

    setIsSubmitting(true);
    try {
      await Promise.resolve(onComplete(answers, timerSeconds));
      try {
        localStorage.removeItem(draftKey);
      } catch (_) {}
    } catch (err) {
      setErrorMsg(err?.message || 'Error al procesar tus respuestas.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const allComplete = BIPE_ITEMS.every((it) => isItemComplete(it));
  const progressPercent = Math.round(((currentIndex + 1) / totalItems) * 100);
  const mins = Math.floor(timerSeconds / 60);
  const secs = timerSeconds % 60;
  const formattedTime = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '1.5rem', paddingBottom: '3rem' }}>
      <div className="glass-card" style={{ padding: '1.15rem 1.4rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleCancelClick} style={{ marginBottom: '0.4rem' }}>
            <ArrowLeft size={14} /> Salir del cuestionario
          </button>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>
            BIPE — Participante: <span style={{ color: '#14b8a6' }}>{participant.alias}</span>
          </h2>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.3rem' }}>
            <Clock size={13} /> Tiempo: <strong>{formattedTime}</strong>
          </div>
          <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#14b8a6' }}>
            Reactivo {currentIndex + 1} de {totalItems}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px', marginBottom: '1.5rem', overflow: 'hidden' }}>
        <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, #14b8a6, #6366f1)', transition: 'width 0.3s ease' }} />
      </div>

      <div className="glass-card" style={{ padding: '1.75rem 1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <span className="badge badge-primary">Reactivo #{currentIndex + 1}</span>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Avance: {progressPercent}%</span>
        </div>

        <h3 style={{ fontSize: '1.22rem', fontWeight: 700, color: '#fff', marginBottom: '1.1rem' }}>
          Reactivo {currentItem.id} — Evaluación Multivectorial
        </h3>

        <BipeQuestionCard
          item={currentItem}
          value={answers[currentItem.id] || {}}
          onChangeVector={(vecKey, optVal) => handleSelectVector(currentItem.id, vecKey, optVal)}
        />

        {errorMsg && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.4)',
            color: '#fca5a5',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.88rem',
            marginTop: '1.25rem'
          }}>
            <AlertCircle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.75rem', gap: '1rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            style={{ opacity: currentIndex === 0 ? 0.4 : 1 }}
          >
            <ArrowLeft size={16} /> Anterior
          </button>

          {currentIndex < totalItems - 1 ? (
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              <span>Siguiente</span> <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              disabled={isSubmitting || !allComplete}
              onClick={handleSubmit}
              style={{
                background: 'linear-gradient(135deg, #10b981, #059669)',
                opacity: (isSubmitting || !allComplete) ? 0.5 : 1,
                cursor: (isSubmitting || !allComplete) ? 'not-allowed' : 'pointer'
              }}
            >
              <span>{isSubmitting ? 'Enviando...' : 'Finalizar y Enviar'}</span> <CheckCircle2 size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
