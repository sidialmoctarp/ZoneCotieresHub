// src/pages/WaterLevelConsole.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { waterLevels } from '../data/mockData';
import { LineChartPanel, BarChartPanel } from '../components/charts/ChartPanels';
import { Waves, ArrowUpToLine, ShieldAlert } from 'lucide-react';
import { KpiCard } from '../components/dashboard/KpiCard';

const WaterLevelConsole = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();

  const labels = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"];
  const seaLevelData = {
    label: 'Niveau de la mer mesuré (m)',
    data: [1.1, 1.2, 1.6, 1.3, 1.1, 1.4],
    borderColor: 'rgb(59, 130, 246)',
    backgroundColor: 'rgba(59, 130, 246, 0.5)',
    tension: 0.4
  };
  
  const tideData = {
    label: 'Marée Prédite (m)',
    data: [1.0, 1.1, 1.4, 1.2, 1.0, 1.3],
    borderColor: 'rgb(148, 163, 184)',
    borderDash: [5, 5],
    tension: 0.4
  };

  const surgeData = {
    label: 'Surcote (m)',
    data: [0.1, 0.1, 0.2, 0.1, 0.1, 0.1],
    backgroundColor: 'rgba(245, 158, 11, 0.8)',
  };

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : 'Vue Globale';
  const siteName = activeSite ? activeSite.name : 'Tous les sites';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.waterLevel')} — {contextLabel}</h2>
          <p className="page-subtitle">Suivi du niveau marin, des marées et risques de submersion pour {contextLabel}</p>
        </div>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        <KpiCard title="Niveau Marin Actuel" value="1.4m" icon={Waves} trend={5.2} trendType="bad-up" />
        <KpiCard title="Surcote Maximale" value="0.2m" icon={ArrowUpToLine} trend={1.1} trendType="bad-up" />
        <div className="card kpi-card" style={{ borderLeft: '4px solid var(--danger-color)' }}>
          <div className="kpi-header">
            <span>Alerte Submersion</span>
            <ShieldAlert size={18} style={{ color: 'var(--danger-color)' }} />
          </div>
          <div className="kpi-value" style={{ color: 'var(--danger-color)' }}>Élevé</div>
          <div className="kpi-trend" style={{ color: 'var(--text-secondary)' }}>
            Seuil critique à 1.5m
          </div>
        </div>
      </div>

      <div className="grid-cols-2">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'space-between' }}>
            <span>Observation vs Prédiction de Marée ({siteName})</span>
            <span className="badge badge-high">Risque: High</span>
          </h3>
          <LineChartPanel labels={labels} datasets={[seaLevelData, tideData]} height="400px" />
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Surcote (Storm Surge) due aux conditions météorologiques</h3>
          <BarChartPanel labels={labels} datasets={[surgeData]} height="250px" />
        </div>
      </div>
    </div>
  );
};

export default WaterLevelConsole;
