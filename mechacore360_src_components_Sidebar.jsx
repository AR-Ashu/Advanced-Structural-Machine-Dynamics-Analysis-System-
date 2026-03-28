import React, { useState } from 'react'
import './Sidebar.css'

export default function Sidebar({ open, domains, modules, activeModule, onSelect }) {
  const [expanded, setExpanded] = useState(new Set(['structural']))
  const [search, setSearch] = useState('')

  const toggle = (id) => {
    setExpanded(prev => {
      const s = new Set(prev)
      s.has(id) ? s.delete(id) : s.add(id)
      return s
    })
  }

  const filtered = search.trim()
    ? Object.values(modules).filter(m => m.name.toLowerCase().includes(search.toLowerCase()))
    : null

  return (
    <aside className={`sidebar ${open ? 'open' : 'closed'}`}>
      <div className="sidebar-inner sidebar-scroll">
        <div className="sidebar-search">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="SEARCH MODULES..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {filtered ? (
          <div className="search-results">
            <div className="sr-label">RESULTS ({filtered.length})</div>
            {filtered.map(m => {
              const dom = domains.find(d => d.id === m.domain)
              return (
                <button
                  key={m.id}
                  className={`module-btn ${activeModule===m.id?'active':''}`}
                  style={{'--dom-color': dom?.color||'#00d4ff'}}
                  onClick={() => onSelect(m.id)}
                >
                  <span className="mod-num">{String(m.id).padStart(2,'0')}</span>
                  <span className="mod-name">{m.name}</span>
                </button>
              )
            })}
          </div>
        ) : (
          domains.map(dom => (
            <div key={dom.id} className="domain-group">
              <button
                className="domain-header"
                style={{'--dom-color': dom.color}}
                onClick={() => toggle(dom.id)}
              >
                <div className="domain-header-left">
                  <span className="domain-arrow">{expanded.has(dom.id)?'▾':'▸'}</span>
                  <span className="domain-label">{dom.label}</span>
                </div>
                <span className="domain-count">{dom.modules.length}</span>
              </button>

              {expanded.has(dom.id) && (
                <div className="module-list">
                  {dom.modules.map(mid => {
                    const m = modules[mid]
                    if(!m) return null
                    return (
                      <button
                        key={mid}
                        className={`module-btn ${activeModule===mid?'active':''}`}
                        style={{'--dom-color': dom.color}}
                        onClick={() => onSelect(mid)}
                      >
                        <span className="mod-num">{String(mid).padStart(2,'0')}</span>
                        <span className="mod-name">{m.name}</span>
                        {m.formulas.length > 0 && <span className="mod-fcount">{m.formulas.length}</span>}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          ))
        )}

        <div className="sidebar-footer">
          <div className="footer-stat"><span>MODULES</span><span>56</span></div>
          <div className="footer-stat"><span>DOMAINS</span><span>8</span></div>
          <div className="footer-stat"><span>FORMULAS</span><span>80+</span></div>
        </div>
      </div>
    </aside>
  )
}
