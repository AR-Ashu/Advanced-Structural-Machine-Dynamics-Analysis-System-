import React, { useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

import './CompareView.css'

export default function CompareView({ modules, domains, history }) {
  const [selected, setSelected] = useState([])

  // Group history by formula
  const byFormula = {}
  history.forEach(h => {
    const key = `${h.moduleId}-${h.formula}`
    if (!byFormula[key]) byFormula[key] = []
    byFormula[key].push(h)
  })

  const entries = Object.entries(byFormula).filter(([,v]) => v.length >= 2)

  if (history.length === 0) {
    return (
      <div className="compare-empty">
        <div className="ce-icon">◈</div>
        <div className="ce-title">NO DATA TO COMPARE</div>
        <div className="ce-sub">Compute formulas in different modules first, then come here to compare results across computations.</div>
      </div>
    )
  }

  return (
    <div className="compare-view animate-in">
      <div className="cv-header">
        <h2 className="cv-title">COMPARATIVE ANALYSIS & PERFORMANCE EVALUATION</h2>
        <p className="cv-sub">Compare results across multiple formula computations</p>
      </div>

      <div className="cv-stats-row">
        <div className="cv-stat"><span>{history.length}</span><label>TOTAL COMPUTATIONS</label></div>
        <div className="cv-stat"><span>{[...new Set(history.map(h=>h.moduleId))].length}</span><label>MODULES USED</label></div>
        <div className="cv-stat"><span>{entries.length}</span><label>COMPARABLE SETS</label></div>
      </div>

      {/* Results table */}
      <div className="cv-section">
        <div className="cv-section-title">COMPUTATION HISTORY</div>
        <div className="cv-table">
          <div className="cv-table-head">
            <span>MODULE</span><span>FORMULA</span><span>RESULT</span><span>UNIT</span><span>TIME</span>
          </div>
          {history.map((h,i) => {
            const dom = domains.find(d => {
              const m = modules[h.moduleId]
              return m && d.id === m.domain
            })
            return (
              <div key={i} className="cv-table-row" style={{'--dom-color': dom?.color||'#00d4ff'}}>
                <span className="cv-mod-name">{h.moduleName}</span>
                <span className="cv-formula">{h.formula}</span>
                <span className="cv-result">{h.output.toPrecision(5)}</span>
                <span className="cv-unit">{h.unit}</span>
                <span className="cv-time">{new Date(h.ts).toLocaleTimeString()}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Charts for repeated formulas */}
      {entries.length > 0 && (
        <div className="cv-section">
          <div className="cv-section-title">TREND ANALYSIS</div>
          <div className="cv-charts">
            {entries.slice(0,4).map(([key, recs]) => {
              const dom = domains.find(d => modules[recs[0].moduleId]?.domain === d.id)
              const color = dom?.color || '#00d4ff'
              const data = {
                labels: recs.map((_,i) => `Run ${i+1}`),
                datasets: [{
                  label: recs[0].formula,
                  data: recs.map(r => r.output),
                  borderColor: color,
                  backgroundColor: color + '22',
                  pointBackgroundColor: color,
                  fill: true,
                  tension: 0.4,
                }]
              }
              const opts = {
                responsive: true,
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    backgroundColor: '#0f1520',
                    borderColor: color,
                    borderWidth: 1,
                    titleColor: color,
                    bodyColor: '#7a9ab0',
                  }
                },
                scales: {
                  x: {
                    grid: { color: '#0d1a24' },
                    ticks: { color: '#3a5568', font: { family: 'Share Tech Mono', size: 9 } }
                  },
                  y: {
                    grid: { color: '#0d1a24' },
                    ticks: { color: '#3a5568', font: { family: 'Share Tech Mono', size: 9 } }
                  }
                }
              }
              return (
                <div key={key} className="cv-chart-card" style={{'--dom-color': color}}>
                  <div className="ccc-title">{recs[0].formula}</div>
                  <div className="ccc-module">{recs[0].moduleName}</div>
                  <Line data={data} options={opts}/>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
