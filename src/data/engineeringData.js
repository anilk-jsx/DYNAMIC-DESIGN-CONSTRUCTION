export const ENGINEERING_DISCIPLINES = [
  {
    id: 'concept',
    number: '01',
    tag: 'Concept & Form',
    title: 'Architectural Concept Development',
    shortDesc: 'Creative spatial forms, artistic concepts, and visualization studies.',
    description:
      'Every distinctive project begins with a compelling idea. Our approach translates project objectives into creative forms and spatial arrangements.',
    focusOutcome: 'Translates early artistic intent into coordinated architectural massing and functional layouts.',
    capabilities: [
      'Architectural concept development',
      'Creative building forms',
      'Artistic and sculptural architecture',
      'Spatial planning',
      'Building aesthetics and functional integration',
      'Preliminary design studies',
      'Architectural visualization',
      'Design development coordination',
    ],
  },
  {
    id: 'consultancy',
    number: '02',
    tag: 'Structural Feasibility',
    title: 'Structural Engineering Consultancy',
    shortDesc: 'Structural systems and feasibility for curved, cantilevered, and sculptural forms.',
    description:
      'Innovative architecture frequently introduces complex structural challenges. Curved roofs, irregular geometries, large spans, cantilevered features, and sculptural forms require appropriate structural systems and engineering analysis.',
    focusOutcome: 'Evaluates load paths, support systems, and material behavior before detailed execution.',
    capabilities: [
      'Structural concept evaluation',
      'Structural system selection',
      'Preliminary structural feasibility studies',
      'Coordination of structural analysis and design',
      'Assessment of unconventional building geometries',
      'Structural material selection',
      'Foundation and support-system coordination',
      'Construction-stage engineering considerations',
    ],
  },
  {
    id: 'coordination',
    number: '03',
    tag: 'MEP & Site Integration',
    title: 'Engineering Design Coordination',
    shortDesc: 'Unified integration of civil, structural, MEP, lighting, and fabrication details.',
    description:
      'Architectural creativity often involves multiple engineering disciplines. We emphasize coordinated design development to integrate architectural intent with engineering requirements.',
    focusOutcome: 'Aligns building services and construction methods so architectural form remains uncompromised.',
    capabilities: [
      'Civil and structural engineering',
      'Mechanical systems',
      'Electrical systems',
      'Plumbing and drainage',
      'Lighting integration',
      'Building services',
      'Construction methodology',
      'Material and fabrication requirements',
    ],
  },
  {
    id: 'complex-forms',
    number: '04',
    tag: 'Complex Geometries',
    title: 'Engineering for Complex Architectural Forms',
    shortDesc: 'Intelligent engineering for loading, connections, detailing, and sequencing.',
    description:
      'Complex Architecture Requires Intelligent Engineering. Unconventional structures present unique challenges involving geometry, loading, fabrication, connections, materials, and construction sequencing.',
    focusOutcome: 'Bridges sculptural ambition and constructability from fabrication shop to site assembly.',
    capabilities: [
      'Structural feasibility',
      'Geometry and form development',
      'Suitable load-resisting systems',
      'Material performance',
      'Fabrication practicality',
      'Construction sequencing',
      'Architectural detailing',
      'Integration of structural and aesthetic requirements',
    ],
    complianceNote:
      'Structural calculations, certifications, and statutory submissions must be undertaken or approved by appropriately qualified professionals as required.',
  },
];

export const MATERIAL_SYSTEMS = [
  {
    id: 'rc',
    code: 'RC',
    name: 'Reinforced Concrete',
    role: 'Primary Load-Bearing & Monolithic Forms',
    summary:
      'For structural components and architectural forms requiring appropriate strength, stability, and durability.',
    applications: 'Foundations, piers, sculpted cores, retaining walls, and monolithic shells',
    strengths: 'High compressive capacity, fire resistance, and long-term structural permanence',
  },
  {
    id: 'steel',
    code: 'STL',
    name: 'Structural Steel',
    role: 'Long-Span & Sweeping Armatures',
    summary:
      'For supporting frameworks, long-span structures, customized geometries, and architectural steelwork.',
    applications: 'Wing-like roof cantilevers, primary trusses, space frames, and sculptural armatures',
    strengths: 'High strength-to-weight ratio, precision off-site fabrication, and large clear spans',
  },
  {
    id: 'gfrc',
    code: 'GFRC',
    name: 'Glass Fiber Reinforced Concrete (GFRC/GRC)',
    role: 'Architectural Cladding & Moulded Surfaces',
    summary:
      'For selected architectural cladding, decorative features, and complex surface geometries.',
    applications: 'Curved façade panels, moulded rock profiles, cornices, and textured envelopes',
    strengths: 'Lighter than precast concrete with crisp surface detail and weather durability',
  },
  {
    id: 'frp',
    code: 'FRP',
    name: 'Fiber Reinforced Polymer (FRP)',
    role: 'Lightweight Sculptural Elements',
    summary:
      'For suitable lightweight sculptural elements, themed components, and specialized architectural features.',
    applications: 'Themed motifs, organic canopies, figurative sculptures, and intricate decorative pieces',
    strengths: 'Low dead load on primary structure, corrosion immunity, and complex curvature fidelity',
  },
  {
    id: 'finishes',
    code: 'FIN',
    name: 'Specialized Finishes',
    role: 'Surface Texture & Narrative Realism',
    summary:
      'For creating textures, visual effects, natural rock appearances, and themed architectural surfaces.',
    applications: 'Carved stone textures, earthen lime plasters, weathered rockwork, and patina coatings',
    strengths: 'Tailored aesthetic character integrated with protective exterior weather sealing',
  },
  {
    id: 'hybrid',
    code: 'HYB',
    name: 'Hybrid Construction Systems',
    role: 'Multi-Material Structural Synthesis',
    summary:
      'For projects where combinations of materials and techniques provide an effective solution.',
    applications: 'Steel-framed roofs over RC cores clad in GFRC rockwork and FRP sculptural accents',
    strengths: 'Balances structural efficiency, fabrication speed, budget control, and visual impact',
  },
];
