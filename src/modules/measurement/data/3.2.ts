import { Slide } from '../types';

export const SLIDES_3_2: Slide[] = [
  // ==================== 3.2.1 LOAD CELLS ====================
  {
    id: '3.2.1-1',
    topic: '3.2.1',
    title: 'How Digital Scales Measure Weight (Load Cells)',
    subtitle: 'A stiff spring with electrical stickers glued to it',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Inside every digital kitchen scale, crane hook, or highway truck weighbridge is a solid block of metal called a load cell. When you place weight on it, the metal bends microscopically (invisible to the eye!), and tiny foil stickers glued onto it turn that bend into electricity.',
        analogy:
          'Imagine stepping onto a thick steel diving board with a tiny stretchy wire glued to the top. The board barely moves—maybe less than the thickness of a human hair—but the wire stretches slightly, changing how easily electricity flows through it.',
        takeaway: 'Load Cell = Precision Metal Spring + Glued Strain Gauges + Amplifier.'
      },
      {
        t: 'figure',
        id: 'load_cell_sbeam',
        caption: 'An S-shaped metal block bends under load, changing 4 glued foil gauges wired to an amplifier chip',
        labels: ['1: Weight/Pull', '2: S-Shaped Metal', '3: Glued Gauges', '4: Amplifier', '5: 24-bit Chip']
      },
      {
        t: 'compare',
        caption: 'Different Load Cell Shapes for Different Weights',
        plainMeaning: 'Just like springs come in sizes from watch coils to train suspension, load cells change shape depending on how heavy the load is.',
        cols: ['Shape / Type', 'How It Flexes', 'Typical Weight', 'Where You See It'],
        rows: [
          ['Bending / Shear Beam', 'Flexes slightly sideways like a diving board', '10 kg – 20 tonnes', 'Grocery, luggage & conveyor scales'],
          ['S-Type (S-Beam)', 'Center web stretches when pulled or pushed', '25 kg – 10 tonnes', 'Hanging crane scales, rope tension tests'],
          ['Compression Canister', 'Short fat steel cylinder squishes slightly', '20 – 500 tonnes', 'Highway truck weighbridges & grain silos'],
          ['Hydraulic / Piezo', 'Squeezes trapped oil or quartz crystal', 'Heavy / Impact shocks', 'Forklift hydraulics & factory stamping presses']
        ]
      }
    ]
  },
  {
    id: '3.2.1-2',
    topic: '3.2.1',
    title: 'Step-by-Step: From Hanging Weight to kg on Screen',
    subtitle: 'Tracing one weight reading through the five stages inside a scale',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'The electrical change from bending steel is tiny — only a few thousandths of a volt (millivolts). So the load cell needs a super-sensitive amplifier and a 24-bit digitizer (16 million tiny steps!) to show steady grams on screen.',
        analogy:
          'Trying to measure a steel beam bending by a micron is like weighing a feather sitting on an elephant. The 24-bit ADC acts like a microscope for voltage.',
        takeaway: 'Press "Next Step" or Spacebar below to watch the signal travel from hook to display.'
      },
      {
        t: 'figure',
        id: 'load_cell_sbeam',
        caption: 'Click any step on the right to spotlight that part of the scale',
        labels: ['1: Load F', '2: Metal Flex', '3: 4 Gauges', '4: Amplifier', '5: 24-bit ADC']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Weight Pulls the Hook', detail: 'Your hanging object pulls straight down on the top and bottom threaded holes.', signal: 'F (N or kg)', highlightPart: 1 },
          { title: 'Metal S-Beam Flexes', detail: 'The thin center bridge bends elastically — half stretches (+ε), half compresses (−ε).', signal: '±500 με', highlightPart: 2 },
          { title: 'Four Gauges Unbalance', detail: 'Two gauges get longer (higher resistance) and two get shorter (lower resistance), creating a tiny voltage difference.', signal: '0–10 mV', highlightPart: 3 },
          { title: 'Amplifier Boosts Signal', detail: 'An instrumentation chip (like HX711/INA125) multiplies that tiny 10 mV whisper by 128× so noise will not drown it.', signal: 'G = 128', highlightPart: 4 },
          { title: 'Digitize & Subtract Tare', detail: 'A 24-bit converter turns voltage into a huge number; software subtracts empty hook weight (Tare) and converts to kg.', signal: '24-bit code', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.2.1-3',
    topic: '3.2.1',
    title: 'Converting Load Cell Millivolts Back to Force',
    subtitle: 'What "2 mV/V" on a load cell datasheet actually means',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Every load cell label prints a rating like "2 mV/V at 100 kg". That simply means: if you power it with a 5 V battery, then at its full 100 kg limit it outputs 2 × 5 = 10 millivolts. Half that voltage (5 mV) means half the weight (50 kg)!',
        analogy:
          'It works just like a percentage tip: "2 mV per Volt" means for every 1 V you supply, full weight gives 2 mV. Supply 5 V → full weight is 10 mV. Supply 10 V → full weight is 20 mV.',
        takeaway: 'Full-scale voltage = Excitation Voltage (Vex) × Rating (mV/V). Weight is then simple proportion!'
      },
      {
        t: 'backcalc',
        title: 'Load Cell (mV/V + Gain + ADC)',
        plainStory:
          'The chip reads a boosted voltage, so we first divide out the amplifier gain G to find the true bridge millivolts, then divide by the max millivolts (Vex × S) to get the fraction of rated capacity.',
        chain: ['ADC Code', 'Undo Amp Gain G', 'Compare to Full-Scale (Vex·S)', 'Force F'],
        tex: [
          'V_{\\text{out}} = \\frac{\\text{code} \\cdot V_{\\text{ref}}}{(2^N - 1)\\,G}, \\qquad F = \\frac{V_{\\text{out}}}{V_{\\text{ex}} \\cdot S}\\,F_{\\text{cap}}',
          'F = m \\cdot \\text{code} + c, \\qquad m = \\frac{F_2 - F_1}{\\text{code}_2 - \\text{code}_1}'
        ],
        example: {
          given: { Rating_S: '2 mV/V', Capacity: '100 kg', Battery_Vex: '5 V', Gain_G: '128', Measured_Vout: '3.2 mV' },
          result: 'Full-scale = 5×2 = 10 mV → Load F = (3.2 / 10) × 100 = 32.0 kg (313.9 N)',
          sanityCheck: 'Always ensure boosted voltage (G × Vout) stays below ADC limit Vref (5 V) so readings do not clip.'
        },
        widget: 'load_cell_backcalc'
      }
    ]
  },
  {
    id: '3.2.1-4',
    topic: '3.2.1',
    title: 'Real-World Scale Tips & Overload Limits',
    subtitle: 'Why cheap scales drift and how engineers keep them accurate',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Even the best load cell can lie if long cables steal battery voltage, if heavy boxes sit off to one corner, or if someone drops a weight heavier than its steel limit.',
        analogy:
          'Think of bending a paperclip: bend it slightly and it springs straight back. Bend it too far once (overload >150%), and it stays permanently crooked — your "zero" is ruined forever.',
        takeaway: 'Never overload past 150%, tare after mounting trays, and use 6 wires on long runs.'
      },
      {
        t: 'application',
        title: 'Three Practical Rules Engineers Follow',
        items: [
          'Long cable fix (6-wire Kelvin sense): Long wires lose voltage along the way. Two extra sense wires tell the chip what voltage actually arrived at the load cell.',
          'Off-center boxes: Shear-beam load cells are shaped so a box placed on the edge gives the same reading as one in the dead center.',
          'Tare button: Software subtracts the bowl/platform weight (two-point calibration) so only your actual payload counts.'
        ]
      },
      {
        t: 'callout',
        kind: 'warn',
        text: 'Exceeding 150% of rated capacity permanently bends (yields) the steel beam and ruins the zero reading permanently.'
      },
      { t: 'quizlink', quizId: 'quiz-3.2.1', label: 'Practice 3.2.1 Load Cell Quiz' }
    ]
  },

  // ==================== 3.2.2 STRAIN GAUGE (REFERENCE 5-SLIDE IMPLEMENTATION) ====================
  {
    id: '3.2.2-1',
    topic: '3.2.2',
    title: 'What Is a Strain Gauge? (Construction & Parts)',
    subtitle: 'A postage-stamp-sized foil zigzag glued directly onto metal',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'How do engineers know if an airplane wing or bridge girder is close to snapping when you cannot see it bending? They glue on a strain gauge — a paper-thin plastic sticker carrying a zig-zag metal wire that stretches right along with the bridge.',
        analogy:
          'Imagine drawing a fine pencil zigzag on an unstretched rubber band. When you stretch the rubber band, the painted zigzag stretches with it. By folding the wire back and forth many times, even a microscopic stretch adds up across all the loops!',
        takeaway: 'Zigzag foil = multiplies tiny surface stretches; Super-thin glue = ensures the sticker moves 100% with the metal.'
      },
      {
        t: 'figure',
        id: 'strain_gauge_foil',
        caption: 'Top view of the foil zigzag grid and side view showing how glue bonds it to the test part',
        labels: ['1: Plastic Backing', '2: Foil Zigzag', '3: Solder Pads', '4: Wire Leads', '5: Epoxy Glue']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Polyimide Backing (Carrier)', role: 'Thin plastic film (25 μm) that insulates the foil from touching the steel underneath' },
          { n: 2, name: 'Sensing Foil Grid', role: 'Zigzag Constantan ribbon aligned in the stretch direction so small movements add up' },
          { n: 3, name: 'Solder Tabs', role: 'Sturdy copper pads where thicker external wires can be soldered without ripping the delicate foil' },
          { n: 4, name: 'Lead Wires', role: 'Carries the resistance signal out to the measuring bridge circuit' },
          { n: 5, name: 'Epoxy Adhesive', role: 'Rock-hard glue layer — if glue slips or stays spongy, the gauge under-reads strain' }
        ]
      }
    ],
    notes: 'Types include metallic foil (GF≈2), silicon semiconductor (GF≈100-150), 3-way 0-45-90 rosettes, uniaxial linear, and ±45° shear gauges.'
  },
  {
    id: '3.2.2-2',
    topic: '3.2.2',
    title: 'Why Stretching a Wire Changes Its Resistance',
    subtitle: 'The simple physics behind Gauge Factor (GF)',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'When you pull on a metal wire, two things happen at once: it gets slightly LONGER, and it gets slightly SKINNIER (just like pulling taffy or dough). Both make it harder for electric current to pass through — so electrical resistance goes UP.',
        analogy:
          'Think of a crowded highway tunnel: if you make the tunnel longer AND squeeze its lanes narrower at the same time, traffic slows down much more! For common foil, stretching by 1% increases resistance by ~2% — that ratio "2" is the Gauge Factor.',
        takeaway: 'Stretch (+strain) → longer + thinner wire → higher resistance. Compress (−strain) → shorter + fatter → lower resistance.'
      },
      {
        t: 'principle',
        text: 'Pulling a bonded conductor increases length L and shrinks cross-section A (Poisson thinning), while also nudging the metal atoms (piezoresistivity ρ). All three combine into one handy multiplier called Gauge Factor (GF): percentage change in resistance divided by percentage stretch (strain ε).',
        law: 'R = ρ·L / A  ⇒  ΔR/R = (1 + 2ν)·ε + Δρ/ρ = GF · ε'
      },
      {
        t: 'formula',
        title: 'Gauge Factor & Strain Relation',
        plainMeaning:
          'To find how much the metal stretched (strain ε), simply measure the fractional resistance change (ΔR/R) and divide by the Gauge Factor (~2.0 for metal foil).',
        tex: 'GF = \\frac{\\Delta R / R}{\\varepsilon} \\quad \\Longrightarrow \\quad \\varepsilon = \\frac{\\Delta R / R}{GF}',
        vars: [
          { sym: 'GF', meaning: 'Multiplier telling how sensitive the foil is (~2.0 metal foil, ~120 silicon)', unit: 'none' },
          { sym: '\\Delta R / R', meaning: 'Fractional resistance change (e.g., 0.24 Ω change on a 120 Ω gauge = 0.002)', unit: 'Ω/Ω' },
          { sym: '\\varepsilon', meaning: 'Strain = stretch ÷ original length (1000 με = stretched by 0.1%)', unit: 'm/m (or με)' }
        ],
        assumptions: 'Metal stays elastic (springs back) and glue does not slip; common gauges are 120 Ω or 350 Ω.'
      }
    ]
  },
  {
    id: '3.2.2-3',
    topic: '3.2.2',
    title: 'Why We Use 4 Resistors (Wheatstone Bridge & Dummy Gauge)',
    subtitle: 'Measuring tiny stretches while cancelling out room temperature changes',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'A single strain gauge changes resistance by a pathetic 0.1 Ω out of 120 Ω — too tiny for a normal multimeter, AND a warm breeze changes resistance almost as much as a heavy load! Putting 4 gauges in a diamond (Wheatstone bridge) solves BOTH problems at once.',
        analogy:
          'Imagine two kids on a seesaw holding weights: if you only weigh one kid on a giant truck scale, you barely notice a pocket apple. Put identical kids on opposite sides (balanced = 0 V), and even one apple tilts the seesaw clearly! Better yet, if both kids put on identical winter coats (temperature rise), the seesaw stays dead level!',
        takeaway: 'Active gauge feels Load + Heat. Unloaded "Dummy" gauge on a scrap piece feels Heat ONLY. The bridge subtracts them: (Load + Heat) − Heat = Pure Load!'
      },
      {
        t: 'figure',
        id: 'wheatstone_bridge',
        caption: '4-arm diamond bridge: Active gauge R1 stretches, Dummy gauge R2 cancels heat, Diff Amp boosts Vo',
        labels: ['1: Battery Vex', '2: Active R1', '3: Dummy R2', '4: Diff Amp', '5: ADC']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Power the Diamond (Vex)', detail: 'A steady 5 V battery feeds the top and bottom corners of four 120 Ω resistors arranged in a diamond.', signal: 'Vex = 5.0 V', highlightPart: 1 },
          { title: 'Active Gauge Feels Load + Heat', detail: 'R1 is glued on the bending beam. It shifts because of the weight (+ΔR_load) AND because the room warmed up (+ΔR_heat).', signal: '+ΔR_ε + ΔR_T', highlightPart: 2 },
          { title: 'Dummy Gauge Cancels Heat', detail: 'R2 sits right next to R1 on an unbent piece of the same metal. It warms up by the exact same +ΔR_T. Because R1 and R2 share a bridge side, their equal heat shifts subtract to ZERO!', signal: 'ΔR_T − ΔR_T = 0', highlightPart: 3 },
          { title: 'Amplifier Boosts Tilt', detail: 'The bridge tilts slightly off-zero (say +1 mV). An amplifier multiplies that tiny tilt by Gain G so the computer can read it.', signal: 'Vo · G', highlightPart: 4 },
          { title: '1, 2, or 4 Active Gauges (k)', detail: 'Use 1 active gauge (Quarter, k=4), 2 active pull/push gauges (Half, k=2 — 2× bigger signal!), or 4 active gauges (Full, k=1 — 4× bigger signal!).', signal: 'k = 4, 2, or 1', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.2.2-4',
    topic: '3.2.2',
    title: 'Working Backwards: Millivolts → Stretch → Stress → Force',
    subtitle: 'Turning bridge output into real force in Newtons',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Once the amplifier reads a bridge voltage Vo, engineers unwind the chain backwards in 3 simple mental hops: Volts → How much did it stretch (strain ε)? → How hard is the metal pulling internally (stress σ = E·ε)? → Total force F.',
        analogy:
          'Like watching a bathroom spring scale needle move 2 cm: 2 cm tells you the stretch, stiffness tells you the force in Newtons.',
        takeaway: 'Using more active gauges in the bridge (Half or Full) cuts factor k from 4 down to 2 or 1 — giving 2× or 4× stronger signal!'
      },
      {
        t: 'backcalc',
        title: 'Wheatstone Bridge → Strain → Force',
        plainStory:
          'Divide measured voltage Vo by battery voltage Vex, Gauge Factor GF, and amplifier gain G, then multiply by k (4 for 1 active gauge, 2 for 2 gauges, 1 for 4 gauges) to get pure stretch ε. Multiply by stiffness E to get stress!',
        chain: ['Measured Vo', 'Undo Gain G & Vex', 'Apply Bridge k (4, 2, 1)', 'Stress σ = E·ε', 'Force F'],
        tex: [
          '\\varepsilon = \\frac{k \\cdot V_o}{GF \\cdot V_{\\text{ex}} \\cdot G} \\quad (k = 4\\text{ quarter},\\; 2\\text{ half},\\; 1\\text{ full})',
          'F_{\\text{axial}} = \\varepsilon E A, \\qquad F_{\\text{cantilever}} = \\frac{\\varepsilon E b h^2}{6L}'
        ],
        example: {
          given: { Bridge: 'Quarter (k=4)', Vo: '1.05 mV', Vex: '5.0 V', GF: '2.1', Gain: '1' },
          result: 'Stretch ε = 400 με (0.04%) → Stress on steel = 80.0 MPa',
          sanityCheck: 'Keep metal foil strain below ~2000 με (0.2%) so the metal does not bend permanently.'
        },
        widget: 'strain_bridge_sim'
      }
    ]
  },
  {
    id: '3.2.2-5',
    topic: '3.2.2',
    title: 'Choosing a Strain Gauge & Avoiding Traps',
    subtitle: 'Metal foil vs silicon vs 3-direction rosettes',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Normal metal foil gauges are tough, accurate, and ignore temperature well—but give tiny millivolts. Silicon crystal gauges scream 60× louder, but go haywire when temperature changes. And if you don’t know which direction a bridge beam is twisting, glue down a 3-way "rosette" pointing in three angles at once.',
        analogy:
          'A single gauge only hears push along one line—like looking through a keyhole. A 3-gauge rosette looks in 3 directions (0°, 45°, 90°) so geometry tells you the true strongest pull direction.',
        takeaway: 'Metal foil = steady & reliable (GF ≈ 2). Silicon = ultra-sensitive but temperature-fussy (GF ≈ 120).'
      },
      {
        t: 'compare',
        caption: 'Which Strain Gauge Should You Pick?',
        cols: ['Type', 'Sensitivity (GF)', 'Why Pick It', 'Catch / Trade-off'],
        rows: [
          ['Metal Foil (Constantan)', '~2.0 – 2.1', 'Linear, easy temperature matching', 'Tiny mV signal needs good amplifier'],
          ['Silicon Semiconductor', '100 – 150', '60× stronger signal for tiny flexes', 'Drifts wildly with temperature & non-linear'],
          ['3-Way Rosette (0°/45°/90°)', '~2.1 per grid', 'Finds unknown principal stress direction', 'Needs 3 separate bridge channels']
        ]
      },
      {
        t: 'callout',
        kind: 'exam',
        text: 'Exam points: Metal foil GF ≈ 2.0; long 2-wire cables add fake resistance (use 3-wire hookup!); too much excitation voltage Vex cooks the gauge on plastic parts (self-heating).'
      },
      { t: 'quizlink', quizId: 'quiz-3.2.2', label: 'Practice 3.2.2 Strain Gauge Quiz (5 Questions)' }
    ]
  },

  // ==================== 3.2.3 MULTI-AXIS FORCE + MOMENT ====================
  {
    id: '3.2.3-1',
    topic: '3.2.3',
    title: 'Measuring Push & Twist in All 3D Directions (6-DOF)',
    subtitle: 'How a robot wrist feels push, pull, sideways slip, and twisting all at once',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'A bathroom scale only measures straight down. But a robot hand tightening a bolt or an airplane wing in a wind tunnel gets pushed forward, sideways, upward, AND twisted around all 3 axes at the same time (6 components!). A 6-axis sensor puts 6 bridges inside one steel cross-wheel to feel all 6 at once.',
        analogy:
          'Close your eyes and hold a doorknob: your wrist instantly feels whether someone pushes the door toward you, pulls sideways, or twists the knob clockwise. A 6-axis F/T puck gives a robot that exact wrist sense.',
        takeaway: '6 Degrees of Freedom (6-DOF) = 3 straight forces (Fx, Fy, Fz) + 3 twisting moments (Mx, My, Mz).'
      },
      {
        t: 'figure',
        id: 'multi_axis_ft',
        caption: 'A spoked wheel of thin metal beams inside the puck flexes differently for each push or twist',
        labels: ['1: Robot Mount', '2: Spoke Beams', '3: 6 Bridges', '4: 6-Ch ADC', '5: Un-Mixer Matrix']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Central Tool Flange', role: 'Where you bolt the robot gripper or wind-tunnel airplane model' },
          { n: 2, name: 'Cross-Beam Flexures', role: 'Spokes of calibrated metal that bend slightly up/down or sideways depending on load' },
          { n: 3, name: 'Six Strain Bridges', role: 'Each spoke carries gauges measuring bending and twist, outputting voltages V1…V6' },
          { n: 4, name: '6-Channel Amplifier & ADC', role: 'Reads all 6 voltages at the exact same millisecond' },
          { n: 5, name: 'Matrix Un-Mixer [C]', role: 'Software untangles mixed voltages ("crosstalk") into pure Fx, Fy, Fz, Mx, My, Mz' }
        ]
      }
    ]
  },
  {
    id: '3.2.3-2',
    topic: '3.2.3',
    title: 'Untangling Coupled Signals (Calibration Matrix [C])',
    subtitle: 'Why pushing sideways accidentally nudges other channels — and how math cleans it up',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Because all 6 gauges sit on the same solid piece of metal, pushing straight sideways slightly twists nearby spokes too (called crosstalk). The factory tests known weights in every direction to build a 6×6 "un-mixing recipe" table [C] that cleanly separates push from twist.',
        analogy:
          'Like holding two microphones in one room: Mic 1 mostly picks up Voice A plus 15% of Voice B. Once you know the bleed percentages, simple subtraction recovers both clean voices!',
        takeaway: 'Multiply the 6 voltages by the factory [C] matrix to cancel mechanical crosstalk completely.'
      },
      {
        t: 'formula',
        title: 'Multi-Axis Un-Mixing & Lever Arm Moment',
        plainMeaning:
          'Multiplying the 6×6 calibration table [C] by the 6 raw voltages gives the 3 true forces and 3 torques. Pushing with force F at distance d off-center automatically creates twisting moment M = F × d.',
        tex: '\\begin{bmatrix} \\mathbf{F} \\\\ \\mathbf{M} \\end{bmatrix}_{6\\times 1} = [C]_{6\\times 6} \\{V\\}_{6\\times 1}, \\qquad M = F \\cdot d',
        vars: [
          { sym: '[C]', meaning: 'Factory 6×6 un-mixing table (calibration matrix)', unit: 'N/V, N·m/V' },
          { sym: '\\{V\\}', meaning: 'List of 6 measured bridge voltages', unit: 'V' },
          { sym: 'M = F\\cdot d', meaning: 'Twisting torque caused by pushing at lever distance d', unit: 'N·m' }
        ]
      },
      {
        t: 'backcalc',
        title: 'Simplified 2×2 Un-Mixing Example',
        plainStory:
          'Notice how C12 is negative (-25): when channel 2 feels a twist, it spills slightly into channel 1, so the negative off-diagonal number subtracts that spill right back out.',
        chain: ['Read V1, V2', 'Scale by Main Sensitivity', 'Subtract Crosstalk Bleed', 'Pure Fx and My'],
        tex: ['\\begin{bmatrix} F_x \\\\ M_y \\end{bmatrix} = \\begin{bmatrix} C_{11} & C_{12} \\\\ C_{21} & C_{22} \\end{bmatrix} \\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix}'],
        example: {
          given: { Matrix_C: '[[200, -25], [-4, 15]]', V1: '0.45 V', V2: '0.20 V' },
          result: 'Fx = 200(0.45) − 25(0.20) = 85.0 N; My = −4(0.45) + 15(0.20) = 1.20 N·m',
          sanityCheck: 'Off-diagonal entries (like −25 and −4) exist purely to cancel crosstalk from other directions.'
        },
        widget: 'multi_axis_solver'
      }
    ]
  },
  {
    id: '3.2.3-3',
    topic: '3.2.3',
    title: 'Where 6-Axis Sensors Are Used in Real Life',
    subtitle: 'Wind tunnels, assembly robots, and biomechanics labs',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Any time a machine interacts delicately with the real world — inserting fragile parts, flying an airplane model, or measuring how runners land on the ground — you need all 6 force and twist components.',
        analogy:
          'Think of plugging a USB cable in the dark: your fingers feel sideways resistance and twisting torque to guide it smoothly into the slot without snapping the port.',
        takeaway: 'Always hit "Zero / Tare" AFTER bolting on your gripper or plane model so its dead weight does not look like an external push.'
      },
      {
        t: 'application',
        title: 'Three Classic Engineering Jobs',
        items: [
          'Wind-tunnel sting balance: Fits inside a model jet to measure Lift, Drag, Side force, Pitch, Yaw, and Roll simultaneously.',
          'Robot wrist force control: Lets factory robots polish curved car doors or insert parts gently without jamming.',
          'Sports & rehab force plates: Floor tiles measuring 3D foot impact force and center of balance while running.'
        ]
      },
      {
        t: 'callout',
        kind: 'tip',
        text: 'Always zero (tare) all 6 channels after attaching the tool so the sensor ignores the gripper’s own gravity weight.'
      },
      { t: 'quizlink', quizId: 'quiz-3.2.3', label: 'Practice 3.2.3 Multi-Axis Quiz' }
    ]
  },

  // ==================== 3.2.4 TORQUE MEASUREMENT ====================
  {
    id: '3.2.4-1',
    topic: '3.2.4',
    title: 'How Do We Measure Twisting Force (Torque) on a Spinning Shaft?',
    subtitle: 'Why gauges sit at 45° and how signals jump off a spinning axle',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Measuring twist on a spinning car axle or wind turbine shaft has two puzzles: (1) twisting does not pull straight along the shaft — it pulls diagonally at 45°! (2) Wires attached to a spinning shaft would tangle and snap in one second, so power and data must jump across wirelessly.',
        analogy:
          'Grab a wet dish towel with two hands and wring it out: notice the diagonal wrinkles forming at 45°! One diagonal stretches tight (+45°), while the opposite diagonal wrinkles inward (−45°). Gluing strain gauges along those exact 45° lines catches pure twist!',
        takeaway: '45° diagonal gauges catch pure twist; wireless inductive rings or radio beams get the signal off the spinning shaft.'
      },
      {
        t: 'figure',
        id: 'torque_shaft',
        caption: 'Spinning shaft with ±45° gauges powered wirelessly by an inductive ring and read via RF',
        labels: ['1: Spinning Shaft', '2: ±45° Gauges', '3: Wireless Ring', '4: Receiver + RPM', '5: Torque & kW']
      },
      {
        t: 'compare',
        caption: 'Ways to Get Signals Off a Spinning Shaft',
        cols: ['Method', 'How Signal Jumps the Gap', 'Max Speed', 'Pros & Cons'],
        rows: [
          ['Slip-Ring Brushes', 'Metal brushes rub on spinning copper rings', '< 3,000 RPM', 'Cheap, but brushes wear out & add electrical crackle'],
          ['Rotary Transformer + RF', 'Wireless magnetic coil + tiny radio transmitter', '> 25,000 RPM', 'Zero touching parts, maintenance-free, modern standard'],
          ['Reaction Torque Sensor', 'Bolted to stationary motor casing (no spinning)', '0 RPM (static)', 'Measures equal-and-opposite housing twist; no wireless needed'],
          ['Optical / Magnetic Twist', 'Measures tiny twist angle between shaft ends', 'Very high speed', 'No stickers glued on shaft']
        ]
      }
    ]
  },
  {
    id: '3.2.4-2',
    topic: '3.2.4',
    title: 'Why 4 Gauges at ±45° Ignore Bending & Only Read Twist',
    subtitle: 'Step-by-step from engine twist to shaft horsepower',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'A car driveshaft bounces and bends while spinning. If your sensor read bending as torque, your dashboard would jump wildly over every pothole! Placing 4 gauges at +45° and −45° on opposite sides makes bending pull two arms equally so it cancels out cleanly — leaving ONLY pure torque.',
        analogy:
          'Just like a dummy gauge cancelled heat in a Wheatstone seesaw, symmetric ±45° gauges cancel sideways wobble and forward push automatically.',
        takeaway: 'Walk through the 5 stages below to see how twist becomes kilowatts.'
      },
      {
        t: 'figure',
        id: 'torque_shaft',
        caption: 'Step through the spinning shaft telemetry chain',
        labels: ['1: Shaft', '2: ±45°', '3: Wireless', '4: Stator', '5: Power']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Engine Twists Shaft', detail: 'Twisting torque T tries to shear the round steel bar, creating maximum diagonal pull along 45° spirals.', signal: 'τ (MPa)', highlightPart: 1 },
          { title: '±45° Gauges Stretch & Compress', detail: 'Two gauges along +45° stretch (+ε) while two along −45° squish (−ε), giving 4× bridge signal.', signal: 'γ = 2ε45', highlightPart: 2 },
          { title: 'Wireless Ring Sends Data', detail: 'Stationary coil beams power into the shaft wirelessly; digital radio beams the strain back out without touching.', signal: 'RF / Inductive', highlightPart: 3 },
          { title: 'Stationary Box Combines RPM', detail: 'Receiver outputs clean voltage Vo for torque AND counts optical teeth for shaft speed N (RPM).', signal: 'Vo + RPM', highlightPart: 4 },
          { title: 'Compute Torque & Power', detail: 'Computer combines torque T and speed N: Power = Torque × Speed (2πNT/60).', signal: 'N·m & kW', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.2.4-3',
    topic: '3.2.4',
    title: 'Calculating Shaft Torque & Power from Millivolts',
    subtitle: 'Why thicker shafts twist much less (diameter cubed d³!)',
    objective: ['O2'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Notice diameter is cubed (d³) in the torque formula! Doubling a shaft’s thickness makes it 8 times stiffer against twisting. And once you know torque T and spin speed N (RPM), multiplying them gives mechanical power (Watts or kW).',
        analogy:
          'Try twisting a thin drinking straw vs a broomstick twice as wide — the thicker rod resists twist dramatically more (d³). And power is simply how hard you twist × how fast you spin it.',
        takeaway: 'Torque needs stiffness + diameter³; Power needs Torque × Speed.'
      },
      {
        t: 'formula',
        title: 'Solid Round Shaft Twisting Laws',
        plainMeaning:
          'Twisting torque T creates shear stress τ at the outer surface (stronger on thinner shafts: 16T/πd³). That shear splits equally into +45° stretch and −45° compression.',
        tex: '\\tau = \\frac{16\\,T}{\\pi d^3}, \\qquad \\gamma = 2\\varepsilon_{45} = \\frac{\\tau}{G}, \\qquad G = \\frac{E}{2(1+\\nu)}',
        vars: [
          { sym: 'T', meaning: 'Twisting torque on the shaft', unit: 'N·m' },
          { sym: 'd', meaning: 'Shaft outer diameter (notice cubed power!)', unit: 'm' },
          { sym: 'G', meaning: 'Shear stiffness modulus of the shaft metal', unit: 'Pa' }
        ]
      },
      {
        t: 'backcalc',
        title: 'Torque & Mechanical Power',
        plainStory:
          'Undo excitation Vex, Gauge Factor GF, and gain to get the 45° stretch ε45 (all 4 gauges are active so k=1). Then plug ε45 and shaft diameter d into the torsion formula to recover torque T, and multiply by angular speed ω = 2πN/60 for kW.',
        chain: ['Measured Vo', 'Undo Vex, GF, Gain', 'Find 45° Strain ε45', 'Torque T', 'Power P = T·ω'],
        tex: [
          '\\varepsilon_{45} = \\frac{V_o}{GF \\cdot V_{\\text{ex}} \\cdot G_{\\text{amp}}}, \\qquad T = \\frac{\\varepsilon_{45}\\,E\\,\\pi d^3}{16(1+\\nu)}',
          'P = T\\,\\omega = \\frac{2\\pi N T}{60}'
        ],
        example: {
          given: { Vo: '4.0 mV', Vex: '5 V', GF: '2.0', d: '40 mm', E: '200 GPa', nu: '0.3', Speed: '1500 rpm' },
          result: 'ε45 = 400 με → Torque T = 773.3 N·m → Shaft Power P = 121.5 kW',
          sanityCheck: 'Check surface shear stress τ = 61.5 MPa — safely below steel yield (~250 MPa).'
        },
        widget: 'torque_power_calc'
      }
    ]
  },
  {
    id: '3.2.4-4',
    topic: '3.2.4',
    title: 'Dynamometers & Exam Takeaways',
    subtitle: 'How ±45° bridges reject bending and axial loads automatically',
    objective: ['O2'],
    blocks: [
      {
        t: 'callout',
        kind: 'exam',
        text: 'Why do torque sensors put two gauges at $+45^\\circ$ and two at $-45^\\circ$ in a full bridge? Because sideways bending or axial push/pull affects adjacent bridge arms equally and cancels out to zero — leaving only pure torsion!'
      },
      { t: 'quizlink', quizId: 'quiz-3.2.4', label: 'Practice 3.2.4 Torque Quiz' }
    ]
  }
];
