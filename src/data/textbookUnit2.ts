/**
 * Unit II: Digital Signal Processing (10 hrs)
 * Course: MEC 232 — Instrumentation & Measurement (BE Mechanical, IOE Pulchowk)
 * Author: Er. Saroj Chalise
 *
 * Student-Focussed Textbook Chapter:
 * - Short, clear paragraphs written in plain English (every symbol defined on first use)
 * - Intuition -> Formula -> Worked Example -> Mechanical Engineering Application
 * - Boxed callouts: Key idea, Worked example, Common mistake, Try it yourself
 * - Summary table at the end of each section (2.1 - 2.9)
 * - Closing Formula Sheet, 8 Practice Questions with Final Answers, and Resources Table
 */

export interface Unit2CalloutTryIt {
  prompt: string;
  interactiveDemo?: 'sampling' | 'quantization' | 'fft';
  linkText?: string;
  linkUrl?: string;
}

export interface Unit2WorkedExample {
  title: string;
  problem: string;
  steps: { label: string; detail: string; math?: string }[];
  finalAnswer: string;
  mechanicalNote?: string;
}

export interface Unit2EquationItem {
  label: string;
  tex: string;
  meaning: string;
  symbols: { symbol: string; name: string; unit: string }[];
}

export interface Unit2SummaryTable {
  headers: string[];
  rows: string[][];
}

export interface Unit2TextbookSection {
  number: string;
  title: string;
  hours: string;
  whyItMatters: string;
  paragraphs: string[];
  equations: Unit2EquationItem[];
  figureRef?: string;
  figureCaption?: string;
  keyIdea: string;
  workedExamples: Unit2WorkedExample[];
  commonMistake?: {
    title: string;
    explanation: string;
  };
  tryItYourself: Unit2CalloutTryIt;
  resourceLinks?: string[];
  summaryTable: Unit2SummaryTable;
}

export interface Unit2PracticeQuestion {
  number: number;
  section: string;
  question: string;
  finalAnswer: string;
}

export interface Unit2FormulaSheetRow {
  section: string;
  topic: string;
  tex: string;
  notes: string;
}

export interface Unit2ResourceRow {
  resource: string;
  useItFor: string;
  sections: string;
}

