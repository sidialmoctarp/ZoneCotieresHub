// src/pages/GeoSelector.jsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Navigation } from 'lucide-react';
import { countries, coastalSites } from '../data/mockData';
import MapPanel from '../components/map/MapPanel';

const GeoSelector = ({ globalContext, setGlobalContext, setCurrentView }) => {
  const { t, i18n } = useTranslation();

  const getCountryName = (country) => {
    if (i18n.language === 'ar') return country.name_ar;
    if (i18n.language === 'en') return country.name_en;
    return country.name_fr;
  };

  const filteredSites = globalContext.countryId 
    ? coastalSites.filter(s => s.country_id === parseInt(globalContext.countryId))
    : coastalSites;

  const currentSite = coastalSites.find(s => s.id === parseInt(globalContext.siteId));

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.geoSelector')}</h2>
          <p className="page-subtitle">Sélectionnez un pays ou un site pour centrer l'analyse</p>
        </div>
      </div>

      <div className="grid-cols-3">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>Filtres Géographiques</h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>{t('common.country')}</label>
              <div style={{ position: 'relative' }}>
                <select 
                  className="select-input"
                  value={globalContext.countryId}
                  onChange={(e) => {
                    const cid = e.target.value ? parseInt(e.target.value) : '';
                    setGlobalContext({ countryId: cid, siteId: '' });
                  }}
                >
                  <option value="">Tous les pays</option>
                  {countries.map(c => (
                    <option key={c.id} value={c.id}>{getCountryName(c)}</option>
                  ))}
                </select>
                <GlobeIcon />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>{t('common.site')}</label>
              <div style={{ position: 'relative' }}>
                <select 
                  className="select-input"
                  value={globalContext.siteId}
                  onChange={(e) => {
                    const sid = e.target.value ? parseInt(e.target.value) : '';
                    setGlobalContext(prev => ({ ...prev, siteId: sid }));
                  }}
                  disabled={!globalContext.countryId && filteredSites.length > 20}
                >
                  <option value="">Tous les sites</option>
                  {filteredSites.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.ecosystem_type || 'Littoral'})</option>
                  ))}
                </select>
                <MapPinIcon />
              </div>
            </div>
            
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '1.5rem', padding: '0.75rem', fontWeight: 'bold' }}
              onClick={() => setCurrentView('run')}
              disabled={!globalContext.siteId}
            >
              RUN : Lancer l'Analyse Spatiale
            </button>
          </div>

          {currentSite && (
            <div className="card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Navigation size={18} /> {currentSite.name}
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.8' }}>
                <li><strong>Type:</strong> {currentSite.site_type}</li>
                <li><strong>Écosystème:</strong> {currentSite.ecosystem_type}</li>
                <li><strong>Risque Global:</strong> <span className={`badge badge-${currentSite.risk_level.toLowerCase()}`}>{currentSite.risk_level}</span></li>
                <li><strong>Dernière Obs.:</strong> {currentSite.last_observation_date}</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {currentSite.description}
              </p>
            </div>
          )}
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <MapPanel sites={currentSite ? [currentSite] : filteredSites} height="600px" />
          </div>
        </div>
      </div>
    </div>
  );
};

// UI helpers
const GlobeIcon = () => <MapPin size={16} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />;
const MapPinIcon = () => <MapPin size={16} style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }} />;

export default GeoSelector;
