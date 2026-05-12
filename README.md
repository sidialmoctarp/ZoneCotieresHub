# SURZOCAO Dashboard

**Surveillance des Zones Côtières et des Eaux Littorales en Afrique de l’Ouest**

SURZOCAO est un tableau de bord professionnel, multilingue et interactif conçu pour le suivi environnemental des eaux côtières, des écosystèmes littoraux, des indicateurs climatiques et des risques de submersion marine en Afrique de l'Ouest (du Maroc au Nigeria). Il s'adresse aux institutions environnementales telles que le Center of Urban Systems-UM6P (CUS-UM6P).

## Fonctionnalités Principales

- **Cartographie Interactive (GIS)** : Visualisation de l'ensemble des sites côtiers (villes, estuaires, lagunes) via une intégration native de Leaflet.
- **Support Multilingue (i18n)** : Disponible en Français (par défaut), Anglais et Arabe, avec prise en charge dynamique du sens de lecture de droite à gauche (RTL) pour l'Arabe.
- **Analytiques et Graphiques** : Intégration de Chart.js pour visualiser les tendances climatiques, le niveau des eaux, la santé de la biodiversité (NDVI) et la valeur des services écosystémiques.
- **Simulation RUN** : Interface permettant de simuler le déclenchement de traitements complexes (calculs satellitaires, algorithmes de prédiction).
- **Prédictions IA** : Tableau de bord de modélisation prédictive simulant l'évolution du recul du trait de côte et l'élévation du niveau de la mer à l'horizon 2050.
- **Alertes CUS-UM6P** : Widgets de suivi en temps réel des risques (tempêtes, anomalies thermiques, érosion accélérée).
- **Exportation de Données** : Fonctionnalité de génération et de téléchargement de rapports au format CSV.
- **Thème Sombre / Clair** : Thème personnalisable optimisé pour la lecture nocturne et l'analyse satellitaire, construit avec des variables CSS natives.

## Stack Technique

- **Frontend** : React.js (JavaScript), initialisé via Vite.
- **Styling** : CSS natif modulaire (`global.css`, `dashboard.css`) avec des variables CSS pour un design "Nature-Tech" performant. Sans framework externe comme Tailwind.
- **Cartographie** : Leaflet (`react-leaflet`).
- **Data Visualization** : Chart.js (`react-chartjs-2`).
- **Internationalisation** : `i18next` (`react-i18next`).
- **Icônes** : `lucide-react`.

## Structure du Projet

```text
src/
├── components/
│   ├── charts/        # Composants réutilisables LineChartPanel, BarChartPanel
│   ├── dashboard/     # Cartes KPI et Widgets d'alerte
│   ├── layout/        # Sidebar, Topbar, Wrapper principal
│   └── map/           # Composant Leaflet générique (MapPanel)
├── data/
│   └── mockData.js    # Base de données de démonstration locale (JSON)
├── i18n/
│   ├── i18n.js        # Configuration de l'internationalisation et détection RTL
│   └── translations.js # Fichiers de traduction (FR, EN, AR)
├── pages/             # Vues de l'application (Consoles)
│   ├── DashboardOverview.jsx
│   ├── GeoSelector.jsx
│   ├── RunConsole.jsx
│   ├── ClimateConsole.jsx
│   ├── WaterLevelConsole.jsx
│   ├── BiodiversityConsole.jsx
│   ├── EcosystemConsole.jsx
│   ├── SatelliteMap.jsx
│   ├── PredictionConsole.jsx
│   ├── AlertsConsole.jsx
│   └── ReportingExport.jsx
├── styles/
│   ├── global.css     # Variables CSS, Thème sombre, Styles globaux
│   └── dashboard.css  # Layout structurel de l'application
├── App.jsx            # Gestion de l'état des vues (Router simulé)
└── main.jsx           # Point d'entrée de l'application React
```

## Architecture des Données

L'application utilise actuellement un jeu de données de démonstration robuste (`src/data/mockData.js`) simulant divers pays d'Afrique de l'Ouest (Sénégal, Côte d'Ivoire, Nigeria, etc.) et leurs sites côtiers respectifs. Cela inclut des relevés de température, des indices de biodiversité et des alertes. Ce module est conçu pour être facilement remplacé par des appels API asynchrones via un dossier `services/`.

## Explications Techniques

- **Multilinguisme (RTL)** : Le composant `Topbar` permet de basculer la langue. Lors de la sélection de l'arabe, un écouteur d'événements modifie l'attribut `dir` du document HTML en `rtl`, ce qui inverse dynamiquement le positionnement de la `Sidebar` et la direction du texte via CSS (`body[dir="rtl"]`).
- **Couches Satellitaires (Placeholder)** : Le `SatelliteMap.jsx` contient l'interface utilisateur pour basculer entre l'imagerie standard, le NDVI (végétation) et le NDWI (eau). Actuellement, des filtres CSS simulent certains effets, mais de véritables tuiles WMS issues de serveurs externes sont prévues pour les versions ultérieures.
- **Simulation RUN** : Le `RunConsole.jsx` démontre comment un état de chargement asynchrone (barre de progression) peut être géré de manière fluide côté client sans bloquer le fil principal de l'UI.
- **Exportation (CSV/Word)** : Le composant `ReportingExport.jsx` implémente un téléchargement CSV natif via la manipulation des objets `Blob` du navigateur. La structure pour un futur export Word (`.docx`) y est préparée en attente d'une librairie côté client complète.

## Futures Intégrations

Cette architecture MVP (Minimum Viable Product) est prête pour l'intégration des services suivants :
- **Google Earth Engine (GEE)** : Pour la récupération et le calcul en temps réel des couches NDVI et NDWI via un `geeService.js`.
- **Copernicus Marine Service** : Pour les données océanographiques en direct (température de surface de la mer, salinité, courants).
- **Modèle de Machine Learning** : Remplacement des formules déterministes du `PredictionConsole.jsx` par des inférences d'IA appelées via un backend REST (Django/PostGIS).
- **Backend API** : Intégration d'une base de données géospatiale centralisée.

## Instructions d'Installation et d'Utilisation

1. **Prérequis** : Node.js (version 18+) installé.
2. **Installation des dépendances** :
   ```bash
   npm install
   ```
3. **Lancement du serveur de développement** :
   ```bash
   npm run dev
   ```
   L'application sera accessible (généralement sur `http://localhost:5173`).

4. **Construction pour la production** :
   ```bash
   npm run build
   ```
   Génère les fichiers optimisés dans le dossier `dist/`.
