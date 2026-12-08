import React from 'react';
import { CheckCircle2, Download, RefreshCw, AlertTriangle, UploadCloud, RotateCcw } from 'lucide-react';
import { downloadSampleJson } from '../utils/collector';

export default function BipeDemoComplete({
  payload,
  syncStatus,
  syncMessage,
  onRetrySync,
  onRestart
}) {
  const isSending = syncStatus === 'sending';
  const isSent = syncStatus === 'sent';
  const isError = syncStatus === 'error';

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '640px', paddingTop: '3rem', paddingBottom: '3rem', textAlign: 'center' }}>
      <div className="glass-card" style={{ padding: '2.5rem 2rem' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #10b981, #059669)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.3rem',
          boxShadow: '0 10px 25px rgba(16, 185, 129, 0.35)'
        }}>
          <CheckCircle2 size={40} color="#fff" />
        </div>

        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
          ¡Evaluación BIPE Completada!
        </h2>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', marginBottom: '1.5rem' }}>
          Muchas gracias, <strong style={{ color: '#fff' }}>{payload?.participant?.alias}</strong>. Tus 48 respuestas han sido procesadas correctamente.
        </p>

        {/* Sync status box */}
        <div style={{
          padding: '1rem 1.15rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.5rem',
          textAlign: 'left',
          background: isSent
            ? 'rgba(16, 185, 129, 0.12)'
            : isError
              ? 'rgba(239, 68, 68, 0.12)'
              : 'rgba(245, 158, 11, 0.12)',
          border: `1px solid ${
            isSent
              ? 'rgba(16, 185, 129, 0.35)'
              : isError
                ? 'rgba(239, 68, 68, 0.35)'
                : 'rgba(245, 158, 11, 0.35)'
          }`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem', color: '#fff', marginBottom: '0.25rem' }}>
            {isSending && <RefreshCw size={16} />}
            {isSent && <UploadCloud size={16} color="#6ee7b7" />}
            {!isSending && !isSent && <AlertTriangle size={16} color={isError ? '#fca5a5' : '#fde047'} />}
            <span>
              {isSending && 'Enviando muestra a Google Sheets...'}
              {isSent && 'Muestra registrada en Google Sheets'}
              {isError && 'No se pudo enviar automáticamente a Google Sheets'}
              {syncStatus === 'unconfigured' && 'Modo respaldo local (Google Sheets aún sin configurar)'}
            </span>
          </div>
          <p style={{ fontSize: '0.83rem', color: '#d1d5db' }}>
            {syncMessage || (
              syncStatus === 'unconfigured'
                ? 'Descarga el archivo JSON de respaldo y compártelo con el investigador.'
                : ''
            )}
          </p>

          {isError && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onRetrySync} style={{ marginTop: '0.75rem' }}>
              <RefreshCw size={14} /> Reintentar envío a Google Sheets
            </button>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => downloadSampleJson(payload)}
          >
            <Download size={18} />
            <span>Descargar Respaldo de Respuestas (.json)</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: '100%' }}
            onClick={onRestart}
          >
            <RotateCcw size={16} />
            <span>Aplicar Nueva Muestra</span>
          </button>
        </div>
      </div>
    </div>
  );
}
