import React, { useState, useEffect, useRef } from 'react'
import { DOMAINS, MODULES } from './modules/data'
import Sidebar from './components/Sidebar'
import ModuleView from './components/ModuleView'
import Dashboard from './components/Dashboard'
import CompareView from './components/CompareView'
import ReportView from './components/ReportView'
import './App.css'

export default function App() {
  const [activeModule, setActiveModule] = useState(null)
  const [view, setView] = useState('dashboard') // dashboard | module | compare | report
  const [history, setHistory] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const openModule = (id) => {
    setActiveModule(id)
    setView('module')
  }

  const addToHistory = (entry) => {
    setHistory(prev => [entry, ...prev].slice(0, 100))
  }

  return (
    <div className="app-shell">
      {/* Top bar */}
      <header className="topbar">
        <div className="topbar-left">
          <button className="menu-btn" onClick={() => setSidebarOpen(v=>!v)}>
            <span/><span/><span/>
          </button>
          <div className="brand">
            <span className="brand-core">MECHACORE</span>
            <span className="brand-360">360</span>
            <span className="brand-sub">ADVANCED STRUCTURAL & MACHINE DYNAMICS ANALYSIS SYSTEM</span>
          </div>
        </div>
        <div className="topbar-right">
          <nav className="top-nav">
            <button className={view==='dashboard'?'active':''} onClick={()=>setView('dashboard')}>DASHBOARD</button>
            <button className={view==='compare'?'active':''} onClick={()=>setView('compare')}>COMPARE</button>
            <button className={view==='report'?'active':''} onClick={()=>setView('report')}>REPORT</button>
          </nav>
          <div className="status-bar">
            <span className="dot green"/>
            <span className="status-text">SYSTEM ONLINE</span>
          </div>
        </div>
      </header>

      <div className="main-layout">
        <Sidebar
          open={sidebarOpen}
          domains={DOMAINS}
          modules={MODULES}
          activeModule={activeModule}
          onSelect={openModule}
        />

        <main className="content-area">
          {view === 'dashboard' && <Dashboard modules={MODULES} domains={DOMAINS} history={history} onOpen={openModule}/>}
          {view === 'module' && activeModule && (
            <ModuleView
              module={MODULES[activeModule]}
              domains={DOMAINS}
              onResult={addToHistory}
            />
          )}
          {view === 'module' && !activeModule && (
            <div className="empty-state">
              <div className="empty-icon">⚙</div>
              <div className="empty-text">SELECT A MODULE FROM THE SIDEBAR</div>
            </div>
          )}
          {view === 'compare' && <CompareView modules={MODULES} domains={DOMAINS} history={history}/>}
          {view === 'report' && <ReportView history={history} modules={MODULES}/>}
        </main>
      </div>

      {/* Scanline overlay */}
      <div className="scanline-overlay" aria-hidden="true"/>
    </div>
  )
}
