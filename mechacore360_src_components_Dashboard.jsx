import React from 'react'
import './Dashboard.css'

export default function Dashboard({ modules, domains, history, onOpen }) {
  const totalFormulas = Object.values(modules).reduce((s,m) => s+m.formulas.length, 0)

  return (
    <div className="dashboard animate-in">
      {/* Hero */}
      <div className="dash-hero">
        <div className="hero-grid-bg" aria-hidden="true"/>
        <div className="hero-content">
          <div className="hero-eyebrow">MECHACORE 360 // v1.0.0</div>
          <h1 className="hero-title">
            ADVANCED STRUCTURAL &<br/>
            <span className="hero-title-accent">MACHINE DYNAMICS ANALYSIS</span>
          </h1>
          <p className="hero-sub">Complete Mechanical Analysis Engine — Solid Mechanics · Structural Analysis · Machine Dynamics · Vibrations · Experimental Optimization</p>
        </div>
        <div className="hero-stats">
          <div className="h-stat"><span className="h-stat-val">56</span><span className="h-stat-label">MODULES</span></div>
          <div className="h-stat-div"/>
          <div className="h-stat"><span className="h-stat-val">8</span><span className="h-stat-label">DOMAINS</span></div>
          <div className="h-stat-div"/>
          <div className="h-stat"><span className="h-stat-val">{totalFormulas}</span><span className="h-stat-label">FORMULAS</span></div>
          <div className="h-stat-div"/>
          <div className="h-stat"><span className="h-stat-val">{history.length}</span><span className="h-stat-label">COMPUTED</span></div>
        </div>
      </div>

      {/* Domain cards */}
      <div className="dash-section">
        <div className="dash-section-title">ANALYSIS DOMAINS</div>
        <div className="domain-card-grid">
          {domains.map(dom => (
            <div key={dom.id} className="domain-card" style={{'--dom-color': dom.color, '--dom-dim': dom.colorDim}}>
              <div className="dc-top">
                <div className="dc-tag">{dom.tag}</div>
                <div className="dc-count">{dom.modules.length} MOD</div>
              </div>
              <div className="dc-label">{dom.label}</div>
              <div className="dc-modules">
                {dom.modules.slice(0,4).map(mid => (
                  <button key={mid} className="dc-mod-chip" onClick={() => onOpen(mid)}>
                    {String(mid).padStart(2,'0')}
                  </button>
                ))}
                {dom.modules.length > 4 && <span className="dc-more">+{dom.modules.length-4}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent computations */}
      {history.length > 0 && (
        <div className="dash-section">
          <div className="dash-section-title">RECENT COMPUTATIONS</div>
          <div className="history-table">
            <div className="ht-header">
              <span>MODULE</span><span>FORMULA</span><span>RESULT</span><span>TIME</span>
            </div>
            {history.slice(0,8).map((h,i) => (
              <div key={i} className="ht-row" onClick={() => onOpen(h.moduleId)}>
                <span className="ht-mod">{h.moduleName}</span>
                <span className="ht-formula">{h.formula}</span>
                <span className="ht-result">{h.output.toPrecision(5)} {h.unit}</span>
                <span className="ht-time">{new Date(h.ts).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick access grid */}
      <div className="dash-section">
        <div className="dash-section-title">QUICK ACCESS — ALL MODULES</div>
        <div className="all-modules-grid">
          {Object.values(modules).map(m => {
            const dom = domains.find(d => d.id === m.domain)
            return (
              <button
                key={m.id}
                className="am-btn"
                style={{'--dom-color': dom?.color||'#00d4ff'}}
                onClick={() => onOpen(m.id)}
              >
                <span className="am-num">{String(m.id).padStart(2,'0')}</span>
                <span className="am-name">{m.name}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
