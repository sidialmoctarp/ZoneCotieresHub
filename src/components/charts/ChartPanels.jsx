// src/components/charts/ChartPanels.jsx
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#94a3b8',
        font: { family: "'Inter', sans-serif" }
      }
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      titleColor: '#fff',
      bodyColor: '#cbd5e1',
      borderColor: '#334155',
      borderWidth: 1
    }
  },
  scales: {
    y: {
      grid: { color: 'rgba(148, 163, 184, 0.1)' },
      ticks: { color: '#94a3b8' }
    },
    x: {
      grid: { display: false },
      ticks: { color: '#94a3b8' }
    }
  },
  interaction: {
    mode: 'nearest',
    axis: 'x',
    intersect: false
  }
};

export const LineChartPanel = ({ title, labels, datasets, height = "300px" }) => {
  const options = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: { display: !!title, text: title, color: '#f8fafc' }
    }
  };

  return (
    <div style={{ height, width: '100%' }}>
      <Line options={options} data={{ labels, datasets }} />
    </div>
  );
};

export const BarChartPanel = ({ title, labels, datasets, height = "300px" }) => {
  const options = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: { display: !!title, text: title, color: '#f8fafc' }
    }
  };

  return (
    <div style={{ height, width: '100%' }}>
      <Bar options={options} data={{ labels, datasets }} />
    </div>
  );
};
