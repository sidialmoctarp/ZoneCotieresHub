// src/pages/ReportingExport.jsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Download, FileSpreadsheet } from 'lucide-react';
import { countries, coastalSites } from '../data/mockData';
import { generateDocxReport, generateXlsxReport } from '../services/exportService';

const ReportingExport = ({ globalContext, activeCountry, activeSite }) => {
  const { t, i18n } = useTranslation();

  const countryName = activeCountry ? (i18n.language === 'ar' ? activeCountry.name_ar : i18n.language === 'en' ? activeCountry.name_en : activeCountry.name_fr) : 'Mauritanie';

  const handleExportDocx = () => {
    if(activeSite && countryName) {
      generateDocxReport(activeSite, countryName);
    }
  };

  const handleExportXlsx = () => {
    if(countryName) {
      generateXlsxReport(countryName);
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h2 className="page-title">{t('nav.export')}</h2>
          <p className="page-subtitle">Générez des rapports d'expertise personnalisés (Actuellement : {activeSite ? activeSite.name : 'Aucun site'}, {countryName})</p>
        </div>
      </div>

      <div className="grid-cols-3">
        {/* Preview Panel */}
        <div className="card" style={{ gridColumn: 'span 2', background: 'white', color: 'black', padding: '3rem 4rem', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ color: '#3b82f6', margin: 0, fontSize: '1.6rem' }}>Center of Urban Systems-UM6P</h2>
            <p style={{ margin: 0, fontSize: '1rem', color: '#475569' }}>GEOSPATIAL MONITORING AND COASTAL RESILIENCE UNIT</p>
          </div>
          
          <h1 style={{ textAlign: 'center', fontSize: '1.4rem', marginBottom: '2rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem' }}>
            RAPPORT D'EXPERTISE TECHNIQUE LITTORAL — {countryName.toUpperCase()}
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem', fontSize: '0.9rem' }}>
            <div><strong>Généré le :</strong> {new Date().toLocaleString()}</div>
            <div><strong>Coordonnées :</strong> {activeSite ? `${activeSite.latitude}, ${activeSite.longitude}` : ''}</div>
            <div><strong>Température Surface :</strong> 30.5°C</div>
            <div><strong>Humidité Rel. :</strong> 58%</div>
            <div><strong>Niveau Mer (MSL) :</strong> 3.5m</div>
            <div><strong>Indice NDVI :</strong> 0.68</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
            <section>
              <h3 style={{ color: '#3b82f6', fontSize: '1.1rem', marginBottom: '0.5rem' }}>1. Informations Géographiques & Cadre Régional</h3>
              <p>La zone d'étude de {countryName} se situe dans un contexte sédimentaire hautement vulnérable de la façade atlantique de l'Afrique de l'Ouest. En tant que pôle majeur de développement économique et démographique, cette bande littorale expose des enjeux socio-économiques critiques face à l'accélération de l'érosion côtière. La dynamique sédimentaire est principalement régie par des courants de dérive littorale puissants (direction dominante Nord-Sud), accentués par une houle atlantique persistante et des événements météorologiques extrêmes de plus en plus fréquents.</p>
              <p style={{ marginTop: '0.5rem' }}><strong>Topographie & Altimétrie :</strong> Le relief littoral est majoritairement bas (0-15m au-dessus du niveau moyen de la mer), caractérisé par de vastes zones de lagunes, d'estuaires et de dépressions arrière-dunaires. Cette topographie plane et cette très faible élévation rendent la zone particulièrement sensible à la submersion marine, notamment lors des épisodes de surcôte de tempête couplés aux marées d'équinoxe.</p>
            </section>

            <section>
              <h3 style={{ color: '#3b82f6', fontSize: '1.1rem', marginBottom: '0.5rem' }}>2. Facteurs Environnementaux & Dynamique Climatique</h3>
              <p><strong>Végétation & Occupation des Sols :</strong> L'analyse diachronique des indices biophysiques (NDVI variant historiquement de 0.82 à 0.68 actuellement) révèle une fragilisation prononcée du couvert végétal littoral, en particulier des ceintures de mangroves. Parallèlement, l'indice NDWI confirme une augmentation inquiétante de l'humidité de surface dans les zones de dépression arrière-littorale.</p>
              <p style={{ marginTop: '0.5rem' }}><strong>Biodiversité Côtière & Services Écosystémiques :</strong> Le gradient de biodiversité littorale montre un recul significatif des espèces endémiques, fortement impactées par le stress thermique et la modification de la salinité. La valeur économique des services écosystémiques est estimée en forte baisse.</p>
            </section>

            <section>
              <h3 style={{ color: '#3b82f6', fontSize: '1.1rem', marginBottom: '0.5rem' }}>3. Analyse des Facteurs Urbains & Pression Anthropique</h3>
              <p><strong>Morphologie Urbaine et Artificialisation :</strong> L'urbanisation dense et souvent non planifiée du front de mer a conduit à une imperméabilisation massive des sols. Cette altération empêche la recharge des nappes et favorise le ruissellement érosif.</p>
              <p style={{ marginTop: '0.5rem' }}><strong>Infrastructures Côtières et Ouvrages Durs :</strong> Les ouvrages de protection existants ont montré leurs limites structurelles. Le recul littoral moyen sur la zone étudiée est désormais estimé à 16.8 mètres sur la dernière décennie, menaçant directement les habitations.</p>
            </section>

            <section>
              <h3 style={{ color: '#3b82f6', fontSize: '1.1rem', marginBottom: '0.5rem' }}>4. Synthèse Multivariée des Paramètres Analyses</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem', fontSize: '0.85rem' }}>
                <thead>
                  <tr>
                    <th style={{ border: '1px solid #cbd5e1', padding: '4px' }}>Année</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '4px' }}>Tavg (°C)</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '4px' }}>Précip (mm)</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '4px' }}>Humid (%)</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '4px' }}>NDVI</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '4px' }}>Niveau (m)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ border: '1px solid #cbd5e1', padding: '4px' }}>2026</td><td style={{ border: '1px solid #cbd5e1', padding: '4px' }}>30.5</td><td style={{ border: '1px solid #cbd5e1', padding: '4px' }}>55</td><td style={{ border: '1px solid #cbd5e1', padding: '4px' }}>58</td><td style={{ border: '1px solid #cbd5e1', padding: '4px' }}>0.68</td><td style={{ border: '1px solid #cbd5e1', padding: '4px' }}>3.5</td></tr>
                  {/* Truncated for preview */}
                </tbody>
              </table>
            </section>

            <section>
              <h3 style={{ color: '#3b82f6', fontSize: '1.1rem', marginBottom: '0.5rem' }}>5. Recommandations et Mesures d'Urgence Détaillées</h3>
              <div style={{ marginLeft: '1rem' }}>
                <p><strong>1. RESTAURATION ÉCOLOGIQUE À GRANDE ÉCHELLE :</strong> Lancement immédiat d'un programme massif de re-végétalisation des zones estuariennes et lagunaires. Ciblage prioritaire des zones avec un NDVI &lt; 0.70.</p>
                <p style={{ marginTop: '0.5rem' }}><strong>2. PLANIFICATION URBAINE :</strong> Instauration immédiate d'une zone de 'recul stratégique' stricte d'au moins 100 mètres. Plan de relocalisation progressive (sur 10 à 15 ans) pour les infrastructures critiques.</p>
                <p style={{ marginTop: '0.5rem' }}><strong>3. MONITORING CONTINU :</strong> Déploiement d'un réseau dense de marégraphes autonomes connectés et couplage avec le système d'intelligence artificielle CUS-UM6P pour des alertes automatiques à 48 heures.</p>
                <p style={{ marginTop: '0.5rem' }}><strong>4. VALORISATION ÉCONOMIQUE :</strong> Mécanismes de paiements pour services environnementaux (PSE) et certification du carbone bleu stocké par ces écosystèmes.</p>
              </div>
            </section>

            <section style={{ textAlign: 'center', marginTop: '3rem', fontSize: '0.85rem', color: '#64748b' }}>
              <p>Rapport Certifié — Coastline Explorer Intelligence System</p>
              <p style={{ fontWeight: 'bold' }}>Signature Numérique Valide : Station {countryName.toUpperCase()} - UM6P</p>
            </section>
          </div>
        </div>

        {/* Action Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
            <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '50%' }}>
              <FileText size={32} style={{ color: 'var(--primary-color)' }} />
            </div>
            <h3 style={{ fontSize: '1.1rem' }}>Rapport Complet</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Format Microsoft Word incluant l'analyse géospatiale détaillée.</p>
            <button className="btn btn-primary" onClick={handleExportDocx} style={{ width: '100%' }}>
              <Download size={16} /> Exporter .docx
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
            <div style={{ padding: '1rem', background: 'var(--bg-tertiary)', borderRadius: '50%' }}>
              <FileSpreadsheet size={32} style={{ color: 'var(--success-color)' }} />
            </div>
            <h3 style={{ fontSize: '1.1rem' }}>Données Brutes</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Format Excel pour la synthèse multivariée des paramètres.</p>
            <button className="btn" style={{ background: 'var(--success-color)', color: 'white', width: '100%' }} onClick={handleExportXlsx}>
              <Download size={16} /> Exporter .xlsx
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportingExport;
