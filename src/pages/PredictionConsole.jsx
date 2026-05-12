// src/pages/PredictionConsole.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { BrainCircuit, TrendingUp, Waves, Target } from 'lucide-react';
import { LineChartPanel } from '../components/charts/ChartPanels';
import { KpiCard } from '../components/dashboard/KpiCard';

const PredictionConsole = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();

  const labels = ["2023", "2025", "2030", "2040", "2050"];
  const seaLevelPrediction = {
    label: 'Élévation Prévue du Niveau de la Mer (cm)',
    data: [0, 5, 18, 35, 60],
    borderColor: 'rgb(239, 68, 68)',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    fill: true,
    tension: 0.4
  };

  const shorelineRetreat = {
    label: 'Recul du Trait de Côte (m)',
    data: [0, 15, 35, 70, 120],
    borderColor: 'rgb(245, 158, 11)',
    borderDash: [5, 5],
    tension: 0.4
  };

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : 'Vue Globale';
  const siteName = activeSite ? activeSite.name : 'Zones Côtières';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.predictions')} — {contextLabel}</h2>
          <p className="page-subtitle">Modélisation prédictive des risques côtiers (Horizons 5, 10, 20 ans) pour {contextLabel}</p>
        </div>
      </div>

      <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
        <KpiCard title="Horizon" value="2050" icon={Target} />
        <KpiCard title="Confiance du Modèle" value="85%" icon={BrainCircuit} trend={2} trendType="good-up" />
        <KpiCard title="Recul Max Estimé" value="120m" icon={TrendingUp} trend={15} trendType="bad-up" />
        <div className="card kpi-card" style={{ borderLeft: '4px solid var(--danger-color)' }}>
          <div className="kpi-header">
            <span>Risque Submersion 2050</span>
            <Waves size={18} style={{ color: 'var(--danger-color)' }} />
          </div>
          <div className="kpi-value" style={{ color: 'var(--danger-color)' }}>Critique</div>
          <div className="kpi-trend" style={{ color: 'var(--text-secondary)' }}>
            Concerne : {siteName}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Modèle de Prévision : Élévation et Érosion</h3>
        <LineChartPanel labels={labels} datasets={[seaLevelPrediction, shorelineRetreat]} height="400px" />
      </div>
    </div>
  );
};

export default PredictionConsole;
