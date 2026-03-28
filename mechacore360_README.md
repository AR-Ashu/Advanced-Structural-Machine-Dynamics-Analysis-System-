# Advanced Structural & Machine Dynamics Analysis System

A comprehensive mechanical engineering analysis platform integrating Solid Mechanics, Structural Analysis, Machine Dynamics, Vibrations, and Experimental Optimization.

---

## Features

- **56 Modules** across 8 engineering domains
- **80+ Formulas** with live step-by-step computation
- Formula → Substitution → Final Answer breakdown
- Comparative analysis & trend charts
- Automated PDF/CSV report generation
- Industrial dark-mode HUD UI

---

## Tech Stack

- React 18 + Vite
- KaTeX (formula rendering)
- Chart.js + react-chartjs-2
- Deployed on Vercel

---

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

---

## Deploy to Vercel (One-Time Setup)

### Step 1 — Push to GitHub

```bash
cd mechacore360
git init
git add .
git commit -m "feat: MECHACORE 360 initial release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mechacore360.git
git push -u origin main
```

### Step 2 — Connect to Vercel

1. Go to https://vercel.com/new
2. Click **"Import Git Repository"**
3. Select your `mechacore360` repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**

That's it. Every `git push` auto-deploys.

---

## Project Structure

```
mechacore360/
├── src/
│   ├── modules/
│   │   └── data.js          ← All 56 modules & formulas
│   ├── components/
│   │   ├── Sidebar.jsx      ← Navigation
│   │   ├── ModuleView.jsx   ← Formula calculator
│   │   ├── Dashboard.jsx    ← Home screen
│   │   ├── CompareView.jsx  ← Comparison + charts
│   │   └── ReportView.jsx   ← Report + CSV export
│   ├── App.jsx
│   └── main.jsx
├── vercel.json
└── package.json
```

---

## Engineering Domains

| Domain | Modules |
|--------|---------|
| Structural Response & Material Behavior | 1–12 |
| Structural Load Flow & Deformation | 13–20 |
| Torsional Response & Pressure Systems | 21–28 |
| Kinematics & Machine Motion | 29–37 |
| Dynamic Response & Vibration | 38–42 |
| Experimental Design & Data Analytics | 43–48 |
| Intelligent Optimization & Decision | 49–50 |
| Visualization & System Management | 51–56 |

---

*Built with MECHACORE 360 — Computational Analysis Intelligence Engine*
