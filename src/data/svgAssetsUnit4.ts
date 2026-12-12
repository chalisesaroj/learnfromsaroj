import { SvgAsset } from './svgAssets';

export const SVG_FIGURES_UNIT4: Record<string, SvgAsset> = {
  u4_fig1a: {
    id: 'u4_fig1a',
    filename: 'u4_fig1a_sensor_transducer_chain.svg',
    title: 'Figure 4.1A: Sensor vs. Transducer Signal Chain',
    topicRef: '3.1 Sensors and Transducers',
    description:
      'Signal flow from physical measurand through primary sensor, transduction converter, conditioning, and host display.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.1A: Sensor vs. Transducer Signal Chain</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.1</text>

  <!-- Dashed Complete Transducer Boundary -->
  <rect x="228" y="84" width="440" height="196" rx="10" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4" />
  <text x="448" y="266" font-size="19" font-weight="800" fill="#1d4ed8" text-anchor="middle">Complete Transducer Assembly</text>

  <!-- 1. Physical Measurand -->
  <rect x="30" y="114" width="164" height="114" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" />
  <text x="112" y="156" font-size="20" font-weight="800" fill="#1e40af" text-anchor="middle">Physical</text>
  <text x="112" y="182" font-size="20" font-weight="800" fill="#1e40af" text-anchor="middle">Measurand</text>
  <text x="112" y="212" font-size="19" fill="#334155" text-anchor="middle">Force, Pressure</text>

  <line x1="194" y1="171" x2="238" y2="171" stroke="#3b82f6" stroke-width="3" />
  <polygon points="242,171 230,164 230,178" fill="#3b82f6" />

  <!-- 2. Primary Sensor -->
  <rect x="244" y="114" width="190" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
  <text x="339" y="150" font-size="20" font-weight="800" fill="#92400e" text-anchor="middle">Primary Sensor</text>
  <text x="339" y="178" font-size="19" fill="#78350f" text-anchor="middle">(Feels Input)</text>
  <text x="339" y="208" font-size="19" font-weight="700" fill="#b45309" text-anchor="middle">Diaphragm / Bar</text>

  <line x1="434" y1="171" x2="466" y2="171" stroke="#d97706" stroke-width="3" />
  <polygon points="470,171 458,164 458,178" fill="#d97706" />

  <!-- 3. Transduction Stage -->
  <rect x="472" y="114" width="184" height="114" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
  <text x="564" y="150" font-size="20" font-weight="800" fill="#065f46" text-anchor="middle">Transducer</text>
  <text x="564" y="178" font-size="19" fill="#047857" text-anchor="middle">(Converts)</text>
  <text x="564" y="208" font-size="19" font-weight="700" fill="#047857" text-anchor="middle">Foil / LVDT / Coil</text>

  <line x1="656" y1="171" x2="704" y2="171" stroke="#10b981" stroke-width="3" />
  <polygon points="708,171 696,164 696,178" fill="#10b981" />

  <!-- 4. Conditioning & Display -->
  <rect x="710" y="102" width="220" height="140" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="2" />
  <text x="820" y="142" font-size="20" font-weight="800" fill="#6b21a8" text-anchor="middle">Conditioning</text>
  <text x="820" y="170" font-size="19" fill="#581c87" text-anchor="middle">Bridge, Amp, ADC</text>
  <line x1="736" y1="186" x2="904" y2="186" stroke="#d8b4fe" stroke-width="1.5" />
  <text x="820" y="218" font-size="20" font-weight="800" fill="#0f172a" text-anchor="middle">DAQ / PLC Screen</text>

  <!-- Technical Distinction Card -->
  <rect x="30" y="302" width="900" height="212" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="54" y="340" font-size="21" font-weight="800" fill="#0f172a">Technical Distinction (Exam Rule):</text>
  <text x="54" y="380" font-size="19" fill="#1e293b">• Primary Sensor: Reacts directly to physical change (e.g., Bourdon tube, mercury bulb).</text>
  <text x="54" y="416" font-size="19" fill="#1e293b">• Transducer: Converts sensed physical energy into an electrical signal (mV, 4–20 mA).</text>
  <text x="54" y="452" font-size="19" fill="#1e293b">• Sensitivity: Ratio of output signal change per unit physical input change.</text>
  <text x="54" y="492" font-size="20" font-weight="800" fill="#1d4ed8">Rule: Every electrical transducer contains a sensor, but mechanical sensors use no electricity.</text>
</svg>`
  },

  u4_fig1b: {
    id: 'u4_fig1b',
    filename: 'u4_fig1b_active_vs_passive.svg',
    title: 'Figure 4.1B: Active vs. Passive Transducers & Selection Criteria',
    topicRef: '3.1 Active vs. Passive',
    description:
      'Comparison between self-generating active transducers and externally excited passive transducers with static/dynamic selection rules.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.1B: Active vs. Passive Transducers</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.1</text>

  <!-- Left: Active -->
  <rect x="24" y="78" width="446" height="316" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="2" />
  <text x="247" y="114" font-size="21" font-weight="800" fill="#15803d" text-anchor="middle">Active (Self-Generating)</text>
  <text x="44" y="152" font-size="19" fill="#14532d">• No external power supply required</text>
  <text x="44" y="186" font-size="19" fill="#14532d">• Generates own voltage or charge</text>
  <text x="44" y="228" font-size="20" font-weight="800" fill="#14532d">Core Examples:</text>
  <text x="54" y="262" font-size="19" fill="#166534">1. Thermocouple (Heat → mV)</text>
  <text x="54" y="294" font-size="19" fill="#166534">2. Piezo Crystal (Shake → Charge)</text>
  <text x="54" y="326" font-size="19" fill="#166534">3. Solar / Tachometer (Light/RPM → V)</text>
  <rect x="44" y="344" width="406" height="36" rx="6" fill="#dcfce7" stroke="#86efac" />
  <text x="247" y="369" font-size="19" font-weight="800" fill="#14532d" text-anchor="middle">Input Energy → Electrical Output</text>

  <!-- Right: Passive -->
  <rect x="490" y="78" width="446" height="316" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" />
  <text x="713" y="114" font-size="21" font-weight="800" fill="#1e40af" text-anchor="middle">Passive (Externally Excited)</text>
  <text x="510" y="152" font-size="19" fill="#1e3a8a">• Needs DC or AC power supply</text>
  <text x="510" y="186" font-size="19" fill="#1e3a8a">• Modulates R, L, or C values</text>
  <text x="510" y="228" font-size="20" font-weight="800" fill="#172554">Core Examples:</text>
  <text x="520" y="262" font-size="19" fill="#1e3a8a">1. Strain Gauge (Stretch → ΔR)</text>
  <text x="520" y="294" font-size="19" fill="#1e3a8a">2. RTD &amp; Thermistor (Heat → ΔR)</text>
  <text x="520" y="326" font-size="19" fill="#1e3a8a">3. LVDT Coil (ΔL) &amp; Capacitive (ΔC)</text>
  <rect x="510" y="344" width="406" height="36" rx="6" fill="#dbeafe" stroke="#93c5fd" />
  <text x="713" y="369" font-size="19" font-weight="800" fill="#1e3a8a" text-anchor="middle">External Power + Circuit Shift</text>

  <!-- Bottom Selection Rules -->
  <rect x="24" y="408" width="912" height="108" rx="10" fill="#fafaf9" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="442" font-size="20" font-weight="800" fill="#0f172a">Engineering Selection Criteria:</text>
  <text x="44" y="474" font-size="19" fill="#1e293b">1. Static: Accuracy, Sensitivity, Linearity, Hysteresis   |   2. Dynamic: Speed &amp; Bandwidth</text>
  <text x="44" y="504" font-size="19" font-weight="700" fill="#047857">Rule: Keep sensor natural frequency well above the fastest signal frequency.</text>
</svg>`
  },

  u4_fig2a: {
    id: 'u4_fig2a',
    filename: 'u4_fig2a_load_cell_constructions.svg',
    title: 'Figure 4.2A: Force Load Cells (S-Beam, Shear Beam & Column)',
    topicRef: '3.2.1 Load Cells',
    description:
      'Schematic view of S-beam flexure with Wheatstone gauges alongside shear-beam pocket and heavy column canister architectures.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.2A: Force Load Cell Construction</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.2.1</text>

  <!-- Left: S-Beam Load Cell -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="112" font-size="21" font-weight="800" fill="#0f172a">A. S-Beam (Tension / Compression)</text>

  <rect x="44" y="128" width="406" height="226" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" />
  <path d="M 140 162 L 320 162 L 320 202 L 210 202 L 210 264 L 320 264 L 320 330 L 140 330 L 140 290 L 250 290 L 250 228 L 140 228 Z" fill="#cbd5e1" stroke="#334155" stroke-width="2.5" />
  <line x1="230" y1="136" x2="230" y2="162" stroke="#dc2626" stroke-width="4" />
  <polygon points="230,132 223,144 237,144" fill="#dc2626" />
  <text x="248" y="152" font-size="19" font-weight="800" fill="#dc2626">Load F (Pull/Push)</text>
  <circle cx="230" cy="246" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2" />
  <text x="230" y="253" font-size="19" font-weight="800" fill="#854d0e" text-anchor="middle">SG</text>

  <rect x="44" y="368" width="406" height="130" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.4" />
  <text x="62" y="402" font-size="19" font-weight="800" fill="#854d0e">How S-Beam Works:</text>
  <text x="62" y="436" font-size="19" fill="#713f12">• Full bridge on central web cancels</text>
  <text x="74" y="466" font-size="19" fill="#713f12">off-axis bending &amp; room temp drift.</text>

  <!-- Right: Shear Beam & Column Cell -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="510" y="112" font-size="21" font-weight="800" fill="#0f172a">B. Shear Beam &amp; Column Cells</text>

  <!-- Shear Beam Pocket Drawing -->
  <rect x="510" y="128" width="406" height="154" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" />
  <rect x="536" y="170" width="260" height="72" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
  <rect x="536" y="170" width="70" height="72" fill="#94a3b8" stroke="#334155" stroke-width="2" />
  <circle cx="676" cy="206" r="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
  <line x1="664" y1="194" x2="688" y2="218" stroke="#dc2626" stroke-width="3" />
  <line x1="688" y1="194" x2="664" y2="218" stroke="#dc2626" stroke-width="3" />
  <line x1="772" y1="142" x2="772" y2="170" stroke="#dc2626" stroke-width="4" />
  <polygon points="772,172 765,160 779,160" fill="#dc2626" />
  <text x="802" y="162" font-size="19" font-weight="800" fill="#dc2626">Load F</text>
  <text x="676" y="268" font-size="19" font-weight="700" fill="#0369a1" text-anchor="middle">±45° Gauges in Web Pocket</text>

  <!-- Comparison Specs -->
  <rect x="510" y="296" width="406" height="202" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4" />
  <text x="530" y="330" font-size="20" font-weight="800" fill="#1e40af">Platform &amp; Heavy-Duty Designs:</text>
  <text x="530" y="366" font-size="19" fill="#1e3a8a">• Shear Beam: Ignores off-center loads</text>
  <text x="544" y="396" font-size="19" fill="#1e3a8a">on floor scales &amp; pallet weighers.</text>
  <text x="530" y="432" font-size="19" fill="#1e3a8a">• Column Cell: Solid steel cylinder for</text>
  <text x="544" y="462" font-size="19" fill="#1e3a8a">truck bridges (20–500+ tonnes).</text>
  <text x="530" y="490" font-size="19" font-weight="800" fill="#1d4ed8">6-wire cable cancels lead voltage drops</text>
</svg>`
  },

  u4_fig2b: {
    id: 'u4_fig2b',
    filename: 'u4_fig2b_multiaxis_torque_telemetry.svg',
    title: 'Figure 4.2B: 6-DOF Force/Moment & ±45° Torque Telemetry',
    topicRef: '3.2.3 & 3.2.4 Multi-Axis & Torque',
    description:
      'Six-axis orthogonal force and moment decoupling beside ±45 degree torsional shaft gauges and contactless telemetry.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.2B: 6-DOF Balance &amp; Rotary Torque</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.2.3–3.2.4</text>

  <!-- Left: 6-DOF Multi-Axis -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="112" font-size="21" font-weight="800" fill="#0f172a">A. 6-DOF Force &amp; Moment Sensor</text>

  <rect x="44" y="128" width="406" height="176" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" />
  <circle cx="240" cy="218" r="32" fill="#e2e8f0" stroke="#334155" stroke-width="3" />
  <line x1="240" y1="218" x2="365" y2="218" stroke="#2563eb" stroke-width="4" />
  <polygon points="369,218 357,211 357,225" fill="#2563eb" />
  <text x="382" y="224" font-size="20" font-weight="800" fill="#2563eb">Fx</text>

  <line x1="240" y1="218" x2="240" y2="146" stroke="#dc2626" stroke-width="4" />
  <polygon points="240,142 233,154 247,154" fill="#dc2626" />
  <text x="256" y="160" font-size="20" font-weight="800" fill="#dc2626">Fz</text>

  <line x1="240" y1="218" x2="156" y2="274" stroke="#16a34a" stroke-width="4" />
  <polygon points="152,277 160,264 168,274" fill="#16a34a" />
  <text x="120" y="286" font-size="20" font-weight="800" fill="#15803d">Fy</text>

  <path d="M 294 198 A 22 22 0 0 1 294 238" fill="none" stroke="#2563eb" stroke-width="3" stroke-dasharray="4,2" />
  <text x="312" y="256" font-size="19" font-weight="800" fill="#2563eb">Mx</text>
  <path d="M 222 172 A 22 22 0 0 1 258 172" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="4,2" />
  <text x="274" y="184" font-size="19" font-weight="800" fill="#dc2626">Mz</text>

  <rect x="44" y="318" width="406" height="180" rx="8" fill="#faf5ff" stroke="#c084fc" stroke-width="1.4" />
  <text x="64" y="352" font-size="20" font-weight="800" fill="#7e22ce">Spoked Flexure &amp; Un-Mixing:</text>
  <text x="64" y="388" font-size="19" fill="#4c1d95">• Senses 3 pushes + 3 twists at once.</text>
  <text x="64" y="422" font-size="19" fill="#4c1d95">• Factory weight table un-mixes</text>
  <text x="78" y="450" font-size="19" fill="#4c1d95">crosstalk cleanly across spokes.</text>
  <text x="64" y="484" font-size="19" font-weight="700" fill="#6b21a8">Uses: Robot wrists &amp; wind tunnels</text>

  <!-- Right: Rotary Torque Shaft -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="510" y="112" font-size="21" font-weight="800" fill="#0f172a">B. ±45° Shaft Torque &amp; Telemetry</text>

  <rect x="510" y="128" width="406" height="176" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" />
  <rect x="556" y="182" width="314" height="62" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
  <path d="M 544 186 A 28 28 0 0 1 544 242" fill="none" stroke="#d97706" stroke-width="4" />
  <polygon points="550,242 538,248 545,232" fill="#d97706" />
  <text x="530" y="168" font-size="19" font-weight="800" fill="#b45309">Torque T</text>
  <rect x="688" y="196" width="50" height="34" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="2" transform="rotate(45 713 213)" />
  <text x="713" y="284" font-size="19" font-weight="800" fill="#854d0e" text-anchor="middle">±45° Shear Rosette</text>

  <rect x="510" y="318" width="406" height="180" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.4" />
  <text x="530" y="352" font-size="20" font-weight="800" fill="#854d0e">Torsion &amp; Shaft Readout:</text>
  <text x="530" y="388" font-size="19" fill="#713f12">• Twist stretches +45°, squeezes −45°;</text>
  <text x="544" y="416" font-size="19" fill="#713f12">full bridge ignores bending &amp; sag.</text>
  <text x="530" y="452" font-size="19" fill="#713f12">• Slip-rings wear; Wireless RF collar</text>
  <text x="544" y="482" font-size="19" font-weight="700" fill="#15803d">runs contactless above 20,000 RPM.</text>
</svg>`
  },

  u4_fig3a: {
    id: 'u4_fig3a',
    filename: 'u4_fig3a_manometer_orientations.svg',
    title: 'Figure 4.3A: Manometer Orientations & Hydrostatic Equations',
    topicRef: '3.3.2 Manometers',
    description:
      'Vertical U-tube and inclined reservoir manometer geometry paired with vertical, inclined, well-type, and differential formulas.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <defs>
    <marker id="fig3aArrS" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M 6 0 L 0 3 L 6 6 z" fill="#dc2626" />
    </marker>
    <marker id="fig3aArrE" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
      <path d="M 0 0 L 6 3 L 0 6 z" fill="#dc2626" />
    </marker>
  </defs>
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.3A: Manometer Orientations &amp; Formulas</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.3.2</text>

  <!-- Left: U-Tube & Inclined Geometry -->
  <rect x="24" y="78" width="430" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="112" font-size="21" font-weight="800" fill="#0f172a">A. U-Tube &amp; Inclined Geometry</text>

  <!-- U-Tube Drawing -->
  <rect x="44" y="126" width="390" height="206" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <rect x="104" y="162" width="36" height="148" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
  <rect x="104" y="278" width="136" height="32" fill="#0284c7" />
  <rect x="204" y="162" width="36" height="148" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
  <rect x="106" y="246" width="32" height="38" fill="#0284c7" />
  <rect x="206" y="190" width="32" height="94" fill="#0284c7" />

  <text x="122" y="150" font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">P₁ (ρ_f)</text>
  <text x="222" y="150" font-size="19" font-weight="800" fill="#15803d" text-anchor="middle">P₂ (ρ_f)</text>
  <text x="172" y="302" font-size="19" font-weight="800" fill="#ffffff" text-anchor="middle">ρₘ</text>

  <!-- Datum & exact height extension lines for h -->
  <line x1="78" y1="218" x2="256" y2="218" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3" />
  <line x1="142" y1="246" x2="296" y2="246" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2" />
  <line x1="242" y1="190" x2="296" y2="190" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2" />
  <line x1="284" y1="194" x2="284" y2="242" stroke="#dc2626" stroke-width="2.5" marker-start="url(#fig3aArrS)" marker-end="url(#fig3aArrE)" />
  <text x="300" y="224" font-size="20" font-weight="800" fill="#dc2626">Δh = h₁−h₂</text>

  <!-- Inclined Mini Diagram below with true right-triangle Δh = L sinθ -->
  <rect x="44" y="344" width="390" height="156" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4" />
  <rect x="64" y="422" width="44" height="58" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
  <rect x="66" y="458" width="40" height="20" fill="#dc2626" opacity="0.85" />
  <line x1="108" y1="466" x2="346" y2="378" stroke="#fecaca" stroke-width="11" stroke-linecap="round" />
  <line x1="108" y1="466" x2="286" y2="400" stroke="#dc2626" stroke-width="9" stroke-linecap="round" />
  <line x1="108" y1="466" x2="346" y2="466" stroke="#64748b" stroke-width="2" stroke-dasharray="4,3" />
  <path d="M 164 466 A 56 56 0 0 0 160 446" fill="none" stroke="#0f172a" stroke-width="2" />
  <text x="172" y="460" font-size="19" font-weight="800" fill="#0f172a">θ</text>
  <!-- Vertical height Δh drop line at meniscus x=286 -->
  <line x1="286" y1="404" x2="286" y2="462" stroke="#dc2626" stroke-width="2.4" marker-start="url(#fig3aArrS)" marker-end="url(#fig3aArrE)" />
  <text x="298" y="444" font-size="19" font-weight="800" fill="#dc2626">Δh = L sinθ</text>
  <text x="196" y="388" font-size="19" font-weight="800" fill="#0369a1" text-anchor="middle">Slant L</text>

  <!-- Right: Governing Formulas in terms of Height Difference Δh -->
  <rect x="470" y="78" width="466" height="436" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.5" />
  <text x="490" y="114" font-size="21" font-weight="800" fill="#0369a1">B. Formulas via Height Difference (Δh)</text>

  <text x="490" y="154" font-size="19" font-weight="800" fill="#0f172a">1. Vertical / Differential U-Tube:</text>
  <text x="506" y="184" font-size="19" font-weight="800" fill="#1d4ed8">ΔP = (ρₘ − ρ_f)·g·Δh   |   Δh = ΔP / [(ρₘ−ρ_f)g]</text>

  <text x="490" y="224" font-size="19" font-weight="800" fill="#0f172a">2. Inclined Tube (Δh = L·sinθ):</text>
  <text x="506" y="254" font-size="19" font-weight="800" fill="#dc2626">ΔP = (ρₘ − ρ_f)·g·L·sinθ   |   L = Δh / sinθ</text>

  <text x="490" y="294" font-size="19" font-weight="800" fill="#0f172a">3. Well-Type (Δh = h₁ + h₂ = h₂(1 + A₂/A₁)):</text>
  <text x="506" y="324" font-size="19" font-weight="800" fill="#0369a1">ΔP = (ρₘ − ρ_f)·g·h₂·(1 + A₂/A₁)</text>

  <text x="490" y="364" font-size="19" font-weight="800" fill="#0f172a">4. Inverted U-Tube (ρₘ &lt; ρ_f):</text>
  <text x="506" y="394" font-size="19" font-weight="800" fill="#0c4a6e">ΔP = (ρ_f − ρₘ)·g·Δh   |   Δh = ΔP / [(ρ_f−ρₘ)g]</text>

  <text x="490" y="428" font-size="18" font-weight="700" fill="#334155">5. Simple Open (Gas): P ≈ ρₘ·g·Δh</text>

  <rect x="490" y="448" width="426" height="48" rx="8" fill="#dbeafe" stroke="#60a5fa" />
  <text x="703" y="479" font-size="19" font-weight="800" fill="#1e3a8a" text-anchor="middle">Flow link: ΔP = ½ ρ_f v² → Δh ∝ v²</text>
</svg>`
  },

  u4_fig3b: {
    id: 'u4_fig3b',
    filename: 'u4_fig3b_bourdon_mems_pressure.svg',
    title: 'Figure 4.3B: C-Type Bourdon Tube & MEMS Pressure Sensor',
    topicRef: '3.3.2 Mechanical & Digital Pressure Sensors',
    description:
      'Cutaway schematics of mechanical C-type Bourdon oval tube sector gearing and etched silicon MEMS piezoresistive diaphragm.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.3B: Bourdon Tube &amp; MEMS Diaphragm</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.3.2</text>

  <!-- Left: Bourdon Tube -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="112" font-size="21" font-weight="800" fill="#0f172a">A. C-Type Bourdon Gauge</text>

  <rect x="44" y="128" width="406" height="224" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <path d="M 180 314 A 80 80 0 1 1 304 198" fill="none" stroke="#64748b" stroke-width="16" stroke-linecap="round" />
  <rect x="150" y="298" width="56" height="30" rx="4" fill="#334155" />
  <text x="106" y="330" font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">Press. P</text>

  <line x1="304" y1="198" x2="352" y2="174" stroke="#dc2626" stroke-width="3.5" />
  <polygon points="356,172 343,174 348,186" fill="#dc2626" />
  <text x="352" y="158" font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">Tip Uncurls</text>

  <line x1="304" y1="198" x2="246" y2="242" stroke="#d97706" stroke-width="3.5" />
  <circle cx="246" cy="242" r="9" fill="#d97706" />
  <line x1="246" y1="242" x2="206" y2="188" stroke="#0f172a" stroke-width="4" />
  <text x="172" y="182" font-size="19" font-weight="800" fill="#0f172a">Dial Needle</text>

  <rect x="44" y="366" width="406" height="132" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.4" />
  <text x="64" y="398" font-size="19" font-weight="800" fill="#854d0e">Elastic Mechanical Dial:</text>
  <text x="64" y="432" font-size="19" fill="#713f12">• Oval tube rounds &amp; uncurls under P.</text>
  <text x="64" y="464" font-size="19" fill="#713f12">• Sector gear turns tip motion to 270°.</text>

  <!-- Right: MEMS Silicon -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="510" y="112" font-size="21" font-weight="800" fill="#0f172a">B. MEMS Silicon Diaphragm</text>

  <rect x="510" y="128" width="406" height="224" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <rect x="556" y="236" width="84" height="72" fill="#94a3b8" />
  <rect x="786" y="236" width="84" height="72" fill="#94a3b8" />
  <rect x="556" y="236" width="314" height="14" fill="#38bdf8" />
  <path d="M 640 236 Q 713 266 786 236" fill="none" stroke="#0284c7" stroke-width="6" />
  <text x="713" y="206" font-size="20" font-weight="800" fill="#dc2626" text-anchor="middle">Pressure P ↓</text>
  <circle cx="654" cy="236" r="7" fill="#dc2626" />
  <circle cx="772" cy="236" r="7" fill="#dc2626" />
  <text x="713" y="334" font-size="19" font-weight="800" fill="#0f172a" text-anchor="middle">Etched Reference Cavity</text>

  <rect x="510" y="366" width="406" height="132" rx="8" fill="#fdf4ff" stroke="#e879f9" stroke-width="1.4" />
  <text x="530" y="398" font-size="19" font-weight="800" fill="#86198f">Silicon Micro-Transducer:</text>
  <text x="530" y="432" font-size="19" fill="#701a75">• Doped piezoresistors at flexed edges.</text>
  <text x="530" y="464" font-size="19" fill="#701a75">• Microsecond response &amp; 4–20 mA out.</text>
</svg>`
  },

  u4_fig4: {
    id: 'u4_fig4',
    filename: 'u4_fig4_flow_measurement_pitot_venturi.svg',
    title: 'Figure 4.4: Pitot-Static Probe & Venturi Flow Meter',
    topicRef: '3.3.1 Flow meter and pitot probes',
    description:
      'Pitot-static stagnation vs. static port geometry alongside Venturi tapered inlet, throat, and recovery diffuser.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.4: Pitot-Static Probe &amp; Venturi Meter</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.3.1</text>

  <!-- Left: Concentric Pitot-Static Probe -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="112" font-size="21" font-weight="800" fill="#0f172a">A. Pitot-Static Probe</text>

  <rect x="44" y="128" width="406" height="196" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <line x1="54" y1="186" x2="142" y2="186" stroke="#38bdf8" stroke-width="3" />
  <line x1="54" y1="226" x2="132" y2="226" stroke="#38bdf8" stroke-width="3" />
  <line x1="54" y1="266" x2="142" y2="266" stroke="#38bdf8" stroke-width="3" />
  <text x="58" y="164" font-size="19" font-weight="800" fill="#0369a1">Airflow V</text>

  <!-- Concentric outer jacket + inner stagnation tube -->
  <path d="M 150 202 L 352 202 L 352 250 L 150 250 A 24 24 0 0 1 150 202 Z" fill="#e2e8f0" stroke="#334155" stroke-width="3" />
  <rect x="330" y="202" width="22" height="106" fill="#e2e8f0" stroke="#334155" stroke-width="2.5" />
  <path d="M 126 226 L 392 226 L 392 162" fill="none" stroke="#dc2626" stroke-width="6" stroke-linejoin="round" />
  <circle cx="126" cy="226" r="6.5" fill="#dc2626" />

  <circle cx="242" cy="202" r="5" fill="#0284c7" />
  <circle cx="242" cy="250" r="5" fill="#0284c7" />
  <text x="234" y="184" font-size="19" font-weight="800" fill="#0369a1" text-anchor="middle">Static Ports</text>
  <text x="150" y="294" font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">Nose (P_total)</text>
  <text x="392" y="152" font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">P_tot</text>
  <text x="398" y="302" font-size="19" font-weight="800" fill="#0369a1" text-anchor="middle">P_stat</text>

  <rect x="44" y="338" width="406" height="160" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4" />
  <text x="64" y="372" font-size="20" font-weight="800" fill="#1e40af">Stagnation Principle:</text>
  <text x="64" y="408" font-size="19" fill="#1e3a8a">• Nose stops air dead → P_total</text>
  <text x="64" y="440" font-size="19" fill="#1e3a8a">• Side ports feel calm → P_static</text>
  <text x="64" y="476" font-size="19" font-weight="800" fill="#dc2626">V = Cp · √(2·ΔP / ρ)  (±10° align)</text>

  <!-- Right: Venturi Tube with pipe wall vs internal water channel -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="510" y="112" font-size="21" font-weight="800" fill="#0f172a">B. Venturi Obstruction Meter</text>

  <rect x="510" y="128" width="406" height="196" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <rect x="524" y="170" width="376" height="114" fill="#64748b" rx="4" />
  <path d="M 524 180 L 604 180 L 650 208 L 694 208 L 806 180 L 900 180 L 900 274 L 806 274 L 694 246 L 650 246 L 604 274 L 524 274 Z" fill="#dbeafe" stroke="#0369a1" stroke-width="2" />

  <!-- Velocity streamlines -->
  <line x1="540" y1="227" x2="594" y2="227" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6,4" />
  <line x1="650" y1="227" x2="700" y2="227" stroke="#dc2626" stroke-width="3" />
  <line x1="790" y1="227" x2="880" y2="227" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="6,4" />

  <circle cx="566" cy="180" r="5" fill="#2563eb" />
  <line x1="566" y1="180" x2="566" y2="154" stroke="#2563eb" stroke-width="3.5" />
  <text x="566" y="148" font-size="19" font-weight="800" fill="#1d4ed8" text-anchor="middle">P₁ (D₁)</text>

  <circle cx="672" cy="208" r="5" fill="#dc2626" />
  <line x1="672" y1="208" x2="672" y2="154" stroke="#dc2626" stroke-width="3.5" />
  <text x="692" y="148" font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">P₂ (d₂)</text>

  <text x="720" y="310" font-size="19" font-weight="700" fill="#334155" text-anchor="middle">Smooth 5°–7° Recovery Cone</text>

  <rect x="510" y="338" width="406" height="160" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4" />
  <text x="530" y="372" font-size="20" font-weight="800" fill="#166534">Obstruction Head Loss:</text>
  <text x="530" y="408" font-size="19" fill="#14532d">• Venturi: Cd ≈ 0.98 (10–15% loss)</text>
  <text x="530" y="440" font-size="19" fill="#14532d">• Nozzle: Cd ≈ 0.96 (30–50% loss)</text>
  <text x="530" y="476" font-size="19" fill="#14532d">• Orifice: Cd ≈ 0.61 (60–80% loss)</text>
</svg>`
  },

  u4_fig5: {
    id: 'u4_fig5',
    filename: 'u4_fig5_flow_visualization_piv_schlieren_bos.svg',
    title: 'Figure 4.5: Optical Flow Visualization (PIV, Schlieren & BOS)',
    topicRef: '3.3.3 Flow Visualization',
    description:
      'Complete textbook optical layouts for seeded twin-pulse PIV (atomizer, sheet lenses, synchronizer, 532 nm camera, correlation PC) alongside Z-type Schlieren (lamp, slit, mirrors M1/M2, knife-edge, camera).',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.5: Textbook Optical Flow Components (PIV &amp; Schlieren)</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.3.3</text>

  <!-- Left: Complete Textbook PIV Chain -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="110" font-size="21" font-weight="800" fill="#0f172a">A. Complete 2D PIV Hardware</text>

  <rect x="44" y="124" width="406" height="224" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <!-- Laser + Sheet Lenses + Mirror -->
  <rect x="54" y="138" width="104" height="42" rx="6" fill="#fee2e2" stroke="#ef4444" stroke-width="2" />
  <text x="106" y="165" font-size="18" font-weight="800" fill="#b91c1c" text-anchor="middle">Laser 532</text>
  <line x1="158" y1="159" x2="218" y2="159" stroke="#16a34a" stroke-width="4" />
  <rect x="176" y="142" width="14" height="34" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" />
  <line x1="212" y1="146" x2="230" y2="170" stroke="#475569" stroke-width="4" />

  <!-- Laser Sheet slicing Test Duct -->
  <polygon points="220,159 178,194 264,194" fill="#86efac" opacity="0.45" stroke="#16a34a" stroke-width="1.8" />
  <rect x="136" y="194" width="166" height="58" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
  <text x="219" y="220" font-size="18" font-weight="800" fill="#15803d" text-anchor="middle">Sheet + Wing</text>
  <text x="219" y="242" font-size="16" font-weight="800" fill="#0369a1" text-anchor="middle">Airflow ───→</text>

  <!-- Atomizer Seeding -> Duct -->
  <rect x="54" y="202" width="68" height="42" rx="5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.8" />
  <text x="88" y="229" font-size="18" font-weight="800" fill="#0369a1" text-anchor="middle">Fog</text>
  <line x1="122" y1="223" x2="136" y2="223" stroke="#0284c7" stroke-width="3" />

  <!-- Sync + Camera + Filter + Computer -->
  <rect x="54" y="274" width="98" height="46" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
  <text x="103" y="303" font-size="18" font-weight="800" fill="#92400e" text-anchor="middle">Sync Δt</text>

  <rect x="174" y="274" width="106" height="46" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" />
  <text x="227" y="303" font-size="18" font-weight="800" fill="#1d4ed8" text-anchor="middle">Camera</text>
  <line x1="219" y1="252" x2="219" y2="274" stroke="#16a34a" stroke-width="3" stroke-dasharray="4,2" />

  <rect x="308" y="194" width="128" height="126" rx="8" fill="#0f172a" stroke="#334155" stroke-width="2" />
  <text x="372" y="232" font-size="18" font-weight="800" fill="#38bdf8" text-anchor="middle">Computer</text>
  <text x="372" y="264" font-size="18" font-weight="700" fill="#4ade80" text-anchor="middle">R(Δx, Δy)</text>
  <text x="372" y="296" font-size="18" font-weight="700" fill="#facc15" text-anchor="middle">V = Δs / Δt</text>
  <line x1="280" y1="296" x2="308" y2="296" stroke="#2563eb" stroke-width="3" />

  <rect x="44" y="360" width="406" height="140" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4" />
  <text x="64" y="392" font-size="19" font-weight="800" fill="#166534">Complete Textbook Signal Chain:</text>
  <text x="64" y="424" font-size="18" fill="#14532d">1. Atomizer seeds fog into tunnel inlet.</text>
  <text x="64" y="454" font-size="18" fill="#14532d">2. Sync flashes laser Δt apart on 90° Cam.</text>
  <text x="64" y="484" font-size="18" font-weight="800" fill="#15803d">3. PC cross-correlates shift Δs → V.</text>

  <!-- Right: Z-Type Schlieren & Knife-Edge -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="510" y="110" font-size="21" font-weight="800" fill="#0f172a">B. Z-Type Mirror Schlieren</text>

  <rect x="510" y="124" width="406" height="224" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <circle cx="538" cy="162" r="10" fill="#fbbf24" stroke="#d97706" stroke-width="2" />
  <text x="582" y="168" font-size="18" font-weight="800" fill="#b45309">Slit</text>
  <line x1="538" y1="172" x2="562" y2="246" stroke="#eab308" stroke-width="2.5" />

  <path d="M 566 208 Q 550 246 566 284" fill="none" stroke="#2563eb" stroke-width="7" />
  <text x="562" y="314" font-size="18" font-weight="800" fill="#1d4ed8" text-anchor="middle">M₁</text>

  <!-- Parallel rays through Test Zone -->
  <line x1="564" y1="226" x2="778" y2="226" stroke="#f59e0b" stroke-width="2.5" />
  <line x1="564" y1="246" x2="778" y2="246" stroke="#dc2626" stroke-width="2.5" />
  <line x1="564" y1="266" x2="778" y2="266" stroke="#f59e0b" stroke-width="2.5" />
  <rect x="626" y="200" width="98" height="86" rx="6" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3" />
  <text x="675" y="236" font-size="18" font-weight="800" fill="#dc2626" text-anchor="middle">∇ρ Flow</text>
  <text x="675" y="266" font-size="16" font-weight="800" fill="#b91c1c" text-anchor="middle">Plume ↑</text>

  <path d="M 776 208 Q 792 246 776 284" fill="none" stroke="#2563eb" stroke-width="7" />
  <text x="778" y="314" font-size="18" font-weight="800" fill="#1d4ed8" text-anchor="middle">M₂</text>

  <!-- Converging rays to Knife Edge + Camera + PC -->
  <line x1="776" y1="246" x2="848" y2="298" stroke="#f59e0b" stroke-width="2.5" />
  <line x1="842" y1="286" x2="842" y2="314" stroke="#0f172a" stroke-width="5" />
  <text x="836" y="336" font-size="18" font-weight="800" fill="#0f172a" text-anchor="middle">Knife</text>

  <rect x="858" y="142" width="52" height="44" rx="5" fill="#1e293b" />
  <text x="884" y="170" font-size="18" font-weight="800" fill="#38bdf8" text-anchor="middle">PC</text>
  <rect x="858" y="220" width="52" height="44" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
  <text x="884" y="248" font-size="18" font-weight="800" fill="#1d4ed8" text-anchor="middle">Cam</text>
  <line x1="884" y1="220" x2="884" y2="186" stroke="#2563eb" stroke-width="2.5" />

  <rect x="510" y="360" width="406" height="140" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.4" />
  <text x="530" y="392" font-size="19" font-weight="800" fill="#854d0e">Density Gradient Imaging:</text>
  <text x="530" y="424" font-size="18" fill="#713f12">• Parallel rays refract by ε ∝ ∂ρ/∂y.</text>
  <text x="530" y="454" font-size="18" fill="#713f12">• Knife-edge cuts bent rays → contrast.</text>
  <text x="530" y="484" font-size="18" font-weight="800" fill="#78350f">• Camera sends ΔI/I₀ map to Computer.</text>
</svg>`
  },

  u4_fig6: {
    id: 'u4_fig6',
    filename: 'u4_fig6_temperature_rtd_thermocouple.svg',
    title: 'Figure 4.6: Thermal Sensors — 3-Wire RTD & Thermocouple CJC',
    topicRef: '3.4 Thermal Measurement',
    description:
      'Bridge lead-wire cancellation for PT100 RTDs compared against Seebeck thermocouple loop with Cold Junction Compensation.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.6: 3-Wire PT100 RTD &amp; Thermocouple CJC</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.4</text>

  <!-- Left: PT100 RTD -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="112" font-size="21" font-weight="800" fill="#0f172a">A. 3-Wire PT100 RTD Bridge</text>

  <rect x="44" y="128" width="406" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <rect x="66" y="156" width="52" height="34" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2" />
  <text x="92" y="180" font-size="19" font-weight="800" fill="#9a3412" text-anchor="middle">R₁</text>
  <rect x="164" y="156" width="52" height="34" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2" />
  <text x="190" y="180" font-size="19" font-weight="800" fill="#9a3412" text-anchor="middle">R₂</text>
  <rect x="66" y="250" width="52" height="34" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-width="2" />
  <text x="92" y="274" font-size="19" font-weight="800" fill="#9a3412" text-anchor="middle">R₃</text>

  <rect x="316" y="196" width="114" height="58" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
  <text x="373" y="232" font-size="19" font-weight="800" fill="#0369a1" text-anchor="middle">PT100</text>

  <line x1="216" y1="173" x2="316" y2="206" stroke="#dc2626" stroke-width="3" />
  <text x="268" y="178" font-size="19" font-weight="700" fill="#dc2626" text-anchor="middle">Lead 1</text>

  <line x1="150" y1="224" x2="316" y2="224" stroke="#16a34a" stroke-width="3" />
  <text x="242" y="216" font-size="19" font-weight="700" fill="#15803d" text-anchor="middle">Sense</text>

  <line x1="118" y1="268" x2="373" y2="268" stroke="#dc2626" stroke-width="3" />
  <text x="250" y="294" font-size="19" font-weight="700" fill="#dc2626" text-anchor="middle">Lead 3 Wire</text>

  <rect x="44" y="328" width="406" height="170" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4" />
  <text x="64" y="362" font-size="20" font-weight="800" fill="#1e40af">Platinum RTD Rules:</text>
  <text x="64" y="398" font-size="19" fill="#1e3a8a">• Reads 100 Ω at 0 °C (PTC metal wire).</text>
  <text x="64" y="432" font-size="19" fill="#1e3a8a">• Opposite bridge leads cancel cable Ω.</text>
  <text x="64" y="468" font-size="19" font-weight="800" fill="#1d4ed8">• Keep I &lt; 1 mA to stop self-heating.</text>

  <!-- Right: Thermocouple CJC -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="510" y="112" font-size="21" font-weight="800" fill="#0f172a">B. Thermocouple &amp; CJC Plug</text>

  <rect x="510" y="128" width="406" height="186" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4" />
  <circle cx="556" cy="222" r="10" fill="#dc2626" />
  <text x="560" y="196" font-size="19" font-weight="800" fill="#dc2626" text-anchor="middle">Hot Tip</text>

  <path d="M 556 222 C 600 170, 666 170, 718 190" fill="none" stroke="#2563eb" stroke-width="4" />
  <text x="638" y="166" font-size="19" font-weight="800" fill="#1d4ed8" text-anchor="middle">Alloy A</text>

  <path d="M 556 222 C 600 274, 666 274, 718 254" fill="none" stroke="#ea580c" stroke-width="4" />
  <text x="638" y="294" font-size="19" font-weight="800" fill="#c2410c" text-anchor="middle">Alloy B</text>

  <rect x="718" y="168" width="114" height="106" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2" />
  <text x="775" y="198" font-size="19" font-weight="800" fill="#854d0e" text-anchor="middle">Cold Plug</text>
  <rect x="728" y="214" width="94" height="36" rx="6" fill="#ffffff" stroke="#ca8a04" stroke-width="1.5" />
  <text x="775" y="239" font-size="19" font-weight="800" fill="#854d0e" text-anchor="middle">CJC</text>

  <circle cx="876" cy="222" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5" />
  <text x="876" y="229" font-size="19" font-weight="800" fill="#1e40af" text-anchor="middle">mV</text>
  <line x1="832" y1="196" x2="856" y2="212" stroke="#0f172a" stroke-width="2" />
  <line x1="832" y1="248" x2="856" y2="232" stroke="#0f172a" stroke-width="2" />

  <rect x="510" y="328" width="406" height="170" rx="8" fill="#fefce8" stroke="#fde047" stroke-width="1.4" />
  <text x="530" y="362" font-size="20" font-weight="800" fill="#854d0e">Seebeck + CJC Working:</text>
  <text x="530" y="398" font-size="19" fill="#713f12">• Reads ΔT between Tip &amp; Cold Plug.</text>
  <text x="530" y="432" font-size="19" fill="#713f12">• CJC chip adds plug ambient temp.</text>
  <text x="530" y="468" font-size="19" font-weight="800" fill="#78350f">• Type K covers −200 to +1,250 °C.</text>
</svg>`
  },

  u4_fig7a: {
    id: 'u4_fig7a',
    filename: 'u4_fig7a_radiation_pyrometry.svg',
    title: 'Figure 4.7A: Radiation Pyrometry & Infrared Thermography',
    topicRef: '3.5 Pyrometry and Infrared Measurements',
    description:
      'Blackbody thermal glow shift curves alongside disappearing-filament, spot IR, and microbolometer thermal imaging instruments.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.7A: Radiation Pyrometry &amp; IR Thermal Glow</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.5</text>

  <!-- Left: Thermal Glow Curve -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="114" font-size="21" font-weight="800" fill="#0f172a">A. Blackbody Glow vs. Color</text>

  <rect x="44" y="132" width="406" height="310" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" />
  <line x1="88" y1="392" x2="424" y2="392" stroke="#0f172a" stroke-width="2.5" />
  <line x1="88" y1="392" x2="88" y2="164" stroke="#0f172a" stroke-width="2.5" />
  <text x="256" y="424" font-size="19" font-weight="700" fill="#1e293b" text-anchor="middle">Wavelength (Visible → Infrared μm)</text>
  <text x="64" y="182" font-size="19" font-weight="800" fill="#1e293b">Glow</text>

  <path d="M 94 387 Q 144 166 218 310 T 404 387" fill="none" stroke="#dc2626" stroke-width="3.5" />
  <text x="190" y="196" font-size="19" font-weight="800" fill="#dc2626">White-Hot</text>
  <path d="M 94 390 Q 168 242 252 338 T 404 390" fill="none" stroke="#d97706" stroke-width="3" />
  <text x="260" y="274" font-size="19" font-weight="800" fill="#b45309">Orange</text>
  <path d="M 94 391 Q 204 316 306 368 T 404 391" fill="none" stroke="#2563eb" stroke-width="2.5" />
  <text x="314" y="344" font-size="19" font-weight="800" fill="#1d4ed8">Dull Red</text>

  <text x="247" y="486" font-size="19" font-weight="800" fill="#b91c1c" text-anchor="middle">Hotter T → Shorter Peak Wavelength</text>

  <!-- Right: Pyrometer Instruments & Rules -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5" />
  <text x="510" y="114" font-size="21" font-weight="800" fill="#991b1b">B. Non-Contact IR Instruments</text>

  <text x="510" y="156" font-size="20" font-weight="800" fill="#b91c1c">1. Optical Filament (&gt;700 °C)</text>
  <text x="524" y="188" font-size="19" fill="#7f1d1d">Matches tungsten glow to furnace.</text>

  <text x="510" y="232" font-size="20" font-weight="800" fill="#b91c1c">2. Spot IR Gun (Thermopile)</text>
  <text x="524" y="264" font-size="19" fill="#7f1d1d">Averages target inside D:S spot cone.</text>

  <text x="510" y="308" font-size="20" font-weight="800" fill="#b91c1c">3. Thermal Camera (Microbolometer)</text>
  <text x="524" y="340" font-size="19" fill="#7f1d1d">2D heat map through Germanium lens.</text>

  <rect x="510" y="368" width="406" height="128" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.4" />
  <text x="530" y="402" font-size="19" font-weight="800" fill="#991b1b">Critical Field Rules:</text>
  <text x="530" y="436" font-size="19" fill="#7f1d1d">• Set emissivity (or tape shiny metals).</text>
  <text x="530" y="468" font-size="19" fill="#7f1d1d">• Never shoot IR through ordinary glass.</text>
</svg>`
  },

  u4_fig7b: {
    id: 'u4_fig7b',
    filename: 'u4_fig7b_ultrasonic_vibration_accelerometer.svg',
    title: 'Figure 4.7B: Ultrasonic Pulse-Echo & IEPE Accelerometer',
    topicRef: '3.6 & 3.7 Distance, Speed & Vibration',
    description:
      'Ultrasonic 40 kHz pulse-echo time-of-flight ranging paired with piezoelectric seismic accelerometer construction.',
    svgContent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="100%" height="100%" font-family="'Times New Roman', Times, 'Liberation Serif', serif">
  <rect width="960" height="540" fill="#ffffff" />
  <rect x="10" y="10" width="940" height="520" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />

  <rect x="24" y="20" width="912" height="44" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
  <text x="40" y="49" font-size="22" font-weight="800" fill="#0f172a">Figure 4.7B: Ultrasonic ToF &amp; Piezo Accelerometer</text>
  <text x="920" y="48" font-size="19" font-weight="700" fill="#2563eb" text-anchor="end">Unit IV · Sec 3.6–3.7</text>

  <!-- Left: Ultrasonic Pulse-Echo -->
  <rect x="24" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="44" y="112" font-size="21" font-weight="800" fill="#0f172a">A. Ultrasonic Pulse-Echo Ranging</text>

  <rect x="44" y="128" width="406" height="196" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" />
  <rect x="60" y="186" width="84" height="76" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
  <text x="102" y="218" font-size="19" font-weight="800" fill="#3730a3" text-anchor="middle">TX/RX</text>
  <text x="102" y="244" font-size="19" fill="#4338ca" text-anchor="middle">40 kHz</text>

  <path d="M 162 204 A 28 28 0 0 1 162 246" fill="none" stroke="#2563eb" stroke-width="3.5" />
  <path d="M 192 190 A 46 46 0 0 1 192 260" fill="none" stroke="#2563eb" stroke-width="3.5" />
  <text x="184" y="164" font-size="19" font-weight="800" fill="#1d4ed8">Chirp</text>

  <path d="M 288 192 A 54 54 0 0 0 288 262" fill="none" stroke="#d97706" stroke-width="3.5" stroke-dasharray="6,3" />
  <text x="276" y="294" font-size="19" font-weight="800" fill="#b45309">Echo</text>

  <rect x="378" y="160" width="28" height="132" rx="4" fill="#64748b" />
  <text x="392" y="150" font-size="19" font-weight="800" fill="#1e293b" text-anchor="middle">Target</text>

  <rect x="44" y="338" width="406" height="160" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4" />
  <text x="64" y="372" font-size="20" font-weight="800" fill="#1e40af">Echo &amp; Doppler Principle:</text>
  <text x="64" y="408" font-size="19" fill="#1e3a8a">• Echo round-trip gives d = c·Δt / 2.</text>
  <text x="64" y="440" font-size="19" fill="#1e3a8a">• Pitch shift Δf measures target speed.</text>
  <text x="64" y="474" font-size="19" font-weight="800" fill="#1d4ed8">• Radar ignores fog; Laser hits mm scale.</text>

  <!-- Right: Piezoelectric Accelerometer -->
  <rect x="490" y="78" width="446" height="436" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
  <text x="510" y="112" font-size="21" font-weight="800" fill="#0f172a">B. Piezoelectric Accelerometer</text>

  <rect x="510" y="128" width="406" height="196" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" />
  <rect x="556" y="142" width="314" height="148" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2" />
  <rect x="614" y="156" width="198" height="38" rx="4" fill="#94a3b8" stroke="#334155" />
  <text x="713" y="182" font-size="19" font-weight="800" fill="#0f172a" text-anchor="middle">Seismic Mass</text>

  <rect x="614" y="202" width="198" height="32" rx="3" fill="#fef08a" stroke="#ca8a04" stroke-width="2" />
  <text x="713" y="225" font-size="19" font-weight="800" fill="#854d0e" text-anchor="middle">Piezo Crystal</text>

  <rect x="582" y="242" width="262" height="36" fill="#cbd5e1" stroke="#334155" />
  <text x="713" y="267" font-size="19" font-weight="800" fill="#1e293b" text-anchor="middle">Mount Base</text>

  <line x1="713" y1="294" x2="713" y2="318" stroke="#dc2626" stroke-width="4" />
  <polygon points="713,322 706,308 720,308" fill="#dc2626" />
  <text x="734" y="314" font-size="19" font-weight="800" fill="#dc2626">Shake</text>

  <rect x="510" y="338" width="406" height="160" rx="8" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.4" />
  <text x="530" y="372" font-size="20" font-weight="800" fill="#7e22ce">Seismic IEPE Working:</text>
  <text x="530" y="408" font-size="19" fill="#581c87">• Inertia squeezes crystal under base shake.</text>
  <text x="530" y="440" font-size="19" fill="#581c87">• Built-in IEPE amp drives coax cables.</text>
  <text x="530" y="474" font-size="19" font-weight="800" fill="#6b21a8">• Bolt stud mount preserves high-Hz range.</text>
</svg>`
  }
};
