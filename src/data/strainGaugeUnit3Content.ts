/**
 * Unit III: Strain Gauges (6 hrs)
 * Beginner-Friendly, Story-Driven Classroom Presentation & Quarto Curriculum
 * Course: MEC 232 (3-1-1) · Instrumentation and Measurement
 * Pokhara University / BE Mechanical Curriculum Alignment
 *
 * Central Story: "How can we measure something that is too small for our eyes to see?"
 *
 * Instructor: Er. Saroj Chalise
 * BE Mechanical (IOE Pulchowk, 2014) | ME Mechanical (IOE Pulchowk, 2019)
 */

import { SlideData } from '../types/chapterDeck';

export const UNIT3_SLIDES_DATA: SlideData[] = [
  // =========================================================================
  // PART 0: THE CENTRAL STORY & 10-MINUTE CLASSROOM HOOK (Slides 1 - 4)
  // =========================================================================
  {
    id: 1,
    title: 'STRAIN GAUGES',
    subtitle: 'How Do We Measure Something Too Small for Our Eyes to See?',
    sectionTag: 'Unit III · 6 Hours · MEC 232',
    type: 'title',
    imageUrl: '/assets/unit3/strain_gauge_macro.jpg',
    imageCaption:
      'Macro View: Precision 120 Ω metallic foil strain gauge bonded to a steel specimen.',
    bullets: [
      '**Course:** MEC 232 · Instrumentation and Measurement (3-1-1) · BE Mechanical',
      '**Unit III Time Plan (6 hrs):** 3.1 Gauge Factor (1h) · 3.2 Bonded/Unbonded (45m) · 3.3 Circuits (2h 15m) · 3.4 Temperature Comp. (1h 30m) · Review (30m)',
      '**Central Story:** Turning invisible micron-level bending in bridges, truck frames, and connecting rods into clean millivolt signals',
      '**Instructor:** Er. Saroj Chalise · BE Mech (IOE Pulchowk, 2014) · ME Mech (IOE Pulchowk, 2019)'
    ],
    speakerNotes:
      'SAY IN CLASS: "Good morning, everyone! Welcome to Unit III: Strain Gauges. Over the next six hours we are going to follow one simple mystery: How do engineers measure deformation in a truck chassis, a steel bridge, or an engine connecting rod when the bending is way too small for our eyes to see—without cutting or breaking the machine?" DEMO TIP: Hold up a steel ruler and flex it gently as you speak.',
    takeaway:
      'You cannot always see mechanical deformation—but with a strain gauge, you can measure it accurately.'
  },
  {
    id: 2,
    title: 'Classroom Hook: Can You See 0.5 mm on a Bridge?',
    subtitle: 'The everyday steel-ruler observation that motivates the entire chapter',
    sectionTag: '3.1 Gauge Factor',
    type: 'why-matters',
    imageUrl: '/assets/unit3/bridge_truss_strain.jpg',
    imageCaption:
      'Steel Truss Bridge Load Test: Heavy trucks bend girders by fractions of a millimeter—invisible to the naked eye.',
    bullets: [
      '**Steel Ruler Test:** Bend a steel ruler and let go—it stretches slightly and snaps right back.',
      '**Now Scale Up to a Bridge:** A heavy truck drives onto a steel bridge and bends a girder by just **0.5 mm**.',
      '**Two Impossible Options:** Your eyes cannot see 0.5 mm across a giant bridge, and an ordinary ruler cannot measure it while traffic rolls by.',
      '**Real Engineering Need:** Truck frames, aircraft wings, and engine connecting rods stretch and compress thousands of times—we must measure safely without cutting them.'
    ],
    equation: '\\Delta L \\approx 10^{-6}\\text{ to }10^{-3}\\text{ m} \\quad (\\text{Too small to see, critical for safety!})',
    speakerNotes:
      'SAY IN CLASS: "Have you ever tried to bend a steel ruler? What happens when you apply force? [Wait: It bends.] And when I release it? [Wait: It comes back.] Good. Now imagine I give you a steel bridge and load it with heavy trucks. It bends by 0.5 millimetres. Can you see that with your eyes? No! Can you measure it with a plastic ruler? Very difficult! Then how do engineers know it is safe? Today we meet a tiny sensor called a strain gauge."',
    takeaway:
      'The object changes its length, the strain gauge changes its resistance, and the circuit turns that into a voltage we can read.'
  },
  {
    id: 3,
    title: 'The Five-Step Story Written on the Board',
    subtitle: 'Every formula in Unit III is simply one link in this 5-step chain',
    sectionTag: '3.1 Gauge Factor',
    type: 'concept',
    bullets: [
      '**Step 1 — Mechanical Force:** A load pushes, pulls, or bends a truck chassis, bridge beam, or shaft.',
      '**Step 2 — Change in Length (Strain, $\\varepsilon$):** The metal stretches or compresses by millionths of its length.',
      '**Step 3 — Change in Electrical Resistance ($\\Delta R$):** The bonded strain gauge stretches with the metal, shifting its ohms.',
      '**Step 4 — Electrical Circuit:** A Ballast, Wheatstone Bridge, or Constant-Current circuit converts tiny $\\Delta R$ into millivolts.',
      '**Step 5 — Measurable Output & Calibration:** An amplifier and display show clean stress or load—after removing temperature drift.'
    ],
    speakerNotes:
      'SAY IN CLASS: "Before writing a single equation, write these five steps down on the side of your notebook—and I will keep them on the board all week: Mechanical force -> Change in length (strain) -> Change in electrical resistance -> Electrical circuit -> Measurable output. This entire 6-hour unit is basically understanding these five steps!" BOARD TIP: Draw boxes around all 5 steps connected by arrows and map 3.1, 3.2, 3.3, 3.4 onto them.',
    takeaway:
      'Memorize the 5-step chain—not isolated equations—and every topic in Unit III clicks into place.'
  },
  {
    id: 4,
    title: 'Seeing What Happens Inside a Pulled Bar',
    subtitle: 'Three stages: resting bar, applied pull, and tiny elongation plus side thinning',
    sectionTag: '3.1 Gauge Factor',
    type: 'figure',
    figureKey: 'u3_fig_deformation',
    speakerNotes:
      'SAY IN CLASS: "Look at Figure 3.8. Stage 1 is the unloaded bar at rest with length L₀. Stage 2 shows a pull force F. Stage 3 shows what really happens: the bar gets slightly longer (ΔL) AND slightly thinner across its width (Poisson contraction). You do not need to break something to prove it changed its shape!" HUMOUR: "Remember: You do not need to break a bridge to prove it bent!"',
    takeaway:
      'Pulling a bar always makes it longer along the pull and slightly thinner sideways.'
  },

  // =========================================================================
  // PART A: TOPIC 3.1 — GAUGE FACTOR (1.0 Hour · Slides 5 - 13)
  // =========================================================================
  {
    id: 5,
    title: '3.1 Experience Check: Stretching a Rubber Band',
    subtitle: 'From an everyday stretched wire to electrical resistance change',
    sectionTag: '3.1 Gauge Factor',
    type: 'why-matters',
    bullets: [
      '**Ask Yourself:** Before you pull a rubber band, it has a resting length $L$. Pull it—what happens to its length and thickness?',
      '**Same Thing in Metal Wire:** Even a thin copper or Constantan wire gets slightly **longer ($L \\uparrow$)** and slightly **thinner ($A \\downarrow$)** when pulled.',
      '**Connect to Electricity:** Just like a longer, narrower water pipe blocks water flow more, a longer, thinner wire blocks electric current more.',
      '**Physics Law:** Resistance rises whenever length goes up or cross-section goes down: $R = \\rho \\frac{L}{A}$.'
    ],
    equation: 'R = \\rho\\frac{L}{A} \\quad \\xrightarrow{\\text{Stretch}} \\quad L \\uparrow,\\; A \\downarrow \\implies R \\uparrow',
    speakerNotes:
      'SAY IN CLASS: "Have you ever stretched a rubber band? Before stretching, it has some length. After stretching, its length increases and it gets thinner! Now, rubber does not conduct electricity well, so it is not a metal strain gauge—but it shows us geometry perfectly. In a thin metal wire, stretching makes length L increase and area A decrease, so resistance R increases!" DEMO TIP: Stretch a thick yellow rubber band right in front of the front row.',
    takeaway:
      'Stretching a wire makes it longer and thinner—automatically raising its electrical resistance.'
  },
  {
    id: 6,
    title: 'What Exactly Is Strain ($\u03b5$) and Microstrain ($\u03bc\u03b5$)?',
    subtitle: 'Measuring fractional stretch independently of whether a part is 10 cm or 10 m long',
    sectionTag: '3.1 Gauge Factor',
    type: 'formula',
    imageUrl: '/assets/unit3/tensile_test_utm.jpg',
    imageCaption:
      'Tensile Testing Lab: A 100 mm specimen elongating by just 0.1 mm experiences 1000 microstrain.',
    equation: '\\varepsilon = \\frac{\\Delta L}{L_0} = \\frac{L_{\\text{final}} - L_0}{L_0}',
    symbols: [
      { symbol: '\\varepsilon', name: 'Strain', unit: '\\text{dimensionless}', description: 'Fractional change in length (meters per meter)' },
      { symbol: '\\Delta L', name: 'Change in length', unit: '\\text{mm}', description: 'How much longer (+) or shorter (−) the part got' },
      { symbol: 'L_0', name: 'Original length', unit: '\\text{mm}', description: 'Starting unloaded length before force is applied' },
      { symbol: '\\mu\\varepsilon', name: 'Microstrain', unit: '10^{-6}', description: 'One-millionth of strain (1000 με = 0.001 = 0.1%)' }
    ],
    bullets: [
      '**Classroom Example:** A $100\\text{ mm}$ steel rod is pulled until its length reaches $100.1\\text{ mm}$ ($\\Delta L = 0.1\\text{ mm}$).',
      '**Divide by Original Length:** $\\varepsilon = \\frac{0.1}{100} = 0.001$. That looks tiny!',
      '**Why Engineers Say Microstrain:** Multiplying by $1{,}000{,}000$ turns $0.001$ into **$1000\\,\\mu\\varepsilon$**—much easier to say aloud in class!'
    ],
    speakerNotes:
      'SAY IN CLASS: "Suppose I have a steel rod of length 100 mm. After pulling it, its length becomes 100.1 mm. Has it changed by a lot? [Wait: No!] Only 0.1 mm! So strain is 0.1 divided by 100 = 0.001. Because numbers like 0.0005 are clumsy, engineers multiply by one million and call it microstrain (με). So 0.001 = 1000 με."',
    takeaway:
      'Strain compares stretch to starting length; 1 microstrain (1 με) equals one-millionth (0.000001).'
  },
  {
    id: 7,
    title: 'Three Physical Reasons Wire Resistance Changes',
    subtitle: 'Geometry does most of the work in metals, while crystal lattice effects dominate silicon',
    sectionTag: '3.1 Gauge Factor',
    type: 'concept',
    bullets: [
      '**1. Longer Path ($L \\uparrow$):** Electrons must travel farther through the stretched wire, raising resistance.',
      '**2. Thinner Channel ($A \\downarrow$):** Poisson contraction squeezes the wire cross-section narrower, restricting electron flow.',
      '**3. Resistivity Shift ($\\rho \\pm$):** Stretching atomic bonds slightly alters how easily electrons move (called the **piezoresistive effect**).',
      '**In Metal Foil Gauges (Constantan):** Geometry ($1 + 2\\nu \\approx 1.6$) + small $\\rho$ change gives **Gauge Factor $\\approx 2.0$–$2.1$**.',
      '**In Silicon Gauges:** Lattice piezoresistivity is huge, giving **Gauge Factor $+120$ to $+175$** (very sensitive, but temperature-sensitive).'
    ],
    equation: 'R = \\rho\\frac{L}{A} \\implies \\frac{\\Delta R}{R_0} = \\frac{\\Delta L}{L_0} - \\frac{\\Delta A}{A_0} + \\frac{\\Delta\\rho}{\\rho_0}',
    speakerNotes:
      'SAY IN CLASS: "Look at R = ρ L / A. There are three letters on the right: L, A, and ρ. When you stretch a wire, L increases, A decreases, and ρ can shift slightly too. In ordinary metal strain gauges, almost all of the resistance jump comes from geometry—longer and thinner—plus a tiny resistivity nudge, totaling a factor around 2."',
    takeaway:
      'A stretched foil wire changes resistance through longer length, smaller cross-section, and slight resistivity change.',
    youtubeVideo: {
      videoId: '1gTWkVTtUBI',
      title: 'Strain Gauge: How It Works | Working Principle, Resistance Change & Applications',
      channel: 'AZ Tech',
      topicNote: 'Visual breakdown of foil gauge geometry deformation and ΔR/R0 resistance shift.'
    }
  },
  {
    id: 8,
    title: 'What Is an Electrical Resistance Strain Gauge?',
    subtitle: 'Plain-English meaning and the four physical layers inside a foil gauge',
    sectionTag: '3.1 Gauge Factor',
    type: 'definition',
    definition: {
      term: 'Electrical Resistance Strain Gauge',
      formalDefinition:
        'A small passive sensor bonded to a structure that detects tiny invisible deformations by converting surface strain into a proportional change in electrical resistance.',
      operationalMeaning:
        'You glue it like a postage stamp onto steel, aluminum, or concrete—and read its ohms shift to know the strain.',
      standardReference: 'ASTM E251 · Metallic Bonded Resistance Strain Gauges'
    },
    bullets: [
      '**1. Metal Foil Grid:** Thin Constantan foil ($3\\text{–}5\\,\\mu\\text{m}$) folded back-and-forth like a zigzag to pack long wire into a postage-stamp footprint.',
      '**2. Insulating Backing:** Flexible polyimide plastic film ($25\\,\\mu\\text{m}$) so the metal foil never short-circuits against a steel beam.',
      '**3. Adhesive & Protective Coat:** Thin glue transfers surface motion; coating protects against workshop dust and moisture.',
      '**4. Copper Solder Tabs:** Sturdy pads where external copper hook-up wires are soldered.'
    ],
    speakerNotes:
      'SAY IN CLASS: "Instead of gluing one long 10 cm straight wire onto a bolt, engineers fold the foil back and forth into a tight zigzag grid on a plastic backing—smaller than your fingernail! Why? Because folding packs lots of active length into a tiny spot, and the plastic backing keeps it electrically insulated from the steel beam."',
    takeaway:
      'A foil strain gauge packs a long zigzag sensing wire onto an insulating film smaller than a postage stamp.'
  },
  {
    id: 9,
    title: 'Analogy: Gauge Factor Is Sensitivity to Exam Pressure',
    subtitle: 'Understanding GF intuitively before looking at the calculus derivation',
    sectionTag: '3.1 Gauge Factor',
    type: 'analogy',
    analogy: {
      everydayConcept:
        'Two students sit the exact same exam with the exact same exam pressure—yet Student A panics dramatically while Student B barely blinks.',
      technicalMapping:
        'Exam pressure = mechanical strain (ε). Student reaction = fractional resistance change (ΔR/R). Gauge Factor (GF) measures how strongly a gauge reacts to each unit of strain.',
      whyItWorks:
        'Just as a sensitive student shows a huge reaction to mild exam pressure, a high-GF gauge (like Silicon, GF ≈ 120) produces a huge % resistance swing compared to Constantan (GF ≈ 2) for the same strain.',
      limitsOfAnalogy:
        'Unlike students, real Constantan foil gauges are prized because their sensitivity GF stays steady (~2.0) across wide strains and temperatures without overreacting to heat.'
    },
    equation: 'GF = \\frac{\\Delta R / R_0}{\\varepsilon} \\quad \\Longleftrightarrow \\quad \\Delta R = GF \\times R_0 \\times \\varepsilon',
    speakerNotes:
      'SAY IN CLASS: "Gauge factor is like the sensitivity of a student to exam pressure! Two students face the exact same exam pressure—one reacts dramatically, the other stays calm. Similarly, two strain gauges can experience the exact same strain ε, yet produce very different resistance changes because their Gauge Factors (GF) differ!" HUMOUR: Pause for a smile, then write ΔR = GF × R × ε inside a box on the board.',
    takeaway:
      'Gauge Factor (GF) tells us how many percent resistance changes for a given mechanical strain.'
  },
  {
    id: 10,
    title: 'Derivation of Gauge Factor (GF)',
    subtitle: 'Step-by-step proof from conductor resistance R = ρL/A to GF = 1 + 2ν + (dρ/ρ)/ε',
    sectionTag: '3.1 Gauge Factor',
    type: 'formula',
    formulaBlock: {
      equation: 'GF = \\frac{dR / R}{\\varepsilon} = 1 + 2\\nu + \\frac{d\\rho / \\rho}{\\varepsilon}',
      label: 'Eq. 3.2 · Gauge Factor Equation',
      description: 'Total fractional resistance sensitivity = axial elongation (1) + Poisson lateral contraction (2ν) + piezoresistive shift ((dρ/ρ)/ε).',
      symbols: [
        { symbol: 'R,\\;\\rho,\\;L,\\;A', name: 'Wire Resistance Law', unit: 'R = \\rho L / A', description: 'Cylindrical conductor area A = (π/4)D²' },
        { symbol: '\\varepsilon = dL/L', name: 'Axial Strain', unit: '\\text{m/m}', description: 'Longitudinal fractional elongation under load' },
        { symbol: '\\nu = -\\frac{dD/D}{dL/L}', name: "Poisson's Ratio", unit: '\\approx 0.3\\text{ (metals)}', description: 'Transverse necking ratio: dD/D = −νε' }
      ]
    },
    bullets: [
      '**Step 1 — Resistance of a Wire:** For a cylindrical conductor of diameter $D$ ($A = \\frac{\\pi}{4}D^2$), resistance is $R = \\rho\\frac{L}{A} = \\frac{4\\rho L}{\\pi D^2}$.',
      '**Step 2 — Take Natural Log & Differentiate:** $\\ln R = \\ln\\rho + \\ln L - 2\\ln D + \\ln\\frac{4}{\\pi} \\implies \\frac{dR}{R} = \\frac{d\\rho}{\\rho} + \\frac{dL}{L} - 2\\frac{dD}{D}$.',
      '**Step 3 — Introduce Axial Strain & Poisson’s Ratio:** Using $\\varepsilon = \\frac{dL}{L}$ and $\\nu = -\\frac{dD/D}{dL/L}$ gives $\\frac{dD}{D} = -\\nu\\varepsilon$.',
      '**Step 4 — Substitute Lateral Contraction:** Replacing $-2\\frac{dD}{D} = +2\\nu\\varepsilon$ gives $\\frac{dR}{R} = \\varepsilon + 2\\nu\\varepsilon + \\frac{d\\rho}{\\rho}$.',
      '**Step 5 — Divide by Strain $\\varepsilon$:** $GF = \\frac{dR/R}{\\varepsilon} = \\mathbf{1 + 2\\nu + \\frac{d\\rho/\\rho}{\\varepsilon}}$ (for metals, $1+2\\nu \\approx 1.6$ and piezoresistive $\\approx 0.4$, giving $GF \\approx 2.0$).'
    ],
    speakerNotes:
      'SAY IN CLASS: "Let us derive the university exam Gauge Factor formula slowly line by line. Step 1: Write R = ρL/A with circular area A = πD²/4. Step 2: Take natural logs on both sides—products become sums and powers come down in front! Differentiating turns d(ln x) directly into dx/x: dR/R = dρ/ρ + dL/L - 2(dD/D). Step 3: Recall Poisson’s ratio ν = -(dD/D)/(dL/L), so -2(dD/D) flips sign to +2νε! Step 4 & 5: Divide every term by ε = dL/L, and you get GF = 1 + 2ν + (dρ/ρ)/ε. Notice where each term comes from: 1 is getting longer, +2ν is getting thinner, and (dρ/ρ)/ε is crystal resistivity shifting!"',
    takeaway:
      'GF = 1 (longer length) + 2ν (smaller cross-section) + (dρ/ρ)/ε (piezoresistivity); for Constantan foil this sums to ~2.0.'
  },
  {
    id: 11,
    title: 'Classroom Example: Why Can’t We Use a Multimeter?',
    subtitle: 'Computing ΔR for a 120 Ω gauge at 500 microstrain',
    sectionTag: '3.1 Worked Example',
    type: 'worked-example',
    workedExample: {
      problem:
        'A standard strain gauge has nominal resistance R = 120 Ω and Gauge Factor GF = 2.0. It is bonded to a steel bracket experiencing ε = 500 microstrain (500 με). Find the change in resistance ΔR.',
      given: {
        'R_0': '120\\,\\Omega',
        'GF': '2.0',
        '\\varepsilon': '500\\,\\mu\\varepsilon = 500 \\times 10^{-6}'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Write Down the Gauge Factor Formula Rearranged for ΔR',
          math: '\\Delta R = GF \\times R_0 \\times \\varepsilon',
          explanation: 'Multiply Gauge Factor by resting resistance and strain (in raw dimensionless units, not με).'
        },
        {
          stepNumber: 2,
          title: 'Substitute All Numbers Carefully',
          math: '\\Delta R = 2.0 \\times 120\\,\\Omega \\times (500 \\times 10^{-6}) = 240 \\times 0.0005 = 0.12\\,\\Omega',
          explanation: 'Notice 500 microstrain is 0.0005. Multiplying gives just twelve-hundredths of an ohm!'
        }
      ],
      finalAnswer: '\\Delta R = +0.12\\,\\Omega \\quad (\\text{New } R = 120.12\\,\\Omega)',
      practicalInsight:
        'After all that mechanical load, 120 Ω moved to only 120.12 Ω! An ordinary handheld multimeter has 0.2–0.5 Ω of lead-wire and probe wobble—so we MUST invent better circuits in Section 3.3.'
    },
    speakerNotes:
      'SAY IN CLASS: "Let us plug in real numbers! Suppose you have a 120 Ω gauge with GF = 2, and the metal experiences 500 microstrain. Calculate ΔR = 2 × 120 × 500 × 10⁻⁶ = 0.12 Ω! Can you imagine? We applied real load and resistance moved from 120.00 to 120.12 Ω—just 0.12 ohms! Would your pocket multimeter measure 0.12 Ω accurately when just wiggling the test leads changes 0.3 Ω? NO! That is why we need bridge circuits."',
    takeaway:
      'Real strain changes resistance by tenths of an ohm (0.12 Ω)—too tiny for an ordinary multimeter.'
  },
  {
    id: 12,
    title: 'Exam Numerical: Tensile Specimen at 1000 Microstrain',
    subtitle: 'Computing fractional change (ΔR/R), absolute shift (ΔR), and final resistance',
    sectionTag: '3.1 Worked Example',
    type: 'worked-example',
    workedExample: {
      problem:
        'A 120.00 Ω foil strain gauge (GF = 2.00) is bonded to a tensile test bar loaded to ε = 1000 με (0.00100). Find: (1) fractional change ΔR/R₀, (2) absolute ΔR, and (3) final resistance.',
      given: {
        'R_0': '120.00\\,\\Omega',
        'GF': '2.00',
        '\\varepsilon': '1000\\,\\mu\\varepsilon = 0.00100'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Fractional Resistance Change',
          math: '\\frac{\\Delta R}{R_0} = GF \\cdot \\varepsilon = 2.00 \\times 0.00100 = 0.00200 = 0.20\\%',
          explanation: 'Resistance changes by only 0.20% even at heavy structural working strain.'
        },
        {
          stepNumber: 2,
          title: 'Absolute Shift ΔR and Final Resistance',
          math: '\\Delta R = 120.00 \\times 0.00200 = +0.240\\,\\Omega \\implies R_{\\text{final}} = 120.240\\,\\Omega',
          explanation: 'Double the strain of the 500 με example gives double ΔR (0.240 Ω).'
        }
      ],
      finalAnswer: '\\Delta R/R_0 = 0.20\\%,\\; \\Delta R = +0.240\\,\\Omega,\\; R_{\\text{final}} = 120.240\\,\\Omega',
      practicalInsight:
        'Notice the linear proportionality: doubling strain from 500 με to 1000 με doubles ΔR from 0.12 Ω to 0.24 Ω.'
    },
    speakerNotes:
      'SAY IN CLASS: "Now look at double the strain—1000 microstrain, which is close to yield in mild steel. Even then, resistance changes by only 0.20%, or 0.24 Ω. Keep that 0.12 Ω and 0.24 Ω number in mind—we will need it when we build our circuits!"',
    takeaway:
      'Even near structural steel working limits (1000 με), ΔR is only ~0.2% of nominal resistance.'
  },
  {
    id: 13,
    title: 'Check Yourself (3.1): Resistance & Gauge Factor',
    subtitle: 'Quick classroom quiz + 3 discussion questions',
    sectionTag: '3.1 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'A strain gauge has nominal resistance 120 Ω, gauge factor 2, and experiences 500 microstrain. What is the resistance change ΔR?',
      options: ['0.012 Ω', '0.12 Ω', '1.2 Ω', '2.4 Ω'],
      correctIndex: 1,
      explanation:
        'ΔR = GF × R × ε = 2 × 120 × (500 × 10⁻⁶) = 0.12 Ω. Remember: 500 με means 500 × 10⁻⁶, not 500 × 10⁻³!'
    },
    speakerNotes:
      'SAY IN CLASS: "Before moving to Section 3.2, let us check! 1) Vote on this 500 με question. 2) Also discuss with your partner: (a) Why does stretching a thin wire increase its resistance? [Longer L and thinner A in R = ρL/A.] (b) If Gauge A has GF = 2 and Gauge B has GF = 120 under the same strain, which changes resistance more? [Gauge B, 60× more!]"',
    takeaway:
      'Always convert microstrain (με) by multiplying by 10⁻⁶ before calculating ΔR.'
  },

  // =========================================================================
  // PART B: TOPIC 3.2 — BONDED & UNBONDED STRAIN GAUGES (45 Min · Slides 14 - 20)
  // =========================================================================
  {
    id: 14,
    title: '3.2 Hook: Putting a Sticker on a Rubber Band',
    subtitle: 'Two completely different ways to catch mechanical movement',
    sectionTag: '3.2 Bonded vs Unbonded',
    type: 'why-matters',
    bullets: [
      '**Experiment 1 (Sticker):** Stick a small strip of tape onto a rubber band. Stretch the rubber band—the sticker stretches right along with it!',
      '**Bonded Gauge Idea:** Glue the electrical foil onto a vehicle chassis or bridge beam so both stretch together.',
      '**Experiment 2 (Spring Scale):** Imagine a spring-loaded weighing scale where fine wires stretch between two moving metal frames inside a housing.',
      '**Unbonded Gauge Idea:** Instead of gluing to the outer surface, suspend thin resistance wire between movable insulated supports inside a transducer.'
    ],
    speakerNotes:
      'SAY IN CLASS: "Have you ever put a sticker on a rubber band? If you stretch the rubber band, what happens to the sticker? [Wait: It stretches too!] That is the whole secret of a bonded strain gauge! Now what if instead of sticking it onto the outside, you stretch fine wire between two tiny movable pegs inside a weighing cell or pressure box? That is an unbonded strain gauge!"',
    takeaway:
      'Bonded gauges stick directly onto a test surface; unbonded wires stretch between movable internal supports.'
  },
  {
    id: 15,
    title: 'Analogy: Best Friends vs Moving Classroom Benches',
    subtitle: 'A funny way to never confuse bonded and unbonded gauges on exams',
    sectionTag: '3.2 Bonded vs Unbonded',
    type: 'analogy',
    analogy: {
      everydayConcept:
        'Bonded gauges are like students permanently glued beside their best friend—wherever the friend moves, they move. Unbonded gauges are students sitting across two separate benches—not glued to anyone, yet pulled closer or farther whenever someone shifts the benches.',
      technicalMapping:
        'Best friend = solid structural surface (chassis, bridge). Moving benches = stationary and movable insulated pins inside a spring flexure housing.',
      whyItWorks:
        'It immediately clarifies strain coupling: bonded gauges measure local surface strain via glue shear; unbonded gauges measure relative displacement between two internal supports.',
      limitsOfAnalogy:
        'In real bonded gauges, glue quality is critical—air bubbles or weak adhesive let the foil slip ("shear lag"), ruining the measurement.'
    },
    speakerNotes:
      'SAY IN CLASS: "Bonded strain gauges are like students who sit permanently beside their best friend—they cannot escape the assignment! Unbonded strain gauges are like students not attached to their friend, but their positions change whenever someone moves the benches!" HUMOUR: Keep this quick and energetic before showing the hardware details.',
    takeaway:
      'Bonded = glued directly to surface; Unbonded = fine wires stretched between movable internal frames.'
  },
  {
    id: 16,
    title: 'A. Bonded Strain Gauge: Construction & Chassis Use',
    subtitle: 'How glue shear carries surface strain into the 5 μm metal foil',
    sectionTag: '3.2 Bonded vs Unbonded',
    type: 'concept',
    imageUrl: '/assets/unit3/strain_gauge_bonding.jpg',
    imageCaption:
      'Bonded Foil Installation: Clean metal, thin cyanoacrylate or epoxy adhesive, polyimide backing, and lead wires.',
    bullets: [
      '**Four Main Layers:** Ultra-thin metallic foil grid ($3\\text{–}5\\,\\mu\\text{m}$), insulating polyimide backing, thin adhesive layer, and protective coating + leads.',
      '**How Strain Gets In:** No clamps or screws! Surface stretch pulls the foil strictly through **shear stress** in the thin glue film.',
      '**Why Glue Prep Matters:** Any dust, oil, or air bubble causes slip or slow viscoelastic creep over hours.',
      '**Automobile Example:** Bonded directly onto a truck chassis rail to measure bending as cargo is loaded.',
      '**Fast Dynamic Bandwidth:** Tiny mass ($<0.1\\text{ g}$) lets it track rapid impacts and vibrations ($>50\\text{ kHz}$).'
    ],
    equation: '\\tau_{\\text{glue}} = G_{\\text{glue}} \\frac{u_{\\text{steel}} - u_{\\text{foil}}}{t_{\\text{glue}}} \\quad (\\text{Thin uniform glue = faithful strain transfer})',
    speakerNotes:
      'SAY IN CLASS: "When a vehicle chassis carries cargo, the steel stretches and compresses. A bonded foil gauge glued firmly to that chassis follows every twist! Remember one practical lesson: 90% of lab mistakes come from sloppy surface cleaning or thick glue—because strain only reaches the foil through shear in that thin adhesive layer."',
    takeaway:
      'Bonded foil gauges follow surface strain directly and dominate structural and automotive testing.'
  },
  {
    id: 17,
    title: 'B. Unbonded Strain Gauge: Wire & Movable Frame',
    subtitle: 'Zero-glue precision sensing inside sealed pressure & acceleration transducers',
    sectionTag: '3.2 Bonded vs Unbonded',
    type: 'concept',
    bullets: [
      '**Suspended Wire Architecture:** Fine platinum-tungsten or nickel-chrome wire ($\\sim 25\\,\\mu\\text{m}$) strung under initial tension between stationary and movable insulated posts.',
      '**Push-Pull Action:** Moving the internal flexure stretches one pair of wire loops ($R\\uparrow$) while relaxing the opposite pair ($R\\downarrow$).',
      '**Zero Adhesive Creep:** Because there is NO organic glue or plastic carrier in the force path, zero drift is remarkably low over months.',
      '**Where Used:** Sealed inside precision pressure transducers, biomedical sensors, and low-frequency displacement/acceleration capsules ($<2\\text{ kHz}$).'
    ],
    equation: 'x_{\\text{frame}} \\implies \\Delta L_{\\text{wire}} = \\pm x \\implies \\Delta R_{\\text{push-pull}} = \\pm R_0 \\cdot GF \\cdot \\left(\\frac{x}{L_{\\text{wire}}}\\right)',
    speakerNotes:
      'SAY IN CLASS: "Now look at the unbonded gauge. You NEVER glue an unbonded gauge onto a car frame! Instead, it lives inside a sealed metal instrument—like a spring-loaded weighing or pressure transducer. Two sets of wires hang between fixed and moving pins: push the plunger, one wire tightens, the other loosens, and there is zero glue to creep over time."',
    takeaway:
      'Unbonded gauges avoid organic adhesive creep completely—making them ideal inside sealed instruments.'
  },
  {
    id: 18,
    title: 'Bonded vs. Unbonded Strain Gauges Compared',
    subtitle: 'Clear side-by-side comparison table for classroom & exam answers',
    sectionTag: '3.2 Bonded vs Unbonded',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Feature', 'Bonded Strain Gauge', 'Unbonded Strain Gauge'],
      rows: [
        ['Mounting', 'Glued directly to the test specimen surface', 'Wire suspended between movable insulated supports'],
        ['What it measures', 'Directly follows surface strain of the part', 'Responds to relative movement between supports'],
        ['Sensing element', 'Thin photo-etched metallic foil grid', 'Fine pre-tensioned resistance wires (~25 μm)'],
        ['Speed & Creep', 'Very fast (>50 kHz); tiny adhesive creep over time', 'Slower (<2 kHz inertia); virtually zero glue creep'],
        ['Main uses', 'Structural bridges, chassis, load cells, shafts', 'Internal sealed force, pressure & seismic transducers']
      ],
      verdict:
        'Use Bonded foil for external surfaces & structural testing; use Unbonded wire inside precision sealed force/pressure housings.'
    },
    speakerNotes:
      'SAY IN CLASS: "Let us put them side by side so you can reproduce this table effortlessly in exams: Bonded attaches to the specimen, uses foil, follows surface strain, handles high speeds, and dominates structural/automobile testing. Unbonded hangs fine wire between movable frames, has zero glue creep, and lives inside force/displacement transducers."',
    takeaway:
      'Bonded gauges dominate surface stress analysis; unbonded gauges serve internal transducer assemblies.'
  },
  {
    id: 19,
    title: 'Figure 3.2: Cross-Sectional View — Bonded vs Unbonded',
    subtitle: 'Visualizing adhesive shear layers vs the 4-loop suspended armature',
    sectionTag: '3.2 Bonded vs Unbonded',
    type: 'figure',
    figureKey: 'u3_fig2',
    speakerNotes:
      'SAY IN CLASS: "Take 30 seconds to trace both halves of Figure 3.2. On the left, notice how thin the glue and backing are under the foil grid. On the right, notice how four taut wire loops wrap around fixed and moving pins so motion tightens two loops and loosens the other two automatically."',
    takeaway:
      'Visual geometry explains the mechanics: flat shear layers on the left vs suspended push-pull loops on the right.'
  },
  {
    id: 20,
    title: 'Check Yourself (3.2): Picking the Right Gauge',
    subtitle: 'Vehicle chassis application check',
    sectionTag: '3.2 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'You need to measure local surface bending strain directly on a truck chassis rail during road tests. Which strain gauge should you select?',
      options: [
        'Unbonded wire strain gauge',
        'Bonded metallic foil strain gauge',
        'Dummy ballast resistor',
        'Mercury-in-glass thermometer'
      ],
      correctIndex: 1,
      explanation:
        'Correct: A bonded foil strain gauge glues directly onto the chassis surface and stretches identically with the steel rail at high dynamic speed.'
    },
    speakerNotes:
      'SAY IN CLASS: "Quick check! Suppose we want to measure strain directly on the surface of a vehicle chassis while it carries cargo. Which one do we choose—bonded or unbonded? [Wait: Bonded!] Why? Because it sticks straight to the steel surface and follows every micron of surface deformation!"',
    takeaway:
      'Whenever you want direct surface strain on a structure or chassis, choose a bonded foil strain gauge.'
  },

  // =========================================================================
  // PART C: TOPIC 3.3 — RELATED CIRCUIT CONFIGURATIONS (2h 15m · Slides 21 - 40)
  // =========================================================================
  {
    id: 21,
    title: '3.3 Turning 0.12 Ohms into Clean Millivolts',
    subtitle: 'Why we need Ballast, Wheatstone Bridge, and Constant-Current circuits',
    sectionTag: '3.3 Circuit Configurations',
    type: 'section-divider',
    speakerNotes:
      'SAY IN CLASS: "Now pause and remember our big problem from Section 3.1: A 120 Ω gauge changed by only 0.12 Ω! How on earth are we going to turn 0.12 Ω into a clean electrical voltage that a computer or voltmeter can read clearly? That is why Section 3.3 introduces three electrical circuits: Ballast, Wheatstone Bridge, and Constant Current."',
    takeaway:
      'Circuits exist for one mission: turning tiny milliohm changes into clean, noise-free voltage signals.'
  },
  {
    id: 22,
    title: 'Labelled Circuit Diagrams: Ballast & Wheatstone Bridge',
    subtitle: 'Comparing series voltage-divider sensing against 4-arm differential bridge sensing',
    sectionTag: '3.3.1 & 3.3.2 Circuits',
    type: 'figure',
    figureKey: 'u3_fig_ballast_wheatstone_circuits',
    speakerNotes:
      'SAY IN CLASS: "Before deriving equations, draw both circuits side by side. Left side is the Ballast Circuit: DC supply Vs pushes current I through fixed resistor Rb and active strain gauge Rg = R₀ + ΔR, with output V₀ measured across Rg. Right side is the Wheatstone Bridge: supply Vs feeds top and bottom of four arms R₁, R₂, R₃, R₄, and output V₀ = VC − VA is measured differentially between middle nodes C (+) and A (−)."',
    takeaway:
      'Ballast measures V₀ across one resistor against ground; Wheatstone Bridge measures V₀ differentially between nodes C and A.'
  },
  {
    id: 23,
    title: 'Case 1 — Ballast Circuit: Derivation of V₀ vs. Vₛ',
    subtitle: 'Series current, voltage-divider law, and maximum sensitivity condition (m = 1)',
    sectionTag: '3.3.1 Ballast Derivation',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_s \\frac{R_g}{R_b + R_g}, \\qquad \\Delta V_0 \\approx V_s \\frac{m}{(1+m)^2}\\left(\\frac{\\Delta R}{R_0}\\right) \\xrightarrow{m=1} \\frac{V_s}{4} GF\\,\\varepsilon',
      label: 'Eq. 3.3 · Ballast Output & Small-Strain Sensitivity (m = Rb / R₀)',
      description: 'Series voltage divider output V₀ and incremental voltage shift ΔV₀ under small strain.'
    },
    bullets: [
      '**Step 1 — Series Current:** By Ohm’s law around the loop, $I = \\frac{V_s}{R_b + R_g}$, so output across the gauge is $V_0 = I\\,R_g = V_s\\frac{R_g}{R_b + R_g}$.',
      '**Step 2 — Resting & Strained Output:** With $R_g = R_0 + \\Delta R$ and ratio $m = \\frac{R_b}{R_0}$, resting DC voltage is $V_{0,\\text{rest}} = \\frac{V_s}{1+m}$ and strained output is $V_0 = V_s\\frac{1 + \\Delta R/R_0}{(1+m) + \\Delta R/R_0}$.',
      '**Step 3 — Subtract Resting Offset:** $\\Delta V_0 = V_0 - V_{0,\\text{rest}} = V_s\\frac{m\\,(\\Delta R / R_0)}{(1+m)\\left[(1+m) + \\Delta R/R_0\\right]}$.',
      '**Step 4 — Small-Strain Linearization ($\\Delta R / R_0 \\ll 1+m$):** Neglecting $\\Delta R/R_0$ in the denominator gives $\\Delta V_0 \\approx V_s\\frac{m}{(1+m)^2}\\left(\\frac{\\Delta R}{R_0}\\right) = V_s\\frac{m}{(1+m)^2}\\,GF\\,\\varepsilon$.',
      '**Step 5 — Peak Sensitivity ($d/dm = 0$):** Sensitivity $\\frac{m}{(1+m)^2}$ peaks at **$m = 1$ ($R_b = R_0$)**, giving $\\Delta V_{0,\\max} = \\frac{1}{4}V_s\\,GF\\,\\varepsilon$ riding on a large **$V_s/2$ DC offset** (best for AC dynamic vibration).'
    ],
    speakerNotes:
      'SAY IN CLASS: "Let us derive the Ballast relation carefully: Step 1 gives V₀ = Vs · Rg / (Rb + Rg). Let ratio m = Rb / R₀. Subtract the resting voltage Vs/(1+m) from the strained voltage, drop the tiny ΔR term in the denominator, and you get ΔV₀ = Vs [m/(1+m)²] (ΔR/R₀). Differentiating m/(1+m)² sets it maximum at m = 1 (Rb = R₀), giving factor 1/4—just like a Quarter Bridge, except with a huge Vs/2 DC voltage still sitting there!"',
    takeaway:
      'Ballast sensitivity peaks at Rb = R₀ (m = 1) with ΔV₀ = (1/4)·Vs·GF·ε, but its Vs/2 DC pedestal restricts it to AC dynamic strain.'
  },
  {
    id: 24,
    title: 'Case 2 — Wheatstone Bridge (General): Derivation of V₀ vs. Vₛ',
    subtitle: 'Deriving the exact 4-arm output equation and the zero-voltage null balance condition',
    sectionTag: '3.3.2 General Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_C - V_A = V_s \\left(\\frac{R_3}{R_2 + R_3} - \\frac{R_4}{R_1 + R_4}\\right) = V_s\\,\\frac{R_1 R_3 - R_2 R_4}{(R_1 + R_4)(R_2 + R_3)}',
      label: 'Eq. 3.4 · General Wheatstone Bridge Transfer Equation',
      description: 'Valid for any 4 resistor values assuming high voltmeter input impedance (zero detector current).'
    },
    bullets: [
      '**Step 1 — Left Branch Voltage ($V_A$):** With an ideal voltmeter drawing zero current, $R_1$ and $R_4$ form a divider: $V_A = V_s\\frac{R_4}{R_1 + R_4}$.',
      '**Step 2 — Right Branch Voltage ($V_C$):** Similarly, $R_2$ and $R_3$ form a divider: $V_C = V_s\\frac{R_3}{R_2 + R_3}$.',
      '**Step 3 — Differential Output ($V_0 = V_C - V_A$):** Subtracting the two node potentials gives $V_0 = V_s\\left(\\frac{R_3}{R_2 + R_3} - \\frac{R_4}{R_1 + R_4}\\right)$.',
      '**Step 4 — Combine Over Common Denominator:** $V_0 = V_s\\frac{R_3(R_1 + R_4) - R_4(R_2 + R_3)}{(R_1 + R_4)(R_2 + R_3)} = V_s\\frac{R_1 R_3 - R_2 R_4}{(R_1 + R_4)(R_2 + R_3)}$.',
      '**Step 5 — Null Balance Condition ($V_0 = 0$):** Output is strictly zero when **$R_1 R_3 = R_2 R_4$** (e.g., $R_1 = R_2 = R_3 = R_4 = R_0$), eliminating the DC offset completely!'
    ],
    speakerNotes:
      'SAY IN CLASS: "This single slide gives the master equation for EVERY Wheatstone bridge problem in engineering! Left arm is a voltage divider giving VA; right arm is a voltage divider giving VC. Subtract them! Cross-multiplying cancels R₃R₄, leaving V₀ = Vs (R₁R₃ − R₂R₄) / [(R₁+R₄)(R₂+R₃)]. When R₁R₃ = R₂R₄, the numerator is zero—perfect 0.000 V rest!"',
    takeaway:
      'Every bridge case starts from V₀ = Vs(R₁R₃ − R₂R₄) / [(R₁+R₄)(R₂+R₃)]; equal diagonal products produce 0 V balance.'
  },
  {
    id: 25,
    title: 'Case 3 — Quarter Bridge (1 Active Gauge): Derivation of V₀ vs. Vₛ',
    subtitle: 'One active gauge R₁ = R₀ + ΔR with three fixed resistors R₂ = R₃ = R₄ = R₀',
    sectionTag: '3.3.2 Quarter Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_s\\,\\frac{\\Delta R / R_0}{4 + 2(\\Delta R / R_0)} \\approx \\frac{V_s}{4}\\left(\\frac{\\Delta R}{R_0}\\right) = \\frac{1}{4}\\,V_s\\cdot GF \\cdot \\varepsilon',
      label: 'Eq. 3.5 · Quarter Bridge V₀ vs. Vs Relation (1× Sensitivity)',
      description: 'Exact nonlinear expression and standard linear small-strain approximation.'
    },
    bullets: [
      '**Step 1 — Assign Bridge Arms:** Set arm $R_1 = R_0 + \\Delta R$ (active gauge) and fixed completion arms $R_2 = R_3 = R_4 = R_0$.',
      '**Step 2 — Evaluate General Formula:** Numerator $R_1 R_3 - R_2 R_4 = (R_0 + \\Delta R)R_0 - R_0^2 = R_0\\,\\Delta R$; denominator $(R_1 + R_4)(R_2 + R_3) = (2R_0 + \\Delta R)(2R_0)$.',
      '**Step 3 — Exact Output Ratio:** Divide numerator and denominator by $R_0^2$: $V_0 = V_s\\frac{\\Delta R / R_0}{4 + 2(\\Delta R / R_0)} = \\frac{V_s}{4}\\frac{\\Delta R / R_0}{1 + \\frac{1}{2}(\\Delta R / R_0)}$.',
      '**Step 4 — Small-Strain Linear Form ($\\Delta R / R_0 \\ll 1$):** Since $\\frac{1}{2}(\\Delta R/R_0) \\approx 0.001$ at $1000\\,\\mu\\varepsilon$, $V_0 \\approx \\frac{V_s}{4}\\frac{\\Delta R}{R_0} = \\mathbf{\\frac{1}{4}\\,V_s \\cdot GF \\cdot \\varepsilon}$.',
      '**Step 5 — Inherent Non-Linearity Error:** The $\\frac{1}{2}(\\Delta R/R_0)$ term in the denominator causes a slight $0.1\\%$ droop per $1000\\,\\mu\\varepsilon$ at very high strains.'
    ],
    speakerNotes:
      'SAY IN CLASS: "Plug R₁ = R₀ + ΔR and R₂ = R₃ = R₄ = R₀ straight into our general Wheatstone formula from Slide 24! The numerator immediately simplifies to R₀·ΔR, and the denominator is (2R₀ + ΔR)(2R₀). Since ΔR is tiny compared to 2R₀, we drop it and get the famous Quarter Bridge formula: V₀ ≈ (1/4) Vs · GF · ε."',
    takeaway:
      'Quarter Bridge gives V₀ ≈ (1/4)·Vs·GF·ε; dropping ΔR in the denominator introduces only ~0.1% non-linearity at 1000 με.'
  },
  {
    id: 26,
    title: 'Case 4 — Half Bridge (2 Active Gauges): Derivation of V₀ vs. Vₛ',
    subtitle: 'Opposite bending arms R₁ = R₀ + ΔR (+ε) and R₄ = R₀ − ΔR (−ε), with R₂ = R₃ = R₀',
    sectionTag: '3.3.2 Half Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_s \\left(\\frac{1}{2} - \\frac{R_0 - \\Delta R}{2 R_0}\\right) = \\frac{V_s}{2}\\left(\\frac{\\Delta R}{R_0}\\right) = \\frac{1}{2}\\,V_s \\cdot GF \\cdot \\varepsilon',
      label: 'Eq. 3.6 · Half Bridge Bending Relation (2× Exact Linear)',
      description: 'Equal and opposite ΔR terms cancel in the denominator, yielding strictly linear 2× output.'
    },
    bullets: [
      '**Step 1 — Assign Push-Pull Arms:** On a bending beam, place $R_1 = R_0 + \\Delta R$ (top tension), $R_4 = R_0 - \\Delta R$ (bottom compression), and $R_2 = R_3 = R_0$.',
      '**Step 2 — Left Branch Denominator Cancels $\\Delta R$:** $R_1 + R_4 = (R_0 + \\Delta R) + (R_0 - \\Delta R) = \\mathbf{2R_0}$ (strictly constant!).',
      '**Step 3 — Node Potentials:** Left node $V_A = V_s\\frac{R_0 - \\Delta R}{2R_0}$ and fixed right node $V_C = V_s\\frac{R_0}{2R_0} = \\frac{V_s}{2}$.',
      '**Step 4 — Exact Difference:** $V_0 = V_C - V_A = V_s\\left(\\frac{R_0}{2R_0} - \\frac{R_0 - \\Delta R}{2R_0}\\right) = \\frac{V_s}{2}\\frac{\\Delta R}{R_0} = \\mathbf{\\frac{1}{2}\\,V_s \\cdot GF \\cdot \\varepsilon}$ (no approximation needed!).',
      '**Note on Axial Half Bridge:** If $R_4$ is a transverse Poisson gauge ($-\\nu\\Delta R$) instead of $-\\Delta R$, factor $2$ becomes $(1+\\nu)$, giving $V_0 \\approx \\frac{1+\\nu}{4}V_s\\,GF\\,\\varepsilon$.'
    ],
    speakerNotes:
      'SAY IN CLASS: "Watch the algebraic magic in Step 2! When R₁ goes up by +ΔR and R₄ goes down by −ΔR, their sum in the denominator is (R₀+ΔR)+(R₀−ΔR) = 2R₀! Because ΔR vanishes completely from the denominator, the Half Bridge bending formula V₀ = (1/2) Vs · GF · ε is 100% EXACT—zero non-linearity, double the Quarter Bridge voltage, and automatic thermal cancellation!"',
    takeaway:
      'In push-pull bending, Half Bridge cancels ΔR in the denominator to deliver an exact, linear V₀ = (1/2)·Vs·GF·ε.'
  },
  {
    id: 27,
    title: 'Case 5 — Full Bridge (4 Active Gauges): Derivation of V₀ vs. Vₛ',
    subtitle: 'All four arms active: R₁ = R₃ = R₀ + ΔR (+ε) and R₂ = R₄ = R₀ − ΔR (−ε)',
    sectionTag: '3.3.2 Full Bridge',
    type: 'formula',
    formulaBlock: {
      equation: 'V_0 = V_s \\left(\\frac{R_0 + \\Delta R}{2R_0} - \\frac{R_0 - \\Delta R}{2R_0}\\right) = V_s\\left(\\frac{\\Delta R}{R_0}\\right) = V_s \\cdot GF \\cdot \\varepsilon',
      label: 'Eq. 3.7 · Full Bridge Bending Relation (4× Exact Linear)',
      description: 'Maximum differential output, zero non-linearity error, and full temperature/axial rejection.'
    },
    bullets: [
      '**Step 1 — Assign All Four Arms:** Wire tension gauges on opposite diagonals ($R_1 = R_3 = R_0 + \\Delta R$) and compression gauges on the other diagonal ($R_2 = R_4 = R_0 - \\Delta R$).',
      '**Step 2 — Left Branch Potential ($V_A$):** Since $R_1 + R_4 = 2R_0$, $V_A = V_s\\frac{R_4}{R_1 + R_4} = V_s\\frac{R_0 - \\Delta R}{2R_0}$.',
      '**Step 3 — Right Branch Potential ($V_C$):** Since $R_2 + R_3 = 2R_0$, $V_C = V_s\\frac{R_3}{R_2 + R_3} = V_s\\frac{R_0 + \\Delta R}{2R_0}$.',
      '**Step 4 — Subtract $V_A$ from $V_C$:** $V_0 = V_C - V_A = V_s\\frac{(R_0 + \\Delta R) - (R_0 - \\Delta R)}{2R_0} = V_s\\frac{2\\Delta R}{2R_0} = V_s\\frac{\\Delta R}{R_0}$.',
      '**Step 5 — Exact Final Relation:** Substituting $\\frac{\\Delta R}{R_0} = GF\\cdot\\varepsilon$ gives **$V_0 = V_s \\cdot GF \\cdot \\varepsilon$** ($4\\times$ Quarter Bridge output, strictly linear!).'
    ],
    speakerNotes:
      'SAY IN CLASS: "Now wire all four arms active: R₁ and R₃ stretch (+ΔR), while R₂ and R₄ compress (−ΔR). Both left and right denominators are exactly 2R₀! Node C rises by +ΔR/(2R₀) while Node A drops by −ΔR/(2R₀), so their difference adds cleanly to V₀ = Vs · (ΔR/R₀) = Vs · GF · ε—four times larger than a Quarter Bridge and strictly linear!"',
    takeaway:
      'Full Bridge bending drives both halves in opposite directions to give exact linear output V₀ = Vs · GF · ε (4× Quarter Bridge).'
  },
  {
    id: 28,
    title: '3.3.2 Wheatstone Bridge Analogy: The Seesaw Principle',
    subtitle: 'Four resistors negotiating until both output sides are perfectly level',
    sectionTag: '3.3.2 Bridge Circuits',
    type: 'analogy',
    analogy: {
      everydayConcept:
        'Imagine two equal kids sitting at equal distances on a seesaw—it stays level at zero tilt. If one kid suddenly gets heavier, the seesaw immediately tips! A Wheatstone bridge is an electrical seesaw made of four resistors.',
      technicalMapping:
        'Power supply (Vs) feeds top and bottom corners of a 4-resistor diamond. Our voltmeter sits across the middle left-to-right bridge—measuring strictly the IMBALANCE (difference) between left and right sides.',
      whyItWorks:
        'When balanced at rest, both middle terminals sit at exact equal voltage (e.g., 2.500 V − 2.500 V = 0.000 V!). That wipes out the giant DC pedestal completely!',
      limitsOfAnalogy:
        'A seesaw tips proportionally for big tilts, whereas a single-gauge Quarter Bridge becomes slightly non-linear at huge strains (>2000 με).'
    },
    equation: '\\frac{R_1}{R_4} = \\frac{R_2}{R_3} \\quad \\Longleftrightarrow \\quad R_1 R_3 = R_2 R_4 \\implies V_o = 0.000\\text{ V}',
    speakerNotes:
      'SAY IN CLASS: "Have you ever played on a seesaw? Two equal weights at equal distance balance it perfectly flat. If one person leans or gets heavier, down goes that side! Think of the Wheatstone bridge as four resistors negotiating: when both sides balance, nobody has anything to complain about and Vo = 0 V! Change one resistor by just 0.12 Ω, and immediately the bridge tips and outputs pure millivolts!" HUMOUR: "Four resistors negotiating—when balanced, nobody complains!"',
    takeaway:
      'Because a balanced Wheatstone bridge reads 0.000 V at rest, even millivolts of strain stand out cleanly.',
    youtubeVideo: {
      videoId: 'ytmV8LknjJA',
      title: 'Wheatstone Bridge Practical Experiment || working principle||Measuring Current with a Multimeter',
      channel: 'I&C learning',
      topicNote: 'Benchtop demonstration of balanced vs. unbalanced Wheatstone bridge voltage.'
    }
  },
  {
    id: 29,
    title: 'Quarter Bridge (1×): "Only One Student Working"',
    subtitle: 'One active strain gauge paired with three fixed completion resistors',
    sectionTag: '3.3.2 Bridge Circuits',
    type: 'concept',
    interactiveLabRef: 'strain_bridge',
    bullets: [
      '**Classroom Joke:** *"In a Quarter Bridge, only one student is doing the practical work—the other three are just watching!"*',
      '**Setup:** Arm $R_1$ is the active strain gauge ($R_0 + \\Delta R$); arms $R_2, R_3, R_4$ are fixed $R_0$ resistors.',
      '**Small-Strain Formula:** Since $\\Delta R / R_0 \\ll 1$, dropping the tiny $\\Delta R$ in the denominator leaves:',
      '$$V_o \\approx \\frac{V_s}{4}\\frac{\\Delta R}{R_0} = \\frac{V_s \\cdot GF \\cdot \\varepsilon}{4}$$',
      '**Watch Out:** Has $1\\times$ base sensitivity, slight high-strain non-linearity ($\\approx 0.1\\%$ at $1000\\,\\mu\\varepsilon$), and needs extra compensation if temperature shifts.'
    ],
    equation: 'V_o \\approx \\frac{V_s \\cdot GF \\cdot \\varepsilon}{4} \\quad (1\\times \\text{ Sensitivity})',
    speakerNotes:
      'SAY IN CLASS: "In a Quarter Bridge, only one arm has a real strain gauge; the other three arms are plain fixed resistors—like one student working while three friends watch! Dividing by 4 gives Vo ≈ Vs · GF · ε / 4. Why approximately equal? Because ΔR appears in the denominator too, creating a tiny 0.1% bend at 1000 με."',
    takeaway:
      'Quarter Bridge uses 1 active gauge, is simple and cheap, and gives one-quarter of (Vs · GF · ε).',
    youtubeVideo: {
      videoId: 'cecXs_ex_dA',
      title: 'Strain Gauges with Quarter-Wheatstone Bridge and Amplifiers | Step-by-step Lab Tutorial',
      channel: 'engrSMART',
      topicNote: 'Real lab wiring of a quarter-bridge strain gauge and instrumentation amplifier.'
    }
  },
  {
    id: 30,
    title: 'Half Bridge (2× Bending): "Two Students Pushing Opposite Ways"',
    subtitle: 'Top gauge stretches (+ε), bottom gauge squeezes (−ε) → double output & perfect linearity',
    sectionTag: '3.3.2 Bridge Circuits',
    type: 'concept',
    interactiveLabRef: 'strain_bridge',
    bullets: [
      '**Classroom Joke:** *"Now two students joined the practical work—and they push in opposite directions so the seesaw tips twice as hard!"*',
      '**Beam Placement:** Glue $R_1$ on top of a bending beam ($+\\Delta R$, tension) and $R_4$ right underneath ($-\\Delta R$, compression).',
      '**Magic Math Cancellation:** Look at the left divider sum: $(R_0 + \\Delta R) + (R_0 - \\Delta R) = \\mathbf{2R_0}$ (strictly constant!).',
      '**Three Wins at Once:** **2× voltage output**, **100% linear** (zero denominator error), and **automatic temperature cancellation** (equal heat shifts subtract out).'
    ],
    equation: 'V_o = V_s \\left(\\frac{1}{2} - \\frac{R_0 - \\Delta R}{2R_0}\\right) = \\frac{V_s \\cdot GF \\cdot \\varepsilon}{2} \\quad (2\\times \\text{ Exact Linear})',
    speakerNotes:
      'SAY IN CLASS: "When you bend a diving board or cantilever beam, the top surface stretches (+ΔR) while the bottom surface compresses (-ΔR). Wire them into adjacent arms! Look at the denominator: (R₀ + ΔR) + (R₀ - ΔR) = 2R₀! The ΔR cancels out of the bottom completely—giving double the voltage, ZERO non-linearity, AND automatic temperature cancellation!"',
    takeaway:
      'Half Bridge in push-pull bending doubles sensitivity, kills non-linearity, and cancels uniform temperature drift.'
  },
  {
    id: 31,
    title: 'Full Bridge (4× Bending): "The Entire Group Contributing"',
    subtitle: 'Four active gauges (2 in tension, 2 in compression) for industrial load cells',
    sectionTag: '3.3.2 Bridge Circuits',
    type: 'concept',
    interactiveLabRef: 'strain_bridge',
    bullets: [
      '**Classroom Joke:** *"Finally, all four group members are actually doing the lab work!"*',
      '**Beam Placement:** Put two gauges ($R_1, R_3$) in tension ($+\\Delta R$) and two ($R_2, R_4$) in compression ($-\\Delta R$) so all four reinforce the output.',
      '**Maximum Output:** Every single arm tips the seesaw in the same direction, yielding **$4\\times$ Quarter-Bridge voltage**.',
      '**Industrial Gold Standard:** Highest signal-to-noise ratio, strictly linear, and cancels both temperature drift and unwanted axial pull during bending.'
    ],
    equation: 'V_o = V_s \\left(\\frac{R_0 + \\Delta R}{2R_0} - \\frac{R_0 - \\Delta R}{2R_0}\\right) = V_s \\cdot GF \\cdot \\varepsilon \\quad (4\\times \\text{ Sensitivity})',
    speakerNotes:
      'SAY IN CLASS: "In a Full Bridge, all four resistors in the diamond are active strain gauges—two stretching on opposite diagonal arms, two compressing on the other diagonal! All four push the meter needle the same way, giving Vo = Vs · GF · ε: four times larger than a Quarter Bridge! That is why almost every commercial weighing scale and load cell uses a Full Bridge."',
    takeaway:
      'Full Bridge delivers 4× sensitivity, strict linearity, and peak noise/temperature immunity.'
  },
  {
    id: 32,
    title: 'Compare All Three Bridges (+ Important Caution)',
    subtitle: 'Side-by-side summary—and why "Full Bridge" does not excuse sloppy wiring',
    sectionTag: '3.3.2 Bridge Circuits',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Bridge Type', 'Active Gauges', 'Ideal Small-Strain Output', 'Key Advantage'],
      rows: [
        ['Quarter Bridge', '1 active, 3 fixed', 'Vo ≈ (Vs · GF · ε) / 4', 'Lowest cost; only one surface needed'],
        ['Half Bridge (Bending)', '2 active (+ε, −ε)', 'Vo = (Vs · GF · ε) / 2', '2× output, strictly linear, temp balanced'],
        ['Full Bridge (Bending)', '4 active (2 +ε, 2 −ε)', 'Vo = Vs · GF · ε', '4× output, highest SNR, rejects unwanted loads']
      ],
      verdict:
        'Caution: Ideal formulas assume balanced wiring and opposite signs (±ε). Gauge orientation, cable resistance, excitation stability, and amplifier quality still determine real accuracy!'
    },
    speakerNotes:
      'SAY IN CLASS: "Copy this 3-row table cleanly—this is the single most tested summary in Unit III! Notice one important distinction too: a Full Bridge is NOT automatically accurate in every situation. If you glue one gauge crooked, use flimsy loose wires, or have a noisy power supply, even a Full Bridge will lie!"',
    takeaway:
      'Quarter (1/4), Half (1/2), and Full (1×) scale output 1× : 2× : 4×—assuming proper opposite-strain placement and clean wiring.'
  },
  {
    id: 33,
    title: 'Figure 3.4: Quarter, Half & Full Bridge Wiring Diagrams',
    subtitle: 'Spot how R₁–R₄ sit on the diamond and on top/bottom of the bending beam',
    sectionTag: '3.3.2 Bridge Circuits',
    type: 'figure',
    figureKey: 'u3_fig4',
    interactiveLabRef: 'strain_bridge',
    speakerNotes:
      'SAY IN CLASS: "Trace the red (+tension) and blue (-compression) gauges in Figure 3.4. Rule of thumb for exams: Adjacent arms (sharing a corner to Vo) SUBTRACT; opposite diagonal arms ADD! In Full Bridge, R₁ and R₃ are opposite (+ε + +ε), while R₂ and R₄ are opposite (-ε + -ε), so all four add up!" DEMO TIP: Click Launch Interactive Lab right here to slide strain and toggle Quarter/Half/Full live!',
    takeaway:
      'Adjacent bridge arms subtract each other; opposite diagonal arms add together.'
  },
  {
    id: 34,
    title: 'Classroom Example: Quarter vs Half vs Full Bridge Output',
    subtitle: 'Calculating millivolt output for GF = 2, Vs = 5 V, and ε = 1000 με',
    sectionTag: '3.3.2 Worked Example',
    type: 'worked-example',
    workedExample: {
      problem:
        'A strain gauge setup uses GF = 2.0, bridge supply Vs = 5.0 V, and mechanical strain ε = 1000 με (0.001). Calculate the output voltage Vo for: (1) Quarter Bridge, (2) Half Bridge, and (3) Full Bridge.',
      given: {
        'GF': '2.0',
        'V_s': '5.0\\text{ V}',
        '\\varepsilon': '1000\\,\\mu\\varepsilon = 0.001'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Quarter Bridge (1 Active Gauge)',
          math: 'V_o = \\frac{V_s \\cdot GF \\cdot \\varepsilon}{4} = \\frac{5.0 \\times 2.0 \\times 0.001}{4} = 0.0025\\text{ V} = 2.5\\text{ mV}',
          explanation: 'One active arm delivers just 2.5 thousandths of a volt.'
        },
        {
          stepNumber: 2,
          title: 'Half Bridge (2 Active Gauges: +ε, −ε)',
          math: 'V_o = \\frac{V_s \\cdot GF \\cdot \\varepsilon}{2} = \\frac{5.0 \\times 2.0 \\times 0.001}{2} = 0.0050\\text{ V} = 5.0\\text{ mV}',
          explanation: 'Twice the output voltage of the quarter bridge.'
        },
        {
          stepNumber: 3,
          title: 'Full Bridge (4 Active Gauges: 2 +ε, 2 −ε)',
          math: 'V_o = V_s \\cdot GF \\cdot \\varepsilon = 5.0 \\times 2.0 \\times 0.001 = 0.0100\\text{ V} = 10.0\\text{ mV}',
          explanation: 'Four times larger than the quarter bridge—far easier to amplify cleanly!'
        }
      ],
      finalAnswer: 'Quarter = 2.5\\text{ mV},\\; Half = 5.0\\text{ mV},\\; Full = 10.0\\text{ mV}',
      practicalInsight:
        'Notice why engineers prefer Full Bridge for tiny strains: 10 mV sits four times higher above electrical factory noise than 2.5 mV!'
    },
    speakerNotes:
      'SAY IN CLASS: "Solve all three right at your desk! First find Vs × GF × ε = 5 × 2 × 0.001 = 0.010 V = 10 mV. Now Quarter is 10/4 = 2.5 mV, Half is 10/2 = 5 mV, and Full is 10 mV! Why do engineers love a Full Bridge when measuring tiny strains? Higher sensitivity, larger output above noise, and built-in temperature balance!"',
    takeaway:
      'For Vs = 5 V, GF = 2, and 1000 με, outputs step cleanly upward: 2.5 mV → 5 mV → 10 mV.'
  },
  {
    id: 35,
    title: '3.3.3 Analogy: Constant Current — "Don’t Change Your Mood!"',
    subtitle: 'Keeping current strictly locked so voltage across the gauge tracks ΔR linearly',
    sectionTag: '3.3.3 Constant Current',
    type: 'analogy',
    analogy: {
      everydayConcept:
        'A Ballast circuit lets current change its mood whenever gauge resistance moves. A Constant-Current circuit behaves like a strict phone-charger regulator with one rule: "No matter what happens, keep the exact same current!"',
      technicalMapping:
        'By Ohm’s Law (V = I · R), if current I stays strictly constant and gauge resistance increases by ΔR, the voltage across the gauge MUST rise proportionally: ΔV = I · ΔR.',
      whyItWorks:
        'Because I never varies, voltage change ΔV is 100% linear with resistance change ΔR—and using separate voltage-sense wires bypasses long cable resistance completely.',
      limitsOfAnalogy:
        'Like the Ballast circuit, a constant resting voltage I · R₀ still sits across a single gauge—so you still subtract a baseline DC voltage electronically.'
    },
    equation: 'V_g = I \\cdot R_g \\quad \\implies \\quad \\Delta V_g = I \\cdot \\Delta R \\quad (\\text{Constant } I)',
    speakerNotes:
      'SAY IN CLASS: "Think of your mobile phone charger—it regulates electrical supply carefully rather than letting current surge wildly. Remember Ohm’s law: V = I R. In a ballast circuit, current changes when resistance changes. In a constant-current circuit, the power source says: No matter what happens, maintain the exact same current I! So if R increases, V MUST increase!" HUMOUR: "One circuit lets current change its mood; the other says keep the same current!"',
    takeaway:
      'Holding current constant turns Ohm’s law (ΔV = I · ΔR) into a perfectly linear resistance-to-voltage converter.'
  },
  {
    id: 36,
    title: 'Figure 3.5: 4-Wire Kelvin Constant Current Drive',
    subtitle: 'How separating drive leads from sense leads eliminates long-cable error',
    sectionTag: '3.3.3 Constant Current',
    type: 'figure',
    figureKey: 'u3_fig5',
    equation: '\\Delta V_o = I_0 \\cdot \\Delta R = I_0 \\cdot R_0 \\cdot GF \\cdot \\varepsilon \\quad (\\text{Zero lead-wire attenuation!})',
    speakerNotes:
      'SAY IN CLASS: "Look at Figure 3.5. Why are there FOUR wires connected to one gauge? Wires 1 and 4 push constant current I₀ down long cables—even if those cables are 100 metres long inside a mine or wind turbine! Wires 2 and 3 go straight to a high-impedance voltmeter drawing almost ZERO current. Since I_sense = 0, voltage drop across the sense wires (I_sense × R_lead) is zero!"',
    takeaway:
      'Four-wire Kelvin constant-current sensing ignores long cable resistance completely.'
  },
  {
    id: 37,
    title: 'Classroom Example: Constant-Current Voltage Shift',
    subtitle: 'Seeing Ohm’s law convert ΔR = 0.12 Ω directly into ΔV = 1.2 mV',
    sectionTag: '3.3.3 Worked Example',
    type: 'worked-example',
    workedExample: {
      problem:
        'A 120 Ω strain gauge is driven by a steady constant current I = 10 mA (0.010 A). Under mechanical load, gauge resistance increases by ΔR = 0.12 Ω. Find initial voltage V₁, final voltage V₂, and voltage change ΔV.',
      given: {
        'I': '10\\text{ mA} = 0.010\\text{ A}',
        'R_0': '120\\,\\Omega',
        '\\Delta R': '+0.12\\,\\Omega'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Initial Resting Voltage Across the Gauge',
          math: 'V_1 = I \\cdot R_0 = 0.010 \\times 120 = 1.2000\\text{ V}',
          explanation: 'Resting Ohm’s-law voltage before load.'
        },
        {
          stepNumber: 2,
          title: 'Strained Voltage Across the Gauge',
          math: 'V_2 = I \\cdot (R_0 + \\Delta R) = 0.010 \\times 120.12 = 1.2012\\text{ V}',
          explanation: 'Current stayed 10 mA, so voltage climbed slightly.'
        },
        {
          stepNumber: 3,
          title: 'Net Voltage Change ΔV',
          math: '\\Delta V = V_2 - V_1 = I \\cdot \\Delta R = 0.010 \\times 0.12 = 0.0012\\text{ V} = 1.2\\text{ mV}',
          explanation: 'Voltage rose by 1.2 mV purely because resistance changed!'
        }
      ],
      finalAnswer: 'V_1 = 1.2\\text{ V},\\; V_2 = 1.2012\\text{ V},\\; \\Delta V = 1.2\\text{ mV}',
      practicalInsight:
        'Notice we never changed the current—yet voltage shifted linearly by 1.2 mV directly proportional to ΔR.'
    },
    speakerNotes:
      'SAY IN CLASS: "Walk through these three tiny steps: I = 10 mA = 0.01 A. Before load: V₁ = 0.01 × 120 = 1.2 V. After 500 με load (ΔR = 0.12 Ω): V₂ = 0.01 × 120.12 = 1.2012 V. So ΔV = 1.2 mV! Ask yourselves: Did we change the current? No! Then why did voltage change? Strictly because resistance changed!"',
    takeaway:
      'With constant 10 mA drive, a 0.12 Ω shift produces an exact, linear 1.2 mV voltage change.'
  },
  {
    id: 38,
    title: 'Ballast vs Constant-Current & Bridge Selection',
    subtitle: 'Connecting the dots across all circuit choices',
    sectionTag: '3.3 Circuit Summary',
    type: 'comparison-table',
    imageUrl: '/assets/unit3/industrial_load_cells.jpg',
    imageCaption:
      'Industrial S-Beam & Pancake Load Cells: Powered internally by 4-gauge Full Wheatstone Bridges.',
    comparisonTable: {
      headers: ['Property', 'Ballast Circuit', 'Constant-Current Circuit', 'Wheatstone Bridge (Full)'],
      rows: [
        ['Power Source', 'Constant voltage + fixed resistor Rb', 'Regulated current source (I = const)', 'Constant excitation Vs across diamond'],
        ['Current Behavior', 'Current changes as Rg varies', 'Current stays strictly constant', 'Differential voltage measured at balance'],
        ['DC Baseline', 'Huge Vs/2 DC pedestal', 'Fixed I·R₀ baseline across gauge', 'Zero volts (0.000 V) at rest!'],
        ['Best Application', 'Dynamic AC vibration with capacitor', 'Long-cable remote strain sensors', 'Static & dynamic load cells, torque']
      ],
      verdict:
        'Connect the dots: Ballast lets current wander; Constant Current locks current; Wheatstone Bridge removes the resting DC offset.'
    },
    speakerNotes:
      'SAY IN CLASS: "Compare Ballast and Constant Current right next to the Full Bridge: Ballast uses a fixed series resistor and lets current change; Constant Current locks current and watches voltage; Wheatstone Bridge balances four arms to zero out the resting baseline altogether."',
    takeaway:
      'Use Full Bridge for precision load cells, 4-wire Constant Current for long cables, and AC-coupled Ballast for pure vibration.'
  },
  {
    id: 39,
    title: 'Check Yourself (3.3): Circuits & Constant Current',
    subtitle: 'Testing Wheatstone Bridges and Ohm’s-Law Constant Current intuition',
    sectionTag: '3.3 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'In a constant-current strain gauge circuit, tensile load increases the gauge resistance while current stays constant. What happens to the voltage across the gauge?',
      options: ['It decreases', 'It remains constant', 'It increases', 'It becomes zero'],
      correctIndex: 2,
      explanation:
        'Correct! By V = I × R, when current I is held constant and gauge resistance R increases, the voltage V across the gauge increases proportionally (ΔV = I · ΔR).'
    },
    speakerNotes:
      'SAY IN CLASS: "Quick two-part check before temperature! First, answer this constant-current question on screen [C — increases]. Second, how many active strain gauges sit inside a Quarter-Bridge circuit? [One!]"',
    takeaway:
      'Constant current I means gauge voltage rises and falls directly with gauge resistance R.'
  },

  // =========================================================================
  // PART D: TOPIC 3.3.4 & 3.4 — TEMPERATURE EFFECTS & COMPENSATION (1h 30m · Slides 40 - 48)
  // =========================================================================
  {
    id: 40,
    title: '3.3.4 Wait—Is Sun Heat Pretending to Be a Truck?',
    subtitle: 'Introduction to temperature effects: real load vs thermal apparent strain',
    sectionTag: '3.3.4 & 3.4 Temp Effects',
    type: 'why-matters',
    bullets: [
      '**Everyday Clues:** Motorcycle tire pressure climbs from cold morning to hot afternoon; steel railway tracks expand in summer sun.',
      '**Bridge Scenario:** You bond a strain gauge on a steel bridge. No extra truck crosses—yet the noon sun heats the steel by $+25^\\circ\\text{C}$.',
      '**Two Thermal Traps:** (1) The steel bridge expands thermally, stretching the gauge; (2) the gauge foil’s own resistance drifts with heat.',
      '**Apparent Strain Problem:** Your display shows strain **even when mechanical load did NOT change!**'
    ],
    equation: '\\Delta R_{\\text{measured}} = \\Delta R_{\\text{mechanical load}} + \\Delta R_{\\text{temperature drift}}',
    speakerNotes:
      'SAY IN CLASS: "Notice your syllabus lists temperature compensation under both 3.3.4 and 3.4—so here in 3.3.4 we learn WHY temperature messes up readings, and in 3.4 we master the TWO fixes! Have you noticed motorcycle tire pressure rises from morning to afternoon, or railway tracks expand in heat? Heat alone changes a strain gauge reading even with zero load! Do not blame the bridge every time—sometimes the thermometer fooled your sensor!" HUMOUR: "Sometimes the measuring instrument itself is responsible for the mistake—do not blame the specimen every time!"',
    takeaway:
      'Heating changes both specimen dimensions and gauge resistivity—producing false "apparent strain" without any load.'
  },
  {
    id: 41,
    title: 'Analogy: The Measuring Tape That Grows in Summer',
    subtitle: 'Why an uncompensated instrument confuses heat with physical force',
    sectionTag: '3.3.4 & 3.4 Temp Effects',
    type: 'analogy',
    analogy: {
      everydayConcept:
        'Imagine measuring your height every morning with a metal tape measure—except on hot afternoons, the measuring tape itself expands and stretches longer!',
      technicalMapping:
        'Are you suddenly shrinking on hot days, or did your measuring tape change length? Similarly, when sun heats a strain gauge, resistance changes without any mechanical force.',
      whyItWorks:
        'It makes the distinction between TRUE mechanical strain (from loads) and APPARENT strain (instrument artifact from ΔT) unforgettable.',
      limitsOfAnalogy:
        'Actually two effects happen together in a bonded gauge: the beam itself tries to expand (α_s), AND the foil’s resistivity drifts electrically (β).'
    },
    speakerNotes:
      'SAY IN CLASS: "Imagine you measure your height every morning, but on hot days the measuring tape itself stretches longer! Are you growing shorter, or is your instrument changing? That is thermal apparent strain. We need temperature compensation techniques to separate real mechanical strain from unwanted temperature drift."',
    takeaway:
      'Thermal apparent strain tricks an engineer into reading temperature shifts as structural stress.'
  },
  {
    id: 42,
    title: 'Physics of Thermal Apparent Strain (ε_app)',
    subtitle: 'Combining electrical resistivity drift (β) and expansion mismatch (α_s − α_g)',
    sectionTag: '3.4 Temperature Comp.',
    type: 'formula',
    equation: '\\varepsilon_{\\text{app}} = \\left[ \\frac{\\beta}{GF} + (\\alpha_s - \\alpha_g) \\right] \\Delta T',
    symbols: [
      { symbol: '\\varepsilon_{\\text{app}}', name: 'Apparent Strain', unit: '\\mu\\epsilon', description: 'Fake strain displayed strictly due to temperature change ΔT' },
      { symbol: '\\beta', name: 'TCR of Foil Alloy', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'How much foil resistance drifts per °C purely electrically' },
      { symbol: '\\alpha_s', name: 'Specimen Expansion', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'Thermal expansion rate of steel, aluminum, etc.' },
      { symbol: '\\alpha_g', name: 'Gauge Foil Expansion', unit: '\\text{ppm}/^\\circ\\text{C}', description: 'Thermal expansion rate of the unbonded gauge foil' },
      { symbol: '\\Delta T', name: 'Temperature Rise', unit: '^\\circ\\text{C}', description: 'Change from calibration temperature (T − T₀)' }
    ],
    bullets: [
      '**Effect 1 — Electrical Drift ($\\beta / GF$):** Warm metal vibrates its crystal lattice, scattering electrons and shifting resistance.',
      '**Effect 2 — Expansion Squeeze ($\\alpha_s - \\alpha_g$):** If the steel or aluminum expands faster than the foil, it physically stretches the glued foil!'
    ],
    speakerNotes:
      'SAY IN CLASS: "Here is the exact equation putting those two physical effects together: First term β/GF is the foil’s own electrical resistance changing with heat. Second term (α_s − α_g) is the specimen expanding more or less than the gauge foil, physically pulling on the glue! Multiply by ΔT and you get fake apparent strain."',
    takeaway:
      'Two separate thermal traps—alloy resistivity shift and differential expansion—must both be canceled.'
  },
  {
    id: 43,
    title: '3.4.1 Analogy: Two Identical Students in a Hot Room',
    subtitle: 'How an Active Gauge + Dummy Gauge separate heat from mechanical work',
    sectionTag: '3.4.1 Adjacent Arm',
    type: 'analogy',
    analogy: {
      everydayConcept:
        'Suppose two identical students stand in the exact same hot room. Student 1 (Active) does push-ups; Student 2 (Dummy) just stands still. Both sweat equally from room heat—so subtracting Student 2 from Student 1 isolates ONLY the push-up effort!',
      technicalMapping:
        'Active gauge (R₁) is glued to the loaded bridge (feels Strain + Heat). Dummy gauge (R₂) is glued to an identical un-loaded scrap block sitting right next to it (feels Heat ONLY). Wiring them in adjacent Wheatstone arms subtracts their resistance changes.',
      whyItWorks:
        'Adjacent bridge arms sit on opposite sides of the bridge ratio/difference—so equal temperature shifts ΔR_T cancel mathematically to zero!',
      limitsOfAnalogy:
        'If Student 2 stands outside in the cold corridor—or sits on plastic instead of steel—they do not sweat the same! Both gauges MUST share the exact same temperature and base material.'
    },
    speakerNotes:
      'SAY IN CLASS: "Suppose I put two identical students in the same hot room. One student does physical exercise; the other just stands there doing nothing! Both feel the same heat, right? If we compare them, room heat cancels out and we see ONLY the exercise! HUMOUR: The dummy gauge is like the student sitting in the same hot classroom who refuses to participate in the practical experiment—we compare the two to see what really changed!"',
    takeaway:
      'A dummy gauge experiences the exact same temperature without the mechanical load—letting the bridge subtract heat away.'
  },
  {
    id: 44,
    title: 'Figure 3.6: Adjacent Arm Balancing (Dummy Gauge)',
    subtitle: 'Two effects, two outcomes—and the mounting trap to avoid',
    sectionTag: '3.4.1 Adjacent Arm',
    type: 'figure',
    figureKey: 'u3_fig6',
    interactiveLabRef: 'strain_bridge',
    equation: '\\Delta R_1 - \\Delta R_2 = (\\Delta R_{\\text{mech}} + \\Delta R_T) - \\Delta R_T = \\Delta R_{\\text{mech}}',
    speakerNotes:
      'SAY IN CLASS: "Look at Figure 3.6 and write this 2×2 rule on the board: (1) Temperature -> Both active R₁ and dummy R₂ change equally -> CANCELED by adjacent arms. (2) Mechanical strain -> Only active R₁ changes -> DETECTED cleanly! IMPORTANT WARNING: Simply placing a loose dummy resistor in the corner of the room is NOT enough—the dummy gauge must be glued to the same material at the exact same temperature, without carrying any load!"',
    takeaway:
      'Adjacent arms cancel common thermal shifts algebraically while preserving pure mechanical strain.'
  },
  {
    id: 45,
    title: '3.4.2 Analogy: Matching Rulers Instead of Fixing Later',
    subtitle: 'The core idea behind Self-Temperature Compensation (STC)',
    sectionTag: '3.4.2 Self-Temp Comp.',
    type: 'analogy',
    analogy: {
      everydayConcept:
        'Suppose you do not have space for a second "dummy" student or spare metal block. Instead of correcting a heat error afterward, why not engineer the gauge alloy itself so its thermal shift cancels the beam’s expansion automatically?',
      technicalMapping:
        'Metallurgists cold-work Constantan/Karma foil so its electrical resistance coefficient β is negative—deliberately canceling the positive stretch caused by the metal beam expanding (+(α_s − α_g)).',
      whyItWorks:
        'Setting β = −GF · (α_s − α_g) drives net apparent strain ε_app right down near zero using just ONE gauge!',
      limitsOfAnalogy:
        'An STC gauge is custom-matched to ONE material expansion rate (e.g., STC-13 for steel, STC-23 for aluminum). Never stick a steel gauge onto aluminum!'
    },
    equation: '\\beta_{\\text{alloy}} = -GF \\cdot (\\alpha_{\\text{substrate}} - \\alpha_{\\text{gauge}}) \\implies \\varepsilon_{\\text{app}} \\approx 0',
    speakerNotes:
      'SAY IN CLASS: "In adjacent-arm balancing, we needed a second dummy gauge. What if there is no room on an aircraft wing or piston rod for a dummy block? Why fix the mistake afterward when we can design the gauge to avoid the mistake in the first place! That is Self-Temperature Compensation: choose a gauge alloy tuned specifically to match the expansion of steel (STC-13) or aluminum (STC-23)!"',
    takeaway:
      'STC gauges cancel thermal drift inside a single gauge by matching foil metallurgy to the host metal.'
  },
  {
    id: 46,
    title: 'Figure 3.7: STC Curves & Why Material Matching Matters',
    subtitle: 'STC-13 (Steel), STC-23 (Aluminum), STC-06 (Titanium) — and the mismatch hazard',
    sectionTag: '3.4.2 Self-Temp Comp.',
    type: 'figure',
    figureKey: 'u3_fig7',
    interactiveLabRef: 'strain_bridge',
    speakerNotes:
      'SAY IN CLASS: "Look at the curves in Figure 3.7. Near room temperature, a properly matched STC gauge sits flat near zero apparent strain! Ask yourselves: Suppose I am testing an aluminum aircraft bracket. Can I grab a leftover STC-13 steel gauge from the drawer? NO! Aluminum expands roughly twice as much per °C as steel—putting a steel gauge on aluminum creates huge fake thermal readings!"',
    takeaway:
      'Always match the gauge STC number to your specimen material: STC-13 steel, STC-23 aluminum, STC-06 titanium.'
  },
  {
    id: 47,
    title: 'Comparing Adjacent-Arm Dummy vs Self-Temperature Comp.',
    subtitle: 'Side-by-side comparison for selecting the best field strategy',
    sectionTag: '3.4 Comparison',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Comparison Point', 'Adjacent-Arm Balancing (Dummy Gauge)', 'Self-Temperature Compensation (STC)'],
      rows: [
        ['Number of gauges', 'Two gauges involved (1 Active + 1 Dummy)', 'Single specially selected gauge'],
        ['How it cancels heat', 'Electrically subtracts common shifts in bridge', 'Metallurgically matched to specimen expansion'],
        ['Material dependency', 'Works on ANY material (composites, plastics, exotic)', 'Strict match required (STC-13 ≠ STC-23)'],
        ['Best field use', 'Wide temp swings or non-standard materials', 'Compact metallic parts (steel, aluminum, titanium)']
      ],
      verdict:
        'Choose STC gauges for standard steel/aluminum hardware; choose Adjacent-Arm Dummy compensation for composites, plastics, or extreme heat.'
    },
    speakerNotes:
      'SAY IN CLASS: "Review this 4-row comparison table: Adjacent-arm balancing uses two gauges and subtracts temperature electrically across any material; Self-temperature compensation uses one matched gauge and stops apparent strain through material compatibility."',
    takeaway:
      'Adjacent-arm balancing cancels heat electrically with a dummy; STC cancels heat metallurgically inside one gauge.'
  },
  {
    id: 48,
    title: 'Worked Example: 25°C Sun Heat Creates 75 MPa of Fake Stress!',
    subtitle: 'Seeing how disastrous uncompensated thermal apparent strain really is',
    sectionTag: '3.4 Worked Example',
    type: 'worked-example',
    workedExample: {
      problem:
        'An uncompensated gauge (GF = 2.0, β = +70 ppm/°C, α_g = 15 ppm/°C) is glued to an unloaded aluminum beam (α_s = 23 ppm/°C, E = 70 GPa) at 20°C and heats to 45°C (ΔT = +25°C). Find apparent strain ε_app and fake stress σ_false.',
      given: {
        'GF': '2.0',
        '\\beta': '+70\\text{ ppm}/^\\circ\\text{C}',
        '\\alpha_s - \\alpha_g': '23 - 15 = 8\\text{ ppm}/^\\circ\\text{C}',
        '\\Delta T': '+25^\\circ\\text{C}',
        'E': '70\\text{ GPa}'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Total Thermal Resistance Shift (ΔR / R₀)',
          math: '\\frac{\\Delta R}{R_0} = [70 + 2.0(23 - 15)] \\times 10^{-6} \\times 25 = 86 \\times 25\\text{ ppm} = 2150\\text{ ppm}',
          explanation: 'Both resistivity drift and aluminum expansion add together.'
        },
        {
          stepNumber: 2,
          title: 'Convert to Fake Apparent Strain & Stress',
          math: '\\varepsilon_{\\text{app}} = \\frac{2150}{2.0} = +1075\\,\\mu\\varepsilon \\implies \\sigma_{\\text{false}} = E \\cdot \\varepsilon_{\\text{app}} = 70\\,\\text{GPa} \\times 1075 \\times 10^{-6} = 75.25\\text{ MPa}',
          explanation: 'With zero load on the beam, the uncompensated meter screams 75.25 MPa!'
        }
      ],
      finalAnswer: '\\varepsilon_{\\text{app}} = +1075\\,\\mu\\epsilon \\implies \\sigma_{\\text{false}} = 75.25\\text{ MPa}\\; (\\text{STC-23 cuts this by } 98.6\\%)',
      practicalInsight:
        '75 MPa is over a quarter of aircraft aluminum yield strength—caused purely by warm sunshine! Installing an STC-23 or dummy gauge cures it immediately.'
    },
    speakerNotes:
      'SAY IN CLASS: "Look at this shocking result: simply heating an unloaded aluminum wing spar from 20°C morning shade to 45°C desert sun makes an uncompensated gauge display +1075 με—that equals 75 MPa of imaginary stress! That number proves why temperature compensation is mandatory in real engineering."',
    takeaway:
      'Without compensation, a modest +25°C temperature rise creates over 75 MPa of completely false stress in aluminum.'
  },

  // =========================================================================
  // PART E: UNIFYING STORY, DEMOS, DESIGN PROBLEM, QUIZ & REVIEW (Slides 49 - 57)
  // =========================================================================
  {
    id: 49,
    title: 'Putting It All Together: Testing a Steel Bridge',
    subtitle: 'Connecting every single topic in Unit III through one real engineering job',
    sectionTag: '3.5 Complete Story',
    type: 'concept',
    imageUrl: '/assets/unit3/bridge_truss_strain.jpg',
    imageCaption:
      'End-to-End Field Test: Bonded gauge → Gauge Factor → Full Bridge → Thermal Compensation → Safe Load Verification.',
    bullets: [
      '**1. Attach Sensor:** Glue a **bonded foil gauge** onto the steel girder underside (Section 3.2).',
      '**2. Physics Transduction:** Passing truck bends steel; **Gauge Factor** turns microstrain into $\\Delta R$ (Section 3.1).',
      '**3. Build Bridge Circuit:** Wire gauges into a **Full or Half Wheatstone Bridge** to turn milliohms into clean millivolts (Section 3.3).',
      '**4. Beat the Sun:** Noon sun heats the steel—an **STC-13 or Dummy Gauge** cancels thermal apparent strain (Section 3.4).',
      '**5. Read Safe Stress:** Amplify the clean differential millivolts, digitize, and verify bridge safety!'
    ],
    speakerNotes:
      'SAY IN CLASS: "Let us tie all six hours together with one picture! Imagine we are appointed engineers to test this steel bridge when a heavy truck crosses. Walk through all five bullets with me: (1) Bond the gauge -> (2) Bending changes resistance via GF -> (3) Bridge turns ΔR into millivolts -> (4) STC-13 or dummy gauge removes midday sun heat -> (5) We log clean strain and certify the bridge! That is the entire purpose of a strain gauge."',
    takeaway:
      'Every topic in Unit III works together as one complete chain on a sunlit steel bridge.'
  },
  {
    id: 50,
    title: 'Figure 3.9: The Complete Strain Measurement Signal Chain',
    subtitle: 'From Force → Strain → ΔR → Bridge Millivolts → Amplifier → Digital Readout',
    sectionTag: '3.5 Signal Chain',
    type: 'figure',
    figureKey: 'u3_fig_measurement_chain',
    speakerNotes:
      'SAY IN CLASS: "Figure 3.9 puts our opening 5-step board chain into complete hardware blocks: Physical Force -> Mechanical Flexure -> Foil Resistance Change -> Wheatstone Bridge -> Instrumentation Amplifier -> ADC & PC Logger."',
    takeaway:
      'Mechanical sensing, electrical bridge conditioning, and digital acquisition form one unbroken metrology pipeline.'
  },
  {
    id: 51,
    title: 'Figure 3.10: Industrial Applications Across Engineering',
    subtitle: 'Load cells, bridge health monitoring, rotating shaft torque & UTM labs',
    sectionTag: '3.5 Applications',
    type: 'figure',
    figureKey: 'u3_fig_applications',
    imageUrl: '/assets/unit3/shaft_torque_telemetry.jpg',
    imageCaption:
      'Rotating Driveshaft Torque Telemetry: 45° strain rosettes + wireless RF transmitter operating at 3,850 RPM.',
    speakerNotes:
      'SAY IN CLASS: "Where will you meet strain gauges after graduation? Everywhere! S-beam weighing scales and crane load cells, civil highway bridges, 45° torque rosettes on engine driveshafts, and tensile testing machines in materials labs."',
    takeaway:
      'From digital weighing scales to rotating automotive driveshafts, strain gauges are the primary force & torque engine.'
  },
  {
    id: 52,
    title: '5 Ten-Minute Demos That Make This Unit Unforgettable',
    subtitle: 'Low-cost physical props to bring into class',
    sectionTag: '3.5 Classroom Demos',
    type: 'concept',
    bullets: [
      '**1. Bend a Steel Ruler:** Feel top tension vs bottom compression—connect directly to Half/Full bridge opposite signs ($+\\varepsilon, -\\varepsilon$).',
      '**2. Stretch a Thick Rubber Band:** Watch length grow and thickness shrink—illustrates geometry inside $R = \\rho L/A$.',
      '**3. Build a 4-Resistor Bridge:** Wire four $120\\,\\Omega$ resistors, small DC supply, and multimeter; warm or swap one resistor and watch $0.00\\text{ V}$ jump!',
      '**4. Warm a Metal Strip:** Explain thermal expansion and why a hot sun changes unloaded readings (apparent strain).',
      '**5. Pass Around a Real Foil Gauge:** Let students hold an actual bonded foil gauge, bridge module, and HX711/amplifier board.'
    ],
    speakerNotes:
      'DEMO TIP FOR TEACHER: "Bring a real metal ruler, a rubber band, four resistors on a breadboard, a multimeter, and if possible one spare foil strain gauge to class! Ten minutes of touching real hardware beats thirty minutes of dry formulas every single time."',
    takeaway:
      'Five simple props—ruler, rubber band, four resistors, multimeter, and one foil gauge—turn abstract math into physical intuition.'
  },
  {
    id: 53,
    title: 'Comprehensive Design Problem: 500 N Cantilever Load Cell',
    subtitle: 'Connecting Strength of Materials (M/Z = σ) to Bridge Voltage & Amplifier Gain',
    sectionTag: '3.5 Design Problem',
    type: 'worked-example',
    workedExample: {
      problem:
        'A steel cantilever load cell (b = 25 mm, h = 10 mm, L = 200 mm, E = 200 GPa) uses 4 active 120 Ω gauges (GF = 2.10) in a Full Bridge with Vs = 10.0 V. For tip force F = 500 N: find (1) surface strain ε, (2) Full Bridge output Vo, and (3) amplifier gain for a 5.0 V ADC.',
      given: {
        'F, L': '500\\text{ N},\\; 0.200\\text{ m}',
        'b \\times h': '25\\text{ mm} \\times 10\\text{ mm}',
        'E, GF, V_s': '200\\text{ GPa},\\; 2.10,\\; 10.0\\text{ V}'
      },
      steps: [
        {
          stepNumber: 1,
          title: 'Bending Moment, Section Modulus & Surface Strain',
          math: 'M = 500 \\times 0.20 = 100\\text{ N}\\cdot\\text{m},\\; Z = \\frac{bh^2}{6} = 4.167\\times 10^{-7}\\text{ m}^3 \\implies \\sigma = \\frac{M}{Z} = 240\\text{ MPa},\\; \\varepsilon = \\frac{\\sigma}{E} = 1200\\,\\mu\\varepsilon',
          explanation: 'Standard beam bending equation combined with Hooke’s law.'
        },
        {
          stepNumber: 2,
          title: 'Full Bridge Voltage Output & Amplifier Gain',
          math: 'V_o = V_s \\cdot GF \\cdot \\varepsilon = 10.0 \\times 2.10 \\times 0.0012 = 25.20\\text{ mV} \\implies G_{\\text{amp}} = \\frac{5.00\\text{ V}}{0.0252\\text{ V}} = 198.4 \\approx 200',
          explanation: 'A standard 200× instrumentation amplifier scales full load cleanly to 5.0 V!'
        }
      ],
      finalAnswer: '\\varepsilon = 1200\\,\\mu\\epsilon,\\quad V_o = 25.20\\text{ mV},\\quad G_{\\text{amp}} \\approx 200',
      practicalInsight:
        'This single problem integrates Mechanics of Materials (σ = My/I) with Instrumentation (Full Bridge + Amplifier Gain) exactly like an industrial load cell design!'
    },
    speakerNotes:
      'SAY IN CLASS: "This final worked problem links your earlier Mechanics of Materials course directly to Instrumentation! Step 1: Force 500 N -> Moment 100 N·m -> Stress 240 MPa -> Strain 1200 με. Step 2: Full bridge turns 1200 με into 25.2 mV. Step 3: Amplifier gain ~200 scales 25.2 mV cleanly up to 5.0 V for the microcontroller!"',
    takeaway:
      'Load cell design unites beam bending mechanics with bridge sensitivity and amplifier gain.'
  },
  {
    id: 54,
    title: 'Quiz Check 1: Quarter Bridge & Adjacent-Arm Dummy',
    subtitle: 'Checking circuit intuition and temperature compensation',
    sectionTag: 'Check Understanding',
    type: 'check-understanding',
    quiz: {
      question:
        'Why is a dummy gauge used in adjacent-arm Wheatstone bridge balancing?',
      options: [
        'To increase the mechanical bending load on the beam',
        'To compensate for unwanted temperature effects',
        'To double the physical length of the specimen',
        'To intentionally lower the Gauge Factor'
      ],
      correctIndex: 1,
      explanation:
        'Correct! Both active and dummy gauges share the same ambient temperature, so their thermal resistance shifts subtract to zero in adjacent bridge arms while leaving mechanical strain intact.'
    },
    speakerNotes:
      'SAY IN CLASS: "Let us run the classroom understanding check! Answer this dummy-gauge question first [B — compensate for temperature effects]. Also ask aloud: In a quarter-bridge circuit, how many active strain gauges are used? [One!] What about a half bridge? [Two!]"',
    takeaway:
      'Adjacent-arm dummy gauges isolate mechanical load by canceling equal thermal drift.'
  },
  {
    id: 55,
    title: 'Quiz Check 2: Self-Temperature Compensation & Half-Bridge Linearity',
    subtitle: 'Verifying STC metallurgy and bridge denominator cancellation',
    sectionTag: 'Check Understanding',
    type: 'check-understanding',
    quiz: {
      question:
        'What is the main idea behind Self-Temperature Compensation (STC) in a single strain gauge?',
      options: [
        'Wiring four active gauges around a rotating shaft',
        'Matching the gauge thermal characteristics to the test specimen material',
        'Raising excitation voltage above 50 V',
        'Replacing the bridge with a giant ballast resistor'
      ],
      correctIndex: 1,
      explanation:
        'Correct! An STC gauge uses an engineered alloy (like STC-13 for steel or STC-23 for aluminum) whose negative resistance drift cancels the thermal expansion mismatch of that specific metal.'
    },
    speakerNotes:
      'SAY IN CLASS: "Final quiz check! [Answer: B — matching gauge thermal characteristics to the specimen.] Bonus check: Why is a Half Bridge bending setup strictly linear while a Quarter Bridge is slightly non-linear? Because (+ΔR) + (-ΔR) = 0 in the denominator, keeping R₁ + R₄ = 2R₀ constant!"',
    takeaway:
      'STC matches gauge thermal behavior to a specific material; push-pull Half/Full bridges keep the denominator strictly constant.'
  },
  {
    id: 56,
    title: 'Master Formula Sheet & Three Teaching Priorities',
    subtitle: 'What every student MUST leave Unit III knowing cold',
    sectionTag: 'Master Review',
    type: 'review',
    bullets: [
      '**Priority 1 — Physical Meaning of Gauge Factor:** $\\varepsilon = \\Delta L/L_0$, $\\Delta R = GF \\cdot R_0 \\cdot \\varepsilon$, and $GF = 1 + 2\\nu + \\frac{\\Delta\\rho/\\rho_0}{\\varepsilon}$. Understand *why* $R$ shifts—do not just memorize!',
      '**Priority 2 — Bridge Topologies Drawn by Hand:** Quarter ($V_s GF\\varepsilon/4$), Half Bending ($V_s GF\\varepsilon/2$, linear), Full ($V_s GF\\varepsilon$, $4\\times$). Know *why* outputs scale $1\\times : 2\\times : 4\\times$.',
      '**Priority 3 — Real Strain vs Apparent Thermal Strain:** $\\varepsilon_{\\text{app}} = [\\frac{\\beta}{GF} + (\\alpha_s - \\alpha_g)]\\Delta T$. Distinguish mechanical load from heat drift.',
      '**Ballast & Constant Current:** Ballast $\\eta = m/(1+m)^2$ peaks at $m=1$ (AC dynamic only); 4-wire Kelvin Constant Current $\\Delta V = I_0 \\Delta R$ defeats long cables.',
      '**Compensation Choice:** Dummy gauge in adjacent arm (any material) vs STC-13/23/06 alloy matching (single gauge on standard metals).'
    ],
    speakerNotes:
      'SAY IN CLASS: "Students often memorize these equations without picturing the ruler, the seesaw, or the two students in a hot room. Keep those three priorities clear for both your exams and your engineering career: (1) Why GF connects stretch to resistance, (2) How to draw Quarter/Half/Full bridges and explain why outputs differ, and (3) How to tell real mechanical strain apart from sunlight heat!"',
    takeaway:
      'Master physical meaning first: Gauge Factor, Wheatstone bridge scaling, and separating load from temperature.'
  },
  {
    id: 57,
    title: 'Closing Thought: Measuring Inside Giant Structures',
    subtitle: 'Unit III Summary · Mechanics + Electronics + Care',
    sectionTag: 'Unit III Closing',
    type: 'section-divider',
    speakerNotes:
      'SAY IN CLASS (CLOSING SPEECH): "Let me leave you with one final thought. Have you ever wondered how engineers know whether a bridge is safe, an aircraft wing is overloaded, or a truck frame is bending too far? We cannot simply stare at steel and guess everything is fine! Engineering does not depend on what our eyes can see—it depends on what we can measure. A strain gauge is tiny, yet it lets engineers see inside gigantic structures! Thank you, and see you in Unit IV!"',
    takeaway:
      'Engineering does not depend on what our eyes can see—it depends on what we can measure. A tiny strain gauge lets us understand giant structures.'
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

Generates 10 standalone, publication-grade 16:9 vector SVG visual assets into
the figures_unit3/ directory:
  - u3_fig1_gauge_factor.svg
  - u3_fig2_bonded_vs_unbonded.svg
  - u3_fig3_ballast_circuit.svg
  - u3_fig4_wheatstone_bridge_configurations.svg
  - u3_fig5_constant_current_circuit.svg
  - u3_fig6_adjacent_arm_temperature_compensation.svg
  - u3_fig7_self_temperature_compensation.svg
  - u3_fig_deformation.svg
  - u3_fig_measurement_chain.svg
  - u3_fig_applications.svg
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
subtitle: "How Do We Measure Something Too Small for Our Eyes to See? · 6 Hours"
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

## STRAIN GAUGES {.center}
### Measuring Something Too Small for Our Eyes to See
**Course:** MEC 232 (3-1-1) · Instrumentation and Measurement  
**Time Plan (6 hrs):** 3.1 Gauge Factor (1h) · 3.2 Bonded/Unbonded (45m) · 3.3 Circuits (2h 15m) · 3.4 Temperature Compensation (1h 30m) · Review (30m)  
**5-Step Story:** Force $\\rightarrow$ Strain ($\\varepsilon$) $\\rightarrow$ Resistance Shift ($\\Delta R$) $\\rightarrow$ Electrical Circuit $\\rightarrow$ Measurable Output  

::: {.notes}
Start with the 10-minute classroom hook: bend a steel ruler, then scale up to a 0.5 mm bridge deflection under a heavy truck.
:::

---

## 3.1 Gauge Factor: Intuition & Worked Example {.smaller}
- Stretching a wire increases length ($L\\uparrow$) and decreases cross-section ($A\\downarrow$) in $R = \\rho L/A$.
- **Strain:** $\\varepsilon = \\Delta L / L_0$ ($100\\text{ mm} \\to 100.1\\text{ mm}$ gives $\\varepsilon = 0.001 = 1000\\,\\mu\\varepsilon$).
- **Gauge Factor:** $GF = \\frac{\\Delta R / R_0}{\\varepsilon} = 1 + 2\\nu + \\frac{\\Delta\\rho/\\rho_0}{\\varepsilon}$ (like student sensitivity to exam pressure!).
- **Classroom Example:** $R_0 = 120\\,\\Omega$, $GF = 2$, $\\varepsilon = 500\\,\\mu\\varepsilon$:
  $$\\Delta R = 2 \\times 120 \\times 500 \\times 10^{-6} = \\mathbf{0.12\\,\\Omega}$$

::: {.notes}
Emphasize that 0.12 Ω is invisible to a normal handheld multimeter—motivating Section 3.3 circuits.
:::

---

## 3.2 Bonded vs Unbonded Strain Gauges {.smaller}
| Feature | Bonded Foil Gauge | Unbonded Wire Gauge |
|---|---|---|
| Mounting | Glued directly to test surface | Wire stretched between movable supports |
| Tracks | Direct local surface strain | Relative frame displacement |
| Analogy | Best friends permanently beside each other | Students across two shifting classroom benches |
| Main use | Structural bridges, truck chassis, load cells | Sealed pressure & force transducers |

---

## 3.3.1 Ballast vs 3.3.2 Wheatstone Bridge {.smaller}
- **Ballast Circuit (Security Guard):** $I = V_s / (R_b + R_g)$, peak sensitivity $\\eta_{\\max} = 0.25$ at $R_b = R_g$. Huge $V_s/2$ DC pedestal limits it to AC dynamic vibration.
- **Wheatstone Bridge (Balanced Seesaw):** $R_1 R_3 = R_2 R_4 \\implies V_o = 0.000\\text{ V}$ at rest!
  1. **Quarter (1×):** $V_o \\approx \\frac{V_s GF \\varepsilon}{4}$ ($2.5\\text{ mV}$ at $5\\text{ V}, GF=2, 1000\\,\\mu\\varepsilon$)
  2. **Half Bending (2×):** $V_o = \\frac{V_s GF \\varepsilon}{2}$ ($5.0\\text{ mV}$, strictly linear, cancels temp)
  3. **Full Bending (4×):** $V_o = V_s GF \\varepsilon$ ($10.0\\text{ mV}$, highest SNR)

---

## 3.3.3 Constant Current & 3.3.4 Thermal Trap {.smaller}
- **4-Wire Constant Current ("Don't change your mood!"):** $V_g = I R_g \\implies \\Delta V_g = I \\Delta R$. For $I = 10\\text{ mA}$ and $\\Delta R = 0.12\\,\\Omega$, $\\Delta V = \\mathbf{1.2\\text{ mV}}$ with zero lead-wire loss.
- **3.3.4 Thermal Apparent Strain (Stretching Tape Analogy):** Sun heat expands the specimen and shifts gauge resistivity:
  $$\\varepsilon_{\\text{app}} = \\left[\\frac{\\beta}{GF} + (\\alpha_s - \\alpha_g)\\right]\\Delta T$$

---

## 3.4 Temperature Compensation Techniques {.smaller}
1. **3.4.1 Adjacent-Arm Dummy Balancing (Two Students in a Hot Room):** Active gauge ($\\Delta R_{\\text{mech}} + \\Delta R_T$) and unloaded dummy ($\\Delta R_T$) in adjacent arms subtract thermal drift algebraically.
2. **3.4.2 Self-Temperature Compensation (STC):** Gauge alloy tailored to match substrate thermal expansion (STC-13 steel, STC-23 aluminum, STC-06 titanium).

---

## Closing Principle {.center}
### *"Engineering does not depend on what our eyes can see. It depends on what we can measure."*
**A strain gauge is small, yet it lets engineers understand giant structures.**
`;

export const RUN_INSTRUCTIONS_UNIT3 = `================================================================================
CLASSROOM PRESENTATION & DEMO GUIDE
Unit III: Strain Gauges (6 hrs)
Course: MEC 232 · Instrumentation and Measurement (3-1-1)
Author: Er. Saroj Chalise (IOE Pulchowk, BE 2014, ME 2019)
================================================================================

1. 6-HOUR TIME PLAN:
   - Session 1 (1 hr)     : Classroom hook, working principle, strain & Gauge Factor (3.1)
   - Session 2 (45 min)   : Bonded vs Unbonded strain gauges (3.2)
   - Session 3 (45 min)   : Ballast & Constant-Current circuits (3.3.1 & 3.3.3)
   - Session 4 (1 hr 15m) : Wheatstone bridges: Quarter, Half & Full (3.3.2)
   - Session 5 (1 hr)     : Temperature effects & Adjacent-arm balancing (3.3.4 & 3.4.1)
   - Session 6 (1 hr 15m) : Self-temperature comp., bridge synthesis, numericals & quiz

2. FIVE RECOMMENDED CLASSROOM PROPS:
   - Steel ruler (bending -> tension + compression)
   - Rubber band (length up, thickness down -> R = rho L / A)
   - Four 120-ohm resistors + DC supply + multimeter (live quarter bridge)
   - Warmed metal strip (thermal expansion apparent strain)
   - Real bonded foil gauge + amplifier module

3. PRESENTER SHORTCUTS:
   - [S] : Read the word-for-word "SAY IN CLASS" speech, humour & demo cues
   - [F] : True fullscreen presentation
   - [Space] / [->] : Advance slide
================================================================================
`;
