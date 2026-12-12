/**
 * Unit IV: Measurement Systems (10 hrs)
 * Professional, Projector-Ready Classroom Presentation
 * Strict Back-Bench Visibility Standard: 18px–22px / 18pt–22pt across ALL text & figures
 * Course: MEC 232 (3-1-1) · Instrumentation and Measurement
 * Pokhara University / BE Mechanical Curriculum Alignment
 *
 * Syllabus Scope (Unit IV · Topics 3.1 – 3.7):
 *   3.1 Sensors and Transducers
 *   3.2 Force, Moment and Torque Measurement (3.2.1–3.2.4)
 *   3.3 Flow & Pressure Measurement, Visualization & Fluid Power (3.3.1–3.3.4)
 *   3.4 Thermal Measurement
 *   3.5 Pyrometry and Infrared Measurements
 *   3.6 Distance and Speed Sensors (Electric, Magnetic, Optical & Acoustic)
 *   3.7 Vibration Measurement
 *
 * Instructor: Er. Saroj Chalise
 * BE Mechanical (IOE Pulchowk, 2014) | ME Mechanical (IOE Pulchowk, 2019)
 */

import { SlideData } from '../types/chapterDeck';

import u4SensorsPhoto from '../assets/images/u4_sensors_collection_1796655098938.jpg';
import u4ManometerBourdonPhoto from '../assets/images/u4_pressure_manometer_bourdon_1796655100152.jpg';
import u4FlowObstructionPhoto from '../assets/images/u4_flow_obstruction_meters_1796655102582.jpg';
import u4FlowVisPivPhoto from '../assets/images/u4_flow_visualization_piv_1796655102155.jpg';
import u4ThermalIrPhoto from '../assets/images/u4_thermal_ir_pyrometry_1796655102933.jpg';
import u4VibrationAccelPhoto from '../assets/images/u4_vibration_accelerometer_1796655104567.jpg';

