// src/components/map/MapPanel.jsx
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';

// Fix for default marker icon in react-leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const MapPanel = ({ sites, height = "400px" }) => {
  const { t } = useTranslation();
  
  // Default center around West Africa
  const defaultCenter = [12.0, -10.0];
  const defaultZoom = 4;

  return (
    <div className="map-container" style={{ height }}>
      <MapContainer center={defaultCenter} zoom={defaultZoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {sites && sites.map(site => (
          <Marker key={site.id} position={[site.latitude, site.longitude]}>
            <Popup>
              <strong>{site.name}</strong><br/>
              {t('common.risk')}: <span className={`badge badge-${site.risk_level.toLowerCase()}`}>{site.risk_level}</span><br/>
              {site.ecosystem_type}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapPanel;
