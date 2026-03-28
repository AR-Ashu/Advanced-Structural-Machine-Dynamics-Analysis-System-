export const DOMAINS = [
  {
    id: 'structural',
    label: 'STRUCTURAL RESPONSE & MATERIAL BEHAVIOR',
    color: '#00d4ff',
    colorDim: '#00d4ff22',
    tag: '🟦',
    modules: [1,2,3,4,5,6,7,8,9,10,11,12]
  },
  {
    id: 'loadflow',
    label: 'STRUCTURAL LOAD FLOW & DEFORMATION',
    color: '#00ff88',
    colorDim: '#00ff8822',
    tag: '🟩',
    modules: [13,14,15,16,17,18,19,20]
  },
  {
    id: 'torsion',
    label: 'TORSIONAL RESPONSE & PRESSURE SYSTEMS',
    color: '#ffd700',
    colorDim: '#ffd70022',
    tag: '🟨',
    modules: [21,22,23,24,25,26,27,28]
  },
  {
    id: 'kinematics',
    label: 'KINEMATICS & MACHINE MOTION',
    color: '#bd00ff',
    colorDim: '#bd00ff22',
    tag: '🟪',
    modules: [29,30,31,32,33,34,35,36,37]
  },
  {
    id: 'vibration',
    label: 'DYNAMIC RESPONSE & VIBRATION',
    color: '#ff3355',
    colorDim: '#ff335522',
    tag: '🟥',
    modules: [38,39,40,41,42]
  },
  {
    id: 'experimental',
    label: 'EXPERIMENTAL DESIGN & DATA ANALYTICS',
    color: '#ff6b1a',
    colorDim: '#ff6b1a22',
    tag: '🟧',
    modules: [43,44,45,46,47,48]
  },
  {
    id: 'optimization',
    label: 'INTELLIGENT OPTIMIZATION & DECISION',
    color: '#a0522d',
    colorDim: '#a0522d22',
    tag: '🟫',
    modules: [49,50]
  },
  {
    id: 'visualization',
    label: 'VISUALIZATION & SYSTEM MANAGEMENT',
    color: '#bd00ff',
    colorDim: '#bd00ff22',
    tag: '🟪',
    modules: [51,52,53,54,55,56]
  }
]

