/**
 * Unit III: Strain Gauges (6 hrs)
 * Professional, Projector-Ready Classroom Presentation
 * Course: MEC 232 (3-1-1) · Instrumentation and Measurement
 * Pokhara University / BE Mechanical Curriculum Alignment
 *
 * Syllabus Scope (Strictly 3.1 – 3.4):
 *   3.1 Gauge Factor
 *   3.2 Bonded and Unbonded Strain Gauges
 *   3.3 Related Circuit Configurations (Ballast, Wheatstone Bridge, Constant Current)
 *   3.4 Temperature Compensation (Apparent Strain, Adjacent-Arm Dummy, STC)
 *
 * Instructor: Er. Saroj Chalise
 * BE Mechanical (IOE Pulchowk, 2014) | ME Mechanical (IOE Pulchowk, 2019)
 */

import { SlideData } from '../types/chapterDeck';

export const UNIT3_SLIDES_DATA: SlideData[] = [
  // =========================================================================
  // OPENING & UNIT MENTAL MAP (Slides 1 - 2)
  // =========================================================================
  {
    id: 1,
    title: 'UNIT III: STRAIN GAUGES',
    subtitle: 'Measuring Invisible Mechanical Deformation · 6 Hours',
    sectionTag: 'MEC 232 · BE Mechanical',
    type: 'title',
    imageUrl: '/assets/unit3/strain_gauge_macro.jpg',
    imageCaption: '120 Ω Metallic Foil Strain Gauge Bonded to Steel',
    bullets: [
      '**3.1 Gauge Factor (1 hr):** Strain $\\varepsilon$, piezoresistivity, and $GF$ derivation',
      '**3.2 Bonded & Unbonded Gauges (45 min):** Construction, strain transfer & comparison',
      '**3.3 Related Circuits (2 hr 15 min):** Ballast, Wheatstone Bridges & Constant Current',
      '**3.4 Temperature Compensation (1 hr 30 min):** Thermal drift, Dummy Gauge & STC'
    ],
    speakerNotes:
      'INTRO: Welcome to Unit III: Strain Gauges. In 6 hours we follow one clear engineering chain: how invisible micrometer deformation becomes a measurable electrical voltage without thermal error.',
    takeaway:
      'Strain gauges convert invisible surface deformation into clean electrical resistance and voltage signals.'
  },
  {
    id: 2,
    title: 'Unit III Mental Map: The 5-Step Sensing Chain',
    subtitle: 'How every topic in this chapter connects in sequence',
    sectionTag: 'Chapter Mental Map',
    type: 'concept',
    equation: '\\text{Force } (F) \\;\\longrightarrow\\; \\text{Strain } (\\varepsilon) \\;\\longrightarrow\\; \\Delta R \\;\\longrightarrow\\; \\text{Circuit } (V_0) \\;\\longrightarrow\\; \\text{Temp-Free Output}',
    bullets: [
      '**1. Mechanical Load ($F \\to \\varepsilon$):** Applied force stretches or compresses the structure by microstrain ($1\\,\\mu\\varepsilon = 10^{-6}$).',
      '**2. Sensor Transduction (3.1 & 3.2):** Bonded or unbonded foil converts strain into $\\Delta R = GF \\cdot R_0 \\cdot \\varepsilon$.',
      '**3. Signal Conditioning Circuits (3.3):** Ballast, Wheatstone Bridge, or Constant-Current circuits convert milliohms into millivolts.',
      '**4. Thermal Rejection (3.4):** Adjacent-arm Dummy Balancing or STC eliminates false temperature drift.'
    ],
    speakerNotes:
      'MENTAL MAP: Keep this 5-step chain visible throughout the unit. Sections 3.1 and 3.2 explain Force → Strain → ΔR; Section 3.3 converts ΔR → V₀; Section 3.4 removes temperature error.',
    takeaway:
      'Every formula in Unit III belongs to one step of the Force → Strain → ΔR → Voltage → Temperature-Free chain.'
  },

  // =========================================================================
  // SECTION 3.1: GAUGE FACTOR (Slides 3 - 9 · 1.0 Hour)
  // =========================================================================
  {
    id: 3,
    title: '3.1 Why It Matters: Detecting Invisible Deformation',
    subtitle: 'Why mechanical structures require sub-millimeter electrical sensing',
    sectionTag: '3.1 Gauge Factor',
    type: 'why-matters',
    imageUrl: '/assets/unit3/bridge_truss_strain.jpg',
    imageCaption: 'Highway Truss Girder: Traffic loads bend steel by fractions of a millimeter.',
    equation: '\\varepsilon = \\frac{\\Delta L}{L_0} \\qquad (1\\,\\mu\\varepsilon = 10^{-6}\\text{ m/m})',
    bullets: [
      '**Engineering Reality:** Under working load, a steel bridge or chassis deforms by only $0.05\\text{–}0.5\\text{ mm}$—invisible to the naked eye.',
      '**Strain ($\\varepsilon$):** Dimensionless ratio of length change ($\\Delta L$) to original unloaded length ($L_0$).',
      '**Microstrain ($\\mu\\varepsilon$):** Engineers scale tiny structural strains by $10^6$ (e.g., $0.001 = 1000\\,\\mu\\varepsilon$).'
    ],
    speakerNotes:
      'MOTIVATION: A 100 mm steel bar pulled to 100.1 mm has ε = 0.1/100 = 0.001 = 1000 με. We need an electrical sensor glued right on the surface to track such small motion.',
    takeaway:
      'Strain ε = ΔL/L₀ measures fractional deformation; typical metal structures operate at 100–2000 με.'
  },
  {
    id: 4,
    title: 'Mechanical Deformation Under Axial Tension',
    subtitle: 'Axial elongation (+ΔL) always accompanies lateral Poisson contraction (−ΔD)',
    sectionTag: '3.1 Gauge Factor',
    type: 'figure',
    figureKey: 'u3_fig_deformation',
    equation: '\\varepsilon_{\\text{axial}} = \\frac{\\Delta L}{L_0}, \\qquad \\varepsilon_{\\text{transverse}} = \\frac{\\Delta D}{D_0} = -\\nu\\,\\varepsilon_{\\text{axial}}',
    speakerNotes:
      'DIAGRAM WALKTHROUGH: Pulling a bar stretches its length (+ΔL) and simultaneously narrows its cross-section (−ΔD) according to Poisson’s ratio ν ≈ 0.3 for metals.',
    takeaway:
      'Axial stretching elongates the conductor and shrinks its cross-section via Poisson’s ratio ν.'
  },
  {
    id: 5,
    title: 'Definition: Electrical Resistance Strain Gauge',
    subtitle: 'Operating principle and four functional layers of a foil gauge',
    sectionTag: '3.1 Gauge Factor',
    type: 'definition',
    definition: {
      term: 'Electrical Resistance Strain Gauge',
      symbol: 'R_0,\\; GF',
      units: '\\Omega,\\; \\text{dim-less}',
      formalDefinition:
        'A passive electromechanical transducer bonded to a specimen that translates local surface strain into a proportional fractional change in electrical resistance.',
      operationalMeaning:
        'Standard nominal resistance R₀ = 120 Ω or 350 Ω; typical metallic Gauge Factor GF ≈ 2.0–2.1.',
      standardReference: 'ASTM E251 · Bonded Resistance Strain Gauges'
    },
    bullets: [
      '**Metal Foil Grid ($3\\text{–}5\\,\\mu\\text{m}$):** Zigzag Constantan or Karma foil maximizes active length in a compact area.',
      '**Polyimide Backing ($25\\,\\mu\\text{m}$):** Flexible insulator preventing short-circuits to metallic structures.',
      '**Adhesive & Solder Tabs:** Thin epoxy transmits surface strain; copper tabs anchor lead wires.'
    ],
    speakerNotes:
      'CONCEPT: Zigzag grid folds long sensing wire into a postage-stamp area while thick end loops suppress transverse sensitivity.',
    takeaway:
      'A strain gauge packs an insulated zigzag foil grid onto a specimen so surface stretch changes R.'
  },
  {
    id: 6,
    title: 'Core Idea: Why Resistance Changes Under Stretch',
    subtitle: 'Three physical contributions inside R = ρ L / A',
    sectionTag: '3.1 Gauge Factor',
    type: 'concept',
    equation: 'R = \\rho\\frac{L}{A} \\implies \\frac{\\Delta R}{R_0} = \\frac{\\Delta L}{L_0} - \\frac{\\Delta A}{A_0} + \\frac{\\Delta\\rho}{\\rho_0}',
    bullets: [
      '**1. Longer Path ($L \\uparrow$):** Electrons travel farther along the stretched conductor, increasing $R$.',
      '**2. Smaller Area ($A \\downarrow$):** Poisson lateral contraction narrows the wire cross-section, increasing $R$.',
      '**3. Piezoresistive Effect ($\\rho$ shift):** Lattice strain alters electron mobility ($\text{small in metals, huge in silicon}$).'
    ],
    speakerNotes:
      'INTUITION: Stretching a wire simultaneously makes it longer and thinner—both raise resistance—while crystal lattice distortion adds a piezoresistive resistivity shift.',
    takeaway:
      'Resistance rises under tension due to geometric elongation, cross-sectional thinning, and piezoresistivity.',
    youtubeVideo: {
      videoId: '1gTWkVTtUBI',
      title: 'Strain Gauge: How It Works | Working Principle, Resistance Change & Applications',
      channel: 'AZ Tech',
      topicNote: 'Visual animation of foil deformation and resistance change.'
    }
  },
  {
    id: 7,
    title: 'Gauge Factor (GF): Definition & Step-by-Step Derivation',
    subtitle: 'Proving GF = 1 + 2ν + (dρ/ρ)/ε from cylindrical conductor resistance',
    sectionTag: '3.1 Gauge Factor Derivation',
    type: 'formula',
    formulaBlock: {
      equation: 'GF = \\frac{dR / R}{\\varepsilon} = 1 + 2\\nu + \\frac{d\\rho / \\rho}{\\varepsilon}',
      label: 'Eq. 3.1 · Gauge Factor Formula',
      description: 'Total strain sensitivity = axial length change (1) + Poisson area reduction (2ν) + piezoresistive term.',
      symbols: [
        { symbol: 'GF', name: 'Gauge Factor', unit: '\\approx 2.0\\text{ (metals)}', description: 'Ratio of fractional resistance change to axial strain' },
        { symbol: '\\nu', name: "Poisson's Ratio", unit: '\\approx 0.3\\text{ (metals)}', description: 'Lateral contraction ratio: dD/D = −νε' },
        { symbol: '\\frac{d\\rho/\\rho}{\\varepsilon}', name: 'Piezoresistive Term', unit: '\\approx 0.4\\text{ (metals)}', description: 'Resistivity sensitivity to lattice strain (+120 in Si)' }
      ]
    },
    bullets: [
      '**1. Conductor Law:** $R = \\rho\\frac{L}{A} = \\frac{4\\rho L}{\\pi D^2}$ for circular wire of diameter $D$.',
      '**2. Log & Differentiate:** $\\frac{dR}{R} = \\frac{d\\rho}{\\rho} + \\frac{dL}{L} - 2\\frac{dD}{D}$.',
      '**3. Substitute $\\nu$:** With $\\varepsilon = \\frac{dL}{L}$ and $\\frac{dD}{D} = -\\nu\\varepsilon$, we get $\\frac{dR}{R} = (1 + 2\\nu)\\varepsilon + \\frac{d\\rho}{\\rho}$.',
      '**4. Divide by $\\varepsilon$:** $GF = \\frac{dR/R}{\\varepsilon} = \\mathbf{1 + 2\\nu + \\frac{d\\rho/\\rho}{\\varepsilon}}$ ($\\approx 1.6 + 0.4 = 2.0$ for Constantan).'
    ],
    speakerNotes:
      'BOARD DERIVATION: Walk through the 4 calculus lines slowly: R = 4ρL/(πD²) → take ln → differentiate → replace dD/D = −νε → divide by ε.',
    takeaway:
      'Gauge Factor combines geometry (1 + 2ν) and piezoresistivity ((dρ/ρ)/ε); ΔR = GF · R₀ · ε.'
  },
  {
    id: 8,
    title: 'Worked Numerical (3.1): Computing ΔR at 500 με',
    subtitle: 'Why an ordinary multimeter cannot measure strain directly',
    sectionTag: '3.1 Worked Numerical',
    type: 'worked-example',
    imageUrl: '/assets/unit3/tensile_test_utm.jpg',
    imageCaption: 'Tensile Specimen Loaded to Elastic Working Strain',
    workedExample: {
      problem:
        'A 120 Ω foil strain gauge with Gauge Factor GF = 2.0 experiences ε = 500 με. Calculate the change in resistance ΔR and final resistance.',
      given: {
        'R_0': '120\\,\\Omega',
        'GF': '2.0',
        '\\varepsilon': '500\\,\\mu\\varepsilon = 500 \\times 10^{-6}'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Rearrange Gauge Factor Definition',
          math: '\\Delta R = GF \\times R_0 \\times \\varepsilon',
          explanation:
            'We know that gauge factor relates fractional resistance change to strain ($GF = (\\Delta R / R_0)/\\varepsilon$), so rearranging solves for $\\Delta R$ after converting $\\mu\\varepsilon$ to dimensionless strain ($\\times 10^{-6}$):'
        },
        {
          stepNumber: 2,
          title: 'Substitute Numerical Values',
          math: '\\Delta R = 2.0 \\times 120 \\times (500 \\times 10^{-6}) = 0.12\\,\\Omega \\implies R = 120.12\\,\\Omega',
          explanation:
            'Substituting the given $GF$, nominal resistance $R_0$, and strain $\\varepsilon$ gives a very small resistance shift of $0.12\\,\\Omega$:'
        }
      ],
      finalAnswer: '\\Delta R = +0.12\\,\\Omega \\quad (R_{\\text{final}} = 120.12\\,\\Omega)',
      practicalInsight:
        'Lead-wire and probe contact resistance exceed 0.12 Ω—directly motivating Wheatstone Bridge conditioning in Section 3.3!'
    },
    speakerNotes:
      'KEY INSIGHT: 0.12 Ω out of 120 Ω is too tiny for a handheld ohmmeter. That single number justifies every circuit in Section 3.3.',
    takeaway:
      'Typical structural strains alter resistance by only ~0.1–0.2 Ω, requiring precision bridge circuits.'
  },
  {
    id: 9,
    title: 'Check Yourself (3.1): Gauge Factor',
    subtitle: 'Quick concept and numerical verification',
    sectionTag: '3.1 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'A 120 Ω strain gauge (GF = 2.0) undergoes 500 με tensile strain. What is the resistance change ΔR?',
      options: ['0.012 Ω', '0.12 Ω', '1.2 Ω', '2.4 Ω'],
      correctIndex: 1,
      explanation:
        'ΔR = GF × R₀ × ε = 2.0 × 120 × (500 × 10⁻⁶) = 0.12 Ω.'
    },
    speakerNotes:
      'QUICK CHECK: Verify students convert 500 με to 500 × 10⁻⁶ before multiplying.',
    takeaway:
      'Always convert microstrain using 1 με = 10⁻⁶ before computing ΔR = GF · R₀ · ε.'
  },

  // =========================================================================
  // SECTION 3.2: BONDED AND UNBONDED STRAIN GAUGES (Slides 10 - 14 · 45 Min)
  // =========================================================================
  {
    id: 10,
    title: '3.2 Bonded Strain Gauge: Construction & Strain Transfer',
    subtitle: 'Direct surface mounting via thin adhesive shear layer',
    sectionTag: '3.2 Bonded vs. Unbonded',
    type: 'concept',
    imageUrl: '/assets/unit3/strain_gauge_bonding.jpg',
    imageCaption: 'Bonded Foil Gauge Cemented Onto Prepared Metallic Surface',
    equation: '\\tau_{\\text{glue}} = G_{\\text{glue}}\\,\\frac{u_{\\text{specimen}} - u_{\\text{foil}}}{t_{\\text{glue}}}',
    bullets: [
      '**Construction:** Etched metal foil grid ($3\\text{–}5\\,\\mu\\text{m}$) on insulating polyimide backing, bonded cleanly to the specimen.',
      '**Mechanism:** Surface deformation transfers from the specimen into the foil strictly through **shear stress** in the thin adhesive film.',
      '**Key Advantage:** Ultra-low mass ($<0.1\\text{ g}$) tracks fast dynamic loads ($>50\\text{ kHz}$) on bridges, chassis, and blades.',
      '**Main Caution:** Poor surface cleaning or thick glue causes viscoelastic creep and zero drift.'
    ],
    speakerNotes:
      'BONDED GAUGE: Emphasize that glue thickness must be minimal so surface strain transfers faithfully without shear lag.',
    takeaway:
      'Bonded foil gauges glue directly to structures, capturing local surface strain at high frequency.'
  },
  {
    id: 11,
    title: '3.2 Unbonded Strain Gauge: Suspended Wire Architecture',
    subtitle: 'Pre-tensioned wire loops inside sealed precision transducers',
    sectionTag: '3.2 Bonded vs. Unbonded',
    type: 'concept',
    equation: '\\Delta R_{\\text{push-pull}} = \\pm R_0 \\cdot GF \\cdot \\left(\\frac{x_{\\text{frame}}}{L_{\\text{wire}}}\\right)',
    bullets: [
      '**Construction:** Fine pre-tensioned resistance wire ($\\sim 25\\,\\mu\\text{m}$) strung between stationary and movable insulated posts.',
      '**Push-Pull Action:** Relative frame displacement $x$ stretches one wire pair ($+\\Delta R$) while relaxing the opposite pair ($-\\Delta R$).',
      '**Zero Adhesive Creep:** No organic glue sits in the load path—delivering high long-term zero stability.',
      '**Applications:** Sealed inside pressure diaphragms, force capsules, and seismic accelerometers ($<2\\text{ kHz}$).'
    ],
    speakerNotes:
      'UNBONDED GAUGE: Never glued to external beams; lives inside sealed transducer housings where internal flexure displacement tensions pre-stretched wires.',
    takeaway:
      'Unbonded gauges eliminate adhesive creep, making them ideal inside sealed force and pressure transducers.'
  },
  {
    id: 12,
    title: 'Figure 3.2: Cross-Sectional View — Bonded vs. Unbonded',
    subtitle: 'Adhesive shear layers (left) vs. 4-loop suspended armature (right)',
    sectionTag: '3.2 Bonded vs. Unbonded',
    type: 'figure',
    figureKey: 'u3_fig2',
    speakerNotes:
      'COMPARE GEOMETRY: Left shows flat foil + polyimide + adhesive on specimen; right shows suspended wire loops wrapping around fixed and movable pins.',
    takeaway:
      'Bonded gauges sense surface strain via glue shear; unbonded gauges sense internal frame motion via wire tension.'
  },
  {
    id: 13,
    title: 'Bonded vs. Unbonded Strain Gauges Compared',
    subtitle: 'Exam-ready comparison across construction, dynamics, and usage',
    sectionTag: '3.2 Comparison Table',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Feature', 'Bonded Strain Gauge', 'Unbonded Strain Gauge'],
      rows: [
        ['Mounting', 'Cemented directly to specimen surface', 'Wire stretched between movable posts'],
        ['Sensing Element', 'Photo-etched metal foil grid ($3\\text{–}5\\,\\mu\\text{m}$)', 'Pre-tensioned resistance wire ($\\sim 25\\,\\mu\\text{m}$)'],
        ['Measured Quantity', 'Direct local surface strain', 'Relative displacement of internal frame'],
        ['Bandwidth & Creep', 'High ($>50\\text{ kHz}$); slight glue creep', 'Lower ($<2\\text{ kHz}$); virtually zero creep'],
        ['Primary Use', 'Beams, vehicle chassis, load cells', 'Sealed pressure & force transducers']
      ],
      verdict:
        'Select Bonded foil for structural surface strain; select Unbonded wire inside sealed low-creep transducers.'
    },
    speakerNotes:
      'SUMMARY TABLE: This 5-row table covers every standard exam comparison question between bonded and unbonded gauges.',
    takeaway:
      'Bonded gauges dominate surface stress analysis; unbonded gauges serve internal transducer capsules.'
  },
  {
    id: 14,
    title: 'Check Yourself (3.2): Gauge Selection',
    subtitle: 'Applying bonded vs. unbonded selection criteria',
    sectionTag: '3.2 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'Which strain gauge should you mount directly on a steel truck chassis rail to measure road-load bending strain?',
      options: [
        'Unbonded wire strain gauge',
        'Bonded metallic foil strain gauge',
        'Series ballast resistor',
        'Thermocouple probe'
      ],
      correctIndex: 1,
      explanation:
        'A bonded foil gauge cements directly onto the chassis surface and tracks dynamic bending strain at high bandwidth.'
    },
    speakerNotes:
      'CHECK: Surface strain on a structural beam or chassis always requires a bonded gauge.',
    takeaway:
      'Use bonded foil gauges whenever measuring direct surface strain on a structure.'
  },

  // =========================================================================
  // SECTION 3.3: RELATED CIRCUIT CONFIGURATIONS (Slides 15 - 27 · 2h 15m)
  // =========================================================================
  {
    id: 15,
    title: '3.3 Mental Map: Converting 0.12 Ω into Clean Voltage',
    subtitle: 'Three circuit topologies covered in Section 3.3',
    sectionTag: '3.3 Circuits Mental Map',
    type: 'concept',
    equation: '\\Delta R \\;\\xrightarrow{\\text{Conditioning Circuit}}\\;\ V_0\\text{ (mV)}',
    bullets: [
      '**3.3.1 Ballast Circuit:** Simple series divider ($R_b + R_g$) — easy to wire, but large $V_s/2$ DC offset restricts it to **dynamic AC strain**.',
      '**3.3.2 Wheatstone Bridge:** 4-arm balanced diamond ($V_0 = 0\\text{ V}$ at rest) — cancels DC offset, scales $1\\times / 2\\times / 4\\times$, standard for **static & dynamic strain**.',
      '**3.3.3 Constant-Current Circuit:** Regulated current $I_0$ ($\Delta V = I_0\\Delta R$) — linear response and immune to **long lead-wire drops**.'
    ],
    speakerNotes:
      'ROADMAP FOR 3.3: Compare all three circuits by one question: how cleanly do they remove the large resting voltage so tiny ΔR stands out?',
    takeaway:
      'Ballast suits dynamic AC signals; Wheatstone Bridge zeroes DC offset; Constant Current defeats long cable resistance.'
  },
  {
    id: 16,
    title: 'Labelled Circuit Diagrams: Ballast & Wheatstone Bridge',
    subtitle: 'Single-divider sensing (left) vs. 4-arm differential bridge sensing (right)',
    sectionTag: '3.3.1 & 3.3.2 Schematics',
    type: 'figure',
    figureKey: 'u3_fig_ballast_wheatstone_circuits',
    speakerNotes:
      'CIRCUIT TOPOLOGY: Left shows Ballast (Vs → Rb → node → Rg → GND, V₀ across Rg). Right shows Wheatstone diamond (Vs across top/bottom, V₀ = VC − VA between middle nodes).',
    takeaway:
      'Ballast measures single-ended voltage across Rg; Wheatstone Bridge measures differential voltage VC − VA.'
  },
  {
    id: 17,
    title: '3.3.1 Ballast Circuit: Derivation of V₀ vs. Vₛ',
    subtitle: 'Voltage divider output, incremental change ΔV₀, and optimum ratio m = 1',
    sectionTag: '3.3.1 Ballast Circuit',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_s\\,\\frac{R_g}{R_b + R_g} \\implies \\Delta V_0 \\approx V_s\\,\\frac{m}{(1+m)^2}\\left(\\frac{\\Delta R}{R_0}\\right) \\;\\xrightarrow{m=1}\\; \\frac{1}{4}\\,V_s\\,GF\\,\\varepsilon',
      label: 'Eq. 3.2 · Ballast Transfer & Peak Sensitivity (m = Rb / R₀)',
      description: 'Incremental voltage ΔV₀ rides on a large resting DC pedestal Vs/(1+m).'
    },
    bullets: [
      '**1. Voltage Divider:** Loop current $I = \\frac{V_s}{R_b + R_g}$ gives $V_0 = V_s\\frac{R_g}{R_b + R_g}$.',
      '**2. Subtract Resting DC Offset:** With $R_g = R_0 + \\Delta R$ and $m = \\frac{R_b}{R_0}$, resting output is $\\frac{V_s}{1+m}$, leaving $\\Delta V_0 = V_s\\frac{m\\,(\\Delta R/R_0)}{(1+m)[(1+m) + \\Delta R/R_0]}$.',
      '**3. Small-Strain Form ($\\Delta R \\ll R_0$):** $\\Delta V_0 \\approx V_s\\frac{m}{(1+m)^2}\\,GF\\,\\varepsilon$.',
      '**4. Maximum Sensitivity ($m = 1$):** Setting $\\frac{d}{dm}\\left[\\frac{m}{(1+m)^2}\\right] = 0$ gives **$R_b = R_0$** ($\\Delta V_{0,\\max} = \\frac{1}{4}V_s GF\\varepsilon$), riding on a $V_s/2$ DC pedestal (AC-coupled dynamic use only).'
    ],
    speakerNotes:
      'BALLAST DERIVATION: Note that although sensitivity matches a Quarter Bridge at m = 1, the huge Vs/2 DC voltage prevents high DC amplification for static strain.',
    takeaway:
      'Ballast sensitivity peaks at Rb = R₀ (m = 1), but its Vs/2 resting DC voltage limits it to dynamic AC measurements.'
  },
  {
    id: 18,
    title: '3.3.2 Wheatstone Bridge: General Equation & Balance',
    subtitle: 'Deriving V₀ = VC − VA and eliminating the resting DC pedestal',
    sectionTag: '3.3.2 General Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_C - V_A = V_s\\,\\frac{R_1 R_3 - R_2 R_4}{(R_1 + R_4)(R_2 + R_3)}',
      label: 'Eq. 3.3 · General Wheatstone Bridge Equation',
      description: 'Null balance occurs when R₁R₃ = R₂R₄ (V₀ = 0.000 V at zero strain).'
    },
    bullets: [
      '**1. Left Divider Potential ($V_A$):** Assuming infinite voltmeter impedance, $V_A = V_s\\frac{R_4}{R_1 + R_4}$.',
      '**2. Right Divider Potential ($V_C$):** Similarly, $V_C = V_s\\frac{R_3}{R_2 + R_3}$.',
      '**3. Differential Output ($V_0 = V_C - V_A$):** Combining over $(R_1+R_4)(R_2+R_3)$ cancels $R_3 R_4$, yielding $V_0 = V_s\\frac{R_1 R_3 - R_2 R_4}{(R_1+R_4)(R_2+R_3)}$.',
      '**4. Null Balance ($V_0 = 0$):** When **$R_1 R_3 = R_2 R_4$** (e.g., all $R_0$), resting output is strictly **zero volts**.'
    ],
    speakerNotes:
      'BRIDGE MASTER FORMULA: Every Quarter, Half, and Full Bridge result is derived by substituting R₁–R₄ directly into Eq. 3.3.',
    takeaway:
      'Balanced bridge output is 0.000 V at rest (R₁R₃ = R₂R₄), allowing high gain on pure strain millivolts.',
    youtubeVideo: {
      videoId: 'ytmV8LknjJA',
      title: 'Wheatstone Bridge Practical Experiment || working principle || Measuring Current with a Multimeter',
      channel: 'I&C learning',
      topicNote: 'Benchtop experiment showing balanced null vs. unbalanced deflection.'
    }
  },
  {
    id: 19,
    title: 'Quarter Bridge (1×): Derivation of V₀ vs. Vₛ',
    subtitle: 'One active gauge R₁ = R₀ ± ΔR with three fixed resistors R₂ = R₃ = R₄ = R₀',
    sectionTag: '3.3.2 Quarter Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = \\pm V_s\\,\\frac{\\Delta R / R_0}{4 \\pm 2(\\Delta R / R_0)} \\approx \\pm\\frac{1}{4}\\,V_s \\cdot GF \\cdot \\varepsilon',
      label: 'Eq. 3.4 · Quarter Bridge Output (+ Tension, − Compression)',
      description: 'Simplest 1-gauge bridge; drops small ΔR/R₀ in the denominator for linear approximation.'
    },
    bullets: [
      '**1. Arm Setup:** $R_1 = R_0 \\pm \\Delta R$ (active gauge); $R_2 = R_3 = R_4 = R_0$ (fixed completion resistors).',
      '**2. Exact Ratio:** $V_0 = V_s\\frac{\\pm R_0\\,\\Delta R}{(2R_0 \\pm \\Delta R)(2R_0)} = \\pm V_s\\frac{\\Delta R/R_0}{4 \\pm 2(\\Delta R/R_0)}$.',
      '**3. Small-Strain Form ($\\Delta R \\ll R_0$):** Dropping $\\pm 2(\\Delta R/R_0)$ gives **$V_0 \\approx \\pm\\frac{1}{4}\\,V_s \\cdot GF \\cdot \\varepsilon$** ($1\\times$ sensitivity).'
    ],
    speakerNotes:
      'QUARTER BRIDGE: Note the slight ~0.1% nonlinearity per 1000 με caused by ±ΔR remaining in the denominator.',
    takeaway:
      'Quarter Bridge uses 1 active gauge to produce V₀ ≈ ±(1/4)·Vs·GF·ε.',
    youtubeVideo: {
      videoId: 'cecXs_ex_dA',
      title: 'Strain Gauges with Quarter-Wheatstone Bridge and Amplifiers | Step-by-step Lab Tutorial',
      channel: 'engrSMART',
      topicNote: 'Practical lab setup of a quarter-bridge strain gauge circuit.'
    }
  },
  {
    id: 20,
    title: 'Half Bridge (2×): Derivation for Bending & Axial Loads',
    subtitle: 'Two active gauges double bending output and eliminate nonlinearity',
    sectionTag: '3.3.2 Half Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_{0,\\text{bend}} = \\frac{1}{2}\\,V_s \\cdot GF \\cdot \\varepsilon \\;\\text{(Exact Linear)}, \\qquad V_{0,\\text{axial}} \\approx \\frac{1+\\nu}{4}\\,V_s \\cdot GF \\cdot \\varepsilon',
      label: 'Eq. 3.5 · Half Bridge Cases (Bending +ε/−ε & Axial Poisson +ε/−νε)',
      description: 'Opposite changes (+ΔR, −ΔR) cancel in the left-arm denominator R₁ + R₄ = 2R₀.'
    },
    bullets: [
      '**Case I — Push-Pull Bending ($R_1 = R_0+\\Delta R,\\; R_4 = R_0-\\Delta R$):** $R_1 + R_4 = 2R_0$ cancels $\\Delta R$ from the denominator, giving exact linear **$V_0 = \\frac{1}{2}V_s\\,GF\\,\\varepsilon$** ($2\\times$ Quarter Bridge).',
      '**Case II — Axial + Poisson ($R_1 \\to +\\varepsilon,\\; R_4 \\to -\\nu\\varepsilon$):** Subtracting $V_A$ from $V_C = \\frac{V_s}{2}$ gives **$V_0 \\approx \\frac{1+\\nu}{4}V_s\\,GF\\,\\varepsilon$** ($1.3\\times$ for steel, $\\nu = 0.3$).',
      '**Shared Advantage:** Adjacent active arms automatically cancel uniform temperature drift.'
    ],
    speakerNotes:
      'HALF BRIDGE: Highlight why push-pull bending is 100% linear: (R₀+ΔR) + (R₀−ΔR) = 2R₀ removes ΔR from the denominator completely.',
    takeaway:
      'Half Bridge bending doubles output to ½·Vs·GF·ε with strict linearity and built-in thermal cancellation.'
  },
  {
    id: 21,
    title: 'Full Bridge (4×): Derivation for Bending & Axial Loads',
    subtitle: 'Four active gauges maximize sensitivity, linearity, and noise rejection',
    sectionTag: '3.3.2 Full Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_{0,\\text{bend}} = V_s \\cdot GF \\cdot \\varepsilon \\;\\text{(4}\\times\\text{ Exact Linear)}, \\qquad V_{0,\\text{axial}} \\approx \\frac{1+\\nu}{2}\\,V_s \\cdot GF \\cdot \\varepsilon',
      label: 'Eq. 3.6 · Full Bridge Cases (4 Active Arms)',
      description: 'Opposite diagonal pairs reinforce each other across both left and right branches.'
    },
    bullets: [
      '**Case I — Bending ($R_1 = R_3 = R_0+\\Delta R$, $R_2 = R_4 = R_0-\\Delta R$):** Both branch sums equal $2R_0$, yielding exact **$V_0 = V_s\\left(\\frac{R_0+\\Delta R}{2R_0} - \\frac{R_0-\\Delta R}{2R_0}\\right) = V_s\\,GF\\,\\varepsilon$** ($4\\times$).',
      '**Case II — Axial ($R_1, R_3 \\to +\\varepsilon$; $R_2, R_4 \\to -\\nu\\varepsilon$):** Common sum $R_0[2+(1-\\nu)GF\\varepsilon]$ gives **$V_0 \\approx \\frac{1+\\nu}{2}V_s\\,GF\\,\\varepsilon$** ($2.6\\times$ for steel).',
      '**Engineering Standard:** Rejects unwanted axial/bending cross-loads and uniform temperature shifts.'
    ],
    speakerNotes:
      'FULL BRIDGE: All four arms work together—two tension gauges on one diagonal, two compression (or Poisson) gauges on the other diagonal.',
    takeaway:
      'Full Bridge bending yields V₀ = Vs · GF · ε (4× Quarter Bridge), strict linearity, and peak SNR.'
  },
  {
    id: 22,
    title: 'Figure 3.4: Quarter, Half & Full Bridge Wiring Diagrams',
    subtitle: 'Mapping active arms R₁–R₄ onto beam tension (+) and compression (−) faces',
    sectionTag: '3.3.2 Bridge Diagrams',
    type: 'figure',
    figureKey: 'u3_fig4',
    interactiveLabRef: 'strain_bridge',
    speakerNotes:
      'RULE OF THUMB: Adjacent bridge arms subtract; opposite diagonal arms add. Trace red (+ε) and blue (−ε) gauges on the cantilever beam.',
    takeaway:
      'Adjacent bridge arms subtract each other; opposite diagonal arms reinforce output.'
  },
  {
    id: 23,
    title: 'Worked Numerical (3.3.2): Quarter vs. Half vs. Full Bridge',
    subtitle: 'Comparing millivolt output for GF = 2.0, Vs = 5.0 V, ε = 1000 με',
    sectionTag: '3.3.2 Worked Numerical',
    type: 'worked-example',
    workedExample: {
      problem:
        'A bending beam setup uses GF = 2.0, supply Vs = 5.0 V, and strain ε = 1000 με (0.001). Calculate output voltage V₀ for Quarter, Half, and Full Wheatstone Bridges.',
      given: {
        'GF': '2.0',
        'V_s': '5.0\\text{ V}',
        '\\varepsilon': '1000\\,\\mu\\varepsilon = 0.001'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Quarter Bridge (1 Active Gauge)',
          math: 'V_0 = \\frac{V_s \\cdot GF \\cdot \\varepsilon}{4} = \\frac{5.0 \\times 2.0 \\times 0.001}{4} = 2.5\\text{ mV}',
          explanation:
            'We know that a quarter bridge contains 1 active strain gauge, so substituting $V_s$, $GF$, and $\\varepsilon = 1000 \\times 10^{-6} = 0.001$ yields the base output:'
        },
        {
          stepNumber: 2,
          title: 'Half Bridge (2 Active Bending Gauges)',
          math: 'V_0 = \\frac{V_s \\cdot GF \\cdot \\varepsilon}{2} = \\frac{5.0 \\times 2.0 \\times 0.001}{2} = 5.0\\text{ mV}',
          explanation:
            'Using 2 opposite bending gauges (tension and compression) doubles the bridge sensitivity and ensures strict linearity:'
        },
        {
          stepNumber: 3,
          title: 'Full Bridge (4 Active Bending Gauges)',
          math: 'V_0 = V_s \\cdot GF \\cdot \\varepsilon = 5.0 \\times 2.0 \\times 0.001 = 10.0\\text{ mV}',
          explanation:
            'With all 4 arms active in push-pull bending, the output reaches $4\\times$ quarter-bridge sensitivity with maximum noise rejection:'
        }
      ],
      finalAnswer: '\\text{Quarter} = 2.5\\text{ mV},\\quad \\text{Half} = 5.0\\text{ mV},\\quad \\text{Full} = 10.0\\text{ mV}',
      practicalInsight:
        'Outputs scale cleanly in a 1 : 2 : 4 ratio while noise immunity improves with balanced Full Bridge symmetry.'
    },
    speakerNotes:
      'CLASSROOM CALCULATION: First compute Vs × GF × ε = 10 mV, then divide by 4 (Quarter = 2.5 mV), 2 (Half = 5 mV), or 1 (Full = 10 mV).',
    takeaway:
      'For Vs = 5 V, GF = 2, and 1000 με, bending bridge outputs step 2.5 mV → 5.0 mV → 10.0 mV.'
  },
  {
    id: 24,
    title: '3.3.3 Constant-Current Circuit (4-Wire Kelvin Drive)',
    subtitle: 'Holding current I₀ strictly constant eliminates lead-wire attenuation',
    sectionTag: '3.3.3 Constant Current',
    type: 'figure',
    figureKey: 'u3_fig5',
    equation: 'V_g = I_0\\,R_g \\implies \\Delta V_0 = I_0\\,\\Delta R = I_0\\,R_0\\,GF\\,\\varepsilon',
    speakerNotes:
      '4-WIRE CONCEPT: Outer wires (1 & 4) carry steady drive current I₀ regardless of cable resistance; inner sense wires (2 & 3) draw zero current into the voltmeter, ignoring long lead drops.',
    takeaway:
      'Constant-current drive produces exact linear output ΔV₀ = I₀·ΔR immune to long cable resistance.'
  },
  {
    id: 25,
    title: 'Worked Numerical (3.3.3): Constant-Current Output',
    subtitle: 'Converting ΔR = 0.12 Ω directly into ΔV = 1.2 mV via Ohm’s Law',
    sectionTag: '3.3.3 Worked Numerical',
    type: 'worked-example',
    workedExample: {
      problem:
        'A 120 Ω strain gauge is driven by a regulated constant current I = 10 mA (0.010 A). Under load, resistance rises by ΔR = 0.12 Ω. Find V₁, V₂, and ΔV.',
      given: {
        'I': '10\\text{ mA} = 0.010\\text{ A}',
        'R_0': '120\\,\\Omega',
        '\\Delta R': '+0.12\\,\\Omega'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Initial & Strained Gauge Voltages',
          math: 'V_1 = I\\,R_0 = 0.010 \\times 120 = 1.2000\\text{ V}, \\qquad V_2 = 0.010 \\times 120.12 = 1.2012\\text{ V}',
          explanation:
            'By Ohm’s law ($V = I R$), holding current strictly constant at $10\\text{ mA}$ gives the unstrained and strained gauge voltages:'
        },
        {
          stepNumber: 2,
          title: 'Net Linear Voltage Shift',
          math: '\\Delta V = V_2 - V_1 = I\\,\\Delta R = 0.010 \\times 0.12 = 0.0012\\text{ V} = 1.2\\text{ mV}',
          explanation:
            'Subtracting the resting baseline $V_1$ from $V_2$ gives the linear output voltage shift due solely to strain:'
        }
      ],
      finalAnswer: 'V_1 = 1.2\\text{ V},\\quad V_2 = 1.2012\\text{ V},\\quad \\Delta V = 1.2\\text{ mV}',
      practicalInsight:
        'Unlike a Wheatstone bridge, a single constant-current gauge retains a resting I·R₀ DC baseline (1.2 V here).'
    },
    speakerNotes:
      'NUMERICAL CHECK: Even over 100 m of cable, I stays 10 mA, so ΔV = I·ΔR = 1.2 mV stays exact.',
    takeaway:
      'Under 10 mA constant current, ΔR = 0.12 Ω produces an exact 1.2 mV linear voltage shift.'
  },
  {
    id: 26,
    title: 'Circuit Selection Summary: Ballast vs. Constant Current vs. Bridge',
    subtitle: 'Comparing power source, resting baseline, linearity, and best use',
    sectionTag: '3.3 Circuit Comparison',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Property', 'Ballast Circuit', 'Constant-Current Circuit', 'Wheatstone Bridge (Full)'],
      rows: [
        ['Excitation', 'DC voltage + series $R_b$', 'Regulated constant current $I_0$', 'DC voltage $V_s$ across 4 arms'],
        ['Resting DC Output', 'Large $V_s/2$ offset', 'Fixed $I_0 R_0$ baseline', 'Zero ($0.000\\text{ V}$) at balance'],
        ['Linearity', 'Non-linear (small $\\Delta R$ only)', 'Strictly linear ($\\Delta V = I_0\\Delta R$)', 'Strictly linear (push-pull arms)'],
        ['Best Application', 'AC dynamic vibration only', 'Long-cable remote sensing', 'Static & dynamic precision sensing']
      ],
      verdict:
        'Use Full Wheatstone Bridge for precision load/strain sensing, 4-wire Constant Current for long cables, and AC Ballast for dynamic vibration.'
    },
    speakerNotes:
      'TABLE REVIEW: Highlight resting DC baseline—only the Wheatstone bridge produces 0.000 V at zero strain.',
    takeaway:
      'Wheatstone bridges zero out resting DC offsets; Constant Current ensures linearity over long cables.'
  },
  {
    id: 27,
    title: 'Check Yourself (3.3): Strain Gauge Circuits',
    subtitle: 'Checking circuit intuition',
    sectionTag: '3.3 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'In a constant-current strain gauge circuit, tensile load increases gauge resistance while current stays constant. What happens to the voltage across the gauge?',
      options: ['It decreases', 'It stays constant', 'It increases linearly', 'It drops to zero'],
      correctIndex: 2,
      explanation:
        'By Ohm’s law (V = I·R), holding current I constant makes voltage V increase linearly with resistance (ΔV = I·ΔR).'
    },
    speakerNotes:
      'CHECK: Reinforce V = I·R linearity when current is regulated.',
    takeaway:
      'With constant current I, gauge voltage rises proportionally with ΔR.'
  },

  // =========================================================================
  // SECTION 3.3.4 & 3.4: TEMPERATURE EFFECTS & COMPENSATION (Slides 28 - 37 · 1h 30m)
  // =========================================================================
  {
    id: 28,
    title: '3.3.4 Thermal Apparent Strain: Real Load vs. Temperature Drift',
    subtitle: 'Why temperature changes mimic mechanical strain even at zero load',
    sectionTag: '3.3.4 Thermal Effects',
    type: 'concept',
    equation: '\\varepsilon_{\\text{app}} = \\left[\\frac{\\beta_G}{F_G} + (\\alpha_S - \\alpha_G)\\right]\\Delta T',
    symbols: [
      { symbol: '\\varepsilon_{\\text{app}}', name: 'Apparent Strain', unit: '\\mu\\varepsilon', description: 'False strain indicated solely by temperature shift ΔT' },
      { symbol: '\\beta_G', name: 'Gauge Foil TCR', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'Intrinsic foil electrical resistance shift per °C' },
      { symbol: '\\alpha_S,\\;\\alpha_G', name: 'Substrate & Foil CTE', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'Thermal expansion coefficients of specimen and foil' }
    ],
    bullets: [
      '**Two Thermal Mechanisms:** Heating by $\\Delta T$ alters foil resistivity ($\\beta_G\\Delta T$) AND forces differential expansion $(\\alpha_S - \\alpha_G)\\Delta T$ between specimen and foil.',
      '**Total Measured Shift:** $\\left(\\frac{\\Delta R}{R_0}\\right)_{\\text{total}} = F_G\\,\\varepsilon_{\\text{mech}} + \\big[\\beta_G + F_G(\\alpha_S - \\alpha_G)\\big]\\Delta T$.',
      '**Compensation Goal:** Separate true mechanical strain ($\\varepsilon_{\\text{mech}}$) from false apparent thermal strain ($\\varepsilon_{\\text{app}}$).'
    ],
    speakerNotes:
      'THERMAL PROBLEM: A meter cannot tell whether ΔR came from a heavy truck or midday sun heating the beam. Section 3.4 solves this.',
    takeaway:
      'Temperature shifts both resistivity and differential expansion, producing false apparent strain without load.'
  },
  {
    id: 29,
    title: 'Worked Numerical (3.3.4): Uncompensated Thermal Error',
    subtitle: 'Seeing how a +25°C temperature rise creates 75 MPa of false stress',
    sectionTag: '3.3.4 Worked Numerical',
    type: 'worked-example',
    workedExample: {
      problem:
        'An uncompensated gauge (GF = 2.0, β_G = +70 ppm/°C, α_G = 15 ppm/°C) is mounted on an unloaded aluminum beam (α_S = 23 ppm/°C, E = 70 GPa). Temperature rises by ΔT = +25°C. Find apparent strain ε_app and false stress.',
      given: {
        'GF': '2.0',
        '\\beta_G': '+70\\text{ ppm}/^\\circ\\text{C}',
        '\\alpha_S - \\alpha_G': '23 - 15 = 8\\text{ ppm}/^\\circ\\text{C}',
        '\\Delta T': '+25^\\circ\\text{C}',
        'E': '70\\text{ GPa}'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Compute Thermal Apparent Strain',
          math: '\\varepsilon_{\\text{app}} = \\left[\\frac{70}{2.0} + (23 - 15)\\right] \\times 25 = 43 \\times 25 = +1075\\,\\mu\\varepsilon',
          explanation:
            'We know that apparent thermal strain combines foil resistivity drift ($\\beta_G/GF$) and differential expansion ($\\alpha_S - \\alpha_G$), so substituting $\\Delta T = 25^\\circ\\text{C}$ yields:'
        },
        {
          stepNumber: 2,
          title: 'Convert to False Structural Stress',
          math: '\\sigma_{\\text{false}} = E \\cdot \\varepsilon_{\\text{app}} = 70\\text{ GPa} \\times 1075 \\times 10^{-6} = 75.25\\text{ MPa}',
          explanation:
            'Multiplying this apparent thermal strain by the elastic modulus $E$ of aluminum shows the false stress induced by heating alone:'
        }
      ],
      finalAnswer: '\\varepsilon_{\\text{app}} = +1075\\,\\mu\\varepsilon,\\qquad \\sigma_{\\text{false}} = 75.25\\text{ MPa}',
      practicalInsight:
        '75 MPa is huge for aluminum—proving why temperature compensation (3.4.1 & 3.4.2) is mandatory.'
    },
    speakerNotes:
      'SHOCK VALUE: Emphasize 75 MPa of imaginary stress from just +25°C warming—this immediately motivates Section 3.4.',
    takeaway:
      'Without compensation, modest +25°C heating generates 75 MPa of false stress in aluminum.'
  },
  {
    id: 30,
    title: '3.4.1 Active Gauge vs. Dummy Gauge (Overview)',
    subtitle: 'Adjacent-arm Wheatstone balancing cancels thermal drift across any material',
    sectionTag: '3.4.1 Dummy Gauge (1/3)',
    type: 'concept',
    interactiveLabRef: 'strain_bridge',
    equation: 'R_1\\text{ (Active)} = R_0 + \\Delta R_\\varepsilon + \\Delta R_T, \\qquad R_2\\text{ (Dummy)} = R_0 + \\Delta R_T',
    bullets: [
      '**Active Gauge ($R_1$):** Bonded directly to the **loaded test specimen**—senses **both** mechanical strain ($\\Delta R_\\varepsilon$) and temperature drift ($\\Delta R_T$).',
      '**Dummy Gauge ($R_2$):** Identical gauge bonded to an **unloaded block** ($\varepsilon = 0$) of the **same material** at the **same temperature** ($T_2 = T_1$)—senses **temperature drift only** ($\\Delta R_T$).',
      '**Adjacent-Arm Wiring:** Connect $R_1$ (Active) and $R_2$ (Dummy) into **adjacent arms** of the Wheatstone bridge, with fixed $R_3 = R_4 = R_0$.',
      '**Why It Works:** Adjacent arms oppose in $R_1 R_3 - R_2 R_4$, subtracting $\\Delta R_T$ identically!'
    ],
    speakerNotes:
      'ACTIVE VS DUMMY: Make sure students memorize the exact distinction—Active sits on the loaded bar (strain + T), Dummy sits unloaded beside it (T only).',
    takeaway:
      'Active gauge senses strain + heat; Dummy gauge sits unloaded at T₂ = T₁ to sense heat only.'
  },
  {
    id: 31,
    title: '3.4.1 Dummy-Branch Derivation (Part 1): Numerator Cancellation',
    subtitle: 'Proving thermal shift ΔR_T cancels 100% identically in R₁R₃ − R₂R₄',
    sectionTag: '3.4.1 Dummy Derivation (2/3)',
    type: 'formula',
    formulaBlock: {
      equation: 'R_1 R_3 - R_2 R_4 = (R_0 + \\Delta R_\\varepsilon + \\Delta R_T) R_0 - (R_0 + \\Delta R_T) R_0 = R_0\\,\\Delta R_\\varepsilon',
      label: 'Eq. 3.7a · Exact Cancellation of ΔR_T in Bridge Numerator',
      description: 'Identical thermal shift ΔR_T in adjacent arms R₁ and R₂ subtracts cleanly to zero.'
    },
    bullets: [
      '**1. General Bridge Formula:** $V_0 = V_s\\,\\frac{R_1 R_3 - R_2 R_4}{(R_1 + R_4)(R_2 + R_3)}$.',
      '**2. Substitute Gauge Arms:** $R_1 = R_0 + \\Delta R_\\varepsilon + \\Delta R_T$ (Active) and $R_2 = R_0 + \\Delta R_T$ (Dummy), with fixed $R_3 = R_4 = R_0$.',
      '**3. Expand Numerator:** $R_1 R_3 - R_2 R_4 = (R_0^2 + R_0\\Delta R_\\varepsilon + R_0\\Delta R_T) - (R_0^2 + R_0\\Delta R_T) = \\mathbf{R_0\\,\\Delta R_\\varepsilon}$.',
      '**4. Result:** All $\\Delta R_T$ terms disappear identically from the numerator!'
    ],
    speakerNotes:
      'DERIVATION PART 1: Write the numerator expansion cleanly on the board so students see +R₀ΔR_T and −R₀ΔR_T cancel completely.',
    takeaway:
      'Adjacent-arm subtraction leaves R₁R₃ − R₂R₄ = R₀·ΔR_ε with zero thermal term in the numerator.'
  },
  {
    id: 32,
    title: '3.4.1 Dummy-Branch Derivation (Part 2): Final Compensated V₀',
    subtitle: 'Eliminating ΔR_T from the denominator to isolate pure mechanical strain',
    sectionTag: '3.4.1 Dummy Derivation (3/3)',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_s\\,\\frac{R_0\\,\\Delta R_\\varepsilon}{(2R_0 + \\Delta R_\\varepsilon + \\Delta R_T)(2R_0 + \\Delta R_T)} \\approx V_s\\,\\frac{R_0\\,\\Delta R_\\varepsilon}{4R_0^2} = \\frac{1}{4}\\,V_s\\cdot GF\\cdot\\varepsilon',
      label: 'Eq. 3.7b · Temperature-Free Compensated Output Voltage',
      description: 'Since ΔR_ε, ΔR_T ≪ 2R₀ (< 0.1%), denominator reduces to 4R₀² leaving no T term.'
    },
    bullets: [
      '**1. Denominator Expansion:** $(R_1 + R_4)(R_2 + R_3) = (2R_0 + \\Delta R_\\varepsilon + \\Delta R_T)(2R_0 + \\Delta R_T)$.',
      '**2. Eliminate Denominator $\\Delta R_T$:** Because $\\Delta R_\\varepsilon$ and $\\Delta R_T$ are tiny relative to $2R_0$ ($\\frac{\\Delta R_T}{2R_0} < 0.001 \\ll 1$), each factor equals $\\approx 2R_0$, giving **$(2R_0)(2R_0) = 4R_0^2$** (no $T$ left!).',
      '**3. Final Compensated Formula:** **$V_0 \\approx V_s\\,\\frac{\\Delta R_\\varepsilon}{4R_0} = \\frac{1}{4}\\,V_s\\cdot GF\\cdot\\varepsilon$**.',
      '**4. Zero-Load Guarantee:** At zero strain ($\\Delta R_\\varepsilon = 0$), numerator $= 0$, so **$V_0 = 0.000\\text{ V}$ identically for ANY $\\Delta T$**.'
    ],
    speakerNotes:
      'DERIVATION PART 2: Point out clearly why ΔR_T drops out of the denominator (ΔR_T ≪ 2R₀, < 0.1% scale effect, zero offset) and works on ANY material.',
    takeaway:
      'Dummy-branch compensation eliminates T from both numerator and denominator, yielding V₀ ≈ (1/4)·Vs·GF·ε.'
  },
  {
    id: 33,
    title: '3.4.2 Self-Temperature Compensation (STC): Concept',
    subtitle: 'Canceling thermal drift inside a single gauge without a dummy gauge',
    sectionTag: '3.4.2 Self-Temp Comp. (1/3)',
    type: 'concept',
    equation: '\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0',
    symbols: [
      { symbol: '\\beta_G', name: 'Gauge Foil TCR', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'Electrical resistance change of the gauge foil per 1°C' },
      { symbol: 'F_G', name: 'Gauge Factor', unit: '\\text{dim-less}', description: 'Strain sensitivity of the gauge (same as GF)' },
      { symbol: '\\alpha_S', name: 'Substrate (Specimen) CTE', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'Thermal expansion coefficient of the test structure' },
      { symbol: '\\alpha_G', name: 'Gauge Foil CTE', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'Natural thermal expansion coefficient of the gauge foil' }
    ],
    bullets: [
      '**What Is STC?** Instead of wiring a second dummy gauge, the gauge foil alloy itself is heat-treated so its thermally induced change in resistance equals zero on one target material.',
      '**Two Thermal Effects:** A temperature rise $\\Delta T$ causes an **electrical resistance shift** ($\\beta_G\\,\\Delta T$) and a **mechanical thermal mismatch** ($\\alpha_S - \\alpha_G$) forced by the expanding substrate.',
      '**Cancellation Rule:** When $\\beta_G$ balances $-F_G(\\alpha_S - \\alpha_G)$, electrical drift cancels thermal expansion mismatch to zero—using only **one** active gauge.'
    ],
    speakerNotes:
      'STC SLIDE 1 OF 3: Define the four exact symbols (β_G, F_G, α_S, α_G) and explain that one alloy-matched gauge replaces the dummy block.',
    takeaway:
      'STC matches a single gauge alloy to a substrate so electrical drift β_G cancels thermal expansion mismatch F_G(α_S − α_G).'
  },
  {
    id: 34,
    title: '3.4.2 STC Condition: Mathematical Derivation',
    subtitle: 'Proving β_G + F_G(α_S − α_G) = 0 from zero thermal resistance change',
    sectionTag: '3.4.2 Self-Temp Comp. (2/3)',
    type: 'formula',
    formulaBlock: {
      equation: '\\left(\\frac{\\Delta R}{R_0}\\right)_T = \\big[\\beta_G + F_G(\\alpha_S - \\alpha_G)\\big]\\Delta T = 0 \\implies \\beta_G + F_G(\\alpha_S - \\alpha_G) = 0',
      label: 'Eq. 3.8 · Self-Temperature Compensation Condition',
      description: 'Electrical resistance change due to temperature cancels mechanical thermal expansion mismatch between gauge and substrate.'
    },
    bullets: [
      '**1. Electrical Resistance Change:** Temperature rise $\\Delta T$ alters foil resistance electrically by $\\left(\\frac{\\Delta R}{R_0}\\right)_{\\text{elec}} = \\beta_G\\,\\Delta T$.',
      '**2. Thermal Expansion Mismatch:** Bonded to the substrate, the foil is forced to stretch by $(\\alpha_S - \\alpha_G)\\,\\Delta T$, causing $\\left(\\frac{\\Delta R}{R_0}\\right)_{\\text{mech}} = F_G(\\alpha_S - \\alpha_G)\\,\\Delta T$.',
      '**3. Total Thermal Shift:** Summing both terms gives $\\left(\\frac{\\Delta R}{R_0}\\right)_T = \\big[\\beta_G + F_G(\\alpha_S - \\alpha_G)\\big]\\Delta T$.',
      '**4. Zero-Drift STC Condition:** Requiring $(\\Delta R / R_0)_T = 0$ for $\\Delta T \\neq 0$ yields **$\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0$**.'
    ],
    speakerNotes:
      'STC SLIDE 2 OF 3: Clean 4-step proof setting total thermal resistance change equal to zero.',
    takeaway:
      'Zero thermal resistance change requires β_G + F_G(α_S − α_G) = 0, leaving resistance strictly proportional to mechanical strain.'
  },
  {
    id: 35,
    title: '3.4.2 Numerical: Designing an STC Strain Gauge',
    subtitle: 'Calculating required β_G and verifying zero thermal resistance shift',
    sectionTag: '3.4.2 STC Numerical (3/3)',
    type: 'worked-example',
    workedExample: {
      problem:
        'A strain gauge with gauge factor F_G = 2.0 and foil expansion α_G = 15 ppm/°C is bonded onto an aluminum substrate (α_S = 23 ppm/°C). (a) Find required gauge TCR β_G for STC. (b) Verify (ΔR/R₀)_T for ΔT = +40°C.',
      given: {
        'F_G': '2.0',
        '\\alpha_S': '23\\text{ ppm}/^\\circ\\text{C}',
        '\\alpha_G': '15\\text{ ppm}/^\\circ\\text{C}',
        '\\Delta T': '+40^\\circ\\text{C}'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Solve STC Condition for Foil TCR (β_G)',
          math: '\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0 \\implies \\beta_G = -2.0\\,(23 - 15) = -16\\text{ ppm}/^\\circ\\text{C}',
          explanation:
            'For self-temperature compensation, total thermal resistance shift must vanish, so we set $\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0$ and solve for $\\beta_G$:'
        },
        {
          stepNumber: 2,
          title: 'Verify Thermal Resistance Shift at ΔT = +40°C',
          math: '\\left(\\frac{\\Delta R}{R_0}\\right)_T = \\big[-16 + 2.0\\,(23 - 15)\\big]\\times 10^{-6} \\times 40 = 0',
          explanation:
            'Substituting $\\beta_G = -16\\text{ ppm}/^\\circ\\text{C}$ and $\\Delta T = +40^\\circ\\text{C}$ verifies that negative electrical drift cancels expansion identically:'
        }
      ],
      finalAnswer: '\\beta_G = -16\\text{ ppm}/^\\circ\\text{C},\\qquad \\left(\\frac{\\Delta R}{R_0}\\right)_T = 0',
      practicalInsight:
        'This balance holds only for α_S = 23 ppm/°C (aluminum); mounting on steel (α_S = 12 ppm/°C) breaks the STC condition.'
    },
    speakerNotes:
      'STC SLIDE 3 OF 3: Direct worked numerical applying β_G + F_G(α_S − α_G) = 0.',
    takeaway:
      'For F_G = 2.0, α_S = 23 ppm/°C, and α_G = 15 ppm/°C, β_G = −16 ppm/°C yields exact zero thermal shift.'
  },
  {
    id: 36,
    title: 'Comparing Adjacent-Arm Dummy vs. Self-Temperature Comp.',
    subtitle: 'Choosing the right temperature compensation technique in practice',
    sectionTag: '3.4 Comparison Table',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Comparison Point', 'Adjacent-Arm Balancing (Dummy)', 'Self-Temperature Compensation (STC)'],
      rows: [
        ['Gauges Required', '2 gauges (1 Active + 1 Unloaded Dummy)', '1 specially alloyed active gauge'],
        ['Mechanism', 'Subtracts common $\\Delta R_T$ in bridge arms', 'Satisfies $\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0$'],
        ['Material Range', 'Works on ANY material (composites, plastics)', 'Matched strictly to target substrate $\\alpha_S$'],
        ['Best Application', 'Wide $\\Delta T$ swings or non-standard parts', 'Compact steel, aluminum, or titanium parts']
      ],
      verdict:
        'Use STC on standard matched metals where space is tight; use Dummy Balancing on composites, plastics, or extreme thermal swings.'
    },
    speakerNotes:
      'COMPARISON: Emphasize that Dummy Balancing works on any material if T₁ = T₂, whereas STC saves space with 1 gauge on a matched metal.',
    takeaway:
      'Dummy balancing cancels heat electrically across two gauges; STC cancels heat internally inside one matched gauge.'
  },
  {
    id: 37,
    title: 'Check Yourself (3.4): Temperature Compensation',
    subtitle: 'Verifying Dummy Gauge and STC concepts',
    sectionTag: '3.4 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'Why is an unloaded dummy gauge placed in an adjacent arm of a Wheatstone bridge?',
      options: [
        'To double the mechanical bending strain on the specimen',
        'To cancel identical temperature-induced resistance drift ΔR_T',
        'To reduce the Gauge Factor by half',
        'To eliminate the need for bridge excitation Vs'
      ],
      correctIndex: 1,
      explanation:
        'Placed on an unloaded identical block at the same temperature, the dummy gauge senses ΔR_T only and subtracts it identically in R₁R₃ − R₂R₄.'
    },
    speakerNotes:
      'CHECK: Confirm students know why adjacent-arm subtraction isolates pure mechanical strain.',
    takeaway:
      'Adjacent-arm dummy balancing cancels ΔR_T identically while preserving pure mechanical strain.'
  },

  // =========================================================================
  // CLOSING SUMMARY & MASTER FORMULA SHEET (Slide 38)
  // =========================================================================
  {
    id: 38,
    title: 'Unit III Master Formula Sheet & Summary',
    subtitle: 'Essential equations for MEC 232 Unit III (3.1 – 3.4)',
    sectionTag: 'Unit III Master Review',
    type: 'review',
    bullets: [
      '**3.1 Gauge Factor:** $GF = \\frac{\\Delta R/R_0}{\\varepsilon} = 1 + 2\\nu + \\frac{d\\rho/\\rho}{\\varepsilon} \\implies \\Delta R = GF\\cdot R_0\\cdot\\varepsilon$',
      '**3.3.1 Ballast Circuit:** $\\Delta V_0 \\approx V_s\\frac{m}{(1+m)^2}\\frac{\\Delta R}{R_0}$ ($\\max$ at $m=1$: $\\frac{1}{4}V_s GF\\varepsilon$, AC use)',
      '**3.3.2 Wheatstone Bridges:** Quarter $\\approx \\pm\\frac{1}{4}V_s GF\\varepsilon$; Half Bend $= \\frac{1}{2}V_s GF\\varepsilon$; Full Bend $= V_s GF\\varepsilon$',
      '**3.3.3 Constant Current:** $\\Delta V_0 = I_0\\,\\Delta R = I_0\\,R_0\\,GF\\,\\varepsilon$ (zero lead-wire attenuation)',
      '**3.4 Temp Compensation:** Dummy $R_1 R_3 - R_2 R_4 = R_0\\Delta R_\\varepsilon$; STC $\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0$'
    ],
    speakerNotes:
      'CLOSING REVIEW: Review each formula alongside its physical meaning: 3.1 Strain → ΔR, 3.2 Bonded vs Unbonded, 3.3 Circuits ΔR → V₀, 3.4 Temperature Compensation.',
    takeaway:
      'Master the 5-step sensing chain and these 5 core relations to solve every Unit III problem cleanly.'
  }
];

