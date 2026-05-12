// src/pages/SatelliteMap.jsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Layers, Globe } from 'lucide-react';
import MapPanel from '../components/map/MapPanel';
import { coastalSites } from '../data/mockData';

const SatelliteMap = ({ globalContext, activeCountry, activeSite }) => {
  const { t } = useTranslation();
  const [activeLayer, setActiveLayer] = useState('osm');
  const [apiKey, setApiKey] = useState('');
  const [isApiActive, setIsApiActive] = useState(false);

  const contextLabel = activeSite && activeCountry ? `${activeSite.name}, ${activeCountry.name_fr}` : 'Vue Globale';
  
  // Filter sites for the map based on context if a country is selected
  const filteredSites = globalContext.countryId 
    ? coastalSites.filter(s => s.country_id === globalContext.countryId)
    : coastalSites;
    
  // If a site is selected, highlight it
  const mapSites = globalContext.siteId 
    ? filteredSites.filter(s => s.id === globalContext.siteId)
    : filteredSites;

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t('nav.satellite')} — {contextLabel}</h2>
          <p className="page-subtitle">Visualisation des couches satellitaires (NDVI, NDWI, Érosion) pour {contextLabel}</p>
        </div>
      </div>

      <div className="grid-cols-4">
        <div className="card" style={{ gridColumn: 'span 1', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <div style={{ padding: '1rem', background: isApiActive ? 'var(--success-color)' : 'var(--bg-tertiary)', borderRadius: '8px', color: isApiActive ? 'white' : 'var(--text-primary)', marginBottom: '1rem' }}>
            <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem' }}>Configuration Backend</h4>
            {!isApiActive ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  Activez l'API backend pour débloquer les tuiles NDVI/NDWI avancées.
                </p>
                <button 
                  className="btn btn-primary" 
                  onClick={() => {
                    setApiKey('GEE_TOKEN_V1_7942-XDK');
                    setIsApiActive(true);
                  }} 
                  style={{ width: '100%', padding: '0.4rem', fontSize: '0.8rem' }}
                >
                  Collecter et Activer la Clé API
                </button>
              </div>
            ) : (
              <div style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', background: 'white', borderRadius: '50%' }}></div>
                Clé API Validée ({apiKey}). Simulation Active.
              </div>
            )}
          </div>

          <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={20} /> Couches Disponibles
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'osm'} onChange={() => setActiveLayer('osm')} />
              <span>Standard (OSM)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'satellite'} onChange={() => setActiveLayer('satellite')} disabled={!isApiActive} />
              <span style={{ opacity: isApiActive ? 1 : 0.5 }}>Satellite Haute Résolution</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'ndvi'} onChange={() => setActiveLayer('ndvi')} disabled={!isApiActive} />
              <span style={{ opacity: isApiActive ? 1 : 0.5 }}>Indice de Végétation (NDVI)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'ndwi'} onChange={() => setActiveLayer('ndwi')} disabled={!isApiActive} />
              <span style={{ opacity: isApiActive ? 1 : 0.5 }}>Indice d'Eau (NDWI)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'erosion'} onChange={() => setActiveLayer('erosion')} disabled={!isApiActive} />
              <span style={{ opacity: isApiActive ? 1 : 0.5 }}>Risque d'Érosion</span>
            </label>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <p><strong>Note:</strong> Activez l'API backend pour débloquer les tuiles NDVI/NDWI avancées.</p>
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 3', padding: 0, overflow: 'hidden', position: 'relative' }}>
          {!isApiActive && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(239, 68, 68, 0.9)', color: 'white', padding: '0.5rem', textAlign: 'center', zIndex: 1000 }}>
              Mode restreint : Les couches satellitaires spécifiques nécessitent une clé API backend.
            </div>
          )}
          {isApiActive && activeLayer !== 'osm' && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(16, 185, 129, 0.9)', color: 'white', padding: '0.5rem', textAlign: 'center', zIndex: 1000 }}>
              Simulation en direct : Rendu de la couche {activeLayer.toUpperCase()} via le backend.
            </div>
          )}
          <MapPanel sites={mapSites} height="600px" />
        </div>
      </div>
    </div>
  );
};

export default SatelliteMap;
