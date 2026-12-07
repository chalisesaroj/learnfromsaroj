import React from 'react';

export interface FigureProps {
  id: string;
  highlightPart?: number | null;
  onSelectPart?: (n: number) => void;
  title?: string;
  description?: string;
}

interface PinProps {
  n: number;
  cx: number;
  cy: number;
  active?: boolean;
  onSelect?: (n: number) => void;
}

const PartPin: React.FC<PinProps> = ({ n, cx, cy, active, onSelect }) => (
  <g
    onClick={onSelect ? () => onSelect(n) : undefined}
    className={onSelect ? 'cursor-pointer' : undefined}
    role={onSelect ? 'button' : undefined}
    aria-label={`Part ${n}`}
  >
    {active && (
      <circle
        cx={cx}
        cy={cy}
        r={21}
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="3"
        opacity="0.85"
      />
    )}
    <circle
      cx={cx}
      cy={cy}
      r={15}
      fill={active ? '#2DD4BF' : '#0F172A'}
      stroke={active ? '#0F172A' : '#2DD4BF'}
      strokeWidth="2.2"
    />
    <text
      x={cx}
      y={cy + 5}
      textAnchor="middle"
      fontSize="14"
      fontWeight="700"
      fontFamily="JetBrains Mono, monospace"
      fill={active ? '#0B1220' : '#F8FAFC'}
    >
      {n}
    </text>
  </g>
);

const boxStyle = (active: boolean) => ({
  fill: active ? '#134E4A' : '#1E293B',
  stroke: active ? '#2DD4BF' : '#475569',
  strokeWidth: active ? 2.6 : 1.5
});

