// src/data/mockData.js

export const countries = [
  { id: 1, name_fr: "Mauritanie", name_en: "Mauritania", name_ar: "موريتانيا", code: "MR" },
  { id: 2, name_fr: "Sénégal", name_en: "Senegal", name_ar: "السنغال", code: "SN" },
  { id: 3, name_fr: "Gambie", name_en: "Gambia", name_ar: "غامبيا", code: "GM" },
  { id: 4, name_fr: "Guinée-Bissau", name_en: "Guinea-Bissau", name_ar: "غينيا بيساو", code: "GW" },
  { id: 5, name_fr: "Guinée", name_en: "Guinea", name_ar: "غينيا", code: "GN" },
  { id: 6, name_fr: "Sierra Leone", name_en: "Sierra Leone", name_ar: "سيراليون", code: "SL" },
  { id: 7, name_fr: "Liberia", name_en: "Liberia", name_ar: "ليبيريا", code: "LR" },
  { id: 8, name_fr: "Côte d'Ivoire", name_en: "Ivory Coast", name_ar: "ساحل العاج", code: "CI" },
  { id: 9, name_fr: "Ghana", name_en: "Ghana", name_ar: "غانا", code: "GH" },
  { id: 10, name_fr: "Togo", name_en: "Togo", name_ar: "توجو", code: "TG" },
  { id: 11, name_fr: "Bénin", name_en: "Benin", name_ar: "بنين", code: "BJ" },
  { id: 12, name_fr: "Nigeria", name_en: "Nigeria", name_ar: "نيجيريا", code: "NG" }
];

export const coastalSites = [
  { id: 101, country_id: 1, name: "Nouadhibou", latitude: 20.9319, longitude: -17.0345, risk_level: "high" },
  { id: 102, country_id: 1, name: "Nouakchott", latitude: 18.0735, longitude: -15.9582, risk_level: "critical" },
  
  { id: 201, country_id: 2, name: "Saint-Louis", latitude: 16.0326, longitude: -16.4818, risk_level: "critical" },
  { id: 202, country_id: 2, name: "Dakar", latitude: 14.7167, longitude: -17.4676, risk_level: "high" },
  { id: 203, country_id: 2, name: "Ziguinchor", latitude: 12.5833, longitude: -16.2719, risk_level: "moderate" },
  
  { id: 301, country_id: 3, name: "Banjul", latitude: 13.4549, longitude: -16.5790, risk_level: "high" },
  
  { id: 401, country_id: 4, name: "Bissau", latitude: 11.8632, longitude: -15.5977, risk_level: "high" },
  
  { id: 501, country_id: 5, name: "Conakry", latitude: 9.5370, longitude: -13.6785, risk_level: "moderate" },
  
  { id: 601, country_id: 6, name: "Freetown", latitude: 8.4844, longitude: -13.2344, risk_level: "moderate" },
  
  { id: 701, country_id: 7, name: "Monrovia", latitude: 6.3156, longitude: -10.8074, risk_level: "high" },
  
  { id: 801, country_id: 8, name: "Abidjan", latitude: 5.3096, longitude: -4.0126, risk_level: "critical" },
  { id: 802, country_id: 8, name: "San Pédro", latitude: 4.7485, longitude: -6.6363, risk_level: "moderate" },
  
  { id: 901, country_id: 9, name: "Accra", latitude: 5.6037, longitude: -0.1870, risk_level: "high" },
  { id: 902, country_id: 9, name: "Takoradi", latitude: 4.8845, longitude: -1.7554, risk_level: "moderate" },
  
  { id: 1001, country_id: 10, name: "Lomé", latitude: 6.1319, longitude: 1.2228, risk_level: "critical" },
  
  { id: 1101, country_id: 11, name: "Cotonou", latitude: 6.3653, longitude: 2.4183, risk_level: "high" },
  
  { id: 1201, country_id: 12, name: "Lagos", latitude: 6.5244, longitude: 3.3792, risk_level: "critical" },
  { id: 1202, country_id: 12, name: "Port Harcourt", latitude: 4.8156, longitude: 7.0498, risk_level: "high" },
  { id: 1203, country_id: 12, name: "Calabar", latitude: 4.9583, longitude: 8.3268, risk_level: "moderate" }
];

