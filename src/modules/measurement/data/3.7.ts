import { Slide } from '../types';

export const SLIDES_3_7: Slide[] = [
  {
    id: '3.7-1',
    topic: '3.7',
    title: 'How Machines Feel Shaking (Vibration & Accelerometers)',
    subtitle: 'A tiny weight squishing a spark-making crystal inside a metal thimble',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'How do engineers hear a factory motor bearing starting to fail weeks before it seizes up? They bolt a metal thimble called a piezoelectric accelerometer onto the motor. Inside sits a tiny heavy metal block pressing against a quartz crystal: every time the motor vibrates, the heavy block lags behind by inertia and squeezes the crystal — making a tiny electric signal matching every rattle!',
        analogy:
          'Think of sitting in a car when the driver slams the gas pedal: your body lags behind and presses hard into the seat cushion! Inside an accelerometer, the "heavy mass" is the passenger, and the "piezo crystal" is the seat cushion generating voltage every time you press into it.',
        takeaway: 'Shaking base → Inertial mass squeezes crystal (F = m·a) → Electric voltage matches vibration!'
      },
      {
        t: 'figure',
        id: 'piezo_accelerometer',
        caption: 'Cutaway of a piezoelectric accelerometer: base shakes → heavy mass lags and squeezes crystal → internal chip sends clean mV/g to FFT',
        labels: ['1: Mounting Base', '2: Tightening Stud', '3: Piezo Crystal', '4: Heavy Mass m', '5: IEPE Amp + FFT']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Rigid Mounting Base', role: 'Bolts tightly onto the vibrating machine frame so it shakes identically with the housing' },
          { n: 2, name: 'Preload Stud / Bolt', role: 'Squeezes the crystal slightly ahead of time so pulling UP still registers as relaxing compression' },
          { n: 3, name: 'Piezoelectric Crystal (d33)', role: 'Special quartz/ceramic crystal that creates electric charge whenever squeezed' },
          { n: 4, name: 'Seismic Mass m', role: 'Tiny tungsten/steel weight whose inertia pushes F = m·a(t) against the crystal during acceleration' },
          { n: 5, name: 'Built-in IEPE Amp & FFT', role: 'Micro-amplifier inside the sensor outputs clean "100 mV per g" so software can split shakes into frequencies (FFT)' }
        ]
      }
    ]
  },
  {
    id: '3.7-2',
    topic: '3.7',
    title: 'Accelerometer vs Vibrometer & Reading Fault Peaks (FFT)',
    subtitle: 'Why stiff springs measure acceleration (r << 1) while soft springs measure movement (r >> 1)',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Every spring-and-weight vibrates naturally at one resonant pitch ω_n. Watch what happens below vs above that pitch: (1) If the crystal spring is super stiff (r = ω/ω_n << 1), the weight barely lags — that lag measures ACCELERATION (an accelerometer). (2) If the spring is ultra-floppy (r >> 1), the heavy weight hovers almost still in space while the case shakes around it — measuring DISPLACEMENT directly (a seismometer/vibrometer)!',
        analogy:
          'Hold a heavy bowling ball from a super soft bungee cord (r >> 1) and shake your hand rapidly: the bowling ball hovers steady in mid-air while your hand moves up and down around it! That’s how earthquake seismometers work.',
        takeaway: 'Stiff crystal (f << fn) = Accelerometer (measures g). Soft spring (f >> fn) = Vibrometer (measures mm shake).'
      },
      {
        t: 'figure',
        id: 'piezo_accelerometer',
        caption: 'Step through how mechanical vibration turns into a diagnostic frequency graph',
        labels: ['1: Base Shakes', '2: Preload', '3: Crystal Charge', '4: Mass F=ma', '5: FFT Graph']
      },
      {
        t: 'sequence',
        steps: [
          { title: 'Machine Frame Vibrates', detail: 'Imbalance or worn bearing shakes the motor casing up and down at frequency f (Hz).', signal: 'y(t), a(t)', highlightPart: 1 },
          { title: 'Weight Lags & Pushes', detail: 'Inertial seismic mass resists sudden motion, pressing force F = m·a(t) onto the crystal.', signal: 'F = m·a(t)', highlightPart: 4 },
          { title: 'Crystal Produces Charge', detail: 'Squeezed quartz generates electric charge proportional to acceleration g.', signal: 'q = d33·m·a', highlightPart: 3 },
          { title: 'Chip Converts to mV/g', detail: 'Tiny internal amplifier turns fragile charge into sturdy voltage (e.g., 100 mV for every 1 g of shake).', signal: 'V = S·a', highlightPart: 5 },
          { title: 'FFT Spots Broken Part', detail: 'Fast Fourier Transform splits messy squiggles into a neat bar graph: 1× RPM spike = unbalanced fan; high-Hz spike = cracked bearing!', signal: 'FFT Spectrum', highlightPart: 5 }
        ]
      }
    ]
  },
  {
    id: '3.7-3',
    topic: '3.7',
    title: 'Vibration Math: Turning Volts into Acceleration, Velocity & Shake Distance',
    subtitle: 'Interactive transmissibility curve + sinusoidal conversion calculator',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Notice how convenient sine-wave vibration is: once you measure acceleration (a) and frequency (f Hz, where ω = 2πf), you don’t need three separate sensors! Dividing acceleration by ω gives vibration SPEED (mm/s), and dividing by ω² gives how many millimeters it actually moves back and forth!',
        analogy:
          'Think of shaking your hand 1 cm back and forth: shaking slowly once per second feels gentle (low g), whereas shaking that same 1 cm at 50 times per second blurs your hand with huge acceleration!',
        takeaway: 'Keep operating frequency below 20% of the sensor’s own resonance (f < 0.2·fn) so the sensor stays flat and honest!'
      },
      {
        t: 'formula',
        title: 'Seismic Spring-Mass Response & Digital Sampling Rule',
        plainMeaning:
          'Natural frequency fn = √(k/m)/2π is where the sensor rings wildly like a bell. Keep frequency ratio r = ω/ωn below 0.2 for flat accelerometer readings, and sample faster than twice the highest shake frequency (Nyquist: fs > 2·fmax)!',
        tex: '\\omega_n = \\sqrt{\\frac{k}{m}}, \\qquad \\frac{Z}{Y} = \\frac{r^2}{\\sqrt{(1-r^2)^2 + (2\\zeta r)^2}} \\;\\left(r = \\frac{\\omega}{\\omega_n}\\right)',
        vars: [
          { sym: 'r \\ll 1', meaning: 'Flat accelerometer zone (< 0.2·fn; piezo sensors resonate near 25 kHz!)', unit: '—' },
          { sym: 'r \\gg 1', meaning: 'Vibrometer zone (mass stays still, Z ≈ Y directly)', unit: '—' },
          { sym: 'f_s > 2 f_{\\max}', meaning: 'Sample more than 2× faster than top shake frequency or fake slow ghosts appear (aliasing)', unit: 'Hz' }
        ]
      },
      {
        t: 'backcalc',
        title: 'Accelerometer mV → g → Velocity (mm/s) & Displacement (μm)',
        plainStory:
          'Divide sensor millivolts by datasheet sensitivity (e.g. 100 mV/g) to get acceleration in g’s, multiply by 9.81 for m/s², then divide by ω = 2πf once for velocity and twice (ω²) for physical travel distance!',
        chain: ['Measure mV', 'Divide S (mV/g)', 'Multiply 9.81 m/s²', 'Divide ω (vel) & ω² (disp)'],
        tex: [
          'a_{(g)} = \\frac{V_{\\text{out}}}{S}, \\qquad a = 9.81\\,a_{(g)}, \\qquad v = \\frac{a}{\\omega}, \\qquad x = \\frac{a}{\\omega^2}, \\qquad \\omega = 2\\pi f'
        ],
        example: {
          given: { Vout: '250 mV', Sensitivity: '100 mV/g', Frequency: '50 Hz' },
          result: 'a = 2.50 g (24.53 m/s²) → Speed = 78.07 mm/s → Travel = 248.5 μm (0.25 mm)',
          sanityCheck: 'Ensure shake frequency (50 Hz) is way below 0.2× natural frequency (e.g. < 5,000 Hz).'
        },
        widget: 'vibration_analyzer'
      }
    ]
  },
  {
    id: '3.7-4',
    topic: '3.7',
    title: 'Condition Monitoring & Piezo vs Phone (MEMS) Sensors',
    subtitle: 'Why a piezo sensor cannot measure steady tilt — while your phone screen rotation can',
    objective: ['O5'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'If you tilt a smartphone sideways, the screen rotates because its MEMS capacitive accelerometer senses steady 1 g Earth gravity (0 Hz!). Bolt an industrial piezo crystal accelerometer sideways and NOTHING stays at the output: piezo crystals only make voltage while forces are CHANGING — steady static charge leaks away in seconds!',
        analogy:
          'A piezo crystal is like clapping your hands — it only makes a sound when motion changes, not if you just hold your hands pressed together. A MEMS capacitor is like a spring balance — it stays deflected as long as gravity pulls!',
        takeaway: 'Piezo = unbeatable for fast machine vibration (1 Hz–15 kHz), blind to 0 Hz tilt. MEMS capacitive = detects steady 0 Hz gravity & tilt.'
      },
      {
        t: 'application',
        title: 'How Engineers Catch Machine Trouble Early',
        items: [
          'Unbalance (1× RPM peak): Like a muddy washing machine drum — shaking matches shaft spin speed once per turn.',
          'Misalignment (2× RPM peak): Bent coupling hits twice per shaft turn.',
          'Cracked bearing balls: Create tiny high-frequency clicking harmonics long before smoke or loud grinding starts!',
          'Other vibration sensors: Laser Doppler Vibrometer shoots a non-contact laser at hot/fragile parts; eddy-current proximity probes watch oil-film shaft wobble inside turbines.'
        ]
      },
      {
        t: 'callout',
        kind: 'exam',
        text: 'Classic exam question: Why can’t a piezoelectric accelerometer measure steady 0 Hz DC acceleration or static tilt? Because static electric charge leaks off through the amplifier input resistance! Use a MEMS capacitive accelerometer for 0 Hz gravity/tilt.'
      },
      { t: 'quizlink', quizId: 'quiz-3.7', label: 'Practice 3.7 Vibration Quiz' }
    ]
  }
];
