// src/pages/ClimateConsole.jsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { climateRecords } from '../data/mockData';
import { LineChartPanel, BarChartPanel } from '../components/charts/ChartPanels';
import { Thermometer, CloudRain, AlertTriangle } from 'lucide-react';
import { KpiCard } from '../components/dashboard/KpiCard';

const ClimateConsole = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();
  const selectedSite = globalContext.siteId || 202; // Default to Dakar

  let siteData = climateRecords.filter(r => r.site_id === selectedSite);
  
  // If no mock data exists for this specific site, generate deterministic realistic data
  if (siteData.length === 0) {
    const fallbackTemplate = climateRecords.length > 0 
      ? climateRecords.filter(r => r.site_id === 103) // old fallback
      : [
          { date: "2023-01", temperature: 22.5, precipitation: 0, anomaly: 0.5 },
          { date: "2023-02", temperature: 24.1, precipitation: 0, anomaly: 0.8 },
          { date: "2023-03", temperature: 25.5, precipitation: 1, anomaly: 1.1 },
          { date: "2023-04", temperature: 27.2, precipitation: 0, anomaly: 1.5 },
          { date: "2023-05", temperature: 28.5, precipitation: 5, anomaly: 1.3 },
          { date: "2023-06", temperature: 30.1, precipitation: 20, anomaly: 1.8 }
        ];
        
    const tempModifier = (selectedSite % 7) * 0.4 - 1; // varies roughly between -1 and +1.4
    const precipModifier = (selectedSite % 5) * 5; 

    siteData = fallbackTemplate.map(r => ({
      ...r,
      temperature: Number((r.temperature + tempModifier).toFixed(1)),
      precipitation: r.precipitation + precipModifier,
      anomaly: Number((r.anomaly + tempModifier * 0.2).toFixed(2))
    }));
  }
  
  const labels = siteData.map(r => r.date);
  const tempDataset = {
    label: 'Température (°C)',
    data: siteData.map(r => r.temperature),
    borderColor: 'rgb(239, 68, 68)',
    backgroundColor: 'rgba(239, 68, 68, 0.5)',
    tension: 0.3
  };

  const precipDataset = {
    label: 'Précipitations (mm)',
    data: siteData.map(r => r.precipitation),
    backgroundColor: 'rgba(56, 189, 248, 0.8)',
  };

  const anomalyDataset = {
    label: 'Anomalie Climatique',
    data: siteData.map(r => r.anomaly),
    borderColor: 'rgb(245, 158, 11)',
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    fill: true,
    tension: 0.4
  };

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : 'Vue Globale';

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.climate')} — {contextLabel}</h2>
          <p className="page-subtitle">Tendances météorologiques et anomalies climatiques côtières pour {contextLabel}</p>
        </div>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        <KpiCard title="Température Max" value="30.1°C" icon={Thermometer} trend={1.2} trendType="bad-up" />
        <KpiCard title="Précipitations Cumulées" value="26 mm" icon={CloudRain} />
        <KpiCard title="Anomalie Moyenne" value="+1.03°C" icon={AlertTriangle} trend={0.2} trendType="bad-up" />
      </div>

      <div className="grid-cols-2">
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Évolution des Températures</h3>
          <LineChartPanel labels={labels} datasets={[tempDataset]} height="350px" />
        </div>
        
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Précipitations Mensuelles</h3>
          <BarChartPanel labels={labels} datasets={[precipDataset]} height="350px" />
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Anomalies Climatiques (Écart par rapport à la moyenne historique)</h3>
          <LineChartPanel labels={labels} datasets={[anomalyDataset]} height="300px" />
        </div>
      </div>
    </div>
  );
};

export default ClimateConsole;
