import { Slide } from '../types';

export const SLIDES_3_3: Slide[] = [
  // ==================== 3.3.2 PRESSURE (TAUGHT FIRST) ====================
  {
    id: '3.3.2-1',
    topic: '3.3.2',
    title: 'How Do We Measure Pressure? (Three Everyday Ways)',
    subtitle: 'U-tube glass columns, party-horn dial gauges, and microchip diaphragms',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Pressure is simply how hard a gas or liquid pushes against every square centimeter of wall. Humans measure that push in three clever ways: lift a column of heavy liquid (manometer), inflate a curved metal tube so it tries to straighten (Bourdon dial), or flex a microscopic silicon drumhead (digital MEMS sensor).',
        analogy:
          'Think of sucking juice up a straw (liquid height = manometer), blowing into a curled-up paper party horn that unrolls straight (Bourdon gauge), or tapping a tight snare drum (digital diaphragm sensor).',
        takeaway: 'Manometer = weight of liquid balances pressure. Bourdon = mechanical dial (no power). MEMS = tiny flexing chip for computers.'
      },
      {
        t: 'figure',
        id: 'manometer_bourdon',
        caption: 'Three pressure tools side by side: liquid U-tube, uncurling C-tube dial, and silicon MEMS chip',
        labels: ['1: Liquid U-Tube', '2: C-Tube', '3: Gear Link', '4: Dial Needle', '5: MEMS Chip']
      },
      {
        t: 'compare',
        caption: 'Pressure Gauges & Reference Zero Points',
        plainMeaning: 'Always check what "zero" means: Gauge pressure treats outside air as zero (like a tire gauge); Absolute pressure treats outer-space vacuum as zero.',
        cols: ['Tool / Concept', 'How It Works', 'Best Strength', 'Main Weakness'],
        rows: [
          ['Liquid Manometer', 'Gas pushes colored water or mercury up a U-tube', 'Never goes out of calibration (pure physics)', 'Glass breaks easily, too tall for high pressure'],
          ['Bourdon Dial Gauge', 'Curved metal pipe tries to straighten under pressure', 'Needs zero electricity, tough for factories', 'Gears wear and stick slightly over years'],
          ['Digital MEMS Sensor', 'Silicon membrane bends & stretches tiny resistors', 'Fast electronic signal for computers', 'Needs power supply & temp compensation'],
          ['Gauge vs Absolute', 'Gauge = above room air; Absolute = above vacuum', 'P_abs = P_gauge + P_atm (~101.3 kPa)', 'Wrong reference port gives wrong weather/altitude']
        ]
      }
    ]
  },
  {
    id: '3.3.2-2',
    topic: '3.3.2',
    title: 'Inside a Mechanical Tire/Boiler Gauge (Bourdon Sequence)',
    subtitle: 'How microscopic metal uncurling spins a needle 270 degrees',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'A round metal pipe resists pressure, so a Bourdon gauge flattens the C-shaped pipe into an oval cross-section. Whenever you pump pressure into an oval hose, it tries to puff back out into a circle — and that puffing forces the curved C-shape to straighten outward like a party horn!',
        analogy:
          'Step gently on a flattened garden hose, then turn the tap on full blast: the flat hose snaps round and stiffens straight. A geared lever magnifies that tiny tip wiggle into a full sweep of the needle.',
        takeaway: 'Pressurized oval tube → wants to become round → straightens tip → gears spin dial pointer.'
      },
      {
        t: 'figure',
        id: 'manometer_bourdon',
        caption: 'Step through how fluid push becomes a needle angle or digital current',
        labels: ['1: Manometer', '2: Oval C-Tube', '3: Gear Amp', '4: Needle', '5: MEMS Chip']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Liquid Column Balance', detail: 'In a U-tube, higher pressure pushes liquid down on the left and up on the right until column weight Δh stops it.', signal: 'ΔP = ρgΔh', highlightPart: 1 },
          { title: 'Oval C-Tube Uncurls', detail: 'Inside a Bourdon gauge, the flattened C-tube swells toward a round cross-section, nudging its closed tip outward.', signal: 'Tip motion ~1 mm', highlightPart: 2 },
          { title: 'Sector Gear Multiplies Motion', detail: 'A tiny lever pulls a toothed fan gear so a 1 mm tip shift spins the center shaft almost a full circle.', signal: 'Gear ratio ~20:1', highlightPart: 3 },
          { title: 'Dial Needle Points', detail: 'The pointer sweeps across bar or psi numbers — zero batteries or wires required.', signal: 'Visual bar / psi', highlightPart: 4 },
          { title: 'Digital MEMS Drumhead', detail: 'In electronic gauges, pressure bends a paper-thin silicon membrane with built-in strain gauges outputting 4–20 mA.', signal: '0.5–4.5 V / 4–20 mA', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.3.2-3',
    topic: '3.3.2',
    title: 'Pressure Math & Why Factories Love "4–20 mA" Signals',
    subtitle: 'Liquid height ΔP = ρgh and smart wire-break detection',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Why do factory sensors output "4 to 20 milliamps" instead of "0 to 5 volts"? Two brilliant reasons: (1) Current does NOT drop over 500 meters of long factory cable! (2) Zero pressure reads 4 mA ("live zero"), so if a rat chews through the cable and current drops to 0 mA, the control room instantly knows a wire broke instead of thinking pressure is zero!',
        analogy:
          'Imagine a security guard radioing "All clear!" every minute instead of staying silent. Silence (0 mA) means something is broken; "4 mA" means zero pressure and everything is alive!',
        takeaway: '4 mA = 0% pressure (wire OK); 20 mA = 100% pressure; 0 mA = BROKEN WIRE!'
      },
      {
        t: 'formula',
        title: 'Liquid Column & Pressure Reference Rules',
        plainMeaning:
          'Pressure equals fluid density × gravity × vertical height. Tilting a manometer tube at shallow angle θ spreads a tiny 1 cm vertical rise along a long easy-to-read slanted ruler!',
        tex: '\\Delta P = \\rho g h, \\qquad h = L\\sin\\theta \\;(\\text{inclined}), \\qquad P_{\\text{abs}} = P_{\\text{gauge}} + P_{\\text{atm}}',
        vars: [
          { sym: '\\rho', meaning: 'Liquid density (water = 1000, heavy mercury = 13,600)', unit: 'kg/m³' },
          { sym: 'h', meaning: 'Vertical height difference between the two liquid levels', unit: 'm' },
          { sym: '\\theta', meaning: 'Tilt angle of an inclined magnifying manometer', unit: 'deg' }
        ]
      },
      {
        t: 'backcalc',
        title: 'Reading a 4–20 mA Factory Loop (or 10–90% Chip)',
        plainStory:
          'The computer measures voltage across a standard 250 Ω resistor to find current I (Ohm’s law I = V/250). Subtract the 4 mA "alive baseline" and divide by the 16 mA active span (20 − 4) to get percent pressure!',
        chain: ['Measure Resistor V', 'Find Current I = V/250', 'Subtract 4 mA Baseline', 'Scale to Pressure Range'],
        tex: [
          'P = \\left(\\frac{V_{\\text{out}}/V_s - 0.1}{0.8}\\right) P_{\\text{FS}} \\quad (10\\text{--}90\\%\\text{ ratiometric})',
          'I = \\frac{V_{\\text{shunt}}}{250\\,\\Omega}, \\qquad P = P_{\\min} + \\left(\\frac{I - 4}{16}\\right)(P_{\\max} - P_{\\min})'
        ],
        example: {
          given: { Resistor: '250 Ω', Measured_V: '3.0 V', Sensor_Range: '0–1000 kPa' },
          result: 'I = 3.0/250 = 12.0 mA (halfway between 4 and 20) → Pressure = 500.0 kPa',
          sanityCheck: 'Below 4 mA means disconnected cable; above 20 mA means dangerous over-pressure.'
        },
        widget: 'pressure_loop_calc'
      }
    ]
  },
  {
    id: '3.3.2-4',
    topic: '3.3.2',
    title: 'Pure Mechanical Gauges vs Electrical Loops',
    subtitle: 'When there are no wires + key exam tricks',
    objective: ['O3'],
    blocks: [
      {
        t: 'backcalc',
        title: 'U-Tube Manometer & Bourdon Gauge',
        chain: [],
        tex: [],
        example: { given: {}, result: '' },
        mechanicalOnlyNote: 'Mechanical, no electrical signal — you read liquid height Δh or the dial needle directly with your eyes, so there is no voltage to back-calculate.'
      },
      {
        t: 'callout',
        kind: 'exam',
        text: 'Exam trick: Tilting a manometer to $\\theta = 10^\\circ$ stretches a tiny vertical rise by $1/\\sin 10^\\circ = 5.76\\times$ along the glass! And live-zero 4–20 mA loops immediately catch broken wires.'
      },
      { t: 'quizlink', quizId: 'quiz-3.3.2', label: 'Practice 3.3.2 Pressure Quiz' }
    ]
  },

  // ==================== 3.3.1 FLOW METERS & PITOT ====================
  {
    id: '3.3.1-1',
    topic: '3.3.1',
    title: 'Measuring Wind & Pipe Flow (Pitot Tube & Venturi)',
    subtitle: 'How airplanes measure airspeed and factories measure water/gas flow',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'How does a pilot know how fast a plane is flying through invisible air? By sticking a tiny hollow L-shaped straw (Pitot tube) into the wind! Wind rams dead-on into the front nose hole (stopping and piling up pressure P0), while side holes feel calm passing air pressure (Ps). The pressure difference tells you airspeed!',
        analogy:
          'Stick your hand flat out of a moving car window facing forward — wind pushes hard against your palm (P0). Turn your palm edge-on to the wind — you only feel normal air pressure (Ps). Faster car = much harder palm push!',
        takeaway: 'Pitot compares dead-stop nose pressure vs calm side pressure. Venturi squeezes pipe flow through a narrow waist to make a pressure drop.'
      },
      {
        t: 'figure',
        id: 'pitot_venturi',
        caption: 'Top: Airplane Pitot-static probe; Bottom: Venturi pinched pipe creating measurable pressure drop',
        labels: ['1: Nose Hole P0', '2: Side Holes Ps', '3: Wide Pipe D1', '4: Narrow Waist d2', '5: Pressure Sensor']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Front Nose Port (P0)', role: 'Air slams straight in and stops, piling up total stagnation pressure P0 = Ps + ½ρv²' },
          { n: 2, name: 'Side Static Holes (Ps)', role: 'Drilled sideways so rushing air glides smoothly past, reading calm static pressure Ps' },
          { n: 3, name: 'Wide Pipe Inlet (D1)', role: 'Slow-moving fluid upstream has higher pressure P1' },
          { n: 4, name: 'Pinched Venturi Throat (d2)', role: 'Pinching the pipe forces fluid to speed up — Bernoulli’s rule makes pressure drop to P2' },
          { n: 5, name: 'Differential Pressure (DP) Sensor', role: 'Measures pressure gap ΔP = P1 − P2 (or P0 − Ps); software takes square root √ΔP for speed' }
        ]
      }
    ]
  },
  {
    id: '3.3.1-2',
    topic: '3.3.1',
    title: 'Why Flow Sensors Need a Square Root (Bernoulli Step-by-Step)',
    subtitle: 'Doubling flow speed makes pressure jump FOUR times higher!',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Because kinetic energy uses velocity SQUARED (½ρv²), doubling fluid speed creates FOUR times the pressure drop! So if a differential pressure sensor reads ΔP, you must take the square root (√ΔP) to recover true speed.',
        analogy:
          'Like car braking distance: driving twice as fast takes FOUR times the distance to stop. Same with wind pressure — 2× wind speed = 4× push!',
        takeaway: 'Pressure scales with Speed² → Speed scales with √Pressure.'
      },
      {
        t: 'figure',
        id: 'pitot_venturi',
        caption: 'Click steps to follow fluid from impact or pipe pinch to √ΔP flow rate',
        labels: ['1: P0', '2: Ps', '3: D1', '4: d2', '5: √ΔP']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Fluid Rams Nose Tip (P0)', detail: 'Air or water stops dead at the front hole, converting all motion energy into extra pressure P0.', signal: 'P0 (Pa)', highlightPart: 1 },
          { title: 'Side Holes Sample Calm Air (Ps)', detail: 'Side holes feel normal undisturbed pressure Ps without catching wind impact.', signal: 'Ps (Pa)', highlightPart: 2 },
          { title: 'Wide Pipe Enters (P1)', detail: 'Inside a Venturi pipe meter, wide section moves slowly at higher pressure P1.', signal: 'P1 (Pa)', highlightPart: 3 },
          { title: 'Narrow Waist Speeds Up (P2)', detail: 'Same water must squeeze through tighter throat d2, so it speeds up and pressure drops to P2.', signal: 'ΔP = P1 − P2', highlightPart: 4 },
          { title: 'Take √ΔP for Speed/Flow', detail: 'DP transmitter sends ΔP to the controller, which takes √ΔP to display true m/s or liters/sec.', signal: 'Q ∝ √ΔP', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.3.1-3',
    topic: '3.3.1',
    title: 'Flow Equations (Pitot, Venturi, Mag, Ultrasonic & Hot-Wire)',
    subtitle: 'All the core formulas translated into plain ideas',
    objective: ['O3'],
    blocks: [
      {
        t: 'formula',
        title: 'Pitot Airspeed & High-Speed Mach',
        plainMeaning:
          'For normal speeds, speed = √(2 × pressure jump ÷ density). Near jet speeds (air squishes!), use the ratio P0/Ps with γ = 1.4 to find Mach number.',
        tex: 'v = \\sqrt{\\frac{2(P_0 - P_s)}{\\rho}}, \\qquad M = \\sqrt{\\frac{2}{\\gamma - 1}\\left[\\left(\\frac{P_0}{P_s}\\right)^{\\frac{\\gamma-1}{\\gamma}} - 1\\right]}',
        vars: [
          { sym: 'P_0 - P_s', meaning: 'Dynamic impact pressure felt by the nose vs side holes', unit: 'Pa' },
          { sym: '\\rho', meaning: 'Fluid density (air ~1.225, water ~1000)', unit: 'kg/m³' },
          { sym: '\\gamma', meaning: 'Gas heat capacity ratio (1.4 for air)', unit: '—' }
        ]
      },
      {
        t: 'formula',
        title: 'Pipe Flow, Magnetic, Ultrasonic & Hot-Wire Wind Meter',
        plainMeaning:
          'Four other ways to catch flow: pinch pipe (Venturi), push salty water past a magnet (voltage = B·D·v), time sound pulses upstream vs downstream (ultrasonic), or measure how fast wind cools a glowing hot wire (King’s law).',
        tex: 'Q = C_d A_2 \\sqrt{\\frac{2\\Delta P}{\\rho(1-\\beta^4)}}, \\quad V = B D v, \\quad v = \\frac{L}{2\\cos\\theta}\\frac{t_{\\text{up}}-t_{\\text{down}}}{t_{\\text{up}}t_{\\text{down}}}, \\quad E^2 = A + B U^n',
        vars: [
          { sym: '\\beta = d/D', meaning: 'Throat-to-pipe diameter ratio; turbine meter Q = pulses ÷ K', unit: '—' },
          { sym: 'E', meaning: 'Voltage heating the tiny hot wire against wind cooling', unit: 'V' },
          { sym: 'B, D', meaning: 'Magnet strength & pipe width (only works for conductive liquids!)', unit: 'T, m' }
        ]
      }
    ]
  },
  {
    id: '3.3.1-4',
    topic: '3.3.1',
    title: 'Working Backwards: Pressure Loop → Airspeed & Flow',
    subtitle: 'Interactive Pitot & Venturi flow calculator',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Remember: a DP sensor does NOT give you speed directly — it gives you milliamps representing pressure ΔP. Your computer must invert 4–20 mA to Pascals, adjust air density ρ for hot/cold weather, and take the square root!',
        analogy:
          'A hot summer day at high altitude has thinner air (lower ρ), so the plane must fly faster to create the same Pitot push!',
        takeaway: 'Don’t forget the square root and don’t forget air temperature/altitude density.'
      },
      {
        t: 'backcalc',
        title: 'DP Transmitter / Hot-Wire → Velocity & Flow',
        plainStory:
          'Turn 4–20 mA into ΔP (Pascals), look up fluid density ρ from temperature & pressure, and apply √(2ΔP/ρ) to get m/s or m³/s.',
        chain: ['Read 4–20 mA', 'Convert to ΔP (Pa)', 'Find Density ρ(T,P)', 'Take Square Root → v or Q'],
        tex: [
          '\\Delta P = \\frac{I - 4}{16}\\Delta P_{\\max} \\;\\Longrightarrow\\; Q = C_d A_2\\sqrt{\\frac{2\\Delta P}{\\rho(1-\\beta^4)}}, \\qquad U = \\left(\\frac{E^2 - A}{B}\\right)^{1/n}'
        ],
        example: {
          given: { dP: '1450 Pa', Temp: '15 °C', Pressure: '101.325 kPa' },
          result: 'Air density ρ = 1.225 kg/m³ → Airspeed v = 48.66 m/s (175.2 km/h)',
          sanityCheck: 'Because flow ∝ √ΔP, 25% of max speed only gives 6.25% of max pressure — slow flows are hard to read!'
        },
        widget: 'pitot_venturi_calc'
      }
    ]
  },
  {
    id: '3.3.1-5',
    topic: '3.3.1',
    title: 'Choosing the Right Flow Meter',
    subtitle: 'Cheap orifice plate vs smooth Venturi vs clamp-on ultrasonic',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Every pipe flow meter trades off three things: cost, how much pump energy it wastes blocking the pipe (pressure loss), and whether the fluid is dirty or clean.',
        analogy:
          'An orifice plate is like putting a flat washer with a hole inside a pipe — super cheap, but it creates huge turbulence and wastes pumping electricity forever. A smooth Venturi funnel costs more up front but saves pump energy for 20 years!',
        takeaway: 'Orifice = cheap but wastes pressure. Ultrasonic/Mag = zero blockage (nothing touches the fluid). Coriolis = measures direct mass.'
      },
      {
        t: 'compare',
        caption: 'Flow Meter Trade-Off Guide',
        cols: ['Meter', 'Accuracy', 'Pump Energy Wasted', 'Price', 'Best Fluid'],
        rows: [
          ['Venturi Funnel', '±0.5–1%', 'Low (10–15% loss)', 'High', 'Clean water, gases, thick slurries'],
          ['Orifice Washer Plate', '±1–2%', 'High (40–80% loss!)', 'Cheap', 'Clean liquids & steam'],
          ['Rotameter (Float Tube)', '±2%', 'Medium', 'Cheap', 'Vertical clear tubes, simple visual gas/water'],
          ['Turbine / Vortex Spin', '±0.5–1%', 'Medium', 'Medium', 'Clean thin liquids / steam'],
          ['Magnetic / Clamp Ultrasonic', '±0.2–1%', 'ZERO (nothing in pipe)', 'Med–High', 'Salty/dirty water (Mag) / clean (Ultrasonic)'],
          ['Coriolis / Hot-Wire', '±0.1% / ±1%', 'Low / None', 'High', 'Direct kg/s mass flow / wind tunnel air']
        ]
      },
      { t: 'quizlink', quizId: 'quiz-3.3.1', label: 'Practice 3.3.1 Flow Meters Quiz' }
    ]
  },

  // ==================== 3.3.3 FLOW VISUALIZATION (O4) ====================
  {
    id: '3.3.3-1',
    topic: '3.3.3',
    title: 'How Do We Film Invisible Air? — PIV (Laser Glitter)',
    subtitle: 'Particle Image Velocimetry: tracking micron fog droplets between two laser flashes',
    objective: ['O4'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Air is clear — so how can engineers draw arrows showing wind swirling off a car spoiler without sticking metal probes in the way? With PIV, they fill the air with harmless microscopic fog droplets, slice the dark room with a flat laser sheet, and snap TWO ultra-fast photos microseconds apart. Comparing where each little patch of fog moved gives a complete speed map!',
        analogy:
          'Imagine tossing confetti into a dark river, taking two camera flashes 0.1 seconds apart, and measuring how many centimeters each confetti cluster drifted downstream. Distance ÷ 0.1 s = river speed everywhere at once!',
        takeaway: 'PIV seeds the flow with tiny fog specks, flashes twice in microseconds, and computes Velocity = Shift ÷ Time.'
      },
      {
        t: 'figure',
        id: 'piv_setup',
        caption: 'Laser illuminates a thin 2D slice of fog droplets while a dual-frame camera snaps two quick shots',
        labels: ['1: Laser Sheet', '2: Fog Specks', '3: Sync Timer', '4: Fast Camera', '5: Arrow Map']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Add Tiny Tracer Fog', detail: 'Mix microscopic oil/smoke droplets (1–5 μm) light enough to follow every wind swirl instantly (Stokes number < 0.1).', signal: 'St < 0.1', highlightPart: 2 },
          { title: 'Slice Room with Laser', detail: 'A bright green Nd:YAG laser beam spreads through a cylindrical lens into a paper-thin curtain of light.', signal: 'Δt ~ 10–100 μs', highlightPart: 1 },
          { title: 'Sync Double Flash', detail: 'A master timer triggers Laser Flash 1 + Camera Frame A, waits Δt microseconds, then fires Flash 2 + Frame B.', signal: 'Frame A & B', highlightPart: 3 },
          { title: 'Match Cloud Patches', detail: 'Software splits each photo into tiny grid squares and slides square A over square B to find the best match shift Δx.', signal: 'Δx ≤ ¼ square', highlightPart: 4 },
          { title: 'Draw Speed Arrows', detail: 'Every grid square gets a velocity arrow: Speed = pixel shift Δx ÷ (zoom M × time gap Δt).', signal: 'u (m/s)', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.3.3-2',
    topic: '3.3.3',
    title: 'PIV Rules & Try-It Correlation Simulator',
    subtitle: 'Why tracer specks must be super light + watching peak matching in action',
    objective: ['O4'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Two things can fool PIV: (1) Heavy dust drops straight down instead of turning corners with the wind — we need Stokes number St < 0.1 so droplets track like weightless ghosts. (2) If you wait too long between flashes, droplets fly completely out of their grid square!',
        analogy:
          'Throw a bowling ball vs a soap bubble into a gust of wind: the bubble turns instantly with the air (low Stokes number); the heavy bowling ball ignores the gust!',
        takeaway: 'Tiny light droplets (St < 0.1) + short flash gap Δt (shift < ¼ box) = clean velocity arrows.'
      },
      {
        t: 'formula',
        title: 'PIV Speed & Tracer Fidelity (Stokes Number)',
        plainMeaning:
          'Speed is simply how far the dots moved (Δx) divided by camera zoom (M) and time between flashes (Δt). Stokes number (St) compares particle sluggishness to wind turning time — keep St below 0.1!',
        tex: 'u = \\frac{\\Delta x}{M\\,\\Delta t}, \\qquad St = \\frac{\\tau_p U}{L}, \\qquad \\tau_p = \\frac{\\rho_p d_p^2}{18\\mu}',
        vars: [
          { sym: 'M', meaning: 'Camera magnification (sensor mm per real mm)', unit: '—' },
          { sym: 'St', meaning: 'Stokes number: must stay < 0.1 so fog faithfully follows curves', unit: '—' },
          { sym: '\\Delta x', meaning: 'How far the speckle pattern shifted between Photo A & Photo B', unit: 'm' }
        ]
      },
      { t: 'widget', id: 'piv_correlation_demo', title: 'Interactive: Slide Δt and Watch the Cross-Correlation Match Peak' }
    ]
  },
  {
    id: '3.3.3-3',
    topic: '3.3.3',
    title: 'Filming Shockwaves & Heat Waves Without Fog (Schlieren & BOS)',
    subtitle: 'Using bent light rays instead of smoke particles',
    objective: ['O4'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'What if you want to film a supersonic shockwave or hot air rising off a candle WITHOUT injecting smoke? Hot air and compressed air bend light slightly (like a glass lens!). Schlieren uses parabolic mirrors and a razor blade to turn those tiny invisible light bends into crisp bright-and-dark shadows. BOS does the same thing cheaply using just a printed polka-dot poster!',
        analogy:
          'Have you ever seen the road shimmer above hot summer asphalt, or wavy shadows at the bottom of a sunlit swimming pool? Hot air bends light rays! Schlieren and BOS simply turn that natural shimmer into a high-contrast scientific photo.',
        takeaway: 'Schlieren = mirrors + razor blade turn light-bending density changes into bright/dark contrast. BOS = camera watches a dot poster shimmer.'
      },
      {
        t: 'figure',
        id: 'schlieren_bos',
        caption: 'Top: Z-mirror Schlieren catching bent light rays on a razor knife-edge; Bottom: Low-cost BOS dot backdrop',
        labels: ['1: Light Point', '2: Mirror M1', '3: Hot/Shock Air', '4: Razor Edge', '5: Camera']
      },
      {
        t: 'formula',
        title: 'How Air Density Bends Light (Gladstone–Dale & BOS)',
        plainMeaning:
          'Denser air slows light down slightly (n − 1 = Kρ). Whenever air density changes sharply sideways (shockwave or flame), light rays bend by angle ε — either hitting/missing the razor edge in Schlieren, or shifting apparent dot positions Δy in BOS!',
        tex: 'n - 1 = K\\rho, \\quad \\varepsilon = \\frac{1}{n_0}\\int \\frac{\\partial n}{\\partial y}\\,dz, \\quad \\frac{\\Delta I}{I} = \\frac{f\\varepsilon}{a}, \\quad \\Delta y = M\\,Z_d\\,\\varepsilon',
        vars: [
          { sym: 'K', meaning: 'Gladstone–Dale constant linking air density to light bending', unit: 'm³/kg' },
          { sym: 'a, f', meaning: 'Gap at razor knife-edge & mirror focal length (smaller a = super sensitive)', unit: 'm' },
          { sym: 'Z_d', meaning: 'Distance from hot plume/shock to the printed BOS dot sheet', unit: 'm' }
        ]
      }
    ]
  },
  {
    id: '3.3.3-4',
    topic: '3.3.3',
    title: 'PIV vs Schlieren vs BOS: When to Use Which?',
    subtitle: 'Velocity arrows vs density/shock photography',
    objective: ['O4'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Don’t mix them up! PIV needs fog/particles and gives you speed arrows (m/s). Schlieren and BOS need ZERO fog — they see invisible density changes like supersonic shocks, rocket plumes, or rising body heat.',
        analogy:
          'Want to know wind speed? Use PIV (confetti in the wind). Want to see an invisible shockwave or candle heat plume? Use Schlieren or BOS (heat shimmer).',
        takeaway: 'PIV = velocity (needs fog). Schlieren/BOS = density gradients (no fog needed).'
      },
      {
        t: 'compare',
        caption: 'Optical Flow Visualization Decision Table',
        cols: ['Method', 'What It Shows You', 'Needs Fog?', 'Hardware Cost', 'Number Arrows?'],
        rows: [
          ['PIV', 'True wind/water speed & direction arrows', 'Yes (St < 0.1)', 'High (laser + fast sync)', 'Yes (exact m/s map)'],
          ['Z-Type Schlieren', 'Sharp shockwaves & rising heat plumes (∂ρ/∂y)', 'No', 'Med–High (precision mirrors)', 'Mainly visual image'],
          ['BOS (Background)', 'Density bend across big scenes (helicopters!)', 'No (printed dot wall)', 'Low (normal camera + poster)', 'Yes (dot-shift map)']
        ]
      },
      {
        t: 'callout',
        kind: 'exam',
        text: 'Exam classic: Schlieren senses the first derivative of density ($\\partial \\rho / \\partial y$), making it ideal for shock waves and thermal convection; shadowgraph senses the second derivative ($\\partial^2 \\rho / \\partial y^2$).'
      },
      { t: 'quizlink', quizId: 'quiz-3.3.3', label: 'Practice 3.3.3 Flow Visualization Quiz' }
    ]
  },

  // ==================== 3.3.4 HYDRAULIC & PNEUMATIC SYSTEMS ====================
  {
    id: '3.3.4-1',
    topic: '3.3.4',
    title: 'Hydraulic Oil vs Pneumatic Air Power Systems',
    subtitle: 'How pressurized fluid lifts excavators and runs factory pistons',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Why can a slender excavator arm lift a 5-ton boulder effortlessly? Hydraulics traps incompressible oil inside strong steel hoses and pushes it with a pump into a wide piston cylinder — multiplying force just like a lever! Pneumatics does the same with clean compressed air for lighter, super-fast factory grippers.',
        analogy:
          'Hydraulic oil is like pushing a solid steel rod inside a pipe (stiff, zero squish, gigantic lifting force). Pneumatic air is like pushing a springy bicycle pump (fast, clean, slightly bouncy).',
        takeaway: 'Hydraulics = trapped oil, giant force, stiff hold. Pneumatics = compressed air, super fast, clean.'
      },
      {
        t: 'figure',
        id: 'fluid_power',
        caption: 'Left: Hydraulic oil circuit (Tank → Pump → Safety Relief + P/Q sensors → Control Valve → Piston); Right: Air Compressor + FRL',
        labels: ['1: Oil Tank', '2: Pump', '3: Relief + P/Q', '4: Control Valve', '5: Power Piston']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Filter Clean Oil from Tank', detail: 'Pump sucks clean oil through a strainer so grit cannot scratch tight cylinder seals.', signal: 'Suction', highlightPart: 1 },
          { title: 'Pump Pushes Oil Out', detail: 'Positive-displacement pump pushes fixed liters per minute Q; pressure rises automatically to match whatever weight is on the piston.', signal: 'Q (L/min)', highlightPart: 2 },
          { title: 'Relief Valve & P/Q Sensors', detail: 'Safety relief valve pops open if pressure gets dangerous; electronic sensors monitor line pressure p and flow Q.', signal: 'p (bar)', highlightPart: 3 },
          { title: '4/3 Valve Routes Direction', detail: 'Switching the 4/3 Directional Control Valve sends pressurized oil to push the piston out, pull it back, or lock it in place.', signal: 'Extend / Retract', highlightPart: 4 },
          { title: 'Piston Delivers Force & Speed', detail: 'Force = Pressure × Piston Area (F = p·A); Speed = Flow ÷ Piston Area (v = Q/A).', signal: 'F2 (kN)', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.3.4-2',
    topic: '3.3.4',
    title: 'Fluid Power Math: Why Pistons Multiply Force (Pascal’s Law)',
    subtitle: 'Trading extra stroke travel for massive lifting muscle',
    objective: ['O3'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Pressure spreads equally everywhere inside a connected fluid (Pascal’s Law). Push with 10 kg on a tiny 1 cm² syringe connected to a huge 100 cm² piston, and the huge piston lifts 100 × 10 = 1,000 kg! Just like gears, you trade speed/distance for force.',
        analogy:
          'Think of a car hydraulic jack: you pump the small handle 30 times (lots of small strokes) to effortlessly lift a 2-ton SUV a few inches.',
        takeaway: 'Force = Pressure × Area. Power = Pressure × Flow Rate.'
      },
      {
        t: 'formula',
        title: 'Pascal Multiplication, Piston Speed & Fluid Power',
        plainMeaning:
          'Piston force scales with area ratio A2/A1. Flow rate Q = Area × speed tells you how fast the ram moves. Multiplying pressure (Pa) by flow (m³/s) gives hydraulic Watts!',
        tex: 'F_2 = F_1\\left(\\frac{A_2}{A_1}\\right), \\qquad Q = A\\,v, \\qquad P_{\\text{hyd}} = p\\,Q, \\qquad PV = mRT',
        vars: [
          { sym: 'p', meaning: 'Fluid pressure (1 bar = 100,000 Pa)', unit: 'Pa' },
          { sym: 'Q', meaning: 'Flow rate entering cylinder (L/min ÷ 60,000 = m³/s)', unit: 'm³/s' },
          { sym: 'P_{\\text{hyd}}', meaning: 'Total fluid power delivered by pump', unit: 'W' }
        ]
      },
      { t: 'widget', id: 'fluid_power_calc', title: 'Try It: Hydraulic Force & Power Calculator' }
    ]
  },
  {
    id: '3.3.4-3',
    topic: '3.3.4',
    title: 'Hydraulics vs Pneumatics & Sensor Wrap-Up',
    subtitle: 'Picking oil vs air + where electrical measurement fits in',
    objective: ['O3'],
    blocks: [
      {
        t: 'compare',
        caption: 'Oil (Hydraulic) vs Air (Pneumatic) Comparison',
        cols: ['Question', 'Hydraulic (Oil)', 'Pneumatic (Compressed Air)'],
        rows: [
          ['How strong is it?', 'Up to 350+ bar — lifts tons in small space', '4–10 bar — lighter clamping & sorting'],
          ['Does it bounce under load?', 'No! Oil barely compresses (rock steady)', 'Yes! Air is springy/spongy under changing loads'],
          ['How fast is it?', 'Steady, controlled smooth motion', 'Super fast snapping & rapid assembly'],
          ['What if a hose leaks?', 'Messy slippery oil spill; needs return pipe', 'Clean! Just hisses air; vents straight to room']
        ]
      },
      {
        t: 'backcalc',
        title: 'Fluid Power Actuators',
        chain: [],
        tex: [],
        example: { given: {}, result: '' },
        mechanicalOnlyNote: 'Mechanical, no electrical signal — cylinders and valves themselves are purely mechanical actuators; electrical back-calculation applies only to the inline 4–20 mA pressure and flow meters watching the pipe.'
      },
      { t: 'quizlink', quizId: 'quiz-3.3.4', label: 'Practice 3.3.4 Fluid Power Quiz' }
    ]
  }
];
