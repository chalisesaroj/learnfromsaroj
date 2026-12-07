import { Slide } from '../types';

export const SLIDES_3_1: Slide[] = [
  {
    id: '3.1-1',
    topic: '3.1',
    title: 'How a Sensor Turns Reality into Numbers',
    subtitle: 'From physical push, heat, or pressure to a clean number on your screen',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Computers cannot feel weight, heat, or wind — they only understand numbers. A measurement system works like a relay team: one part feels the real world, another turns that feeling into electricity, a booster makes the tiny electricity loud and clean, and a translator turns it into numbers.',
        analogy:
          'Think of hearing someone whisper from across a noisy room: your eardrum vibrates (sensor), your inner ear turns vibrations into nerve signals (transducer), your brain filters out background chatter and turns up the volume (conditioning), and you recognize the word (ADC/DAQ).',
        takeaway: 'Every digital sensor follows this 5-step chain: Feel → Convert to Voltage → Boost & Clean → Digitize.'
      },
      {
        t: 'figure',
        id: 'sensor_chain',
        caption: 'The 5-step relay from a real-world force or temperature to a computer number',
        labels: ['1: Real World', '2: Feeler (Sensor)', '3: Converter (Transducer)', '4: Booster & Filter', '5: Digitizer (ADC)']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Physical Input (Measurand)', role: 'The real thing you care about — weight, heat, wind speed, or fluid pressure' },
          { n: 2, name: 'Primary Sensor (The Feeler)', role: 'Reacts physically first: a metal beam bends, a diaphragm bulges, or metal expands' },
          { n: 3, name: 'Transducer (The Translator)', role: 'Turns that physical change into an electrical change (resistance, voltage, or charge)' },
          { n: 4, name: 'Signal Conditioning (Boost & Clean)', role: 'Raw signals are whisper-quiet (millivolts) and noisy; an amplifier boosts them and removes static' },
          { n: 5, name: 'ADC & DAQ (Number Maker)', role: 'Chops the smooth voltage into discrete digital steps (like 0 to 4095) so software can read it' }
        ]
      }
    ],
    notes: 'Every transducer contains a sensor, while pure mechanical sensors (like a mercury glass thermometer) stop at step 2 without needing electricity.'
  },
  {
    id: '3.1-2',
    topic: '3.1',
    title: 'Active vs Passive Sensors (How They Make Signals)',
    subtitle: 'Self-powered generators vs battery-powered modulators',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Sensors fall into two simple families: "Active" sensors generate their own tiny electricity just by being heated or squeezed. "Passive" sensors do not make electricity — instead, they act like a dimmer switch that needs an external battery to show a change.',
        analogy:
          'An active sensor is like a bicycle dynamo that lights a bulb when you pedal. A passive sensor is like a volume knob on a speaker — twisting the knob changes resistance, but nothing happens unless the speaker is plugged in.',
        takeaway: 'Active = creates voltage itself (no battery needed at the element). Passive = changes resistance/capacitance (needs excitation power).'
      },
      {
        t: 'principle',
        text: 'Active transducers convert energy directly from what they measure (a thermocouple turns heat into voltage; a piezo crystal turns squeezing into electric charge). Passive transducers only change an electrical property (resistance R, inductance L, or capacitance C), so an external power supply must push current through them to read a voltage.',
        law: 'Primary stage: Physical → Mechanical move | Secondary stage: Mechanical → Electrical signal'
      },
      {
        t: 'compare',
        caption: 'Everyday Guide to Sensing Principles',
        plainMeaning: 'Each row shows what physical trick the sensor uses and whether it needs its own power supply.',
        cols: ['How It Works (Trick)', 'What Changes Inside', 'Needs Power?', 'Common Example'],
        rows: [
          ['Stretching or heating changes wire resistance', 'Resistance (ΔR)', 'Yes (Passive)', 'Strain gauge (scales), RTD thermometer'],
          ['Moving plates change stored charge or coil field', 'Capacitance ΔC / Coil ΔM', 'Yes (AC Passive)', 'Phone screen touch, MEMS pressure sensor'],
          ['Squeezing crystal or heating two metals makes voltage', 'Charge Q or Voltage EMF', 'No (Active)', 'Vibration crystal, Oven thermocouple'],
          ['Light beams, magnets, or sound echoes', 'Light pulse / Echo time', 'Active or Passive', 'Car parking sonar, Speed wheel encoder']
        ]
      }
    ]
  },
  {
    id: '3.1-3',
    topic: '3.1',
    title: 'How Fast & How Strongly Does a Sensor React?',
    subtitle: 'Understanding sensitivity and response lag (time constant τ)',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Two things define any sensor: How big a voltage jump you get for a small real-world change (Sensitivity), and how long it takes to catch up when things change suddenly (Time Constant).',
        analogy:
          'Sensitivity is how far a car speedometer needle moves per 10 km/h. Time constant (τ) is like dipping a cold thermometer into boiling tea — it takes a few seconds to climb up and settle at 100 °C instead of jumping instantly.',
        takeaway: 'High sensitivity = easy to detect tiny changes. Small time constant τ = fast reaction to sudden changes.'
      },
      {
        t: 'formula',
        title: 'Sensitivity & Warm-Up / Catch-Up Curve',
        plainMeaning:
          'Sensitivity (S) is simply "how many volts change per 1 unit of input". The exponential curve says a sensor reaches 63.2% of a sudden jump after 1 time constant τ, and ~99% after 5τ.',
        tex: 'S = \\frac{dV_{\\text{out}}}{dx}, \\qquad y(t) = y_\\infty\\left(1 - e^{-t/\\tau}\\right)',
        vars: [
          { sym: 'S', meaning: 'Sensitivity: voltage jump per 1 unit of real-world change', unit: 'V / unit' },
          { sym: 'y_\\infty', meaning: 'Final settled reading after waiting long enough', unit: 'unit' },
          { sym: '\\tau', meaning: 'Time constant: time to climb 63.2% of the way to final value', unit: 's' }
        ],
        assumptions: 'Assumes sensor behaves linearly across its working range (check drift & hysteresis).'
      },
      {
        t: 'widget',
        id: 'pick_sensor',
        title: 'Try It: Pick the Right Sensor for a Job'
      }
    ]
  },
  {
    id: '3.1-4',
    topic: '3.1',
    title: 'How Computers Convert Raw Counts Back to Units',
    subtitle: 'Decoding an ADC number (0–4095) back into °C, kg, or bar',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Inside a microcontroller, a sensor reading arrives just as a plain integer like "2048". To display "100 °C" or "50 kg", software simply runs the sensor chain in reverse: integer → voltage → subtract idle zero voltage → divide by sensitivity.',
        analogy:
          'Imagine reading a ruler marked only in millimeters (2048 ticks), knowing each tick is 0.00122 V, the sensor starts at 0.5 V when empty, and rises 0.02 V per kg. Two lines of arithmetic turn "2048" back into "100 kg".',
        takeaway: 'Count → Volts → Subtract Zero Offset → Divide by Sensitivity = Real Physical Value.'
      },
      {
        t: 'backcalc',
        title: 'Linear Sensor & N-Bit ADC',
        plainStory:
          'The chip turns voltage into a count out of 2^N − 1 (like 4095 for 12 bits). Working backwards: multiply count by Vref/(2^N−1) to get volts, subtract the resting offset V0, and divide by how many volts each unit produces.',
        chain: ['ADC Count', 'Convert to Volts', 'Subtract Resting Offset', 'Divide by Sensitivity S'],
        tex: [
          'V_{\\text{out}} = \\frac{\\text{code} \\cdot V_{\\text{ref}}}{2^N - 1}, \\qquad \\text{LSB} = \\frac{V_{\\text{ref}}}{2^N}',
          'x = \\frac{V_{\\text{out}} - V_0}{S}'
        ],
        example: {
          given: { code: '2048 (12-bit)', Vref: '5.0 V', V0: '0.5 V', S: '0.02 V/unit' },
          result: 'Vout = 2.5006 V → Real value x = 100.03 units',
          sanityCheck: 'If Vout hits 0 V or 5 V (the rails), a wire is broken or the sensor is overloaded!'
        },
        widget: 'generic_backcalc'
      }
    ]
  },
  {
    id: '3.1-5',
    topic: '3.1',
    title: 'Accuracy vs Precision & Everyday Sensor Limits',
    subtitle: 'Why a tight cluster of readings can still be wrong',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Buying a sensor means knowing the difference between hitting the bullseye (Accuracy) and hitting the exact same spot repeatedly even if off-center (Precision).',
        analogy:
          'Imagine throwing darts: if all 5 darts land tight together in the top-left corner, you are precise (repeatable) but NOT accurate. If they scatter loosely around the center, you are accurate on average but imprecise. Good sensors need both.',
        takeaway: 'Precision without accuracy can be fixed by calibration; random scatter (imprecision) cannot.'
      },
      {
        t: 'application',
        title: 'Must-Know Static Terms in Plain Language',
        items: [
          'Accuracy vs Precision: Accuracy = closeness to the true value; Precision = repeatability when you measure the same thing 10 times.',
          'Resolution vs Threshold: Resolution = smallest step change the meter can notice mid-scale; Threshold = minimum nudge needed to wake it up from zero.',
          'Linearity Error (%FS): How much the sensor curve bows away from an ideal straight line across its full range.',
          'Span & Drift: Span = full measurement range (Max − Min); Drift = slow creeping error over hours or temperature changes.'
        ]
      },
      {
        t: 'callout',
        kind: 'exam',
        text: 'Exam favorites: Accuracy vs precision (bullseye analogy), active vs passive transducers, and smallest ADC step $\\text{LSB} = V_{\\text{ref}}/2^N$.'
      },
      { t: 'quizlink', quizId: 'quiz-3.1', label: 'Test Yourself: 3.1 Quiz (5 Questions)' }
    ]
  }
];