export const UNIT4_SLIDES_DATA: SlideData[] = [
  // =========================================================================
  // OPENING & UNIT MENTAL MAP (Slides 1 - 4)
  // =========================================================================
  {
    id: 1,
    title: 'UNIT IV: MEASUREMENT SYSTEMS',
    subtitle: 'Sensor Construction, Schematics, Real Hardware Photos & Live Labs · 10 Hours',
    sectionTag: 'MEC 232 · BE Mechanical · Unit IV',
    type: 'title',
    imageUrl: u4SensorsPhoto,
    imageCaption:
      'Industrial sensors: Capacitive, Magnetic/Hall, Ultrasonic, Laser Optical, PT100 RTD & Type-K Thermocouple.',
    bullets: [
      '**3.1 Sensors & Transducers:** Primary feeler vs. electrical output; active vs. passive hardware',
      '**3.2 Force, Moment & Torque:** Load cells, strain gauges, 6-DOF wrist & ±45° torque telemetry',
      '**3.3 Pressure, Flow & Visualization:** Manometer orientations, Pitot/Venturi, PIV & Schlieren',
      '**3.4–3.7 Thermal, Pyrometry, Field/Wave & Vibration:** RTD, Thermocouple, IR, Field/Wave & IEPE'
    ],
    speakerNotes:
      'Welcome to Unit IV: Measurement Systems. Over 10 lecture hours, we pair real industrial hardware photos with cutaway schematics, live physics simulations, and clear manometer and flow calculations.',
    takeaway:
      'Every instrument turns an invisible push, flow, field, heat, or vibration into a readable signal.'
  },
  {
    id: 2,
    title: 'Unit IV Learning Objectives',
    subtitle: 'Core competencies aligned with the Pokhara University MEC 232 syllabus',
    sectionTag: 'Syllabus Objectives',
    type: 'objectives',
    bullets: [
      '**O1 · Sensors & Transducers:** Distinguish primary sensors from electrical transducers and classify active vs. passive types.',
      '**O2 · Force, Moment & Torque:** Explain load cells, foil strain gauges, 6-DOF balances, and rotary torque shafts.',
      '**O3 · Pressure & Flow Math:** Compute pressure with vertical, inclined, well, and differential manometers, plus Pitot & obstruction flow.',
      '**O4 · Flow Visualization & Fluid Power:** Analyze PIV, Schlieren, and BOS optics and safely instrument hydraulic/pneumatic lines.',
      '**O5 · Thermal, Field/Wave & Vibration:** Compare RTDs, thermocouples, IR pyrometers, field/wave sensors, and accelerometers.'
    ],
    speakerNotes:
      'Walk students through the five Unit IV objectives. Note that the syllabus labels this module Unit IV while numbering its subtopics 3.1 through 3.7.',
    takeaway:
      'Know what each sensor looks like, how it works inside, and how to compute accurate engineering readings.'
  },
  {
    id: 3,
    title: 'Unit IV Curriculum Roadmap',
    subtitle: 'How topics 3.1 to 3.7 connect from hardware anatomy to live engineering labs',
    sectionTag: 'Chapter Mental Map',
    type: 'roadmap',
    columns: {
      left: [
        '**3.1 Sensors & Transducers:** Physical detection, electrical conversion, active vs. passive hardware.',
        '**3.2 Force, Moment & Torque:** S-beam, shear-beam & canister load cells; 6-DOF wrists; ±45° torque collars.',
        '**3.3.1 & 3.3.2 Pressure & Flow:** Manometer orientations & formulas, Bourdon/MEMS, Pitot & Venturi meters.'
      ],
      right: [
        '**3.3.3 & 3.3.4 Visualization & Fluid Power:** Laser PIV, Z-Type Schlieren & BOS labs; hydraulic/pneumatic sensing.',
        '**3.4 & 3.5 Thermal & Pyrometry:** Expansion dials, 3-wire PT100 RTD, thermocouple CJC, optical & IR cameras.',
        '**3.6 & 3.7 Field/Wave & Vibration:** Capacitive, magnetic, laser ToF, Doppler echoes & IEPE accelerometers.'
      ]
    },
    speakerNotes:
      'Keep this map in mind: every section pairs hardware photographs, vector schematics, and live interactive simulations.',
    takeaway:
      'Unit IV covers the complete sensing toolkit of mechanical, aerospace, and process engineering.'
  },
  {
    id: 4,
    title: 'Why Measurement Systems Matter',
    subtitle: 'Real machines are blind without reliable physical sensing',
    sectionTag: 'Engineering Motivation',
    type: 'why-matters',
    bullets: [
      '**Aircraft Flight Safety:** Nose Pitot-static probes tell flight computers airspeed and altitude—clogged ports blind the cockpit.',
      '**Robotics & Automation:** Multi-axis wrist sensors let robot grippers lift fragile glass without crushing it.',
      '**Hydropower & Plant Health:** Accelerometers and IR cameras catch failing turbine bearings and hot joints weeks early.',
      '**Automotive & Medical Precision:** Silicon MEMS chips trigger airbags in milliseconds and regulate ventilators safely.'
    ],
    speakerNotes:
      'Connect each syllabus topic to real engineering systems so students appreciate why sealing, alignment, and mounting decide reliability.',
    takeaway:
      'Safe engineering control begins by picking a sensor whose physical construction matches the job.'
  },

  // =========================================================================
  // SECTION 3.1: SENSORS AND TRANSDUCERS (Slides 5 - 11)
  // =========================================================================
  {
    id: 5,
    title: '3.1 Sensors & Transducers',
    subtitle: 'Primary physical detection vs. electrical energy conversion',
    sectionTag: 'Section 3.1',
    type: 'section-divider',
    speakerNotes:
      'Introduce Section 3.1 by separating the primary physical feeler (sensor) from the electrical converter (transducer).',
    takeaway:
      'A sensor feels the physical world first; a transducer converts that change into an electrical signal.'
  },
  {
    id: 6,
    title: '3.1 Sensor vs. Transducer: Definition & Chain',
    subtitle: 'Clarifying terminology and the multi-stage hardware chain',
    sectionTag: '3.1 Fundamentals',
    type: 'definition',
    definition: {
      term: 'Sensor vs. Transducer',
      symbol: 'Physical → Electrical',
      units: 'mV, 4–20 mA, Hz',
      formalDefinition:
        'A sensor is the primary detector reacting to a physical quantity. A transducer converts that physical energy into a usable electrical output (voltage, current, or frequency).',
      operationalMeaning:
        '1. Primary Sensor: Metal diaphragm flexes under pressure (e.g., mercury bulb needs no wires).\n2. Transduction Element: Bonded foil turns flex into an electrical signal.\n3. Signal Conditioning: Amplifier outputs clean digits or 4–20 mA to a controller.',
      standardReference: 'Rule: Every electrical transducer contains a sensor',
      keyImplication: 'A mercury thermometer is a pure sensor; a digital load cell is a full electrical transducer.'
    },
    speakerNotes:
      'Make sure students never treat sensor and transducer as identical on exams. Contrast the pure mechanical thermometer with an electronic weighing cell.',
    takeaway:
      'The sensor feels the physical change; the transducer turns that change into electricity.'
  },
  {
    id: 7,
    title: '3.1 Real Sensor Hardware Lineup',
    subtitle: 'Recognizing industrial probes on a plant floor by sight',
    sectionTag: '3.1 Real Hardware',
    type: 'concept',
    imageUrl: u4SensorsPhoto,
    imageCaption:
      'Left to right: Capacitive (gray), Inductive/Hall (yellow), Ultrasonic barrel, Laser block, PT100 RTD & Type-K thermocouple.',
    bullets: [
      '**Barrel Proximity Probes (Left):** Plastic/ceramic caps project electric or magnetic fields; threaded steel barrels bolt into brackets.',
      '**Acoustic & Optical (Center):** Sealed piezo disc sends 40 kHz sound pulses; twin-lens optical block fires and catches laser beams.',
      '**Thermal Sheaths (Right):** Stainless tubes shield platinum RTD coils or welded Type-K alloy tips inside hot pipes.',
      '**Rugged Housings:** Metal threads and epoxy potting protect tiny sensing tips from oil, dust, and vibration.'
    ],
    speakerNotes:
      'Give students a visual tour from left to right so they recognize each real sensor housing immediately in a lab or factory.',
    takeaway:
      'Outer threads, lenses, and metal sheaths protect specialized internal elements matched to each physical quantity.'
  },
  {
    id: 8,
    title: '3.1 Active vs. Passive Transducers',
    subtitle: 'Does the device generate its own voltage or need external power?',
    sectionTag: '3.1 Taxonomy',
    type: 'types',
    typesGrid: [
      {
        typeName: 'Active (Self-Generating)',
        badge: 'No Supply Needed',
        description:
          'Draws a tiny bit of energy directly from the physical event to generate its own voltage or charge—no battery or power supply required.',
        keyFeature: 'Uses 2 signal wires; ideal for temperature differences, light, or fast vibration shocks.',
        example: 'Thermocouple (mV), Piezoelectric crystal (charge), Solar photodiode (V).'
      },
      {
        typeName: 'Passive (Externally Powered)',
        badge: 'Needs Excitation',
        description:
          'Creates no electricity alone. Instead, the physical change alters resistance (R), inductance (L), or capacitance (C) read by an external supply.',
        keyFeature: 'Needs DC or AC power, but holds steady readings reliably even when loads stop moving.',
        example: 'Strain gauge (R), PT100 RTD (R), Capacitive probe (C), LVDT (L).'
      }
    ],
    speakerNotes:
      'Explain why a piezo crystal (active) cannot weigh a parked truck all afternoon (charge leaks), while a passive strain-gauge load cell holds static weight all day.',
    takeaway:
      'Active devices generate their own signal; passive devices modulate R, L, or C under external power.'
  },
  {
    id: 9,
    title: 'Figure 4.1A: Sensor-to-Transducer Chain',
    subtitle: 'Toggle between Schematic diagram and Real Sensor Hardware Photo',
    sectionTag: '3.1 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig1a',
    imageUrl: u4SensorsPhoto,
    imageCaption:
      'Industrial sensor lineup showing housings, optical windows, and shielded instrumentation leads.',
    speakerNotes:
      'Trace the four blocks from left to right: Measurand → Primary Sensor → Transduction Element → Conditioning & Display.',
    takeaway:
      'Every electrical transducer follows a four-stage chain from physical feeler to calibrated output.'
  },
  {
    id: 10,
    title: 'Figure 4.1B: Active vs. Passive Working',
    subtitle: 'Comparing self-generating energy flow vs. externally powered bridges',
    sectionTag: '3.1 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig1b',
    imageUrl: u4SensorsPhoto,
    imageCaption: 'Hardware lineup including passive RTD/capacitive probes and active thermocouple/piezo probes.',
    speakerNotes:
      'Contrast the active self-generating thermocouple/piezo loop (top) with the externally excited R/L/C passive bridge (bottom).',
    takeaway:
      'Check for an external power wire: passive transducers modulate R, L, or C using excitation voltage.'
  },
  {
    id: 11,
    title: 'Check Yourself (3.1): Sensors & Transducers',
    subtitle: 'Quick concept check on active vs. passive sensing',
    sectionTag: '3.1 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'A foil strain gauge creates no voltage on its own—you must power it with a bridge supply so resistance changes produce millivolts. How is it classified?',
      options: [
        'Active (self-generating) transducer',
        'Passive (externally excited) transducer',
        'Purely mechanical sensor with no electrical output',
        'Optical radiation pyrometer'
      ],
      correctIndex: 1,
      explanation:
        'Because a strain gauge only alters its electrical resistance when stretched and relies on external excitation power, it is a passive transducer.'
    },
    speakerNotes:
      'Confirm students distinguish active (generates own EMF/charge) from passive (modulates R, L, or C).',
    takeaway:
      'Any transducer needing external power to read R, L, or C changes is passive.'
  },

  // =========================================================================
  // SECTION 3.2: FORCE, MOMENT AND TORQUE MEASUREMENT (Slides 12 - 21)
  // =========================================================================
  {
    id: 12,
    title: '3.2 Force, Moment & Torque',
    subtitle: 'Load cells, strain gauges, multi-axis wrists & rotary torque telemetry',
    sectionTag: 'Section 3.2',
    type: 'section-divider',
    speakerNotes:
      'Transition to Section 3.2: explain how forces and torques are measured indirectly by letting calibrated metal flexures deform slightly.',
    takeaway:
      'We let a precision metal spring flex microscopically and measure its stretch with bonded gauges.'
  },
  {
    id: 13,
    title: '3.2.1 Load Cells: Real Hardware & Construction',
    subtitle: 'Turning heavy pushes and pulls into clean millivolt signals',
    sectionTag: '3.2.1 Load Cells',
    type: 'concept',
    imageUrl: '/assets/unit3/industrial_load_cells.jpg',
    imageCaption:
      'Industrial load cells: S-beam tension/compression cell, shear-beam bar, and heavy canister column.',
    bullets: [
      '**Core Concept:** A calibrated steel or aluminum spring block bends microscopically under load and springs back cleanly.',
      '**Internal Parts:** Machined metal flexure, four foil gauges in a Wheatstone diamond, moisture seal, and shielded cable.',
      '**Working Step-by-Step:** Load bends the metal → opposed gauges stretch and squeeze → bridge unbalances into proportional mV.',
      '**Why 6-Wire Cables Help:** Two extra sense wires monitor true voltage at the cell so long cable drops do not spoil accuracy.'
    ],
    speakerNotes:
      'Point out the machined gauge pockets and welded stainless bellows visible on the real load cell photograph.',
    takeaway:
      'A load cell combines a calibrated elastic metal body with four opposed strain gauges to weigh loads reliably.'
  },
  {
    id: 14,
    title: '3.2.1 Load Cell Types: Geometry & Applications',
    subtitle: 'Picking the right flexure body for cranes, platforms, or heavy trucks',
    sectionTag: '3.2.1 Load Cell Types',
    type: 'types',
    typesGrid: [
      {
        typeName: 'S-Beam (S-Type)',
        badge: 'Pull & Push',
        description:
          'Machined in an "S" profile with threaded top/bottom ends; strain gauges bond onto its central horizontal web.',
        keyFeature: 'Measures both pulling tension and pushing compression accurately along one axis.',
        example: 'Crane hanging scales, suspended hoppers, tensile test rigs.'
      },
      {
        typeName: 'Shear Beam',
        badge: 'Platform Standard',
        description:
          'Cantilever steel bar with a thin milled "I-beam" pocket; four foil gauges bond at ±45° inside that pocket.',
        keyFeature: 'Reads identical weight even if boxes sit slightly off-center on a platform scale.',
        example: 'Factory floor scales, conveyor weighers, pallet jacks.'
      },
      {
        typeName: 'Canister / Column',
        badge: 'Heavy Duty',
        description:
          'Solid alloy-steel cylinder sealed inside a welded stainless can with vertical and hoop gauges around its waist.',
        keyFeature: 'Supports 20 to 500+ tonnes in compression with almost zero vertical sag.',
        example: 'Highway truck weighbridges, railway scales, storage silos.'
      }
    ],
    speakerNotes:
      'Explain why shear beams replaced simple bending beams on shop scales: diagonal shear in the recessed pocket ignores off-center load placement.',
    takeaway:
      'S-beams pull/push, shear beams handle off-center platforms, and canisters carry extreme heavy loads.'
  },
  {
    id: 15,
    title: '3.2.1 Video Walkthrough: Load Cell Bridge Working',
    subtitle: 'Visual tour of flexure bending and Wheatstone bridge output',
    sectionTag: '3.2.1 Video Lab',
    type: 'concept',
    bullets: [
      '**Elastic Spring Action:** Watch how load-bearing steel compresses on top while stretching underneath at the thinned gauge pocket.',
      '**4-Gauge Diamond Wiring:** Two tension and two compression gauges double sensitivity while canceling uniform temperature expansion.',
      '**Typical Output Scaling:** Most industrial cells output 2 mV per Volt of supply at full rated load (e.g., 20 mV at 10 V).'
    ],
    youtubeVideo: {
      videoId: 'xFgHG12t-ug',
      title: 'Load Cell Explained, Types and How It Works',
      channel: 'RealPars',
      topicNote: '3D walkthrough of load cell metal flexure construction and full-bridge signal wiring.'
    },
    speakerNotes:
      'Play key animation segments showing how two gauges stretch and two squeeze inside the machined pocket.',
    takeaway:
      'Full-bridge wiring doubles electrical output and cancels ambient temperature drift automatically.'
  },
  {
    id: 16,
    title: '3.2.2 Strain Gauge Anatomy Inside Load Cells',
    subtitle: 'Macro view of etched foil grid, backing layers, and trim resistors',
    sectionTag: '3.2.2 Strain Gauges',
    type: 'concept',
    imageUrl: '/assets/unit3/strain_gauge_macro.jpg',
    imageCaption:
      'Macro view of metallic foil gauge: etched Constantan zigzag grid, solder pads, and polyimide backing.',
    bullets: [
      '**4-Layer Stack:** Etched copper-nickel foil grid on polyimide film, bonded flat with thin epoxy under protective silicone.',
      '**Resistance Change:** Stretching pulls the zigzag foil longer and thinner, raising resistance; compression lowers resistance.',
      '**Temperature Rejection:** Wiring opposed tension and compression pairs cancels room-temperature expansion errors.',
      '**Factory Trim Foils:** Hidden nickel/copper trim resistors inside load cells fix zero offset and steel stiffness shifts.'
    ],
    speakerNotes:
      'Connect back cleanly to Unit III: this macro photo shows the exact foil grid bonded inside commercial load cells.',
    takeaway:
      'Thin foil backing transfers structural stretch faithfully while opposed bridge wiring rejects thermal drift.'
  },
  {
    id: 17,
    title: 'Interactive Lab: Load Cell: From Force to Final Signal',
    subtitle: 'Trace every stage from mechanical load to 24-bit Arduino weight readout',
    sectionTag: '3.2.2 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_loadcell',
    bullets: [
      '**Mechanical to Electrical:** Applying $0\\text{–}50\\text{ kg}$ bends the flexure, producing $\\pm\\varepsilon$ and $\\Delta R/R = GF\\cdot\\varepsilon$.',
      '**Bridge, HX711 & ADC:** Full Wheatstone bridge outputs $V_{\\text{out}} = V_{\\text{ex}}\\cdot GF\\cdot\\varepsilon$ ($10\\text{ mV}$ at $50\\text{ kg}$), amplified $\\times 128$ to $1.28\\text{ V}$ for 24-bit Arduino readout.'
    ],
    speakerNotes:
      'Step through all 6 stages slowly with students. Toggle Noise & Temp Drift ON so they see how a 4-gauge full bridge cancels +25 °C thermal shifts while a single quarter-bridge gauge drifts by over 12 kg.',
    takeaway:
      'A load cell transforms mechanical weight into digital grams through strain, resistance change, full-bridge millivolts, ×128 gain, and 24-bit conversion.'
  },
  {
    id: 18,
    title: '3.2.3 Multi-Axis (6-DOF) Force & Moment Sensing',
    subtitle: 'Measuring 3 directional pushes and 3 twisting moments together',
    sectionTag: '3.2.3 Multi-Axis Sensing',
    type: 'concept',
    bullets: [
      '**Why Six Axes Matter:** Robot wrists and wind-tunnel wings experience lift, drag, side force, plus roll, pitch, and yaw twists at once.',
      '**Spoked Wheel Construction:** Machined like a Maltese-cross spoked wheel inside one puck, carrying bridges on vertical and side faces.',
      '**Mechanical Crosstalk:** Pushing sideways nudges vertical spokes slightly—mixing small unwanted readings into neighboring channels.',
      '**Calibration Decoupling:** Factory calibration hangs known weights along every axis so software un-mixes pure forces and moments.'
    ],
    speakerNotes:
      'Use a joystick analogy: if you push diagonally, the internal calibration table separates pure X, Y, Z forces from Rx, Ry, Rz torques.',
    takeaway:
      'Spoked flexures sense all 6 forces and moments simultaneously, then calibration un-mixes crosstalk.'
  },
  {
    id: 19,
    title: '3.2.3 Decoupling Matrix for Multi-Axis Force & Moment',
    subtitle: 'How calibration un-mixes cross-axis crosstalk into pure forces and moments',
    sectionTag: '3.2.3 Decoupling Matrix',
    type: 'formula',
    formulaBlock: {
      equation:
        '\\begin{bmatrix} F_x \\\\ F_y \\\\ F_z \\\\ M_x \\\\ M_y \\\\ M_z \\end{bmatrix} = \\begin{bmatrix} C_{11} & C_{12} & \\cdots & C_{16} \\\\ C_{21} & C_{22} & \\cdots & C_{26} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ C_{61} & C_{62} & \\cdots & C_{66} \\end{bmatrix} \\begin{bmatrix} V_1 \\\\ V_2 \\\\ V_3 \\\\ V_4 \\\\ V_5 \\\\ V_6 \\end{bmatrix}',
      label: 'Eq. 4.1 · 6×6 Calibration Decoupling Matrix ([F] = [C][V])',
      description:
        'Software multiplies all 6 raw bridge voltages by the 6×6 decoupling matrix [C] to isolate pure forces and moments.',
      symbols: [
        { symbol: 'F_x, F_y, F_z', name: 'Decoupled Forces', unit: 'N', description: 'True orthogonal force components along X, Y, Z' },
        { symbol: 'M_x, M_y, M_z', name: 'Decoupled Moments', unit: 'N·m', description: 'True roll, pitch, yaw moments about X, Y, Z' },
        { symbol: 'C_{ij}', name: 'Calibration Matrix Entry', unit: 'N/V or N·m/V', description: 'Diagonal terms give main gain; off-diagonal terms cancel crosstalk' }
      ]
    },
    bullets: [
      '**Diagonal Terms ($C_{ii}$):** Main sensitivity converting each axis bridge voltage into its matching force or moment.',
      '**Off-Diagonal Terms ($C_{ij},\\, i \\neq j$):** Small correction weights that subtract unwanted sideways or twisting crosstalk.',
      '**Lab Calibration ($[C] = [S]^{-1}$):** Apply known pure single-axis weights, record raw matrix $[S]$, and invert it.'
    ],
    speakerNotes:
      'Explain why 6 bridges alone are not enough: mechanical flexures slightly couple axes. Multiplying [V] by the 6×6 matrix [C] cancels crosstalk in real time.',
    takeaway:
      'The 6×6 decoupling matrix [F] = [C][V] strips out mechanical crosstalk so each output channel reports a pure axis.'
  },
  {
    id: 20,
    title: 'Interactive Lab: Multi-Axis Force: Robot Hand with 6-DOF Wrist Sensor',
    subtitle: 'Test 6-axis loads, spoke strain, and the 6×6 decoupling matrix live',
    sectionTag: '3.2.3 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_multiaxis',
    bullets: [
      '**6-Axis Wrist Sensing:** Apply $F_x, F_y, F_z$ forces or $M_x, M_y, M_z$ moments and watch which Maltese-cross spokes stretch ($+\\varepsilon$) or compress ($-\\varepsilon$).',
      '**Crosstalk vs. Decoupling:** Toggle Crosstalk ON to see raw bridge voltages $V_1\\text{–}V_6$ mix, then toggle OFF to apply $[F] = [C][V]$ and isolate pure axes.'
    ],
    speakerNotes:
      'Start with Crosstalk ON while pushing Fx so students see ghost readings on Fy and My. Then switch Crosstalk OFF to apply [F]=[C][V] and show every off-axis channel snap to zero. Run Auto Demo to show grip → lift → push → press → twist.',
    takeaway:
      'Spoke flexures couple neighboring axes physically, so multiplying raw voltages by [C] restores pure 6-DOF control.'
  },
  {
    id: 21,
    title: '3.2.4 Torque Measurement: Shaft Twist & Telemetry',
    subtitle: 'Measuring pure twist on high-speed shafts without bending errors',
    sectionTag: '3.2.4 Torque Systems',
    type: 'concept',
    imageUrl: '/assets/unit3/shaft_torque_telemetry.jpg',
    imageCaption:
      'Rotary shaft torque telemetry collar with ±45° bonded foil gauges and contactless inductive pickup.',
    bullets: [
      '**Helical Twist Physics:** Twisting a drive shaft stretches surface fibers along +45° diagonals and squeezes along −45°.',
      '**±45° Shaft Rosette:** Four gauges bonded at ±45° measure pure torque while canceling shaft sag or axial thrust.',
      '**Slip Rings (Contact):** Stationary brushes rub copper rings to carry wires off slow shafts—cheap, but brushes wear out.',
      '**Wireless Telemetry (Contactless):** Inductive collar powers rotating electronics with no battery and beams torque data at 25,000+ RPM.'
    ],
    speakerNotes:
      'Contrast wearing carbon slip-ring brushes with the contactless inductive collar shown in the real photograph.',
    takeaway:
      '±45° gauges isolate pure shaft twist; wireless inductive telemetry eliminates wearing brushes.'
  },
  {
    id: 22,
    title: 'Figure 4.2A: Load Cell Flexure Constructions',
    subtitle: 'Toggle between Schematic cutaway and real Load Cell Photo',
    sectionTag: '3.2 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig2a',
    imageUrl: '/assets/unit3/industrial_load_cells.jpg',
    imageCaption: 'Real S-beam, shear-beam platform bar, and column canister load cells.',
    speakerNotes:
      'Compare how S-beams flex centrally while shear-beams place ±45° gauges inside a milled web pocket.',
    takeaway:
      'Flexure geometry and exact gauge placement decide whether tension, platform shear, or heavy compression is measured.'
  },
  {
    id: 23,
    title: 'Figure 4.2B: 6-DOF Wrist & ±45° Torque Collar',
    subtitle: 'Toggle between Schematic diagram and real Shaft Telemetry Photo',
    sectionTag: '3.2 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig2b',
    imageUrl: '/assets/unit3/shaft_torque_telemetry.jpg',
    imageCaption: 'Real contactless torque telemetry collar mounted around an industrial drive shaft.',
    speakerNotes:
      'Point out the orthogonal axes on the 6-DOF puck (left) and the ±45° helical rosette + inductive collar (right).',
    takeaway:
      'Spoked flexures resolve 6-axis loads while ±45° telemetry collars read spinning shaft torque cleanly.'
  },
  {
    id: 24,
    title: 'Check Yourself (3.2): Force & Torque',
    subtitle: 'Checking construction and working intuition',
    sectionTag: '3.2 Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'Why are four strain gauges bonded at ±45° around a spinning drive shaft instead of straight along its centerline?',
      options: [
        'To measure shaft oil temperature only',
        'Because torque puts +45° fibers in tension and −45° fibers in compression while canceling bending',
        'Because epoxy only cures at 45° angles',
        'To slow the shaft down during testing'
      ],
      correctIndex: 1,
      explanation:
        'Torsion creates pure tension and compression along ±45° diagonals; wiring four gauges in a bridge cancels bending and axial loads cleanly.'
    },
    speakerNotes:
      'Verify students picture the 45-degree twist helix (like wringing out a towel).',
    takeaway:
      'Twisting creates ±45° diagonal tension and compression—the secret to pure torque sensing.'
  },

  // =========================================================================
  // SECTION 3.3: PRESSURE, FLOW, VISUALIZATION & FLUID POWER (Slides 22 - 41)
  // =========================================================================
  {
    id: 25,
    title: '3.3 Pressure, Flow & Visualization',
    subtitle: 'Manometer formulas, flow meters, optical airflow labs & fluid power',
    sectionTag: 'Section 3.3',
    type: 'section-divider',
    speakerNotes:
      'Transition to Section 3.3 covering pressure sensors, manometer orientation math, obstruction flow meters, optical visualization, and fluid power.',
    takeaway:
      'Fluid pressure and speed are linked directly via hydrostatics (manometers) and Bernoulli energy conservation.'
  },
  {
    id: 26,
    title: '3.3.2 Manometers & Real Pressure Lab Bench',
    subtitle: 'Balancing invisible fluid push against liquid column weight',
    sectionTag: '3.3.2 Pressure Gauges',
    type: 'concept',
    imageUrl: u4ManometerBourdonPhoto,
    imageCaption:
      'Lab bench: Vertical U-tube (red), inclined manometer (blue), brass Bourdon dial, and 4–20 mA transmitter.',
    bullets: [
      '**Core Concept:** Fluid pressure pushes indicator liquid down one glass leg and up the other until column weight balances pressure.',
      '**How Flow Affects Readings:** Faster flow drops wall pressure at a Venturi throat or boosts Pitot nose pressure—shifting column height $h$.',
      '**Vertical vs. Inclined:** Vertical U-tubes measure medium drafts; tilting at angle $\\theta$ stretches small rises along a long slanted scale.',
      '**Well & Differential Lines:** A wide reservoir lets you read one scale; bridging two pipe taps measures pressure difference $P_1 - P_2$.'
    ],
    speakerNotes:
      'Point out each physical device on the lab bench photo: red vertical U-tube, blue inclined tube, brass Bourdon dial, and digital transmitter.',
    takeaway:
      'Manometers are primary hydrostatic standards whose orientation tunes sensitivity to the pressure range.'
  },
  {
    id: 27,
    title: '3.3.2 Manometer Formulas in Terms of Height Difference',
    subtitle: 'Simple open U-tube, differential U-tube & inclined tube equations using Δh',
    sectionTag: '3.3.2 Manometer Math',
    type: 'formula',
    imageUrl: u4ManometerBourdonPhoto,
    imageCaption: 'Compare column height difference Δh = h₁ − h₂ with slanted travel L at tilt θ.',
    formulaBlock: {
      equation: String.raw`\Delta P_{\text{U}} = (\rho_m - \rho_f)\,g\,\Delta h \;\Big|\; \Delta h = \frac{P_1 - P_2}{(\rho_m - \rho_f)\,g} \quad\Big|\quad \Delta P_{\text{inc}} = (\rho_m - \rho_f)\,g\,L\sin\theta`,
      label: 'U-Tube, Open & Inclined Manometer Equations (Height Difference Δh)',
      description:
        'All manometers balance pressure against liquid column weight using vertical height difference Δh = h₁ − h₂ (with Δh = L·sinθ on an inclined tube).',
      symbols: [
        { symbol: '\\Delta h = h_1 - h_2', name: 'Vertical height difference between fluid columns', unit: 'm' },
        { symbol: '\\rho_m,\\,\\rho_f', name: 'Gauge liquid & process fluid densities', unit: 'kg/m³' },
        { symbol: 'L,\\,\\theta', name: 'Inclined travel length & tilt angle (Δh = L sinθ)', unit: 'm, deg' }
      ]
    },
    bullets: [
      '**Simple Open U-Tube (Gauge Pressure):** $P_A = \\rho_m g\\,\\Delta h - \\rho_f g\\,h_1$; for gases ($\\rho_f \\ll \\rho_m$), $P_A \\approx \\rho_m g\\,\\Delta h$ so $\\Delta h = P_A / (\\rho_m g)$.',
      '**Inclined Magnification:** Since $\\Delta h = L\\sin\\theta$, tilting to $15^\\circ$ stretches slant reading $L = \\Delta h / \\sin 15^\\circ \\approx 3.86\\,\\Delta h$!'
    ],
    speakerNotes:
      'Emphasize how every manometer formula relates pressure difference directly to vertical meniscus height difference Δh = h1 − h2.',
    takeaway:
      'Pressure equals (ρ_m − ρ_f)·g·Δh; tilting at angle θ stretches vertical height difference Δh along slant L = Δh / sinθ.'
  },
  {
    id: 28,
    title: '3.3.2 Well-Type, Inverted & Differential Height Formulas',
    subtitle: 'Reservoir area correction, inverted U-tube & unequal-elevation Δh equations',
    sectionTag: '3.3.2 Line Tracing Math',
    type: 'formula',
    formulaBlock: {
      equation: String.raw`\Delta P_{\text{well}} = (\rho_m - \rho_f)\,g\,h_2\!\left(1 + \frac{A_2}{A_1}\right) \;\Big|\; \Delta P_{\text{inv}} = (\rho_f - \rho_m)\,g\,\Delta h \;\Big|\; \Delta h = \frac{P_1 - P_2}{(\rho_f - \rho_m)g}`,
      label: 'Well-Type (Δh = h₁ + h₂) & Inverted Differential Manometer Formulas',
      description:
        'In a well manometer total height difference Δh = h₁ + h₂ = h₂(1 + A₂/A₁). In an inverted U-tube (lighter gauge fluid ρ_m < ρ_f), ΔP = (ρ_f − ρ_m)g·Δh.',
      symbols: [
        { symbol: 'h_1,\\,h_2', name: 'Well drop h₁ & tube rise h₂ (total Δh = h₁ + h₂)', unit: 'm' },
        { symbol: 'A_2 / A_1', name: 'Tube-to-well cross-sectional area ratio', unit: 'dimensionless' },
        { symbol: 'P_A - P_B', name: 'Unequal pipe taps: ρ₁gh₁ − ρₘgΔh − ρ₂gh₂', unit: 'Pa' }
      ]
    },
    bullets: [
      '**Well-Type Height Difference:** Continuity gives $A_1 h_1 = A_2 h_2$, so total $\\Delta h = h_1 + h_2 = h_2(1 + A_2/A_1)$ using only one scale reading $h_2$.',
      '**Line-Tracing & Flow Link:** Step down ($+\\rho g h$) and up ($-\\rho g h$) for sloped pipes; Pitot/Venturi flow gives $\\Delta h = \\frac{\\Delta P}{(\\rho_m - \\rho_f)g} \\propto v^2$.'
    ],
    speakerNotes:
      'Contrast standard U-tube (ρ_m > ρ_f), well-type (Δh = h1 + h2), and inverted U-tube (ρ_m < ρ_f) in terms of height difference Δh.',
    takeaway:
      'Every manometer type—vertical, inclined, well, or inverted—expresses ΔP directly through meniscus height difference Δh.'
  },
  {
    id: 29,
    title: 'Interactive Lab: Manometer Orientations & Flow',
    subtitle: 'Single-point Open to Atm (P₁) vs 2-tap Differential (P₁ − P₂) live lab',
    sectionTag: '3.3.2 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_manometer',
    bullets: [
      '**Single-Point vs. Differential:** Leave one end open to $P_{\\text{atm}}$ for gauge pressure $P_1$, or connect two taps ($P_1, P_2$) for $\\Delta P$.',
      '**Live Height to Pressure:** Watch fluctuating pipe pressure move $\\Delta h$ up and down while flow moves steadily one way; freeze to verify.'
    ],
    speakerNotes:
      'Compare Open-to-Atmosphere (single tap P1) vs. 2-Tap Differential (P1 − P2) across Vertical U, Inclined, Well-Type, and Inverted U, reading Δh to compute pressure live.',
    takeaway:
      'One open end measures single-point gauge pressure P₁; two pipe taps measure differential pressure P₁ − P₂.'
  },
  {
    id: 30,
    title: 'Figure 4.3A: Manometer Orientations & Tracing',
    subtitle: 'Toggle between Schematic diagram and real Manometer Lab Bench Photo',
    sectionTag: '3.3.2 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig3a',
    imageUrl: u4ManometerBourdonPhoto,
    imageCaption: 'Real red vertical U-tube, blue inclined manometer, brass Bourdon dial, and transmitter.',
    speakerNotes:
      'Trace Panel A (vertical Δh) vs. Panel B (slanted L = Δh/sinθ) and point out the hydrostatic Δh formulas for every manometer configuration.',
    takeaway:
      'Vertical, inclined, well, and inverted orientations express pressure through meniscus height difference Δh.'
  },
  {
    id: 31,
    title: 'Figure 4.3B: Bourdon Dial & MEMS Pressure',
    subtitle: 'Toggle between Schematic cutaway and real Bourdon / Transmitter Photo',
    sectionTag: '3.3.2 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig3b',
    imageUrl: u4ManometerBourdonPhoto,
    imageCaption: 'Real brass C-type Bourdon gauge (front left) and stainless 4–20 mA pressure transmitter.',
    speakerNotes:
      'Show how the oval C-tube uncurls outward to drive the gear quadrant, contrasted with a micro-etched silicon diaphragm cavity.',
    takeaway:
      'Mechanical C-tubes uncurl gears for local dials; etched MEMS cavities strain micro-resistors for digital loops.'
  },
  {
    id: 32,
    title: 'Interactive Lab: C-Type Bourdon Pressure Gauge',
    subtitle: 'Watch oval cross-section rounding, C-tube uncurling & gear needle deflection',
    sectionTag: '3.3.2 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_bourdon',
    bullets: [
      '**Internal Action:** Increase pressure $P$ (or turn on Pump Pulse) to watch the flat oval cross-section round out and uncurl the C-tube tip.',
      '**Gear Amplification:** Observe how the link pulls the brass sector gear to turn the pinion and sweep the dial needle across $270^\\circ$.'
    ],
    speakerNotes:
      'Walk students through the 4-stage mechanical chain: pressure rounds the oval tube → C-arc straightens → link rotates sector gear → pinion multiplies motion into a 270° dial sweep.',
    takeaway:
      'Elastic uncurling of a flattened C-tube converts fluid pressure into calibrated needle deflection with zero electrical power.'
  },
  {
    id: 33,
    title: '3.3.1 Flow Hardware: Pitot, Venturi, Orifice & Turbine',
    subtitle: 'Recognizing industrial flow instruments by physical construction',
    sectionTag: '3.3.1 Flow Equipment',
    type: 'concept',
    imageUrl: u4FlowObstructionPhoto,
    imageCaption:
      'Left to right: Venturi tube, Orifice plate between flanges, L-shaped Pitot-Static probe, and Turbine meter.',
    bullets: [
      '**Venturi Tube (Far Left):** Smooth tapered inlet cone speeds flow into a narrow throat, then a long diffuser recovers pressure cleanly.',
      '**Orifice Plate (2nd Left):** Thin machined steel disc with a sharp bore clamped between flanges—compact, cheap, but creates eddies.',
      '**Pitot-Static Probe (3rd Left):** Twin concentric tubes—open nose catches ram pressure ($P_0$), while side holes sense static pressure ($P_s$).',
      '**Turbine Meter (Right):** Inline rotor spins freely at a speed proportional to fluid velocity; magnetic pickup counts blade pulses.'
    ],
    speakerNotes:
      'Have students identify all four real instruments on the stainless bench photo before examining the equations and live flow simulation.',
    takeaway:
      'Obstruction meters convert fluid speed into pressure drop ΔP; turbine meters count blade rotation pulses.'
  },
  {
    id: 34,
    title: '3.3.1 Pitot-Static Velocity Measurement & 3D Video',
    subtitle: 'Measuring point airspeed or water speed via nose stagnation pressure',
    sectionTag: '3.3.1 Pitot Tube',
    type: 'concept',
    equation: String.raw`V = C_p \sqrt{\frac{2\,(P_{\text{total}} - P_{\text{static}})}{\rho_f}} = C_p \sqrt{\frac{2\,\Delta P}{\rho_f}}`,
    bullets: [
      '**Stagnation Nose Hole:** Flow hits the front hole and stops completely, converting all kinetic energy into extra ram pressure ($P_{\\text{total}}$).',
      '**Flush Side Static Ring:** Small holes drilled along the smooth barrel feel undisturbed static pressure ($P_{\\text{static}}$).',
      '**Alignment Rule:** Keep the Pitot nose pointed squarely into oncoming flow within ±5°; clogged ports or yaw errors spoil speed accuracy.'
    ],
    youtubeVideo: {
      videoId: 'wBXqF2Z3L7g',
      title: 'WORKING OF A PITOT TUBE',
      channel: 'Engineering Streamlined',
      topicNote: '3D animation of nose stagnation port, side static holes, and manometer pressure difference.'
    },
    speakerNotes:
      'Highlight the inner and outer concentric tubes inside a Pitot-static probe and how their pressure difference drives V ∝ √ΔP.',
    takeaway:
      'A Pitot-static tube measures velocity at one point by comparing total nose pressure against side static pressure.'
  },
  {
    id: 35,
    title: '3.3.1 Obstruction Flow Rate Formula',
    subtitle: 'Calculating pipe discharge Q for Orifice Plate, Flow Nozzle & Venturi Tube',
    sectionTag: '3.3.1 Obstruction Math',
    type: 'formula',
    imageUrl: u4FlowObstructionPhoto,
    imageCaption: 'Orifice flange and Venturi cone turn ΔP between taps into volumetric flow Q.',
    formulaBlock: {
      equation: String.raw`Q = C_d\,A_2\sqrt{\frac{2\,\Delta P}{\rho_f\,(1 - \beta^4)}}`,
      label: 'Standard Obstruction Flow Equation',
      description:
        'Narrowing pipe diameter from D to d speeds fluid up and drops throat pressure ΔP = P₁ − P₂, allowing manometers to read volumetric flow Q directly.',
      symbols: [
        { symbol: 'Q', name: 'Volumetric flow rate', unit: 'm³/s' },
        { symbol: '\\beta = d/D', name: 'Throat-to-pipe diameter ratio', unit: 'dimensionless' },
        { symbol: 'C_d', name: 'Discharge coefficient (Orifice ≈ 0.61, Venturi ≈ 0.98)', unit: 'dimensionless' },
        { symbol: 'A_2', name: 'Throat or orifice bore area', unit: 'm²' }
      ]
    },
    bullets: [
      '**Why Orifice $C_d \\approx 0.61$:** Sharp edges force streamlines to squeeze into a narrower downstream *vena contracta* jet (~61% of bore area).',
      '**Manometer Link:** Plugging a U-tube across inlet tap (1) and throat tap (2) supplies $\\Delta P = (\\rho_m - \\rho_f)gh$ directly into the square root.'
    ],
    speakerNotes:
      'Explain clearly why Cd is 0.61 for a sharp orifice vs. 0.98 for a streamlined Venturi—jet contraction and turbulent swirl.',
    takeaway:
      'Flow rate scales with √ΔP; smooth Venturi contours keep Cd near 0.98 with minimal wasted pump power.'
  },
  {
    id: 36,
    title: 'Interactive Lab: Flow Obstruction Meters',
    subtitle: 'Compare streamlines, vena contracta eddies & piezometer heads live',
    sectionTag: '3.3.1 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_obstruction',
    bullets: [
      '**Compare All 3 Geometries:** Toggle Orifice Plate, Flow Nozzle, and Venturi Tube at the same pipe speed $v_1$ and ratio $\\beta$.',
      '**Watch Pressure Recovery:** Observe $P_2$ plunge at the constriction and see why downstream $P_3$ recovers poorly in an Orifice.'
    ],
    speakerNotes:
      'Toggle rapidly between Orifice Plate and Venturi Tube so students clearly see turbulent eddy loss vs. smooth diffuser recovery.',
    takeaway:
      'Orifice plates create a vena contracta and high head loss; Venturi cones recover up to 90% of throat drop.'
  },
  {
    id: 37,
    title: '3.3.1 Comparing Obstruction & Industrial Flow Meters',
    subtitle: 'Trade-offs between cost, energy loss, and non-intrusive options',
    sectionTag: '3.3.1 Flow Selection',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Feature', 'Orifice Plate', 'Flow Nozzle', 'Venturi Tube'],
      rows: [
        [
          'Construction',
          'Thin steel disc with sharp hole clamped between flanges',
          'Rounded bell-mouth inlet discharging directly into pipe',
          'Tapered inlet cone, cylindrical throat & long recovery cone'
        ],
        [
          'Vena Contracta & Cd',
          'Strong vena contracta (Cd ≈ 0.60–0.62)',
          'Minimal contraction (Cd ≈ 0.95–0.98)',
          'Smooth boundary flow, no separation (Cd ≈ 0.98–0.99)'
        ],
        [
          'Permanent Loss',
          'High (60–80% lost to swirling eddies)',
          'Moderate (30–50% lost downstream)',
          'Very Low (only 10–15% lost thanks to exit cone)'
        ],
        [
          'Zero-Obstruction Meters',
          'Turbine Rotor: pulse frequency ∝ speed (clean oils)',
          'Mag-Meter: Faraday voltage (conductive water/slurry)',
          'Clamp-On Ultrasonic: external time-of-flight (no pipe cut)'
        ]
      ],
      verdict:
        'Pick Orifice for low upfront cost, Venturi to save continuous pump electricity, Mag-meters for slurries, and Clamp-On Ultrasonic for non-intrusive audits.'
    },
    speakerNotes:
      'Summarize both the three obstruction types and the three non-obstruction plant alternatives in the bottom row.',
    takeaway:
      'Balance hardware cost against lifetime pumping energy loss when selecting pipe flow meters.'
  },
  {
    id: 38,
    title: '3.3.1 Venturi Flow Meter: 3D Animation Walkthrough',
    subtitle: 'Visualizing converging acceleration, throat suction, and diffuser recovery',
    sectionTag: '3.3.1 Video Lab',
    type: 'concept',
    bullets: [
      '**1. Converging Inlet (21° Cone):** Smooth walls gently accelerate fluid without boundary separation.',
      '**2. Cylindrical Throat:** Minimum cross-section creates maximum velocity and sharpest static pressure drop for the manometer.',
      '**3. Diverging Diffuser (5°–7° Cone):** Gradual expansion slows fluid gently, recovering up to 90% of static pressure.'
    ],
    youtubeVideo: {
      videoId: 'gAvjTK43DVo',
      title: 'What is a Venturimeter, its working and application (3D)',
      channel: 'Engineer Know',
      topicNote: '3D look inside the converging cone, narrow throat taps, and pressure recovery diffuser.'
    },
    speakerNotes:
      'Point out the shallow 5–7 degree diffuser angle—a steeper exit cone would separate and lose pressure like an orifice.',
    takeaway:
      'A gradual exit diffuser converts high throat kinetic energy back into recoverable pipe pressure.'
  },
  {
    id: 39,
    title: 'Figure 4.4: Pitot-Static Tube & Venturi Flow Meter',
    subtitle: 'Toggle between Schematic diagram and real Flow Hardware Photo',
    sectionTag: '3.3.1 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig4',
    imageUrl: u4FlowObstructionPhoto,
    imageCaption: 'Real Venturi tube, orifice flange assembly, Pitot-static probe, and turbine meter.',
    speakerNotes:
      'Trace streamlines hitting the Pitot nose (stagnation) vs. accelerating cleanly through the Venturi throat.',
    takeaway:
      'Pitot tubes read velocity at one point; Venturi cones measure total pipe flow rate Q with minimal loss.'
  },
  {
    id: 40,
    title: '3.3.3 Optical Flow Visualization: Laser PIV Concept',
    subtitle: 'Mapping whole-field velocity arrows with zero intrusive probes',
    sectionTag: '3.3.3 Flow Visualization',
    type: 'concept',
    imageUrl: u4FlowVisPivPhoto,
    imageCaption:
      'Wind-tunnel Particle Image Velocimetry (PIV): 532 nm green laser sheet lighting vortices behind an airfoil.',
    bullets: [
      '**Why Avoid Metal Probes?** Sticking a metal Pitot tube inside a wing vortex disturbs the delicate swirl itself.',
      '**Seeding & Twin Laser Sheet:** 1–5 μm fog droplets ride the air while two quick green laser flashes illuminate a flat slice Δt apart.',
      '**Velocity Vector Map:** High-speed camera software matches particle shifts Δs between frames to compute $\\vec{V} = \\Delta\\vec{s}/\\Delta t$ everywhere.'
    ],
    speakerNotes:
      'Show the real wind-tunnel PIV photograph so students appreciate the razor-thin emerald laser plane illuminating wake eddies.',
    takeaway:
      'PIV measures quantitative 2D/3D velocity arrows across an entire flow slice using seeded fog and twin laser flashes.'
  },
  {
    id: 41,
    title: '3.3.3 Schlieren & BOS Density Imaging (Video)',
    subtitle: 'Seeing invisible heat plumes and supersonic shock waves without fog',
    sectionTag: '3.3.3 Optical Optics',
    type: 'concept',
    bullets: [
      '**Refractive Index Physics:** Warm air or shock waves bend light rays slightly because air density changes refractive index.',
      '**Z-Type Schlieren Setup:** Two curved mirrors shine parallel light through the test zone onto a razor knife-edge, turning bent rays dark or bright.',
      '**BOS (Background Oriented):** Replaces expensive mirrors with a normal camera watching apparent shifts of a printed dot pattern.'
    ],
    youtubeVideo: {
      videoId: '4tgOyU34D44',
      title: 'How To See Air Currents',
      channel: 'Veritasium',
      topicNote: 'Live mirror & razor-blade Schlieren experiment revealing invisible warm breath and candle plumes.'
    },
    speakerNotes:
      'Play Veritasium’s live Schlieren mirror demonstration so students immediately grasp how the knife-edge creates bright/dark contrast.',
    takeaway:
      'Schlieren and BOS visualize invisible temperature plumes and shock waves purely from bent light rays.'
  },
  {
    id: 42,
    title: 'Interactive Lab: Optical Flow Visualization',
    subtitle: 'Select PIV, Schlieren, or BOS to inspect live optics, camera capture & computer readout',
    sectionTag: '3.3.3 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_flow_vis',
    bullets: [
      '**PIV:** Atomizer seeding, twin-pulse 532 nm laser sheet, 90° camera capture, and computer cross-correlation.',
      '**Schlieren & BOS:** Density refraction across mirrors/knife-edge or dot backdrop, camera contrast, and gradient readout.'
    ],
    speakerNotes:
      'Use the three buttons at top right (PIV, Schlieren, BOS) to step students through the live textbook hardware simulation on the left and bulleted working principles on the right.',
    takeaway:
      'Complete optical hardware chains link light scattering or refraction directly to quantitative computer velocity and density maps.'
  },
  {
    id: 43,
    title: 'Figure 4.5: Optical Flow Visualization Schematic',
    subtitle: 'Toggle between optical ray Schematics and real Wind-Tunnel PIV Photo',
    sectionTag: '3.3.3 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig5',
    imageUrl: u4FlowVisPivPhoto,
    imageCaption: 'Green laser sheet capturing airfoil vortex shedding inside a test section.',
    speakerNotes:
      'Contrast Panel A (Laser Light Sheet + Seeding + Camera) against Panel B (Mirrors + Test Zone + Razor Knife Edge).',
    takeaway:
      'PIV yields velocity vectors with seeding fog; Schlieren reveals density gradients with zero seeding.'
  },
  {
    id: 44,
    title: '3.3.4 Hydraulic & Pneumatic Systems & Sensing',
    subtitle: 'How fluid power circuits operate and where sensors protect machinery',
    sectionTag: '3.3.4 Fluid Power Systems',
    type: 'concept',
    bullets: [
      '**Hydraulic Circuits (Oil, High Force):** Reservoir → Pump → Relief Valve → 4/3 Directional Valve → Cylinder for heavy excavator or press power.',
      '**Pneumatic Circuits (Air, High Speed):** Compressor → Receiver Tank → FRL Unit (Filter, Regulator, Lubricator) → Valve → Cylinder.',
      '**Meter-In vs. Meter-Out:** Needle valves choke flow entering or leaving a cylinder; meter-out stops heavy loads from dropping fast.',
      '**Protecting Sensors:** Hydraulic pressure transmitters need brass snubbers to survive water-hammer spikes when valves slam shut.'
    ],
    speakerNotes:
      'Emphasize why hydraulic manifolds install snubbers ahead of pressure transmitters—valve slamming creates brief pressure spikes.',
    takeaway:
      'Hydraulics trade high oil pressure for force; pneumatics use clean air for speed—both require snubbed sensors and relief valves.'
  },

  // =========================================================================
  // SECTION 3.4: THERMAL MEASUREMENT (Slides 42 - 47)
  // =========================================================================
  {
    id: 45,
    title: '3.4 Thermal Measurement',
    subtitle: 'Liquid/bimetallic thermometers, 3-wire PT100 RTDs & thermocouples',
    sectionTag: 'Section 3.4',
    type: 'section-divider',
    speakerNotes:
      'Transition to Section 3.4 covering contact temperature measurement from mechanical expansion dials to electrical RTDs and thermocouples.',
    takeaway:
      'We measure temperature by watching liquids expand, twin metals bend, platinum resist, or alloys generate millivolts.'
  },
  {
    id: 46,
    title: '3.4 Expansion & Resistance Thermometers',
    subtitle: 'Construction and working of liquid, bimetallic, and platinum RTD probes',
    sectionTag: '3.4 Thermometers & RTD',
    type: 'types',
    typesGrid: [
      {
        typeName: 'Liquid-in-Glass',
        badge: 'Thermal Expansion',
        description:
          'Glass bulb filled with dyed alcohol or mercury linked to a narrow capillary bore beside a printed scale.',
        keyFeature: 'Heating expands liquid upward in the capillary; manual-read only with zero electrical output.',
        example: 'Lab water baths, weather boxes, manual check thermometers.'
      },
      {
        typeName: 'Bimetallic Dial',
        badge: 'Differential Bend',
        description:
          'Two strips of unlike metals (brass + steel) welded face-to-face into a flat strip or coiled helix.',
        keyFeature: 'Brass expands faster than steel when warmed, curling the coil to spin a dial needle or trip a switch.',
        example: 'Electric irons, kitchen ovens, pipe dial gauges.'
      },
      {
        typeName: 'PT100 RTD Sensor',
        badge: 'Precision Industrial',
        description:
          'Pure platinum wire coil inside a ceramic core and stainless sheath, wired with 3 or 4 leads to a bridge.',
        keyFeature: 'Platinum resistance rises predictably with heat; a 3rd wire cancels long cable resistance errors.',
        example: 'Pharma reactors, pasteurizers, engine test cells.'
      }
    ],
    speakerNotes:
      'Contrast mechanical dial expansion against precision platinum resistance sensing.',
    takeaway:
      'Expansion gauges give wire-free local dials; PT100 platinum RTDs deliver top electrical accuracy.'
  },
  {
    id: 47,
    title: '3.4 PT100 Construction & 3-Wire Bridge (Video)',
    subtitle: 'Why 3-wire leads and low sensing current prevent RTD errors',
    sectionTag: '3.4 RTD Video Lab',
    type: 'concept',
    bullets: [
      '**PT100 Meaning:** Pure platinum element equals exactly 100.0 Ω at 0 °C and increases by ~0.385 Ω per °C.',
      '**3-Wire Cable Cancellation:** Long copper wires add resistance; putting one wire in each bridge arm cancels cable error automatically.',
      '**Stop Self-Heating:** Keep excitation current tiny (< 1 mA) so electrical power does not warm the platinum wire itself.'
    ],
    youtubeVideo: {
      videoId: '7nsIJ5fOLJ8',
      title: 'RTD Sensor Explained, How an RTD Works',
      channel: 'RealPars',
      topicNote: 'Visual breakdown of PT100 internal ceramic/platinum coil construction and 3-wire bridge cancellation.'
    },
    speakerNotes:
      'Highlight the two practical RTD rules: 3-wire/4-wire cancellation and low excitation current (<1 mA).',
    takeaway:
      '3-wire bridge loops cancel long cable resistance while sub-1 mA current prevents probe self-heating.'
  },
  {
    id: 48,
    title: '3.4 Thermocouples: Seebeck & Cold Junction (CJC)',
    subtitle: 'Measuring extreme furnace heat—and why the room terminal matters',
    sectionTag: '3.4 Thermocouples & CJC',
    type: 'concept',
    bullets: [
      '**Construction & Seebeck Effect:** Two dissimilar alloy wires welded at a hot bead generate DC millivolts without external power.',
      '**Difference-Only Catch:** A thermocouple reports only the temperature *difference* between its hot tip and the room plug block.',
      '**Cold Junction Compensation (CJC):** A built-in chip reads room terminal temperature and adds that offset to output true tip heat.'
    ],
    youtubeVideo: {
      videoId: 'mNoI62URtAk',
      title: 'Thermocouple Explained, How It Works',
      channel: 'RealPars',
      topicNote: 'Clear explanation of dissimilar-metal junctions, Seebeck millivolts, and cold junction compensation.'
    },
    speakerNotes:
      'Stress the exam favorite: a thermocouple cannot give absolute temperature unless the cold terminal temperature is measured by CJC.',
    takeaway:
      'Thermocouples generate self-powered mV from two welded alloys and require Cold Junction Compensation at the meter.'
  },
  {
    id: 49,
    title: '3.4 Comparing Thermal Sensors: RTD vs. TC vs. Thermistor',
    subtitle: 'Selecting contact temperature probes across range, precision & cost',
    sectionTag: '3.4 Sensor Selection',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Criterion', 'PT100 RTD', 'Thermocouple (K / J / T)', 'NTC Thermistor'],
      rows: [
        [
          'Mechanism',
          'Platinum metal raises resistance steadily with heat',
          'Two welded alloys generate self-powered millivolts',
          'Ceramic semiconductor drops resistance sharply with heat'
        ],
        [
          'Temp Range',
          'Medium-Wide (−200 °C to +650 °C)',
          'Extreme Heat (−200 °C to +1,700 °C)',
          'Narrow Range (−50 °C to +150 °C)'
        ],
        [
          'Accuracy & Stability',
          'Highest accuracy & long-term linear stability',
          'Moderate accuracy; drifts slowly at extreme heat',
          'Very high sensitivity, strongly non-linear curve'
        ],
        [
          'Speed & Power',
          'Medium speed; needs 3-wire cable & bridge supply',
          'Very fast tiny bead, cheap, rugged & self-powered',
          'Fast, tiny bead, very low cost for electronics'
        ]
      ],
      verdict:
        'Pick RTD for top accuracy below 600 °C, Thermocouple for exhaust/furnaces & vibration, and Thermistor for low-cost narrow ranges.'
    },
    speakerNotes:
      'Summarize when each contact probe wins, leading naturally into non-contact IR pyrometry next.',
    takeaway:
      'RTDs win on accuracy; thermocouples win on extreme temperature & ruggedness; thermistors win on low-cost sensitivity.'
  },
  {
    id: 50,
    title: 'Figure 4.6: PT100 3-Wire Bridge & Thermocouple CJC',
    subtitle: 'Toggle between Schematic diagram and real Thermal Sensor Photo',
    sectionTag: '3.4 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig6',
    imageUrl: u4SensorsPhoto,
    imageCaption: 'Right pair in photo: Stainless PT100 RTD probe and yellow-plug Type-K thermocouple.',
    speakerNotes:
      'Trace how the two equal lead wires sit in opposing bridge arms on the left, and how the yellow CJC block works on the right.',
    takeaway:
      'Opposing bridge arms protect RTDs from cable resistance; CJC chips protect thermocouples from room temperature shifts.'
  },

  // =========================================================================
  // SECTION 3.5: PYROMETRY AND INFRARED MEASUREMENTS (Slides 48 - 51)
  // =========================================================================
  {
    id: 51,
    title: '3.5 Pyrometry & Infrared',
    subtitle: 'Measuring blazing furnaces and live machinery without touching them',
    sectionTag: 'Section 3.5',
    type: 'section-divider',
    speakerNotes:
      'Transition to Section 3.5 covering non-contact optical pyrometers, spot IR guns, and 2D thermal cameras.',
    takeaway:
      'Every warm body radiates infrared or glowing light—pyrometers read temperature safely from a distance.'
  },
  {
    id: 52,
    title: '3.5 Pyrometers & Thermal Cameras: Real Hardware',
    subtitle: 'Optical filament telescopes, spot IR guns & 2D thermal imagers',
    sectionTag: '3.5 Pyrometer Hardware',
    type: 'concept',
    imageUrl: u4ThermalIrPhoto,
    imageCaption:
      'Plant thermal inspection: 2D thermal imaging camera mapping live steam piping beside a handheld spot IR gun.',
    bullets: [
      '**Radiation Physics:** Objects above 0 K emit thermal rays; hotter surfaces emit far more power and shift from IR → red → white-hot.',
      '**Optical Pyrometer (>700 °C):** Telescope with red filter; operator tunes a glowing filament current until it vanishes against the furnace.',
      '**Spot IR Pyrometer:** IR lens focuses heat rays along a widening cone (D:S ratio) onto a miniature thermopile sensor.',
      '**Thermal Imaging Camera:** Germanium lens focuses IR onto thousands of microbolometer pixels to paint a live 2D heat map.'
    ],
    speakerNotes:
      'Use the real industrial inspection photo to contrast the single-cone handheld IR gun against the full 2D false-color thermal camera screen.',
    takeaway:
      'Optical pyrometers match visible brightness; spot IR guns average one cone; thermal cameras map thousands of pixels.'
  },
  {
    id: 53,
    title: '3.5 Common IR & Pyrometry Measurement Traps',
    subtitle: 'Why non-contact thermometers sometimes misread—and how to fix them',
    sectionTag: '3.5 Practical Traps',
    type: 'misconceptions',
    bullets: [
      '**Shiny Metal Mirror Trap:** Bare steel or aluminum reflects ceiling heat—apply black tape/paint or lower the emissivity (ε) setting.',
      '**Shooting Through Window Glass:** Clear glass blocks infrared waves—an IR gun reads the glass pane temperature, not the furnace behind it.',
      '**Target Smaller Than Spot:** Standing too far away lets the widening D:S cone average hot pipe and cold wall—step closer.',
      '**Steam, Smoke & Dirty Lenses:** Dust or smudged optics absorb heat rays and read cold—use a two-color ratio pyrometer or air purge.'
    ],
    speakerNotes:
      'All four pitfalls appear frequently in both plant commissioning and university exams.',
    takeaway:
      'Verify emissivity on shiny metals, never shoot IR through ordinary glass, and fill the sensor spot completely.'
  },
  {
    id: 54,
    title: 'Figure 4.7A: Optical Filament & IR Pyrometry',
    subtitle: 'Toggle between Schematic diagram and real Thermal Inspection Photo',
    sectionTag: '3.5 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig7a',
    imageUrl: u4ThermalIrPhoto,
    imageCaption: 'Real 2D thermal imaging camera and handheld spot IR pyrometer checking steam piping.',
    speakerNotes:
      'Show the disappearing tungsten filament inside the red-filtered telescope (left) vs. the IR lens & microbolometer array (right).',
    takeaway:
      'Visible filament matching handles glowing furnaces; IR lenses & bolometers measure ambient to hot surfaces safely.'
  },

  // =========================================================================
  // SECTION 3.6 & 3.7: FIELD, WAVE, DISTANCE, SPEED & VIBRATION (Slides 53 - 60)
  // =========================================================================
  {
    id: 55,
    title: '3.6 Field, Wave, Distance & Speed · 3.7 Vibration',
    subtitle: 'Electric & magnetic fields, laser/ultrasonic waves & seismic accelerometers',
    sectionTag: 'Sections 3.6 & 3.7',
    type: 'section-divider',
    speakerNotes:
      'Transition to Sections 3.6 and 3.7 covering field proximity probes, optical/acoustic wave ranging, Doppler speed, and accelerometers.',
    takeaway:
      'Non-contact sensors sense targets using electric fields, magnetic flux distortion, laser beams, or sound echoes.'
  },
  {
    id: 56,
    title: '3.6 Field & Wave Sensors: Electric, Magnetic & Waves',
    subtitle: 'How non-contact proximity, distance, and speed sensors work physically',
    sectionTag: '3.6 Field & Wave Sensing',
    type: 'types',
    typesGrid: [
      {
        typeName: 'Electric Field (Capacitive)',
        badge: 'Any Material',
        description:
          'Projects an invisible electric fringe field outward from concentric electrode plates inside the sensor face.',
        keyFeature: 'Liquids, plastics, or metals entering the field raise capacitance ($C = \\varepsilon A/d$) to sense level or gap.',
        example: 'Liquid level through plastic tanks, nanometer wafer gap gauges.'
      },
      {
        typeName: 'Magnetic Field (Hall & Coil)',
        badge: 'Metal & Speed',
        description:
          'Uses a permanent magnet + Hall chip or high-frequency coil to watch magnetic flux near moving metal.',
        keyFeature: 'Passing steel gear teeth distort flux lines, creating voltage pulses whose frequency measures exact shaft RPM.',
        example: 'ABS wheel speed sensors, crankshaft tachometers, inductive proximity.'
      },
      {
        typeName: 'Optical & Acoustic Waves',
        badge: 'Distance & Doppler',
        description:
          'Emits focused laser pulses (LiDAR), 40 kHz sound chirps (ultrasonic), or radar microwaves across air.',
        keyFeature: 'Echo flight time gives distance ($d = c\\Delta t / 2$); echo pitch shift (Doppler $\\Delta f$) measures target speed.',
        example: 'Laser rangefinders, ultrasonic tank gauges, radar speed guns.'
      }
    ],
    speakerNotes:
      'Connect each card back to the physical probes seen on Slide 7 (capacitive, inductive/Hall, ultrasonic, and optical laser).',
    takeaway:
      'Electric fields detect any material nearby, magnetic fields count steel teeth, and waves measure long-range speed & distance.'
  },
  {
    id: 57,
    title: 'Interactive Lab: Electric, Magnetic & Wave Sensors',
    subtitle: 'Simulate capacitive fields, Hall gear pulses, laser ToF & Doppler echoes',
    sectionTag: '3.6 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_field_wave',
    bullets: [
      '**Explore All 4 Modes:** Switch between Electric Field, Magnetic Field (Hall Gear), Optical Laser ToF, and Ultrasonic/Radar Doppler.',
      '**Live Controls:** Adjust target distance and velocity to watch field lines, gear RPM pulses, photon travel, and Doppler shifts.'
    ],
    speakerNotes:
      'Walk through all four tabs live so students clearly observe short-range field distortion vs. round-trip wave flight time and Doppler shift.',
    takeaway:
      'Fields excel at short-range non-contact sensing; optical and acoustic waves measure distance and speed over meters.'
  },
  {
    id: 58,
    title: '3.7 Vibration Sensors: Accelerometer & Tachometer',
    subtitle: 'Real bearing-mount hardware, seismic inertia & IEPE electronics',
    sectionTag: '3.7 Vibration Measurement',
    type: 'concept',
    imageUrl: u4VibrationAccelPhoto,
    imageCaption:
      'Vibration lab: Stud-mounted IEPE accelerometer with BNC cable, optical laser tachometer, and MEMS board.',
    bullets: [
      '**Internal Construction:** Steel base → quartz/ceramic piezo disc → heavy tungsten seismic mass → preload stud → sealed BNC cap.',
      '**Inertial Squeeze Working:** When a machine shakes upward, inertia holds the seismic mass back, squeezing the crystal into voltage.',
      '**Built-In IEPE Preamp:** Tiny battery-free electronics inside the cap drive weak signals cleanly through long industrial BNC cables.',
      '**Tachometer & MEMS Pair:** Handheld laser tachometer reads shaft RPM off reflective tape; blue MEMS chip senses low-frequency tilt.'
    ],
    speakerNotes:
      'Point out the rigid bolted mounting stud in the photo—stiff stud mounting preserves high-frequency bearing fault detection.',
    takeaway:
      'Shaking drives an internal seismic weight into a piezo crystal, turning machine vibration into crisp diagnostic signals.'
  },
  {
    id: 59,
    title: 'Figure 4.7B: Wave Ranging & IEPE Accelerometer',
    subtitle: 'Toggle between Schematic cutaway and real Vibration / Tachometer Photo',
    sectionTag: '3.6–3.7 Vector Schematic',
    type: 'figure',
    figureKey: 'u4_fig7b',
    imageUrl: u4VibrationAccelPhoto,
    imageCaption: 'Real IEPE piezoelectric accelerometer, optical laser tachometer, and MEMS module.',
    speakerNotes:
      'Compare pulse-echo distance & Doppler wave compression (left) against the seismic mass + piezo crystal + IEPE preamp stack (right).',
    takeaway:
      'Echo timing & pitch shift track distant targets; seismic inertia tracks machine housing vibration.'
  },
  {
    id: 60,
    title: 'Interactive Lab: Vibration to Electrical Signal',
    subtitle: 'See how mechanical shaking produces voltage in piezo, coil & eddy probes',
    sectionTag: '3.7 Interactive Simulation',
    type: 'simulation',
    interactiveLabRef: 'u4_vibration',
    bullets: [
      '**Compare 3 Transducers:** Switch between IEPE Piezo Accelerometer, Velocity Pickup Coil, and Eddy-Current Proximity Probe.',
      '**Observe Phase & Faults:** Adjust frequency, amplitude, and bearing-fault harmonics to see live voltage waveforms.'
    ],
    speakerNotes:
      'Demonstrate how vibration displacement y(t) turns into electrical voltage V(t), highlighting 180°/90°/0° phase differences and why piezo accelerometers amplify high-frequency bearing faults by f².',
    takeaway:
      'Piezo crystals convert acceleration inertia into charge, moving coils induce Faraday velocity EMF, and eddy probes track gap displacement.'
  },
  {
    id: 61,
    title: 'Check Yourself (3.3–3.7): Applied Systems',
    subtitle: 'Applying manometer orientation and measurement system intuition',
    sectionTag: 'Unit IV Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'An engineer needs to measure a tiny 40 Pa air-duct pressure drop visually using a water manometer. Which setup gives the clearest reading?',
      options: [
        'Switch to a vertical mercury U-tube manometer',
        'Use an inclined tube tilted at 15°–30° so L = h / sinθ stretches scale travel',
        'Install a sharp orifice plate in front of the glass leg',
        'Aim an IR camera through a glass window'
      ],
      correctIndex: 1,
      explanation:
        'A 40 Pa drop lifts vertical water only ~4 mm. Tilting an inclined manometer to 15°–30° stretches liquid travel by 2× to 4× along the scale, while mercury would shrink height 13.6×.'
    },
    speakerNotes:
      'Reinforce why inclined manometers with low-density gauge fluid are standard for gentle HVAC and wind-tunnel air pressures.',
    takeaway:
      'Low-density gauge liquid plus a shallow tilt angle θ magnifies tiny pressures for accurate visual reading.'
  },
  // =========================================================================
  // CAPSTONE: METERED LIQUID DISPENSER (Slides 62 - 65)
  // =========================================================================
  {
    id: 62,
    title: 'Capstone: Build a Metered Dispenser',
    subtitle: 'Connecting load cell, HX711, Arduino, relay, solenoid valve & pump into one closed loop',
    sectionTag: 'Capstone Project',
    type: 'section-divider',
    speakerNotes:
      'Bridge every Unit IV sensor and conditioning block into one practical mechatronic machine: a closed-loop liquid dispenser.',
    takeaway:
      'Sensors, signal conditioning, microcontroller logic, and actuators unite inside a closed-loop dispenser.'
  },
  {
    id: 63,
    title: 'Capstone Hardware Map: Sensor to Actuator',
    subtitle: 'Bill of materials, signal types, and electrical interfaces for the metered dispenser',
    sectionTag: 'Capstone Hardware BOM',
    type: 'comparison-table',
    comparisonTable: {
      headers: ['Component', 'Role in Dispenser', 'Signal / Power Type', 'Typical Pin / Voltage'],
      rows: [
        [
          'Load Cell + HX711',
          'Weighs cup in grams & amplifies bridge mV ×128 to 24-bit counts',
          'Analog mV → Digital 2-wire serial',
          '5 V VCC; DT → D3, SCK → D2'
        ],
        [
          'Arduino Uno',
          'Runs tare, m = ρ·V target, in-flight cutoff & fault detection',
          '5 V Digital microcontroller logic',
          '5 V USB/Vin; GPIO D2, D3, D7, D8'
        ],
        [
          '2-Channel Relay Module',
          'Isolates 5 V logic from heavy 12 V pump & solenoid currents',
          '5 V active-LOW trigger → 12 V switch',
          'IN1 → D7 (Pump), IN2 → D8 (Valve)'
        ],
        [
          '12 V Solenoid Valve (NC)',
          'Blocks pipe shut when idle; opens cleanly during dispense',
          '12 V DC inductive actuator (0.4–0.8 A)',
          '12 V DC via Relay CH2 COM/NO'
        ],
        [
          '12 V DC Pump',
          'Draws liquid from tank and drives flow to nozzle',
          '12 V DC motor load (1.5–3 A)',
          '12 V DC via Relay CH1 COM/NO'
        ],
        [
          '12 V Power Supply',
          'Delivers high current for pump motor & solenoid coil',
          'Regulated DC power bus',
          '12 V DC, ≥ 3–5 A shared GND'
        ],
        [
          'Flyback Diodes (1N4007)',
          'Absorbs inductive voltage spikes when pump/valve switch OFF',
          'Passive reverse-parallel protection',
          'Across 12 V coils (cathode to +12 V)'
        ]
      ],
      verdict:
        'Keep 5 V sensor/logic wiring cleanly separated from 12 V inductive actuator power via opto-isolated relays and flyback diodes.'
    },
    speakerNotes:
      'Walk down the 7 rows so students distinguish 5 V digital logic from 12 V inductive power and understand why flyback diodes protect the relay and Arduino.',
    takeaway:
      'Every automated dispenser pairs low-voltage sensing (Load Cell + HX711) with isolated high-current actuation (Relay + 12 V Pump/Valve).'
  },
  {
    id: 64,
    title: 'Interactive Lab: Metered Dispenser (Sensor to Actuator)',
    subtitle: 'Run calibration, tare, dispensing, in-flight offset & fault injection live',
    sectionTag: 'Capstone Interactive Lab',
    type: 'simulation',
    interactiveLabRef: 'u4_dispenser',
    bullets: [
      '**Mass-to-Volume Conversion:** Because load cells measure mass, Arduino computes $m_{\\text{target}} = \\rho \\cdot V_{\\text{target}}$ ($1.00\\,\\text{g/ml}$ water, $1.03$ milk, $0.92$ oil).',
      '**In-Flight Compensation:** Liquid still falling in the pipe hits the cup after closing, so Arduino stops early at $m_{\\text{cutoff}} = m_{\\text{target}} - m_{\\text{in-flight}}$.'
    ],
    speakerNotes:
      'First run Start with In-Flight Offset = 0 g to show overshoot error. Then tune Offset to ~5.5 g so final mass lands right on target. Inject Valve Stuck or Wrong Cal to demonstrate closed-loop diagnostics.',
    takeaway:
      'Closed-loop mass feedback, density scaling, and early in-flight cutoff achieve accurate volumetric dispensing.'
  },
  {
    id: 65,
    title: 'Check Yourself (Capstone): Metered Liquid Dispenser',
    subtitle: 'Closed-loop dosing accuracy and sensor-actuator fault reasoning',
    sectionTag: 'Capstone Check Yourself',
    type: 'check-understanding',
    quiz: {
      question:
        'In the metered dispenser, the student targets $200\\text{ ml}$ of cooking oil ($\\rho = 0.92\\text{ g/ml}$), but sets the in-flight offset to $0\\text{ g}$. What happens after the valve closes at $184\\text{ g}$?',
      options: [
        'The cup stops at exactly 184.0 g with zero error',
        'Liquid already falling between the nozzle and cup adds extra mass, causing positive overshoot error',
        'The HX711 reads negative counts because oil is less dense than water',
        'The flyback diode reverses pump direction and sucks oil back out'
      ],
      correctIndex: 1,
      explanation:
        'Target mass for 200 ml of oil is m = ρ·V = 0.92 × 200 = 184 g. Stopping at 184 g with zero in-flight offset lets liquid already in mid-air/pipe land in the cup afterward, overshooting the target.'
    },
    speakerNotes:
      'Verify students compute both parts: density conversion (200 ml × 0.92 g/ml = 184 g) and why early cutoff compensates for in-flight liquid.',
    takeaway:
      'Always convert target volume using density ($m = \\rho V$) and subtract the falling in-flight pipe column.'
  },
  {
    id: 66,
    title: 'Unit IV Summary: Hardware, Labs & Equations',
    subtitle: 'Complete visual and quantitative map across topics 3.1 through 3.7',
    sectionTag: 'Unit IV Summary',
    type: 'roadmap',
    columns: {
      left: [
        '**3.1 & 3.2 Sensors, Load Cells & Torque:** Primary feeler vs. transducer; Active vs. Passive; S-beam/shear/column; 6-DOF; ±45° torque telemetry.',
        '**3.3.1 & 3.3.2 Pressure & Flow:** Vertical/Inclined/Well/Differential manometers; Pitot $V$; Orifice/Nozzle/Venturi $Q$.',
        '**3.3.3 & 3.3.4 Optics & Fluid Power:** PIV laser fog, Z-Type Schlieren, BOS dot shifts, and snubbed hydraulic/pneumatic lines.'
      ],
      right: [
        '**3.4 & 3.5 Thermal & Pyrometry:** 3-wire PT100 RTD, Thermocouple Seebeck + CJC, Optical filament, spot IR & 2D thermal cameras.',
        '**3.6 Electric, Magnetic & Wave Sensors:** Capacitive fringe fields, Hall gear pulses, Laser ToF ($d = c\\Delta t/2$) & Doppler speed.',
        '**3.7 Vibration, Capstone & 9 Live Labs:** Seismic IEPE accelerometers, laser tachometers, metered liquid dispenser capstone, and 9 interactive simulations built into this deck.'
      ]
    },
    speakerNotes:
      'Wrap up Unit IV by encouraging students to practice with all 9 interactive simulation slides—especially the Load Cell chain, 6-DOF Wrist, and Metered Dispenser capstone—and review manometer height-difference tracing before exams.',
    takeaway:
      'Pairing real sensor hardware, cutaway schematics, governing equations, and 9 live simulations masters Unit IV.'
  }
];

