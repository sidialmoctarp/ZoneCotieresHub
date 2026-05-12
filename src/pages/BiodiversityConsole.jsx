// src/pages/BiodiversityConsole.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { biodiversityIndicators } from '../data/mockData';
import { LineChartPanel, BarChartPanel } from '../components/charts/ChartPanels';
import { Leaf, Trees, Activity } from 'lucide-react';
import { KpiCard } from '../components/dashboard/KpiCard';

const BiodiversityConsole = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();

  const labels = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct"];
  const ndviData = {
    label: 'Indice NDVI Moyen (Végétation)',
    data: [0.65, 0.64, 0.62, 0.58, 0.55, 0.50, 0.52, 0.55, 0.58, 0.55],
    borderColor: 'rgb(16, 185, 129)',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    fill: true,
    tension: 0.4
  };

  const bioScoreData = {
    label: 'Score de Biodiversité Globale',
    data: [75, 74, 72, 70, 68, 65, 66, 68, 70, 68],
    backgroundColor: 'rgba(13, 148, 136, 0.8)',
  };

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : 'Vue Globale';
  const siteName = activeSite ? activeSite.name : 'Tous les sites';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.biodiversity')} — {contextLabel}</h2>
          <p className="page-subtitle">Surveillance de la santé des écosystèmes, mangroves et récifs pour {contextLabel}</p>
        </div>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        <KpiCard title="Indice NDVI (Santé Végétale)" value="0.55" icon={Leaf} trend={-15} trendType="good-up" />
        <KpiCard title="Score Biodiversité" value="68/100" icon={Activity} trend={-9} trendType="good-up" />
        <div className="card kpi-card" style={{ borderLeft: '4px solid var(--warning-color)' }}>
          <div className="kpi-header">
            <span>État des Mangroves</span>
            <Trees size={18} style={{ color: 'var(--warning-color)' }} />
          </div>
          <div className="kpi-value" style={{ color: 'var(--warning-color)' }}>À Surveiller</div>
          <div className="kpi-trend" style={{ color: 'var(--text-secondary)' }}>
            Dégradation légère observée
          </div>
        </div>
      </div>

      <div className="grid-cols-2">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Évolution de l'Indice Végétatif NDVI (Analyse Satellitaire - {siteName})</h3>
          <LineChartPanel labels={labels} datasets={[ndviData]} height="350px" />
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Score de Biodiversité Estimé ({siteName} vs Moyenne Régionale)</h3>
          <BarChartPanel labels={labels} datasets={[bioScoreData, {
             label: 'Moyenne Régionale',
             data: [55, 54, 52, 50, 48, 45, 46, 48, 50, 55],
             backgroundColor: 'rgba(239, 68, 68, 0.8)'
          }]} height="300px" />
        </div>
      </div>
    </div>
  );
};

export default BiodiversityConsole;
