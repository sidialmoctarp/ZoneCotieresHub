// src/pages/DashboardOverview.jsx
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Activity, Thermometer, Waves, MapPin, Loader2 } from 'lucide-react';
import { KpiCard, AlertCard } from '../components/dashboard/KpiCard';
import MapPanel from '../components/map/MapPanel';
import { dataService } from '../services/dataService';

const DashboardOverview = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();
  const [data, setData] = useState({ sites: [], alerts: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [sitesRes, alertsRes] = await Promise.all([
          dataService.getCoastalSites(),
          dataService.getAlerts()
        ]);
        setData({ sites: sitesRes, alerts: alertsRes });
      } catch (error) {
        console.error("Failed to load dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--primary-color)' }}>
        <Loader2 size={48} className="spin" style={{ animation: 'spin 2s linear infinite' }} />
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : activeCountry ? activeCountry.name_fr : 'Vue Globale';
  
  // Filter alerts for the map based on context
  const filteredAlerts = globalContext.siteId 
    ? data.alerts.filter(a => a.site_id === globalContext.siteId)
    : globalContext.countryId 
      ? data.alerts.filter(a => {
          const site = data.sites.find(s => s.id === a.site_id);
          return site && site.country_id === globalContext.countryId;
        })
      : data.alerts;
  // Filter sites for the map based on context if a country is selected
  const filteredSites = globalContext.countryId 
    ? data.sites.filter(s => s.country_id === globalContext.countryId)
    : data.sites;
    
  // If a site is selected, highlight it
  const mapSites = globalContext.siteId 
    ? filteredSites.filter(s => s.id === globalContext.siteId)
    : filteredSites;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.dashboard')} — {contextLabel}</h2>
          <p className="page-subtitle">Aperçu global de l'état des zones côtières ({contextLabel})</p>
        </div>
      </div>

      <div className="grid-cols-4" style={{ marginBottom: '2rem' }}>
        <KpiCard title={t('kpi.sites')} value={mapSites.length.toString()} icon={MapPin} trend={0} trendType="good-up" />
        <KpiCard title={t('kpi.activeAlerts')} value={filteredAlerts.length.toString()} icon={Activity} trend={15} trendType="bad-up" />
        <KpiCard title={t('kpi.avgTemp')} value="26.4°C" icon={Thermometer} trend={2.1} trendType="bad-up" />
        <KpiCard title={t('kpi.seaLevelRise')} value="3.4" icon={Waves} trend={0.5} trendType="bad-up" />
      </div>

      <div className="grid-cols-3">
        <div style={{ gridColumn: 'span 2' }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '1.1rem' }}>Carte Interactive de Surveillance</h3>
            </div>
            <MapPanel sites={mapSites} height="500px" />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border-color)', borderRadius: '12px 12px 0 0', marginBottom: '-1rem', zIndex: 1 }}>
            <h3 style={{ fontSize: '1.1rem' }}>Alertes Récentes</h3>
          </div>
          <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '0 0 12px 12px', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, overflowY: 'auto' }}>
            {filteredAlerts.slice(0, 50).map(alert => (
              <AlertCard 
                key={alert.id}
                title={alert.title}
                message={alert.message}
                severity={alert.severity}
                date={alert.created_at}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
