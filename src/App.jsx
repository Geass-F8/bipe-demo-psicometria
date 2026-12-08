import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import BipeDemoIntro from './components/BipeDemoIntro';
import BipeTestRunner from './components/BipeTestRunner';
import BipeDemoComplete from './components/BipeDemoComplete';
import { scoreBipe } from './utils/scoringBipe';
import {
  buildSamplePayload,
  submitSampleToGoogleSheets,
  resolveWebhookUrl
} from './utils/collector';

const createSessionId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `bipe-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
};

export default function App() {
  const [step, setStep] = useState('intro'); // 'intro' | 'runner' | 'complete'
  const [sessionId, setSessionId] = useState(() => createSessionId());
  const [participant, setParticipant] = useState(null);
  const [completedPayload, setCompletedPayload] = useState(null);
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured'
  const [syncMessage, setSyncMessage] = useState('');

  // Asegura lectura/cacheo del ?webhook= si viene en la URL inicial
  resolveWebhookUrl();

  const handleStart = (formData) => {
    setParticipant(formData);
    setStep('runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sendPayload = async (payload) => {
    setSyncStatus('sending');
    setSyncMessage('');
    const result = await submitSampleToGoogleSheets(payload);
    setSyncStatus(result.status);
    setSyncMessage(result.message);
  };

  const handleComplete = async (answersMap, durationSeconds) => {
    const computed = scoreBipe(answersMap);
    const payload = buildSamplePayload({
      sessionId,
      participant,
      answers: answersMap,
      computed,
      durationSeconds
    });

    setCompletedPayload(payload);
    setStep('complete');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    await sendPayload(payload);
  };

  const handleRestart = () => {
    setSessionId(createSessionId());
    setParticipant(null);
    setCompletedPayload(null);
    setSyncStatus('idle');
    setSyncMessage('');
    setStep('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        borderBottom: '1px solid var(--border-glass)',
        background: 'rgba(11, 15, 25, 0.85)',
        backdropFilter: 'blur(12px)',
        padding: '0.85rem 1.5rem'
      }}>
        <div style={{ maxWidth: '920px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Compass size={22} color="#14b8a6" />
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, color: '#fff', fontSize: '1.05rem' }}>
              BIPE · Demo Piloto
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Modelo de Doble Perspectiva
          </span>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {step === 'intro' && <BipeDemoIntro onStart={handleStart} />}

        {step === 'runner' && participant && (
          <BipeTestRunner
            sessionId={sessionId}
            participant={participant}
            onComplete={handleComplete}
            onCancel={() => setStep('intro')}
          />
        )}

        {step === 'complete' && completedPayload && (
          <BipeDemoComplete
            payload={completedPayload}
            syncStatus={syncStatus}
            syncMessage={syncMessage}
            onRetrySync={() => sendPayload(completedPayload)}
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  );
}