export const LECTURE_UNIT4_PY_SOURCE = `#!/usr/bin/env python3
"""
lecture_unit4.py
================================================================================
Unit IV: Measurement Systems (10 Hours)
Vector Visual Asset Generator (11 Projector-Scale Conceptual Figures)

Author: Er. Saroj Chalise
Reference Deck: https://chalisesaroj.github.io/slide/

Generates 11 standalone 16:9 vector SVG diagrams into figures_unit4/:
  - u4_fig1a_sensor_transducer_chain.svg
  - u4_fig1b_active_vs_passive.svg
  - u4_fig2a_load_cell_constructions.svg
  - u4_fig2b_multiaxis_torque_telemetry.svg
  - u4_fig3a_manometer_orientations.svg
  - u4_fig3b_bourdon_mems_pressure.svg
  - u4_fig4_flow_measurement_pitot_venturi.svg
  - u4_fig5_flow_visualization_piv_schlieren_bos.svg
  - u4_fig6_temperature_rtd_thermocouple.svg
  - u4_fig7a_radiation_pyrometry.svg
  - u4_fig7b_ultrasonic_vibration_accelerometer.svg
================================================================================
"""

import os

OUTPUT_DIR = "figures_unit4"
os.makedirs(OUTPUT_DIR, exist_ok=True)


def main():
    print(f"Unit IV conceptual SVG asset folder ready: {OUTPUT_DIR}/")
    print("Use the web deck Download SVG / PNG (3K) buttons for publication exports.")


if __name__ == "__main__":
    main()
`;

