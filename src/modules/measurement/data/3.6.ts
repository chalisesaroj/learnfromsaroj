import { Slide } from '../types';

export const SLIDES_3_6: Slide[] = [
  {
    id: '3.6-1',
    topic: '3.6',
    title: 'Measuring Distance & Speed Without Touching',
    subtitle: 'Sound echoes (Ultrasonic), Radar waves, Laser triangles, and Spinning Encoders',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'How does a car bumper know a wall is 40 cm away, or a robot know how fast its wheels spin? Engineers use two main ideas: (1) Bounce a shout or light flash off the wall and time the round-trip echo (Time-of-Flight), OR (2) Shine a laser dot sideways and watch where the dot lands on a tiny camera chip (Triangulation)!',
        analogy:
          'Ultrasonic ranging works just like a bat in a cave or shouting across a canyon: count seconds until the echo returns, divide by 2 (there and back), and multiply by the speed of sound! Laser triangulation is like gauging distance with your two eyes — closer objects make the spot shift sideways on your retina.',
        takeaway: 'Echo sensors time round-trip travel (d = c·t/2). Triangulation shifts a laser spot across a camera strip (closer = bigger shift).'
      },
      {
        t: 'figure',
        id: 'distance_speed',
        caption: 'Top: Ultrasonic pulse-echo bouncing off a wall; Bottom: Laser triangulation spot shifting across CMOS camera pixels',
        labels: ['1: Sound Tx/Rx', '2: Echo Wave', '3: Target Wall', '4: Laser Beam', '5: Camera Strip']
      },
      {
        t: 'construction',
        parts: [
          { n: 1, name: 'Piezo Speaker/Mic (40 kHz)', role: 'Chirps a silent high-pitched ultrasonic ping, then switches to listen mode for the echo' },
          { n: 2, name: 'Acoustic Echo Wave', role: 'Travels to target and back (total distance = 2d) at sound speed c (~343 m/s)' },
          { n: 3, name: 'Target Surface', role: 'Must reflect wave back; tilted smooth glass or fluffy foam can bounce or swallow echoes!' },
          { n: 4, name: 'Laser Diode Emitter', role: 'Projects a pinpoint red dot sitting a fixed spacing b away from the camera lens' },
          { n: 5, name: 'CMOS Camera Pixel Strip', role: 'Close targets push the dot far sideways (large x); distant targets pull it closer to center (d = f·b/x)' }
        ]
      }
    ]
  },
  {
    id: '3.6-2',
    topic: '3.6',
    title: 'Distance & Speed Equations (Plain-English Breakdown)',
    subtitle: 'Why echo formulas divide by 2 and why sound speed needs temperature',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Every echo formula (ultrasonic, radar, LiDAR) has a "/ 2" because the wave travels THERE and BACK! And for speed: a police radar gun or laser Doppler beam notices the pitch/frequency shifts up when an object rushes toward it (just like an ambulance siren rising in pitch as it approaches).',
        analogy:
          'Ambulance siren pitch shifts = Doppler speed (f_d). Counting spokes passing a gap as a bike wheel spins = Optical Encoder RPM!',
        takeaway: 'Echo distance = ½ × speed × round-trip time. Shaft RPM = 60 × (pulses per second ÷ slots per turn).'
      },
      {
        t: 'formula',
        title: 'Distance Formulas (Ultrasonic, Radar Chirp, Laser Triangle)',
        plainMeaning:
          'Ultrasonic divides c·t by 2 (round trip!), noting sound speeds up in warm air. FMCW Radar sweeps frequency and reads beat frequency f_b. Laser triangulation uses similar triangles: distance = (focal length × baseline) ÷ pixel shift x.',
        tex: 'd = \\frac{c\\,t}{2}, \\quad c = 331.3\\sqrt{1 + \\frac{T}{273.15}}, \\quad R_{\\text{radar}} = \\frac{c\\,f_b\\,T_{\\text{chirp}}}{2B}, \\quad d_{\\text{tri}} = \\frac{f\\,b}{x}',
        vars: [
          { sym: 'c', meaning: 'Wave speed (~343 m/s sound in 20 °C air; 3×10⁸ m/s for radar/light)', unit: 'm/s' },
          { sym: 'f_b, B', meaning: 'Radar beat pitch difference & chirp sweep width', unit: 'Hz' },
          { sym: 'f, b, x', meaning: 'Camera lens focal length, laser spacing, spot shift on sensor', unit: 'm' }
        ]
      },
      {
        t: 'formula',
        title: 'Speed Formulas (Doppler Pitch Shift & Wheel Encoders)',
        plainMeaning:
          'Doppler velocity reads how much higher/lower the echoed wave pitch shifted (f_d). An optical shaft encoder shines LED light through a slotted wheel: 60 seconds/min × pulse rate ÷ slots per revolution = exact RPM!',
        tex: 'v_{\\text{Doppler}} = \\frac{f_d\\,c}{2f_0}, \\qquad v_{\\text{LDV}} = \\frac{f_D\\,\\lambda}{2\\sin(\\theta/2)}, \\qquad N_{\\text{RPM}} = \\frac{60\\,f}{\\text{PPR}}',
        vars: [
          { sym: 'f_d, f_D', meaning: 'Echo frequency shift caused by moving target', unit: 'Hz' },
          { sym: '\\text{PPR}', meaning: 'Encoder slots/pulses per 1 full shaft turn', unit: 'pulses/rev' }
        ]
      }
    ]
  },
  {
    id: '3.6-3',
    topic: '3.6',
    title: 'Working Backwards: Echo Time & Pulse Rate → Meters & RPM',
    subtitle: 'Interactive ultrasonic, laser triangulation, and encoder calculator',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'Microcontrollers measure microseconds with a timer! If an ultrasonic echo returns in 10 milliseconds (0.010 s), sound traveled 3.43 meters total — half going out, half coming back — so the wall is 1.715 meters away.',
        analogy:
          'Wait 3 seconds between lightning flash and thunder crack → 3 × 343 m = 1 km away. Same exact timer math, just divided by 2 for two-way echo!',
        takeaway: 'Don’t forget room temperature T for sound speed c(T), and remember the "/ 2" for round-trip echoes!'
      },
      {
        t: 'backcalc',
        title: 'Echo Time / Pixel Offset / Pulse Rate → Distance & RPM',
        plainStory:
          'First find true sound speed c at current air temperature T, multiply by echo time t and divide by 2 for distance d. For wheel encoders, multiply pulses-per-second f by 60 (seconds in a minute) and divide by slots-per-revolution (PPR).',
        chain: ['Measure Echo t / Shift x / Hz f', 'Correct Sound Speed c(T)', 'Apply ToF ÷ 2 or 60/PPR', 'Distance (m) or RPM'],
        tex: [
          'd_{\\text{US}} = \\frac{331.3\\sqrt{1+T/273.15}\\cdot t}{2}, \\qquad N = \\frac{60\\,f}{\\text{PPR}}'
        ],
        example: {
          given: { Echo_Time: '10.0 ms', Air_Temp: '20 °C', Encoder_Hz: '600 Hz', Slots_PPR: '60' },
          result: 'Sound speed c = 343.2 m/s → Wall = 1.716 m; Wheel Speed = 600 RPM',
          sanityCheck: 'Ignore echoes closer than ~20 cm on basic ultrasonic sensors (transducer ringing "blind zone").'
        },
        widget: 'distance_speed_calc'
      }
    ]
  },
  {
    id: '3.6-4',
    topic: '3.6',
    title: 'Ultrasonic vs Radar vs Laser vs Encoders',
    subtitle: 'Why self-driving cars combine sensors instead of trusting just one',
    objective: ['O1'],
    blocks: [
      {
        t: 'intuition',
        summary:
          'No single distance sensor wins everywhere! Ultrasonic is $2 cheap for parking bumpers, but useless at 100 m or in strong wind. LiDAR draws razor-sharp 3D maps, but fog/rain scatters laser beams. Radar punches right through thick fog, rain, and mud!',
        analogy:
          'Cars use eyes (cameras), bats (ultrasonic parking sensors), laser tape measures (LiDAR), and all-weather radar together so fog or darkness never blinds them.',
        takeaway: 'Radar beats bad weather; Laser triangulation wins micron precision up close; Ultrasonic is cheapest for short range.'
      },
      {
        t: 'compare',
        caption: 'Distance & Speed Sensor Comparison',
        cols: ['Sensor', 'Working Range', 'Precision', 'Fog / Rain / Temp Effect', 'Cost'],
        rows: [
          ['Ultrasonic Sonar', '0.2 – 10 m', '±1–3 mm', 'Sensitive to hot/cold air & wind', 'Very Cheap'],
          ['Radar (FMCW/Doppler)', '1 – 250 m', '±0.1 m', 'Sees cleanly through fog, rain, dust', 'Medium'],
          ['Laser Triangulation', '0.02 – 1 m', '±1–10 μm (hair-thin!)', 'Dislikes dust or mirror surfaces', 'Medium'],
          ['Laser ToF / LiDAR', '0.5 – 200 m', '±1–2 cm', 'Heavy fog/rain scatters laser dots', 'High'],
          ['Optical Wheel Encoder', 'Mounted on shaft', '±0.01°', 'Sealed dustproof IP67 cases work anywhere', 'Low–Med']
        ]
      },
      {
        t: 'callout',
        kind: 'warn',
        text: 'Remember two ultrasonic pitfalls: a short "blind zone" right in front of the speaker face while it finishes ringing, and up to ±10% range error across winter/summer temperatures if c(T) is ignored!'
      },
      { t: 'quizlink', quizId: 'quiz-3.6', label: 'Practice 3.6 Distance & Speed Quiz' }
    ]
  }
];