export const climateRecords = [
  { site_id: 103, date: "2023-01", temperature: 22.5, precipitation: 0, anomaly: 0.5 },
  { site_id: 103, date: "2023-02", temperature: 24.1, precipitation: 0, anomaly: 0.8 },
  { site_id: 103, date: "2023-03", temperature: 25.5, precipitation: 1, anomaly: 1.1 },
  { site_id: 103, date: "2023-04", temperature: 27.2, precipitation: 0, anomaly: 1.5 },
  { site_id: 103, date: "2023-05", temperature: 28.5, precipitation: 5, anomaly: 1.3 },
  { site_id: 103, date: "2023-06", temperature: 30.1, precipitation: 20, anomaly: 1.8 },
];

export const waterLevels = [
  { site_id: 103, date: "2023-10-20", sea_level_m: 1.15, tide_level_m: 0.8, surge_level_m: 0.35, risk_class: "High" },
  { site_id: 106, date: "2023-10-21", sea_level_m: 1.40, tide_level_m: 0.9, surge_level_m: 0.50, risk_class: "Critical" },
  { site_id: 101, date: "2023-10-15", sea_level_m: 0.45, tide_level_m: 0.4, surge_level_m: 0.05, risk_class: "Low" }
];

export const alerts = coastalSites.flatMap((site, index) => {
  const isCritical = site.risk_level === 'critical';
  const siteAlerts = [
    {
      id: `alert-${site.id}-1`,
      site_id: site.id,
      alert_type: isCritical ? "Risque de Montée des Eaux" : "Pollution côtière",
      severity: isCritical ? "Critical" : "Warning",
      status: "Active",
      title: isCritical ? `Alerte Inondation - ${site.name}` : `Anomalie Qualité Eau - ${site.name}`,
      message: isCritical ? `Niveau de la mer dépassant le seuil critique prévu pour ${site.name}.` : `Concentration anormale de polluants détectée près de ${site.name}.`,
      created_at: new Date(Date.now() - Math.random() * 86400000).toISOString()
    }
  ];
  if (isCritical || index % 2 === 0) {
    siteAlerts.push({
      id: `alert-${site.id}-2`,
      site_id: site.id,
      alert_type: "Érosion accélérée",
      severity: "Danger",
      status: "Active",
      title: `Risque d'Érosion - ${site.name}`,
      message: `Recul du trait de côte supérieur aux prévisions saisonnières observé sur la zone de ${site.name}.`,
      created_at: new Date(Date.now() - Math.random() * 172800000).toISOString()
    });
  }
  return siteAlerts;
});

export const biodiversityIndicators = [
  { site_id: 105, date: "2023-10", mangrove_health: "Degraded", reef_health: "N/A", wetland_extent: 450, biodiversity_score: 55, ndvi: 0.42 },
  { site_id: 103, date: "2023-10", mangrove_health: "Watch", reef_health: "N/A", wetland_extent: 1200, biodiversity_score: 68, ndvi: 0.55 }
];

export const ecosystemServices = [
  { site_id: 105, date: "2023-10", service_type: "Protection côtière", estimated_value: 1500000, score: 6.5 },
  { site_id: 105, date: "2023-10", service_type: "Pêche", estimated_value: 3000000, score: 7.2 }
];

export const predictions = [
  { site_id: 103, horizon_years: 5, predicted_sea_level_m: 0.15, predicted_shoreline_retreat_m: 15.5, confidence_score: 85, risk_class: "Critical" },
  { site_id: 103, horizon_years: 10, predicted_sea_level_m: 0.32, predicted_shoreline_retreat_m: 35.0, confidence_score: 75, risk_class: "Critical" }
];
