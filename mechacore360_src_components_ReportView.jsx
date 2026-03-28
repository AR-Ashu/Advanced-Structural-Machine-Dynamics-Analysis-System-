import React from 'react'
import './ReportView.css'

export default function ReportView({ history, modules }) {
  const handlePrint = () => window.print()

  const handleCSV = () => {
    const header = 'Module ID,Module Name,Formula,Result,Unit,Timestamp'
    const rows = history.map(h =>
      `${h.moduleId},"${h.moduleName}","${h.formula}",${h.output},${h.unit},${new Date(h.ts).toISOString()}`
    )
    const csv = [header, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'mechacore360_results.csv'; a.click()
  }

  if (history.length === 0) {
    return (
      <div className="report-empty">
        <div className="re-icon">◫</div>
        <div className="re-title">NO DATA TO REPORT</div>
        <div className="re-sub">Perform some calculations first, then generate your report here.</div>
      </div>
    )
  }

  const byModule = {}
  history.forEach(h => {
    if (!byModule[h.moduleId]) byModule[h.moduleId] = []
    byModule[h.moduleId].push(h)
  })

  return (
    <div className="report-view animate-in">
      <div className="rv-header">
        <div className="rv-header-left">
          <h2 className="rv-title">AUTOMATED ANALYSIS REPORT</h2>
          <div className="rv-meta">
            Generated: {new Date().toLocaleString()} &nbsp;|&nbsp;
            Computations: {history.length} &nbsp;|&nbsp;
            Modules: {Object.keys(byModule).length}
          </div>
        </div>
        <div className="rv-actions">
          <button className="rv-btn-csv" onClick={handleCSV}>⬇ EXPORT CSV</button>
          <button className="rv-btn-print" onClick={handlePrint}>⎙ PRINT REPORT</button>
        </div>
      </div>

      <div className="rv-watermark">ASMDA</div>

      <div className="rv-summary">
        <div className="rv-summary-title">EXECUTIVE SUMMARY</div>
        <div className="rv-summary-grid">
          <div className="rv-sum-card">
            <span>{history.length}</span>
            <label>Total Computations</label>
          </div>
          <div className="rv-sum-card">
            <span>{Object.keys(byModule).length}</span>
            <label>Modules Analyzed</label>
          </div>
          <div className="rv-sum-card">
            <span>{[...new Set(history.map(h=>h.formula))].length}</span>
            <label>Unique Formulas</label>
          </div>
        </div>
      </div>

      {Object.entries(byModule).map(([mid, recs]) => {
        const mod = modules[parseInt(mid)]
        return (
          <div key={mid} className="rv-module-block">
            <div className="rv-mod-header">
              <span className="rv-mod-num">MODULE {String(mid).padStart(2,'0')}</span>
              <span className="rv-mod-name">{mod?.name}</span>
            </div>
            <div className="rv-results-table">
              <div className="rv-table-head">
                <span>FORMULA</span><span>INPUT VALUES</span><span>RESULT</span><span>UNIT</span>
              </div>
              {recs.map((r, i) => (
                <div key={i} className="rv-table-row">
                  <span className="rv-t-formula">{r.formula}</span>
                  <span className="rv-t-inputs">
                    {Object.entries(r.inputs).map(([k,v]) => `${k}=${v}`).join(', ')}
                  </span>
                  <span className="rv-t-result">{r.output.toPrecision(6)}</span>
                  <span className="rv-t-unit">{r.unit}</span>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      <div className="rv-footer">
        ADVANCED STRUCTURAL & MACHINE DYNAMICS ANALYSIS SYSTEM &nbsp;|&nbsp; GENERATED {new Date().toLocaleString()}
      </div>
    </div>
  )
}
