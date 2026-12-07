import { Slide } from '../types';

export const SLIDES_3_5: Slide[] = [
  {
    id: '3.5-1',
    topic: '3.5',
    title: 'Measuring Temperature Without Touching (IR Guns & Pyrometers)',
    subtitle: 'Reading the invisible infrared glow emitted by every warm object',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'How does a forehead thermometer or steel-furnace gun read temperature from across the room? Every single object warmer than absolute zero glows with electromagnetic waves! At room temperature that glow is invisible infrared (IR); above 700 °C it glows cherry red, then white-hot. An IR sensor focuses that glow onto a tiny heat-absorbing chip.',
        analogy:
          'Stand two feet away from a hot campfire or closed oven door — you feel heat on your face even though you are not touching it and wind is not blowing! An IR pyrometer has a lens that acts like your face, turning felt radiant heat into °C.',
        takeaway: 'Non-contact thermometers catch invisible IR light (8–14 μm), focus it onto a micro-thermopile, and convert brightness to °C.'
      },
      {
        t: 'figure',
        id: 'pyrometer_ir',
        caption: 'IR gun parts: warm surface emits glow → special lens focuses spot → filter blocks sunlight → thermopile turns heat into volts',
        labels: ['1: Hot Surface', '2: IR Lens', '3: 8–14 μm Filter', '4: Thermopile Chip', '5: Emissivity Math']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Warm Target Surface', role: 'Radiates invisible IR energy rapidly upward with temperature (T⁴!)' },
          { n: 2, name: 'IR Lens (ZnSe / Germanium)', role: 'Ordinary glass blocks IR, so special crystal lenses focus a cone spot defined by Distance:Spot (e.g. 12:1)' },
          { n: 3, name: 'Bandpass Filter (8–14 μm)', role: 'Lets room-to-warm IR pass cleanly through air while blocking stray sunlight and glass reflections' },
          { n: 4, name: 'Thermopile / Microbolometer', role: 'Absorbs focused IR beam, warming up slightly relative to the gun’s housing to output voltage V' },
          { n: 5, name: 'Emissivity & T^(1/4) Solver', role: 'Divides by surface dullness (emissivity ε) and takes the 4th root to display temperature' }
        ]
      }
    ]
  },
  {
    id: '3.5-2',
    topic: '3.5',
    title: 'Why Hot Metal Glows Red & Why T⁴ Explodes (Radiation Laws)',
    subtitle: 'Stefan–Boltzmann T⁴ brightness, Wien’s color shift, and disappearing-filament pyrometers',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Two simple rules govern glowing objects: (1) As something gets hotter, its glow color shifts toward shorter wavelengths — invisible IR → dull red → bright orange → white (Wien’s Law). (2) Total radiated power jumps with the FOURTH POWER of Kelvin temperature (T⁴): doubling Kelvin temperature shoots out 16× more heat energy!',
        analogy:
          'Watch an electric stove coil turn on: first you feel invisible IR heat, then it glows dark cherry red, then bright orange. An old optical pyrometer lets a worker look through a telescope with a glowing lightbulb filament inside and dial the knob until the filament matches the furnace glow and "disappears"!',
        takeaway: 'Color shift tells temperature (Wien’s Law); brightness jumps as T⁴ in Kelvin (Stefan–Boltzmann).'
      },
      {
        t: 'principle',
        text: 'Above ~700 °C, disappearing-filament optical pyrometers match a calibrated glowing tungsten wire at 0.65 μm red light until the wire blends invisibly into the furnace background. At lower temperatures (forehead, engines, circuit boards), IR thermopiles measure invisible 8–14 μm radiant heat.',
        law: 'Stefan–Boltzmann: E = ε · σ · T⁴ (T in Kelvin!) | Wien Peak: λ_max · T = 2898 μm·K'
      },
      {
        t: 'formula',
        title: 'Stefan–Boltzmann & Wien Color-Shift Laws',
        plainMeaning:
          'Radiated energy per m² jumps as T⁴ (in Kelvin!), scaled by surface dullness ε (1.0 for flat black soot, ~0.1 for shiny foil). Multiply peak glow wavelength (μm) × Kelvin temperature and it always equals ~2898!',
        tex: 'q = \\varepsilon \\sigma T^4, \\qquad \\lambda_{\\max} T = 2898\\;\\mu\\text{m}\\cdot\\text{K}, \\qquad V = k\\,\\varepsilon\\left(T_{\\text{obj}}^4 - T_{\\text{amb}}^4\\right)',
        vars: [
          { sym: '\\varepsilon', meaning: 'Emissivity (0 to 1): how well a surface radiates vs reflects (matte black ≈ 0.95, shiny foil ≈ 0.05)', unit: '—' },
          { sym: '\\sigma', meaning: 'Stefan–Boltzmann constant (5.6704×10⁻⁸)', unit: 'W/(m²·K⁴)' },
          { sym: '\\lambda_{\\max}', meaning: 'Brightest wavelength emitted (e.g., ~10 μm for human skin at 310 K!)', unit: 'μm' }
        ],
        assumptions: 'Temperatures T MUST be converted to Kelvin (K = °C + 273.15) BEFORE raising to the 4th power!'
      }
    ]
  },
  {
    id: '3.5-3',
    topic: '3.5',
    title: 'Why Shiny Metal Tricks IR Guns (Emissivity Error & 4th Root)',
    subtitle: 'Solving V → T_obj and preventing shiny-surface mistakes',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Why does pointing an IR gun at a shiny boiling steel pot tell you it’s only 40 °C? Because shiny polished metal is a terrible radiator (low emissivity ε = 0.1–0.2) and acts like a mirror reflecting the cool 25 °C kitchen ceiling instead! Stick a piece of matte black electrical tape on the pot (ε = 0.95), aim at the tape, and it reads 100 °C instantly.',
        analogy:
          'Shiny foil is like a mirror showing the room behind you; matte black paint wears no disguise and radiates its true inner temperature honestly.',
        takeaway: 'Shiny metal = low ε = reads way too cold unless you adjust ε or put matte tape on it!'
      },
      {
        t: 'backcalc',
        title: 'IR Thermopile → Target Temperature (Kelvin)',
        plainStory:
          'Because the sensor feels heat GAINED minus ambient gun temperature (T_amb⁴), working backwards means: divide voltage by (k·ε), add T_amb⁴ back in, and take the 4th root ^(1/4) to get true Kelvin!',
        chain: ['Read Voltage V', 'Divide by k·ε', 'Add Room Tamb⁴', 'Take 4th Root → K'],
        tex: [
          'T_{\\text{obj}} = \\left(\\frac{V}{k\\,\\varepsilon} + T_{\\text{amb}}^4\\right)^{1/4} \\quad [\\text{Kelvin}]',
          '\\text{Two-Color Ratio: } R = \\frac{V(\\lambda_1)}{V(\\lambda_2)} \\;\\Longrightarrow\\; \\text{cancels } \\varepsilon \\text{ for graybodies}'
        ],
        example: {
          given: { True_Furnace: '800 °C', Actual_Surface_eps: '0.85', Gun_Dial_eps: '0.95', Room: '27 °C' },
          result: 'Wrong dial setting tricks the gun into reading 769.8 °C (−30.2 °C too cold!)',
          sanityCheck: 'Make sure target is wider than the gun’s spot cone (D:S ratio) and always compute T⁴ in Kelvin!'
        },
        widget: 'pyrometer_emissivity'
      }
    ]
  },
  {
    id: '3.5-4',
    topic: '3.5',
    title: 'Thermal Cameras, Furnaces & Two-Color Ratio Trick',
    subtitle: 'Real-world applications and how two-color pyrometers ignore dust & emissivity',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Suppose dust or steam floats between your pyrometer and molten steel, dimming the glow by half. A normal single-color pyrometer thinks the steel cooled down! A "two-color ratio" pyrometer looks at TWO nearby colors (e.g., red and near-IR) and divides them: dust dims both equally, so the ratio stays rock steady!',
        analogy:
          'Putting on dark sunglasses makes a red traffic light dimmer, not greener — comparing the ratio of two colors ignores sunglasses, dust, and unknown emissivity!',
        takeaway: 'Ratio pyrometers divide two wavelengths so ε and partial dust blockage cancel out.'
      },
      {
        t: 'application',
        title: 'Where Non-Contact IR & Pyrometers Shine',
        items: [
          'Molten steel, glass & cement kilns (>1200 °C): probes would instantly melt, so optical / two-color pyrometers watch safely from meters away.',
          'Electrical panels & circuit boards: handheld IR thermal cameras spot loose, overheating breakers or overloaded microchips safely while live.',
          'Three traps to avoid: (1) Shiny unpainted aluminum/steel (low ε), (2) Shooting too far away so the spot spills onto the background wall (check D:S!), (3) Aiming through glass windows (glass blocks 8–14 μm IR!).'
        ]
      },
      {
        t: 'callout',
        kind: 'exam',
        text: 'Why use a two-color ratio pyrometer? Dividing radiant signals at two close wavelengths cancels unknown surface emissivity $\\varepsilon$ AND partial dust/smoke blockage!'
      },
      { t: 'quizlink', quizId: 'quiz-3.5', label: 'Practice 3.5 Pyrometry & IR Quiz' }
    ]
  }
];
