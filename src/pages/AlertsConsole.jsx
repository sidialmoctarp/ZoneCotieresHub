// src/pages/AlertsConsole.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { alerts, coastalSites } from '../data/mockData';
import { AlertCard } from '../components/dashboard/KpiCard';

const AlertsConsole = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();
  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : activeCountry ? activeCountry.name_fr : 'Vue Globale';

  // Filter alerts based on active country and site
  const filteredAlerts = globalContext.siteId 
    ? alerts.filter(a => a.site_id === globalContext.siteId) 
    : globalContext.countryId
      ? alerts.filter(a => {
          const site = coastalSites.find(s => s.id === a.site_id);
          return site && site.country_id === globalContext.countryId;
        })
      : alerts;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.alerts')} — {contextLabel}</h2>
          <p className="page-subtitle">Alertes et notifications pour {contextLabel}</p>
        </div>
      </div>
      <div className="grid-cols-2">
        {filteredAlerts.length > 0 ? filteredAlerts.map(alert => (
          <AlertCard 
            key={alert.id}
            title={alert.title}
            message={alert.message}
            severity={alert.severity}
            date={alert.created_at}
          />
        )) : (
          <div className="card" style={{ gridColumn: 'span 2', textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--success-color)', fontSize: '1.2rem', fontWeight: 'bold' }}>Aucune alerte active pour ce site.</p>
          </div>
        )}
      </div>
    </div>
  );
};
export default AlertsConsole;
