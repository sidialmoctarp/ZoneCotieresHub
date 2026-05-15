// src/components/map/MapPanel.jsx
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Rectangle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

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

const MapUpdater = ({ activeSite, activeCountry, sites }) => {
  const map = useMap();
  useEffect(() => {
    if (activeSite) {
      map.flyTo([activeSite.latitude, activeSite.longitude], 10, { animate: true, duration: 1.5 });
    } else if (activeCountry && sites.length > 0) {
      const avgLat = sites.reduce((sum, s) => sum + s.latitude, 0) / sites.length;
      const avgLng = sites.reduce((sum, s) => sum + s.longitude, 0) / sites.length;
      map.flyTo([avgLat, avgLng], 6, { animate: true, duration: 1.5 });
    } else {
      map.flyTo([12.0, -10.0], 4, { animate: true, duration: 1.5 });
    }
  }, [activeSite, activeCountry, map, sites]);
  return null;
};

const MapPanel = ({ sites, height = "400px", activeLayer = "osm", activeSite, activeCountry }) => {
  const { t } = useTranslation();
  
  // Default center around West Africa
  const defaultCenter = [12.0, -10.0];
  const defaultZoom = 4;

  const renderBaseLayer = () => {
    if (activeLayer === 'osm') {
      return (
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      );
    }
    return (
      <TileLayer
        attribution='&copy; <a href="https://www.esri.com/">Esri</a> &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
      />
    );
  };

  const renderOverlays = () => {
    if (activeLayer === 'osm' || activeLayer === 'satellite') return null;

    const overlays = [];
    const gridSize = 25; // 25x25 grid for pixelated raster effect
    const extent = 0.1; // degrees span (~11km)
    const step = extent / gridSize;

    sites.forEach(site => {
      for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
          const latMin = site.latitude - extent/2 + i * step;
          const latMax = latMin + step;
          const lngMin = site.longitude - extent/2 + j * step;
          const lngMax = lngMin + step;
          
          // Normalized coordinates (-1 to 1) relative to site center
          const nx = (i / gridSize) * 2 - 1;
          const ny = (j / gridSize) * 2 - 1;
          
          // Pseudo-random noise based on lat/lng to keep it consistent and organic
          const noise = Math.abs(Math.sin(latMin * 5000) * Math.cos(lngMin * 5000));
          const dist = Math.sqrt(nx*nx + ny*ny);
          
          let color = '#ffffff';
          let opacity = 0.6;
          
          if (activeLayer === 'ndvi') {
             // Dark Green to Red. Critical sites have less green.
             let val = site.risk_level === 'critical' ? (noise * 0.7 - dist * 0.2) : (noise * 0.6 + 0.4 - dist * 0.1);
             if (val > 0.7) color = '#15803d'; // Dark Green
             else if (val > 0.5) color = '#22c55e'; // Green
             else if (val > 0.3) color = '#eab308'; // Yellow
             else if (val > 0.1) color = '#f97316'; // Orange
             else color = '#ef4444'; // Red
             opacity = 0.55;
          } else if (activeLayer === 'ndwi') {
             // Simulate water bodies (rivers/coastline). Deep blue to Grey/White land.
             let val = Math.abs(nx + Math.sin(ny * 3) * 0.5) + noise * 0.2; 
             if (val < 0.25) color = '#1e3a8a'; // Deep Blue
             else if (val < 0.45) color = '#3b82f6'; // Blue
             else if (val < 0.65) color = '#7dd3fc'; // Light Blue
             else {
               color = '#e2e8f0'; // White/Grey land
               opacity = 0.4;
             }
          } else if (activeLayer === 'erosion') {
             // Heatmap of surface change (red to green)
             let baseRisk = site.risk_level === 'critical' ? 0.1 : (site.risk_level === 'high' ? 0.3 : 0.6);
             let val = noise * 0.5 + baseRisk + (1-dist)*0.1; 
             if (val > 0.8) color = '#166534'; // Dark Green (Deposition up to 10cm)
             else if (val > 0.6) color = '#4ade80'; // Light Green
             else if (val > 0.4) color = '#fef08a'; // Yellow
             else if (val > 0.2) color = '#f87171'; // Light Red
             else color = '#b91c1c'; // Dark Red (Erosion up to 20cm)
             opacity = 0.65;
          }

          // Render cells within a rough circle to look organic
          if (dist <= 1.0) {
             overlays.push(
               <Rectangle 
                 key={`cell-${site.id}-${i}-${j}`} 
                 bounds={[[latMin, lngMin], [latMax, lngMax]]} 
                 pathOptions={{ fillColor: color, color: color, weight: 0, fillOpacity: opacity }} 
               />
             );
          }
        }
      }
    });

    return overlays;
  };

  return (
    <div className="map-container" style={{ height }}>
      <MapContainer center={defaultCenter} zoom={defaultZoom} style={{ height: '100%', width: '100%' }}>
        <MapUpdater activeSite={activeSite} activeCountry={activeCountry} sites={sites} />
        {renderBaseLayer()}
        {renderOverlays()}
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
