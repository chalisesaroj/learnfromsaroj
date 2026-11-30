/**
 * Unit II: Digital Signal Processing (10 hrs)
 * Course: MEC 232 — Instrumentation & Measurement (BE Mechanical, IOE Pulchowk)
 * Author: Er. Saroj Chalise
 * Reference: https://chalisesaroj.github.io/learnfromsaroj/
 *
 * Beginner-Friendly & Teacher-Ready Design:
 * - Zero assumed DSP background: every topic begins with an everyday analogy BEFORE math
 * - Clear 4-beat flow per section:
 *     1. Why this matters (everyday story + physical motivation)
 *     2. Plain-English mental model (analogy / simple picture, zero heavy jargon)
 *     3. Simple formula + step-by-step worked example + visual diagram / interactive demo
 *     4. Common mistakes (in 2.2, 2.4, 2.6, 2.8) + Check yourself (quick Q&A)
 * - Every slide's speakerNotes includes a ready-to-read "SAY IN CLASS" script & "BOARD/DEMO TIP"
 *
 * Exact 10-Hour Syllabus Time Plan:
 *   2.1 Types of signals (1.0 hr)
 *   2.2 Acquisition and properties of digital signals (2.0 hrs)
 *   2.3 Signal conditioning (1.5 hrs)
 *   2.4 Signal processing techniques (1.5 hrs)
 *   2.5 Fourier transform (1.0 hr)
 *   2.6 Discrete Fourier transform (1.0 hr)
 *   2.7 Fast Fourier transform (1.0 hr)
 *   2.8 Inverse Fourier transform (0.5 hr)
 *   2.9 Processing and presentation of data (0.5 hr)
 */

import { SlideData } from '../types/chapterDeck';

