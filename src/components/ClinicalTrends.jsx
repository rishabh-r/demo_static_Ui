import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend,
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend
)

const BP_LABELS = ['Jan 15', 'Jan 22', 'Jan 29', 'Feb 5', 'Feb 12', 'Feb 19']
const bpData = {
  labels: BP_LABELS,
  datasets: [
    {
      label: 'Systolic',
      data: [148, 150, 152, 158, 162, 165],
      borderColor: '#ef4444',
      backgroundColor: '#ef4444',
      tension: 0.3,
      pointRadius: 5,
      pointHoverRadius: 7,
    },
    {
      label: 'Diastolic',
      data: [92, 93, 96, 98, 101, 105],
      borderColor: '#f97316',
      backgroundColor: '#f97316',
      tension: 0.3,
      pointRadius: 5,
      pointHoverRadius: 7,
    },
    {
      label: 'Target',
      data: [130, 130, 130, 130, 130, 130],
      borderColor: '#10b981',
      backgroundColor: '#10b981',
      borderDash: [6, 4],
      pointRadius: 4,
      pointHoverRadius: 6,
      tension: 0,
    },
  ],
}

const bpOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { usePointStyle: true, pointStyle: 'circle', font: { size: 12 }, padding: 16 },
    },
    tooltip: {
      callbacks: {
        title: (items) => items[0].label,
        label: (item) => `${item.dataset.label} : ${item.raw}`,
      },
    },
  },
  scales: {
    y: { min: 80, max: 180, grid: { color: '#f3f4f6', borderDash: [4, 4] }, ticks: { font: { size: 11 } } },
    x: { grid: { color: '#f3f4f6', borderDash: [4, 4] }, ticks: { font: { size: 11 } } },
  },
}

const LAB_LABELS = ['Dec 1', 'Jan 1', 'Feb 1']
const labData = {
  labels: LAB_LABELS,
  datasets: [
    {
      label: 'LDL (mg/dL)',
      data: [170, 175, 172],
      backgroundColor: '#ef4444',
      borderRadius: 4,
    },
    {
      label: 'HbA1c (%)',
      data: [8.2, 8.5, 8.6],
      backgroundColor: '#f97316',
      borderRadius: 4,
    },
  ],
}

const labOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { usePointStyle: true, pointStyle: 'circle', font: { size: 12 }, padding: 16 },
    },
  },
  scales: {
    y: { min: 0, max: 180, grid: { color: '#f3f4f6', borderDash: [4, 4] }, ticks: { font: { size: 11 } } },
    x: { grid: { display: false }, ticks: { font: { size: 11 } } },
  },
}

export default function ClinicalTrends() {
  return (
    <>
      {/* BP Chart */}
      <div className="chart-card">
        <div className="chart-title">Blood Pressure Trend (6 weeks)</div>
        <div className="chart-sub">Showing progressive deterioration requiring intervention</div>
        <div className="chart-wrap">
          <Line data={bpData} options={bpOptions} />
        </div>
        <div className="chart-alert">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
            <polyline points="17 6 23 6 23 12"/>
          </svg>
          BP increased 20 points systolic over 6 weeks - likely due to medication non-adherence
        </div>
      </div>

      {/* Lab Chart */}
      <div className="chart-card">
        <div className="chart-title">Lab Results Trend (3 months)</div>
        <div className="chart-sub">LDL cholesterol and HbA1c progression</div>
        <div className="chart-wrap">
          <Bar data={labData} options={labOptions} />
        </div>
        <div className="lab-stats">
          <div className="lab-stat-box">
            <div className="lab-stat-title">LDL Cholesterol: 172 mg/dL</div>
            <div className="lab-stat-sub">72 mg/dL above target (&lt;100) - statin adherence issue</div>
          </div>
          <div className="lab-stat-box">
            <div className="lab-stat-title">HbA1c: 8.6%</div>
            <div className="lab-stat-sub">1.6% above target (&lt;7%) - diabetes control declining</div>
          </div>
        </div>
      </div>
    </>
  )
}