export const MODULES = {
  1: {
    id: 1,
    name: 'Load Response & Stress–Strain Evaluation System',
    domain: 'structural',
    formulas: [
      { label: 'Normal Stress', latex: '\\sigma = \\frac{P}{A}', fn: ({P,A}) => P/A, inputs: [{key:'P',label:'Load P',unit:'N'},{key:'A',label:'Area A',unit:'mm²'}], output:{label:'Normal Stress σ',unit:'MPa'} },
      { label: 'Shear Stress', latex: '\\tau = \\frac{V}{A}', fn: ({V,A}) => V/A, inputs: [{key:'V',label:'Shear V',unit:'N'},{key:'A',label:'Area A',unit:'mm²'}], output:{label:'Shear Stress τ',unit:'MPa'} },
      { label: 'Linear Strain', latex: '\\varepsilon = \\frac{\\Delta L}{L}', fn: ({dL,L}) => dL/L, inputs: [{key:'dL',label:'ΔL (deformation)',unit:'mm'},{key:'L',label:'Original Length L',unit:'mm'}], output:{label:'Strain ε',unit:'(dimensionless)'} },
      { label: 'Volumetric Strain', latex: '\\varepsilon_v = \\frac{\\Delta V}{V}', fn: ({dV,V}) => dV/V, inputs: [{key:'dV',label:'ΔV',unit:'mm³'},{key:'V',label:'Volume V',unit:'mm³'}], output:{label:'Volumetric Strain εv',unit:'(dimensionless)'} },
    ]
  },
  2: {
    id: 2,
    name: 'Elastic Behavior & Material Property Characterization Engine',
    domain: 'structural',
    formulas: [
      { label: "Young's Modulus", latex: '\\sigma = E\\varepsilon', fn: ({E,eps}) => E*eps, inputs: [{key:'E',label:"Young's Modulus E",unit:'GPa'},{key:'eps',label:'Strain ε',unit:''}], output:{label:'Stress σ',unit:'GPa'} },
      { label: 'Shear Modulus', latex: 'G = \\frac{\\tau}{\\gamma}', fn: ({tau,gamma}) => tau/gamma, inputs: [{key:'tau',label:'Shear Stress τ',unit:'MPa'},{key:'gamma',label:'Shear Strain γ',unit:''}], output:{label:'Shear Modulus G',unit:'MPa'} },
      { label: 'Bulk Modulus', latex: 'K = \\frac{p}{\\varepsilon_v}', fn: ({p,ev}) => p/ev, inputs: [{key:'p',label:'Hydrostatic Pressure p',unit:'MPa'},{key:'ev',label:'Volumetric Strain εv',unit:''}], output:{label:'Bulk Modulus K',unit:'MPa'} },
    ]
  },
  3: {
    id: 3,
    name: 'Elastic Constant Relationship System',
    domain: 'structural',
    formulas: [
      { label: 'E from G & ν', latex: 'E = 2G(1+\\nu)', fn: ({G,nu}) => 2*G*(1+nu), inputs: [{key:'G',label:'Shear Modulus G',unit:'GPa'},{key:'nu',label:'Poisson Ratio ν',unit:''}], output:{label:"Young's Modulus E",unit:'GPa'} },
      { label: 'E from K & ν', latex: 'E = 3K(1-2\\nu)', fn: ({K,nu}) => 3*K*(1-2*nu), inputs: [{key:'K',label:'Bulk Modulus K',unit:'GPa'},{key:'nu',label:'Poisson Ratio ν',unit:''}], output:{label:"Young's Modulus E",unit:'GPa'} },
    ]
  },
  4: {
    id: 4,
    name: 'Thermal Load & Expansion Analysis System',
    domain: 'structural',
    formulas: [
      { label: 'Thermal Strain', latex: '\\varepsilon = \\alpha \\Delta T', fn: ({alpha,dT}) => alpha*dT, inputs: [{key:'alpha',label:'CTE α',unit:'1/°C'},{key:'dT',label:'ΔT',unit:'°C'}], output:{label:'Thermal Strain ε',unit:''} },
      { label: 'Thermal Stress', latex: '\\sigma = E\\alpha\\Delta T', fn: ({E,alpha,dT}) => E*alpha*dT, inputs: [{key:'E',label:"Young's Modulus E",unit:'GPa'},{key:'alpha',label:'CTE α',unit:'1/°C'},{key:'dT',label:'ΔT',unit:'°C'}], output:{label:'Thermal Stress σ',unit:'GPa'} },
    ]
  },
  5: {
    id: 5,
    name: 'Self-Weight Deformation Analysis Module',
    domain: 'structural',
    formulas: [
      { label: 'Self-Weight Deformation', latex: '\\Delta L = \\frac{\\rho g L^2}{2E}', fn: ({rho,g,L,E}) => (rho*g*L*L)/(2*E), inputs: [{key:'rho',label:'Density ρ',unit:'kg/m³'},{key:'g',label:'Gravity g',unit:'m/s²'},{key:'L',label:'Length L',unit:'m'},{key:'E',label:"Young's Modulus E",unit:'Pa'}], output:{label:'Deformation ΔL',unit:'m'} },
    ]
  },
  6: {
    id: 6,
    name: 'Multi-Material Load Distribution System',
    domain: 'structural',
    formulas: [
      { label: 'Total Load', latex: 'P = P_1 + P_2', fn: ({P1,P2}) => P1+P2, inputs: [{key:'P1',label:'Load P1',unit:'N'},{key:'P2',label:'Load P2',unit:'N'}], output:{label:'Total Load P',unit:'N'} },
    ]
  },
  7: {
    id: 7,
    name: 'Stress Transformation & Principal Stress Engine',
    domain: 'structural',
    formulas: [
      { label: 'Principal Stress σ1', latex: '\\sigma_1 = \\frac{\\sigma_x+\\sigma_y}{2} + \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau^2}', fn: ({sx,sy,tau}) => (sx+sy)/2 + Math.sqrt(Math.pow((sx-sy)/2,2)+tau*tau), inputs: [{key:'sx',label:'σx',unit:'MPa'},{key:'sy',label:'σy',unit:'MPa'},{key:'tau',label:'τxy',unit:'MPa'}], output:{label:'Principal Stress σ1',unit:'MPa'} },
      { label: 'Principal Stress σ2', latex: '\\sigma_2 = \\frac{\\sigma_x+\\sigma_y}{2} - \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau^2}', fn: ({sx,sy,tau}) => (sx+sy)/2 - Math.sqrt(Math.pow((sx-sy)/2,2)+tau*tau), inputs: [{key:'sx',label:'σx',unit:'MPa'},{key:'sy',label:'σy',unit:'MPa'},{key:'tau',label:'τxy',unit:'MPa'}], output:{label:'Principal Stress σ2',unit:'MPa'} },
    ]
  },
  8: {
    id: 8,
    name: 'Maximum Shear & Failure Evaluation Module',
    domain: 'structural',
    formulas: [
      { label: 'Max Shear Stress', latex: '\\tau_{max} = \\frac{\\sigma_1 - \\sigma_2}{2}', fn: ({s1,s2}) => (s1-s2)/2, inputs: [{key:'s1',label:'σ1',unit:'MPa'},{key:'s2',label:'σ2',unit:'MPa'}], output:{label:'Max Shear τmax',unit:'MPa'} },
    ]
  },
  9: {
    id: 9,
    name: 'Distortion Energy (Von Mises) Analysis System',
    domain: 'structural',
    formulas: [
      { label: 'Von Mises Stress', latex: '\\sigma_{vm} = \\sqrt{\\sigma_x^2 + 3\\tau^2}', fn: ({sx,tau}) => Math.sqrt(sx*sx + 3*tau*tau), inputs: [{key:'sx',label:'Normal Stress σx',unit:'MPa'},{key:'tau',label:'Shear Stress τ',unit:'MPa'}], output:{label:'Von Mises Stress σvm',unit:'MPa'} },
    ]
  },
  10: {
    id: 10,
    name: 'Energy Storage & Strain Energy Analyzer',
    domain: 'structural',
    formulas: [
      { label: 'Normal Strain Energy', latex: 'U = \\frac{\\sigma^2}{2E} \\times V', fn: ({sig,E,V}) => (sig*sig/(2*E))*V, inputs: [{key:'sig',label:'Stress σ',unit:'MPa'},{key:'E',label:'E',unit:'MPa'},{key:'V',label:'Volume V',unit:'mm³'}], output:{label:'Strain Energy U',unit:'N·mm'} },
      { label: 'Shear Strain Energy', latex: 'U = \\frac{\\tau^2}{2G}', fn: ({tau,G}) => tau*tau/(2*G), inputs: [{key:'tau',label:'Shear Stress τ',unit:'MPa'},{key:'G',label:'Shear Modulus G',unit:'MPa'}], output:{label:'U/Volume',unit:'MPa'} },
    ]
  },
  11: {
    id: 11,
    name: 'Resilience & Impact Loading Evaluation Module',
    domain: 'structural',
    formulas: [
      { label: 'Modulus of Resilience', latex: 'U_r = \\frac{\\sigma^2}{2E}', fn: ({sig,E}) => sig*sig/(2*E), inputs: [{key:'sig',label:'Yield Stress σ',unit:'MPa'},{key:'E',label:'E',unit:'MPa'}], output:{label:'Resilience Ur',unit:'MPa'} },
      { label: 'Impact Stress', latex: '\\sigma = \\sqrt{2E\\rho g h}', fn: ({E,rho,g,h}) => Math.sqrt(2*E*rho*g*h), inputs: [{key:'E',label:'E',unit:'Pa'},{key:'rho',label:'ρ',unit:'kg/m³'},{key:'g',label:'g',unit:'m/s²'},{key:'h',label:'Drop height h',unit:'m'}], output:{label:'Impact Stress σ',unit:'Pa'} },
    ]
  },
  12: {
    id: 12,
    name: "Stress State Visualization Engine (Mohr's Circle)",
    domain: 'structural',
    formulas: [
      { label: "Mohr's Circle Center", latex: 'C = \\frac{\\sigma_x + \\sigma_y}{2}', fn: ({sx,sy}) => (sx+sy)/2, inputs: [{key:'sx',label:'σx',unit:'MPa'},{key:'sy',label:'σy',unit:'MPa'}], output:{label:'Center C',unit:'MPa'} },
      { label: "Mohr's Circle Radius", latex: 'R = \\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2 + \\tau^2}', fn: ({sx,sy,tau}) => Math.sqrt(Math.pow((sx-sy)/2,2)+tau*tau), inputs: [{key:'sx',label:'σx',unit:'MPa'},{key:'sy',label:'σy',unit:'MPa'},{key:'tau',label:'τ',unit:'MPa'}], output:{label:'Radius R',unit:'MPa'} },
    ]
  },
  13: {
    id: 13,
    name: 'Structural Load Flow & Reaction Analysis System',
    domain: 'loadflow',
    formulas: [
      { label: 'Shear Force', latex: 'SF = \\sum F_{vertical}', fn: ({forces}) => forces, inputs: [{key:'forces',label:'Net Vertical Force',unit:'N'}], output:{label:'Shear Force SF',unit:'N'} },
      { label: 'Bending Moment', latex: 'BM = \\sum M', fn: ({moments}) => moments, inputs: [{key:'moments',label:'Net Moment',unit:'N·mm'}], output:{label:'Bending Moment BM',unit:'N·mm'} },
    ]
  },
  14: {
    id: 14,
    name: 'Internal Force Distribution Mapping Engine',
    domain: 'loadflow',
    formulas: [
      { label: 'BM (Point Load)', latex: 'BM = Wx', fn: ({W,x}) => W*x, inputs: [{key:'W',label:'Point Load W',unit:'N'},{key:'x',label:'Distance x',unit:'mm'}], output:{label:'Bending Moment BM',unit:'N·mm'} },
      { label: 'BM (UDL)', latex: 'BM = Wx - \\frac{wx^2}{2}', fn: ({W,x,w}) => W*x - (w*x*x)/2, inputs: [{key:'W',label:'Reaction W',unit:'N'},{key:'x',label:'Distance x',unit:'mm'},{key:'w',label:'UDL w',unit:'N/mm'}], output:{label:'Bending Moment BM',unit:'N·mm'} },
    ]
  },
  15: {
    id: 15,
    name: 'Flexural Stress & Bending Behavior Module',
    domain: 'loadflow',
    formulas: [
      { label: 'Bending Stress', latex: '\\sigma = \\frac{My}{I}', fn: ({M,y,I}) => M*y/I, inputs: [{key:'M',label:'Bending Moment M',unit:'N·mm'},{key:'y',label:'Distance from NA y',unit:'mm'},{key:'I',label:'Second Moment I',unit:'mm⁴'}], output:{label:'Bending Stress σ',unit:'MPa'} },
    ]
  },
  16: {
    id: 16,
    name: 'Cross-Sectional Property Computation Engine',
    domain: 'loadflow',
    formulas: [
      { label: 'Section Modulus', latex: 'Z = \\frac{I}{y}', fn: ({I,y}) => I/y, inputs: [{key:'I',label:'Moment of Inertia I',unit:'mm⁴'},{key:'y',label:'Extreme Fiber y',unit:'mm'}], output:{label:'Section Modulus Z',unit:'mm³'} },
      { label: 'I – Rectangle', latex: 'I = \\frac{bd^3}{12}', fn: ({b,d}) => b*Math.pow(d,3)/12, inputs: [{key:'b',label:'Width b',unit:'mm'},{key:'d',label:'Depth d',unit:'mm'}], output:{label:'Moment of Inertia I',unit:'mm⁴'} },
      { label: 'I – Circle', latex: 'I = \\frac{\\pi d^4}{64}', fn: ({d}) => Math.PI*Math.pow(d,4)/64, inputs: [{key:'d',label:'Diameter d',unit:'mm'}], output:{label:'Moment of Inertia I',unit:'mm⁴'} },
      { label: 'I – Triangle', latex: 'I = \\frac{bh^3}{36}', fn: ({b,h}) => b*Math.pow(h,3)/36, inputs: [{key:'b',label:'Base b',unit:'mm'},{key:'h',label:'Height h',unit:'mm'}], output:{label:'Moment of Inertia I (centroid)',unit:'mm⁴'} },
    ]
  },
  17: {
    id: 17,
    name: 'Parallel Axis & Geometric Transformation Module',
    domain: 'loadflow',
    formulas: [
      { label: 'Parallel Axis Theorem', latex: 'I = I_{cg} + Ad^2', fn: ({Icg,A,d}) => Icg + A*d*d, inputs: [{key:'Icg',label:'I about centroid',unit:'mm⁴'},{key:'A',label:'Area A',unit:'mm²'},{key:'d',label:'Distance d',unit:'mm'}], output:{label:'Shifted Moment of Inertia I',unit:'mm⁴'} },
    ]
  },
  18: {
    id: 18,
    name: 'Neutral Axis & Stress Distribution System',
    domain: 'loadflow',
    formulas: [
      { label: 'Neutral Axis Condition', latex: '\\sigma = 0 \\text{ at Neutral Axis}', fn: () => 0, inputs: [], output:{label:'Stress at NA',unit:'MPa'} },
    ]
  },
  19: {
    id: 19,
    name: 'Structural Rigidity & Flexural Resistance Module',
    domain: 'loadflow',
    formulas: [
      { label: 'Flexural Rigidity', latex: 'EI', fn: ({E,I}) => E*I, inputs: [{key:'E',label:"Young's Modulus E",unit:'GPa'},{key:'I',label:'Moment of Inertia I',unit:'mm⁴'}], output:{label:'EI (Flexural Rigidity)',unit:'GPa·mm⁴'} },
    ]
  },
  20: {
    id: 20,
    name: 'Beam Deflection & Slope Prediction Engine',
    domain: 'loadflow',
    formulas: [
      { label: 'Cantilever Deflection', latex: 'y = \\frac{WL^3}{3EI}', fn: ({W,L,E,I}) => (W*Math.pow(L,3))/(3*E*I), inputs: [{key:'W',label:'Point Load W',unit:'N'},{key:'L',label:'Span L',unit:'mm'},{key:'E',label:'E',unit:'N/mm²'},{key:'I',label:'I',unit:'mm⁴'}], output:{label:'Deflection y',unit:'mm'} },
      { label: 'Cantilever Slope', latex: '\\theta = \\frac{WL^2}{2EI}', fn: ({W,L,E,I}) => (W*L*L)/(2*E*I), inputs: [{key:'W',label:'W',unit:'N'},{key:'L',label:'L',unit:'mm'},{key:'E',label:'E',unit:'N/mm²'},{key:'I',label:'I',unit:'mm⁴'}], output:{label:'Slope θ',unit:'rad'} },
      { label: 'SSB Deflection (UDL)', latex: 'y = \\frac{5wL^4}{384EI}', fn: ({w,L,E,I}) => (5*w*Math.pow(L,4))/(384*E*I), inputs: [{key:'w',label:'UDL w',unit:'N/mm'},{key:'L',label:'Span L',unit:'mm'},{key:'E',label:'E',unit:'N/mm²'},{key:'I',label:'I',unit:'mm⁴'}], output:{label:'Mid-Span Deflection y',unit:'mm'} },
    ]
  },
  21: {
    id: 21,
    name: 'Rotational Shear Stress & Torsion Analysis Engine',
    domain: 'torsion',
    formulas: [
      { label: 'Torsion Equation', latex: '\\frac{T}{J} = \\frac{\\tau}{R} = \\frac{G\\theta}{L}', fn: ({T,J}) => T/J, inputs: [{key:'T',label:'Torque T',unit:'N·mm'},{key:'J',label:'Polar Moment J',unit:'mm⁴'}], output:{label:'T/J',unit:'N/mm³'} },
    ]
  },
  22: {
    id: 22,
    name: 'Polar Inertia & Shaft Resistance Module',
    domain: 'torsion',
    formulas: [
      { label: 'J – Solid Shaft', latex: 'J = \\frac{\\pi d^4}{32}', fn: ({d}) => Math.PI*Math.pow(d,4)/32, inputs: [{key:'d',label:'Diameter d',unit:'mm'}], output:{label:'Polar Moment J',unit:'mm⁴'} },
      { label: 'J – Hollow Shaft', latex: 'J = \\frac{\\pi(D^4 - d^4)}{32}', fn: ({D,d}) => Math.PI*(Math.pow(D,4)-Math.pow(d,4))/32, inputs: [{key:'D',label:'Outer Diameter D',unit:'mm'},{key:'d',label:'Inner Diameter d',unit:'mm'}], output:{label:'Polar Moment J',unit:'mm⁴'} },
    ]
  },
  23: {
    id: 23,
    name: 'Shaft Stress & Torque Transmission System',
    domain: 'torsion',
    formulas: [
      { label: 'Shear Stress in Shaft', latex: '\\tau = \\frac{TR}{J}', fn: ({T,R,J}) => T*R/J, inputs: [{key:'T',label:'Torque T',unit:'N·mm'},{key:'R',label:'Radius R',unit:'mm'},{key:'J',label:'J',unit:'mm⁴'}], output:{label:'Shear Stress τ',unit:'MPa'} },
    ]
  },
  24: {
    id: 24,
    name: 'Angular Deformation & Twist Distribution Engine',
    domain: 'torsion',
    formulas: [
      { label: 'Angle of Twist', latex: '\\theta = \\frac{TL}{GJ}', fn: ({T,L,G,J}) => (T*L)/(G*J), inputs: [{key:'T',label:'Torque T',unit:'N·mm'},{key:'L',label:'Length L',unit:'mm'},{key:'G',label:'Shear Modulus G',unit:'N/mm²'},{key:'J',label:'J',unit:'mm⁴'}], output:{label:'Twist Angle θ',unit:'rad'} },
    ]
  },
  25: {
    id: 25,
    name: 'Power Transmission & Rotational Energy Module',
    domain: 'torsion',
    formulas: [
      { label: 'Power Transmitted', latex: 'P = \\frac{2\\pi NT}{60}', fn: ({N,T}) => (2*Math.PI*N*T)/60, inputs: [{key:'N',label:'Speed N',unit:'rpm'},{key:'T',label:'Torque T',unit:'N·m'}], output:{label:'Power P',unit:'W'} },
    ]
  },
  26: {
    id: 26,
    name: 'Structural Stability & Buckling Prediction System',
    domain: 'torsion',
    formulas: [
      { label: 'Euler Critical Load', latex: 'P_{cr} = \\frac{\\pi^2 EI}{(KL)^2}', fn: ({E,I,K,L}) => (Math.PI*Math.PI*E*I)/Math.pow(K*L,2), inputs: [{key:'E',label:'E',unit:'N/mm²'},{key:'I',label:'I',unit:'mm⁴'},{key:'K',label:'Effective Length Factor K',unit:''},{key:'L',label:'Length L',unit:'mm'}], output:{label:'Critical Load Pcr',unit:'N'} },
      { label: 'Slenderness Ratio', latex: '\\lambda = \\frac{L}{k}', fn: ({L,k}) => L/k, inputs: [{key:'L',label:'Length L',unit:'mm'},{key:'k',label:'Radius of Gyration k',unit:'mm'}], output:{label:'Slenderness Ratio λ',unit:''} },
    ]
  },
  27: {
    id: 27,
    name: 'Pressure Vessel Stress Distribution Module',
    domain: 'torsion',
    formulas: [
      { label: 'Hoop Stress (Thin)', latex: '\\sigma_h = \\frac{pd}{2t}', fn: ({p,d,t}) => p*d/(2*t), inputs: [{key:'p',label:'Internal Pressure p',unit:'MPa'},{key:'d',label:'Diameter d',unit:'mm'},{key:'t',label:'Thickness t',unit:'mm'}], output:{label:'Hoop Stress σh',unit:'MPa'} },
      { label: 'Longitudinal Stress (Thin)', latex: '\\sigma_l = \\frac{pd}{4t}', fn: ({p,d,t}) => p*d/(4*t), inputs: [{key:'p',label:'p',unit:'MPa'},{key:'d',label:'d',unit:'mm'},{key:'t',label:'t',unit:'mm'}], output:{label:'Longitudinal Stress σl',unit:'MPa'} },
    ]
  },
  28: {
    id: 28,
    name: 'Thick Cylinder Stress Field Analysis Engine',
    domain: 'torsion',
    formulas: [
      { label: 'Radial Stress (Lamé)', latex: '\\sigma_r = A - \\frac{B}{r^2}', fn: ({A,B,r}) => A - B/(r*r), inputs: [{key:'A',label:'Lamé Constant A',unit:'MPa'},{key:'B',label:'Lamé Constant B',unit:'MPa·mm²'},{key:'r',label:'Radius r',unit:'mm'}], output:{label:'Radial Stress σr',unit:'MPa'} },
      { label: 'Hoop Stress (Lamé)', latex: '\\sigma_\\theta = A + \\frac{B}{r^2}', fn: ({A,B,r}) => A + B/(r*r), inputs: [{key:'A',label:'A',unit:'MPa'},{key:'B',label:'B',unit:'MPa·mm²'},{key:'r',label:'r',unit:'mm'}], output:{label:'Hoop Stress σθ',unit:'MPa'} },
    ]
  },
  29: {
    id: 29,
    name: 'Mechanism Mobility & Linkage Analysis System',
    domain: 'kinematics',
    formulas: [
      { label: "Grashof's Condition Check", latex: 'S + L \\leq P + Q', fn: ({S,L,P,Q}) => { const lhs=S+L; const rhs=P+Q; return lhs <= rhs ? 1 : 0; }, inputs: [{key:'S',label:'Shortest link S',unit:'mm'},{key:'L',label:'Longest link L',unit:'mm'},{key:'P',label:'Link P',unit:'mm'},{key:'Q',label:'Link Q',unit:'mm'}], output:{label:'Grashof satisfied? (1=Yes,0=No)',unit:''} },
    ]
  },
  30: {
    id: 30,
    name: 'Reciprocating Motion & Slider-Crank Engine',
    domain: 'kinematics',
    formulas: [
      { label: 'Piston Displacement', latex: 'x = r\\cos\\theta + \\frac{r^2}{l}\\cos 2\\theta', fn: ({r,l,theta_deg}) => { const t=theta_deg*Math.PI/180; return r*Math.cos(t)+(r*r/l)*Math.cos(2*t); }, inputs: [{key:'r',label:'Crank Radius r',unit:'mm'},{key:'l',label:'Con-rod Length l',unit:'mm'},{key:'theta_deg',label:'Crank Angle θ',unit:'°'}], output:{label:'Piston Displacement x',unit:'mm'} },
    ]
  },
  31: {
    id: 31,
    name: 'Motion Velocity & Speed Analysis Module',
    domain: 'kinematics',
    formulas: [
      { label: 'Velocity', latex: 'v = \\omega r', fn: ({omega,r}) => omega*r, inputs: [{key:'omega',label:'Angular Velocity ω',unit:'rad/s'},{key:'r',label:'Radius r',unit:'m'}], output:{label:'Velocity v',unit:'m/s'} },
    ]
  },
  32: {
    id: 32,
    name: 'Acceleration & Dynamic Motion Analysis Engine',
    domain: 'kinematics',
    formulas: [
      { label: 'Centripetal Acceleration', latex: 'a = \\omega^2 r', fn: ({omega,r}) => omega*omega*r, inputs: [{key:'omega',label:'ω',unit:'rad/s'},{key:'r',label:'r',unit:'m'}], output:{label:'Acceleration a',unit:'m/s²'} },
      { label: 'Coriolis Acceleration', latex: 'a_c = 2\\omega v', fn: ({omega,v}) => 2*omega*v, inputs: [{key:'omega',label:'ω',unit:'rad/s'},{key:'v',label:'v',unit:'m/s'}], output:{label:'Coriolis ac',unit:'m/s²'} },
    ]
  },
  33: {
    id: 33,
    name: 'Gear Transmission & Velocity Ratio System',
    domain: 'kinematics',
    formulas: [
      { label: 'Gear Ratio', latex: 'GR = \\frac{N_2}{N_1}', fn: ({N2,N1}) => N2/N1, inputs: [{key:'N2',label:'Driven Teeth N2',unit:''},{key:'N1',label:'Driver Teeth N1',unit:''}], output:{label:'Gear Ratio GR',unit:''} },
      { label: 'Velocity Ratio', latex: 'VR = \\frac{\\omega_1}{\\omega_2}', fn: ({w1,w2}) => w1/w2, inputs: [{key:'w1',label:'ω1 (input)',unit:'rpm'},{key:'w2',label:'ω2 (output)',unit:'rpm'}], output:{label:'Velocity Ratio VR',unit:''} },
    ]
  },
  34: {
    id: 34,
    name: 'Cam Motion & Profile Generation Module',
    domain: 'kinematics',
    formulas: [
      { label: 'Follower Velocity', latex: 'v = \\frac{dy}{dt}', fn: ({dy,dt}) => dy/dt, inputs: [{key:'dy',label:'Δy (follower displacement)',unit:'mm'},{key:'dt',label:'Δt',unit:'s'}], output:{label:'Velocity v',unit:'mm/s'} },
    ]
  },
  35: {
    id: 35,
    name: 'Flywheel Energy Storage & Fluctuation System',
    domain: 'kinematics',
    formulas: [
      { label: 'Energy Fluctuation', latex: 'E = \\frac{1}{2}I(\\omega_1^2 - \\omega_2^2)', fn: ({I,w1,w2}) => 0.5*I*(w1*w1-w2*w2), inputs: [{key:'I',label:'Mass Moment of Inertia I',unit:'kg·m²'},{key:'w1',label:'Max Speed ω1',unit:'rad/s'},{key:'w2',label:'Min Speed ω2',unit:'rad/s'}], output:{label:'Energy E',unit:'J'} },
      { label: 'Coefficient of Fluctuation', latex: 'C_s = \\frac{\\omega_1 - \\omega_2}{\\omega}', fn: ({w1,w2,w}) => (w1-w2)/w, inputs: [{key:'w1',label:'ω1',unit:'rad/s'},{key:'w2',label:'ω2',unit:'rad/s'},{key:'w',label:'Mean ω',unit:'rad/s'}], output:{label:'Cs',unit:''} },
    ]
  },
  36: {
    id: 36,
    name: 'Governor Stability & Control System',
    domain: 'kinematics',
    formulas: [
      { label: 'Centrifugal Force', latex: 'F_c = m\\omega^2 r', fn: ({m,omega,r}) => m*omega*omega*r, inputs: [{key:'m',label:'Ball Mass m',unit:'kg'},{key:'omega',label:'ω',unit:'rad/s'},{key:'r',label:'Radius r',unit:'m'}], output:{label:'Centrifugal Force Fc',unit:'N'} },
    ]
  },
  37: {
    id: 37,
    name: 'Gyroscopic Motion & Stability Engine',
    domain: 'kinematics',
    formulas: [
      { label: 'Gyroscopic Couple', latex: 'C = I\\omega\\omega_p', fn: ({I,omega,wp}) => I*omega*wp, inputs: [{key:'I',label:'Moment of Inertia I',unit:'kg·m²'},{key:'omega',label:'Spin ω',unit:'rad/s'},{key:'wp',label:'Precession ωp',unit:'rad/s'}], output:{label:'Gyroscopic Couple C',unit:'N·m'} },
    ]
  },
  38: {
    id: 38,
    name: 'Free Vibration & Natural Frequency Analyzer',
    domain: 'vibration',
    formulas: [
      { label: 'Natural Frequency', latex: 'f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}', fn: ({k,m}) => (1/(2*Math.PI))*Math.sqrt(k/m), inputs: [{key:'k',label:'Stiffness k',unit:'N/m'},{key:'m',label:'Mass m',unit:'kg'}], output:{label:'Natural Frequency f',unit:'Hz'} },
    ]
  },
  39: {
    id: 39,
    name: 'Angular Frequency & Oscillation System',
    domain: 'vibration',
    formulas: [
      { label: 'Angular Frequency', latex: '\\omega_n = \\sqrt{\\frac{k}{m}}', fn: ({k,m}) => Math.sqrt(k/m), inputs: [{key:'k',label:'k',unit:'N/m'},{key:'m',label:'m',unit:'kg'}], output:{label:'ωn',unit:'rad/s'} },
    ]
  },
  40: {
    id: 40,
    name: 'Damping & Energy Dissipation Engine',
    domain: 'vibration',
    formulas: [
      { label: 'Damping Ratio', latex: '\\zeta = \\frac{c}{c_c}', fn: ({c,cc}) => c/cc, inputs: [{key:'c',label:'Damping Coeff c',unit:'N·s/m'},{key:'cc',label:'Critical Damping cc',unit:'N·s/m'}], output:{label:'Damping Ratio ζ',unit:''} },
    ]
  },
  41: {
    id: 41,
    name: 'Logarithmic Decrement Analysis Module',
    domain: 'vibration',
    formulas: [
      { label: 'Log Decrement', latex: '\\delta = \\ln\\left(\\frac{x_1}{x_2}\\right)', fn: ({x1,x2}) => Math.log(x1/x2), inputs: [{key:'x1',label:'Amplitude x1',unit:'mm'},{key:'x2',label:'Next Amplitude x2',unit:'mm'}], output:{label:'Log Decrement δ',unit:''} },
    ]
  },
  42: {
    id: 42,
    name: 'Critical Speed & Resonance Detection System',
    domain: 'vibration',
    formulas: [
      { label: 'Critical Speed', latex: 'N_c = \\frac{1}{2\\pi}\\sqrt{\\frac{g}{\\delta}}', fn: ({g,delta}) => (1/(2*Math.PI))*Math.sqrt(g/delta), inputs: [{key:'g',label:'g',unit:'m/s²'},{key:'delta',label:'Static Deflection δ',unit:'m'}], output:{label:'Critical Speed Nc',unit:'rev/s'} },
    ]
  },
  43: {
    id: 43,
    name: 'Regression Modeling & Predictive Equation Engine',
    domain: 'experimental',
    formulas: [
      { label: 'Response (2-Factor Interaction)', latex: 'Y = b_0 + b_1X_1 + b_2X_2 + b_{12}X_1X_2', fn: ({b0,b1,b2,b12,X1,X2}) => b0+b1*X1+b2*X2+b12*X1*X2, inputs: [{key:'b0',label:'b0',unit:''},{key:'b1',label:'b1',unit:''},{key:'b2',label:'b2',unit:''},{key:'b12',label:'b12',unit:''},{key:'X1',label:'X1',unit:''},{key:'X2',label:'X2',unit:''}], output:{label:'Response Y',unit:''} },
    ]
  },
  44: {
    id: 44,
    name: 'Statistical Significance & ANOVA System',
    domain: 'experimental',
    formulas: [
      { label: 'F-Ratio', latex: 'F = \\frac{MS_b}{MS_w}', fn: ({MSb,MSw}) => MSb/MSw, inputs: [{key:'MSb',label:'Between-Group MS',unit:''},{key:'MSw',label:'Within-Group MS',unit:''}], output:{label:'F-Ratio',unit:''} },
    ]
  },
  45: {
    id: 45,
    name: 'Central Composite Experimental Design Module',
    domain: 'experimental',
    formulas: [
      { label: 'CCD Run Count', latex: 'N = 2^k + 2k + n_c', fn: ({k,nc}) => Math.pow(2,k)+2*k+nc, inputs: [{key:'k',label:'Factors k',unit:''},{key:'nc',label:'Center Points nc',unit:''}], output:{label:'Total Runs N',unit:''} },
    ]
  },
  46: {
    id: 46,
    name: 'Box–Behnken Response Surface Engine',
    domain: 'experimental',
    formulas: [
      { label: 'BBD Run Count', latex: 'N = 2k(k-1) + n_c', fn: ({k,nc}) => 2*k*(k-1)+nc, inputs: [{key:'k',label:'k',unit:''},{key:'nc',label:'nc',unit:''}], output:{label:'Total Runs N',unit:''} },
    ]
  },
  47: {
    id: 47,
    name: 'Grey Relational Multi-Objective Optimization System',
    domain: 'experimental',
    formulas: [
      { label: 'Grey Relational Coefficient', latex: '\\xi = \\frac{\\Delta_{min} + \\zeta\\Delta_{max}}{\\Delta + \\zeta\\Delta_{max}}', fn: ({Dmin,Dmax,D,zeta}) => (Dmin+zeta*Dmax)/(D+zeta*Dmax), inputs: [{key:'Dmin',label:'Δmin',unit:''},{key:'Dmax',label:'Δmax',unit:''},{key:'D',label:'Δ (current)',unit:''},{key:'zeta',label:'ζ (0.5)',unit:''}], output:{label:'GRC ξ',unit:''} },
    ]
  },
  48: {
    id: 48,
    name: 'Signal-to-Noise Ratio & Robust Design Module',
    domain: 'experimental',
    formulas: [
      { label: 'S/N Ratio (Smaller-the-Better)', latex: 'S/N = -10\\log\\left(\\frac{\\sum y^2}{n}\\right)', fn: ({ysum2,n}) => -10*Math.log10(ysum2/n), inputs: [{key:'ysum2',label:'Σy² (sum of squared obs.)',unit:''},{key:'n',label:'n (observations)',unit:''}], output:{label:'S/N Ratio (dB)',unit:'dB'} },
    ]
  },
  49: {
    id: 49,
    name: 'Engineering Objective Optimization Engine',
    domain: 'optimization',
    formulas: [
      { label: 'Specific Strength', latex: '\\frac{\\sigma}{\\rho}', fn: ({sig,rho}) => sig/rho, inputs: [{key:'sig',label:'Strength σ',unit:'MPa'},{key:'rho',label:'Density ρ',unit:'kg/m³'}], output:{label:'Specific Strength',unit:'MPa·m³/kg'} },
    ]
  },
  50: {
    id: 50,
    name: 'AI-Based Design Recommendation System',
    domain: 'optimization',
    formulas: []
  },
  51: { id:51, name:'Engineering Visualization & Graphical Dashboard', domain:'visualization', formulas:[] },
  52: { id:52, name:'Comparative Analysis & Performance Evaluation System', domain:'visualization', formulas:[] },
  53: { id:53, name:'Automated Report Generation Module', domain:'visualization', formulas:[] },
  54: { id:54, name:'Data Import/Export & CSV Processing System', domain:'visualization', formulas:[] },
  55: { id:55, name:'Project Storage & Retrieval System', domain:'visualization', formulas:[] },
  56: { id:56, name:'User Interface & Navigation Control System', domain:'visualization', formulas:[] },
}