export const UNIT2_SLIDES_DATA: SlideData[] = [
  // ===========================================================================
  // COVER, BIG-PICTURE STORY, OUTCOMES & 10-HOUR ROADMAP
  // ===========================================================================
  {
    id: 1,
    title: "Unit II: Digital Signal Processing",
    subtitle: "From Shaking Machines to Clear Computer Numbers — Made Simple (10 Hours · Sections 2.1–2.9)",
    sectionTag: "Unit II · 10 Hours",
    type: "title",
    speakerNotes:
      "SAY IN CLASS: 'Welcome to Unit II! Many people think Digital Signal Processing is scary math, so in this unit we will learn every single idea first through everyday pictures—like bicycle wheels, rulers, and fruit smoothies—and only write down simple math once the picture makes 100% sense.'\nBOARD TIP: Press 'S' on your keyboard to keep these teaching scripts visible in Presenter View, and look for the 'Launch Interactive Demo' buttons in 2.2, 2.6, and 2.7."
  },
  {
    id: 2,
    title: "The Whole Story in 60 Seconds (No Math Yet!)",
    subtitle: "Think of measuring a machine like making and tasting a fruit smoothie",
    sectionTag: "Big Picture",
    type: "analogy",
    analogy: {
      everydayConcept: "Taking Snapshots of Nature, Cleaning Them, and Reading the Recipe",
      technicalMapping:
        "1) A vibrating motor is a continuous story (2.1). 2) A computer takes fast snapshots & rounds heights onto whole ruler marks (2.2). 3) Filters wash away mud/50 Hz hum (2.3–2.4). 4) Fourier acts like tasting a blended smoothie and naming each fruit inside (2.5–2.7), and Inverse Fourier rebuilds the drink (2.8) for clean charts (2.9).",
      whyItWorks:
        "Computers only understand lists of whole numbers—not smooth physical wires. Every step in this chapter simply helps a computer capture reality safely and tell us what is happening inside a machine.",
      limitsOfAnalogy:
        "Smoothies are tasted once; vibrating machinery changes every millisecond, so computers repeat these steps continuously."
    },
    speakerNotes:
      "SAY IN CLASS: 'Before looking at any equations, here is the entire 10-hour chapter in plain English. A sensor wire gives us a smooth electrical wiggle. A computer cannot hold smooth lines—it only holds lists of numbers. So we take snapshots, round them, clean them, and ask what frequencies are hiding inside.'\nBOARD TIP: Draw a simple 4-box arrow on the board: [Shaking Motor] -> [Snapshots & Numbers] -> [Clean Noise] -> [Which Frequency Shakes?]."
  },
  {
    id: 3,
    title: "Unit II Learning Outcomes",
    subtitle: "Five practical skills you will gain in this 10-hour chapter",
    sectionTag: "Course Outcomes",
    type: "objectives",
    bullets: [
      "**1. Know Your Signal (2.1)**: Tell apart smooth, sampled, digital, repeating, random, and pulse signals.",
      "**2. Capture Safely (2.2)**: Pick snapshot speed (sampling) and ruler fineness (ADC bits) without fake ghost waves.",
      "**3. Clean Before Digitizing (2.3)**: Boost weak sensor volts, block 50 Hz power hum, and prevent aliasing.",
      "**4. Process & Transform (2.4–2.8)**: Smooth noisy readings, find echoes, filter signals, and convert between time & frequency (Fourier, DFT, FFT, IDFT).",
      "**5. Plot Clearly (2.9)**: Read vibration plots in Hz, dB, Welch PSD, and speed spectrograms accurately."
    ],
    takeaway: "Every formula answers one simple engineering question: 'Is my computer seeing the real machine, or is it being fooled?'",
    speakerNotes:
      "SAY IN CLASS: 'Here are our 5 course goals. By the end, if someone hands you an accelerometer or strain gauge hooked to a computer, you will know what settings to choose and why.'\nBOARD TIP: Point out that we never jump into formulas without first explaining why an engineer needs them."
  },
  {
    id: 4,
    title: "10-Hour Teaching Plan (Sections 2.1 – 2.9)",
    subtitle: "Step-by-step pace from basic signals to vibration spectra",
    sectionTag: "10-Hour Plan",
    type: "roadmap",
    columns: {
      left: [
        "**2.1 Types of Signals (1.0 hr)**: Smooth vs. dots vs. binary numbers; flashes vs. steady waves.",
        "**2.2 Digital Acquisition (2.0 hrs)**: Snapshot speed (Nyquist), ghost waves (aliasing), ruler steps (ADC bits).",
        "**2.3 Signal Conditioning (1.5 hrs)**: Boosting microvolts, canceling 50 Hz hum, pre-filters & safety isolation.",
        "**2.4 Processing Techniques (1.5 hrs)**: Averaging noise away, sliding stamps (convolution), echo finding, filters."
      ],
      right: [
        "**2.5 Fourier Transform (1.0 hr)**: Finding ingredients inside a blended wave (watch 3Blue1Brown!).",
        "**2.6 Discrete Fourier Transform (1.0 hr)**: Doing Fourier on a finite list of computer numbers + windowing.",
        "**2.7 Fast Fourier Transform (1.0 hr)**: A smart shortcut giving the exact same answer 100× to 4000× faster.",
        "**2.8 IDFT (0.5 hr) & 2.9 Presentation (0.5 hr)**: Turning spectra back into waves; dB & run-up heatmaps."
      ]
    },
    takeaway: "Total = 1.0 + 2.0 + 1.5 + 1.5 + 1.0 + 1.0 + 1.0 + 0.5 + 0.5 = 10.0 hours.",
    speakerNotes:
      "SAY IN CLASS: 'Notice we spend 3.5 hours on Sections 2.2 and 2.3—because if you capture bad numbers at the start, no math on Earth can fix them later.'\nBOARD TIP: Reassure students who dislike heavy calculus: most of Unit II relies on simple multiplication, sums, and visual patterns."
  },

  // ===========================================================================
  // SECTION 2.1: TYPES OF SIGNALS (1.0 HOUR)
  // ===========================================================================
  {
    id: 5,
    title: "2.1 Why This Matters: Not All Signals Behave the Same",
    subtitle: "Why a thermometer, a spinning fan, and a hammer knock need different settings",
    sectionTag: "2.1 Types of Signals (1h)",
    type: "why-matters",
    bullets: [
      "**What is a Signal?** Just a changing measurement over time—like room temperature or floor vibration.",
      "**Slow Boiler Temperature**: Changes gently over minutes.",
      "**Spinning Electric Motor**: Shakes back and forth smoothly 50 times every second.",
      "**One-Time Hammer Tap**: Spikes once and fades back to quiet.",
      "**Why Classify?** You would not use the same camera speed to photograph a snail, a ceiling fan, and a lightning bolt."
    ],
    equation: "\\text{Physical Wiggle } x(t) \\xrightarrow{\\text{Take Snapshots}} \\text{Sample List } x(nT_s) \\xrightarrow{\\text{Round to Whole Steps}} \\text{Digital Numbers } x[n]",
    takeaway: "Before touching electronics or code, look at your signal and ask: Is it smooth or numbers? Does it repeat? Does it fade out?",
    speakerNotes:
      "SAY IN CLASS: 'Start simple: a signal is just information changing over time. Ask the class: how is a boiling pot's temperature different from a bicycle wheel's wobble or a clap of thunder? One is slow and steady, one repeats, one is a quick flash. Knowing which one you have tells you how to measure it.'\nBOARD TIP: Write those three examples (thermometer, spinning motor, hammer tap) on the board."
  },
  {
    id: 6,
    title: "Plain-English Picture: Analog vs. Discrete vs. Digital",
    subtitle: "Understanding what 'digital' actually means—with a notebook and pencil",
    sectionTag: "2.1 Types of Signals (1h)",
    type: "analogy",
    analogy: {
      everydayConcept: "Drawing a Bird's Flight vs. Writing Numbers in a Notebook",
      technicalMapping:
        "1) Analog: Tracing the bird's smooth, unbroken flight line on blank paper (no gaps in time, no rounding). 2) Discrete-time: Marking a dot on the paper once every 1 second (sliced time, exact height). 3) Digital: Checking height every 1 second AND rounding it to the nearest whole meter (e.g., 12 m, 14 m) to type into Excel.",
      whyItWorks:
        "A computer chip has finite clock ticks (time slices) and finite memory boxes (whole numbers/bits). Turning smooth nature into computer data ALWAYS takes those two steps: slice time, then round height.",
      limitsOfAnalogy:
        "Real engineering ADCs click thousands of times per second and round into thousands of steps, not once per second."
    },
    speakerNotes:
      "SAY IN CLASS: 'If anyone ever feels confused by the word DIGITAL, remember this: Digital just means TWO things happened—you chopped time into snapshots, AND you rounded heights into whole-number steps. If you only chop time without rounding heights, that is called Discrete-Time (like holding a voltage on a capacitor before reading it).' \nBOARD TIP: Sketch a smooth wavy line -> dots along it -> staircase rounded numbers next to it."
  },
  {
    id: 7,
    title: "Quick Comparison: Analog vs. Discrete-Time vs. Digital",
    subtitle: "How computers bridge smooth physics and whole-number lists",
    sectionTag: "2.1 Types of Signals (1h)",
    type: "comparison-table",
    comparisonTable: {
      headers: ["Signal Type", "Time (Horizontal Axis)", "Height (Vertical Axis)", "Everyday / Lab Example"],
      rows: [
        ["Analog", "Smooth & unbroken ($t$)", "Smooth & unrounded", "Raw thermocouple voltage coming off a wire"],
        ["Discrete-Time", "Fixed ticks only ($n T_s$)", "Still unrounded voltage", "Voltage frozen in a Sample-and-Hold capacitor"],
        ["Digital", "Fixed ticks only ($n$)", "Rounded to $2^N$ binary steps", "Saved `.csv` numbers inside a microcontroller"]
      ],
      verdict: "Remember: Discrete-time = chopped time only; Digital = chopped time + rounded amplitude."
    },
    speakerNotes:
      "SAY IN CLASS: 'Look at row 2 carefully—this is a favorite exam question. When a switch freezes a voltage every 1 millisecond onto a tiny capacitor, time is discrete, but height is still analog voltage. Only when the ADC gives it a binary code does it become digital.'\nBOARD TIP: Point to the Horizontal vs. Vertical column headers to make the distinction effortless."
  },
  {
    id: 8,
    title: "Four Simple Questions to Classify Any Signal",
    subtitle: "Predictable or random? Repeating or one-time?",
    sectionTag: "2.1 Types of Signals (1h)",
    type: "types",
    typesGrid: [
      {
        typeName: "1. Deterministic (Predictable)",
        badge: "Follows a Rule",
        description: "You can write a formula and predict tomorrow's value exactly.",
        keyFeature: "Smooth motor wobble $A\\sin(2\\pi f_0 t)$",
        example: "Healthy fan spinning at steady 1500 RPM"
      },
      {
        typeName: "2. Random (Unpredictable)",
        badge: "No Exact Formula",
        description: "Jumps unpredictably; we can only describe its average and spread.",
        keyFeature: "Needs averages / statistics",
        example: "Turbulent water hiss or sensor static noise"
      },
      {
        typeName: "3. Periodic (Repeating)",
        badge: "Loops Every T₀",
        description: "Exact same pattern repeats over and over every $T_0$ seconds.",
        keyFeature: "$x(t + T_0) = x(t)$",
        example: "Piston firing cycle in a steady engine"
      },
      {
        typeName: "4. Aperiodic (One-Time)",
        badge: "Happens Once",
        description: "Starts, happens, and never repeats in the exact same way.",
        keyFeature: "Often a short bump or drift",
        example: "Drop-hammer hit on a bridge beam"
      }
    ],
    speakerNotes:
      "SAY IN CLASS: 'Think of Deterministic like a train schedule—you know where it will be at 4:05 PM. Random is like raindrops hitting a tin roof—you cannot predict the next drop, only how hard it is raining on average. Periodic means it repeats in a loop; Aperiodic means it happens once.'\nBOARD TIP: Ask students: is room static noise deterministic or random? (Random!)."
  },
  {
    id: 9,
    title: "Visualizing Signal Types + Symmetric Mirror Split",
    subtitle: "Every waveform splits into a mirror-symmetric part and a flipped part",
    sectionTag: "2.1 Types of Signals (1h)",
    type: "figure",
    figureKey: "u2_fig1",
    figureCaption: "Visual guide to continuous vs discrete, periodic vs transient, random, and mirror-symmetric (even/odd) parts.",
    equation: "x_e(t) = \\frac{x(t) + x(-t)}{2}, \\qquad x_o(t) = \\frac{x(t) - x(-t)}{2}",
    takeaway: "**Even ($x_e$)** folds symmetrically like the letter **M** (cosine-like); **Odd ($x_o$)** flips upside down across zero like the letter **S** (sine-like).",
    speakerNotes:
      "SAY IN CLASS: 'Walk students through the 4 boxes on screen. Then mention the bottom math gently: any wiggly shape can be split into two halves—one symmetric left-to-right like a butterfly (Even), and one inverted across zero like an S-curve (Odd). We use that later when we study Fourier!' \nREAD: DSP Guide Ch. 2 & 5 (https://www.dspguide.com)."
  },
  {
    id: 10,
    title: "Energy vs. Power Signals: Fireworks vs. Ceiling Fan",
    subtitle: "A simple rule to tell short bursts apart from non-stop machines",
    sectionTag: "2.1 Types of Signals (1h)",
    type: "formula",
    formulaBlock: {
      equation: "E = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt, \\qquad P = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |x(t)|^2\\,dt",
      label: "Energy (Total) vs. Power (Average per Second)",
      description: "x(t) = signal voltage (V); E = total squared area over all time (V²·s); P = average squared height per second (V²).",
      symbols: [
        { symbol: "E", name: "Total Signal Energy", unit: "V²·s", description: "Finite for short pulses (like a fireworks pop); ∞ for waves that never stop" },
        { symbol: "P", name: "Average Power (Energy per sec)", unit: "V²", description: "Finite for non-stop waves (like a ceiling fan or 50 Hz wall power); 0 for short bursts" }
      ]
    },
    bullets: [
      "**Fireworks Analogy (Energy Signal)**: Burns out after 2 seconds. Total energy is finite ($E < \\infty$), so average power spread over eternity is **0** ($P=0$). Example: hammer strike $5e^{-2t}u(t) \\implies E = 6.25\\text{ V}^2\\text{s}$.",
      "**Ceiling Fan Analogy (Power Signal)**: Runs forever. Total energy adds up to $\\infty$, so we ask *energy per second* instead. Unit step $u(t) = 1\\text{ V}$ for $t\\ge 0$ gives $P = 0.5\\text{ V}^2$.",
      "**Extra Guides**: [Read: DSP Guide (dspguide.com)](https://www.dspguide.com) · [Watch / Read: MIT OCW Lectures 2–3](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)"
    ],
    takeaway: "Short pulses that die away = **Energy signals**. Ongoing waves that stay running = **Power signals**.",
    speakerNotes:
      "SAY IN CLASS: 'Forget the integral scary look for 10 seconds! Just think: Energy = total battery used over all eternity. Power = watts per second right now. A camera flash uses a small finite amount of battery (Energy signal), but its average over 100 years is zero. A wall socket stays on forever (total energy = infinite), so we measure its steady watts per second (Power signal)!'\nBOARD TIP: Write 'Flash / Hammer = Energy ($E$ finite, $P=0$)' and 'Fan / Wall 50 Hz = Power ($E=\\infty$, $P$ finite)'."
  },
  {
    id: 11,
    title: "2.1 Check Yourself: Types of Signals",
    subtitle: "3 quick questions (try answering out loud before clicking Reveal Answers)",
    sectionTag: "2.1 Types of Signals (1h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** You measure voltage every $1\\text{ ms}$, but you haven't rounded it into binary numbers yet. Is it **analog**, **discrete-time**, or **digital**?",
      "**Q2.** Which one is an **Energy** signal and which is a **Power** signal: (a) a single hammer tap on a steel pipe, (b) a motor humming non-stop at $50\\text{ Hz}$?",
      "**Q3.** If $x[-1] = 2$, $x[0] = 4$, $x[1] = 0$, what is the even (symmetric) value $x_e[1]$?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: Discrete-time! Time is sliced every 1 ms, but the voltage is not yet quantized into digital numbers.\nQ2: Hammer tap = Energy signal (stops quickly, finite energy). Non-stop 50 Hz hum = Power signal (infinite total energy, steady power per second).\nQ3: x_e[1] = (x[1] + x[-1]) / 2 = (0 + 2) / 2 = 1. (Notice x_o[1] = (0 - 2)/2 = -1, and 1 + (-1) = 0 = x[1]!)",
    takeaway: "Pause for 60 seconds so students discuss, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.2: ACQUISITION AND PROPERTIES OF DIGITAL SIGNALS (2.0 HOURS)
  // ===========================================================================
  {
    id: 12,
    title: "2.2 Why This Matters: Fooling the Computer with Bad Capture",
    subtitle: "Two things can go wrong when converting nature into computer numbers",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "why-matters",
    bullets: [
      "**Problem 1 — Clicking Too Slowly**: Just like slow movie cameras make car wheels look like they spin backward, slow sampling invents fake slow vibrations (**aliasing**).",
      "**Problem 2 — Using a Coarse Ruler**: Rounding sensor volts to big clumsy steps hides small cracks or tiny temperature shifts (**quantization**).",
      "**The Costly Trap**: Once data is saved too slowly or rounded too coarsely, no computer software can ever recover the lost truth.",
      "**Goal of Section 2.2**: Learn two super simple rules—how fast to click ($f_s$) and how fine your voltage ruler must be ($N$ bits)."
    ],
    equation: "\\text{Rule 1 (Speed): } f_s > 2\\,f_{\\max} \\qquad\\qquad \\text{Rule 2 (Ruler Step): } \\Delta V = \\frac{V_{\\text{FSR}}}{2^N}",
    takeaway: "Good digital capture comes down to two choices: snapshot speed ($f_s$) and ruler fineness ($N$ bits).",
    speakerNotes:
      "SAY IN CLASS: 'Section 2.2 takes 2 hours because it covers the two biggest mistakes engineers make with data acquisition. Ask the class: have you ever seen a car wheel or helicopter blade in a YouTube video look frozen or spinning backward? That is aliasing—literally happening inside your camera because of slow frame rate!'"
  },
  {
    id: 13,
    title: "Plain-English Picture 1: Sampling & Fake Backward Wheels",
    subtitle: "Why you must take more than 2 snapshots per wiggle",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "analogy",
    analogy: {
      everydayConcept: "Taking Photos of a Clock Hand Spinning Once Every Second",
      technicalMapping:
        "If the hand makes 1 full turn per second (1 Hz) and you snap only 1 photo per second, it always looks frozen at 12 o'clock (0 Hz)! If you snap 0.9 photos per second, it looks like it is creeping backward! To clearly see which way and how fast it turns, you MUST snap more than 2 photos per full turn (Nyquist Rule: fs > 2·fmax).",
      whyItWorks:
        "Two dots per cycle is the bare mathematical limit to avoid confusing fast and slow circles; real engineers take 5 to 10 snapshots per cycle so the curve looks smooth.",
      limitsOfAnalogy:
        "Clock hands go around circles, while vibrations go up and down—but mathematically up-and-down sine waves come straight from spinning circles!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Hold up a pen or draw a clock on the board. Tell students: suppose a wheel spins 10 times a second, and I blink open my eyes 10 times a second. Where is the spoke every time I look? In the exact same spot! My brain thinks the wheel stopped moving. That illusion is called Aliasing.'\nBOARD TIP: Draw a high sine wave with only 3 widely spaced dots—connect those 3 dots and show they trace a fake slow sine wave!",
    youtubeVideo: {
      videoId: 'yWqrx08UeUs',
      title: 'Sampling, Aliasing & Nyquist Theorem',
      channel: '0612 TV w/ NERDfirst',
      topicNote: 'See why slow sampling makes fast oscillations appear as slow fake waves.'
    }
  },
  {
    id: 14,
    title: "Nyquist Rule & Aliasing Formula (Plain Symbol Guide)",
    subtitle: "How to check if your snapshot speed is fast enough",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "formula",
    formulaBlock: {
      equation: "f_s > 2\\,f_{\\max}, \\qquad f_N = \\frac{f_s}{2}, \\qquad f_{\\text{alias}} = |f_0 - m \\cdot f_s|",
      label: "How Fast Must We Sample?",
      description: "fs = snapshots per second (Hz); fmax = fastest real wiggle (Hz); fN = folding mirror limit (fs/2); falias = fake frequency seen if too slow.",
      symbols: [
        { symbol: "f_s", name: "Sampling Rate", unit: "Hz", description: "How many photos/samples the ADC grabs every 1 second" },
        { symbol: "f_N", name: "Nyquist Limit (fs/2)", unit: "Hz", description: "The speed limit—any signal faster than fN wraps backward!" },
        { symbol: "f_{\\text{alias}}", name: "Fake Alias Frequency", unit: "Hz", description: "Pick integer m (1, 2, ...) closest to f0 to find where it folds" }
      ]
    },
    bullets: [
      "**Safe Workshop Rule**: Always set your sampling rate $f_s$ to **$5\\times$ to $10\\times$ higher** than the fastest vibration you care about.",
      "**Further Reading**: [Read: NI Data Acquisition Resources](https://www.ni.com/en/shop/data-acquisition.html) · [Watch: MIT OCW Lecture 16 (Sampling)](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)"
    ],
    takeaway: "Think of $f_s / 2$ as the folding mirror: anything faster than $f_s / 2$ bounces back as a fake lower frequency.",
    speakerNotes:
      "SAY IN CLASS: 'Translate every letter out loud: fs is how many times per second our box takes a voltage reading. fN is half of that—our speed limit. If a gear vibrates faster than fN, it doesn't disappear—it puts on a disguise and shows up at falias = |f0 - m·fs|.'\nBOARD TIP: Write: 'Example mental check: Speed limit = 500 Hz. If a car goes 700 Hz, it folds back by |700 - 1000| = 300 Hz!'"
  },
  {
    id: 15,
    title: "Worked Example & Live Toy: 700 Hz Tone Sampled at 1000 Hz",
    subtitle: "Drag the sliders below—no DSP background needed to see aliasing happen!",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "worked-example",
    interactiveLabRef: "dsp_sampling",
    workedExample: {
      problem: "A gearbox vibrates at $700\\text{ Hz}$, but our data card only takes $1000$ snapshots per second ($f_s = 1000\\text{ Hz}$). What fake frequency will appear on screen?",
      given: {
        "Real Vibration Speed (f₀)": "700 Hz  (wiggles 700 times/sec)",
        "Snapshot Speed (fₛ)": "1000 Hz  (1000 dots/sec)",
        "Speed Limit (f_N = fₛ/2)": "500 Hz"
      },
      steps: [
        {
          stepNumber: 1,
          title: "Is 700 Hz Over the 500 Hz Speed Limit?",
          explanation: "Yes! Because $700 > 500$, the computer cannot keep up and will draw a fake slow wave:",
          math: "f_0 = 700\\text{ Hz} > f_N = 500\\text{ Hz} \\implies \\text{Aliasing happens!}"
        },
        {
          stepNumber: 2,
          title: "Find the Fake Frequency (Subtract fₛ = 1000)",
          explanation: "Compute distance from the nearest multiple of $1000\\text{ Hz}$ ($m = 1$):",
          math: "f_{\\text{alias}} = |700 - 1000| = \\mathbf{300\\text{ Hz}}"
        }
      ],
      finalAnswer: "Fake frequency = 300 Hz (computer thinks the gear shakes at 300 Hz!)",
      practicalInsight: "Click 'Launch Interactive Demo' right now: press the '700 Hz @ 1000 Hz' button and watch the red dashed 300 Hz wave hit EVERY green sample dot!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Don't take my word for it—let's click Launch Interactive Demo together right now! Look at the green dots. Both the fast blue 700 Hz curve AND the slow dashed red 300 Hz curve pass through the EXACT same dots. If you only saved the green dots, how could a computer tell them apart? It can't!'\nDEMO TIP: Click '700 Hz @ 1000 Hz' preset, then slide Sampling Rate up to 2200 Hz to watch the red alias warning vanish."
  },
  {
    id: 16,
    title: "Visualizing Nyquist & Aliasing Mirror",
    subtitle: "Why fast sampling preserves truth while slow sampling folds backward",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "figure",
    figureKey: "u2_fig2",
    figureCaption: "Adequate sampling (top/left) vs. undersampled fake alias wave (bottom/right).",
    takeaway: "Always sample fast enough AND filter out unwanted high frequencies *before* taking snapshots.",
    speakerNotes:
      "SAY IN CLASS: 'Look at this figure side-by-side: on the left, lots of dots trace the real shape easily. On the right, too few dots trace a completely different slower line.'\nBOARD TIP: Point to the frequency mirror at fs/2."
  },
  {
    id: 17,
    title: "Plain-English Picture 2: What Do 'ADC Bits' Mean?",
    subtitle: "Think of measuring your height with a rough yardstick vs. a fine ruler",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "analogy",
    analogy: {
      everydayConcept: "Cutting a 5-Meter Wall into Equal Ruler Ticks",
      technicalMapping:
        "An ADC (Analog-to-Digital Converter) is just an automatic voltage ruler. A 3-bit ADC only has 2³ = 8 ruler marks (huge clumsy steps!). A 10-bit ADC has 2¹⁰ = 1,024 fine marks. A 12-bit ADC has 2¹² = 4,096 ultra-fine marks.",
      whyItWorks:
        "Every reading has to snap to the nearest ruler tick. More bits = closer ticks = tiny rounding error (quantization noise) = clearer measurement of weak signals!",
      limitsOfAnalogy:
        "A real ruler has equally spaced printed ink marks; electronic ADCs use binary switches inside silicon, but the step size math (Span ÷ Number of Ticks) is 100% identical!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Whenever someone says 10-bit or 12-bit ADC, don't freeze at the word BIT! Just do 2 to the power of N in your head: 10-bit means a ruler with 1,024 marks; 12-bit means a ruler with 4,096 marks. Take your max voltage—say 5 Volts—and divide by the number of marks. That gives you the size of ONE tiny step!' \nBOARD TIP: Write '3-bit = 8 steps', '10-bit = 1024 steps', '12-bit = 4096 steps'.",
    youtubeVideo: {
      videoId: 'HicZcgdGxZY',
      title: 'Introduction to ADC and DAC',
      channel: 'ALL ABOUT ELECTRONICS',
      topicNote: 'Step-by-step walk-through of ADC bits, quantization step size, and voltage resolution.'
    }
  },
  {
    id: 18,
    title: "Step Size (LSB), Rounding Noise & SNR Formula",
    subtitle: "How to tell how tiny a change your ADC can actually notice",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "formula",
    formulaBlock: {
      equation: "\\Delta V = \\frac{V_{\\text{FSR}}}{2^N}, \\qquad \\sigma_q = \\frac{\\Delta V}{\\sqrt{12}}, \\qquad \\mathrm{SNR} = 6.02\\,N + 1.76\\text{ dB}",
      label: "Voltage Step & Cleanliness (SNR)",
      description: "VFSR = total voltage span (e.g. 5 V); N = number of ADC bits; ΔV = smallest step size; σq = average rounding jitter; SNR = signal clarity score in decibels.",
      symbols: [
        { symbol: "\\Delta V", name: "Smallest Step (1 LSB)", unit: "V or mV", description: "Span ÷ number of levels (2^N). Changes smaller than ΔV look invisible!" },
        { symbol: "\\sigma_q", name: "Rounding Noise RMS", unit: "V", description: "Average error from snapping smooth volts to nearest ruler tick" },
        { symbol: "\\mathrm{SNR}", name: "Signal-to-Noise Ratio", unit: "dB", description: "How loud the signal is vs. rounding noise; each extra bit adds ~6 dB!" }
      ]
    },
    bullets: [
      "**Clock Jitter Note**: Clock timing also has to stay steady (jitter $\\Delta t_j < 1/(2\\pi f_{\\max} 2^N)$) so fast waves don't wobble while you take each snapshot."
    ],
    takeaway: "Easy mental rule: **Every extra bit doubles your ruler marks and improves clarity (SNR) by +6 dB.**",
    speakerNotes:
      "SAY IN CLASS: 'There are only three tiny formulas here: Step size is just Range divided by 2^N. Noise is Step size divided by √12 (about 0.29 of a step). And SNR is 6.02 times N plus 1.76. Easy rule to memorize: 1 extra bit = 2× finer ruler = +6 dB cleaner!' \nBOARD TIP: Walk through why VFSR / 2^N makes total intuitive sense—like dividing a 100 cm stick into 100 parts = 1 cm each."
  },
  {
    id: 19,
    title: "Worked Example & Live Toy: 12-Bit (5 V) vs. 10-Bit (3.3 V) ADCs",
    subtitle: "Plug real numbers into the ruler formula + test bits live",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "worked-example",
    interactiveLabRef: "dsp_quantization",
    workedExample: {
      problem: "Compare an industrial **12-bit, 5 V** DAQ card against a standard **10-bit, 3.3 V** microcontroller (like an Arduino). Find each step size $\\Delta V$ and ideal $\\mathrm{SNR}$.",
      given: {
        "DAQ Card (12-bit)": "N = 12 bits  →  2¹² = 4,096 ticks across 5.0 V",
        "Microcontroller (10-bit)": "N = 10 bits  →  2¹⁰ = 1,024 ticks across 3.3 V"
      },
      steps: [
        {
          stepNumber: 1,
          title: "12-Bit Card Across 5 V Range",
          explanation: "Divide $5.0\\text{ V}$ by $4096$ ticks, and plug $N=12$ into SNR:",
          math: "\\Delta V = \\frac{5.0}{4096} \\approx \\mathbf{1.22\\text{ mV}}, \\qquad \\mathrm{SNR} = 6.02(12) + 1.76 \\approx \\mathbf{74\\text{ dB}} \\;(74.00\\text{ dB})"
        },
        {
          stepNumber: 2,
          title: "10-Bit Microcontroller Across 3.3 V Range",
          explanation: "Divide $3.3\\text{ V}$ by $1024$ ticks, and plug $N=10$ into SNR:",
          math: "\\Delta V = \\frac{3.3}{1024} \\approx \\mathbf{3.22\\text{ mV}}, \\qquad \\mathrm{SNR} = 6.02(10) + 1.76 = \\mathbf{61.96\\text{ dB}}"
        }
      ],
      finalAnswer: "12-bit (5 V): 1.22 mV step & ~74 dB | 10-bit (3.3 V): 3.22 mV step & 61.96 dB",
      practicalInsight: "Click 'Launch Interactive Demo' below! Slide bits from 3-bit up to 12-bit and watch the choppy staircase turn smooth and the orange error line vanish."
    },
    speakerNotes:
      "SAY IN CLASS: 'Let's do both examples slowly on the board. Notice a 10-bit Arduino takes 3.22 mV steps. A thermocouple only changes 0.04 mV per °C! That means without a booster amplifier, the Arduino wouldn't even notice an 80 °C temperature jump—it would sit frozen on one staircase step!' \nDEMO TIP: Launch the Quantization demo and switch between '3-bit', '10-bit · 3.3 V', and '12-bit · 5 V' presets."
  },
  {
    id: 20,
    title: "Visualizing ADC Bit Depth: 8-Bit vs. 12-Bit vs. 16-Bit vs. 24-Bit",
    subtitle: "Why finer rulers cost more but reveal much quieter details",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "figure",
    figureKey: "u2_fig_quantization_bits",
    figureCaption: "Comparing ADC bit depths across real mechanical and acoustic sensors.",
    takeaway: "8-bit is only for rough ON/OFF checks; 12-bit fits motor controls; 16-to-24-bit fits tiny strain gauges and acoustics.",
    speakerNotes:
      "SAY IN CLASS: 'Point out that every jump in bits shrinks the blind step size dramatically. 24-bit divides 5 Volts into 16.7 million tiny steps!'"
  },
  {
    id: 21,
    title: "Common Mistakes in 2.2: Digital Acquisition",
    subtitle: "Four classic traps anyone new to digital capture falls into",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "misconceptions",
    bullets: [
      "**'I can fix aliasing later in Python/MATLAB'**: False! Once 700 Hz becomes 300 Hz dots, no software knows it used to be 700 Hz.",
      "**'Exactly 2× speed is safe enough'**: False! At literally $2\\times$, snapshots can land right on the zero crossings and see flat $0\\text{ V}$! Leave $5\\times$–$10\\times$ margin.",
      "**'More bits = accurate sensor'**: False! A 24-bit ruler only adds fine tick marks—if your sensor is uncalibrated or drifted, all 24 bits are precisely wrong.",
      "**'Plug tiny sensors straight into the ADC'**: False! A $\\pm 5\\text{ mV}$ sensor on a $0\\text{–}5\\text{ V}$ ADC wastes 99.8% of the ruler."
    ],
    speakerNotes:
      "SAY IN CLASS: 'Read these 4 traps like warning signs on a highway. Highlight Trap #4—if your sensor only reaches 5 mV out of a 5 V box, boost it with an amplifier first! That leads us straight into Section 2.3.'"
  },
  {
    id: 22,
    title: "2.2 Check Yourself: Sampling & Quantization",
    subtitle: "Quick sanity check before moving to hardware cleanup",
    sectionTag: "2.2 Digital Acquisition (2h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** A pump rattles at $1800\\text{ Hz}$, and your card samples at $2000\\text{ Hz}$. What fake frequency shows up?",
      "**Q2.** How many ruler ticks does an $8\\text{-bit}$ ADC have? If its span is $0\\text{–}5\\text{ V}$, roughly how big is one step ($5 / 256$)?",
      "**Q3.** If you add 2 extra bits to an ADC (say 10-bit $\\to$ 12-bit), by how many $\\text{dB}$ does ideal $\\mathrm{SNR}$ go up?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: |1800 - 2000| = 200 Hz! (Speed limit was 2000/2 = 1000 Hz, so 1800 Hz folded down to 200 Hz.)\nQ2: 2⁸ = 256 ticks; 5 V / 256 ≈ 19.5 mV per step.\nQ3: Each extra bit adds ~6 dB, so 2 bits add about +12 dB (actually 12.04 dB).",
    takeaway: "Give students 60 seconds to work these out, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.3: SIGNAL CONDITIONING (1.5 HOURS)
  // ===========================================================================
  {
    id: 23,
    title: "2.3 Why This Matters: Preparing Weak Sensors for the Real World",
    subtitle: "Raw factory signals are too tiny, too noisy, and sometimes electrically unsafe",
    sectionTag: "2.3 Signal Conditioning (1.5h)",
    type: "why-matters",
    bullets: [
      "**Too Quiet**: A strain gauge changes by just a few millivolts—like whispering across a noisy workshop.",
      "**50 Hz Wall Power Hum**: Factory cables act like radio antennas picking up loud 50 Hz mains noise.",
      "**High-Frequency Spikes**: Nearby welders or motor drives add fast kHz crackles that will alias inside the ADC.",
      "**Unsafe Ground Voltages**: Heavy machinery grounds can differ by volts or more, risking your laptop's USB port."
    ],
    equation: "\\text{Tiny/Noisy Sensor} \\xrightarrow{\\text{1. Boost} \\;\\to\\; \\text{2. Pre-Filter} \\;\\to\\; \\text{3. Isolate}} \\text{Clean } 0\\text{–}5\\text{ V for ADC}",
    takeaway: "**Signal conditioning** simply washes, amplifies, and protects an analog signal *before* the ADC takes snapshots.",
    speakerNotes:
      "SAY IN CLASS: 'Think of Signal Conditioning like getting ready for a job interview: you wash up, speak louder, and block distractions BEFORE stepping into the room (the ADC). Without it, tiny millivolt sensors get drowned out by 50 Hz room wiring or ruined by high-frequency aliasing.'"
  },
  {
    id: 24,
    title: "Plain-English Picture: Noise Canceling + Kitchen Sieve",
    subtitle: "How hardware cancels 50 Hz hum and blocks aliasing before sampling",
    sectionTag: "2.3 Signal Conditioning (1.5h)",
    type: "analogy",
    analogy: {
      everydayConcept: "Differential Subtraction + Flour Sifter + Electrical Air-Gap",
      technicalMapping:
        "1) Instrumentation Amp (CMRR): Sends the signal on TWO twisted wires. Both pick up the same 50 Hz room hum, so subtracting Wire 1 − Wire 2 cancels the hum while boosting the true difference! 2) Analog Low-Pass Filter: Acts like a sieve—lets slow/true signals pass, traps fast >fs/2 spikes BEFORE sampling. 3) Galvanic Isolation: Passes data via light (opto) instead of copper wire so high-voltage surges can't shock your PC.",
      whyItWorks:
        "Doing these three jobs in analog hardware first ensures the ADC receives clean, full-size, alias-free voltages.",
      limitsOfAnalogy:
        "A flour sieve keeps big lumps out and lets fine flour through; a Low-Pass filter does the opposite in frequency—it keeps slow/low frequencies and blocks fast/high frequencies!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Write this simple trick on the board: Wire+ has (+5 mV signal + 2 V hum). Wire- has (0 mV + 2 V hum). What happens when an Instrumentation Amplifier subtracts Wire+ minus Wire-? The 2 V hum cancels to ZERO! Only the clean 5 mV signal remains, and then we multiply it ×200 up to 1 Volt!' \nBOARD TIP: Students LOVE that subtraction example—write (+5 mV + 2 V) - (0 + 2 V) = +5 mV right on the board."
  },
  {
    id: 25,
    title: "The Complete Sensor-to-Computer Chain",
    subtitle: "Tracing every hardware block in order—and why the order matters",
    sectionTag: "2.3 Signal Conditioning (1.5h)",
    type: "figure",
    figureKey: "u2_fig3",
    figureCaption: "Step-by-step path from physical sensor through analog conditioning into digital storage.",
    takeaway: "Notice that **Pre-Amp + Anti-Aliasing Filter + Isolation** sit strictly on the LEFT (analog) side of the ADC.",
    speakerNotes:
      "SAY IN CLASS: 'Trace left to right slowly. Ask students: what happens if we swap the Anti-Aliasing filter to the RIGHT side of the ADC? (Too late—aliasing already happened!). Also note level-shifting: if a vibration swings -2 V to +2 V and your ADC only reads 0 to 5 V, we add a +2.5 V lift so nothing gets chopped off at 0 V.'"
  },
  {
    id: 26,
    title: "Instrumentation Amp & CMRR (With Easy Numbers)",
    subtitle: "Measuring how well an amplifier ignores 50 Hz noise common to both wires",
    sectionTag: "2.3 Signal Conditioning (1.5h)",
    type: "formula",
    formulaBlock: {
      equation: "V_{\\text{out}} = A_d(V_+ - V_-) + A_{\\text{cm}}\\frac{V_+ + V_-}{2}, \\qquad \\mathrm{CMRR}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{A_d}{A_{\\text{cm}}}\\right)",
      label: "Differential Gain vs. Hum Rejection",
      description: "Ad = desired gain on the difference; Acm = unwanted leak gain on shared noise; CMRR = how many dB stronger the signal path is.",
      symbols: [
        { symbol: "A_d", name: "Desired Gain", unit: "V/V", description: "Multiplies true sensor signal (V+ minus V-)" },
        { symbol: "A_{\\text{cm}}", name: "Noise Leak Gain", unit: "V/V", description: "Tiny leak multiplies shared 50 Hz hum (ideally near 0)" },
        { symbol: "\\mathrm{CMRR}_{\\text{dB}}", name: "Rejection Score", unit: "dB", description: "100 dB means useful signal is boosted 100,000× more than 50 Hz hum!" }
      ]
    },
    bullets: [
      "**Real Workshop Example**: A strain gauge gives $5\\text{ mV}$ while a motor puts $2\\text{ V}$ hum on both leads. An INA ($A_d = 200$, $\\mathrm{CMRR} = 100\\text{ dB} = 10^5$) turns the strain into **$1.000\\text{ V}$** and shrinks the $2\\text{ V}$ hum down to just **$4\\text{ mV}$**!",
      "**High Input Impedance ($>1\\text{ G}\\Omega$)**: Draws zero current from fragile sensors (no Chapter 1 voltmeter loading)."
    ],
    takeaway: "Always use two twisted wires + a high-CMRR Instrumentation Amp whenever cables run near 50 Hz power lines.",
    speakerNotes:
      "SAY IN CLASS: 'Reassure students: dB is just a shorthand for powers of 10! 20 dB = 10×, 40 dB = 100×, 60 dB = 1,000×, 100 dB = 100,000×. So 100 dB CMRR simply means the amplifier rejects shared 50 Hz wire hum 100,000 times better than the real difference!' \nBOARD TIP: Link back to Chapter 1's voltmeter loading error—INA buffers prevent loading."
  },
  {
    id: 27,
    title: "Picking an Analog Pre-Filter: Butterworth vs. Chebyshev vs. Bessel",
    subtitle: "Three classic filter personalities before your ADC",
    sectionTag: "2.3 Signal Conditioning (1.5h)",
    type: "figure",
    figureKey: "u2_fig_analog_filters",
    figureCaption: "Comparing passband flatness, steepness, and pulse shape preservation.",
    bullets: [
      "**Butterworth ('Smooth & Honest')**: Perfectly flat height across useful frequencies—best default pick for vibration FFTs.",
      "**Chebyshev ('Steep Wall')**: Drops off super sharply right past cutoff, but adds wavy bumps (ripple) inside the useful band.",
      "**Bessel ('Pulse Saver')**: Gentler cutoff, but keeps all frequencies arriving on time so sharp hammer impacts don't ring/blur.",
      "**Learn More**: [Read: NI Data Acquisition Resources](https://www.ni.com/en/shop/data-acquisition.html) · [Read: DSP Guide Ch. 3](https://www.dspguide.com)"
    ],
    takeaway: "Remember three words: **Butterworth** = flat heights; **Chebyshev** = steep wall; **Bessel** = crisp pulse shape.",
    speakerNotes:
      "SAY IN CLASS: 'You don't need to memorize filter polynomials! Just know these three personalities: Butterworth gives accurate heights for vibration spectra; Chebyshev gives the steepest wall if interference is right next to your signal; Bessel protects sharp pulse shapes during impact tests.'\nAlso mention figure u2_fig_dewesoft_daq if showing industrial galvanic isolation modules."
  },
  {
    id: 28,
    title: "2.3 Check Yourself: Signal Conditioning",
    subtitle: "Quick practical choices for sensor prep",
    sectionTag: "2.3 Signal Conditioning (1.5h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** You drop a steel ball onto a beam to record the exact **shape** of the impact spike. Pick **Butterworth**, **Chebyshev**, or **Bessel**.",
      "**Q2.** Long thermocouple wires pass a noisy 50 Hz welder cable. Why do twisted wires + high **CMRR** clean up the 50 Hz noise?",
      "**Q3.** Can a Python low-pass filter replace an analog anti-aliasing filter?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: Bessel! Its constant delay keeps sharp pulses crisp without artificial ringing.\nQ2: Twisting ensures both wires catch the same 50 Hz hum, and high CMRR subtracts the two wires so the shared hum disappears.\nQ3: No! An analog anti-aliasing filter MUST sit before the ADC so frequencies above fs/2 never fold downward in the first place.",
    takeaway: "Let students answer aloud, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.4: SIGNAL PROCESSING TECHNIQUES (1.5 HOURS)
  // ===========================================================================
  {
    id: 29,
    title: "2.4 Why This Matters: Cleaning & Finding Patterns in Saved Numbers",
    subtitle: "Once safe numbers are inside RAM, computers unlock four everyday superpowers",
    sectionTag: "2.4 Processing Techniques (1.5h)",
    type: "why-matters",
    bullets: [
      "**1. Steady Wobbly Scales (Averaging)**: Smooth random jumps on a digital thermometer or load cell.",
      "**2. Predict Filter Behavior (Convolution)**: Calculate how any system or digital filter modifies a wave.",
      "**3. Find Hidden Echoes (Correlation)**: Measure how long an ultrasonic ping took to bounce off a crack.",
      "**4. Cut Bad Frequencies & Edges (FIR/IIR & Windows)**: Erase 50 Hz hum in software and prepare blocks for FFT."
    ],
    equation: "\\text{Average (Smooth)} \\quad|\\quad \\text{Convolution (Filter Output)} \\quad|\\quad \\text{Correlation (Delay / Echo)}",
    takeaway: "Everything in Section 2.4 boils down to simple multiplying and adding on lists of numbers.",
    speakerNotes:
      "SAY IN CLASS: 'Great news: Section 2.3 was hardware; Section 2.4 is what your computer or Python code does AFTER the numbers are safely stored! Don't fear words like Convolution or Correlation—both are just sliding two short lists of numbers past each other and multiplying!'"
  },
  {
    id: 30,
    title: "Plain-English Picture: Averaging, Convolution & Correlation",
    subtitle: "Everyday analogies that make three scary DSP words completely obvious",
    sectionTag: "2.4 Processing Techniques (1.5h)",
    type: "analogy",
    analogy: {
      everydayConcept: "3-Day Weather Average · Sliding a Stamp · Matching a House Key",
      technicalMapping:
        "1) Moving Average: Averaging the last M readings shrinks random noise jitter by √M (averaging 16 noisy samples makes noise 4× calmer!). 2) Convolution (x * h): Combining today's push with faded leftovers from previous pushes—like adding today's number + yesterday's number! 3) Correlation: Sliding a pattern (like a radar/ultrasonic ping) past a recording until the shapes line up best—telling you the exact echo delay.",
      whyItWorks:
        "All three operations use zero calculus—just shifting a short window along a list of numbers, multiplying, and adding.",
      limitsOfAnalogy:
        "Moving averages blur very fast spikes slightly; for repeating engine cycles, engineers average across matching cycles instead."
    },
    speakerNotes:
      "SAY IN CLASS: 'Explain all three with hand gestures! Moving average = smoothing a bumpy stock price over 5 days. Convolution = what happens when you hit a bell every second—each sound you hear now is today's ring PLUS fading rings from yesterday. Correlation = sliding a puzzle piece across a board until it clicks into place to find WHERE the echo happened!'"
  },
  {
    id: 31,
    title: "Worked Example: Discrete Convolution x = [1, 2, 3], h = [1, 1]",
    subtitle: "Think of h = [1, 1] simply as: 'Add current number + previous number!'",
    sectionTag: "2.4 Processing Techniques (1.5h)",
    type: "worked-example",
    workedExample: {
      problem: "Compute the convolution $y[n] = x[n] * h[n]$ for input $x = [1,\\; 2,\\; 3]$ and simple running-sum filter $h = [1,\\; 1]$.",
      given: {
        "Input List x[n]": "[1, 2, 3]  (and imagine 0s outside)",
        "Filter Rule h[n]": "[1, 1]  (meaning 1×current + 1×previous)",
        "Output Length": "3 + 2 − 1 = 4 numbers"
      },
      steps: [
        {
          stepNumber: 1,
          title: "Step n = 0 and n = 1",
          explanation: "Compute $1\\times\\text{current} + 1\\times\\text{previous}$ as we walk along $x = [1, 2, 3]$:",
          math: "y[0] = 1 + 0 = \\mathbf{1}, \\qquad y[1] = 2 + 1 = \\mathbf{3}"
        },
        {
          stepNumber: 2,
          title: "Step n = 2 and n = 3 (End Tail)",
          explanation: "Keep going one step past the end as the last number exits ($0 + 3$):",
          math: "y[2] = 3 + 2 = \\mathbf{5}, \\qquad y[3] = 0 + 3 = \\mathbf{3}"
        }
      ],
      finalAnswer: "y = [1, 3, 5, 3]",
      practicalInsight: "Quick exam check! Sum of x = (1+2+3) = 6; Sum of h = (1+1) = 2; 6 × 2 = 12. Check your answer: 1 + 3 + 5 + 3 = 12!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Look how easy convolution is when h=[1,1]: put your finger on x=[1,2,3] with imaginary 0s outside (0, 1, 2, 3, 0). Add every pair of neighbors! First: 0+1 = 1. Next: 1+2 = 3. Next: 2+3 = 5. Last: 3+0 = 3. Done: [1, 3, 5, 3]! Always teach students the sum check (6×2 = 12) so they catch arithmetic mistakes in 2 seconds!'"
  },
  {
    id: 32,
    title: "Visualizing Convolution vs. Correlation",
    subtitle: "Convolution flips & slides to filter; Correlation slides straight to find delays",
    sectionTag: "2.4 Processing Techniques (1.5h)",
    type: "figure",
    figureKey: "u2_fig_convolution_correlation",
    figureCaption: "How LTI convolution computes filter outputs while cross-correlation pins down echo arrival lag.",
    bullets: [
      "**Cross-Correlation**: Echo arrives $\\ell_{\\text{peak}}$ samples late $\\implies$ travel time $\\Delta t = \\ell_{\\text{peak}} \\cdot T_s$ (used in ultrasonic thickness & leak location).",
      "**Python Lab**: [Try: Think DSP (Ch. 5 & 8)](https://greenteapress.com/wp/think-dsp/)"
    ],
    takeaway: "Use **Convolution** to apply a filter; use **Correlation** to measure similarity or echo delay.",
    speakerNotes:
      "SAY IN CLASS: 'Notice the single tiny difference between the two blocks: Convolution reverses h backwards because time flows forward physically; Correlation does NOT reverse because you just compare if two curves match!'\nBOARD TIP: Point to the echo lag spike on the right half of the diagram."
  },
  {
    id: 33,
    title: "Digital Filters (FIR vs. IIR) & Edge Windowing",
    subtitle: "Two filter recipes in software + smoothing block edges",
    sectionTag: "2.4 Processing Techniques (1.5h)",
    type: "figure",
    figureKey: "u2_fig4",
    figureCaption: "FIR (feedforward, always stable) vs. IIR (feedback loop, super efficient).",
    bullets: [
      "**FIR Filter (Inputs Only)**: Averages recent input samples only. **Never blows up**, keeps waveform shape cleanly, needs more math steps for steep walls.",
      "**IIR Filter (Inputs + Feedback)**: Reuses previous outputs too—gets a razor-sharp 50 Hz notch with tiny CPU effort, but can oscillate if badly tuned.",
      "**Windowing**: Gently fades both ends of a sample block to zero (**Rectangular, Hann, Hamming, Blackman**) before FFT.",
      "**Core Guide**: [Read: DSP Guide Ch. 14–21](https://www.dspguide.com)"
    ],
    takeaway: "Pick **FIR** for undistorted shape and guaranteed safety; pick **IIR** for fast, sharp filtering on small chips.",
    speakerNotes:
      "SAY IN CLASS: 'Compare FIR to taking a weighted average of your last 10 steps—completely safe, never runs away. IIR feeds its own old output back in (like an echo in a room)—amazingly efficient with just 3 or 4 numbers, great for cutting 50 Hz hum on a tiny Arduino, though poorly chosen feedback can ring out of control.'"
  },
  {
    id: 34,
    title: "Common Mistakes in 2.4: Processing Techniques",
    subtitle: "Four easy-to-fix mistakes in smoothing, convolution, and filtering",
    sectionTag: "2.4 Processing Techniques (1.5h)",
    type: "misconceptions",
    bullets: [
      "**Mixing Up Convolution & Correlation**: Not flipping $h$ when $h$ is asymmetric (like $[1, 2]$) gives the wrong filter output!",
      "**Cutting Off the Last Sample**: $[1, 2, 3] * [1, 1]$ has **4** answers ($[1, 3, 5, 3]$), not 3—don't forget the tail sample!",
      "**Over-Averaging Shock Peaks**: A huge 50-point moving average squashes sharp impact spikes flat.",
      "**Assuming IIR Filters Never Blow Up**: Feedback loops in IIR filters can explode to $\\infty$ if pole numbers sit at $|z| \\ge 1$."
    ],
    speakerNotes:
      "SAY IN CLASS: 'Remind students of Mistake #2 right away: 3 numbers convolved with 2 numbers ALWAYS gives 3 + 2 - 1 = 4 numbers, and the sum check catches missed tail values instantly!'"
  },
  {
    id: 35,
    title: "2.4 Check Yourself: Signal Processing Techniques",
    subtitle: "Verify averaging, convolution, and filter selection",
    sectionTag: "2.4 Processing Techniques (1.5h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** A pressure gauge jumps randomly by $\\pm 5\\text{ kPa}$. You average $25$ readings together. Roughly how small does the noise jump become?",
      "**Q2.** If you convolve a 4-sample input with a 3-sample filter, how many numbers long is the output?",
      "**Q3.** You need a quick 50 Hz notch filter on a tiny microcontroller and don't care about small phase shifts. **FIR** or **IIR**?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: Noise shrinks by √25 = 5×, so ±5 kPa / 5 = ±1 kPa!\nQ2: 4 + 3 - 1 = 6 numbers.\nQ3: IIR, because feedback creates a sharp 50 Hz notch with very few multiplies.",
    takeaway: "Pause for answers, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.5: FOURIER TRANSFORM (1.0 HOUR)
  // ===========================================================================
  {
    id: 36,
    title: "2.5 Why This Matters: Seeing Hidden Frequencies Inside One Wave",
    subtitle: "Why messy vibration lines become crystal clear once we switch to frequency view",
    sectionTag: "2.5 Fourier Transform (1h)",
    type: "why-matters",
    bullets: [
      "**The Time-Plot Problem**: On an oscilloscope, motor wobble (25 Hz), wall hum (50 Hz), and bad gear teeth (420 Hz) all add into one chaotic squiggle.",
      "**The Frequency Solution**: The Fourier Transform separates that squiggle into clean vertical bars—one bar per vibration speed.",
      "**Start Here (Must-Watch Visual Video)**: [Watch: 3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY)",
      "**Why Mechanics Care**: Instead of guessing what broke, the tallest spike points straight to the faulty bearing or gear!"
    ],
    equation: "\\text{One Tangled Wave } x(t) \\xrightarrow{\\text{Fourier Transform}} 25\\text{ Hz (Shaft)} + 50\\text{ Hz (Hum)} + 420\\text{ Hz (Gear)}",
    takeaway: "Watch the first 5 minutes of the 3Blue1Brown video above—it explains the whole Fourier Transform visually with zero memorization.",
    speakerNotes:
      "SAY IN CLASS: 'Before writing any integral on the board, play or recommend 3Blue1Brown's video! Tell students: if you look at a busy crowd talking, your ear picks out individual voices. The Fourier Transform does that for machine vibrations—separating one chaotic wire voltage into individual vibration speeds.'",
    youtubeVideo: {
      videoId: 'spUNpyF58BY',
      title: 'But what is the Fourier Transform? A visual introduction.',
      channel: '3Blue1Brown',
      topicNote: 'Winding-machine visual intuition for un-mixing overlapping frequencies.'
    }
  },
  {
    id: 37,
    title: "Plain-English Picture: Un-Blending a Fruit Smoothie",
    subtitle: "Time domain shows the drink; Frequency domain shows the recipe",
    sectionTag: "2.5 Fourier Transform (1h)",
    type: "analogy",
    analogy: {
      everydayConcept: "Glass Prism Splitting White Light / Finding Smoothie Ingredients",
      technicalMapping:
        "White light looks like one beam, yet a glass prism splits it into red, green, and blue wavelengths. Similarly, wrapping a wave around a spinning wheel at test speed f (like 3Blue1Brown shows) makes its center balance spike ONLY when f matches an ingredient frequency inside your signal!",
      whyItWorks:
        "Different sine speeds are mutually orthogonal—when tested against the wrong speed, positive and negative loops cancel to zero; when matched, they reinforce strongly.",
      limitsOfAnalogy:
        "A real fruit smoothie cannot be un-blended back into whole berries, whereas Fourier math is 100% reversible!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Compare Fourier to musical sheet music: if you play C, E, and G together on a piano, a microphone records ONE complicated wiggle (Time domain). Sheet music shows three separate notes on lines (Frequency domain). Both represent the exact same sound—just one lets you read the notes instantly!'",
    youtubeVideo: {
      videoId: '1JnayXHhjlg',
      title: 'Introduction to the Fourier Transform (Part 1)',
      channel: 'Brian Douglas',
      topicNote: 'Mechanical & control perspective on switching between time waveforms and frequency spectra.'
    }
  },
  {
    id: 38,
    title: "Continuous Fourier Transform (CTFT) Formula Made Readable",
    subtitle: "What each piece of the famous integral actually does",
    sectionTag: "2.5 Fourier Transform (1h)",
    type: "formula",
    formulaBlock: {
      equation: "X(\\omega) = \\int_{-\\infty}^{\\infty} x(t)\\,e^{-j\\omega t}\\,dt, \\qquad x(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} X(\\omega)\\,e^{j\\omega t}\\,d\\omega",
      label: "Time → Frequency (Analysis) & Back (Synthesis)",
      description: "Multiply your signal x(t) by a spinning test wheel e^(-jωt) and add up all time—big score means speed ω is present!",
      symbols: [
        { symbol: "\\omega = 2\\pi f", name: "Test Spin Speed", unit: "rad/s", description: "Checks frequency f (Hz) in cycles per second" },
        { symbol: "e^{-j\\omega t}", name: "Spinning Test Wheel", unit: "complex", description: "Equals cos(ωt) - j sin(ωt)—tests wave alignment at speed ω" },
        { symbol: "|X(\\omega)|,\\;\\angle X(\\omega)", name: "Strength & Timing Shift", unit: "V·s, rad", description: "How strong that frequency is, and when its peaks align" }
      ]
    },
    bullets: [
      "**Short vs. Wide Rule**: A very brief steel-hammer tap ($0.5\\text{ ms}$) creates a **wide** spectrum ($1/0.0005 = 2000\\text{ Hz}$); a soft $5\\text{ ms}$ rubber tap only reaches $200\\text{ Hz}$."
    ],
    takeaway: "Don't fear $e^{-j\\omega t}$—think of it simply as a spinning detector wheel checking if speed $\\omega$ lives inside $x(t)$.",
    speakerNotes:
      "SAY IN CLASS: 'Walk through the integral piece by piece so nobody panics: x(t) is your sensor signal. e^(-jωt) is just a spinning circle at frequency ω. Multiplying and integrating asks: across all time, how strongly does my signal push in sync with this circle? Big answer = strong frequency!'"
  },
  {
    id: 39,
    title: "Visualizing Time Signal vs. Frequency Spectrum",
    subtitle: "One tangled wave on the left; crystal-clear spikes on the right",
    sectionTag: "2.5 Fourier Transform (1h)",
    type: "figure",
    figureKey: "u2_fig5",
    figureCaption: "Decomposing a mixed waveform into individual sinusoidal components.",
    takeaway: "Same physics, two views: Left shows *when* voltage rises and falls; Right shows *which frequencies* are vibrating.",
    speakerNotes:
      "SAY IN CLASS: 'Point left -> right: on the left, you cannot tell by eye what frequencies are present. On the right, three crisp bars tell the maintenance engineer immediately!'"
  },
  {
    id: 40,
    title: "Four Useful Fourier Shortcuts for Engineers",
    subtitle: "Why vibration engineers love doing math in frequency space",
    sectionTag: "2.5 Fourier Transform (1h)",
    type: "comparison-table",
    comparisonTable: {
      headers: ["Shortcut", "In Time", "In Frequency", "Why It Helps"],
      rows: [
        ["Adding Waves", "$a x_1(t) + b x_2(t)$", "$a X_1(\\omega) + b X_2(\\omega)$", "Sources simply add up"],
        ["Time Delay", "$x(t - t_0)$", "$X(\\omega)e^{-j\\omega t_0}$", "Peak heights $|X(\\omega)|$ stay identical!"],
        ["Carrier Shift", "$x(t)\\cos(\\omega_c t)$", "Shifts spectrum to $\\pm\\omega_c$", "How LVDTs & radios carry signals"],
        ["Filtering / Machine FRF", "$x(t) * h(t)$", "$X(\\omega) \\cdot H(\\omega)$", "Hard convolution becomes easy multiplication!"]
      ],
      verdict: "Biggest superpower: Time convolution turns into plain multiplication X(ω) · H(ω) in frequency space!"
    },
    bullets: [
      "**Extra Learning**: [Watch / Read: MIT OCW Lectures 8–9](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/) · [Watch: Brian Douglas](https://www.youtube.com/user/ControlLectures) · [Read: DSP Guide Ch. 8–9](https://www.dspguide.com)"
    ],
    speakerNotes:
      "SAY IN CLASS: 'Row 4 is why engineers use Fourier transforms every day: sliding two lists (convolution) takes lots of steps, but in frequency space you just multiply Output = Input × Filter!'"
  },
  {
    id: 41,
    title: "2.5 Check Yourself: Fourier Transform",
    subtitle: "Quick intuition questions (no integrals needed!)",
    sectionTag: "2.5 Fourier Transform (1h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** A steel hammer bounces off a beam in $0.5\\text{ ms}$, while a soft mallet takes $5\\text{ ms}$. Which tap wakes up **higher** vibration frequencies?",
      "**Q2.** If a recording starts $2\\text{ ms}$ later ($x(t - t_0)$), do the heights of the frequency bars $|X(\\omega)|$ change?",
      "**Q3.** You send signal $x(t)$ through filter $h(t)$. In the frequency world, how do you combine $X(\\omega)$ and $H(\\omega)$?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: The faster 0.5 ms steel hammer tap (narrow in time = wide in frequency, up to ~2000 Hz vs ~200 Hz).\nQ2: No! Peak heights stay identical; only the phase shifts.\nQ3: Plain multiplication: Y(ω) = X(ω) · H(ω).",
    takeaway: "Discuss first, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.6: DISCRETE FOURIER TRANSFORM (1.0 HOUR)
  // ===========================================================================
  {
    id: 42,
    title: "2.6 Why This Matters: Doing Fourier on Real Computer Lists",
    subtitle: "Computers don't have infinite continuous lines—they have N saved numbers",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "why-matters",
    bullets: [
      "**Continuous Integral Doesn't Fit in RAM**: A computer cannot integrate from $-\\infty$ to $+\\infty$; it holds a short list of $N$ samples (like $N = 1024$ or $2048$).",
      "**DFT to the Rescue**: The Discrete Fourier Transform (DFT) turns that integral into a finite sum over $N$ numbers.",
      "**Frequency Buckets (Bins)**: Instead of a smooth curve, you get $N$ frequency buckets spaced by $\\Delta f = f_s / N = 1/T$.",
      "**Listening Longer = Sharper Pitch**: Recording for more seconds $T$ is the *only* way to separate two very close tones!"
    ],
    equation: "X[k] = \\sum_{n=0}^{N-1} x[n]\\,W_N^{kn} \\quad\\left(W_N = e^{-j\\frac{2\\pi}{N}}\\right), \\qquad \\Delta f = \\frac{f_s}{N} = \\frac{1}{T}",
    takeaway: "The DFT tests $N$ saved numbers against $N$ evenly spaced frequencies, with bucket spacing $\\Delta f = 1/T$.",
    speakerNotes:
      "SAY IN CLASS: 'Ask students: if I play two piano keys very close in pitch, how do you tell them apart? You have to listen for a longer time T! You cannot hear the difference in a 0.01 second blink, no matter how sharp your ears are. That exact common-sense rule is Δf = 1/T!'"
  },
  {
    id: 43,
    title: "Worked Example 1: Frequency Resolution (2048 Samples at 8 kHz)",
    subtitle: "How long was the recording, and how close can two vibration peaks get?",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "worked-example",
    workedExample: {
      problem: "Your DAQ grabs $N = 2048$ samples at a snapshot speed of $f_s = 8\\text{ kHz}$ ($8000$ samples/sec). Find: (a) how many seconds $T$ the recording lasted, and (b) the spacing $\\Delta f$ between frequency buckets.",
      given: {
        "Total Saved Samples (N)": "2048 samples",
        "Snapshot Speed (fₛ)": "8000 samples/second (8 kHz)",
        "Simple Formulas": "Time T = N ÷ fₛ   and   Spacing Δf = fₛ ÷ N = 1 ÷ T"
      },
      steps: [
        {
          stepNumber: 1,
          title: "How Long Did We Record? (Find T)",
          explanation: "Divide total samples by samples per second:",
          math: "T = \\frac{2048\\text{ samples}}{8000\\text{ samples/s}} = \\mathbf{0.256\\text{ s}}"
        },
        {
          stepNumber: 2,
          title: "How Wide Is Each Frequency Bucket? (Find Δf)",
          explanation: "Divide $f_s$ by $N$ (notice it equals $1 / 0.256\\text{ s}$!):",
          math: "\\Delta f = \\frac{8000}{2048} = \\frac{1}{0.256\\text{ s}} \\approx \\mathbf{3.9\\text{ Hz}} \\;\\;(3.906\\text{ Hz/bin})"
        }
      ],
      finalAnswer: "Frequency resolution Δf ≈ 3.9 Hz  |  Record duration T = 0.256 s",
      practicalInsight: "So bin k=0 is 0 Hz, bin 1 is 3.9 Hz, bin 2 is 7.8 Hz, etc. Want 1 Hz spacing? Just record for T = 1.0 full second!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Keep this super concrete: 2048 candies at 8000 candies per second fills 0.256 seconds! And frequency bin spacing is just 1 divided by that time: 1 / 0.256 ≈ 3.9 Hz. Every student can understand dividing samples by samples/second!'"
  },
  {
    id: 44,
    title: "Plain-English Picture: 4-Point DFT as 4 Simple Clock Weights",
    subtitle: "You don't need to fear e^(-j2πkn/N)—for N = 4 it's just walking around a clock!",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "analogy",
    analogy: {
      everydayConcept: "Four Compass Directions on a Clock: +1 (East), −j (South), −1 (West), +j (North)",
      technicalMapping:
        "For N = 4 points, W₄ = −j just means 'turn 90° clockwise per step!':\n• Bin k=0 (0° steps): [1, 1, 1, 1] → just adds all 4 numbers!\n• Bin k=1 (90° steps): [1, −j, −1, +j] → 1 cycle per 4 samples.\n• Bin k=2 (180° steps): [1, −1, 1, −1] → flips sign every step!\n• Bin k=3 (270° steps): [1, +j, −1, −j] → conjugate partner of k=1.",
      whyItWorks:
        "Instead of mysterious trig integrals, a 4-point DFT is literally multiplying your 4 numbers by 1, −1, +j, or −j and adding them up!",
      limitsOfAnalogy:
        "Larger blocks (like N = 1024) take smaller clock steps (360°/1024), which computers handle automatically using this exact same rule."
    },
    speakerNotes:
      "SAY IN CLASS: 'Draw a big plus sign (+) on the board: Right = +1, Down = -j, Left = -1, Up = +j. Tell students: for k=1 you take 1 clockwise quarter-turn each sample: (+1, -j, -1, +j). For k=2 you jump two quarter-turns each sample: (+1, -1, +1, -1). That's ALL the 4-point DFT does!'"
  },
  {
    id: 45,
    title: "Worked Example 2: 4-Point DFT of x = [1, 2, 3, 4]",
    subtitle: "Step-by-step arithmetic using only our four clock weights",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "worked-example",
    workedExample: {
      problem: "Compute the 4-point DFT $X[k]$ of $x = [1,\\; 2,\\; 3,\\; 4]$ using $W_4 = -j$.",
      given: {
        "Input List x": "[1, 2, 3, 4]",
        "Bin k = 0 weights": "[1,  1,  1,  1]   (DC total)",
        "Bin k = 1 weights": "[1, -j, -1, +j]  (90° clockwise)",
        "Bin k = 2 weights": "[1, -1,  1, -1]  (180° flip)"
      },
      steps: [
        {
          stepNumber: 1,
          title: "Find Bin k = 0 and Bin k = 2 (Real Numbers Only!)",
          explanation: "Multiply $x = [1, 2, 3, 4]$ by $[1,1,1,1]$ and $[1,-1,1,-1]$:",
          math: "X[0] = 1+2+3+4 = \\mathbf{10}, \\qquad X[2] = 1-2+3-4 = \\mathbf{-2}"
        },
        {
          stepNumber: 2,
          title: "Find Bin k = 1 and Mirror Bin k = 3",
          explanation: "Multiply $[1, 2, 3, 4]$ by $[1, -j, -1, +j]$; then flip sign of $j$ for $X[3]$:",
          math: "X[1] = 1 - 2j - 3 + 4j = \\mathbf{-2 + 2j}, \\qquad X[3] = X^*[1] = \\mathbf{-2 - 2j}"
        }
      ],
      finalAnswer: "X = [10,  -2 + 2j,  -2,  -2 - 2j]",
      practicalInsight: "Check k=3 by hand: 1(1) + 2(+j) + 3(-1) + 4(-j) = -2 - 2j—matches the conjugate mirror X*[1]!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Write [1, 2, 3, 4] on the board, line up the clock weights right underneath, multiply vertically, and add horizontally! Real numbers add with real numbers (1 - 3 = -2), and j terms add with j terms (-2j + 4j = +2j). Every single student in the room can do that arithmetic!'"
  },
  {
    id: 46,
    title: "Visualizing the 4-Point DFT Clock & Spectrum",
    subtitle: "Seeing the unit circle weights and the X = [10, −2+2j, −2, −2−2j] bars",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "figure",
    figureKey: "u2_fig_dft_4pt_intuition",
    figureCaption: "Unit-circle clock weights (top left) and exact spectrum of x = [1, 2, 3, 4].",
    bullets: [
      "**Extra Study**: [Watch / Read: MIT OCW Lectures 10–11](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/) · [Try: Think DSP (Ch. 7 DFT)](https://greenteapress.com/wp/think-dsp/)"
    ],
    takeaway: "Notice how simple real numbers `[1, 2, 3, 4]` map directly onto the 4 frequency bars on the right.",
    speakerNotes:
      "SAY IN CLASS: 'Point to the clock diagram first, then point to the 4 bars on the spectrum plot: X[0]=10 is tall because 1+2+3+4 is positive; X[1] and X[3] mirror each other with height √8 = 2.83.'"
  },
  {
    id: 47,
    title: "Spectral Leakage, Windowing & Live Spectrum Demo",
    subtitle: "Why abrupt chop-offs smear frequency peaks—and how gentle fades clean them up",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "figure",
    interactiveLabRef: "dsp_fft",
    figureKey: "u2_fig6",
    figureCaption: "Hard chop-off (Rectangular window) leaks messy skirts; gentle fade (Hann/Blackman) keeps peaks crisp.",
    bullets: [
      "**What is Leakage?** If a vibration gets cut mid-wave at the end of your recording block, that sudden step-jump creates fake side skirts across nearby frequency buckets.",
      "**Easy Fix (Windowing)**: Multiply the start and end of your recording smoothly down to zero using a **Hann**, **Hamming**, or **Blackman** fade—try all 4 live below!"
    ],
    takeaway: "Click **Launch Interactive Demo** below, choose *Strong + weak harmonic*, and switch **Rectangular → Hann → Blackman** to watch hidden peaks pop out!",
    speakerNotes:
      "SAY IN CLASS: 'Think of spectral leakage like cutting off a violin song mid-note with scissors—you hear a harsh CLICK! Windowing just puts a smooth 0.1-second fade-in and fade-out at the edges so there is no click, erasing the messy skirts in the spectrum.'\nDEMO TIP: Open the live demo, pick 'Strong + weak harmonic', toggle Rectangular vs Blackman!"
  },
  {
    id: 48,
    title: "Common Mistakes in 2.6: Discrete Fourier Transform",
    subtitle: "Four misunderstandings about frequency buckets and padding",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "misconceptions",
    bullets: [
      "**'Adding trailing zeros creates sharp new detail'**: False! Zero-padding just draws smoother dots between existing buckets; you still need longer real recording time $T$ to split two close tones.",
      "**'Doubling sampling rate fs makes frequency spacing finer'**: False! At fixed $N$, doubling $f_s$ cuts recording time $T$ in half, making $\\Delta f = f_s/N$ **twice as blurry**!",
      "**'Reading bin number k as Hz'**: Always multiply $k \\times \\Delta f$ to convert bin index $k$ into real Hz.",
      "**'Leaving Rectangular window on arbitrary speeds'**: Almost all real machine vibration tests need a **Hann** or **Blackman** fade."
    ],
    speakerNotes:
      "SAY IN CLASS: 'Highlight #2—students almost always guess faster sampling sharpens frequency resolution. Remind them: sharper frequency needs MORE SECONDS OF RECORDING T, not faster clicking!'"
  },
  {
    id: 49,
    title: "2.6 Check Yourself: Discrete Fourier Transform",
    subtitle: "Test resolution and basic 4-point logic",
    sectionTag: "2.6 Discrete Fourier Transform (1h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** You want frequency buckets spaced every $\\Delta f = 2.0\\text{ Hz}$, and your DAQ clicks at $f_s = 4096\\text{ Hz}$. How many seconds $T$ must you record, and how many samples $N$ is that?",
      "**Q2.** If $x = [2, 2, 2, 2]$ (flat constant voltage), what is $X[0]$ and what are $X[1], X[2], X[3]$?",
      "**Q3.** A huge shaft wobble hides a tiny bearing crack nearby. Pick a better window: **Rectangular** or **Blackman**?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: T = 1 / Δf = 1 / 2.0 = 0.50 seconds! Samples N = 4096 × 0.50 = 2048 samples.\nQ2: X[0] = 2+2+2+2 = 8 (DC sum), and since there is zero oscillation, X[1] = X[2] = X[3] = 0!\nQ3: Blackman, because its tiny sidelobes keep the huge peak from drowning the weak crack tone.",
    takeaway: "Work through Q1–Q3 together, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.7: FAST FOURIER TRANSFORM (1.0 HOUR)
  // ===========================================================================
  {
    id: 50,
    title: "2.7 Why This Matters: Doing the Exact Same DFT Thousands of Times Faster",
    subtitle: "Why real-time vibration monitors would freeze without the FFT",
    sectionTag: "2.7 Fast Fourier Transform (1h)",
    type: "why-matters",
    bullets: [
      "**Too Slow by Brute Force**: Calculating a $65{,}536$-point DFT directly takes over $4.29\\text{ billion}$ steps—too slow for live displays!",
      "**Important Fact**: The **FFT is NOT a different transform**—it gives the **EXACT same answer** as the DFT, just without doing duplicate math.",
      "**How?** By reusing mirror symmetries around the clock ($W_N^{k+N/2} = -W_N^k$).",
      "**Real-World Result**: Cuts work from $N^2$ steps down to $N\\log_2 N$ steps—making live machine protection possible."
    ],
    equation: "\\text{Direct DFT: } N^2 \\text{ steps} \\qquad \\xrightarrow{\\text{Reuse Clock Symmetry}} \\qquad \\text{FFT: } N\\log_2 N \\text{ steps}",
    takeaway: "FFT = smart algebraic shortcut for the exact same DFT.",
    speakerNotes:
      "SAY IN CLASS: 'One sentence removes 90% of student confusion right now: FFT is NOT new math! It produces the EXACT same numbers X[k] as the DFT—just thousands of times faster by cutting out repeated multiplications.'",
    youtubeVideo: {
      videoId: 'E8HeD-MUrjY',
      title: 'The Fast Fourier Transform (FFT)',
      channel: 'Steve Brunton',
      topicNote: 'Why the FFT produces identical DFT results using divide-and-conquer symmetry.'
    }
  },
  {
    id: 51,
    title: "Plain-English Picture: Phone Book Search vs. Splitting in Half",
    subtitle: "Why divide-and-conquer slashes millions of steps down to thousands",
    sectionTag: "2.7 Fast Fourier Transform (1h)",
    type: "analogy",
    analogy: {
      everydayConcept: "Finding a Name in a 1,000-Page Book by Splitting in Half Each Time",
      technicalMapping:
        "Direct DFT compares every sample with every frequency one by one (N × N = N² steps). The Radix-2 FFT splits the list into Even positions (0, 2, 4...) and Odd positions (1, 3, 5...) again and again until only pairs remain (log₂ N splits). Each pair does ONE multiply and reuses it with (+) and (−)!",
      whyItWorks:
        "Even and odd pairs share the exact same clock weights with opposite signs on the far side of the circle (W_N^{k+N/2} = -W_N^k).",
      limitsOfAnalogy:
        "Splitting cleanly in half requires block lengths N that are powers of 2 (e.g. 256, 512, 1024, 4096)—easily solved by adding trailing zeros if needed."
    },
    speakerNotes:
      "SAY IN CLASS: 'Ask students: if 1000 people walk into a room, shaking hands with every person takes 1,000,000 handshakes (N²). Dividing into small teams halves the work repeatedly! That is why FFT prefers N = 512, 1024, 2048, 4096 (powers of 2).'"
  },
  {
    id: 52,
    title: "Inside the Radix-2 Butterfly Diagram",
    subtitle: "One multiply feeds two opposite frequency buckets (+ and −)",
    sectionTag: "2.7 Fast Fourier Transform (1h)",
    type: "figure",
    figureKey: "u2_fig7",
    figureCaption: "Cooley-Tukey Radix-2 butterfly splitting Even & Odd paths to cut duplicate multiplications.",
    equation: "X[k] = E[k] + W_N^k\\,O[k], \\qquad X[k + N/2] = E[k] - W_N^k\\,O[k]",
    bullets: [
      "**Two for the Price of One**: Compute $W_N^k O[k]$ just once—**add** it to $E[k]$ for the top bin, **subtract** it from $E[k]$ for the bottom bin!"
    ],
    takeaway: "Notice the crossed X-wires shaped like butterfly wings—one calculation serves two outputs.",
    speakerNotes:
      "SAY IN CLASS: 'Point at one X-shaped butterfly in the figure: E[k] comes in the top wire, O[k] comes in the bottom wire. You multiply O[k] once, then one branch adds (+) and the other subtracts (-). That tiny trick saves half the work at EVERY stage!'"
  },
  {
    id: 53,
    title: "Worked Example: How Much Faster Is FFT? ($N^2$ vs. $N\\log_2 N$)",
    subtitle: "Comparing speedups for N = 1024 and N = 65,536 samples",
    sectionTag: "2.7 Fast Fourier Transform (1h)",
    type: "worked-example",
    workedExample: {
      problem: "Compare direct DFT operations ($N^2$) against FFT operations ($N\\log_2 N$) and find the approximate speedup for (a) $N = 1024$ and (b) $N = 65{,}536$.",
      given: {
        "N = 1024 = 2¹⁰": "so log₂(1024) = 10",
        "N = 65,536 = 2¹⁶": "so log₂(65,536) = 16",
        "Speedup Formula": "N² ÷ (N log₂ N)  =  N ÷ log₂ N"
      },
      steps: [
        {
          stepNumber: 1,
          title: "Case A: N = 1024 Samples",
          explanation: "Divide $1024$ by $\\log_2(1024) = 10$:",
          math: "N^2 = 1{,}048{,}576 \\text{ vs. } N\\log_2 N = 10{,}240 \\implies \\text{Speedup} = \\frac{1024}{10} = 102.4\\times \\;(\\approx \\mathbf{100\\times\\text{ faster}})"
        },
        {
          stepNumber: 2,
          title: "Case B: N = 65,536 Samples",
          explanation: "Divide $65{,}536$ by $\\log_2(65{,}536) = 16$:",
          math: "N^2 \\approx 4.29\\times 10^9 \\text{ vs. } N\\log_2 N \\approx 1.05\\times 10^6 \\implies \\text{Speedup} = \\frac{65536}{16} = 4096\\times \\;(\\approx \\mathbf{4000\\times\\text{ faster}})"
        }
      ],
      finalAnswer: "N = 1024 → ~100× faster (102.4×)  |  N = 65,536 → ~4000× faster (4096×)",
      practicalInsight: "Counting only butterfly multiplies ((N/2)log₂ N) makes FFT 2× faster still—turning a 1-hour calculation into under 0.5 seconds!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Look at that ratio N / log2(N)! At 1024 points it is already ~100 times faster. At 65,536 points it is ~4,000 times faster! Imagine waiting 1 hour vs waiting 0.9 seconds—that is why the FFT runs inside every smartphone and vibration analyzer.'"
  },
  {
    id: 54,
    title: "Real-World Turbine Case Study & Interactive FFT Workbench",
    subtitle: "Putting signals, sampling, conditioning, windowing, and FFT all together",
    sectionTag: "2.7 Fast Fourier Transform (1h)",
    type: "figure",
    interactiveLabRef: "dsp_fft",
    figureKey: "u2_fig_case_study",
    figureCaption: "12,000 RPM turbine DAQ pipeline: pre-filter → 20 kS/s 16-bit ADC → Hann window → 4096-pt FFT.",
    bullets: [
      "**Try Live Below**: Click *Launch Interactive Demo* to add two sine waves and inspect their FFT peaks in real time.",
      "**Extra Learning**: [Read: DSP Guide Ch. 12 (FFT)](https://www.dspguide.com) · [Try: Think DSP](https://greenteapress.com/wp/think-dsp/) · [Watch: Brian Douglas](https://www.youtube.com/user/ControlLectures)"
    ],
    takeaway: "Every step from 2.1 to 2.7 chains into one real machine health monitor.",
    speakerNotes:
      "SAY IN CLASS: 'Show students how everything they learned connects into one pipeline: Turbine vibrates -> Butterworth pre-filter stops high-frequency aliasing -> 16-bit ADC captures clean numbers -> Hann window + 4096-pt FFT reveals exact shaft & blade peaks!'"
  },
  {
    id: 55,
    title: "2.7 Check Yourself: Fast Fourier Transform",
    subtitle: "Check core idea and quick scaling math",
    sectionTag: "2.7 Fast Fourier Transform (1h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** True or False: 'The FFT trades away a bit of accuracy to run faster than the DFT.'",
      "**Q2.** Using $N^2$ vs. $N\\log_2 N$, roughly how many times faster is an FFT when $N = 4096$ ($2^{12}$)?",
      "**Q3.** You have $N = 3000$ samples. How can you make a power-of-2 Radix-2 FFT accept them?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: False! FFT gives the exact same mathematical DFT result.\nQ2: 4096 / log2(4096) = 4096 / 12 ≈ 341× faster.\nQ3: Multiply by your smooth window first, then append zeros (zero-pad) from 3000 up to 4096!",
    takeaway: "Discuss first, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.8: INVERSE FOURIER TRANSFORM (0.5 HOUR)
  // ===========================================================================
  {
    id: 56,
    title: "2.8 Why This Matters: Rebuilding Clean Signals After Editing Frequencies",
    subtitle: "Why we ever want to travel backward from frequency back to time",
    sectionTag: "2.8 Inverse Fourier Transform (0.5h)",
    type: "why-matters",
    bullets: [
      "**Why Go Backward?** Suppose your microphone or strain gauge picks up a piercing 50 Hz electrical buzz alongside real data.",
      "**Step 1 (Forward FFT)**: Convert the recording into frequency buckets $X[k]$.",
      "**Step 2 (Erase the Buzz)**: Set the 50 Hz bucket (and its mirror twin $N-k$) to **zero**.",
      "**Step 3 (Inverse FFT / IDFT)**: Rebuild the cleaned sound or strain trace back in time—buzz completely gone!"
    ],
    equation: "\\text{Noisy } x[n] \\xrightarrow{\\text{FFT}} X[k] \\xrightarrow{\\text{Zero Bad Bin}} X_{\\text{clean}}[k] \\xrightarrow{\\text{IDFT / IFFT}} \\text{Clean } x_{\\text{clean}}[n]",
    takeaway: "IDFT turns the Fourier Transform into a two-way street: analyze in frequency, edit out noise, and rebuild back in time.",
    speakerNotes:
      "SAY IN CLASS: 'Students often ask: once I look at my FFT plot, why do I need the Inverse transform? Tell them: imagine editing a photograph's colors and wanting to save the repaired photo, OR erasing a 50 Hz buzz from a strain recording so you can still read peak forces over time. Without IDFT/IFFT, you are stuck in frequency land!'"
  },
  {
    id: 57,
    title: "IDFT Formula, Parseval Energy & Worked Verification (x[0] = 1)",
    subtitle: "Only two tiny changes from forward DFT: change −j to +j, and divide by N",
    sectionTag: "2.8 Inverse Fourier Transform (0.5h)",
    type: "worked-example",
    workedExample: {
      problem: "Using $x[n] = \\frac{1}{N}\\sum_{k=0}^{N-1} X[k] e^{+j\\frac{2\\pi}{N}kn}$, recover $x[0]$ from our 4-point DFT $X = [10,\\; -2+2j,\\; -2,\\; -2-2j]$ and confirm Parseval energy.",
      given: {
        "Saved Spectrum X[k] (N = 4)": "[10,  -2 + 2j,  -2,  -2 - 2j]",
        "Rule for n = 0": "e^(+j · 0) = 1  for every bucket k (just add & divide by 4!)",
        "Parseval's Law": "Energy in time  =  (1/N) × Energy in frequency"
      },
      steps: [
        {
          stepNumber: 1,
          title: "Add All Four Buckets and Divide by N = 4",
          explanation: "Notice $+2j$ and $-2j$ cancel each other to zero:",
          math: "x[0] = \\frac{1}{4}\\big(10 + (-2+2j) + (-2) + (-2-2j)\\big) = \\frac{4}{4} = \\mathbf{1}"
        },
        {
          stepNumber: 2,
          title: "Check Parseval Energy Conservation",
          explanation: "Total squared height in time equals total squared spectrum divided by $N=4$:",
          math: "1^2+2^2+3^2+4^2 = \\mathbf{30}, \\qquad \\frac{1}{4}(10^2 + 8 + 4 + 8) = \\frac{120}{4} = \\mathbf{30}"
        }
      ],
      finalAnswer: "x[0] = 1 recovered identically; Parseval energy = 30 matches in both worlds!",
      practicalInsight: "Further practice: [Read: DSP Guide Ch. 8](https://www.dspguide.com) · [Try: Think DSP](https://greenteapress.com/wp/think-dsp/) · [Watch / Read: MIT OCW Lectures 10–11](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)"
    },
    speakerNotes:
      "SAY IN CLASS: 'Look how easy the IDFT check at n=0 is: e^0 is always 1, so you literally just add up all the frequency buckets and divide by N! Notice 10 - 2 - 2 - 2 = 4, divided by 4 equals 1—the exact first number of [1, 2, 3, 4]! And Parseval just says energy is never lost when you switch between time and frequency.'"
  },
  {
    id: 58,
    title: "Common Mistakes in 2.8: Inverse Fourier Transform",
    subtitle: "Three simple slips when rebuilding a time signal",
    sectionTag: "2.8 Inverse Fourier Transform (0.5h)",
    type: "misconceptions",
    bullets: [
      "**Forgetting to Divide by $N$**: Skipping $1/N$ makes the rebuilt wave $N$ times too tall ($x[0]=4$ instead of $1$).",
      "**Using $-j$ Instead of $+j$**: Forgetting to flip $-j$ to $+j$ flips your rebuilt wave backward in time!",
      "**Zeroing Bin $k$ Without Mirror Bin $N - k$**: If you delete frequency $X[k]$ without deleting its partner $X[N-k]$, the IFFT returns imaginary numbers instead of clean real volts."
    ],
    speakerNotes:
      "SAY IN CLASS: 'Warn students about Mistake #3: real waveforms ALWAYS come in mirror pairs k and N-k. Whenever you erase a bad frequency peak at k=5 in a 64-point FFT, always erase its mirror twin at 64-5=59 too!'"
  },
  {
    id: 59,
    title: "2.8 Check Yourself: Inverse Fourier Transform",
    subtitle: "Quick mental check on scaling and symmetry",
    sectionTag: "2.8 Inverse Fourier Transform (0.5h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** What happens to your rebuilt signal if you forget the $1/N$ factor in an $N = 1024$ IDFT?",
      "**Q2.** You zero bin $k = 10$ inside a $128$-point real spectrum before running IFFT. What other bin must you zero?",
      "**Q3.** If time-domain energy $\\sum |x[n]|^2 = 50$ for $N=4$, what does $\\sum |X[k]|^2$ equal?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: Every voltage value comes out 1024× too large!\nQ2: Mirror bin 128 - 10 = 118.\nQ3: By Parseval's Theorem, Σ|X[k]|² = N × 50 = 4 × 50 = 200.",
    takeaway: "Verify all three, then click Reveal Answers."
  },

  // ===========================================================================
  // SECTION 2.9: PROCESSING AND PRESENTATION OF DATA (0.5 HOUR)
  // ===========================================================================
  {
    id: 60,
    title: "2.9 Why This Matters: Making Plots People Actually Read Correctly",
    subtitle: "Even right math misleads engineers if axes, scales, or changing speeds are plotted poorly",
    sectionTag: "2.9 Presentation of Data (0.5h)",
    type: "why-matters",
    bullets: [
      "**Linear Plots Hide Small Faults**: A giant 50 Hz peak squashes an early bearing defect ($100\\times$ smaller) flat against the bottom axis.",
      "**Changing Speeds Blur One FFT**: A spinning-up motor smears across a regular FFT so you can't tell *when* resonance struck.",
      "**Single FFTs Look Spiky**: One noisy snapshot jumps up and down randomly; averaging blocks smooths the noise floor.",
      "**Three Gold Standards**: **dB scale**, **Welch averaged PSD**, and **STFT Spectrograms** solve all three problems!"
    ],
    equation: "\\mathrm{Mag}_{\\text{dB}} = 20\\log_{10}\\!\\left(\\frac{|X[k]|}{V_{\\text{ref}}}\\right), \\qquad \\Delta t \\cdot \\Delta f \\ge \\frac{1}{4\\pi}",
    takeaway: "Great engineers don't just compute FFTs—they label Hz axes clearly and pick the right plot for steady vs. changing speeds.",
    speakerNotes:
      "SAY IN CLASS: 'Think of presenting DSP data like taking a photo: even with a great camera, bad zoom or blurry shutter hides what matters. Section 2.9 teaches three simple plotting habits every mechanical engineer should use.'"
  },
  {
    id: 61,
    title: "dB Scale, Welch PSD & STFT Spectrograms",
    subtitle: "Microscope zoom for weak peaks + 'Sheet Music' for speeding-up machines",
    sectionTag: "2.9 Presentation of Data (0.5h)",
    type: "figure",
    figureKey: "u2_fig8",
    figureCaption: "STFT Spectrogram reading like musical sheet notes as a motor ramps up in frequency over time.",
    bullets: [
      "**Always Show Hz + dB**: Label x-axis in real **Hz** ($k\\cdot f_s/N$), never raw bin numbers, and use **dB ($20\\log_{10}$)** so weak $-40\\text{ dB}$ faults stand out clearly.",
      "**Welch PSD (Steady Machines)**: Averages overlapping windowed FFT chunks to calm random jitter.",
      "**STFT Spectrogram (Speeding-Up Machines)**: Plots Time (x) × Frequency (y) × Color Strength—like sheet music! Wide windows give crisp frequency ($\\Delta f$); short windows give crisp timing ($\\Delta t$)."
    ],
    takeaway: "Use **Welch PSD (dB)** when speed is steady; use an **STFT Spectrogram** when machine speed ramps up or down.",
    speakerNotes:
      "SAY IN CLASS: 'Point to the heatmap on screen: tell students this is literally musical sheet music for a motor! Left-to-right is time in seconds, bottom-to-top is pitch/frequency in Hz, and bright red means loud vibration. Notice the line slopes upward as the motor speeds up! Remind them of the simple trade-off: longer window = sharper Hz line, blurrier timing.'"
  },
  {
    id: 62,
    title: "2.9 Check Yourself: Processing & Presentation of Data",
    subtitle: "Pick the right plot and check decibel intuition",
    sectionTag: "2.9 Presentation of Data (0.5h)",
    type: "check-understanding",
    bullets: [
      "**Q1.** A gas turbine accelerates from $0$ to $12{,}000\\text{ RPM}$ in $15\\text{ s}$. Would you show one big FFT or an **STFT spectrogram**?",
      "**Q2.** Shaft vibration is $1.00\\text{ V}$, and a tiny gear tooth crack is $0.01\\text{ V}$ ($100\\times$ smaller). How many $\\text{dB}$ below the shaft peak is the crack?",
      "**Q3.** If you make your STFT time window $2\\times$ wider to sharpen frequency lines, what happens to your timing sharpness $\\Delta t$?"
    ],
    speakerNotes:
      "ANSWERS TO SHARE IN CLASS:\nQ1: STFT Spectrogram! Because frequency climbs with RPM over those 15 seconds, a spectrogram tracks exactly when resonance happens.\nQ2: 20 log10(0.01 / 1.00) = -40 dB! (Easy rule: 10× smaller = -20 dB; 100× smaller = -40 dB; 1000× smaller = -60 dB.)\nQ3: Timing sharpness Δt gets 2× wider (less precise in time), due to Δt·Δf ≥ 1/(4π).",
    takeaway: "Discuss answers, then click Reveal Answers."
  },

  // ===========================================================================
  // CLOSING REFERENCE: FORMULA SHEET & CURATED RESOURCES
  // ===========================================================================
  {
    id: 63,
    title: "Formula Sheet — Part 1: Capture & Filtering (2.1 – 2.4)",
    subtitle: "Every symbol defined simply for quick exam and lab revision",
    sectionTag: "Formula Sheet",
    type: "review",
    bullets: [
      "**Energy & Power (2.1)**: $E = \\int_{-\\infty}^{\\infty}|x(t)|^2 dt, \\quad P = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|x(t)|^2 dt$",
      "**Even & Odd Split (2.1)**: $x_e(t) = \\frac{1}{2}[x(t)+x(-t)], \\quad x_o(t) = \\frac{1}{2}[x(t)-x(-t)]$",
      "**Nyquist & Aliasing (2.2)**: $f_s > 2f_{\\max}\\;(f_N = f_s/2), \\quad f_{\\text{alias}} = |f_0 - m\\cdot f_s|$",
      "**ADC Step & SNR (2.2)**: $\\Delta V = \\frac{V_{\\text{FSR}}}{2^N}, \\quad \\sigma_q = \\frac{\\Delta V}{\\sqrt{12}}, \\quad \\mathrm{SNR} = 6.02N + 1.76\\text{ dB}$",
      "**CMRR & Convolution (2.3–2.4)**: $\\mathrm{CMRR}_{\\text{dB}} = 20\\log_{10}(A_d/A_{\\text{cm}}), \\quad y[n] = \\sum_k x[k]h[n-k]$"
    ],
    takeaway: "Always write units next to answers: Hz ($f$), seconds ($T$), Volts/mV ($\\Delta V$), and dB ($\\mathrm{SNR}$).",
    speakerNotes:
      "SAY IN CLASS: 'Use Part 1 and Part 2 as a 2-page cheat sheet while solving the 8 practice questions at the end of the textbook.'"
  },
  {
    id: 64,
    title: "Formula Sheet — Part 2: Fourier & Plotting (2.5 – 2.9)",
    subtitle: "Continuous, discrete, fast, inverse, and data presentation equations",
    sectionTag: "Formula Sheet",
    type: "review",
    bullets: [
      "**CTFT Pair (2.5)**: $X(\\omega) = \\int_{-\\infty}^{\\infty} x(t)e^{-j\\omega t}dt, \\quad x(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} X(\\omega)e^{j\\omega t}d\\omega$",
      "**DFT & Spacing (2.6)**: $X[k] = \\sum_{n=0}^{N-1} x[n]e^{-j\\frac{2\\pi}{N}kn}, \\quad \\Delta f = \\frac{f_s}{N} = \\frac{1}{T}$",
      "**FFT Butterfly & Speed (2.7)**: $X[k] = E[k] \\pm W_N^k O[k], \\quad N^2 \\text{ vs. } N\\log_2 N$",
      "**IDFT & Parseval (2.8)**: $x[n] = \\frac{1}{N}\\sum_{k=0}^{N-1} X[k]e^{+j\\frac{2\\pi}{N}kn}, \\quad \\sum |x[n]|^2 = \\frac{1}{N}\\sum |X[k]|^2$",
      "**dB & Gabor Limit (2.9)**: $\\mathrm{Mag}_{\\text{dB}} = 20\\log_{10}(|X[k]|/V_{\\text{ref}}), \\quad \\Delta t \\cdot \\Delta f \\ge \\frac{1}{4\\pi}$"
    ],
    takeaway: "Listening longer ($T$) sharpens $\\Delta f$; using FFT cuts compute time without changing the answer.",
    speakerNotes:
      "SAY IN CLASS: 'Remind students that the forward DFT has -j and NO 1/N; the inverse IDFT has +j and DOES divide by 1/N!'"
  },
  {
    id: 65,
    title: "Curated Learning Resources (Watch, Read & Try)",
    subtitle: "Recommended free guides, videos, and Python notebooks (all open in new tab)",
    sectionTag: "Resources",
    type: "comparison-table",
    comparisonTable: {
      headers: ["Resource", "Use it for", "Sections"],
      rows: [
        [
          "[Read: The Scientist & Engineer's Guide to DSP](https://www.dspguide.com)",
          "Friendly, intuitive free textbook for sampling, filters, convolution, DFT & FFT",
          "2.1 – 2.8"
        ],
        [
          "[Try: Think DSP by Allen B. Downey](https://greenteapress.com/wp/think-dsp/)",
          "Hands-on Python & Jupyter notebooks for spectra, filtering, correlation & windows",
          "2.4 – 2.8"
        ],
        [
          "[Watch: 3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY)",
          "Best visual explanation of frequency winding before starting the CTFT math",
          "2.5 (Start)"
        ],
        [
          "[Watch: Brian Douglas DSP & Control Videos](https://www.youtube.com/user/ControlLectures)",
          "Clear visual mini-lectures on frequency response and transforms",
          "2.5 – 2.8"
        ],
        [
          "[Read: NI Data Acquisition Resources](https://www.ni.com/en/shop/data-acquisition.html)",
          "Practical engineering guides on sampling, aliasing & signal conditioning",
          "2.2 – 2.3"
        ],
        [
          "[Watch / Read: MIT OCW Signals & Systems (RES.6-007)](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/)",
          "Pick only Lectures 2–3 (Signals), 8–9 (CTFT), 10–11 (DTFT/DFT) & 16 (Sampling)",
          "2.1, 2.5 – 2.8"
        ]
      ],
      verdict: "If a topic feels tough, start by watching 3Blue1Brown (2.5), reading DSP Guide (plain English), and playing with Think DSP!"
    },
    speakerNotes:
      "SAY IN CLASS: 'Tell students to bookmark this slide! For MIT OCW RES.6-007, emphasize picking just Lectures 2–3, 8–9, 10–11, and 16 rather than watching all 26 lectures.'"
  }
];

export const LECTURE_PY_SOURCE_UNIT2 = `#!/usr/bin/env python3
"""
lecture_unit2.py - Vector SVG Asset Generator for Unit II: Digital Signal Processing (10 hrs)
Course: MEC 232 — Instrumentation & Measurement (BE Mechanical, IOE Pulchowk)
Author: Er. Saroj Chalise
"""

import os
import matplotlib.pyplot as plt

FIGURES_DIR = "figures_unit2"
os.makedirs(FIGURES_DIR, exist_ok=True)

plt.rcParams['font.family'] = 'serif'
plt.rcParams['font.serif'] = ['Times New Roman', 'Liberation Serif', 'DejaVu Serif']
plt.rcParams['font.size'] = 20
plt.rcParams['svg.fonttype'] = 'none'

ASSETS = [
    "u2_fig1_signal_taxonomy.svg",
    "u2_fig2_sampling_and_aliasing.svg",
    "u2_fig11_adc_bit_depth_comparison.svg",
    "u2_fig3_dsp_signal_chain.svg",
    "u2_fig3c_analog_filter_comparison.svg",
    "u2_fig9_dewesoft_daq_architecture.svg",
    "u2_fig4a_convolution_and_correlation.svg",
    "u2_fig4_fir_vs_iir_filters.svg",
    "u2_fig5_fourier_decomposition.svg",
    "u2_fig6a_dft_twiddle_clock_and_bins.svg",
    "u2_fig6_dft_leakage_and_windowing.svg",
    "u2_fig7_fft_butterfly_dit.svg",
    "u2_fig12_end_to_end_case_study.svg",
    "u2_fig8_stft_spectrogram_presentation.svg",
]

print(f"Configured {len(ASSETS)} 16:9 Vector SVGs for Unit II in {FIGURES_DIR}/.")
`;

export const LECTURE_QMD_SOURCE_UNIT2 = `---
title: "Unit II: Digital Signal Processing"
subtitle: "From Shaking Machines to Clear Computer Numbers — Made Simple (10 Hours)"
author: "Er. Saroj Chalise"
format:
  revealjs:
    theme: default
    slide-number: true
    transition: slide
    hash-type: number
    center: false
    width: 1600
    height: 900
    margin: 0.05
    chalkboard: true
---

## The Whole Story in 60 Seconds

- A machine shakes smoothly; a computer only holds lists of whole numbers.
- **Snapshots ($f_s$)** slice time; **ADC bits ($N$)** round voltage heights like a ruler.
- **Conditioning** boosts tiny signals and washes away 50 Hz hum before sampling.
- **Fourier / FFT** acts like tasting a smoothie to name each vibration ingredient inside.

## Unit II Learning Outcomes

- Know common types of engineering signals (**2.1**).
- Acquire & characterize digital signals safely (**2.2**).
- Apply signal conditioning before digitizing (**2.3**).
- Process signals using averaging, filters, convolution, correlation & Fourier transforms (**2.4–2.8**).
- Present and interpret processed plots accurately (**2.9**).

## 10-Hour Time Plan

| Section | Topic | Hours |
|---|---|---|
| 2.1 | Types of signals | 1.0 h |
| 2.2 | Acquisition & properties of digital signals | 2.0 h |
| 2.3 | Signal conditioning | 1.5 h |
| 2.4 | Signal processing techniques | 1.5 h |
| 2.5 | Fourier transform | 1.0 h |
| 2.6 | Discrete Fourier transform | 1.0 h |
| 2.7 | Fast Fourier transform | 1.0 h |
| 2.8 | Inverse Fourier transform | 0.5 h |
| 2.9 | Processing and presentation of data | 0.5 h |

# 2.1 Types of Signals (1.0 h)

## Why This Matters & Everyday Analogy

- Thermometer = slow drift; Motor = repeating loop; Hammer tap = one flash.
- **Analog** = smooth pencil line; **Discrete-Time** = dots every $T_s$; **Digital** = dots rounded to whole ruler marks.
- **Energy signals** fade out ($E < \\infty, P = 0$); **Power signals** run continuously ($E = \\infty, 0 < P < \\infty$).

![Signal taxonomy diagram](figures_unit2/u2_fig1_signal_taxonomy.svg){fig-alt="Signal taxonomy diagram"}

::: {.notes}
SAY IN CLASS: Analog is a smooth pencil drawing; Digital is dots rounded into whole numbers so Excel/Python can save them.
:::

## 2.1 Check Yourself

- Is a voltage snapshot frozen every $1\\text{ ms}$ (before rounding) analog, discrete-time, or digital? {.fragment}
- Classify a hammer tap vs. a steady 50 Hz motor as Energy or Power. {.fragment}

::: {.notes}
Answers: Discrete-time; Hammer = Energy, 50 Hz motor = Power.
:::

# 2.2 Digital Acquisition (2.0 h)

## Why This Matters: Slow Cameras & Coarse Rulers

- **Aliasing**: Clicking snapshots too slowly turns fast gear tones into fake slow waves (like backward movie wheels).
- **Quantization**: Too few ADC bits turn tiny sensor changes into flat staircase steps.

## Nyquist, Aliasing & Worked Example

- Rule: $f_s > 2 f_{\\max}$ ($f_N = f_s/2$). Use $5\\times\\text{–}10\\times f_{\\max}$ in practice.
- **Example**: $700\\text{ Hz}$ sampled at $1000\\text{ Hz}$ appears at $|700 - 1000| = \\mathbf{300\\text{ Hz}}$.

![Nyquist sampling and aliasing diagram](figures_unit2/u2_fig2_sampling_and_aliasing.svg){fig-alt="Sampling and aliasing diagram"}

## ADC Ruler Steps & Worked Comparison

- $\\Delta V = V_{\\text{FSR}}/2^N$, $\\sigma_q = \\Delta V/\\sqrt{12}$, ideal $\\mathrm{SNR} = 6.02N + 1.76\\text{ dB}$.
- **12-bit, 5 V**: $\\Delta V \\approx \\mathbf{1.22\\text{ mV}}$, ideal $\\mathrm{SNR} \\approx \\mathbf{74\\text{ dB}}$.
- **10-bit, 3.3 V**: $\\Delta V \\approx \\mathbf{3.22\\text{ mV}}$, ideal $\\mathrm{SNR} = \\mathbf{61.96\\text{ dB}}$.

![ADC bit depth comparison](figures_unit2/u2_fig11_adc_bit_depth_comparison.svg){fig-alt="ADC bit depth comparison"}

## Common Mistakes & Check Yourself (2.2)

- Thinking Python can remove aliasing after sampling; sampling at literally $2 f_{\\max}$.
- Check: Where does an 1800 Hz tone fold if sampled at 2000 Hz? {.fragment}

::: {.notes}
Answer: |1800 - 2000| = 200 Hz. Read NI DAQ Resources and MIT OCW Lecture 16.
:::

# 2.3 Signal Conditioning (1.5 h)

## Boost, Cancel 50 Hz Hum & Filter Before ADC

- **Twisted wires + High CMRR** ($20\\log_{10}(A_d/A_{\\text{cm}})$) subtract out shared 50 Hz mains noise.
- **Analog Pre-Filters**: **Butterworth** (flat height), **Chebyshev** (steep wall), **Bessel** (clean pulse shape).
- **Galvanic Isolation**: Optical/magnetic gap protects PCs from heavy ground surges.

![Analog anti-aliasing filter comparison](figures_unit2/u2_fig3c_analog_filter_comparison.svg){fig-alt="Analog filter comparison"}

## 2.3 Check Yourself

- Which filter saves sharp hammer-impact shapes without ringing? {.fragment}

::: {.notes}
Answer: Bessel filter.
:::

# 2.4 Signal Processing Techniques (1.5 h)

## Averaging, Convolution, Correlation & Filters

- **Averaging $M$ samples** shrinks random noise by $\\sqrt{M}$.
- **Convolution** ($y[n]=\\sum x[k]h[n-k]$): $x=[1,2,3],\\;h=[1,1] \\implies y = \\mathbf{[1, 3, 5, 3]}$.
- **Correlation** slides without flipping to locate echo delays.
- **FIR vs. IIR** & **Windows** (Rectangular, Hann, Hamming, Blackman).

![Convolution and cross-correlation diagram](figures_unit2/u2_fig4a_convolution_and_correlation.svg){fig-alt="Convolution and correlation diagram"}

## Common Mistakes & Check Yourself (2.4)

- Skipping the flip in convolution, dropping the $L_x+L_h-1$ tail, assuming IIR never blows up.
- Check: Averaging 25 noisy readings shrinks noise by what factor? {.fragment}

::: {.notes}
Answer: √25 = 5x smaller noise. Try Think DSP labs.
:::

# 2.5 Fourier Transform (1.0 h)

## Why This Matters: Un-Blending the Smoothie

- **Watch first**: [3Blue1Brown — But what is the Fourier Transform?](https://www.youtube.com/watch?v=spUNpyF58BY)
- **CTFT**: $X(\\omega) = \\int_{-\\infty}^{\\infty} x(t)e^{-j\\omega t}dt$; Time convolution $\\leftrightarrow$ Frequency multiplication.

![Fourier decomposition diagram](figures_unit2/u2_fig5_fourier_decomposition.svg){fig-alt="Fourier decomposition diagram"}

# 2.6 Discrete Fourier Transform (1.0 h)

## DFT, Listening Time & 4-Point Clock Example

- **Resolution**: $N = 2048$ @ $8\\text{ kHz} \\implies T = \\mathbf{0.256\\text{ s}},\\; \\Delta f \\approx \\mathbf{3.9\\text{ Hz}}$.
- **4-pt DFT**: $x=[1,2,3,4]$ with clock $[1,-j,-1,+j] \\implies X = \\mathbf{[10,\\; -2+2j,\\; -2,\\; -2-2j]}$.
- **Windowing** (Hann/Blackman) fades edges to stop spectral leakage; watch out for zero-padding myths!

![4-point DFT clock weights and spectrum](figures_unit2/u2_fig6a_dft_twiddle_clock_and_bins.svg){fig-alt="4-point DFT diagram"}

# 2.7 Fast Fourier Transform (1.0 h)

## Smart Symmetry Speedup (Same Answer, Way Faster)

- Butterfly reuses one multiply with $+\\text{ and }-$ signs.
- **Speed ($N^2$ vs. $N\\log_2 N$)**: $N=1024 \\implies \\approx \\mathbf{100\\times}$ faster; $N=65536 \\implies \\approx \\mathbf{4000\\times}$ faster.

![FFT Radix-2 butterfly diagram](figures_unit2/u2_fig7_fft_butterfly_dit.svg){fig-alt="FFT butterfly diagram"}

# 2.8 Inverse Fourier Transform (0.5 h)

## Rebuilding Signals & Common Mistakes

- **IDFT**: $x[n] = \\frac{1}{N}\\sum X[k]e^{+j2\\pi kn/N}$ recovers $x[0] = \\mathbf{1}$ and preserves Parseval energy ($30=30$).
- **Common Mistakes**: Forgetting $1/N$, keeping $-j$, or forgetting conjugate mirror bin $N-k$.

# 2.9 Data Presentation (0.5 h)

## dB Scale, Welch PSD & STFT Spectrograms

- Plot real **Hz** axes and **dB** ($20\\log_{10}$) so tiny bearing faults appear clearly.
- Use **Welch PSD** for steady speeds; use **STFT spectrograms** for ramping speeds ($\\Delta t\\cdot\\Delta f \\ge \\frac{1}{4\\pi}$).

![STFT spectrogram diagram](figures_unit2/u2_fig8_stft_spectrogram_presentation.svg){fig-alt="STFT spectrogram diagram"}

## Resources

| Resource | Use it for | Sections |
|---|---|---|
| [Read: DSP Guide (dspguide.com)](https://www.dspguide.com) | Intuitive free DSP textbook | 2.1–2.8 |
| [Try: Think DSP](https://greenteapress.com/wp/think-dsp/) | Python & Jupyter labs | 2.4–2.8 |
| [Watch: 3Blue1Brown](https://www.youtube.com/watch?v=spUNpyF58BY) | Visual Fourier winding hook | 2.5 |
| [Watch: Brian Douglas](https://www.youtube.com/user/ControlLectures) | Control & DSP lectures | 2.5–2.8 |
| [Read: NI DAQ Resources](https://www.ni.com/en/shop/data-acquisition.html) | Sampling & conditioning guides | 2.2–2.3 |
| [Watch/Read: MIT OCW RES.6-007](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/) | Lectures 2–3, 8–9, 10–11, 16 | 2.1, 2.5–2.8 |
`;