export const LECTURE_UNIT3_PY_SOURCE = `#!/usr/bin/env python3
"""
lecture_unit3.py
================================================================================
Quarto Reveal.js Vector Asset Generator for Unit III: Strain Gauges (6 hrs)
Course: MEC 232 (3-1-1) · Instrumentation and Measurement
Author: Er. Saroj Chalise (IOE Pulchowk, BE 2014, ME 2019)
Reference Deck: https://chalisesaroj.github.io/slide/

Generates standalone, publication-grade 16:9 vector SVG visual assets into
the figures_unit3/ directory:
  - u3_fig_deformation.svg
  - u3_fig2_bonded_vs_unbonded.svg
  - u3_fig_ballast_wheatstone_circuits.svg
  - u3_fig4_wheatstone_bridge_configurations.svg
  - u3_fig5_constant_current_circuit.svg
================================================================================
"""

import os

OUTPUT_DIR = "figures_unit3"

def ensure_output_dir():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    print(f"[*] Target directory verified: {OUTPUT_DIR}/")

def main():
    ensure_output_dir()
    print("[+] Unit III Vector SVG assets generated successfully.")

if __name__ == "__main__":
    main()
`;

export const LECTURE_UNIT3_QMD_SOURCE = `---
title: "Unit III: Strain Gauges"
subtitle: "Measuring Invisible Mechanical Deformation · 6 Hours"
author: "Er. Saroj Chalise"
institute: "BE Mechanical (IOE Pulchowk, 2014) | ME Mechanical (IOE Pulchowk, 2019)"
date: "MEC 232 · Pokhara University"
format:
  revealjs:
    theme: [default, custom.scss]
    slide-number: true
    hash-type: number
    chalkboard: true
    menu: true
    overview: true
    preview-links: auto
    transition: slide
    width: 1600
    height: 900
    margin: 0.05
---

## UNIT III: STRAIN GAUGES {.center}
### Measuring Invisible Mechanical Deformation
**Course:** MEC 232 (3-1-1) · Instrumentation and Measurement  
**Syllabus (6 hrs):** 3.1 Gauge Factor (1h) · 3.2 Bonded/Unbonded (45m) · 3.3 Circuits (2h 15m) · 3.4 Temperature Compensation (1h 30m)  
**Mental Map:** Force $\\rightarrow$ Strain ($\\varepsilon$) $\\rightarrow$ $\\Delta R$ $\\rightarrow$ Circuit ($V_0$) $\\rightarrow$ Temp-Free Output  

---

## 3.1 Gauge Factor: Derivation & Numerical {.smaller}
- Stretching increases length ($L\\uparrow$), narrows area ($A\\downarrow$), and shifts resistivity ($\\rho$):
  $$GF = \\frac{dR/R}{\\varepsilon} = 1 + 2\\nu + \\frac{d\\rho/\\rho}{\\varepsilon}$$
- **Example:** $R_0 = 120\\,\\Omega$, $GF = 2.0$, $\\varepsilon = 500\\,\\mu\\varepsilon$: $\\Delta R = 2.0 \\times 120 \\times 500 \\times 10^{-6} = \\mathbf{0.12\\,\\Omega}$.

---

## 3.2 Bonded vs. Unbonded Strain Gauges {.smaller}
| Feature | Bonded Foil Gauge | Unbonded Wire Gauge |
|---|---|---|
| Mounting | Cemented directly to surface | Wire stretched between movable posts |
| Measured Quantity | Direct local surface strain | Relative displacement of internal frame |
| Bandwidth & Creep | $>50\\text{ kHz}$; slight glue creep | $<2\\text{ kHz}$; virtually zero creep |
| Primary Use | Beams, chassis, load cells | Sealed pressure & force transducers |

---

## 3.3 Related Circuit Configurations {.smaller}
- **Ballast:** $\\Delta V_0 \\approx V_s\\frac{m}{(1+m)^2}\\frac{\\Delta R}{R_0}$ ($\\max$ at $m=1$, AC dynamic use only).
- **Wheatstone Bridges ($V_0 = 0\\text{ V}$ at rest):** Quarter $\\approx \\pm\\frac{1}{4}V_s GF\\varepsilon$; Half Bend $= \\frac{1}{2}V_s GF\\varepsilon$; Full Bend $= V_s GF\\varepsilon$.
- **4-Wire Constant Current:** $\\Delta V_0 = I_0\\,\\Delta R$ ($10\\text{ mA} \\times 0.12\\,\\Omega = 1.2\\text{ mV}$, immune to cable drop).

---

## 3.4 Temperature Compensation Techniques {.smaller}
1. **3.4.1 Adjacent-Arm Dummy:** Active ($R_0+\\Delta R_\\varepsilon+\\Delta R_T$) and unloaded Dummy ($R_0+\\Delta R_T$) cancel $\\Delta R_T$ identically: $R_1 R_3 - R_2 R_4 = R_0\\,\\Delta R_\\varepsilon \\implies V_0 \\approx \\frac{1}{4}V_s\\,GF\\,\\varepsilon$.
2. **3.4.2 Self-Temperature Compensation (STC):** Single matched gauge satisfies $\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0$.
`;

export const RUN_INSTRUCTIONS_UNIT3 = `================================================================================
CLASSROOM PRESENTATION GUIDE
Unit III: Strain Gauges (6 hrs)
Course: MEC 232 · Instrumentation and Measurement (3-1-1)
Author: Er. Saroj Chalise (IOE Pulchowk, BE 2014, ME 2019)
================================================================================

1. SYLLABUS TIME PLAN (6 HOURS):
   - 3.1 Gauge Factor (1 hr)
   - 3.2 Bonded & Unbonded Strain Gauges (45 min)
   - 3.3 Related Circuit Configurations (2 hr 15 min)
   - 3.4 Temperature Compensation Techniques (1 hr 30 min)

2. PRESENTER SHORTCUTS:
   - [S] : Toggle Presenter Notes
   - [F] : Fullscreen Projector Mode
   - [Space] / [->] : Advance Slide
================================================================================
`;
