import React, { useState, useEffect } from 'react'
import katex from 'katex'
import './ModuleView.css'

function renderLatex(latex) {
  try {
    return katex.renderToString(latex, { throwOnError: false, displayMode: true })
  } catch {
    return latex
  }
}

function FormulaCard({ formula, domColor, modName, modId, onResult }) {
  const [vals, setVals] = useState({})
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [computed, setComputed] = useState(false)

  const compute = () => {
    setError(null)
    try {
      const parsed = {}
      for (const inp of formula.inputs) {
        const v = parseFloat(vals[inp.key])
        if (isNaN(v)) { setError(`Enter a valid value for ${inp.label}`); return }
        parsed[inp.key] = v
      }
      const res = formula.fn(parsed)
      if (!isFinite(res)) { setError('Math error – check your inputs'); return }
      setResult(res)
      setComputed(true)
      onResult?.({
        moduleId: modId,
        moduleName: modName,
        formula: formula.label,
        inputs: parsed,
        output: res,
        unit: formula.output.unit,
        ts: Date.now()
      })
    } catch(e) {
      setError('Computation error: ' + e.message)
    }
  }

  const reset = () => { setVals({}); setResult(null); setError(null); setComputed(false) }

  const buildSubstitution = () => {
    if (!computed || result === null) return null
    const subs = formula.inputs.map(inp => `${inp.label.split(' ')[0]} = ${vals[inp.key]} ${inp.unit}`).join(', ')
    return subs
  }

  return (
    <div className="formula-card" style={{'--dom-color': domColor}}>
      <div className="fc-header">
        <span className="fc-label">{formula.label}</span>
        <div className="fc-tag">FORMULA</div>
      </div>

      {/* Rendered formula */}
      <div
        className="fc-formula"
        dangerouslySetInnerHTML={{ __html: renderLatex(formula.latex) }}
      />

      {formula.inputs.length === 0 ? (
        <div className="fc-no-input">This formula is a condition / concept — no numeric inputs required.</div>
      ) : (
        <>
          <div className="fc-inputs">
            {formula.inputs.map(inp => (
              <div key={inp.key} className="fc-input-row">
                <label className="fc-input-label">{inp.label}</label>
                <div className="fc-input-wrap">
                  <input
                    type="number"
                    placeholder="0"
                    value={vals[inp.key] || ''}
                    onChange={e => setVals(v => ({...v, [inp.key]: e.target.value}))}
                    onKeyDown={e => e.key === 'Enter' && compute()}
                  />
                  {inp.unit && <span className="fc-unit">{inp.unit}</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="fc-actions">
            <button className="btn-compute" onClick={compute}>▶ COMPUTE</button>
            {computed && <button className="btn-reset" onClick={reset}>↺ RESET</button>}
          </div>

          {error && <div className="fc-error">⚠ {error}</div>}

          {computed && result !== null && (
            <div className="fc-result animate-in">
              <div className="fc-result-header">SOLUTION BREAKDOWN</div>
              <div className="fc-step">
                <span className="step-num">①</span>
                <span className="step-label">FORMULA</span>
                <div className="step-formula" dangerouslySetInnerHTML={{ __html: renderLatex(formula.latex) }}/>
              </div>
              <div className="fc-step">
                <span className="step-num">②</span>
                <span className="step-label">SUBSTITUTION</span>
                <div className="step-sub">{buildSubstitution()}</div>
              </div>
              <div className="fc-step result-step">
                <span className="step-num">③</span>
                <span className="step-label">FINAL ANSWER</span>
                <div className="step-answer">
                  <span className="answer-val">{result.toPrecision(6)}</span>
                  <span className="answer-unit">{formula.output.unit}</span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default function ModuleView({ module, domains, onResult }) {
  const dom = domains.find(d => d.id === module.domain)
  const domColor = dom?.color || '#00d4ff'

  return (
    <div className="module-view animate-in">
      <div className="mv-header" style={{'--dom-color': domColor}}>
        <div className="mv-breadcrumb">
          <span>{dom?.label}</span>
          <span className="bc-sep">›</span>
          <span>MODULE {String(module.id).padStart(2,'0')}</span>
        </div>
        <h1 className="mv-title">{module.name}</h1>
        <div className="mv-meta">
          <span>{module.formulas.length} FORMULA{module.formulas.length !== 1 ? 'S':''}</span>
          <span className="meta-sep"/>
          <span>{dom?.label}</span>
        </div>
      </div>

      {module.formulas.length === 0 ? (
        <div className="mv-coming-soon">
          <div className="cs-icon">⚙</div>
          <div className="cs-text">SYSTEM MODULE</div>
          <div className="cs-sub">This module provides system-level functionality — visualization, reports, and data management — available via the dashboard interface.</div>
        </div>
      ) : (
        <div className="formula-grid">
          {module.formulas.map((f, i) => (
            <FormulaCard
              key={i}
              formula={f}
              domColor={domColor}
              modName={module.name}
              modId={module.id}
              onResult={onResult}
            />
          ))}
        </div>
      )}
    </div>
  )
}