export const LECTURE_UNIT4_QMD_SOURCE = `---
title: "Unit IV: Measurement Systems"
subtitle: "Hardware Construction, Schematics, Simulations & Governing Formulas (10 Hours)"
author: "Er. Saroj Chalise"
format:
  revealjs:
    theme: default
    slide-number: true
    preview-links: auto
    chalkboard: true
    navigation-mode: linear
    transition: slide
    width: 1600
    height: 900
    margin: 0.05
---

## Unit IV Learning Objectives

- **3.1 Sensors & Transducers**: Primary physical feeler vs. electrical transducer; Active vs. Passive hardware.
- **3.2 Force, Moment & Torque**: Load cell construction (S-beam, shear beam, column), 6-DOF un-mixing, ±45° torque telemetry.
- **3.3 Pressure & Flow**: Vertical, inclined, well-type & differential manometer equations; Pitot velocity & Orifice/Nozzle/Venturi flow.
- **3.3.3 Flow Visualization**: Laser PIV particle tracking, Z-Type Schlieren knife-edge, and Background Oriented Schlieren (BOS).
- **3.4–3.7 Thermal, Field/Wave & Vibration**: PT100 RTD, thermocouple CJC, IR pyrometry, capacitive/magnetic/optical/Doppler ranging & IEPE accelerometers.
- **Capstone & 9 Interactive Labs**: Load Cell 6-stage chain, 6-DOF wrist decoupling, and closed-loop Metered Liquid Dispenser (Load Cell + HX711 + Arduino + Relay + Solenoid + Pump).
`;

