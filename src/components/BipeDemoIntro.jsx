import React, { useState } from 'react';
import { Compass, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { BIPE_VECTORS } from '../data/testsBipe';

export default function BipeDemoIntro({ onStart }) {
  const [form, setForm] = useState({
    alias: '',
    age: '',
    gender: 'No especificado',
    education: 'Licenciatura / Ingeniería',
    roleContext: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.alias.trim()) return;
    onStart({
      ...form,
      alias: form.alias.trim(),
      roleContext: form.roleContext.trim() || 'Participante Piloto'
    });
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      {/* Hero header */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem', borderColor: 'rgba(20, 184, 166, 0.35)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #14b8a6, #0d9488)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Compass size={26} color="#fff" />
            </div>
            <div>
              <span className="badge badge-success" style={{ marginBottom: '0.25rem' }}>Demo Digital · Estudio Piloto</span>
              <h1 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#fff', lineHeight: 1.2 }}>
                BIPE — Evaluación Conductual de Doble Perspectiva
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            <Clock size={16} color="#14b8a6" />
            <span>8 – 12 min · 12 reactivos</span>
          </div>
        </div>

        <p style={{ color: '#d1d5db', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
          Esta evaluación no tiene respuestas “correctas” o “incorrectas”. Cada reactivo mide simultáneamente cuatro perspectivas de tu experiencia cotidiana:
        </p>

        <div className="grid-cols-2">
          {BIPE_VECTORS.map((vec) => (
            <div
              key={vec.key}
              style={{
                padding: '0.9rem 1rem',
                borderRadius: 'var(--radius-sm)',
                background: vec.bg,
                border: `1px solid ${vec.border}`
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '22px',
                  height: '22px',
                  borderRadius: '5px',
                  background: vec.color,
                  color: '#fff',
                  fontSize: '0.72rem',
                  fontWeight: 800
                }}>
                  {vec.code}
                </span>
                <strong style={{ color: vec.color, fontSize: '0.92rem' }}>{vec.label}</strong>
              </div>
              <p style={{ fontSize: '0.82rem', color: '#e5e7eb', lineHeight: 1.4 }}>{vec.helper}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Registration Form */}
      <form className="glass-card" style={{ padding: '2rem' }} onSubmit={handleSubmit}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '0.4rem' }}>
          Datos del Participante
        </h2>
        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1.4rem' }}>
          Puedes usar tu nombre o un alias para fines del muestreo piloto.
        </p>

        <div className="grid-cols-2">
          <div className="form-group">
            <label className="form-label" htmlFor="bipe-alias">Nombre o Alias *</label>
            <input
              id="bipe-alias"
              type="text"
              className="form-input"
              placeholder="Ej. Participante 01 o Sofía M."
              value={form.alias}
              onChange={(e) => setForm({ ...form, alias: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="bipe-context">Área / Rol / Contexto</label>
            <input
              id="bipe-context"
              type="text"
              className="form-input"
              placeholder="Ej. Operaciones, Legal, Estudiante, TI"
              value={form.roleContext}
              onChange={(e) => setForm({ ...form, roleContext: e.target.value })}
            />
          </div>
        </div>

        <div className="grid-cols-2">
          <div className="form-group">
            <label className="form-label" htmlFor="bipe-age">Edad (opcional)</label>
            <input
              id="bipe-age"
              type="number"
              min="15"
              max="99"
              className="form-input"
              placeholder="Ej. 27"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="bipe-gender">Género (opcional)</label>
            <select
              id="bipe-gender"
              className="form-select"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
            >
              <option value="No especificado">Prefiero no decir</option>
              <option value="F">Femenino</option>
              <option value="M">Masculino</option>
              <option value="Otro">Otro</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="bipe-edu">Escolaridad</label>
          <select
            id="bipe-edu"
            className="form-select"
            value={form.education}
            onChange={(e) => setForm({ ...form, education: e.target.value })}
          >
            <option value="Secundaria">Secundaria</option>
            <option value="Preparatoria / Bachillerato">Preparatoria / Bachillerato</option>
            <option value="Técnico / Carrera Trunca">Técnico / Carrera Trunca</option>
            <option value="Licenciatura / Ingeniería">Licenciatura / Ingeniería</option>
            <option value="Posgrado">Posgrado (Maestría / Doctorado)</option>
          </select>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.85rem 1rem',
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(20, 184, 166, 0.1)',
          border: '1px solid rgba(20, 184, 166, 0.25)',
          fontSize: '0.83rem',
          color: '#99f6e4',
          marginBottom: '1.5rem'
        }}>
          <ShieldCheck size={18} style={{ flexShrink: 0 }} />
          <span>Tu avance se guarda automáticamente en este dispositivo para evitar pérdidas si recargas la página.</span>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          <span>Comenzar Cuestionario BIPE</span>
          <ArrowRight size={18} />
        </button>
      </form>
    </div>
  );
}
