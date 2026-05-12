// src/components/dashboard/KpiCard.jsx
import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const KpiCard = ({ title, value, trend, icon: Icon, trendType = "bad-up" }) => {
  // trendType: "bad-up" (e.g. temp rise), "good-up" (e.g. biodiversity score)
  const isUp = trend > 0;
  
  let trendClass = "";
  if (trendType === "bad-up") trendClass = isUp ? "trend-up" : "trend-down";
  if (trendType === "good-up") trendClass = isUp ? "trend-up-good" : "trend-down-bad";

  return (
    <div className="card kpi-card">
      <div className="kpi-header">
        <span>{title}</span>
        {Icon && <Icon size={18} style={{ color: 'var(--primary-color)' }} />}
      </div>
      <div className="kpi-value">{value}</div>
      {trend !== undefined && (
        <div className={`kpi-trend ${trendClass}`}>
          {isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          <span>{Math.abs(trend)}% depuis le mois dernier</span>
        </div>
      )}
    </div>
  );
};

// src/components/dashboard/AlertCard.jsx
export const AlertCard = ({ title, message, severity, date }) => {
  const getBadgeClass = (sev) => {
    switch(sev.toLowerCase()) {
      case 'critical': return 'badge-critical';
      case 'danger': return 'badge-high';
      case 'warning': return 'badge-moderate';
      default: return 'badge-info';
    }
  };

  return (
    <div className="card" style={{ borderLeft: `4px solid ${severity === 'Critical' ? '#ef4444' : severity === 'Danger' ? '#f59e0b' : '#3b82f6'}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{title}</h4>
        <span className={`badge ${getBadgeClass(severity)}`}>{severity}</span>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>{message}</p>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        Détecté le: {new Date(date).toLocaleString()}
      </div>
    </div>
  );
};
