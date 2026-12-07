/**
 * Unit III: Strain Gauges (6 hrs)
 * Course: MEC 232 — Instrumentation & Measurement (BE Mechanical, IOE Pulchowk)
 * Author: Er. Saroj Chalise
 *
 * Student-Focussed Textbook Chapter:
 * - Central Story: "How can we measure something that is too small for our eyes to see?"
 * - Short, clear plain-English paragraphs + everyday engineering analogies
 * - Intuition -> Formula -> Worked Example -> Classroom/Field Application
 * - Boxed callouts: Key idea, Worked example, Common mistake, Try it yourself
 * - End-of-section Summary Tables (3.1 – 3.5)
 * - Closing Formula Sheet, 8 Practice Questions with Final Answers, and 6-Hour Teaching Guide
 */

export interface Unit3WorkedExample {
  title: string;
  problem: string;
  steps: { label: string; detail: string; math?: string }[];
  finalAnswer: string;
  engineeringNote?: string;
}

export interface Unit3EquationItem {
  label: string;
  tex: string;
  meaning: string;
  symbols: { symbol: string; name: string; unit: string }[];
}

export interface Unit3SummaryTable {
  headers: string[];
  rows: string[][];
}

export interface Unit3TextbookSection {
  number: string;
  title: string;
  hours: string;
  whyItMatters: string;
  paragraphs: string[];
  equations: Unit3EquationItem[];
  figureRef?: string;
  figureCaption?: string;
  keyIdea: string;
  workedExamples: Unit3WorkedExample[];
  commonMistake?: {
    title: string;
    explanation: string;
  };
  tryItYourself: {
    prompt: string;
    propTip?: string;
  };
  summaryTable: Unit3SummaryTable;
}

export interface Unit3PracticeQuestion {
  number: number;
  section: string;
  question: string;
  finalAnswer: string;
}

export interface Unit3FormulaSheetRow {
  section: string;
  topic: string;
  tex: string;
  notes: string;
}

export interface Unit3ScheduleRow {
  session: string;
  topics: string;
  time: string;
}