export const TEXTBOOK_UNIT2_CHAPTER: {
  unitNumber: string;
  code: string;
  title: string;
  hours: string;
  author: string;
  department: string;
  overview: string;
  learningOutcomes: string[];
  sections: Unit2TextbookSection[];
  formulaSheet: Unit2FormulaSheetRow[];
  practiceQuestions: Unit2PracticeQuestion[];
  resources: Unit2ResourceRow[];
} = {
  unitNumber: 'Unit II',
  code: 'MEC 232 (Unit II)',
  title: 'Digital Signal Processing',
  hours: '10 Hours',
  author: 'Er. Saroj Chalise',
  department: 'Department of Mechanical & Instrumentation Studies · IOE Pulchowk',
  overview:
    'Modern mechanical instruments convert physical phenomena—vibration, strain, torque, temperature, and acoustic pressure—into digital numbers so computers can filter noise, detect faults, and display clear engineering plots. This chapter walks step by step through the entire Digital Signal Processing (DSP) chain without assuming prior DSP specialization.',
  learningOutcomes: [
    'Familiarize with common types of engineering signals.',
    'Acquire and characterize digital signals for measurement systems.',
    'Apply signal conditioning to prepare signals for processing.',
    'Use signal processing techniques including Fourier and inverse transforms.',
    'Present and interpret processed data accurately.'
  ],

  sections: [
    // =========================================================================
    // 2.1 TYPES OF SIGNALS (1.0 hr)
    // =========================================================================
    {
      number: '2.1',
      title: 'Types of Signals',
      hours: '1.0 Hour',
      whyItMatters:
        'A thermocouple voltage drifting over minutes, a gearbox shaft vibrating 50 times per second, and turbulent pump hiss all behave differently. Before selecting a sampling rate or digital filter, engineers classify a signal by time, amplitude, repetition, predictability, and energy.',
      paragraphs: [
        'A **signal** is any physical quantity that carries information as it varies with time—such as strain gauge voltage on a bridge truss or accelerometer voltage on a compressor casing. An **analog (continuous-time) signal** $x(t)$ exists at every instant of time $t$ with smooth, unrounded values.',
        'Computers cannot store infinite decimals or infinite instants of time. A **discrete-time signal** $x(nT_s)$ holds measurements taken every sampling interval $T_s$ (seconds), while a **digital signal** $x[n]$ goes one step further by rounding each amplitude to one of $2^N$ discrete binary levels.',
        'Signals also differ in predictability and repetition. **Deterministic signals** follow an exact formula (like $50\\text{ Hz}$ motor shaft rotation), whereas **random signals** (like flow turbulence) require statistical descriptions. **Periodic signals** repeat every fundamental period $T_0$, while **aperiodic (transient) signals** (like a drop-hammer strike) die away without repeating.',
        'Finally, any signal splits uniquely into a symmetric **even part** $x_e(t)$ and an antisymmetric **odd part** $x_o(t)$. Short impact events carry finite total energy $E$ and zero average power $P$ (**energy signals**), whereas continuously running machines carry infinite energy over all time but finite average power (**power signals**).'
      ],
      equations: [
        {
          label: 'Eq. 2.1 — Even / Odd Split',
          tex: 'x_e(t) = \\frac{x(t) + x(-t)}{2}, \\qquad x_o(t) = \\frac{x(t) - x(-t)}{2}',
          meaning: 'Every real signal equals the sum of its cosine-like even part and sine-like odd part.',
          symbols: [
            { symbol: 'x(t)', name: 'Continuous-time signal amplitude', unit: 'V' },
            { symbol: 'x_e(t)', name: 'Even component (x_e(-t) = x_e(t))', unit: 'V' },
            { symbol: 'x_o(t)', name: 'Odd component (x_o(-t) = -x_o(t))', unit: 'V' }
          ]
        },
        {
          label: 'Eq. 2.2 — Energy & Average Power',
          tex: 'E = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt, \\qquad P = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |x(t)|^2\\,dt',
          meaning: 'Energy signals have 0 < E < ∞ (P = 0); Power signals have 0 < P < ∞ (E = ∞).',
          symbols: [
            { symbol: 'E', name: 'Normalized Total Energy', unit: 'V²·s' },
            { symbol: 'P', name: 'Average Normalized Power', unit: 'V²' },
            { symbol: 'T', name: 'Integration Window Duration', unit: 's' }
          ]
        }
      ],
      figureRef: 'u2_fig1',
      figureCaption: 'Figure 2.1: Signal taxonomy comparing continuous/discrete, periodic/aperiodic, deterministic/random, and energy/power classes.',
      keyIdea:
        'Discrete-time means sampled on the horizontal time axis; digital means quantized on BOTH time and vertical amplitude axes. Transients are Energy signals; steady running vibrations and 50 Hz mains hum are Power signals.',
      workedExamples: [
        {
          title: 'Hammer Impulse vs. Constant Unit Step Voltage',
          problem:
            'Classify (a) an exponentially decaying hammer impact $x_1(t) = 5e^{-2t}u(t)$ and (b) a constant switch-on step $x_2(t) = u(t)$ ($1\\text{ V}$ for $t \\ge 0$) as Energy or Power signals.',
          steps: [
            {
              label: 'Evaluate Total Energy of Impact Pulse',
              detail: 'Integrate $|x_1(t)|^2$ from $0$ to $\\infty$:',
              math: 'E_1 = \\int_0^{\\infty} 25e^{-4t}\\,dt = \\left[-\\frac{25}{4}e^{-4t}\\right]_0^{\\infty} = \\mathbf{6.25\\text{ V}^2\\cdot\\text{s}} < \\infty \\implies P_1 = 0'
            },
            {
              label: 'Evaluate Energy and Power of Unit Step',
              detail: 'Since $x_2(t) = 1$ forever for $t \\ge 0$, its integral $E_2 = \\infty$. Check average power $P_2$:',
              math: 'P_2 = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_0^{T/2} 1^2\\,dt = \\lim_{T \\to \\infty} \\frac{T/2}{T} = \\mathbf{0.5\\text{ V}^2}'
            }
          ],
          finalAnswer: 'Impact pulse x₁(t) is an Energy signal (E = 6.25 V²·s); unit step u(t) is a Power signal (P = 0.5 V²).',
          mechanicalNote: 'Single structural impact tests always produce Energy signals; steady-speed fans and motors produce Power signals.'
        }
      ],
      commonMistake: {
        title: 'Thinking "Discrete" and "Digital" Mean the Same Thing',
        explanation:
          'A Sample-and-Hold capacitor freezes a sensor voltage every millisecond—it is discrete in time, yet its voltage can still take any continuous value. It only becomes truly digital once the ADC snaps it to finite binary codes.'
      },
      tryItYourself: {
        prompt:
          'Write down the even and odd parts of the 3-point discrete snippet $x[-1] = 2$, $x[0] = 4$, $x[1] = 0$, and check that $x_e[n] + x_o[n] = x[n]$ at all three points.',
        linkText: 'Read DSP Guide (Ch. 2 & 5) & Watch MIT OCW Lectures 2–3',
        linkUrl: 'https://www.dspguide.com'
      },
      resourceLinks: [
        '[Read: The Scientist & Engineer\'s Guide to DSP](https://www.dspguide.com)',
        '[Watch / Read: MIT OCW RES.6-007 Lectures 2–3 (Signals and Systems)](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)'
      ],
      summaryTable: {
        headers: ['Classification Pair', 'Defining Test', 'Mechanical Example'],
        rows: [
          ['Analog vs. Digital', 'Continuous $(t, v)$ vs. Discrete $[n]$ + $N$-bit levels', 'Raw strain voltage vs. 12-bit PLC array'],
          ['Deterministic vs. Random', 'Exact equation vs. statistical RMS/PSD', 'Shaft imbalance sine vs. pump cavitation noise'],
          ['Periodic vs. Aperiodic', '$x(t + T_0) = x(t)$ vs. decaying transient', '1500 RPM engine firing vs. hammer impact test'],
          ['Energy vs. Power', '$0 < E < \\infty$ ($P=0$) vs. $0 < P < \\infty$ ($E=\\infty$)', 'Drop-hammer pulse vs. continuous 50 Hz vibration']
        ]
      }
    },

    // =========================================================================
    // 2.2 ACQUISITION AND PROPERTIES OF DIGITAL SIGNALS (2.0 hrs)
    // =========================================================================
    {
      number: '2.2',
      title: 'Acquisition and Properties of Digital Signals',
      hours: '2.0 Hours',
      whyItMatters:
        'Just as a slow movie camera makes forward-spinning wagon wheels appear to rotate backward, a slow Analog-to-Digital Converter (ADC) turns high-frequency gearbox vibrations into fake low-frequency ghosts—and coarse ADC bits hide small strain changes in staircase steps.',
      paragraphs: [
        'Digital acquisition has two distinct stages: **sampling** (slicing continuous time into discrete snapshots at rate $f_s = 1/T_s$ Hz) and **quantization** (rounding each snapshot voltage into $2^N$ discrete codes inside the ADC full-scale span $V_{\\text{FSR}}$).',
        'According to the **Nyquist-Shannon Sampling Theorem**, to capture every frequency up to $f_{\\max}$ faithfully without overlap, the sampling rate $f_s$ must exceed twice the highest frequency present ($f_s > 2 f_{\\max}$). Half the sampling rate ($f_N = f_s/2$) is the **Nyquist limit**.',
        'Any tone $f_0$ above $f_N$ folds downward into the baseband as an **alias frequency** $f_{\\text{alias}} = |f_0 - m \\cdot f_s|$, where integer $m$ moves the tone closest to $0\\text{ Hz}$. Once folded, no computer algorithm can separate the fake alias from a genuine low-frequency signal.',
        'On the vertical voltage axis, an $N$-bit ADC divides its range $V_{\\text{FSR}}$ into step size $\\Delta V = V_{\\text{FSR}}/2^N$. Because each sample rounds within $\\pm\\Delta V/2$, quantization introduces a uniform rounding noise of RMS $\\sigma_q = \\Delta V/\\sqrt{12}$, setting an ideal Signal-to-Noise Ratio of $\\mathrm{SNR}_{\\text{ideal}} = 6.02N + 1.76\\text{ dB}$.'
      ],
      equations: [
        {
          label: 'Eq. 2.3 — Nyquist & Alias Frequency',
          tex: 'f_s > 2\\,f_{\\max}, \\qquad f_N = \\frac{f_s}{2}, \\qquad f_{\\text{alias}} = |f_0 - m\\cdot f_s|',
          meaning: 'Sampling rate must exceed twice the maximum signal frequency, or higher tones fold down as aliases.',
          symbols: [
            { symbol: 'f_s', name: 'Sampling frequency (1/Ts)', unit: 'Hz (S/s)' },
            { symbol: 'f_{\\max}', name: 'Highest frequency present in analog input', unit: 'Hz' },
            { symbol: 'f_N', name: 'Nyquist frequency (fs / 2)', unit: 'Hz' },
            { symbol: 'f_{\\text{alias}}', name: 'Folded apparent frequency in sampled data', unit: 'Hz' }
          ]
        },
        {
          label: 'Eq. 2.4 — ADC Step Size, Quantization Noise & Ideal SNR',
          tex: '\\Delta V = \\frac{V_{\\text{FSR}}}{2^N}, \\qquad \\sigma_q = \\frac{\\Delta V}{\\sqrt{12}}, \\qquad \\mathrm{SNR}_{\\text{ideal}} = 6.02\\,N + 1.76\\text{ dB}',
          meaning: 'Each added ADC bit halves the voltage step ΔV and boosts dynamic range by roughly 6 dB.',
          symbols: [
            { symbol: 'N', name: 'ADC bit depth', unit: 'bits' },
            { symbol: 'V_{\\text{FSR}}', name: 'Full-scale ADC voltage span', unit: 'V' },
            { symbol: '\\Delta V', name: '1 LSB quantization step size', unit: 'V' },
            { symbol: '\\sigma_q', name: 'RMS quantization noise floor', unit: 'V' }
          ]
        }
      ],
      figureRef: 'u2_fig2',
      figureCaption: 'Figure 2.2: Oversampling captures true oscillations cleanly, while undersampling folds high tones across fs/2.',
      keyIdea:
        'Sample fast ($5\\times$ to $10\\times f_{\\max}$ in practice) AND filter out frequencies above $f_s/2$ BEFORE sampling. Every extra ADC bit improves theoretical SNR by $+6.02\\text{ dB}$.',
      workedExamples: [
        {
          title: 'Aliasing Example — 700 Hz Tone Sampled at 1000 Hz',
          problem:
            'A $700\\text{ Hz}$ gearbox tone is sampled directly at $f_s = 1000\\text{ Hz}$ without an anti-aliasing filter. What apparent frequency appears in the digital record?',
          steps: [
            {
              label: 'Check the Nyquist Frequency',
              detail: 'Compute $f_N = f_s/2 = 500\\text{ Hz}$. Since $700\\text{ Hz} > 500\\text{ Hz}$, aliasing is unavoidable.'
            },
            {
              label: 'Fold Around Sampling Rate (m = 1)',
              detail: 'Apply $f_{\\text{alias}} = |f_0 - m f_s|$:',
              math: 'f_{\\text{alias}} = |700 - 1(1000)| = \\mathbf{300\\text{ Hz}}'
            }
          ],
          finalAnswer: '300 Hz apparent tone',
          mechanicalNote: 'The DAQ screen falsely blames a 300 Hz shaft defect even though the physical gear vibrates at 700 Hz.'
        },
        {
          title: 'Quantization Example — 12-Bit (5 V) vs. 10-Bit (3.3 V) ADCs',
          problem:
            'Calculate the quantization step size $\\Delta V$ and ideal $\\mathrm{SNR}$ for: (a) a $12\\text{-bit}$ ADC over a $5\\text{ V}$ span, and (b) a $10\\text{-bit}$ ADC over a $3.3\\text{ V}$ span.',
          steps: [
            {
              label: '12-Bit ADC across 5 V Span (4096 levels)',
              detail: 'Compute LSB voltage step and ideal SNR:',
              math: '\\Delta V = \\frac{5.0}{2^{12}} = \\frac{5.0}{4096} \\approx \\mathbf{1.22\\text{ mV}}, \\qquad \\mathrm{SNR} = 6.02(12) + 1.76 \\approx \\mathbf{74\\text{ dB}} \\;(74.00\\text{ dB})'
            },
            {
              label: '10-Bit ADC across 3.3 V Span (1024 levels)',
              detail: 'Compute LSB voltage step and ideal SNR:',
              math: '\\Delta V = \\frac{3.3}{2^{10}} = \\frac{3.3}{1024} \\approx \\mathbf{3.22\\text{ mV}}, \\qquad \\mathrm{SNR} = 6.02(10) + 1.76 = \\mathbf{61.96\\text{ dB}}'
            }
          ],
          finalAnswer: '12-bit (5 V): ΔV ≈ 1.22 mV, SNR ≈ 74 dB  |  10-bit (3.3 V): ΔV ≈ 3.22 mV, SNR ≈ 61.96 dB',
          mechanicalNote: 'A raw thermocouple changes ~40 μV/°C, so without pre-amplification, a 10-bit 3.3 V ADC only resolves jumps of ~80 °C!'
        }
      ],
      commonMistake: {
        title: 'Assuming Software Filtering Removes Aliasing & Sampling at Exactly 2·fmax',
        explanation:
          'First, once a 700 Hz signal aliases down to 300 Hz, its discrete samples are mathematically identical to a real 300 Hz wave—digital filters cannot tell them apart. Second, sampling at literally fs = 2·fmax fails if samples land on sine zero-crossings; engineers use at least 2.5× to 10× fmax.'
      },
      tryItYourself: {
        prompt:
          'Test the interactive Sampling & Aliasing demo (set Signal Frequency = 700 Hz and Sampling Rate = 1000 Hz) and the Quantization demo (compare 3-bit, 10-bit 3.3 V, and 12-bit 5 V presets):',
        interactiveDemo: 'sampling',
        linkText: 'Read NI Data Acquisition Resources & MIT OCW Lecture 16',
        linkUrl: 'https://www.ni.com/en/shop/data-acquisition.html'
      },
      resourceLinks: [
        '[Read: NI Data Acquisition Resources](https://www.ni.com/en/shop/data-acquisition.html)',
        '[Read: DSP Guide (dspguide.com)](https://www.dspguide.com)',
        '[Watch / Read: MIT OCW Lecture 16 (Sampling)](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)'
      ],
      summaryTable: {
        headers: ['Parameter', 'Governing Formula', 'Practical Target'],
        rows: [
          ['Sampling Rate $f_s$', '$f_s > 2 f_{\\max}$', 'Use $5\\times$ to $10\\times f_{\\max}$ for clean time plots'],
          ['Alias Frequency $f_a$', '$|f_0 - m f_s|$', 'Block $f_0 > f_s/2$ using analog LPF *before* ADC'],
          ['Step Size $\\Delta V$', '$V_{\\text{FSR}} / 2^N$', 'Amplify microvolt sensors to fill $V_{\\text{FSR}}$'],
          ['Ideal $\\mathrm{SNR}$', '$6.02 N + 1.76\\text{ dB}$', '$\\sim 74\\text{ dB}$ (12-bit); $\\sim 98\\text{ dB}$ (16-bit)']
        ]
      }
    },

    // =========================================================================
    // 2.3 SIGNAL CONDITIONING (1.5 hrs)
    // =========================================================================
    {
      number: '2.3',
      title: 'Signal Conditioning',
      hours: '1.5 Hours',
      whyItMatters:
        'A raw strain-gauge bridge delivers only a few millivolts while factory cables pick up volts of 50 Hz mains interference and high-frequency welder EMI. Signal conditioning cleans, scales, filters, and isolates the analog signal before the ADC touches it.',
      paragraphs: [
        '**Signal conditioning** bridges delicate physical sensors and rugged digital converters. First, **pre-amplification** boosts millivolt sensor outputs up to the ADC full-scale span (for example $0\\text{–}5\\text{ V}$ or $\\pm 10\\text{ V}$) using high-input-impedance buffers so the DAQ never loads the sensor.',
        'In industrial shops, long twisted-pair leads from strain bridges or thermocouples pick up identical $50\\text{ Hz}$ electrical noise on both wires. An **Instrumentation Amplifier (INA)** amplifies only the voltage difference $(V_+ - V_-)$ while rejecting any common-mode interference shared equally on both wires, quantified by the **Common-Mode Rejection Ratio (CMRR)**.',
        'Third, an **analog anti-aliasing low-pass filter** removes all frequency energy above $f_s/2$ strictly *before* sampling. Engineers pick **Butterworth** filters for maximally flat amplitude spectra, **Chebyshev** filters for sharp stopband walls, or **Bessel** filters when preserving impact pulse waveforms without overshoot.',
        'Finally, **DC level shifting** moves bipolar $\\pm$ AC signals safely inside single-supply $[0, 5\\text{ V}]$ ADCs, while **galvanic isolation** breaks ground loops using optical, capacitive, or magnetic barriers so dangerous ground voltage spikes never reach operators or PCs.'
      ],
      equations: [
        {
          label: 'Eq. 2.5 — Instrumentation Amplifier CMRR',
          tex: 'V_{\\text{out}} = A_d(V_+ - V_-) + A_{\\text{cm}}\\frac{V_+ + V_-}{2}, \\qquad \\mathrm{CMRR}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{A_d}{A_{\\text{cm}}}\\right)',
          meaning: 'A high CMRR ensures strong amplification of small differential signals alongside near-zero sensitivity to 50 Hz common-mode hum.',
          symbols: [
            { symbol: 'A_d', name: 'Differential voltage gain', unit: 'V/V' },
            { symbol: 'A_{\\text{cm}}', name: 'Common-mode leakage gain', unit: 'V/V' },
            { symbol: '\\mathrm{CMRR}_{\\text{dB}}', name: 'Common-Mode Rejection Ratio', unit: 'dB' }
          ]
        }
      ],
      figureRef: 'u2_fig_analog_filters',
      figureCaption: 'Figure 2.3: Magnitude rolloff and phase linearity trade-offs across Butterworth, Chebyshev, and Bessel anti-aliasing filters.',
      keyIdea:
        'Analog anti-aliasing filters MUST sit *before* the ADC. Pair twisted-pair balanced wiring with high CMRR ($\\ge 90\\text{ dB}$) to kill 50 Hz hum, and match the filter family to whether you need flat FFT amplitudes (Butterworth) or crisp impact pulses (Bessel).',
      workedExamples: [
        {
          title: 'Rejecting 50 Hz Mains Hum on a Strain Gauge Bridge',
          problem:
            'A strain bridge outputs $V_+ - V_- = 5.0\\text{ mV}$, while a nearby 3-phase cable induces $2.0\\text{ V}$ of $50\\text{ Hz}$ common-mode hum equally on both wires. An INA has $A_d = 200$ and $\\mathrm{CMRR} = 100\\text{ dB}$. Compare desired signal vs. residual $50\\text{ Hz}$ hum at the output.',
          steps: [
            {
              label: 'Compute Common-Mode Gain A_cm',
              detail: 'Since $20\\log_{10}(A_d/A_{\\text{cm}}) = 100\\text{ dB}$, the ratio is $A_d/A_{\\text{cm}} = 10^5$:',
              math: 'A_{\\text{cm}} = \\frac{200}{10^5} = 2.0 \\times 10^{-3}'
            },
            {
              label: 'Compute Output Components',
              detail: 'Multiply differential signal by $A_d$ and hum by $A_{\\text{cm}}$:',
              math: 'V_{\\text{sig,out}} = 200 \\times 5.0\\text{ mV} = \\mathbf{1.000\\text{ V}}, \\qquad V_{\\text{hum,out}} = 0.002 \\times 2.0\\text{ V} = \\mathbf{4.0\\text{ mV}}'
            }
          ],
          finalAnswer: '1.000 V clean strain output vs. only 4.0 mV residual hum (SNR improved 500×)',
          mechanicalNote: 'Adding galvanic isolation protects the laptop from frame fault currents at the same time.'
        }
      ],
      commonMistake: {
        title: 'Choosing High Gain Without CMRR or Putting Anti-Aliasing After the ADC',
        explanation:
          'A single-ended op-amp amplifies 50 Hz wire hum alongside your sensor signal. Worse, an anti-aliasing filter coded in Python after sampling only filters baseband signals—any high-frequency EMI already folded into 0 to fs/2.'
      },
      tryItYourself: {
        prompt:
          'Inspect the Quantization workbench below and notice how amplifying a $\\pm 20\\text{ mV}$ bridge signal by $G = 100$ fills a $5\\text{ V}$ ADC range instead of wasting 99% of the digital codes.',
        interactiveDemo: 'quantization',
        linkText: 'Read NI Data Acquisition Conditioning Guides',
        linkUrl: 'https://www.ni.com/en/shop/data-acquisition.html'
      },
      resourceLinks: [
        '[Read: NI Data Acquisition Resources](https://www.ni.com/en/shop/data-acquisition.html)',
        '[Read: DSP Guide Ch. 3 (ADC & Conditioning)](https://www.dspguide.com)'
      ],
      summaryTable: {
        headers: ['Conditioning Block', 'Primary Job', 'Mechanical Sensor Example'],
        rows: [
          ['Instrumentation Amp (INA)', 'High gain + high CMRR (90–120 dB)', 'Millivolt Wheatstone strain bridge'],
          ['Butterworth LPF', 'Flat passband amplitude accuracy', 'Steady-state FFT motor vibration'],
          ['Chebyshev LPF', 'Steepest transition cutoff', 'Tight spacing between signal & $f_s/2$'],
          ['Bessel LPF', 'Linear phase / zero pulse ringing', 'Shock & drop-hammer impact testing'],
          ['Galvanic Isolation', 'Breaks ground loops ($>1\\text{ kV}$ barrier)', 'High-voltage drive & weld-cell DAQ']
        ]
      }
    },

    // =========================================================================
    // 2.4 SIGNAL PROCESSING TECHNIQUES (1.5 hrs)
    // =========================================================================
    {
      number: '2.4',
      title: 'Signal Processing Techniques',
      hours: '1.5 Hours',
      whyItMatters:
        'Once clean integers sit in computer memory, software takes over: moving averages steady noisy thermocouples, correlation measures ultrasonic echoes, FIR/IIR filters carve out 50 Hz hum, and windowing tames block-edge jumps before Fourier analysis.',
      paragraphs: [
        '**Averaging** is the simplest noise killer: an $M$-point moving average sums the latest $M$ samples and divides by $M$, cutting independent random noise standard deviation by $\\sqrt{M}$. When a rotating shaft gives a once-per-rev trigger, **ensemble averaging** across $M$ rotations eliminates random noise without smearing sharp periodic knocks.',
        'Any Linear Time-Invariant (LTI) digital system or filter is completely defined by its **impulse response** $h[n]$ (its output when fed a single unit spike $\\delta[n]$). Computing the output $y[n]$ for any arbitrary input $x[n]$ uses **discrete convolution**, which flips $h$, shifts it across $x$, multiplies overlapping samples, and sums them.',
        '**Correlation** uses a nearly identical multiply-add slide, *without flipping* the second waveform. **Cross-correlation** $R_{xy}[\\ell]$ peeks at lag $\\ell$ to locate ultrasonic pulse echoes or sound travel time between two microphones, while **auto-correlation** $R_{xx}[\\ell]$ uncovers repeating gearbox knocks buried beneath random noise.',
        'For frequency-selective cleanup, **FIR filters** use only current and past inputs (unconditionally stable, exact linear phase), while **IIR filters** also feed back past outputs (extremely sharp cutoffs with very low CPU cost, requiring poles $|z|<1$ for stability). Finally, **windowing** multiplies finite capture blocks by tapers (**Rectangular, Hann, Hamming, Blackman**) to smooth hard cutoff edges.'
      ],
      equations: [
        {
          label: 'Eq. 2.6 — Moving Average & Discrete Convolution',
          tex: 'y_{\\text{avg}}[n] = \\frac{1}{M}\\sum_{k=0}^{M-1} x[n-k], \\qquad y[n] = (x * h)[n] = \\sum_{k=-\\infty}^{\\infty} x[k]\\,h[n-k]',
          meaning: 'Moving averaging reduces random RMS noise by 1/√M; convolution yields output of length Lx + Lh − 1.',
          symbols: [
            { symbol: 'M', name: 'Averaging window length', unit: 'samples' },
            { symbol: 'h[n]', name: 'LTI system impulse response', unit: 'unitless' },
            { symbol: 'L_x, L_h', name: 'Lengths of input and kernel', unit: 'samples' }
          ]
        },
        {
          label: 'Eq. 2.7 — Cross-Correlation',
          tex: 'R_{xy}[\\ell] = \\sum_{n} x[n]\\,y[n + \\ell]',
          meaning: 'Peaks when pattern y shifted by lag ℓ lines up best with x, giving time delay Δt = ℓ · Ts.',
          symbols: [
            { symbol: '\\ell', name: 'Integer sample lag shift', unit: 'samples' },
            { symbol: 'T_s', name: 'Sampling period (1 / fs)', unit: 's' }
          ]
        }
      ],
      figureRef: 'u2_fig_convolution_correlation',
      figureCaption: 'Figure 2.4: Flip-and-slide LTI convolution vs. slide-only cross-correlation for echo time-delay detection.',
      keyIdea:
        'Convolution reverses the impulse response to compute *filter output*; correlation does not reverse and measures *similarity vs. lag*. Pick FIR when phase shape matters and IIR when tight CPU/RAM demands sharp notches.',
      workedExamples: [
        {
          title: 'Hand-Worked Discrete Convolution: x = [1, 2, 3], h = [1, 1]',
          problem:
            'Given input sequence $x[n] = [1,\\; 2,\\; 3]$ and smoothing kernel $h[n] = [1,\\; 1]$ (both starting at $n = 0$), calculate $y[n] = x[n] * h[n]$.',
          steps: [
            {
              label: 'Determine Output Length',
              detail: '$L_y = L_x + L_h - 1 = 3 + 2 - 1 = 4$ samples ($n = 0, 1, 2, 3$).'
            },
            {
              label: 'Slide Flipped Kernel h[-k] Across x[k]',
              detail: 'Compute each overlap sum:',
              math: '\\begin{aligned} y[0] &= 1(1) = \\mathbf{1} \\\\ y[1] &= 1(1) + 2(1) = \\mathbf{3} \\\\ y[2] &= 2(1) + 3(1) = \\mathbf{5} \\\\ y[3] &= 3(1) = \\mathbf{3} \\end{aligned}'
            }
          ],
          finalAnswer: 'y = [1, 3, 5, 3]',
          mechanicalNote: 'Notice sum(x) × sum(h) = 6 × 2 = 12 equals sum(y) = 1 + 3 + 5 + 3 = 12—an instant exam check!'
        }
      ],
      commonMistake: {
        title: 'Forgetting the Flip in Convolution or Truncating the Final Tail Sample',
        explanation:
          'Skipping the time-reversal of h computes correlation instead of convolution (only matching if h is symmetric). Also remember the output always spans Lx + Lh − 1 samples—here 4 samples, not 3.'
      },
      tryItYourself: {
        prompt:
          'Compute $x * h$ for $x = [2, 1]$ and $h = [1, 3, 2]$, verify the sum check $3 \\times 6 = 18$, and explore Python filtering & correlation labs in Think DSP:',
        linkText: 'Try: Think DSP by Allen B. Downey (Python & Jupyter Labs)',
        linkUrl: 'https://greenteapress.com/wp/think-dsp/'
      },
      resourceLinks: [
        '[Read: DSP Guide Ch. 6–7 & 14–21 (Convolution, Filters)](https://www.dspguide.com)',
        '[Try: Think DSP (Python & Jupyter Labs)](https://greenteapress.com/wp/think-dsp/)'
      ],
      summaryTable: {
        headers: ['Technique', 'Core Operation', 'Best Engineering Use'],
        rows: [
          ['Moving Average', 'Average last $M$ samples ($\\sigma / \\sqrt{M}$)', 'Slow thermocouple & load-cell smoothing'],
          ['Discrete Convolution', 'Flip $h$, slide, multiply-accumulate', 'Predict LTI filter / structure output'],
          ['Cross-Correlation', 'Slide without flip over lag $\\ell$', 'Ultrasonic echo delay & leak location'],
          ['FIR vs. IIR Filter', 'All-zero (linear phase) vs. recursive feedback', 'FIR for waveform fidelity; IIR for 50 Hz notch'],
          ['Windowing', 'Rectangular, Hann, Hamming, Blackman', 'Taper edges before DFT/FFT']
        ]
      }
    },

    // =========================================================================
    // 2.5 FOURIER TRANSFORM (1.0 hr)
    // =========================================================================
    {
      number: '2.5',
      title: 'Fourier Transform (CTFT)',
      hours: '1.0 Hour',
      whyItMatters:
        'An accelerometer mounted on a gearbox records shaft unbalance, gear mesh, bearing clicks, and 50 Hz mains hum mixed into one jagged trace. Just as a glass prism splits white light into pure colors, the Fourier Transform reveals every hidden vibration frequency.',
      paragraphs: [
        '**Start with intuition**: Imagine winding a signal waveform $x(t)$ around a circle at test frequency $f$—as famously animated in [Watch: 3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY). Whenever the winding frequency matches a true vibration inside $x(t)$, the wound graph leans heavily to one side and its center of mass shoots away from the origin.',
        'Mathematically, the **Continuous-Time Fourier Transform (CTFT)** wraps and integrates $x(t)$ against the spinning unit phasor $e^{-j\\omega t} = \\cos(\\omega t) - j\\sin(\\omega t)$, where $\\omega = 2\\pi f$ is angular frequency (rad/s). Because $e^{-j\\omega t}$ is complex, the output $X(\\omega)$ carries two vital pieces: **magnitude** $|X(\\omega)|$ (how strong each frequency is) and **phase** $\\angle X(\\omega)$ (when each wave peaks in time).',
        'Shorter pulses spread across *wider* frequency bands: a crisp rectangular impact pulse of width $\\tau$ transforms to a $\\mathrm{sinc}(f\\tau)$ envelope whose first zero sits at $1/\\tau\\text{ Hz}$. That is why a hard steel impact hammer excites much higher structural modes than a soft rubber mallet.',
        'Most importantly for mechanical vibration testing, **convolution in time turns into multiplication in frequency**: $Y(\\omega) = X(\\omega)\\cdot H(\\omega)$, letting engineers multiply input force spectra directly by structural Frequency Response Functions $H(\\omega)$.'
      ],
      equations: [
        {
          label: 'Eq. 2.8 — Continuous-Time Fourier Transform Pair',
          tex: 'X(\\omega) = \\int_{-\\infty}^{\\infty} x(t)\\,e^{-j\\omega t}\\,dt, \\qquad x(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} X(\\omega)\\,e^{j\\omega t}\\,d\\omega',
          meaning: 'Forward analysis maps time wave x(t) into spectrum X(ω); inverse synthesis rebuilds x(t) identically.',
          symbols: [
            { symbol: '\\omega = 2\\pi f', name: 'Angular frequency', unit: 'rad/s' },
            { symbol: '|X(\\omega)|', name: 'Magnitude spectrum', unit: 'V·s' },
            { symbol: '\\angle X(\\omega)', name: 'Phase spectrum', unit: 'rad' }
          ]
        }
      ],
      figureRef: 'u2_fig5',
      figureCaption: 'Figure 2.5: Time-domain composite waveform decomposed into discrete frequency peaks.',
      keyIdea:
        'A narrow pulse in time spans a wide band of frequencies (rect $\\leftrightarrow$ sinc), and filtering/structural response $x(t) * h(t)$ simplifies to ordinary multiplication $X(\\omega) \\cdot H(\\omega)$ in the frequency domain.',
      workedExamples: [
        {
          title: 'Impact Hammer Bandwidth vs. Contact Duration',
          problem:
            'During modal testing of an engine bracket, a steel-tip hammer impacts for $\\tau_1 = 0.5\\text{ ms}$, while a soft rubber tip stays in contact for $\\tau_2 = 5.0\\text{ ms}$. Estimate the useful excitation bandwidth ($f_1 = 1/\\tau$) for both tips.',
          steps: [
            {
              label: 'Apply Rect ↔ Sinc First Null Bandwidth',
              detail: 'The main frequency lobe of a pulse of duration $\\tau$ extends up to its first spectral null at $f = 1/\\tau$:',
              math: 'f_{\\text{steel}} = \\frac{1}{0.0005\\text{ s}} = \\mathbf{2000\\text{ Hz}}, \\qquad f_{\\text{rubber}} = \\frac{1}{0.005\\text{ s}} = \\mathbf{200\\text{ Hz}}'
            }
          ],
          finalAnswer: 'Steel tip excites modes up to ~2000 Hz; rubber tip drops off above ~200 Hz.',
          mechanicalNote: 'Pick a stiffer hammer tip whenever you need to measure higher-frequency structural resonances.'
        }
      ],
      commonMistake: {
        title: 'Thinking Phase ∠X(ω) Does Not Matter',
        explanation:
          'Delaying a signal shifts every phase angle by −ω t₀ without changing |X(ω)| at all. Discarding or scrambling phase destroys sharp impact waveshapes even if magnitudes stay identical.'
      },
      tryItYourself: {
        prompt:
          'Watch the 3Blue1Brown visual guide first, then check Brian Douglas and MIT OCW Lectures 8–9 to solidify time-shift and convolution properties:',
        linkText: 'Watch: 3Blue1Brown — But what is the Fourier Transform?',
        linkUrl: 'https://www.youtube.com/watch?v=spUNpyF58BY'
      },
      resourceLinks: [
        '[Watch: 3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY)',
        '[Watch: Brian Douglas DSP & Control Videos](https://www.youtube.com/user/ControlLectures)',
        '[Watch / Read: MIT OCW Lectures 8–9 (CTFT & Properties)](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)',
        '[Read: DSP Guide Ch. 8–9](https://www.dspguide.com)'
      ],
      summaryTable: {
        headers: ['CTFT Property', 'Time Domain', 'Frequency Domain'],
        rows: [
          ['Linearity', '$a x_1(t) + b x_2(t)$', '$a X_1(\\omega) + b X_2(\\omega)$'],
          ['Time Shift', '$x(t - t_0)$', '$X(\\omega)\\,e^{-j\\omega t_0}$ (magnitude unchanged)'],
          ['Modulation', '$x(t)\\cos(\\omega_c t)$', '$\\frac{1}{2}[X(\\omega - \\omega_c) + X(\\omega + \\omega_c)]$'],
          ['Convolution', '$x(t) * h(t)$', '$X(\\omega) \\cdot H(\\omega)$'],
          ['Time-Band Scaling', 'Rect pulse width $\\tau$', '$A\\tau\\,\\mathrm{sinc}(f\\tau)$ (null at $1/\\tau$)']
        ]
      }
    },

    // =========================================================================
    // 2.6 DISCRETE FOURIER TRANSFORM (1.0 hr)
    // =========================================================================
    {
      number: '2.6',
      title: 'Discrete Fourier Transform (DFT)',
      hours: '1.0 Hour',
      whyItMatters:
        'A DAQ computer holds $N$ finite samples, not a continuous function from $-\\infty$ to $+\\infty$. The DFT converts an $N$-sample array into $N$ discrete frequency bins spaced by $\\Delta f = f_s/N = 1/T$, revealing whether two close fan blade tones can be told apart.',
      paragraphs: [
        'Replacing the continuous integral by a finite sum over $n = 0, 1, \\dots, N-1$ produces the **Discrete Fourier Transform (DFT)**. Using the **twiddle factor** $W_N = e^{-j2\\pi/N}$, each output bin $X[k]$ tests how strongly the captured array aligns with $k$ full cycles inside the $N$-sample record.',
        'The physical frequency represented by bin $k$ is $f_k = k \\cdot \\Delta f$, where **frequency resolution** (bin spacing) is $\\Delta f = f_s / N = 1 / T$. Notice that $\\Delta f$ improves **only** when total recording duration $T = N/f_s$ gets longer.',
        'When a measured machine vibration does not complete an exact integer number of cycles inside record $T$, cutting off the block creates sharp edge jumps. In the spectrum, this causes **spectral leakage**: energy spills into wide sidelobes that can bury weak bearing defects.',
        'Multiplying the raw samples by a smooth **window function** (**Hann**, **Hamming**, or **Blackman**) tapers both block ends gently to zero, trading a slightly wider main peak for dramatic sidelobe suppression.'
      ],
      equations: [
        {
          label: 'Eq. 2.9 — DFT & Frequency Resolution',
          tex: 'X[k] = \\sum_{n=0}^{N-1} x[n]\\,W_N^{kn}, \\quad W_N = e^{-j\\frac{2\\pi}{N}}, \\qquad \\Delta f = \\frac{f_s}{N} = \\frac{1}{T}',
          meaning: 'Frequency spacing Δf equals the reciprocal of capture duration T = N / fs.',
          symbols: [
            { symbol: 'N', name: 'Total samples in DFT block', unit: 'samples' },
            { symbol: 'k', name: 'Discrete frequency bin index (0 to N − 1)', unit: 'integer' },
            { symbol: 'W_N', name: 'Twiddle factor e^(-j2π/N)', unit: 'complex' },
            { symbol: '\\Delta f', name: 'Frequency resolution / bin spacing', unit: 'Hz' },
            { symbol: 'T', name: 'Total recording duration (N / fs)', unit: 's' }
          ]
        }
      ],
      figureRef: 'u2_fig_dft_4pt_intuition',
      figureCaption: 'Figure 2.6: Unit-circle twiddle weights W₄ⁿ and exact 4-point DFT of x = [1, 2, 3, 4].',
      keyIdea:
        'Frequency resolution $\\Delta f = 1/T$ depends solely on **how long you record** ($T = N/f_s$). Windowing (Hann, Hamming, Blackman) suppresses sidelobe leakage from non-integer cycle captures.',
      workedExamples: [
        {
          title: '4-Point DFT of x = [1, 2, 3, 4]',
          problem: 'Compute the 4-point DFT $X[k]$ of $x[n] = [1,\\; 2,\\; 3,\\; 4]$ by hand.',
          steps: [
            {
              label: 'Determine Twiddle Powers (W₄ = -j)',
              detail: 'Since $N = 4$, $W_4 = e^{-j\\pi/2} = -j$, giving powers $[1,\\; -j,\\; -1,\\; +j]$ for $k = 1$.'
            },
            {
              label: 'Compute Bins k = 0, 1, 2, 3',
              detail: 'Evaluate the sum $X[k] = \\sum_{n=0}^3 x[n] W_4^{kn}$:',
              math: '\\begin{aligned} X[0] &= 1 + 2 + 3 + 4 = \\mathbf{10} \\\\ X[1] &= 1(1) + 2(-j) + 3(-1) + 4(j) = \\mathbf{-2 + 2j} \\\\ X[2] &= 1(1) + 2(-1) + 3(1) + 4(-1) = \\mathbf{-2} \\\\ X[3] &= 1(1) + 2(j) + 3(-1) + 4(-j) = \\mathbf{-2 - 2j} \\end{aligned}'
            }
          ],
          finalAnswer: 'X = [10, -2 + 2j, -2, -2 - 2j]',
          mechanicalNote: 'Real-valued signals always show conjugate symmetry: X[3] = X*[1].'
        },
        {
          title: 'Frequency Resolution & Record Length (2048 Samples at 8 kHz)',
          problem: 'A vibration analyzer records $N = 2048$ samples at $f_s = 8\\text{ kHz}$ ($8000\\text{ Hz}$). Find the record duration $T$ and frequency resolution $\\Delta f$.',
          steps: [
            {
              label: 'Compute Record Duration T',
              detail: 'Divide sample count by sample rate:',
              math: 'T = \\frac{N}{f_s} = \\frac{2048}{8000\\text{ Hz}} = \\mathbf{0.256\\text{ s}}'
            },
            {
              label: 'Compute Frequency Resolution Δf',
              detail: 'Divide $f_s$ by $N$ (same as $1/T$):',
              math: '\\Delta f = \\frac{8000\\text{ Hz}}{2048} = \\frac{1}{0.256\\text{ s}} \\approx \\mathbf{3.9\\text{ Hz}} \\;\\;(3.906\\text{ Hz})'
            }
          ],
          finalAnswer: 'Frequency resolution Δf ≈ 3.9 Hz  |  Record duration T = 0.256 s',
          mechanicalNote: 'Two bearing harmonics spaced 2 Hz apart would merge together unless you record for at least 0.5 s.'
        }
      ],
      commonMistake: {
        title: 'Thinking Zero-Padding or Raising fs Improves True Frequency Resolution',
        explanation:
          'Adding zeros to the end of an array only interpolates extra dots along the curve; it cannot split two peaks closer than 1/T. Likewise, raising fs with fixed N actually *shortens* T and makes Δf *wider* (worse), not finer!'
      },
      tryItYourself: {
        prompt:
          'Use the interactive DFT/FFT Demo below: pick "Two close sines" or "Strong + weak harmonic" and switch between **Rectangular, Hann, Hamming, and Blackman** windows to watch sidelobe leakage vanish:',
        interactiveDemo: 'fft',
        linkText: 'Try Think DSP (Ch. 7 DFT) & MIT OCW Lectures 10–11',
        linkUrl: 'https://greenteapress.com/wp/think-dsp/'
      },
      resourceLinks: [
        '[Read: DSP Guide Ch. 8–9](https://www.dspguide.com)',
        '[Try: Think DSP (Python & Jupyter Labs)](https://greenteapress.com/wp/think-dsp/)',
        '[Watch: Brian Douglas DSP & Control Videos](https://www.youtube.com/user/ControlLectures)',
        '[Watch / Read: MIT OCW Lectures 10–11 (DTFS & DTFT)](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)'
      ],
      summaryTable: {
        headers: ['Window Function', 'Peak Width', 'Highest Sidelobe', 'When to Use'],
        rows: [
          ['Rectangular (None)', 'Narrowest', '$-13\\text{ dB}$ (high leakage)', 'Coherent integer-cycle signals or transient impulses inside frame'],
          ['Hann', 'Medium', '$-32\\text{ dB}$', 'Best general-purpose choice for machinery vibration FFTs'],
          ['Hamming', 'Medium', '$-43\\text{ dB}$', 'Tighter adjacent-bin rejection near main peak'],
          ['Blackman', 'Widest', '$-58\\text{ dB}$ (ultra-clean)', 'Finding tiny $-50\\text{ dB}$ bearing faults beside strong 1× RPM peaks']
        ]
      }
    },

    // =========================================================================
    // 2.7 FAST FOURIER TRANSFORM (1.0 hr)
    // =========================================================================
    {
      number: '2.7',
      title: 'Fast Fourier Transform (FFT)',
      hours: '1.0 Hour',
      whyItMatters:
        'A direct 65,536-point DFT requires over 4.29 billion operations—far too slow for a live vibration monitor. The Fast Fourier Transform exploits circular symmetry to compute the exact same DFT thousands of times faster.',
      paragraphs: [
        'The **FFT** is not a new transform; it is an ultra-efficient algorithm for computing the **exact same DFT values** $X[k]$. Notice that around the unit circle, twiddle factors are symmetric: $W_N^{k + N/2} = -W_N^k$.',
        'Cooley and Tukey’s **Radix-2 Decimation-in-Time (DIT)** algorithm splits $x[n]$ into even-indexed samples $E[k]$ and odd-indexed samples $O[k]$. One single multiplication $W_N^k O[k]$ computes two opposite spectrum outputs simultaneously via a **butterfly unit**: $X[k] = E[k] + W_N^k O[k]$ and $X[k+N/2] = E[k] - W_N^k O[k]$.',
        'Repeating this split down $\\log_2 N$ stages reduces computational cost from $O(N^2)$ to $O(N\\log_2 N)$. For optimal speed on embedded DSP chips, record lengths $N$ are chosen as powers of $2$ ($256, 512, 1024, 2048, \\dots, 65{,}536$), using zero-padding if raw data has a non-power-of-2 length.'
      ],
      equations: [
        {
          label: 'Eq. 2.10 — Radix-2 Butterfly & Complexity Speedup',
          tex: 'X[k] = E[k] + W_N^k O[k], \\quad X[k+N/2] = E[k] - W_N^k O[k], \\qquad \\text{Speedup} \\approx \\frac{N^2}{N\\log_2 N} = \\frac{N}{\\log_2 N}',
          meaning: 'Symmetry reduces compute complexity from N² operations down to N log₂ N.',
          symbols: [
            { symbol: 'E[k]', name: 'N/2-point DFT of even samples', unit: 'complex' },
            { symbol: 'O[k]', name: 'N/2-point DFT of odd samples', unit: 'complex' },
            { symbol: 'N\\log_2 N', name: 'FFT scaling cost (when N = 2^m)', unit: 'ops' }
          ]
        }
      ],
      figureRef: 'u2_fig7',
      figureCaption: 'Figure 2.7: Radix-2 Cooley-Tukey butterfly structure exploiting W_N^(k+N/2) = -W_N^k symmetry.',
      keyIdea:
        'FFT produces the **exact same numbers** as DFT—just $N/\\log_2 N$ times faster! Real-time turbine and motor dashboards only exist because of this speedup.',
      workedExamples: [
        {
          title: 'Computational Cost: Direct DFT (N²) vs. FFT (N log₂ N)',
          problem:
            'Compare the operation counts $N^2$ vs. $N\\log_2 N$ and approximate speedup factor for (a) $N = 1024$ and (b) $N = 65{,}536$.',
          steps: [
            {
              label: 'Case A: N = 1024 (2¹⁰, so log₂ N = 10)',
              detail: 'Evaluate direct DFT vs. FFT costs and ratio:',
              math: '\\text{Speedup}_{1024} = \\frac{1024^2}{1024 \\times 10} = \\frac{1024}{10} = 102.4\\times \\;(\\approx \\mathbf{100\\times\\text{ faster}})'
            },
            {
              label: 'Case B: N = 65,536 (2¹⁶, so log₂ N = 16)',
              detail: 'Notice how dramatically the savings scale at high resolution:',
              math: '\\text{Speedup}_{65536} = \\frac{65536^2}{65536 \\times 16} = \\frac{65536}{16} = 4096\\times \\;(\\approx \\mathbf{4000\\times\\text{ faster}})'
            }
          ],
          finalAnswer: 'N = 1024 gives ~100× faster (102.4×); N = 65,536 gives ~4000× faster (4096×).',
          mechanicalNote: 'Counting complex multiplies alone ((N/2)log₂ N) makes the butterfly another 2× faster still!'
        }
      ],
      tryItYourself: {
        prompt:
          'Experiment with the live Radix-2 FFT workbench below (switch presets, drag two sine frequencies, and compare Linear vs. dB views):',
        interactiveDemo: 'fft',
        linkText: 'Read DSP Guide Ch. 12 (The Fast Fourier Transform)',
        linkUrl: 'https://www.dspguide.com'
      },
      resourceLinks: [
        '[Read: DSP Guide Ch. 12 (The FFT)](https://www.dspguide.com)',
        '[Try: Think DSP (Python & Jupyter Labs)](https://greenteapress.com/wp/think-dsp/)',
        '[Watch: Brian Douglas DSP & Control Videos](https://www.youtube.com/user/ControlLectures)',
        '[Watch / Read: MIT OCW Lectures 10–11](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)'
      ],
      summaryTable: {
        headers: ['Block Size $N$', 'Direct DFT ($N^2$)', 'FFT ($N\\log_2 N$)', 'Approximate Speedup'],
        rows: [
          ['$256$ ($2^8$)', '$65{,}536$', '$2{,}048$', '$\\approx 32\\times$'],
          ['$1024$ ($2^{10}$)', '$1{,}048{,}576$', '$10{,}240$', '$\\approx 100\\times$ ($102.4\\times$)'],
          ['$4096$ ($2^{12}$)', '$16{,}777{,}216$', '$49{,}152$', '$\\approx 341\\times$'],
          ['$65{,}536$ ($2^{16}$)', '$4{,}294{,}967{,}296$', '$1{,}048{,}576$', '$\\approx 4000\\times$ ($4096\\times$)']
        ]
      }
    },

    // =========================================================================
    // 2.8 INVERSE FOURIER TRANSFORM (0.5 hr)
    // =========================================================================
    {
      number: '2.8',
      title: 'Inverse Fourier Transform (IDFT)',
      hours: '0.5 Hour',
      whyItMatters:
        'Suppose you transform a noisy gearbox or microphone signal into frequency space and erase an interfering 50 Hz mains spike. The Inverse Discrete Fourier Transform (IDFT) converts that edited spectrum cleanly back into a usable time-domain waveform.',
      paragraphs: [
        'Because the Fourier transform is completely reversible, every time sample $x[n]$ can be rebuilt from its frequency coefficients $X[k]$ using the **IDFT synthesis equation**.',
        'Notice only two differences between forward DFT and IDFT: the spinning phasor reverses sign from $e^{-j2\\pi kn/N}$ to **$e^{+j2\\pi kn/N}$**, and the entire sum is divided by **$N$** so energy and amplitude scale back identically.',
        'By **Parseval’s Theorem**, total energy computed in the time domain equals total energy in the frequency domain divided by $N$—confirming that transforming between domains neither creates nor loses physical energy.'
      ],
      equations: [
        {
          label: 'Eq. 2.11 — IDFT Synthesis & Parseval Energy Conservation',
          tex: 'x[n] = \\frac{1}{N}\\sum_{k=0}^{N-1} X[k]\\,e^{+j\\frac{2\\pi}{N}kn}, \\qquad \\sum_{n=0}^{N-1}|x[n]|^2 = \\frac{1}{N}\\sum_{k=0}^{N-1}|X[k]|^2',
          meaning: 'Synthesizes original time values with +j exponent and 1/N scale while preserving total energy.',
          symbols: [
            { symbol: '1/N', name: 'Inverse normalization factor', unit: 'unitless' },
            { symbol: 'e^{+j2\\pi kn/N}', name: 'Conjugate inverse twiddle factor', unit: 'complex' }
          ]
        }
      ],
      keyIdea:
        'IDFT reverses time-to-frequency mapping cleanly ($1/N$ factor and $+j$ exponent). Zeroing a noisy frequency bin (and its conjugate partner $N-k$) followed by IFFT acts as an ideal brick-wall filter.',
      workedExamples: [
        {
          title: 'Verify IDFT Recovers x[0] = 1 from X = [10, −2+2j, −2, −2−2j]',
          problem:
            'Apply the IDFT equation to $X = [10,\\; -2+2j,\\; -2,\\; -2-2j]$ ($N = 4$) to recover $x[0]$ and verify Parseval’s theorem.',
          steps: [
            {
              label: 'Evaluate x[0] (Exponent = 0 for all k)',
              detail: 'Since $e^{+j2\\pi k(0)/4} = 1$, sum all four bins and divide by $N = 4$:',
              math: 'x[0] = \\frac{1}{4}\\big(10 + (-2+2j) + (-2) + (-2-2j)\\big) = \\frac{4}{4} = \\mathbf{1}'
            },
            {
              label: 'Verify Parseval Energy Conservation',
              detail: 'Compare time energy against $(1/4)$ spectrum energy:',
              math: 'E_{\\text{time}} = 1^2+2^2+3^2+4^2 = \\mathbf{30}, \\qquad E_{\\text{freq}} = \\frac{1}{4}(10^2 + |{-2+2j}|^2 + |-2|^2 + |{-2-2j}|^2) = \\frac{100+8+4+8}{4} = \\mathbf{30}'
            }
          ],
          finalAnswer: 'x[0] = 1 recovered exactly; Parseval energy = 30 in both domains.',
          mechanicalNote: 'The remaining samples x[1]=2, x[2]=3, x[3]=4 also reconstruct identically using [1, +j, -1, -j].'
        }
      ],
      commonMistake: {
        title: 'Forgetting 1/N or Zeroing Bin k Without Mirroring Bin N − k',
        explanation:
          'Omitting 1/N inflates every reconstructed sample by N. Also, when notch-filtering a real signal in frequency space, always zero both X[k] AND its conjugate twin X[N − k]; otherwise the IDFT returns complex numbers with imaginary ghosts.'
      },
      tryItYourself: {
        prompt:
          'Check $x[1]$ for $X = [10, -2+2j, -2, -2-2j]$ by substituting weights $[1,\\; +j,\\; -1,\\; -j]$ and dividing by $4$—verify you recover $x[1] = 2$.',
        linkText: 'Read DSP Guide Ch. 8 & Try Think DSP',
        linkUrl: 'https://www.dspguide.com'
      },
      resourceLinks: [
        '[Read: DSP Guide Ch. 8](https://www.dspguide.com)',
        '[Try: Think DSP (Python & Jupyter Labs)](https://greenteapress.com/wp/think-dsp/)',
        '[Watch: Brian Douglas DSP & Control Videos](https://www.youtube.com/user/ControlLectures)',
        '[Watch / Read: MIT OCW Lectures 10–11](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)'
      ],
      summaryTable: {
        headers: ['Step / Check', 'Formula', 'Common Guardrail'],
        rows: [
          ['IDFT Synthesis', '$x[n] = \\frac{1}{N}\\sum X[k]e^{+j2\\pi kn/N}$', 'Always keep $+j$ sign and $1/N$ factor'],
          ['Real-Output Symmetry', '$X[N-k] = X^*[k]$', 'Edit conjugate pairs together before IFFT'],
          ['Parseval Check', '$\\sum |x[n]|^2 = \\frac{1}{N}\\sum |X[k]|^2$', 'Quick arithmetic sanity check after DFT']
        ]
      }
    },

    // =========================================================================
    // 2.9 PROCESSING AND PRESENTATION OF DATA (0.5 hr)
    // =========================================================================
    {
      number: '2.9',
      title: 'Processing and Presentation of Data',
      hours: '0.5 Hour',
      whyItMatters:
        'An accurate FFT calculation still misleads engineers if weak bearing faults disappear on a linear vertical scale, bin numbers are shown instead of Hz, or a motor speed ramp smears across one static spectrum.',
      paragraphs: [
        '**Calibrated Axes & Decibel Scaling**: Always plot physical frequency $f_k = k \\cdot f_s / N$ in **Hz** (from $0$ to $f_s/2$), never raw array indices $k$. Because early bearing faults can be $100\\times$ smaller than shaft unbalance ($-40\\text{ dB}$), engineers plot vertical magnitude on a logarithmic **decibel (dB)** scale.',
        '**Welch Averaged Power Spectral Density (PSD)**: When measuring random noise or steady-speed turbulence, a single FFT looks spiky. Welch’s method splits a long record into overlapping windowed segments, computes each PSD, and averages them—producing a smooth curve where structural resonances stand out clearly.',
        '**Short-Time Fourier Transform (STFT) Spectrogram**: When speed changes—such as a turbine accelerating from $0$ to $12{,}000\\text{ RPM}$—frequencies shift over time. The STFT slides a short window across time to draw a 2D heatmap of Time (x) vs. Frequency (y) vs. Amplitude color.',
        'Every STFT faces the **Gabor-Heisenberg limit** ($\\Delta t \\cdot \\Delta f \\ge 1/4\\pi$): a long window sharpens frequency bins ($\\Delta f$) but blurs timing ($\\Delta t$), while a short window tracks rapid speed changes cleanly at the cost of broader frequency bars.'
      ],
      equations: [
        {
          label: 'Eq. 2.12 — Decibel Magnitude & Gabor Time-Frequency Limit',
          tex: '\\mathrm{Mag}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{|X[k]|}{V_{\\text{ref}}}\\right), \\qquad \\Delta t \\cdot \\Delta f \\ge \\frac{1}{4\\pi}',
          meaning: 'dB reveals wide dynamic range; STFT trades time sharpness Δt against frequency sharpness Δf.',
          symbols: [
            { symbol: 'V_{\\text{ref}}', name: 'Reference amplitude (typically 1 V or full-scale)', unit: 'V' },
            { symbol: '\\Delta t', name: 'STFT time resolution', unit: 's' },
            { symbol: '\\Delta f', name: 'STFT frequency resolution', unit: 'Hz' }
          ]
        }
      ],
      figureRef: 'u2_fig8',
      figureCaption: 'Figure 2.8: STFT Spectrogram tracking a rising motor frequency chirp over time.',
      keyIdea:
        'Use **dB plots + Welch PSD** for steady-speed vibration and noise; use an **STFT Spectrogram** whenever machine speed ramps up or down.',
      workedExamples: [
        {
          title: 'Seeing a Weak −40 dB Bearing Tone',
          problem:
            'A shaft unbalance peak measures $1.00\\text{ V}$, while an early outer-race bearing defect sits at $0.01\\text{ V}$. Express the bearing defect relative to the shaft peak in decibels ($V_{\\text{ref}} = 1.00\\text{ V}$).',
          steps: [
            {
              label: 'Apply 20 log₁₀ Ratio',
              detail: 'Compute logarithmic ratio relative to $1.00\\text{ V}$:',
              math: '\\mathrm{Mag}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{0.01}{1.00}\\right) = 20(-2) = \\mathbf{-40\\text{ dB}}'
            }
          ],
          finalAnswer: '−40 dB (easily visible on a dB scale, nearly invisible at 1% height on a linear scale)',
          mechanicalNote: 'Always double-check whether a vibration standard specifies linear m/s², g, or dB ref 10⁻⁶ m/s².'
        }
      ],
      tryItYourself: {
        prompt:
          'Toggle between **Linear Magnitude** and **dB Scale** inside the FFT workbench below on the "Strong + weak harmonic" preset to see how dB exposes small tones clearly.',
        interactiveDemo: 'fft'
      },
      summaryTable: {
        headers: ['Visualization Tool', 'Best Use Case', 'Key Advantage'],
        rows: [
          ['dB Magnitude Spectrum', 'Wide amplitude ranges ($>40\\text{ dB}$)', 'Shows tiny bearing faults beside huge $1\\times$ RPM peaks'],
          ['Welch Averaged PSD', 'Steady-speed random or mixed noise', 'Reduces random spectral variance by averaging overlapping blocks'],
          ['STFT Spectrogram', 'Motor run-up / coast-down ramps', 'Tracks changing resonance frequencies across time']
        ]
      }
    }
  ],

  formulaSheet: [
    { section: '2.1', topic: 'Even & Odd Parts', tex: 'x_e(t) = \\frac{x(t)+x(-t)}{2},\\; x_o(t) = \\frac{x(t)-x(-t)}{2}', notes: 'Symmetric + antisymmetric split' },
    { section: '2.1', topic: 'Energy & Power', tex: 'E = \\int_{-\\infty}^{\\infty}|x(t)|^2 dt,\\; P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|x(t)|^2 dt', notes: 'Transients: E < ∞; Steady: P < ∞' },
    { section: '2.2', topic: 'Nyquist & Aliasing', tex: 'f_s > 2f_{\\max},\\; f_N = f_s/2,\\; f_{\\text{alias}} = |f_0 - m f_s|', notes: 'Condition before ADC!' },
    { section: '2.2', topic: 'Quantization & SNR', tex: '\\Delta V = \\frac{V_{\\text{FSR}}}{2^N},\\; \\sigma_q = \\frac{\\Delta V}{\\sqrt{12}},\\; \\mathrm{SNR} = 6.02N + 1.76\\text{ dB}', notes: 'Each bit adds ~6 dB' },
    { section: '2.3', topic: 'Differential CMRR', tex: '\\mathrm{CMRR}_{\\text{dB}} = 20\\log_{10}(A_d / A_{\\text{cm}})', notes: 'Rejects 50 Hz common-mode hum' },
    { section: '2.4', topic: 'Averaging & Convolution', tex: '\\sigma_{\\text{out}} = \\frac{\\sigma_{\\text{in}}}{\\sqrt{M}},\\; y[n] = \\sum_k x[k]h[n-k]', notes: 'Output length = Lx + Lh − 1' },
    { section: '2.5', topic: 'CTFT & Convolution Law', tex: 'X(\\omega) = \\int_{-\\infty}^{\\infty}x(t)e^{-j\\omega t}dt,\\; x*h \\leftrightarrow X\\cdot H', notes: 'Time conv ↔ Freq mult' },
    { section: '2.6', topic: 'DFT & Bin Resolution', tex: 'X[k] = \\sum_{n=0}^{N-1} x[n]e^{-j\\frac{2\\pi}{N}kn},\\; \\Delta f = \\frac{f_s}{N} = \\frac{1}{T}', notes: 'T = record length in s' },
    { section: '2.7', topic: 'FFT Butterfly & Speedup', tex: 'X[k] = E[k] \\pm W_N^k O[k],\\; \\text{Cost}: N^2 \\to N\\log_2 N', notes: 'Requires power-of-2 N' },
    { section: '2.8', topic: 'IDFT & Parseval Law', tex: 'x[n] = \\frac{1}{N}\\sum_{k=0}^{N-1}X[k]e^{+j\\frac{2\\pi}{N}kn},\\; \\sum |x|^2 = \\frac{1}{N}\\sum |X|^2', notes: 'Conserves total energy' },
    { section: '2.9', topic: 'dB Scale & Gabor Limit', tex: '\\mathrm{Mag}_{\\text{dB}} = 20\\log_{10}(|X|/V_{\\text{ref}}),\\; \\Delta t\\cdot\\Delta f \\ge \\frac{1}{4\\pi}', notes: 'STFT time-freq trade-off' }
  ],

  practiceQuestions: [
    {
      number: 1,
      section: '2.1',
      question: 'Prove whether a rectangular pulse of $3\\text{ V}$ lasting $2\\text{ s}$ is an Energy or Power signal.',
      finalAnswer: 'Energy signal: $E = 3^2 \\times 2 = 18\\text{ V}^2\\cdot\\text{s} < \\infty$, and $P = 0$.'
    },
    {
      number: 2,
      section: '2.2',
      question: 'A fan blade tone at $850\\text{ Hz}$ is sampled at $f_s = 1000\\text{ Hz}$ with no anti-aliasing filter. What false frequency appears?',
      finalAnswer: '$f_{\\text{alias}} = |850 - 1000| = 150\\text{ Hz}$.'
    },
    {
      number: 3,
      section: '2.2',
      question: 'A $14\\text{-bit}$ ADC covers a $0\\text{–}10\\text{ V}$ range. Find its quantization step $\\Delta V$, RMS noise $\\sigma_q$, and ideal $\\mathrm{SNR}$.',
      finalAnswer: '$\\Delta V = 10/16384 = 0.610\\text{ mV}$, $\\sigma_q = 0.176\\text{ mV}$, ideal $\\mathrm{SNR} = 86.04\\text{ dB}$.'
    },
    {
      number: 4,
      section: '2.3',
      question: 'You need an analog anti-aliasing filter before measuring sharp impact shock waves without ringing. Pick Butterworth, Chebyshev, or Bessel and state why.',
      finalAnswer: 'Bessel, because its constant group delay (linear phase) preserves sharp pulse shapes without overshoot.'
    },
    {
      number: 5,
      section: '2.4',
      question: 'Compute the linear convolution $y[n] = x[n] * h[n]$ for $x = [2, 1, 3]$ and $h = [1, 2]$.',
      finalAnswer: '$y = [2,\\; 5,\\; 5,\\; 6]$ (check: sum(x)×sum(h) = 6×3 = 18).'
    },
    {
      number: 6,
      section: '2.6',
      question: 'A DAQ acquires $N = 4096$ samples at $f_s = 10\\text{ kHz}$. Calculate the capture duration $T$ and bin spacing $\\Delta f$.',
      finalAnswer: '$T = 4096/10000 = 0.4096\\text{ s}$, $\\Delta f = 10000/4096 = 2.44\\text{ Hz}$.'
    },
    {
      number: 7,
      section: '2.6 & 2.8',
      question: 'Verify the 4-point DFT of $x = [2, 0, 2, 0]$ and use IDFT to recover $x[0]$.',
      finalAnswer: '$X = [4,\\; 0,\\; 4,\\; 0]$; $x[0] = \\frac{1}{4}(4 + 0 + 4 + 0) = 2$.'
    },
    {
      number: 8,
      section: '2.7 & 2.9',
      question: 'Compare $N^2$ vs. $N\\log_2 N$ operations at $N = 8192$, and calculate the $\\text{dB}$ drop of a $0.005\\text{ V}$ harmonic relative to a $5.0\\text{ V}$ peak.',
      finalAnswer: 'FFT speedup $= 8192/13 \\approx 630\\times$; harmonic level $= 20\\log_{10}(0.005/5.0) = -60\\text{ dB}$.'
    }
  ],

  resources: [
    {
      resource: '[Read: The Scientist and Engineer\'s Guide to Digital Signal Processing](https://www.dspguide.com)',
      useItFor: 'Core free textbook for clear intuition on sampling, filters, convolution, DFT, and FFT',
      sections: '2.1 to 2.8'
    },
    {
      resource: '[Try: Think DSP by Allen B. Downey](https://greenteapress.com/wp/think-dsp/)',
      useItFor: 'Hands-on Python and Jupyter labs for correlation, filtering, windowing, and spectra',
      sections: '2.4 to 2.8'
    },
    {
      resource: '[Watch: 3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY)',
      useItFor: 'Visual intuition hook explaining frequency winding before the CTFT integral',
      sections: '2.5 (start)'
    },
    {
      resource: '[Watch: Brian Douglas DSP and Control Videos](https://www.youtube.com/user/ControlLectures)',
      useItFor: 'Extra viewing on transforms, frequency response, and system intuition',
      sections: '2.5 to 2.8'
    },
    {
      resource: '[Read: NI Data Acquisition Resources](https://www.ni.com/en/shop/data-acquisition.html)',
      useItFor: 'Practical hardware guides on sampling, aliasing, and sensor signal conditioning',
      sections: '2.2 and 2.3'
    },
    {
      resource: '[Watch / Read: MIT OpenCourseWare Signals and Systems (RES.6-007)](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)',
      useItFor: 'Pick Lectures 2–3 (Signals), 8–9 (CTFT), 10–11 (DTFT/DFT), and Lecture 16 (Sampling)',
      sections: '2.1 and 2.5 to 2.8'
    }
  ]
};