export const MeasurementFigure: React.FC<FigureProps> = ({
  id,
  highlightPart = null,
  onSelectPart,
  title,
  description
}) => {
  const is = (n: number) => highlightPart === n;

  switch (id) {
    case 'sensor_chain':
      return (
        <svg viewBox="0 0 960 440" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Sensor to DAQ Measurement Chain'}</title>
          <desc>{description || 'Five-stage chain from physical input through primary sensor, transducer, signal conditioning, ADC, to display/DAQ.'}</desc>
          <defs>
            <marker id="arrTeal" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#2DD4BF" />
            </marker>
          </defs>
          <text x="28" y="36" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.1 GENERAL MEASUREMENT ARCHITECTURE
          </text>

          {/* 1 Physical Input */}
          <rect x="30" y="120" width="150" height="120" rx="10" {...boxStyle(is(1))} />
          <text x="105" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Physical Input</text>
          <text x="105" y="194" textAnchor="middle" fill="#94A3B8" fontSize="13">F, P, T, Q, x</text>
          <PartPin n={1} cx={48} cy={120} active={is(1)} onSelect={onSelectPart} />

          <line x1="180" y1="180" x2="215" y2="180" stroke="#2DD4BF" strokeWidth="2.5" markerEnd="url(#arrTeal)" />

          {/* 2 Primary Sensor */}
          <rect x="220" y="120" width="155" height="120" rx="10" {...boxStyle(is(2))} />
          <text x="297" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Primary Sensor</text>
          <text x="297" y="194" textAnchor="middle" fill="#94A3B8" fontSize="13">Detects measurand</text>
          <PartPin n={2} cx={238} cy={120} active={is(2)} onSelect={onSelectPart} />

          <line x1="375" y1="180" x2="410" y2="180" stroke="#2DD4BF" strokeWidth="2.5" markerEnd="url(#arrTeal)" />

          {/* 3 Transducer */}
          <rect x="415" y="120" width="155" height="120" rx="10" {...boxStyle(is(3))} />
          <text x="492" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Transducer</text>
          <text x="492" y="194" textAnchor="middle" fill="#2DD4BF" fontSize="13">ΔR, ΔC, mV, Q</text>
          <PartPin n={3} cx={433} cy={120} active={is(3)} onSelect={onSelectPart} />

          <line x1="570" y1="180" x2="605" y2="180" stroke="#2DD4BF" strokeWidth="2.5" markerEnd="url(#arrTeal)" />

          {/* 4 Conditioning */}
          <rect x="610" y="120" width="155" height="120" rx="10" {...boxStyle(is(4))} />
          <text x="687" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Conditioning</text>
          <text x="687" y="194" textAnchor="middle" fill="#94A3B8" fontSize="13">Bridge + Amp G + LPF</text>
          <PartPin n={4} cx={628} cy={120} active={is(4)} onSelect={onSelectPart} />

          <line x1="765" y1="180" x2="800" y2="180" stroke="#2DD4BF" strokeWidth="2.5" markerEnd="url(#arrTeal)" />

          {/* 5 ADC / DAQ */}
          <rect x="805" y="120" width="130" height="120" rx="10" {...boxStyle(is(5))} />
          <text x="870" y="168" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">ADC &amp; DAQ</text>
          <text x="870" y="194" textAnchor="middle" fill="#F59E0B" fontSize="13">N-bit code</text>
          <PartPin n={5} cx={823} cy={120} active={is(5)} onSelect={onSelectPart} />

          {/* Bottom Summary Bar */}
          <rect x="30" y="295" width="905" height="105" rx="10" fill="#111827" stroke="#334155" strokeWidth="1.2" />
          <text x="55" y="332" fill="#2DD4BF" fontSize="15" fontWeight="700">Back-Calculation Path (Digital to Physical):</text>
          <text x="55" y="365" fill="#E2E8F0" fontSize="15" fontFamily="JetBrains Mono, monospace">
            ADC code → V_amp = code·Vref/(2^N − 1) → V_sensor = V_amp/G → x = (V_sensor − V_0)/S
          </text>
        </svg>
      );

    case 'load_cell_sbeam':
      return (
        <svg viewBox="0 0 960 460" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'S-Beam Load Cell and Signal Acquisition Chain'}</title>
          <desc>{description || 'S-type load cell flexure with four strain gauges wired into an instrumentation amplifier and 24-bit ADC.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.2.1 S-BEAM LOAD CELL &amp; 24-BIT ADC ACQUISITION
          </text>

          {/* 1 Load Force */}
          <line x1="150" y1="68" x2="150" y2="112" stroke="#F59E0B" strokeWidth="4" />
          <polygon points="150,122 141,105 159,105" fill="#F59E0B" />
          <text x="172" y="92" fill="#F59E0B" fontSize="16" fontWeight="700">Applied Force F</text>
          <PartPin n={1} cx={118} cy={88} active={is(1)} onSelect={onSelectPart} />

          {/* 2 S-Beam Body */}
          <path
            d="M 85 125 H 245 V 175 H 145 V 225 H 245 V 345 H 85 V 295 H 185 V 245 H 85 Z"
            fill={is(2) ? '#134E4A' : '#1E293B'}
            stroke={is(2) ? '#2DD4BF' : '#64748B'}
            strokeWidth="2.5"
          />
          <PartPin n={2} cx={245} cy={145} active={is(2)} onSelect={onSelectPart} />

          {/* 3 Strain Gauges on Shear Web */}
          <rect x="148" y="205" width="34" height="16" rx="3" fill={is(3) ? '#2DD4BF' : '#38BDF8'} />
          <rect x="148" y="248" width="34" height="16" rx="3" fill={is(3) ? '#2DD4BF' : '#FB7185'} />
          <text x="200" y="218" fill="#38BDF8" fontSize="12" fontFamily="JetBrains Mono, monospace">+ε (R1,R3)</text>
          <text x="200" y="261" fill="#FB7185" fontSize="12" fontFamily="JetBrains Mono, monospace">−ε (R2,R4)</text>
          <PartPin n={3} cx={125} cy={234} active={is(3)} onSelect={onSelectPart} />

          {/* Reaction Arrow */}
          <line x1="150" y1="395" x2="150" y2="355" stroke="#94A3B8" strokeWidth="3.5" />
          <polygon points="150,346 142,361 158,361" fill="#94A3B8" />
          <text x="172" y="388" fill="#94A3B8" fontSize="14">Fixed Anchor</text>

          {/* 4 Instrumentation Amp */}
          <line x1="255" y1="235" x2="355" y2="235" stroke="#2DD4BF" strokeWidth="2.5" />
          <polygon points="358,235 346,228 346,242" fill="#2DD4BF" />
          <polygon points="365,165 365,305 510,235" {...boxStyle(is(4))} />
          <text x="415" y="230" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">INA125</text>
          <text x="415" y="252" textAnchor="middle" fill="#2DD4BF" fontSize="13">Gain G=128</text>
          <PartPin n={4} cx={380} cy={175} active={is(4)} onSelect={onSelectPart} />

          {/* 5 24-bit ADC + MCU */}
          <line x1="510" y1="235" x2="585" y2="235" stroke="#2DD4BF" strokeWidth="2.5" />
          <polygon points="588,235 576,228 576,242" fill="#2DD4BF" />
          <rect x="595" y="165" width="320" height="145" rx="12" {...boxStyle(is(5))} />
          <text x="755" y="205" textAnchor="middle" fill="#F8FAFC" fontSize="17" fontWeight="700">24-bit Sigma-Delta ADC (HX711)</text>
          <text x="755" y="236" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontFamily="JetBrains Mono, monospace">
            V_out = code · Vref / ((2^24−1)·G)
          </text>
          <text x="755" y="266" textAnchor="middle" fill="#F59E0B" fontSize="14" fontFamily="JetBrains Mono, monospace">
            F = (V_out / (V_ex · S)) · F_cap
          </text>
          <text x="755" y="294" textAnchor="middle" fill="#94A3B8" fontSize="13">Tare &amp; 2-Point Calibration in MCU</text>
          <PartPin n={5} cx={615} cy={165} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'strain_gauge_foil':
      return (
        <svg viewBox="0 0 960 460" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Bonded Metallic Foil Strain Gauge Construction'}</title>
          <desc>{description || 'Top-down and layered cross-section of a foil strain gauge showing backing carrier, adhesive, sensing foil grid, solder tabs, and lead wires.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.2.2 BONDED FOIL STRAIN GAUGE CONSTRUCTION (TOP VIEW &amp; LAYER STACK)
          </text>

          {/* Top View Specimen & Backing */}
          <rect x="65" y="75" width="460" height="295" rx="12" fill="#111827" stroke="#475569" strokeWidth="1.6" />
          <text x="85" y="102" fill="#94A3B8" fontSize="13">Test Specimen Surface (Steel / Al)</text>

          {/* 1 Polyimide Backing */}
          <rect x="115" y="122" width="360" height="215" rx="10" fill={is(1) ? '#134E4A' : '#78350F'} fillOpacity="0.45" stroke={is(1) ? '#2DD4BF' : '#F59E0B'} strokeWidth="2.2" />
          <PartPin n={1} cx={455} cy={135} active={is(1)} onSelect={onSelectPart} />

          {/* 2 Foil Grid */}
          <path
            d="M 185 155 H 355 V 172 H 185 V 189 H 355 V 206 H 185 V 223 H 355 V 240 H 185 V 257 H 355 V 274 H 185"
            fill="none"
            stroke={is(2) ? '#2DD4BF' : '#E2E8F0'}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <PartPin n={2} cx={270} cy={155} active={is(2)} onSelect={onSelectPart} />

          {/* Active Gauge Length L_g */}
          <line x1="185" y1="305" x2="355" y2="305" stroke="#2DD4BF" strokeWidth="2" />
          <line x1="185" y1="295" x2="185" y2="315" stroke="#2DD4BF" strokeWidth="2" />
          <line x1="355" y1="295" x2="355" y2="315" stroke="#2DD4BF" strokeWidth="2" />
          <text x="270" y="325" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">
            Active Gauge Length Lg
          </text>

          {/* 3 Solder Tabs */}
          <rect x="378" y="160" width="46" height="34" rx="4" fill={is(3) ? '#2DD4BF' : '#F59E0B'} />
          <rect x="378" y="242" width="46" height="34" rx="4" fill={is(3) ? '#2DD4BF' : '#F59E0B'} />
          <PartPin n={3} cx={401} cy={218} active={is(3)} onSelect={onSelectPart} />

          {/* 4 Lead Wires */}
          <line x1="424" y1="177" x2="545" y2="177" stroke={is(4) ? '#2DD4BF' : '#38BDF8'} strokeWidth="3.5" />
          <line x1="424" y1="259" x2="545" y2="259" stroke={is(4) ? '#2DD4BF' : '#38BDF8'} strokeWidth="3.5" />
          <PartPin n={4} cx={510} cy={218} active={is(4)} onSelect={onSelectPart} />

          {/* Cross Section Stack on Right */}
          <text x="585" y="95" fill="#F8FAFC" fontSize="16" fontWeight="700">Bonded Layer Stack (Cross-Section)</text>

          <rect x="585" y="125" width="335" height="44" rx="6" fill="#1E293B" stroke="#475569" />
          <text x="752" y="152" textAnchor="middle" fill="#E2E8F0" fontSize="14">Protective Coating (Moisture Seal)</text>

          <rect x="585" y="179" width="335" height="46" rx="6" {...boxStyle(is(2))} />
          <text x="752" y="207" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontWeight="700">Constantan / Karma Foil Grid (~5 μm)</text>

          <rect x="585" y="235" width="335" height="46" rx="6" {...boxStyle(is(1))} />
          <text x="752" y="263" textAnchor="middle" fill="#F59E0B" fontSize="14" fontWeight="700">Polyimide Carrier Film (~25 μm)</text>

          {/* 5 Epoxy Adhesive */}
          <rect x="585" y="291" width="335" height="42" rx="6" {...boxStyle(is(5))} />
          <text x="752" y="317" textAnchor="middle" fill="#FB7185" fontSize="14" fontWeight="700">Epoxy Adhesive Layer (Shear Transfer)</text>
          <PartPin n={5} cx={585} cy={312} active={is(5)} onSelect={onSelectPart} />

          <rect x="585" y="343" width="335" height="58" rx="6" fill="#334155" stroke="#64748B" />
          <text x="752" y="378" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">Strained Structure (ε_structure → ε_grid)</text>
        </svg>
      );

    case 'wheatstone_bridge':
      return (
        <svg viewBox="0 0 960 460" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Wheatstone Bridge Quarter, Half, Full and Conditioning Chain'}</title>
          <desc>{description || 'Wheatstone bridge circuit with excitation Vex, active and dummy arms, differential instrumentation amplifier, and ADC.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.2.2 WHEATSTONE BRIDGE &amp; TEMPERATURE COMPENSATION CHAIN
          </text>

          {/* 1 Excitation Vex */}
          <circle cx="95" cy="230" r="32" {...boxStyle(is(1))} />
          <text x="95" y="226" textAnchor="middle" fill="#F59E0B" fontSize="15" fontWeight="700">Vex</text>
          <text x="95" y="244" textAnchor="middle" fill="#94A3B8" fontSize="12">5.0 V</text>
          <PartPin n={1} cx={62} cy={195} active={is(1)} onSelect={onSelectPart} />

          {/* Bridge Diamond Wires */}
          <line x1="95" y1="198" x2="95" y2="75" stroke="#64748B" strokeWidth="2.2" />
          <line x1="95" y1="75" x2="320" y2="75" stroke="#64748B" strokeWidth="2.2" />
          <line x1="95" y1="262" x2="95" y2="395" stroke="#64748B" strokeWidth="2.2" />
          <line x1="95" y1="395" x2="320" y2="395" stroke="#64748B" strokeWidth="2.2" />

          {/* Diamond vertices: Top(320,75), Left(190,230), Right(450,230), Bottom(320,395) */}
          <line x1="320" y1="75" x2="190" y2="230" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="320" y1="75" x2="450" y2="230" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="190" y1="230" x2="320" y2="395" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="450" y1="230" x2="320" y2="395" stroke="#94A3B8" strokeWidth="2.5" />

          {/* 2 Active Gauge R1 */}
          <rect x="200" y="122" width="102" height="44" rx="7" fill={is(2) ? '#134E4A' : '#0F172A'} stroke={is(2) ? '#2DD4BF' : '#2DD4BF'} strokeWidth="2.5" />
          <text x="251" y="143" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontWeight="700">R1 (Active)</text>
          <text x="251" y="159" textAnchor="middle" fill="#E2E8F0" fontSize="11">R + ΔR_ε + ΔR_T</text>
          <PartPin n={2} cx={198} cy={122} active={is(2)} onSelect={onSelectPart} />

          {/* 3 Dummy / Complementary Gauge R2 */}
          <rect x="200" y="292" width="102" height="44" rx="7" fill={is(3) ? '#134E4A' : '#0F172A'} stroke={is(3) ? '#2DD4BF' : '#F59E0B'} strokeWidth="2.2" />
          <text x="251" y="313" textAnchor="middle" fill="#F59E0B" fontSize="14" fontWeight="700">R2 (Dummy)</text>
          <text x="251" y="329" textAnchor="middle" fill="#E2E8F0" fontSize="11">R + ΔR_T (or −ΔR_ε)</text>
          <PartPin n={3} cx={198} cy={340} active={is(3)} onSelect={onSelectPart} />

          {/* R3 and R4 Fixed / Full Bridge Arms */}
          <rect x="342" y="122" width="96" height="44" rx="7" fill="#1E293B" stroke="#64748B" strokeWidth="1.8" />
          <text x="390" y="149" textAnchor="middle" fill="#CBD5E1" fontSize="14">R3 (Fixed/Act)</text>

          <rect x="342" y="292" width="96" height="44" rx="7" fill="#1E293B" stroke="#64748B" strokeWidth="1.8" />
          <text x="390" y="319" textAnchor="middle" fill="#CBD5E1" fontSize="14">R4 (Fixed/Act)</text>

          {/* Output Nodes A & B to 4 Differential Amp */}
          <circle cx="190" cy="230" r="6" fill="#2DD4BF" />
          <circle cx="450" cy="230" r="6" fill="#2DD4BF" />
          <line x1="450" y1="230" x2="555" y2="230" stroke="#2DD4BF" strokeWidth="2.4" />
          <line x1="190" y1="230" x2="520" y2="230" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="5,4" />
          <text x="488" y="216" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">Vo</text>

          {/* 4 Diff Amp */}
          <rect x="555" y="165" width="165" height="125" rx="10" {...boxStyle(is(4))} />
          <text x="637" y="210" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Inst. Amp</text>
          <text x="637" y="236" textAnchor="middle" fill="#2DD4BF" fontSize="14">Gain G</text>
          <text x="637" y="264" textAnchor="middle" fill="#94A3B8" fontSize="12">V_amp = G · V_o</text>
          <PartPin n={4} cx={572} cy={165} active={is(4)} onSelect={onSelectPart} />

          <line x1="720" y1="227" x2="765" y2="227" stroke="#2DD4BF" strokeWidth="2.5" />
          <polygon points="768,227 756,220 756,234" fill="#2DD4BF" />

          {/* 5 ADC & Strain Display */}
          <rect x="772" y="165" width="160" height="125" rx="10" {...boxStyle(is(5))} />
          <text x="852" y="210" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">ADC / Display</text>
          <text x="852" y="238" textAnchor="middle" fill="#F59E0B" fontSize="13" fontFamily="JetBrains Mono, monospace">ε = k·Vo/(GF·Vex)</text>
          <text x="852" y="264" textAnchor="middle" fill="#94A3B8" fontSize="12">k = 4, 2, or 1</text>
          <PartPin n={5} cx={790} cy={165} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'multi_axis_ft':
      return (
        <svg viewBox="0 0 960 440" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || '6-DOF Multi-Axis Force and Torque Sensor'}</title>
          <desc>{description || 'Maltese cross flexure beams with six strain gauge bridges feeding a 6x6 calibration decoupling matrix.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.2.3 SIX-COMPONENT FORCE / TORQUE SENSOR &amp; [C] MATRIX
          </text>

          {/* Outer Ring */}
          <circle cx="240" cy="230" r="145" fill="#1E293B" stroke="#475569" strokeWidth="3" />
          {/* 1 Central Hub */}
          <circle cx="240" cy="230" r="52" {...boxStyle(is(1))} />
          <text x="240" y="226" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700">Tool Flange</text>
          <text x="240" y="246" textAnchor="middle" fill="#F59E0B" fontSize="12">Fx,Fy,Fz,Mx,My,Mz</text>
          <PartPin n={1} cx={240} cy={175} active={is(1)} onSelect={onSelectPart} />

          {/* 2 Flexure Beams */}
          <rect x="225" y="90" width="30" height="88" rx="4" {...boxStyle(is(2))} />
          <rect x="225" y="282" width="30" height="88" rx="4" {...boxStyle(is(2))} />
          <rect x="100" y="215" width="88" height="30" rx="4" {...boxStyle(is(2))} />
          <rect x="292" y="215" width="88" height="30" rx="4" {...boxStyle(is(2))} />
          <PartPin n={2} cx={350} cy={230} active={is(2)} onSelect={onSelectPart} />

          {/* 3 Strain Bridges on Flexures */}
          <rect x="228" y="118" width="24" height="14" fill={is(3) ? '#2DD4BF' : '#38BDF8'} />
          <rect x="228" y="328" width="24" height="14" fill={is(3) ? '#2DD4BF' : '#38BDF8'} />
          <rect x="128" y="218" width="14" height="24" fill={is(3) ? '#2DD4BF' : '#38BDF8'} />
          <rect x="338" y="218" width="14" height="24" fill={is(3) ? '#2DD4BF' : '#38BDF8'} />
          <PartPin n={3} cx={135} cy={195} active={is(3)} onSelect={onSelectPart} />

          {/* 4 6-Channel Amp & Matrix */}
          <line x1="388" y1="230" x2="465" y2="230" stroke="#2DD4BF" strokeWidth="2.5" />
          <polygon points="468,230 456,223 456,237" fill="#2DD4BF" />
          <rect x="475" y="130" width="215" height="200" rx="12" {...boxStyle(is(4))} />
          <text x="582" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">6-Ch Amp + ADC</text>
          <text x="582" y="212" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontFamily="JetBrains Mono, monospace">V = [V1 ... V6]^T</text>
          <text x="582" y="248" textAnchor="middle" fill="#94A3B8" fontSize="13">Removes crosstalk</text>
          <text x="582" y="275" textAnchor="middle" fill="#F59E0B" fontSize="13">Offset M = F · d</text>
          <PartPin n={4} cx={495} cy={130} active={is(4)} onSelect={onSelectPart} />

          {/* 5 Calibration Matrix Output */}
          <line x1="690" y1="230" x2="735" y2="230" stroke="#2DD4BF" strokeWidth="2.5" />
          <polygon points="738,230 726,223 726,237" fill="#2DD4BF" />
          <rect x="742" y="130" width="190" height="200" rx="12" {...boxStyle(is(5))} />
          <text x="837" y="175" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Decoupled Load</text>
          <text x="837" y="218" textAnchor="middle" fill="#2DD4BF" fontSize="15" fontFamily="JetBrains Mono, monospace">{'{F; M} = [C]{V}'}</text>
          <text x="837" y="255" textAnchor="middle" fill="#94A3B8" fontSize="13">Wind tunnel balance</text>
          <text x="837" y="280" textAnchor="middle" fill="#94A3B8" fontSize="13">Robot wrist · Gait</text>
          <PartPin n={5} cx={762} cy={130} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'torque_shaft':
      return (
        <svg viewBox="0 0 960 440" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Rotating Shaft Torque Meter with 45-Degree Strain Bridge'}</title>
          <desc>{description || 'Circular drive shaft with 45-degree strain gauge full bridge, wireless rotary telemetry collar, and power output calculation.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.2.4 ROTARY SHAFT TORQUE SENSOR (±45° FULL BRIDGE &amp; TELEMETRY)
          </text>

          {/* 1 Drive Shaft */}
          <rect x="70" y="175" width="440" height="90" rx="12" {...boxStyle(is(1))} />
          <text x="140" y="225" fill="#F8FAFC" fontSize="15" fontWeight="700">Shaft (dia d)</text>
          <PartPin n={1} cx={95} cy={175} active={is(1)} onSelect={onSelectPart} />

          {/* Torque Twist Arrows */}
          <path d="M 105 145 A 30 45 0 0 1 105 295" fill="none" stroke="#F59E0B" strokeWidth="3" />
          <polygon points="105,295 96,282 114,284" fill="#F59E0B" />
          <text x="58" y="138" fill="#F59E0B" fontSize="15" fontWeight="700">Torque T</text>

          {/* 2 +/-45 Deg Rosette */}
          <g transform="translate(290, 220)">
            <line x1="-26" y1="-26" x2="26" y2="26" stroke={is(2) ? '#2DD4BF' : '#38BDF8'} strokeWidth="6" />
            <line x1="-26" y1="26" x2="26" y2="-26" stroke={is(2) ? '#2DD4BF' : '#FB7185'} strokeWidth="6" />
          </g>
          <text x="290" y="295" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">
            ±45° Full Bridge (rejects bending)
          </text>
          <PartPin n={2} cx={290} cy={175} active={is(2)} onSelect={onSelectPart} />

          {/* 3 Telemetry / Slip Ring */}
          <rect x="385" y="152" width="90" height="136" rx="8" {...boxStyle(is(3))} />
          <text x="430" y="210" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="700">Rotary</text>
          <text x="430" y="232" textAnchor="middle" fill="#2DD4BF" fontSize="13">Telemetry</text>
          <PartPin n={3} cx={430} cy={152} active={is(3)} onSelect={onSelectPart} />

          {/* 4 Stationary Receiver & Amp */}
          <line x1="475" y1="220" x2="545" y2="220" stroke="#2DD4BF" strokeWidth="2.5" strokeDasharray="6,4" />
          <rect x="550" y="145" width="175" height="150" rx="10" {...boxStyle(is(4))} />
          <text x="637" y="195" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">Stator Receiver</text>
          <text x="637" y="224" textAnchor="middle" fill="#2DD4BF" fontSize="13">Amp G + RPM Pickup</text>
          <text x="637" y="252" textAnchor="middle" fill="#94A3B8" fontSize="12">No brush wear</text>
          <PartPin n={4} cx={570} cy={145} active={is(4)} onSelect={onSelectPart} />

          {/* 5 Torque & Power Calc */}
          <line x1="725" y1="220" x2="765" y2="220" stroke="#2DD4BF" strokeWidth="2.5" />
          <rect x="770" y="145" width="165" height="150" rx="10" {...boxStyle(is(5))} />
          <text x="852" y="192" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">DAQ Output</text>
          <text x="852" y="224" textAnchor="middle" fill="#F59E0B" fontSize="13" fontFamily="JetBrains Mono, monospace">T (N·m)</text>
          <text x="852" y="254" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">P = 2πNT/60</text>
          <PartPin n={5} cx={790} cy={145} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'manometer_bourdon':
      return (
        <svg viewBox="0 0 960 450" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'U-Tube Manometer, C-Type Bourdon Tube, and MEMS Pressure Sensor'}</title>
          <desc>{description || 'Comparison of hydrostatic U-tube manometer, mechanical C-type Bourdon gauge with linkage and pinion, and electronic MEMS piezoresistive bridge.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.3.2 PRESSURE TOOLS: HYDROSTATIC MANOMETER, BOURDON TUBE &amp; MEMS SENSOR
          </text>

          {/* 1 U-Tube Manometer */}
          <rect x="28" y="58" width="285" height="365" rx="12" fill="#111827" stroke="#334155" />
          <text x="170" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">U-Tube Manometer</text>
          <path d="M 110 120 V 330 A 55 55 0 0 0 220 330 V 120" fill="none" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
          <path d="M 110 250 V 330 A 55 55 0 0 0 220 330 V 175" fill="none" stroke="#38BDF8" strokeWidth="10" />
          <line x1="110" y1="250" x2="235" y2="250" stroke="#2DD4BF" strokeDasharray="4,3" />
          <line x1="220" y1="175" x2="255" y2="175" stroke="#2DD4BF" strokeDasharray="4,3" />
          <text x="255" y="218" fill="#2DD4BF" fontSize="14" fontWeight="700">Δh</text>
          <text x="170" y="405" textAnchor="middle" fill="#94A3B8" fontSize="13" fontFamily="JetBrains Mono, monospace">ΔP = ρ·g·Δh (Mechanical)</text>
          <PartPin n={1} cx={55} cy={125} active={is(1)} onSelect={onSelectPart} />

          {/* 2-4 C-Type Bourdon Tube */}
          <rect x="335" y="58" width="315" height="365" rx="12" fill="#111827" stroke="#334155" />
          <text x="492" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">C-Type Bourdon Gauge</text>
          {/* Socket */}
          <rect x="472" y="340" width="40" height="52" rx="4" fill="#475569" />
          <text x="492" y="372" textAnchor="middle" fill="#F8FAFC" fontSize="12">P_in</text>
          {/* C-Tube */}
          <path d="M 480 340 A 90 90 0 1 1 568 232" fill="none" stroke={is(2) ? '#2DD4BF' : '#F59E0B'} strokeWidth="16" strokeLinecap="round" />
          <PartPin n={2} cx={395} cy={220} active={is(2)} onSelect={onSelectPart} />
          {/* 3 Link & Sector Gear */}
          <line x1="568" y1="232" x2="525" y2="275" stroke={is(3) ? '#2DD4BF' : '#CBD5E1'} strokeWidth="4" />
          <circle cx="502" cy="242" r="18" fill={is(3) ? '#134E4A' : '#334155'} stroke="#2DD4BF" strokeWidth="2" />
          <PartPin n={3} cx={565} cy={272} active={is(3)} onSelect={onSelectPart} />
          {/* 4 Dial Pointer */}
          <line x1="502" y1="242" x2="548" y2="150" stroke={is(4) ? '#2DD4BF' : '#FB7185'} strokeWidth="4" />
          <PartPin n={4} cx={552} cy={148} active={is(4)} onSelect={onSelectPart} />
          <text x="492" y="408" textAnchor="middle" fill="#94A3B8" fontSize="13">Elliptical tube uncurls</text>

          {/* 5 Digital Piezoresistive MEMS */}
          <rect x="672" y="58" width="260" height="365" rx="12" {...boxStyle(is(5))} />
          <text x="802" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">MEMS Digital Sensor</text>
          <rect x="722" y="150" width="160" height="24" rx="4" fill="#2DD4BF" />
          <text x="802" y="135" textAnchor="middle" fill="#F59E0B" fontSize="13">Silicon Diaphragm</text>
          <rect x="722" y="174" width="32" height="70" fill="#475569" />
          <rect x="850" y="174" width="32" height="70" fill="#475569" />
          <text x="802" y="295" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">10–90% Vout / 4–20 mA</text>
          <text x="802" y="330" textAnchor="middle" fill="#E2E8F0" fontSize="12">Supports electrical</text>
          <text x="802" y="350" textAnchor="middle" fill="#E2E8F0" fontSize="12">voltage back-calc</text>
          <PartPin n={5} cx={695} cy={120} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'pitot_venturi':
      return (
        <svg viewBox="0 0 960 450" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Pitot-Static Probe and Venturi Obstruction Flow Meter'}</title>
          <desc>{description || 'Top panel shows Pitot-static probe stagnation and static pressure ports; bottom panel shows Venturi converging section, throat, diffuser, and dP transmitter.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.3.1 PITOT-STATIC TUBE &amp; VENTURI FLOW METER WITH ΔP TRANSMITTER
          </text>

          {/* Top: Pitot-Static */}
          <rect x="30" y="54" width="900" height="175" rx="12" fill="#111827" stroke="#334155" />
          <text x="52" y="82" fill="#2DD4BF" fontSize="15" fontWeight="700">A. Pitot-Static (Prandtl) Probe</text>
          {/* Flow arrows */}
          <line x1="60" y1="145" x2="145" y2="145" stroke="#38BDF8" strokeWidth="3" />
          <polygon points="150,145 138,139 138,151" fill="#38BDF8" />
          <text x="95" y="132" textAnchor="middle" fill="#38BDF8" fontSize="13">Flow v</text>

          {/* Probe body */}
          <path d="M 180 128 H 470 V 162 H 180 A 17 17 0 0 1 180 128 Z" {...boxStyle(is(1) || is(2))} />
          <circle cx="166" cy="145" r="5" fill="#F59E0B" />
          <PartPin n={1} cx={166} cy={104} active={is(1)} onSelect={onSelectPart} />
          <text x="166" y="192" textAnchor="middle" fill="#F59E0B" fontSize="12">P0 (Stagnation)</text>

          {/* Static Ring */}
          <circle cx="300" cy="128" r="4" fill="#2DD4BF" />
          <circle cx="300" cy="162" r="4" fill="#2DD4BF" />
          <PartPin n={2} cx={300} cy={104} active={is(2)} onSelect={onSelectPart} />
          <text x="300" y="192" textAnchor="middle" fill="#2DD4BF" fontSize="12">Ps (Static Ring)</text>

          <rect x="530" y="96" width="370" height="106" rx="10" {...boxStyle(is(5))} />
          <text x="715" y="132" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">ΔP Sensor → Flow Velocity</text>
          <text x="715" y="162" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontFamily="JetBrains Mono, monospace">v = √(2·(P0 − Ps)/ρ)</text>
          <text x="715" y="186" textAnchor="middle" fill="#94A3B8" fontSize="12">4–20 mA DP Transmitter → Square-Root Extractor</text>

          {/* Bottom: Venturi */}
          <rect x="30" y="246" width="900" height="184" rx="12" fill="#111827" stroke="#334155" />
          <text x="52" y="274" fill="#F59E0B" fontSize="15" fontWeight="700">B. Venturi Tube (Cd ≈ 0.98, Low Loss)</text>
          <path d="M 70 302 H 190 L 290 326 H 350 L 520 302 H 600" fill="none" stroke="#94A3B8" strokeWidth="4" />
          <path d="M 70 392 H 190 L 290 368 H 350 L 520 392 H 600" fill="none" stroke="#94A3B8" strokeWidth="4" />
          <PartPin n={3} cx={155} cy={347} active={is(3)} onSelect={onSelectPart} />
          <text x="155" y="416" textAnchor="middle" fill="#94A3B8" fontSize="12">D1, P1</text>

          <PartPin n={4} cx={320} cy={347} active={is(4)} onSelect={onSelectPart} />
          <text x="320" y="416" textAnchor="middle" fill="#2DD4BF" fontSize="12">Throat d2, P2</text>

          <rect x="645" y="294" width="255" height="110" rx="10" {...boxStyle(is(5))} />
          <text x="772" y="330" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">ΔP Transmitter (P1−P2)</text>
          <text x="772" y="360" textAnchor="middle" fill="#F59E0B" fontSize="13" fontFamily="JetBrains Mono, monospace">Q = Cd·A2·√(2ΔP/(ρ(1−β^4)))</text>
          <text x="772" y="388" textAnchor="middle" fill="#94A3B8" fontSize="12">β = d2 / D1</text>
          <PartPin n={5} cx={662} cy={294} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'piv_setup':
      return (
        <svg viewBox="0 0 960 440" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Particle Image Velocimetry (PIV) Optical Setup'}</title>
          <desc>{description || 'Double-pulsed laser sheet illuminating seeded flow particles captured by synchronized high-speed camera and cross-correlated into velocity vectors.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.3.3 PARTICLE IMAGE VELOCIMETRY (PIV) — NON-INTRUSIVE VELOCITY FIELD
          </text>

          {/* 1 Pulsed Laser */}
          <rect x="45" y="75" width="175" height="70" rx="8" {...boxStyle(is(1))} />
          <text x="132" y="108" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">Nd:YAG Laser</text>
          <text x="132" y="130" textAnchor="middle" fill="#2DD4BF" fontSize="12">Double pulse Δt</text>
          <PartPin n={1} cx={62} cy={75} active={is(1)} onSelect={onSelectPart} />

          {/* Laser Sheet */}
          <polygon points="220,110 470,175 470,285 220,110" fill="#2DD4BF" fillOpacity="0.16" stroke="#2DD4BF" strokeDasharray="4,3" />

          {/* 2 Flow & Seeding */}
          <rect x="255" y="175" width="245" height="125" rx="10" {...boxStyle(is(2))} />
          <text x="377" y="198" textAnchor="middle" fill="#94A3B8" fontSize="12">Test Section (Seeded Flow)</text>
          <circle cx="305" cy="235" r="4" fill="#2DD4BF" />
          <circle cx="350" cy="250" r="4" fill="#2DD4BF" />
          <circle cx="395" cy="222" r="4" fill="#2DD4BF" />
          <circle cx="435" cy="262" r="4" fill="#2DD4BF" />
          <PartPin n={2} cx={275} cy={175} active={is(2)} onSelect={onSelectPart} />

          {/* 3 Synchronizer */}
          <rect x="45" y="295" width="175" height="75" rx="8" {...boxStyle(is(3))} />
          <text x="132" y="330" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">Synchronizer</text>
          <text x="132" y="352" textAnchor="middle" fill="#F59E0B" fontSize="12">Timing trigger Δt</text>
          <PartPin n={3} cx={62} cy={295} active={is(3)} onSelect={onSelectPart} />
          <line x1="132" y1="145" x2="132" y2="295" stroke="#F59E0B" strokeDasharray="4,4" />

          {/* 4 High-Speed Camera */}
          <rect x="315" y="335" width="185" height="72" rx="8" {...boxStyle(is(4))} />
          <text x="407" y="368" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">CMOS Camera</text>
          <text x="407" y="390" textAnchor="middle" fill="#94A3B8" fontSize="12">Frame A &amp; Frame B</text>
          <PartPin n={4} cx={332} cy={335} active={is(4)} onSelect={onSelectPart} />
          <line x1="220" y1="355" x2="315" y2="355" stroke="#F59E0B" strokeDasharray="4,4" />

          {/* 5 Cross-Correlation Processor */}
          <line x1="500" y1="370" x2="565" y2="270" stroke="#2DD4BF" strokeWidth="2.5" />
          <rect x="570" y="95" width="355" height="290" rx="12" {...boxStyle(is(5))} />
          <text x="747" y="132" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Cross-Correlation &amp; Vector Map</text>
          <rect x="615" y="155" width="265" height="140" rx="8" fill="#0B1220" stroke="#334155" />
          <line x1="650" y1="190" x2="700" y2="180" stroke="#2DD4BF" strokeWidth="2.5" />
          <line x1="650" y1="225" x2="710" y2="220" stroke="#2DD4BF" strokeWidth="2.5" />
          <line x1="650" y1="260" x2="700" y2="265" stroke="#2DD4BF" strokeWidth="2.5" />
          <line x1="760" y1="190" x2="820" y2="185" stroke="#38BDF8" strokeWidth="2.5" />
          <line x1="760" y1="225" x2="830" y2="225" stroke="#38BDF8" strokeWidth="2.5" />
          <line x1="760" y1="260" x2="815" y2="268" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="747" y="330" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontFamily="JetBrains Mono, monospace">u = Δx / (M · Δt)</text>
          <text x="747" y="358" textAnchor="middle" fill="#F59E0B" fontSize="13">Rule: Δx ≤ 1/4 interrogation window; St &lt; 0.1</text>
          <PartPin n={5} cx={590} cy={95} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'schlieren_bos':
      return (
        <svg viewBox="0 0 960 450" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Z-Type Schlieren and Background Oriented Schlieren (BOS)'}</title>
          <desc>{description || 'Z-type Schlieren optical path using light source, parabolic mirrors, test density gradient, knife edge, and camera, plus BOS random-dot correlation setup.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.3.3 Z-TYPE SCHLIEREN OPTICS &amp; BACKGROUND ORIENTED SCHLIEREN (BOS)
          </text>

          {/* 1 Point Light Source */}
          <circle cx="95" cy="95" r="24" {...boxStyle(is(1))} />
          <text x="95" y="100" textAnchor="middle" fill="#F59E0B" fontSize="13" fontWeight="700">Source</text>
          <PartPin n={1} cx={62} cy={72} active={is(1)} onSelect={onSelectPart} />

          {/* 2 Mirror 1 */}
          <path d="M 165 200 Q 130 270 165 340" fill="none" stroke={is(2) ? '#2DD4BF' : '#38BDF8'} strokeWidth="8" />
          <text x="115" y="370" fill="#38BDF8" fontSize="13">Mirror M1</text>
          <PartPin n={2} cx={135} cy={270} active={is(2)} onSelect={onSelectPart} />

          {/* Ray Cone Source -> M1 */}
          <line x1="95" y1="118" x2="155" y2="215" stroke="#F59E0B" strokeWidth="1.8" />
          <line x1="95" y1="118" x2="155" y2="325" stroke="#F59E0B" strokeWidth="1.8" />

          {/* Collimated Beam through 3 Test Section */}
          <line x1="155" y1="215" x2="555" y2="215" stroke="#2DD4BF" strokeWidth="2" />
          <line x1="155" y1="325" x2="555" y2="325" stroke="#2DD4BF" strokeWidth="2" />
          <rect x="295" y="190" width="135" height="160" rx="8" {...boxStyle(is(3))} fillOpacity="0.4" />
          <text x="362" y="265" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700">Test Flow</text>
          <text x="362" y="288" textAnchor="middle" fill="#2DD4BF" fontSize="12">∂ρ/∂y bends rays</text>
          <PartPin n={3} cx={362} cy={186} active={is(3)} onSelect={onSelectPart} />

          {/* Mirror 2 */}
          <path d="M 550 200 Q 585 270 550 340" fill="none" stroke="#38BDF8" strokeWidth="8" />
          <text x="548" y="370" fill="#38BDF8" fontSize="13">Mirror M2</text>

          {/* Focus to 4 Knife Edge */}
          <line x1="555" y1="215" x2="660" y2="335" stroke="#2DD4BF" strokeWidth="1.8" />
          <line x1="555" y1="325" x2="660" y2="335" stroke="#2DD4BF" strokeWidth="1.8" />
          <rect x="650" y="335" width="18" height="44" fill={is(4) ? '#2DD4BF' : '#FB7185'} />
          <text x="660" y="402" textAnchor="middle" fill="#FB7185" fontSize="12">Knife Edge</text>
          <PartPin n={4} cx={676} cy={312} active={is(4)} onSelect={onSelectPart} />

          {/* 5 Camera */}
          <rect x="745" y="295" width="165" height="84" rx="10" {...boxStyle(is(5))} />
          <text x="827" y="332" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">Schlieren Camera</text>
          <text x="827" y="356" textAnchor="middle" fill="#2DD4BF" fontSize="12">ΔI/I = f·ε / a</text>
          <PartPin n={5} cx={762} cy={295} active={is(5)} onSelect={onSelectPart} />
          <line x1="668" y1="335" x2="745" y2="335" stroke="#2DD4BF" strokeWidth="2" />

          {/* BOS Inset Card */}
          <rect x="615" y="60" width="315" height="190" rx="12" fill="#111827" stroke="#475569" />
          <text x="772" y="88" textAnchor="middle" fill="#F59E0B" fontSize="15" fontWeight="700">BOS Setup (No Mirrors)</text>
          <text x="772" y="116" textAnchor="middle" fill="#E2E8F0" fontSize="13">Camera → Test Volume → Random Dot Pattern</text>
          <text x="772" y="150" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">Δy = M · Z_d · ε</text>
          <text x="772" y="182" textAnchor="middle" fill="#94A3B8" fontSize="12">Cross-correlate Ref vs Flow image</text>
          <text x="772" y="210" textAnchor="middle" fill="#94A3B8" fontSize="12">Low cost, large field of view</text>
        </svg>
      );

    case 'fluid_power':
      return (
        <svg viewBox="0 0 960 440" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'ISO Hydraulic and Pneumatic Fluid Power Circuits'}</title>
          <desc>{description || 'Hydraulic circuit with reservoir, pump, relief valve, 4/3 DCV, and actuator cylinder alongside pneumatic compressor and FRL unit.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.3.4 HYDRAULIC &amp; PNEUMATIC CIRCUITS (ISO SYMBOLS + P / Q SENSING)
          </text>

          {/* Left: Hydraulic */}
          <rect x="28" y="54" width="560" height="360" rx="12" fill="#111827" stroke="#334155" />
          <text x="50" y="82" fill="#2DD4BF" fontSize="15" fontWeight="700">Hydraulic Power Circuit (Incompressible Oil)</text>

          {/* 1 Reservoir & Filter */}
          <path d="M 70 340 V 375 H 150 V 340" fill="none" stroke={is(1) ? '#2DD4BF' : '#94A3B8'} strokeWidth="3" />
          <text x="110" y="398" textAnchor="middle" fill="#94A3B8" fontSize="12">Tank + Filter</text>
          <PartPin n={1} cx={70} cy={340} active={is(1)} onSelect={onSelectPart} />

          {/* 2 Pump */}
          <circle cx="110" cy="270" r="24" {...boxStyle(is(2))} />
          <polygon points="110,250 100,266 120,266" fill="#2DD4BF" />
          <line x1="110" y1="294" x2="110" y2="365" stroke="#2DD4BF" strokeWidth="2.5" />
          <PartPin n={2} cx={72} cy={270} active={is(2)} onSelect={onSelectPart} />

          {/* 3 Relief Valve + Pressure Sensor */}
          <rect x="195" y="242" width="90" height="52" rx="6" {...boxStyle(is(3))} />
          <text x="240" y="272" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="700">Relief + P/Q</text>
          <line x1="110" y1="246" x2="110" y2="215" stroke="#2DD4BF" strokeWidth="2.5" />
          <line x1="110" y1="215" x2="240" y2="215" stroke="#2DD4BF" strokeWidth="2.5" />
          <line x1="240" y1="215" x2="240" y2="242" stroke="#F59E0B" strokeWidth="2" />
          <PartPin n={3} cx={240} cy={225} active={is(3)} onSelect={onSelectPart} />

          {/* 4 4/3 DCV */}
          <rect x="295" y="155" width="120" height="60" rx="6" {...boxStyle(is(4))} />
          <text x="355" y="190" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700">4/3 DCV</text>
          <line x1="240" y1="215" x2="295" y2="215" stroke="#2DD4BF" strokeWidth="2.5" />
          <PartPin n={4} cx={355} cy={145} active={is(4)} onSelect={onSelectPart} />

          {/* 5 Hydraulic Cylinder */}
          <rect x="440" y="110" width="120" height="58" rx="6" {...boxStyle(is(5))} />
          <line x1="560" y1="139" x2="585" y2="139" stroke="#F59E0B" strokeWidth="6" />
          <text x="500" y="144" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontWeight="700">Cylinder F2</text>
          <line x1="415" y1="175" x2="440" y2="150" stroke="#2DD4BF" strokeWidth="2.5" />
          <PartPin n={5} cx={445} cy={104} active={is(5)} onSelect={onSelectPart} />

          {/* Right: Pneumatic */}
          <rect x="608" y="54" width="324" height="360" rx="12" fill="#111827" stroke="#334155" />
          <text x="770" y="82" textAnchor="middle" fill="#F59E0B" fontSize="15" fontWeight="700">Pneumatic Circuit (Air)</text>
          <rect x="650" y="115" width="240" height="55" rx="8" fill="#1E293B" stroke="#475569" />
          <text x="770" y="147" textAnchor="middle" fill="#F8FAFC" fontSize="14">1. Compressor + Receiver</text>
          <rect x="650" y="190" width="240" height="55" rx="8" fill="#1E293B" stroke="#2DD4BF" />
          <text x="770" y="222" textAnchor="middle" fill="#2DD4BF" fontSize="14">2. FRL (Filter-Regulator-Lub.)</text>
          <rect x="650" y="265" width="240" height="55" rx="8" fill="#1E293B" stroke="#475569" />
          <text x="770" y="297" textAnchor="middle" fill="#F8FAFC" fontSize="14">3. DCV → Exhaust to Atm</text>
          <text x="770" y="365" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">F2 = F1·(A2/A1) · P = p·Q</text>
          <text x="770" y="390" textAnchor="middle" fill="#94A3B8" fontSize="12">Clean, fast; compressible air</text>
        </svg>
      );

    case 'thermal_sensors':
      return (
        <svg viewBox="0 0 960 450" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'RTD 3-Wire Lead Compensation and Thermocouple CJC'}</title>
          <desc>{description || 'Comparison of Pt100 RTD 2-wire vs 3-wire and 4-wire bridge compensation alongside Thermocouple Seebeck circuit with isothermal cold junction compensation.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.4 THERMAL SENSORS: RTD LEAD COMPENSATION &amp; THERMOCOUPLE CJC
          </text>

          {/* Left: RTD 3-wire */}
          <rect x="28" y="56" width="440" height="365" rx="12" fill="#111827" stroke="#334155" />
          <text x="50" y="84" fill="#2DD4BF" fontSize="15" fontWeight="700">A. Pt100 RTD (3-Wire Lead Cancellation)</text>

          {/* 1 Platinum element */}
          <rect x="65" y="135" width="110" height="75" rx="8" {...boxStyle(is(1))} />
          <text x="120" y="170" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">Pt100</text>
          <text x="120" y="192" textAnchor="middle" fill="#2DD4BF" fontSize="12">100 Ω @ 0°C</text>
          <PartPin n={1} cx={82} cy={135} active={is(1)} onSelect={onSelectPart} />

          {/* 2 Three Matched Lead Wires */}
          <line x1="175" y1="148" x2="310" y2="148" stroke={is(2) ? '#2DD4BF' : '#F59E0B'} strokeWidth="3" />
          <line x1="175" y1="172" x2="310" y2="172" stroke={is(2) ? '#2DD4BF' : '#F59E0B'} strokeWidth="3" />
          <line x1="175" y1="196" x2="310" y2="196" stroke={is(2) ? '#2DD4BF' : '#38BDF8'} strokeWidth="3" />
          <text x="242" y="138" textAnchor="middle" fill="#F59E0B" fontSize="12">RL1 = RL2 = RL3</text>
          <PartPin n={2} cx={242} cy={172} active={is(2)} onSelect={onSelectPart} />

          <rect x="315" y="125" width="130" height="95" rx="8" {...boxStyle(is(3))} />
          <text x="380" y="165" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700">Bridge + ADC</text>
          <text x="380" y="190" textAnchor="middle" fill="#2DD4BF" fontSize="12">RL cancels out</text>
          <PartPin n={3} cx={335} cy={125} active={is(3)} onSelect={onSelectPart} />

          <rect x="52" y="255" width="392" height="140" rx="8" fill="#0B1220" stroke="#334155" />
          <text x="72" y="286" fill="#F8FAFC" fontSize="13" fontWeight="700">2-Wire vs 3-Wire vs 4-Wire:</text>
          <text x="72" y="314" fill="#FB7185" fontSize="12">• 2-Wire: Measures Rt + 2·RL (cable error!)</text>
          <text x="72" y="340" fill="#2DD4BF" fontSize="12">• 3-Wire: Opposite arms cancel RL1 − RL2 = 0</text>
          <text x="72" y="366" fill="#38BDF8" fontSize="12">• 4-Wire: Kelvin sense, zero lead current error</text>

          {/* Right: Thermocouple CJC */}
          <rect x="492" y="56" width="440" height="365" rx="12" fill="#111827" stroke="#334155" />
          <text x="514" y="84" fill="#F59E0B" fontSize="15" fontWeight="700">B. Thermocouple Seebeck Loop + CJC</text>

          {/* 4 Hot Junction */}
          <circle cx="565" cy="180" r="22" {...boxStyle(is(4))} />
          <text x="565" y="185" textAnchor="middle" fill="#FB7185" fontSize="13" fontWeight="700">Thot</text>
          <PartPin n={4} cx={542} cy={154} active={is(4)} onSelect={onSelectPart} />

          <line x1="585" y1="168" x2="730" y2="145" stroke="#F59E0B" strokeWidth="3.5" />
          <line x1="585" y1="192" x2="730" y2="215" stroke="#38BDF8" strokeWidth="3.5" />
          <text x="655" y="142" fill="#F59E0B" fontSize="12">Metal A (+)</text>
          <text x="655" y="222" fill="#38BDF8" fontSize="12">Metal B (−)</text>

          {/* 5 Isothermal CJC Block */}
          <rect x="730" y="122" width="170" height="125" rx="10" {...boxStyle(is(5))} />
          <text x="815" y="158" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700">Isothermal CJC</text>
          <text x="815" y="184" textAnchor="middle" fill="#2DD4BF" fontSize="13">Measures T_ref</text>
          <text x="815" y="210" textAnchor="middle" fill="#F59E0B" fontSize="12">Adds E_cj(T_ref)</text>
          <PartPin n={5} cx={748} cy={122} active={is(5)} onSelect={onSelectPart} />

          <rect x="516" y="275" width="392" height="120" rx="8" fill="#0B1220" stroke="#334155" />
          <text x="536" y="308" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">E_total = V_meas / G + E_cj(T_ref)</text>
          <text x="536" y="338" fill="#F8FAFC" fontSize="13" fontFamily="JetBrains Mono, monospace">T_hot ≈ (V_meas / G) / S + T_ref</text>
          <text x="536" y="368" fill="#94A3B8" fontSize="12">Type K ≈ 41 μV/°C · Self-generating (active)</text>
        </svg>
      );

    case 'pyrometer_ir':
      return (
        <svg viewBox="0 0 960 440" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Infrared Radiation Pyrometer and Optical Filament Matching'}</title>
          <desc>{description || 'Non-contact IR pyrometer collecting target thermal radiation through lens and bandpass filter onto a thermopile detector with emissivity correction.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.5 INFRARED RADIATION PYROMETER &amp; EMISSIVITY CORRECTION
          </text>

          {/* 1 Hot Target */}
          <rect x="45" y="135" width="120" height="150" rx="10" {...boxStyle(is(1))} />
          <text x="105" y="195" textAnchor="middle" fill="#FB7185" fontSize="16" fontWeight="700">Target</text>
          <text x="105" y="220" textAnchor="middle" fill="#F59E0B" fontSize="13">T_obj, ε</text>
          <PartPin n={1} cx={65} cy={135} active={is(1)} onSelect={onSelectPart} />

          {/* IR Rays */}
          <line x1="165" y1="165" x2="295" y2="145" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="6,4" />
          <line x1="165" y1="210" x2="295" y2="210" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="6,4" />
          <line x1="165" y1="255" x2="295" y2="275" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="6,4" />

          {/* 2 IR Lens */}
          <ellipse cx="305" cy="210" rx="18" ry="88" fill={is(2) ? '#2DD4BF' : '#38BDF8'} fillOpacity="0.35" stroke="#2DD4BF" strokeWidth="2.5" />
          <text x="305" y="328" textAnchor="middle" fill="#38BDF8" fontSize="13">IR Lens (D:S)</text>
          <PartPin n={2} cx={305} cy={118} active={is(2)} onSelect={onSelectPart} />

          {/* Focus rays */}
          <line x1="320" y1="145" x2="465" y2="210" stroke="#F59E0B" strokeWidth="2" />
          <line x1="320" y1="275" x2="465" y2="210" stroke="#F59E0B" strokeWidth="2" />

          {/* 3 Bandpass Filter (8-14 um) */}
          <rect x="400" y="145" width="16" height="130" rx="3" fill={is(3) ? '#2DD4BF' : '#F59E0B'} />
          <text x="408" y="304" textAnchor="middle" fill="#F59E0B" fontSize="12">8–14 μm Filter</text>
          <PartPin n={3} cx={408} cy={132} active={is(3)} onSelect={onSelectPart} />

          {/* 4 Thermopile Detector */}
          <rect x="465" y="160" width="140" height="100" rx="10" {...boxStyle(is(4))} />
          <text x="535" y="202" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">Thermopile</text>
          <text x="535" y="228" textAnchor="middle" fill="#2DD4BF" fontSize="12">V = k·ε(T^4−Ta^4)</text>
          <PartPin n={4} cx={482} cy={160} active={is(4)} onSelect={onSelectPart} />

          {/* 5 Amp + Emissivity Dial + Display */}
          <line x1="605" y1="210" x2="665" y2="210" stroke="#2DD4BF" strokeWidth="2.5" />
          <polygon points="668,210 656,203 656,217" fill="#2DD4BF" />
          <rect x="672" y="125" width="255" height="175" rx="12" {...boxStyle(is(5))} />
          <text x="800" y="165" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Emissivity &amp; T^1/4 Solver</text>
          <text x="800" y="200" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontFamily="JetBrains Mono, monospace">T = (V/(kε) + Ta^4)^(1/4)</text>
          <text x="800" y="236" textAnchor="middle" fill="#F59E0B" fontSize="13">Wrong ε → huge error!</text>
          <text x="800" y="266" textAnchor="middle" fill="#94A3B8" fontSize="12">Two-color ratio bypasses ε</text>
          <PartPin n={5} cx={692} cy={125} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );

    case 'distance_speed':
      return (
        <svg viewBox="0 0 960 440" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Ultrasonic Time-of-Flight, Radar, and Laser Triangulation'}</title>
          <desc>{description || 'Time-of-flight ultrasonic pulse-echo distance sensor with ambient temperature correction, alongside laser triangulation geometry and optical encoder.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.6 DISTANCE &amp; SPEED SENSORS: ULTRASONIC TOF, RADAR &amp; LASER TRIANGULATION
          </text>

          {/* Left: Ultrasonic ToF */}
          <rect x="28" y="56" width="445" height="358" rx="12" fill="#111827" stroke="#334155" />
          <text x="50" y="84" fill="#2DD4BF" fontSize="15" fontWeight="700">A. Ultrasonic Pulse-Echo (d = c·t / 2)</text>

          <rect x="60" y="130" width="90" height="110" rx="8" {...boxStyle(is(1))} />
          <text x="105" y="180" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700">Piezo</text>
          <text x="105" y="202" textAnchor="middle" fill="#2DD4BF" fontSize="12">40 kHz Tx/Rx</text>
          <PartPin n={1} cx={78} cy={130} active={is(1)} onSelect={onSelectPart} />

          {/* Sound waves */}
          <path d="M 175 155 Q 195 185 175 215" fill="none" stroke="#2DD4BF" strokeWidth="3" />
          <path d="M 215 142 Q 240 185 215 228" fill="none" stroke="#2DD4BF" strokeWidth="3" />
          <path d="M 255 130 Q 285 185 255 240" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="4,4" />
          <PartPin n={2} cx={230} cy={112} active={is(2)} onSelect={onSelectPart} />

          {/* Target */}
          <rect x="375" y="120" width="28" height="140" rx="4" {...boxStyle(is(3))} />
          <text x="389" y="285" textAnchor="middle" fill="#F59E0B" fontSize="13">Target</text>
          <PartPin n={3} cx={389} cy={116} active={is(3)} onSelect={onSelectPart} />

          <text x="245" y="325" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontFamily="JetBrains Mono, monospace">
            c = 331.3·√(1 + T/273.15) m/s
          </text>
          <text x="245" y="355" textAnchor="middle" fill="#F59E0B" fontSize="12">
            Blind zone near face · Needs T comp
          </text>

          {/* Right: Laser Triangulation & Encoder */}
          <rect x="492" y="56" width="440" height="358" rx="12" fill="#111827" stroke="#334155" />
          <text x="514" y="84" fill="#F59E0B" fontSize="15" fontWeight="700">B. Laser Triangulation (d = f·b / x)</text>

          <rect x="520" y="122" width="110" height="48" rx="6" {...boxStyle(is(4))} />
          <text x="575" y="151" textAnchor="middle" fill="#FB7185" fontSize="13" fontWeight="700">Laser Diode</text>
          <PartPin n={4} cx={538} cy={122} active={is(4)} onSelect={onSelectPart} />

          <rect x="520" y="220" width="110" height="58" rx="6" {...boxStyle(is(5))} />
          <text x="575" y="246" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="700">CMOS Array</text>
          <text x="575" y="266" textAnchor="middle" fill="#2DD4BF" fontSize="12">Spot offset x</text>
          <PartPin n={5} cx={538} cy={220} active={is(5)} onSelect={onSelectPart} />

          <line x1="630" y1="146" x2="860" y2="146" stroke="#FB7185" strokeWidth="2.5" />
          <line x1="860" y1="146" x2="630" y2="249" stroke="#2DD4BF" strokeWidth="2.5" />
          <rect x="858" y="110" width="22" height="150" fill="#475569" />
          <text x="870" y="280" textAnchor="middle" fill="#94A3B8" fontSize="12">Surface</text>

          <rect x="516" y="305" width="392" height="90" rx="8" fill="#0B1220" stroke="#334155" />
          <text x="712" y="335" textAnchor="middle" fill="#2DD4BF" fontSize="13" fontFamily="JetBrains Mono, monospace">FMCW Radar: R = c·fb·T/(2B)</text>
          <text x="712" y="365" textAnchor="middle" fill="#F59E0B" fontSize="13" fontFamily="JetBrains Mono, monospace">Encoder Speed: N = 60·f / PPR</text>
        </svg>
      );

    case 'piezo_accelerometer':
    default:
      return (
        <svg viewBox="0 0 960 450" className="w-full h-auto rounded-xl bg-[#0B1220] border border-slate-700/80">
          <title>{title || 'Piezoelectric Seismic Accelerometer Cross-Section'}</title>
          <desc>{description || 'Cross-section of compression piezoelectric accelerometer with mounting base, preload stud, quartz crystal, seismic mass, and IEPE charge-to-voltage amplifier.'}</desc>
          <text x="28" y="34" fill="#94A3B8" fontSize="14" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            3.7 PIEZOELECTRIC SEISMIC ACCELEROMETER CROSS-SECTION &amp; IEPE CONDITIONING
          </text>

          {/* Outer Housing */}
          <rect x="90" y="88" width="350" height="275" rx="14" fill="#111827" stroke="#64748B" strokeWidth="3" />

          {/* 1 Mounting Base */}
          <rect x="115" y="300" width="300" height="45" rx="6" {...boxStyle(is(1))} />
          <text x="265" y="328" textAnchor="middle" fill="#F8FAFC" fontSize="15" fontWeight="700">1. Vibrating Base y(t)</text>
          <PartPin n={1} cx={125} cy={322} active={is(1)} onSelect={onSelectPart} />

          {/* 2 Preload Stud */}
          <rect x="253" y="135" width="24" height="165" fill={is(2) ? '#2DD4BF' : '#94A3B8'} />
          <PartPin n={2} cx={265} cy={125} active={is(2)} onSelect={onSelectPart} />

          {/* 3 Piezo Crystal */}
          <rect x="155" y="232" width="220" height="52" rx="5" fill={is(3) ? '#2DD4BF' : '#F59E0B'} fillOpacity="0.85" />
          <text x="265" y="264" textAnchor="middle" fill="#0B1220" fontSize="15" fontWeight="700">Piezoelectric Crystal (d33)</text>
          <PartPin n={3} cx={155} cy={258} active={is(3)} onSelect={onSelectPart} />

          {/* 4 Seismic Mass */}
          <rect x="145" y="150" width="240" height="70" rx="8" {...boxStyle(is(4))} />
          <text x="265" y="191" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="700">Seismic Mass m</text>
          <PartPin n={4} cx={145} cy={175} active={is(4)} onSelect={onSelectPart} />

          {/* Vibration Arrow */}
          <line x1="265" y1="408" x2="265" y2="355" stroke="#FB7185" strokeWidth="3.5" />
          <polygon points="265,348 257,362 273,362" fill="#FB7185" />
          <text x="335" y="396" fill="#FB7185" fontSize="14" fontWeight="700">a(t) input</text>

          {/* 5 IEPE Amp + ADC + FFT */}
          <line x1="440" y1="225" x2="520" y2="225" stroke="#2DD4BF" strokeWidth="2.5" />
          <polygon points="525,225 513,218 513,232" fill="#2DD4BF" />
          <rect x="530" y="105" width="395" height="245" rx="12" {...boxStyle(is(5))} />
          <text x="727" y="146" textAnchor="middle" fill="#F8FAFC" fontSize="17" fontWeight="700">IEPE / ICP Amplifier → ADC → FFT</text>
          <text x="727" y="182" textAnchor="middle" fill="#2DD4BF" fontSize="14" fontFamily="JetBrains Mono, monospace">a = V_out / S (mV/g) → 9.81·g</text>
          <text x="727" y="216" textAnchor="middle" fill="#F59E0B" fontSize="14" fontFamily="JetBrains Mono, monospace">v = a/ω · x = a/ω^2</text>
          <text x="727" y="255" textAnchor="middle" fill="#E2E8F0" fontSize="13">Flat band: f &lt; 0.2·f_n (ωn = √(k/m))</text>
          <text x="727" y="285" textAnchor="middle" fill="#94A3B8" fontSize="13">Nyquist: fs &gt; 2·fmax · Δf = fs / N</text>
          <text x="727" y="315" textAnchor="middle" fill="#FB7185" fontSize="12">Cannot measure static 0 Hz DC</text>
          <PartPin n={5} cx={550} cy={105} active={is(5)} onSelect={onSelectPart} />
        </svg>
      );
  }
};
