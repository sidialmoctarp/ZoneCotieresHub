// src/pages/EcosystemConsole.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { BarChartPanel } from '../components/charts/ChartPanels';
import { DollarSign, Shield, Fish } from 'lucide-react';
import { KpiCard } from '../components/dashboard/KpiCard';

const EcosystemConsole = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();

  const labels = ["Protection Côtière", "Stockage Carbone", "Support Pêche", "Tourisme", "Soutien Biodiversité"];
  const valueData = {
    label: 'Valeur Économique Estimée (Millions CFA)',
    data: [1500, 800, 3000, 1200, 500],
    backgroundColor: [
      'rgba(59, 130, 246, 0.8)', // Blue
      'rgba(16, 185, 129, 0.8)', // Green
      'rgba(245, 158, 11, 0.8)', // Yellow
      'rgba(139, 92, 246, 0.8)', // Purple
      'rgba(236, 72, 153, 0.8)'  // Pink
    ],
  };

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : 'Vue Globale';
  const siteName = activeSite ? activeSite.name : 'Tous les sites';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.ecosystem')} — {contextLabel}</h2>
          <p className="page-subtitle">Évaluation économique et écologique des services rendus par les écosystèmes littoraux pour {contextLabel}</p>
        </div>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        <KpiCard title="Valeur Totale Estimée" value="7.0M CFA" icon={DollarSign} trend={2.5} trendType="good-up" />
        <KpiCard title="Indice de Protection" value="Élevé" icon={Shield} />
        <KpiCard title="Indice de Pêche" value="Modéré" icon={Fish} trend={-5} trendType="good-up" />
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Répartition de la Valeur des Services Écosystémiques</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Basé sur le modèle de transfert de valeurs pour la région de {siteName}.
        </p>
        <BarChartPanel labels={labels} datasets={[valueData]} height="450px" />
      </div>
    </div>
  );
};

export default EcosystemConsole;
