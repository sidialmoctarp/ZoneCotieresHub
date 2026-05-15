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
              <input type="radio" name="layer" checked={activeLayer === 'satellite'} onChange={() => setActiveLayer('satellite')} />
              <span>Satellite Haute Résolution</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'ndvi'} onChange={() => setActiveLayer('ndvi')} />
              <span>Indice de Végétation (NDVI)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'ndwi'} onChange={() => setActiveLayer('ndwi')} />
              <span>Indice d'Eau (NDWI)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input type="radio" name="layer" checked={activeLayer === 'erosion'} onChange={() => setActiveLayer('erosion')} />
              <span>Risque d'Érosion</span>
            </label>
          </div>

          {activeLayer === 'ndvi' && (
            <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Légende NDVI</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#15803d', display: 'inline-block', borderRadius: '3px'}}></span> Végétation Dense (Saine)</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#22c55e', display: 'inline-block', borderRadius: '3px'}}></span> Végétation Saine</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#eab308', display: 'inline-block', borderRadius: '3px'}}></span> Végétation Clairsemée</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#f97316', display: 'inline-block', borderRadius: '3px'}}></span> Végétation Stressée</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><span style={{width:'15px', height:'15px', background:'#ef4444', display: 'inline-block', borderRadius: '3px'}}></span> Sols Nus / Sans végétation</div>
            </div>
          )}
          
          {activeLayer === 'ndwi' && (
            <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Légende NDWI</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#1e3a8a', display: 'inline-block', borderRadius: '3px'}}></span> Eau Profonde</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#3b82f6', display: 'inline-block', borderRadius: '3px'}}></span> Masse d'eau</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#7dd3fc', display: 'inline-block', borderRadius: '3px'}}></span> Eau Peu Profonde / Marécage</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><span style={{width:'15px', height:'15px', background:'#e2e8f0', display: 'inline-block', borderRadius: '3px'}}></span> Sols Secs / Terres</div>
            </div>
          )}

          {activeLayer === 'erosion' && (
            <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '8px' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Légende Risque Érosion</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#b91c1c', display: 'inline-block', borderRadius: '3px'}}></span> Érosion Sévère (jusqu'à 20cm)</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#f87171', display: 'inline-block', borderRadius: '3px'}}></span> Érosion Modérée</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#fef08a', display: 'inline-block', borderRadius: '3px'}}></span> Stable</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', marginBottom: '0.3rem' }}><span style={{width:'15px', height:'15px', background:'#4ade80', display: 'inline-block', borderRadius: '3px'}}></span> Dépôt Modéré</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}><span style={{width:'15px', height:'15px', background:'#166534', display: 'inline-block', borderRadius: '3px'}}></span> Dépôt Important (jusqu'à 10cm)</div>
            </div>
          )}

          <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <p><strong>Note:</strong> Activez l'API backend pour débloquer les tuiles NDVI/NDWI avancées.</p>
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 3', padding: 0, overflow: 'hidden', position: 'relative' }}>
          {activeLayer !== 'osm' && (
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, background: 'rgba(16, 185, 129, 0.9)', color: 'white', padding: '0.5rem', textAlign: 'center', zIndex: 1000 }}>
              Simulation : Rendu de la couche {activeLayer.toUpperCase()}.
            </div>
          )}
          <MapPanel 
            sites={mapSites} 
            height="600px" 
            activeLayer={activeLayer}
            activeSite={activeSite}
            activeCountry={activeCountry}
          />
        </div>
      </div>
    </div>
  );
};

export default SatelliteMap;
