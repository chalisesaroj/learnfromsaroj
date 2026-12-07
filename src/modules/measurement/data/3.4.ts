import { Slide } from '../types';

export const SLIDES_3_4: Slide[] = [
  {
    id: '3.4-1',
    topic: '3.4',
    title: 'How Do Electronic Thermometers Work? (RTD, Thermistor, Thermocouple)',
    subtitle: 'Three different tricks to turn heat into an electrical reading',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Unlike an old mercury tube that just expands glass-level upward, electronics measure temperature in two main ways: (1) RTD & Thermistor measure how much a wire/ceramic fights electricity when warmed up. (2) A Thermocouple twists two DIFFERENT metal wires together — heating that twist creates its own tiny voltage!',
        analogy:
          'An RTD is like a narrow corridor filled with jostling dancers: turn up the heat and atoms jiggle faster, making it harder for electrons to squeeze through (resistance rises). A Thermocouple is like two different runners pushing off a heated starting block at different speeds — creating a tiny voltage push between them!',
        takeaway: 'RTD = ultra-accurate platinum wire (needs 3 wires to cancel cable error). Thermocouple = welded wire tip for blazing-hot ovens (needs Cold-Junction correction).'
      },
      {
        t: 'figure',
        id: 'thermal_sensors',
        caption: 'Top: Pt100 RTD using 3 wires so long cables cancel out; Bottom: Thermocouple welded tip + room-temp CJC block',
        labels: ['1: Pt100 Probe', '2: 3-Wire Cable', '3: Bridge/ADC', '4: Hot Weld Tip', '5: Room CJC Sensor']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Pt100 Platinum Wire', role: 'Pure platinum coil that reads 100.0 Ω at freezing (0 °C) and rises smoothly by ~0.385 Ω per °C' },
          { n: 2, name: '3 Matched Cable Wires', role: 'Long extension wires ALSO heat up! Adding a 3rd wire puts equal wire resistance on opposite bridge sides so it cancels out' },
          { n: 3, name: 'Low-Current Bridge & ADC', role: 'Pushes ≤ 1 mA through the probe (too much current would warm up the thermometer itself!)' },
          { n: 4, name: 'Thermocouple Hot Bead', role: 'Simply two different alloy wires (like Type K Chromel + Alumel) welded into a rugged bead that survives 1200 °C' },
          { n: 5, name: 'Room-Temp CJC Block', role: 'A thermocouple only measures the DIFFERENCE between tip and plug; this chip measures plug temperature to add back' }
        ]
      }
    ]
  },
  {
    id: '3.4-2',
    topic: '3.4',
    title: 'Why RTDs Need 3 Wires & Thermocouples Need CJC',
    subtitle: 'Step-by-step trace of how clever wiring removes big hidden errors',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Beginners always ask: "Why not just plug a 2-wire RTD or a bare thermocouple straight into a voltmeter?" Because (1) a 2-wire RTD adds the long cable’s resistance (making the oven look 15 °C hotter than it is!), and (2) a thermocouple ONLY tells you "tip minus room temperature", so without CJC your reading drifts whenever the room AC turns on!',
        analogy:
          'Measuring with a thermocouple without CJC is like standing on a moving elevator to measure your height from the ceiling — unless someone tells you what floor the elevator is on (T_ref), you cannot know your height above the street!',
        takeaway: '3-wire balance cancels cable length error; CJC adds back the terminal block’s ambient temperature.'
      },
      {
        t: 'figure',
        id: 'thermal_sensors',
        caption: 'Step through RTD cable cancellation and Thermocouple CJC correction',
        labels: ['1: Probe', '2: 3-Wire', '3: ADC', '4: Hot Bead', '5: CJC']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Probe Warms Up', detail: 'Sensor metal heats toward process temperature following an exponential warm-up curve (time constant τ).', signal: 'T_probe → T_proc', highlightPart: 1 },
          { title: '3rd Wire Cancels Cable', detail: 'In an RTD bridge, wire RL1 sits in the left arm and wire RL2 sits in the right arm — equal cable resistance cancels cleanly!', signal: 'RL1 − RL2 = 0', highlightPart: 2 },
          { title: 'Seebeck Voltage Forms', detail: 'Heating the welded thermocouple bead generates ~41 microvolts for every °C difference between tip and plug.', signal: '41 μV/°C (K)', highlightPart: 4 },
          { title: 'CJC Measures Plug Temp', detail: 'A small thermometer inside the plug measures terminal temperature T_ref; firmware adds its matching millivolts.', signal: 'E_total = V/G + E_cj', highlightPart: 5 },
          { title: 'Lookup Curve → True °C', detail: 'Microcontroller converts final resistance or total millivolts via factory curves to display exact °C.', signal: 'T (°C)', highlightPart: 3 }
        ]
      }
    ]
  },
  {
    id: '3.4-3',
    topic: '3.4',
    title: 'RTD, Thermistor & Thermocouple Math (Explained Simply)',
    subtitle: 'Gentle curve (RTD) vs steep exponential curve (NTC Thermistor) vs Seebeck line',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'RTD resistance creeps up gently and straight like a ramp. An NTC Thermistor drops steeply like a ski slope (huge change for small fever/battery temperatures, great sensitivity!). A Thermocouple puts out tiny microvolts proportional to ΔT = T_hot − T_room.',
        analogy:
          'RTD = steady gentle ramp (accurate from −200 to +650 °C). NTC Thermistor = dramatic curve (notices 0.01 °C body fever changes easily, but stops around 150 °C).',
        takeaway: 'Always use Kelvin (K = °C + 273.15) inside thermistor Beta formulas!'
      },
      {
        t: 'formula',
        title: 'Pt100 RTD & NTC Thermistor Models',
        plainMeaning:
          'For Pt100, resistance starts at 100 Ω at 0 °C and climbs linearly with A·T (plus tiny curve correction B·T²). For an NTC thermistor, resistance drops exponentially as temperature rises (note Kelvin T!).',
        tex: 'R_T = R_0(1 + A T + B T^2), \\qquad \\frac{1}{T} = \\frac{1}{T_0} + \\frac{1}{\\beta}\\ln\\!\\left(\\frac{R}{R_0}\\right) \\;\\Big(\\text{or } a + b\\ln R + c(\\ln R)^3\\Big)',
        vars: [
          { sym: 'A, B', meaning: 'Pt100 constants: climbs ~0.385 Ω/°C (A = 3.9083×10⁻³)', unit: '°C⁻¹, °C⁻²' },
          { sym: '\\beta', meaning: 'Thermistor steepness (~3950 K); T MUST be in Kelvin!', unit: 'K' },
          { sym: 'E', meaning: 'Thermocouple voltage = sensitivity S × (T_hot − T_room)', unit: 'V' }
        ]
      },
      {
        t: 'callout',
        kind: 'warn',
        text: 'Thermocouples ONLY measure temperature DIFFERENCE. Forgetting Cold Junction Compensation (CJC) makes your oven read wrong by the exact room temperature (e.g., 25 °C off)!'
      }
    ]
  },
  {
    id: '3.4-4',
    topic: '3.4',
    title: 'Working Backwards: Millivolts → Temperature (°C)',
    subtitle: 'Decoding divider voltage (RTD/NTC) and microvolts + CJC (Thermocouple)',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'A computer cannot measure resistance (Ohms) directly — it only measures voltage! So for RTDs and thermistors, we wire a known resistor R_ref in series as a voltage divider, solve for R from the measured voltage, and plug R into the temperature equation.',
        analogy:
          'For a thermocouple, it’s even simpler: divide measured mV by 0.0412 mV/°C to get "how many degrees hotter than the room", then ADD room temperature T_ref!',
        takeaway: 'Thermocouple °C = (Measured mV ÷ Seebeck S) + Room Temp T_ref.'
      },
      {
        t: 'backcalc',
        title: 'RTD / Thermistor / Thermocouple → °C',
        plainStory:
          'First find the raw probe voltage (removing amplifier gain G). For resistive sensors, invert the divider to get Ohms R, then °C. For thermocouples, divide by ~41.2 μV/°C and add room plug temperature T_ref.',
        chain: ['Measure Vo', 'Undo Amp Gain / Divider', 'Add Room CJC (if TC)', 'Inverse Curve → °C'],
        tex: [
          'R = \\frac{R_{\\text{ref}} V_o}{V_s - V_o}, \\qquad T_{\\text{RTD}} = \\frac{-A + \\sqrt{A^2 - 4B(1 - R/R_0)}}{2B}',
          'E_{\\text{total}} = \\frac{V_{\\text{meas}}}{G} + E_{\\text{cj}}(T_{\\text{ref}}), \\qquad T_{\\text{hot}} \\approx \\frac{V_{\\text{meas}}/G}{S} + T_{\\text{ref}}'
        ],
        example: {
          given: { Sensor: 'Type K (41.2 μV/°C)', Vmeas: '16.48 mV', Room_Tref: '24.0 °C', Gain: '1' },
          result: 'Temp rise ΔT = 16.48 mV ÷ 0.0412 mV/°C = 400.0 °C → True Hot Tip = 400 + 24 = 424.0 °C',
          sanityCheck: 'Keep RTD current ≤ 1 mA so electrical power does not self-heat the tip.'
        },
        widget: 'thermal_backcalc'
      }
    ]
  },
  {
    id: '3.4-5',
    topic: '3.4',
    title: 'Which Thermometer Should I Use? (Quick Comparison)',
    subtitle: 'Glass/bimetallic vs RTD vs thermistor vs thermocouple',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Need cheap fast human body/battery sensing near room temp? NTC Thermistor. Need rock-solid lab accuracy up to 650 °C? Pt100 RTD. Need to stick a probe inside a 1200 °C jet exhaust or kiln? Thermocouple!',
        analogy:
          'Think of tools in a kitchen: thermistor = quick digital meat thermometer; Pt100 = precision candy-making lab probe; thermocouple = rugged probe tossed straight into the pizza oven fire.',
        takeaway: 'Match the sensor to temperature range, speed, and budget.'
      },
      {
        t: 'compare',
        caption: 'Contact Temperature Sensors Side-by-Side',
        cols: ['Sensor', 'Safe Range (°C)', 'Accuracy', 'Speed', 'Linearity / Price'],
        rows: [
          ['Glass / Bimetallic Dial', '-50 to +400', '±0.5 – 2 °C', 'Slow', 'Linear / Very Cheap (no output wire)'],
          ['Pt100 RTD (Platinum)', '-200 to +650', '±0.05 °C (Best!)', 'Medium', 'Very Linear / Medium Cost'],
          ['NTC Thermistor', '-50 to +150', '±0.1 °C', 'Fast', 'Very Curved / Very Cheap'],
          ['Thermocouple (K / J / S)', '-200 to +1700!', '±1 – 2 °C', 'Very Fast', 'Moderate / Cheap & Tough']
        ]
      },
      { t: 'quizlink', quizId: 'quiz-3.4', label: 'Practice 3.4 Thermal Measurement Quiz' }
    ]
  }
];