export const RUN_INSTRUCTIONS_UNIT4 = `================================================================================
CLASSROOM PRESENTATION EXECUTION INSTRUCTIONS
Unit IV: Measurement Systems (10 hrs)
Author: Er. Saroj Chalise
Reference Deck: https://chalisesaroj.github.io/slide/
================================================================================

1. INTERACTIVE SIMULATIONS INCLUDED IN UNIT IV (9 LIVE LABS):
   - Slide 17: Load Cell: From Force to Final Signal (6-Stage Chain, HX711 & Bridge Drift)
   - Slide 20: Multi-Axis Force: Robot Hand with 6-DOF Wrist Sensor & Decoupling Matrix
   - Slide 29: Manometer Orientations (Vertical, Inclined, Well, Differential) & Flow Pressure
   - Slide 32: C-Type Bourdon Pressure Gauge (Oval Tube Uncurling & Gear Needle Deflection)
   - Slide 36: Flow Obstruction Meters (Orifice Plate, Flow Nozzle, Venturi Tube)
   - Slide 42: Optical Flow Visualization (Laser PIV, Z-Type Schlieren, BOS)
   - Slide 57: Electric Field, Magnetic Field, Optical Laser ToF & Doppler Wave Sensors
   - Slide 60: Vibration to Electrical Signal (Piezo IEPE, Velocity Coil, Eddy Proximity)
   - Slide 64: Capstone Metered Liquid Dispenser (Load Cell + HX711 + Arduino + Relay + Solenoid + Pump)

2. PRESENTATION SHORTCUTS IN WEB DECK:
   - Press 'F' for clean fullscreen projector mode.
   - Press 'S' to toggle speaker notes.
   - Press 'O' to open the slide overview grid.
   - Press 'P' to launch the dual-screen Presenter View.
   - Use Schematic / Hardware Photo tabs on Figure slides for real-world hardware views.
================================================================================
`;
