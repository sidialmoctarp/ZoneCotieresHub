// src/pages/RunConsole.jsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, CheckCircle, XCircle, Loader2 } from 'lucide-react';

const RunConsole = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();
  const [status, setStatus] = useState('waiting'); // waiting, running, completed, failed
  const [progress, setProgress] = useState(0);

  const startSimulation = () => {
    setStatus('running');
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus('completed');
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : 'Toutes les zones';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.run')} — {contextLabel}</h2>
          <p className="page-subtitle">Simulation et traitement des données satellitaires pour {contextLabel}</p>
        </div>
      </div>

      <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        {status === 'waiting' && <Play size={64} style={{ color: 'var(--primary-color)', margin: '0 auto 1rem' }} />}
        {status === 'running' && <Loader2 size={64} className="spin" style={{ color: 'var(--warning-color)', margin: '0 auto 1rem', animation: 'spin 2s linear infinite' }} />}
        {status === 'completed' && <CheckCircle size={64} style={{ color: 'var(--success-color)', margin: '0 auto 1rem' }} />}
        {status === 'failed' && <XCircle size={64} style={{ color: 'var(--danger-color)', margin: '0 auto 1rem' }} />}

        <h3 style={{ marginBottom: '2rem' }}>
          {status === 'waiting' && t('run.status.waiting')}
          {status === 'running' && t('run.status.running')}
          {status === 'completed' && t('run.status.completed')}
          {status === 'failed' && t('run.status.failed')}
        </h3>

        {status === 'running' && (
          <div style={{ width: '100%', maxWidth: '400px', background: 'var(--bg-tertiary)', borderRadius: '999px', height: '12px', margin: '0 auto 2rem', overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, background: 'var(--primary-color)', height: '100%', transition: 'width 0.3s' }}></div>
          </div>
        )}

        <button 
          className="btn btn-primary" 
          onClick={startSimulation}
          disabled={status === 'running' || !globalContext.siteId}
          style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}
        >
          Lancer l'Analyse pour {contextLabel}
        </button>
        <style>{`
          @keyframes spin { 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    </div>
  );
};

export default RunConsole;