export const TEXTBOOK_UNIT3_CHAPTER: {
  unitNumber: string;
  code: string;
  title: string;
  hours: string;
  author: string;
  department: string;
  overview: string;
  learningOutcomes: string[];
  lecturePlan: Unit3ScheduleRow[];
  classroomDemos: { title: string; activity: string; lesson: string }[];
  sections: Unit3TextbookSection[];
  formulaSheet: Unit3FormulaSheetRow[];
  practiceQuestions: Unit3PracticeQuestion[];
} = {
  unitNumber: 'Unit III',
  code: 'MEC 232 (Unit III)',
  title: 'Strain Gauges',
  hours: '6 Hours',
  author: 'Er. Saroj Chalise',
  department: 'BE Mechanical Engineering · Instrumentation & Measurement (IOE Pulchowk)',
  overview:
    'How can engineers measure structural deformation that is far too small for human eyes to see? Whether a truck chassis carries heavy cargo, a steel bridge bends 0.5 mm under traffic, or an engine connecting rod cycles thousands of times per minute, we must measure internal deformation without cutting or breaking the machine. Every topic in this 6-hour unit follows one 5-step story: Mechanical Force → Change in Length (Strain) → Change in Electrical Resistance → Electrical Circuit → Measurable Output.',
  learningOutcomes: [
    'Explain how invisible micro-deformation produces measurable electrical resistance change (Gauge Factor, 3.1).',
    'Compare bonded foil and unbonded wire strain gauges in construction, shear coupling, and applications (3.2).',
    'Analyze Ballast, Quarter/Half/Full Wheatstone Bridge, and 4-wire Constant-Current circuits (3.3).',
    'Distinguish true mechanical load strain from thermal apparent strain and apply dummy-gauge and STC compensation (3.3.4 & 3.4).'
  ],

  lecturePlan: [
    { session: 'Session 1', topics: 'Classroom hook, working principle, strain & Gauge Factor (3.1)', time: '1 hour' },
    { session: 'Session 2', topics: 'Bonded and unbonded strain gauges (3.2)', time: '45 min' },
    { session: 'Session 3', topics: 'Ballast and constant-current circuits (3.3.1 & 3.3.3)', time: '45 min' },
    { session: 'Session 4', topics: 'Wheatstone bridge: quarter, half and full bridge (3.3.2)', time: '1 hour 15 min' },
    { session: 'Session 5', topics: 'Temperature effects and adjacent-arm balancing (3.3.4 & 3.4.1)', time: '1 hour' },
    { session: 'Session 6', topics: 'Self-temperature compensation (3.4.2), bridge synthesis & quiz', time: '1 hour 15 min' }
  ],

  classroomDemos: [
    {
      title: '1. Bend a Steel Ruler',
      activity: 'Flex a metal ruler gently and feel the top stretch while the bottom squeezes.',
      lesson: 'Visualizes tensile (+ε) vs compressive (−ε) bending surfaces used in Half and Full bridges.'
    },
    {
      title: '2. Stretch a Rubber Band',
      activity: 'Pull a thick rubber band and watch its length grow while its cross-section thins.',
      lesson: 'Illustrates the geometry behind R = ρL/A (note: rubber is an insulator, used purely to show geometry).'
    },
    {
      title: '3. Build a 4-Resistor Wheatstone Bridge',
      activity: 'Wire four equal resistors on a breadboard with a battery and multimeter, then warm or swap one resistor.',
      lesson: 'Demonstrates 0.000 V null balance tipping into measurable millivolts (Quarter Bridge).'
    },
    {
      title: '4. Warm a Metal Strip',
      activity: 'Discuss or gently heat a metal bar without applying any mechanical force.',
      lesson: 'Shows why thermal expansion and TCR create false apparent strain unless compensated.'
    },
    {
      title: '5. Pass Around Real Strain-Gauge Hardware',
      activity: 'Inspect an actual bonded foil gauge, bridge completion board, and instrumentation amplifier.',
      lesson: 'Connects textbook diagrams directly to real workshop components.'
    }
  ],

  sections: [
    // =========================================================================
    // 3.1 GAUGE FACTOR (1.0 hr)
    // =========================================================================
    {
      number: '3.1',
      title: 'Gauge Factor & How Stretching Changes Resistance',
      hours: '1.0 Hour',
      whyItMatters:
        'A heavy truck crossing a steel bridge bends the steel girder by roughly 0.5 mm—invisible to human eyes and impossible to read with a ruler. Engineers need a tiny sensor that converts invisible micro-stretching directly into an electrical signal.',
      paragraphs: [
        'Imagine bending a steel ruler: it flexes under your fingers and springs back when released. Now scale that up to a bridge girder or an automobile connecting rod carrying heavy loads. You do not need to break a component to prove it changed shape—every load produces **mechanical strain ($\\varepsilon$)**, defined as the change in length divided by original length.',
        'Because engineering deformations in steel and aluminum are tiny (around $0.0001$ to $0.002$), engineers multiply by one million and use **microstrain ($\\mu\\varepsilon$)**, where $1\\,\\mu\\varepsilon = 10^{-6}\\text{ m/m}$. If a $100\\text{ mm}$ steel rod stretches by $0.1\\text{ mm}$ to $100.1\\text{ mm}$, its strain is $\\varepsilon = 0.1/100 = 0.001 = 1000\\,\\mu\\varepsilon$.',
        'Now stretch a thin metal wire. Just like a stretched rubber band, it becomes longer ($L \\uparrow$) and slightly thinner ($A \\downarrow$). Since electrical resistance obeys $R = \\rho L / A$, both geometric changes force resistance $R$ upward—along with a slight crystal resistivity shift ($\\Delta\\rho$, called the piezoresistive effect). **Gauge Factor ($GF$)** measures this sensitivity: think of $GF$ like two students facing the same exam pressure, where one reacts dramatically while the other stays calm!'
      ],
      equations: [
        {
          label: 'Eq. 3.1 — Engineering Strain & Resistance Law',
          tex: '\\varepsilon = \\frac{\\Delta L}{L_0}, \\qquad R = \\rho\\frac{L}{A}',
          meaning: 'Strain measures fractional stretch; resistance depends on resistivity, length, and cross-sectional area.',
          symbols: [
            { symbol: '\\varepsilon', name: 'Engineering Strain', unit: 'dimensionless (or με = 10⁻⁶)' },
            { symbol: '\\Delta L, L_0', name: 'Elongation and Initial Length', unit: 'mm or m' },
            { symbol: 'R, \\rho', name: 'Resistance and Resistivity', unit: 'Ω, Ω·m' }
          ]
        },
        {
          label: 'Eq. 3.2 — Gauge Factor Definition & Derivation',
          tex: 'GF = \\frac{\\Delta R / R_0}{\\varepsilon} = 1 + 2\\nu + \\frac{\\Delta\\rho / \\rho_0}{\\varepsilon} \\quad \\Longleftrightarrow \\quad \\Delta R = GF \\times R_0 \\times \\varepsilon',
          meaning: 'Logarithmic differentiation of R = ρL/A yields axial length change (1), lateral Poisson contraction (+2ν ≈ 0.6), and piezoresistivity.',
          symbols: [
            { symbol: 'GF', name: 'Gauge Factor', unit: 'dimensionless (~2.0 for Constantan, ~120+ Silicon)' },
            { symbol: '\\nu', name: 'Poisson’s Ratio', unit: 'dimensionless (~0.3 for metals)' },
            { symbol: '\\Delta R / R_0', name: 'Fractional Resistance Change', unit: 'dimensionless' }
          ]
        }
      ],
      figureRef: 'u3_fig1',
      figureCaption: 'Figure 3.1: Metal foil strain gauge anatomy and first-principles Gauge Factor derivation.',
      keyIdea:
        'A bonded foil strain gauge packs a folded zigzag wire onto thin insulating film. Stretching raises resistance via ΔR = GF · R₀ · ε—but even real engineering strain moves a 120 Ω gauge by only tenths of an ohm!',
      workedExamples: [
        {
          title: 'Classroom Resistance Shift at 500 Microstrain',
          problem:
            'A standard metallic strain gauge has resting resistance $R_0 = 120\\,\\Omega$ and Gauge Factor $GF = 2.0$. It experiences $\\varepsilon = 500\\,\\mu\\varepsilon$. Calculate the resistance change $\\Delta R$.',
          steps: [
            {
              label: 'Convert microstrain to raw dimensionless strain',
              detail: 'Multiply microstrain by $10^{-6}$.',
              math: '\\varepsilon = 500 \\times 10^{-6} = 0.0005'
            },
            {
              label: 'Compute ΔR = GF × R₀ × ε',
              detail: 'Multiply Gauge Factor, resting resistance, and strain.',
              math: '\\Delta R = 2.0 \\times 120\\,\\Omega \\times 0.0005 = 0.12\\,\\Omega'
            }
          ],
          finalAnswer: 'ΔR = +0.12 Ω (new resistance = 120.12 Ω)',
          engineeringNote:
            'Moving 120 Ω by only 0.12 Ω is far too small for an ordinary handheld multimeter (whose test-lead contact wobble alone exceeds 0.2 Ω)—proving why Wheatstone bridge circuits are essential.'
        },
        {
          title: 'Tensile Bar Verification at 1000 Microstrain',
          problem:
            'The same $120.00\\,\\Omega$ ($GF = 2.00$) gauge is loaded to $\\varepsilon = 1000\\,\\mu\\varepsilon$ ($0.00100$). Find $\\Delta R/R_0$, $\\Delta R$, and $R_{\\text{final}}$.',
          steps: [
            {
              label: 'Fractional change ΔR / R₀',
              detail: 'Multiply $GF$ and $\\varepsilon$.',
              math: '\\frac{\\Delta R}{R_0} = 2.00 \\times 0.00100 = 0.00200\\; (0.20\\%)'
            },
            {
              label: 'Absolute change and final resistance',
              detail: 'Scale by $R_0 = 120.00\\,\\Omega$.',
              math: '\\Delta R = 120.00 \\times 0.00200 = +0.240\\,\\Omega \\implies R_{\\text{final}} = 120.240\\,\\Omega'
            }
          ],
          finalAnswer: 'ΔR/R₀ = 0.20%, ΔR = +0.240 Ω, R_final = 120.240 Ω'
        }
      ],
      commonMistake: {
        title: 'Forgetting the 10⁻⁶ factor on microstrain',
        explanation:
          'Students frequently plug ε = 500 directly into ΔR = GF·R·ε instead of 500 × 10⁻⁶, predicting an impossible 120,000 Ω resistance shift! Always convert με → ×10⁻⁶ first.'
      },
      tryItYourself: {
        prompt:
          'Ask yourself: (1) Why does stretching a thin wire increase resistance? (2) If Gauge A has GF = 2 and Gauge B has GF = 120 under equal strain, which produces 60× more fractional resistance change?',
        propTip: 'Classroom Prop: Stretch a rubber band and bend a steel ruler.'
      },
      summaryTable: {
        headers: ['Concept', 'Formula / Value', 'Plain Meaning'],
        rows: [
          ['Strain (ε)', 'ΔL / L₀', 'Dimensionless fractional stretch (1 με = 10⁻⁶)'],
          ['Gauge Factor (GF)', '(ΔR/R₀)/ε ≈ 1 + 2ν + (Δρ/ρ)/ε', 'Sensitivity of resistance to stretch (~2.0 metal, ~120 silicon)'],
          ['Typical ΔR scale', '0.12 Ω at 500 με (120 Ω, GF=2)', 'Too small for normal multimeters; requires bridge circuits']
        ]
      }
    },

    // =========================================================================
    // 3.2 BONDED AND UNBONDED STRAIN GAUGES (45 min)
    // =========================================================================
    {
      number: '3.2',
      title: 'Bonded and Unbonded Strain Gauges',
      hours: '0.75 Hour (45 min)',
      whyItMatters:
        'Knowing that wire resistance changes with stretch only helps if the wire actually feels the motion! Engineers either glue the gauge directly onto a machine part (bonded) or stretch fine wires between movable internal pins (unbonded).',
      paragraphs: [
        'Stick a small paper tape onto a rubber band and stretch it—the sticker stretches right along with the rubber band. That is a **bonded strain gauge**: an ultra-thin metallic foil grid ($3\\text{–}5\\,\\mu\\text{m}$) supported on an insulating polyimide backing and cemented firmly onto a clean steel chassis, bridge beam, or load cell. Strain transfers from the metal part into the foil strictly through shear stress in the thin adhesive layer.',
        'Now imagine a spring-loaded weighing cell where fine resistance wire ($\\sim 25\\,\\mu\\text{m}$) is stretched under pre-tension between stationary and movable insulated frames inside a housing—no organic glue holds the active wire. That is an **unbonded strain gauge**. When force displaces the movable support, tension rises in one pair of wires and drops in the opposing pair.',
        'An easy classroom way to remember them: **Bonded gauges are like best friends who sit permanently side-by-side—wherever the specimen goes, the gauge goes. Unbonded gauges sit across two separate benches—whenever someone shifts the benches relative to each other, their tension changes!**'
      ],
      equations: [
        {
          label: 'Eq. 3.3 — Adhesive Shear Transfer vs Flexure Wire Shift',
          tex: '\\tau_{\\text{glue}} = G_{\\text{glue}}\\frac{u_{\\text{substrate}} - u_{\\text{foil}}}{t_{\\text{glue}}}, \\qquad \\Delta R_{\\text{unbonded}} = \\pm R_0\\,GF\\left(\\frac{x_{\\text{frame}}}{L_{\\text{wire}}}\\right)',
          meaning: 'Bonded gauges rely on high-shear uniform adhesive; unbonded gauges track relative frame displacement x.',
          symbols: [
            { symbol: '\\tau_{\\text{glue}}', name: 'Adhesive Shear Stress', unit: 'Pa' },
            { symbol: 'x_{\\text{frame}}', name: 'Movable Support Displacement', unit: 'mm or μm' }
          ]
        }
      ],
      figureRef: 'u3_fig2',
      figureCaption: 'Figure 3.2: Bonded foil shear-transfer stackup vs four-loop unbonded flexure mechanism.',
      keyIdea:
        'Choose a bonded foil gauge whenever you want direct surface strain on a structure (chassis, bridge, beam); unbonded wire assemblies live inside sealed precision pressure or displacement transducers with zero glue creep.',
      workedExamples: [
        {
          title: 'Selecting a Gauge for Truck Chassis Testing',
          problem:
            'An automotive test engineer wants to measure dynamic bending strain directly on the lower flange of a heavy truck chassis rail while driving over bumps. Should they specify a bonded foil gauge or an unbonded wire gauge?',
          steps: [
            {
              label: 'Check coupling requirement',
              detail: 'The chassis rail is a large structural surface experiencing rapid road bumps.',
              math: '\\text{Direct surface attachment required} \\implies \\text{Adhesive shear coupling}'
            },
            {
              label: 'Evaluate dynamic bandwidth & mass',
              detail: 'A bonded foil gauge weighs < 0.1 g and responds cleanly beyond 50 kHz, whereas unbonded wire frames are sealed internal displacement boxes limited below 2 kHz.',
              math: '\\text{Choice: Bonded Metallic Foil Strain Gauge}'
            }
          ],
          finalAnswer: 'Bonded Foil Strain Gauge (follows surface strain directly at high bandwidth)',
          engineeringNote:
            'Clean the steel to bare metal, degrease, and cure the thin cyanoacrylate or epoxy glue cleanly—air voids under the backing ruin shear transfer.'
        }
      ],
      commonMistake: {
        title: 'Thinking unbonded gauges glue onto test beams',
        explanation:
          'Unbonded strain gauges are delicate suspended-wire frames built inside factory pressure capsules, load transducers, and accelerometers—they are never glued directly onto an exposed bridge or car frame.'
      },
      tryItYourself: {
        prompt:
          'Which gauge eliminates organic adhesive creep over multi-year constant pressure monitoring inside a sealed capsule, and why?',
        propTip: 'Classroom Prop: Sticker/tape on a stretched rubber band.'
      },
      summaryTable: {
        headers: ['Property', 'Bonded Strain Gauge', 'Unbonded Strain Gauge'],
        rows: [
          ['Mounting', 'Attached directly to specimen with adhesive', 'Fine wire stretched between movable insulated supports'],
          ['Measures', 'Local surface strain of test component', 'Relative movement between internal supports'],
          ['Element', 'Photo-etched thin foil grid (3–5 μm)', 'Pre-tensioned fine resistance wires (~25 μm)'],
          ['Bandwidth & Creep', '>50 kHz dynamic; slight glue creep possible', '<2 kHz mechanical limit; virtually zero glue creep'],
          ['Typical Uses', 'Vehicle chassis, bridges, structural testing, load cells', 'Sealed force, pressure, and seismic transducers']
        ]
      }
    },

    // =========================================================================
    // 3.3.1 BALLAST CIRCUIT (30 min)
    // =========================================================================
    {
      number: '3.3.1',
      title: 'Ballast Circuit: The Simple Current Divider',
      hours: '0.4 Hour (25 min)',
      whyItMatters:
        'Remember our 120 Ω gauge changed by only 0.12 Ω under load! Before jumping to four-resistor bridges, engineers start with the simplest possible converter: a fixed series resistor that turns ΔR into a voltage shift.',
      paragraphs: [
        'Have you ever placed a fixed resistor in series with an LED so it does not burn out? Think of that **ballast resistor ($R_b$)** as a security guard controlling how much current ($I$) enters the strain gauge ($R_g$). By Ohm’s law, current in the series loop is $I = V_s / (R_b + R_g)$.',
        'Whenever tensile strain raises $R_g$, total resistance rises and loop current drops slightly, changing the voltage $V_0 = V_s R_g / (R_b + R_g)$ measured across the gauge. Defining the ratio $m = R_b / R_g$ and maximizing $m / (1+m)^2$ shows peak sensitivity occurs when **$R_b = R_g$ ($m = 1$)**, giving $\\Delta V_0 = 0.25\\,V_s\\,GF\\,\\varepsilon$.',
        '**Crucial Teaching Warning:** A ballast circuit is **not** a Wheatstone bridge! When $R_b = R_g$, half the battery sits permanently across the gauge at rest ($V_0 = V_s / 2 = 5.000\\text{ V}$ on a $10\\text{ V}$ supply). Trying to measure a $5\\text{ mV}$ static strain riding atop a $5{,}000\\text{ mV}$ DC pedestal saturates amplifiers immediately—so Ballast circuits are used only with an **AC coupling capacitor** to watch fast dynamic vibrations.'
      ],
      equations: [
        {
          label: 'Eq. 3.4 — Ballast Loop Current & Voltage Sensitivity',
          tex: 'I = \\frac{V_s}{R_b + R_g}, \\qquad \\Delta V_0 = V_s \\frac{m}{(1+m)^2}\\left(\\frac{\\Delta R}{R_0}\\right) \\xrightarrow{m=1} \\frac{V_s}{4}GF\\,\\varepsilon',
          meaning: 'Maximum sensitivity (η = 0.25) occurs when ballast resistance equals nominal gauge resistance (m = Rb/Rg = 1).',
          symbols: [
            { symbol: 'V_s', name: 'DC Supply Voltage', unit: 'V' },
            { symbol: 'R_b, R_g', name: 'Ballast Resistor and Gauge Resistance', unit: 'Ω' },
            { symbol: 'm', name: 'Resistance Ratio (Rb / Rg)', unit: 'dimensionless' }
          ]
        }
      ],
      figureRef: 'u3_fig3',
      figureCaption: 'Figure 3.3: Ballast circuit schematic, sensitivity peak at m = 1, and AC vibration coupling.',
      keyIdea:
        'Setting Rb = Rg maximizes Ballast voltage swing, but the huge Vs/2 resting DC pedestal restricts Ballast circuits to AC-coupled dynamic vibration measurements.',
      workedExamples: [
        {
          title: 'Why the 5 V Pedestal Ruins Static Gain',
          problem:
            'A $120\\,\\Omega$ gauge ($GF = 2$) sits in an $m = 1$ Ballast circuit ($R_b = 120\\,\\Omega$, $V_s = 10\\text{ V}$) experiencing $1000\\,\\mu\\varepsilon$ static strain. Compare the resting DC voltage to the useful signal.',
          steps: [
            {
              label: 'Resting DC pedestal voltage',
              detail: 'Because $R_b = R_g = 120\\,\\Omega$, supply splits evenly.',
              math: 'V_{\\text{rest}} = \\frac{10\\text{ V}}{2} = 5.000\\text{ V} = 5000\\text{ mV}'
            },
            {
              label: 'Useful strain signal change',
              detail: 'Compute $\\Delta V_0$ at $m = 1$ ($\\eta = 0.25$).',
              math: '\\Delta V_0 = 10\\text{ V} \\times 0.25 \\times 2.0 \\times 0.001 = 5.0\\text{ mV}'
            }
          ],
          finalAnswer: 'Useful ΔV₀ = 5 mV riding on a massive 5,000 mV DC offset',
          engineeringNote:
            'Multiplying by an amplifier gain of 100 sends 5.005 V → 500.5 V (impossible!). You must balance out that resting DC voltage first—leading directly to the Wheatstone Bridge.'
        }
      ],
      commonMistake: {
        title: 'Confusing a Ballast circuit with a Wheatstone bridge',
        explanation:
          'A Ballast circuit has only two series resistors and outputs Vs/2 at rest. A Wheatstone bridge uses four resistors in a diamond so resting output is exactly 0.000 V.'
      },
      tryItYourself: {
        prompt: 'If gauge resistance Rg increases due to tension in a series ballast circuit, does loop current I increase or decrease?'
      },
      summaryTable: {
        headers: ['Feature', 'Ballast Circuit Performance'],
        rows: [
          ['Optimal Resistor', 'Rb = Rg (ratio m = 1 gives peak sensitivity 0.25)'],
          ['Resting Output', 'Huge DC offset V_rest = Vs / 2 (fatal for static amplification)'],
          ['Best Practical Use', 'High-frequency AC vibration testing (with series blocking capacitor Cb)']
        ]
      }
    },

    // =========================================================================
    // 3.3.2 WHEATSTONE BRIDGE CIRCUITS (1 hr 15 min)
    // =========================================================================
    {
      number: '3.3.2',
      title: 'Wheatstone Bridges: Quarter, Half & Full Bridge',
      hours: '1.25 Hours',
      whyItMatters:
        'The Wheatstone bridge is the heart of almost every weighing scale, load cell, and torque sensor. It solves the Ballast DC-pedestal problem completely by balancing left and right voltage dividers to read 0.000 V at rest.',
      paragraphs: [
        'Picture two equal children sitting at equal distances on a seesaw—it stays perfectly flat! If one child gets slightly heavier, down goes that side. A **Wheatstone bridge** connects four resistors in a diamond ($R_1, R_4$ on the left branch; $R_2, R_3$ on the right branch). At balance ($R_1 R_3 = R_2 R_4$), both output terminals sit at the exact same voltage, so **$V_o = 0.000\\text{ V}$**! Think of four resistors negotiating: when balanced, nobody has anything to complain about.',
        'How many arms hold active strain gauges gives three classic configurations: **(1) Quarter Bridge ($1\\times$)** puts 1 active gauge in $R_1$ and 3 fixed resistors (*"only one student working, three watching"*), giving $V_o \\approx \\frac{V_s\\,GF\\,\\varepsilon}{4}$. **(2) Half Bridge Bending ($2\\times$)** puts $R_1$ on top in tension ($+\\varepsilon$) and $R_4$ underneath in compression ($-\\varepsilon$) (*"two students pushing opposite ways"*), keeping $R_1 + R_4 = 2R_0$ strictly constant to eliminate non-linearity and double voltage to $V_o = \\frac{V_s\\,GF\\,\\varepsilon}{2}$.',
        '**(3) Full Bridge ($4\\times$)** replaces all four arms with active gauges (two in tension on opposite diagonals, two in compression on the other diagonal: *"the entire group contributing!"*), quadrupling sensitivity to $V_o = V_s\\,GF\\,\\varepsilon$ and rejecting temperature and unwanted axial pulls. **Important Distinction:** Ideal formulas assume accurate orientation, clean wiring, stable excitation $V_s$, and good amplification—a sloppy Full Bridge is not automatically accurate!'
      ],
      equations: [
        {
          label: 'Eq. 3.5 — Bridge Balance Condition & Transfer Multipliers',
          tex: 'R_1 R_3 = R_2 R_4 \\implies V_o = 0; \\qquad V_{\\text{quarter}} \\approx \\frac{V_s\\,GF\\,\\varepsilon}{4}, \\quad V_{\\text{half}} = \\frac{V_s\\,GF\\,\\varepsilon}{2}, \\quad V_{\\text{full}} = V_s\\,GF\\,\\varepsilon',
          meaning: 'Quarter (1×), Half Bending (2×, linear), and Full Bending (4×, linear + max SNR).',
          symbols: [
            { symbol: 'V_s', name: 'Bridge Excitation Voltage', unit: 'V' },
            { symbol: 'V_o', name: 'Differential Bridge Output', unit: 'mV or V' },
            { symbol: 'R_1\\dots R_4', name: 'Four Resistive Bridge Arms', unit: 'Ω' }
          ]
        }
      ],
      figureRef: 'u3_fig4',
      figureCaption: 'Figure 3.4: Quarter, Half (push-pull bending), and Full Wheatstone bridge topologies.',
      keyIdea:
        'Adjacent bridge arms subtract resistance changes while opposite diagonal arms add them. Putting +ε and −ε gauges in adjacent arms keeps the denominator (2R₀) constant—giving perfect linearity AND built-in temperature cancellation.',
      workedExamples: [
        {
          title: 'Quarter vs Half vs Full Output Comparison',
          problem:
            'A cantilever strain setup uses $GF = 2.0$, excitation voltage $V_s = 5.0\\text{ V}$, and strain $\\varepsilon = 1000\\,\\mu\\varepsilon$ ($0.001$). Calculate $V_o$ for Quarter, Half, and Full bridges.',
          steps: [
            {
              label: 'Compute baseline full-bridge product Vs · GF · ε',
              detail: 'Calculate the 4× reference scale first.',
              math: 'V_s \\cdot GF \\cdot \\varepsilon = 5.0\\text{ V} \\times 2.0 \\times 0.001 = 0.010\\text{ V} = 10.0\\text{ mV}'
            },
            {
              label: 'Scale by 1/4, 1/2, and 1',
              detail: 'Quarter gets 1/4, Half gets 1/2, Full gets all 10 mV.',
              math: 'V_{\\text{quarter}} = \\frac{10}{4} = 2.5\\text{ mV}, \\qquad V_{\\text{half}} = \\frac{10}{2} = 5.0\\text{ mV}, \\qquad V_{\\text{full}} = 10.0\\text{ mV}'
            }
          ],
          finalAnswer: 'Quarter = 2.5 mV · Half = 5.0 mV · Full = 10.0 mV',
          engineeringNote:
            'Full Bridge delivers 4× higher voltage above factory noise and relaxes instrumentation amplifier gain requirements by a factor of 4.'
        },
        {
          title: '500 N Cantilever Steel Load Cell Design',
          problem:
            'A steel cantilever ($b = 25\\text{ mm}, h = 10\\text{ mm}, L = 200\\text{ mm}, E = 200\\text{ GPa}$) has 4 active $120\\,\\Omega$ gauges ($GF = 2.10$) in a Full Bridge excited at $V_s = 10.0\\text{ V}$. For $F = 500\\text{ N}$, find $\\varepsilon$, $V_o$, and amplifier gain to scale to $5.0\\text{ V}$ ADC.',
          steps: [
            {
              label: 'Find surface bending stress & strain',
              detail: 'Compute $M = FL$, section modulus $Z = bh^2/6$, and Hooke’s law $\\varepsilon = \\sigma/E$.',
              math: 'M = 100\\text{ N}\\cdot\\text{m},\\; Z = 4.167\\times 10^{-7}\\text{ m}^3 \\implies \\sigma = 240\\text{ MPa} \\implies \\varepsilon = 1200\\,\\mu\\varepsilon'
            },
            {
              label: 'Compute Full Bridge output and amplifier gain',
              detail: 'Apply $V_o = V_s GF \\varepsilon$ and divide $5.0\\text{ V}$ by $V_o$.',
              math: 'V_o = 10.0 \\times 2.10 \\times 0.0012 = 25.20\\text{ mV} \\implies G_{\\text{amp}} = \\frac{5.00}{0.0252} \\approx 198.4 \\approx 200'
            }
          ],
          finalAnswer: 'ε = 1200 με, V₀ = 25.20 mV, Required Gain ≈ 200'
        }
      ],
      commonMistake: {
        title: 'Assuming a Quarter Bridge is 100% linear',
        explanation:
          'Because ΔR sits in the denominator of V₀ = VEX · (ΔR/R₀) / (4 + 2ΔR/R₀), a Quarter Bridge has ~0.1% intrinsic non-linearity per 1000 με. Only Half and Full push-pull bridges are strictly linear.'
      },
      tryItYourself: {
        prompt:
          'Open Interactive Lab 5 ("Strain Gauge Bridge") in the Lab tab: switch between Quarter, Half, and Full Bridge at +1000 με and watch the Non-Linearity (%) meter drop to 0.00%!',
        propTip: 'Classroom Prop: Four 120 Ω resistors on a breadboard + multimeter.'
      },
      summaryTable: {
        headers: ['Configuration', 'Active Gauges', 'Approx. Output', 'Linearity & Thermal'],
        rows: [
          ['Quarter Bridge', '1', 'Vs · GF · ε / 4', 'Slightly non-linear; uncompensated for temp'],
          ['Half Bridge (Bending)', '2 (+ε, −ε)', 'Vs · GF · ε / 2', 'Strictly linear; cancels uniform ambient temp'],
          ['Full Bridge (Bending)', '4 (2 +ε, 2 −ε)', 'Vs · GF · ε', 'Strictly linear; 4× SNR + full temp & axial cancellation']
        ]
      }
    },

    // =========================================================================
    // 3.3.3 CONSTANT CURRENT CIRCUIT (20 min)
    // =========================================================================
    {
      number: '3.3.3',
      title: 'Constant-Current (4-Wire Kelvin) Circuit',
      hours: '0.35 Hour (20 min)',
      whyItMatters:
        'On long industrial cables inside wind turbines, deep mines, or multi-span bridges, copper wire resistance can exceed the 0.12 Ω strain signal! Keeping drive current constant and separating voltage sense wires eliminates long-cable drops.',
      paragraphs: [
        'A Ballast circuit lets current change its mood whenever gauge resistance moves. A **Constant-Current circuit** acts like a strict mobile charger regulator saying: *"No matter what happens, keep the exact same current!"* By Ohm’s law ($V_g = I R_g$), if current $I$ is locked steady, any resistance change $\\Delta R$ forces voltage across the gauge to jump linearly: **$\\Delta V_g = I \\cdot \\Delta R$**.',
        'To defeat long cables completely, engineers use **4-Wire Kelvin connections**. Two outer drive wires inject steady current $I_0$ through the remote gauge regardless of cable length. Two separate inner sense wires connect directly from the gauge tabs to a high-impedance voltmeter drawing virtually zero current ($I_{\\text{sense}} \\approx 0$), so lead-wire voltage drop ($I_{\\text{sense}} R_{\\text{lead}}$) is zero!'
      ],
      equations: [
        {
          label: 'Eq. 3.6 — Constant-Current Ohm’s Law Transfer Function',
          tex: 'V_g = I \\cdot R_g \\quad \\implies \\quad \\Delta V_g = I \\cdot \\Delta R = I \\cdot R_0 \\cdot GF \\cdot \\varepsilon',
          meaning: 'Strictly linear output voltage change with zero lead-wire attenuation in 4-wire Kelvin mode.',
          symbols: [
            { symbol: 'I', name: 'Regulated Constant Drive Current', unit: 'mA or A' },
            { symbol: '\\Delta V_g', name: 'Gauge Voltage Change', unit: 'mV' }
          ]
        }
      ],
      figureRef: 'u3_fig5',
      figureCaption: 'Figure 3.5: 4-wire Kelvin constant-current drive separating current-injection and zero-current sense leads.',
      keyIdea:
        'Holding current strictly constant makes ΔV = I·ΔR 100% linear, and separate sense leads completely ignore long cable resistance.',
      workedExamples: [
        {
          title: 'Constant Current Voltage Calculation',
          problem:
            'A $120\\,\\Omega$ gauge carries regulated constant current $I = 10\\text{ mA}$. Under load, resistance changes by $\\Delta R = 0.12\\,\\Omega$. Find $V_1$, $V_2$, and $\\Delta V$.',
          steps: [
            {
              label: 'Compute resting voltage V₁ and strained voltage V₂',
              detail: 'Multiply $I = 0.010\\text{ A}$ by resting $120\\,\\Omega$ and strained $120.12\\,\\Omega$.',
              math: 'V_1 = 0.010 \\times 120 = 1.2000\\text{ V}, \\qquad V_2 = 0.010 \\times 120.12 = 1.2012\\text{ V}'
            },
            {
              label: 'Subtract to find ΔV',
              detail: 'Observe that current stayed constant—voltage shifted purely due to $\\Delta R$.',
              math: '\\Delta V = V_2 - V_1 = 1.2012 - 1.2000 = 0.0012\\text{ V} = 1.2\\text{ mV}'
            }
          ],
          finalAnswer: 'V₁ = 1.2 V, V₂ = 1.2012 V, ΔV = 1.2 mV'
        }
      ],
      commonMistake: {
        title: 'Using only 2 wires on a long constant-current run',
        explanation:
          'Without the separate 4-wire Kelvin sense pair, the voltmeter accidentally measures I·(R_gauge + 2R_lead), picking up copper cable resistance drift whenever cable temperature changes.'
      },
      tryItYourself: {
        prompt:
          'In a constant-current circuit, current is locked at 10 mA. If strain compresses the gauge so resistance drops by 0.12 Ω, what happens to the voltage across the gauge?'
      },
      summaryTable: {
        headers: ['Aspect', 'Ballast Circuit', 'Constant-Current Circuit'],
        rows: [
          ['Excitation', 'Fixed series resistor Rb on Vs', 'Regulated constant current source I₀'],
          ['Current Behavior', 'Changes whenever Rg varies', 'Remains strictly constant'],
          ['Output Voltage', 'Measured across gauge (non-linear)', 'ΔV = I₀ · ΔR (strictly linear)'],
          ['Long-Cable Immunity', 'Poor (lead resistance adds error)', 'Excellent with 4-wire Kelvin sensing']
        ]
      }
    },

    // =========================================================================
    // 3.3.4 INTRODUCTION TO TEMPERATURE EFFECTS (20 min)
    // =========================================================================
    {
      number: '3.3.4',
      title: 'Why Temperature Corrupts Strain Measurements',
      hours: '0.35 Hour (20 min)',
      whyItMatters:
        'Motorcycle tire pressure climbs between a cold morning and a hot afternoon, and railway tracks expand in summer sun. Heat affects BOTH the steel structure and the strain gauge—tricking instruments into reporting phantom loads.',
      paragraphs: [
        'Suppose you install a strain gauge on a steel bridge with zero extra trucks crossing, and the midday sun heats the steel by $+25^\\circ\\text{C}$. Your monitor suddenly jumps upward! Is a heavy truck secretly sitting on the bridge, or did the sun warm your gauge?',
        'Think of measuring your height every morning with a steel tape measure—except in hot weather, the measuring tape itself stretches longer! Are you shrinking, or is your instrument lying? In strain gauges, temperature causes two simultaneous errors: **(1)** the alloy’s electrical resistivity drifts with heat (Thermal Coefficient of Resistance, $\\beta$), and **(2)** if the specimen expands faster than the gauge foil ($\\alpha_s \\neq \\alpha_g$), the specimen mechanically stretches the glued foil.',
        'Combined, they produce **thermal apparent strain ($\\varepsilon_{\\text{app}}$)**—fake strain indicated even when mechanical load never changed. Section 3.4 teaches the two engineering fixes: adjacent-arm dummy balancing and self-temperature compensation.'
      ],
      equations: [
        {
          label: 'Eq. 3.7 — Thermal Apparent Strain Formula',
          tex: '\\varepsilon_{\\text{app}} = \\left[ \\frac{\\beta}{GF} + (\\alpha_s - \\alpha_g) \\right] \\Delta T',
          meaning: 'Total phantom strain equals electrical TCR drift plus differential thermal expansion over temperature rise ΔT.',
          symbols: [
            { symbol: '\\varepsilon_{\\text{app}}', name: 'Thermal Apparent Strain', unit: 'με' },
            { symbol: '\\beta', name: 'Alloy TCR', unit: 'ppm/°C' },
            { symbol: '\\alpha_s, \\alpha_g', name: 'Substrate & Foil CTE', unit: 'ppm/°C' },
            { symbol: '\\Delta T', name: 'Temperature Change', unit: '°C' }
          ]
        }
      ],
      keyIdea:
        'Heat changes resistance just like mechanical force does—so an uncompensated gauge cannot tell sunshine apart from an overloaded truck.',
      workedExamples: [
        {
          title: 'Desert Sun False Stress on Aluminum (+25°C)',
          problem:
            'An uncompensated gauge ($GF = 2.0$, $\\beta = +70\\text{ ppm}/^\\circ\\text{C}$, $\\alpha_g = 15\\text{ ppm}/^\\circ\\text{C}$) is bonded to an unloaded aluminum beam ($\\alpha_s = 23\\text{ ppm}/^\\circ\\text{C}$, $E = 70\\text{ GPa}$) calibrated at $20^\\circ\\text{C}$ and heated to $45^\\circ\\text{C}$ ($\\Delta T = +25^\\circ\\text{C}$). Find $\\varepsilon_{\\text{app}}$ and false stress $\\sigma_{\\text{false}}$.',
          steps: [
            {
              label: 'Calculate fractional thermal shift ΔR/R₀',
              detail: 'Add TCR drift and $GF(\\alpha_s - \\alpha_g)$, then multiply by $+25^\\circ\\text{C}$.',
              math: '\\frac{\\Delta R}{R_0} = [70 + 2.0(23 - 15)] \\times 10^{-6} \\times 25 = 86 \\times 25 = 2150\\text{ ppm}'
            },
            {
              label: 'Convert to apparent strain & equivalent stress',
              detail: 'Divide by $GF = 2.0$ and multiply by Young’s modulus $E = 70\\text{ GPa}$.',
              math: '\\varepsilon_{\\text{app}} = \\frac{2150}{2.0} = +1075\\,\\mu\\varepsilon \\implies \\sigma_{\\text{false}} = 70\\,\\text{GPa} \\times 1075 \\times 10^{-6} = 75.25\\text{ MPa}'
            }
          ],
          finalAnswer: 'ε_app = +1075 με → False Stress = 75.25 MPa!',
          engineeringNote:
            '75.25 MPa is over a quarter of aircraft aluminum yield strength—caused solely by a 25°C warm afternoon!'
        }
      ],
      commonMistake: {
        title: 'Blaming only wire resistivity or only metal expansion',
        explanation:
          'Thermal apparent strain comes from BOTH electrical resistivity drift (β/GF) and expansion mismatch (α_s − α_g). Compensating methods must cancel both together.'
      },
      tryItYourself: {
        prompt:
          'Syllabus Prep Note: Section 3.3.4 introduces why temperature corrupts strain readings; Section 3.4 covers the two practical cures (Adjacent-Arm Dummy Balancing and STC).'
      },
      summaryTable: {
        headers: ['Thermal Mechanism', 'Symbol Term', 'Physical Cause'],
        rows: [
          ['Electrical Resistivity Drift', '(β / GF) · ΔT', 'Electron scattering changes foil ohms with temperature'],
          ['Differential Expansion', '(α_s − α_g) · ΔT', 'Specimen expands faster/slower than foil, stretching glue'],
          ['Combined Artifact', 'ε_app', 'Instrument displays phantom stress without real load']
        ]
      }
    },

    // =========================================================================
    // 3.4 TEMPERATURE COMPENSATION TECHNIQUES (1 hr 30 min)
    // =========================================================================
    {
      number: '3.4',
      title: 'Temperature Compensation: Dummy Gauge & STC',
      hours: '1.5 Hours',
      whyItMatters:
        'Now that we know +25°C sun heat can mimic 75 MPa of false stress, how do engineers fix it? We have two classic methods: compare against an unloaded twin (Adjacent-Arm Dummy Balancing), or match the gauge alloy itself (Self-Temperature Compensation).',
      paragraphs: [
        '**3.4.1 Adjacent-Arm Balancing (Active vs. Dummy Gauge):** An **active gauge ($R_1$)** is bonded directly onto the loaded test specimen, so its resistance changes due to both mechanical strain and temperature ($R_1 = R_0 + \\Delta R_\\varepsilon + \\Delta R_T$). A **dummy gauge ($R_2$)** is an identical gauge bonded onto an **unloaded** block of the exact same metal sitting at the same temperature ($T_1 = T_2$), so it senses temperature drift only ($R_2 = R_0 + \\Delta R_T$). Wired in adjacent Wheatstone arms ($R_3 = R_4 = R_0$), the bridge numerator $R_1 R_3 - R_2 R_4 = R_0\\,\\Delta R_\\varepsilon$ cancels $\\Delta R_T$ identically. Meanwhile, in the denominator $(R_1+R_4)(R_2+R_3) = (2R_0 + \\Delta R_\\varepsilon + \\Delta R_T)(2R_0 + \\Delta R_T)$, since $\\Delta R_\\varepsilon, \\Delta R_T \\ll 2R_0$ ($<0.1\\%$), the denominator reduces to $(2R_0)(2R_0) = 4R_0^2$—eliminating all $T$-dependent terms and yielding $V_0 \\approx \\frac{1}{4}V_s\\,GF\\,\\varepsilon$ (and $V_0 = 0\\text{ V}$ exactly at $\\varepsilon = 0$ for any $\\Delta T$).',
        '**3.4.2 Self-Temperature Compensation (STC):** When there is no space or weight allowance for a dummy block, **Self-Temperature Compensation (STC)** engineers a **single** gauge’s alloy metallurgy so the thermally induced change in resistance equals zero: electrical resistance drift cancels mechanical thermal expansion mismatch between the gauge and the substrate, giving $\\beta_G + F_G(\\alpha_S - \\alpha_G) = 0$. Here $\\beta_G$ is the gauge foil TCR, $F_G$ is the gauge factor, $\\alpha_S$ is the substrate CTE, and $\\alpha_G$ is the gauge foil CTE.'
      ],
      equations: [
        {
          label: 'Eq. 3.8 — Dummy Gauge Bridge Cancellation vs STC Condition',
          tex: 'V_0 = V_s\\,\\frac{R_0\\,\\Delta R_\\varepsilon}{(2R_0+\\Delta R_\\varepsilon+\\Delta R_T)(2R_0+\\Delta R_T)} \\approx \\frac{1}{4}V_s\\,GF\\,\\varepsilon; \\qquad \\beta_G + F_G(\\alpha_S - \\alpha_G) = 0',
          meaning: 'Dummy gauges cancel ΔR_T in the numerator and simplify the denominator to 4R₀²; STC gauges cancel thermal resistance shift inside a single foil.',
          symbols: [
            { symbol: 'R_1, R_2', name: 'Active Gauge (R₀ + ΔR_ε + ΔR_T) & Dummy Gauge (R₀ + ΔR_T)', unit: 'Ω' },
            { symbol: '\\beta_G', name: 'Gauge Foil Temperature Coefficient of Resistance (TCR)', unit: 'ppm/°C' },
            { symbol: 'F_G', name: 'Gauge Factor', unit: 'dim-less' },
            { symbol: '\\alpha_S, \\alpha_G', name: 'Substrate CTE & Gauge Foil CTE', unit: 'ppm/°C' }
          ]
        }
      ],
      keyIdea:
        'Dummy gauges work on ANY material (even plastics or composites) provided both blocks share the exact same temperature; STC gauges save space using one gauge—but ONLY on the exact metal they were matched for!',
      workedExamples: [
        {
          title: 'Using STC-23 vs Mis-Matching STC-13 on Aluminum',
          problem:
            'An engineer replaces the uncompensated gauge on the $+25^\\circ\\text{C}$ heated aluminum beam ($75.25\\text{ MPa}$ false stress earlier) with a matched **STC-23** gauge (residual drift $\\approx 15\\,\\mu\\varepsilon$). What is the new error reduction—and why would grabbing a steel **STC-13** gauge fail?',
          steps: [
            {
              label: 'Compute residual stress with STC-23',
              detail: 'Multiply residual $15\\,\\mu\\varepsilon$ by $E = 70\\text{ GPa}$.',
              math: '\\sigma_{\\text{residual}} = 70\\,\\text{GPa} \\times 15 \\times 10^{-6} = 1.05\\text{ MPa} \\implies \\text{Reduction} = \\frac{75.25 - 1.05}{75.25} = 98.6\\%'
            },
            {
              label: 'Why STC-13 (Steel) fails on Aluminum',
              detail: 'Steel expands at ~12 ppm/°C while aluminum expands at ~23 ppm/°C.',
              math: '\\Delta\\alpha = 23 - 13 = 10\\text{ ppm}/^\\circ\\text{C} \\implies +250\\,\\mu\\varepsilon\\text{ fake strain for }+25^\\circ\\text{C}!'
            }
          ],
          finalAnswer: 'STC-23 cuts false stress by 98.6% (to ~1 MPa); never mount STC-13 on aluminum!'
        }
      ],
      commonMistake: {
        title: 'Leaving a dummy gauge in the shade or on a different material',
        explanation:
          'Merely putting a second resistor somewhere nearby does NOT guarantee dummy compensation. The dummy gauge must be bonded to an identical unloaded material block at the exact same thermal contact and temperature as the active gauge.'
      },
      tryItYourself: {
        prompt:
          'Question: Suppose you are testing an aluminum frame—would you grab a steel STC-13 gauge from the shelf? Also test Dummy vs STC-23 live in Interactive Lab 5 ("Strain Gauge Bridge")!'
      },
      summaryTable: {
        headers: ['Comparison Point', 'Adjacent-Arm Balancing (Dummy)', 'Self-Temperature Compensation (STC)'],
        rows: [
          ['Gauges Needed', 'Two gauges (1 Active + 1 Dummy)', 'One specially selected gauge'],
          ['Compensation Mechanism', 'Subtracted electrically in adjacent bridge arms', 'Matched metallurgically to specimen expansion'],
          ['Material Range', 'Works on any material (composites, custom alloys)', 'Strictly one target metal (STC-13 steel, STC-23 aluminum)'],
          ['Typical Limitation', 'Requires extra space & identical thermal block', 'Large error if alloy STC code does not match part']
        ]
      }
    },

    // =========================================================================
    // 3.5 CONNECTING THE WHOLE UNIT: STEEL BRIDGE SYNTHESIS (30 min)
    // =========================================================================
    {
      number: '3.5',
      title: 'Complete Unit Story: Instrumenting a Steel Bridge',
      hours: '0.5 Hour (30 min)',
      whyItMatters:
        'Every formula and circuit in Unit III works together on one real engineering job: checking whether a steel bridge safely carries heavy trucks through hot sunny days.',
      paragraphs: [
        'Walk step by step through the complete bridge test: **(1)** Clean the steel girder and bond a foil strain gauge (**Bonded gauge**, 3.2). **(2)** As a loaded truck crosses, the steel bends by tenths of a millimeter and shifts the gauge’s ohms via **Gauge Factor** (3.1). **(3)** Wire the gauges into a **Quarter, Half, or Full Wheatstone bridge**—or a **4-wire Constant-Current** run if cables span 100 m—to turn milliohms into clean millivolts (3.3).',
        '**(4)** Midday sunshine warms the steel by $+25^\\circ\\text{C}$, so either an **adjacent-arm dummy gauge** or an **STC-13 steel gauge** cancels thermal apparent strain (3.4). **(5)** Amplify the clean differential signal, digitize it, and certify safe bridge stress!',
        'Remember our closing truth: *Engineering does not depend on what our eyes can see—it depends on what we can measure. A strain gauge is tiny, yet it gives engineers the power to understand what is happening inside giant structures.*'
      ],
      equations: [
        {
          label: 'Eq. 3.9 — Full-System Bridge-to-Strain Calibration',
          tex: '\\varepsilon = \\frac{V_{\\text{ADC}}}{G_{\\text{amp}} \\cdot N_{\\text{bridge}} \\cdot V_s \\cdot GF / 4}, \\qquad N_{\\text{bridge}} \\in \\{1, 2, 4\\}',
          meaning: 'Unites amplifier gain, bridge topology factor (1×, 2×, 4×), excitation voltage, and Gauge Factor.',
          symbols: [
            { symbol: 'N_{\\text{bridge}}', name: 'Active Bridge Multiplier (1, 2, or 4)', unit: 'dimensionless' },
            { symbol: 'G_{\\text{amp}}', name: 'Instrumentation Amplifier Gain', unit: 'V/V' }
          ]
        }
      ],
      figureRef: 'u3_fig_applications',
      figureCaption: 'Figure 3.10: Industrial strain gauge applications—load cells, bridges, rotating shafts, and UTMs.',
      keyIdea:
        'Before exams, prioritize physical understanding over rote memorization: (1) Why GF links stretch to ohms, (2) How Quarter/Half/Full bridges scale 1×/2×/4×, and (3) How to separate mechanical strain from temperature drift.',
      workedExamples: [
        {
          title: 'End-to-End Steel Girder Check (No Calculator Trap)',
          problem:
            'A $120\\,\\Omega$ STC-13 gauge ($GF = 2.0$) in a $10\\text{ V}$ Half Bridge bending pair on a steel bridge reads $+6.0\\text{ mV}$ when a truck crosses at noon. Find the bending strain $\\varepsilon$ and steel stress $\\sigma$ ($E = 200\\text{ GPa}$).',
          steps: [
            {
              label: 'Invert the Half Bridge equation',
              detail: 'For Half Bridge bending, $V_o = (V_s \\cdot GF \\cdot \\varepsilon) / 2$.',
              math: '\\varepsilon = \\frac{2 V_o}{V_s \\cdot GF} = \\frac{2 \\times 0.006\\text{ V}}{10\\text{ V} \\times 2.0} = 0.00060 = 600\\,\\mu\\varepsilon'
            },
            {
              label: 'Convert strain to structural stress',
              detail: 'Multiply by $E_{\\text{steel}} = 200\\text{ GPa}$.',
              math: '\\sigma = 200 \\times 10^9\\text{ Pa} \\times 600 \\times 10^{-6} = 120\\text{ MPa}'
            }
          ],
          finalAnswer: 'ε = 600 με, Steel Stress = 120 MPa (safe below ~250 MPa yield)'
        }
      ],
      tryItYourself: {
        prompt:
          'Review the 5 Ten-Minute Classroom Demonstrations at the top of this chapter and practice answering the 8 Assessment Questions below!'
      },
      summaryTable: {
        headers: ['Teaching Priority', 'What You Must Explain Clearly'],
        rows: [
          ['Priority 1: Gauge Factor', 'Explain why stretching changes L, A, and ρ—not just the formula GF = (ΔR/R)/ε'],
          ['Priority 2: Wheatstone Bridges', 'Draw Quarter, Half, and Full bridges cleanly and explain why outputs scale 1 : 2 : 4'],
          ['Priority 3: Thermal Compensation', 'Distinguish mechanical load strain from apparent thermal strain using Dummy vs STC']
        ]
      }
    }
  ],

  formulaSheet: [
    { section: '3.1', topic: 'Mechanical Strain', tex: '\\varepsilon = \\frac{\\Delta L}{L_0},\\; 1\\,\\mu\\varepsilon = 10^{-6}', notes: 'Dimensionless ratio' },
    { section: '3.1', topic: 'Gauge Factor', tex: 'GF = \\frac{\\Delta R / R_0}{\\varepsilon} = 1 + 2\\nu + \\frac{\\Delta\\rho/\\rho_0}{\\varepsilon}', notes: 'ΔR = GF · R₀ · ε' },
    { section: '3.3.1', topic: 'Ballast Circuit', tex: 'I = \\frac{V_s}{R_b+R_g},\\; \\Delta V_0 = V_s\\frac{m}{(1+m)^2}\\frac{\\Delta R}{R_0}', notes: 'Peaks at m = 1 (η = 0.25); AC only' },
    { section: '3.3.2', topic: 'Bridge Balance', tex: '\\frac{R_1}{R_4} = \\frac{R_2}{R_3} \\iff R_1 R_3 = R_2 R_4', notes: 'Resting output V₀ = 0.000 V' },
    { section: '3.3.2', topic: 'Quarter / Half / Full', tex: 'V_Q \\approx \\frac{V_s GF\\varepsilon}{4},\\; V_H = \\frac{V_s GF\\varepsilon}{2},\\; V_F = V_s GF\\varepsilon', notes: '1×, 2× (linear), 4× (linear + max SNR)' },
    { section: '3.3.3', topic: 'Constant Current', tex: 'V_g = I R_g \\implies \\Delta V_g = I \\Delta R', notes: '4-wire Kelvin ignores cable drop' },
    { section: '3.3.4', topic: 'Thermal Apparent Strain', tex: '\\varepsilon_{\\text{app}} = \\left[\\frac{\\beta}{GF} + (\\alpha_s - \\alpha_g)\\right]\\Delta T', notes: 'Electrical TCR + differential expansion' },
    { section: '3.4', topic: 'Compensation Laws', tex: '\\Delta R_1 - \\Delta R_2 = \\Delta R_{\\text{mech}};\\; \\beta_{\\text{STC}} = -GF(\\alpha_s - \\alpha_g)', notes: 'Dummy balancing vs STC alloy' }
  ],

  practiceQuestions: [
    {
      number: 1,
      section: '3.1 (Quiz Q1)',
      question: 'A strain gauge has nominal resistance $120\\,\\Omega$, gauge factor $2$, and experiences $500\\,\\mu\\varepsilon$. What is the resistance change $\\Delta R$?',
      finalAnswer: '$0.12\\,\\Omega$ ($\\Delta R = 2 \\times 120 \\times 500 \\times 10^{-6}$).'
    },
    {
      number: 2,
      section: '3.2 (Quiz Q2)',
      question: 'Which strain gauge is directly attached to the surface of a test specimen: Unbonded, Bonded, Dummy, or Ballast?',
      finalAnswer: 'Bonded strain gauge (cemented directly to follow surface strain).'
    },
    {
      number: 3,
      section: '3.3.2 (Quiz Q3)',
      question: 'In a quarter-bridge circuit, how many active strain gauges are used?',
      finalAnswer: 'One active gauge (with three fixed completion resistors).'
    },
    {
      number: 4,
      section: '3.3.3 (Quiz Q4)',
      question: 'In a constant-current circuit, gauge resistance increases while current remains fixed. What happens to the voltage across the gauge?',
      finalAnswer: 'It increases proportionally ($\\Delta V = I \\cdot \\Delta R$).'
    },
    {
      number: 5,
      section: '3.4.1 (Quiz Q5)',
      question: 'Why is a dummy gauge used in adjacent-arm Wheatstone bridge balancing?',
      finalAnswer: 'To compensate for unwanted temperature effects while preserving mechanical strain.'
    },
    {
      number: 6,
      section: '3.4.2 (Quiz Q6)',
      question: 'What is the main idea of self-temperature compensation (STC)?',
      finalAnswer: 'Matching the gauge alloy’s thermal characteristics to the test specimen material ($\\beta = -GF(\\alpha_s - \\alpha_g)$).'
    },
    {
      number: 7,
      section: '3.3.2',
      question: 'A bridge has $GF = 2.0$, $V_s = 5.0\\text{ V}$, and $\\varepsilon = 1000\\,\\mu\\varepsilon$. Calculate $V_o$ for Quarter, Half, and Full bridge arrangements.',
      finalAnswer: 'Quarter $= 2.5\\text{ mV}$, Half $= 5.0\\text{ mV}$, Full $= 10.0\\text{ mV}$.'
    },
    {
      number: 8,
      section: '3.3.3 & 3.4',
      question: 'If a $120\\,\\Omega$ gauge carries a constant $10\\text{ mA}$ current and $\\Delta R = +0.12\\,\\Omega$, calculate $\\Delta V$. Also explain why putting an STC-13 steel gauge on aluminum fails.',
      finalAnswer: '$\\Delta V = 1.2\\text{ mV}$. STC-13 fails on aluminum because aluminum expands roughly twice as fast ($23\\text{ vs }13\\text{ ppm}/^\\circ\\text{C}$), leaving large thermal apparent strain.'
    }
  ]
};
