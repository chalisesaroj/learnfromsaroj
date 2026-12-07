export interface SyllabusTopicItem {
  code: string;
  title: string;
  subtopics?: { code: string; title: string }[];
}

export interface OfficialUnitSyllabus {
  unitNumber: string;
  title: string;
  hours: string;
  chapterId?: 'unit1' | 'unit2' | 'unit3' | 'unit4' | 'unit5';
  specificObjectives: string[];
  topics: SyllabusTopicItem[];
}

export interface SyllabusTutorialItem {
  sn: number;
  title: string;
  chapterId?: 'unit2' | 'unit3' | 'unit4' | 'unit5';
}

export interface SyllabusPracticalItem {
  sn: number;
  title: string;
}

export const OFFICIAL_MEC232_SYLLABUS = {
  university: 'Pokhara University',
  faculty: 'Faculty of Science and Technology',
  courseCode: 'MEC 232',
  credits: '3 Credits',
  courseTitle: 'Instrumentation and Measurement',
  creditStructure: '3-1-1',
  natureOfCourse: 'Theory & Practical',
  level: 'Bachelor',
  program: 'BE Mechanical',
  fullMarks: 100,
  passMarks: 45,
  totalLectures: '45 hours',
  courseDescription:
    'The objective of this course is to introduce students to condition and fault monitoring techniques, non-destructive techniques, and the methods for instrumentation and sensing in the industry and research. Students will learn about the principle and application of intrusive and non-intrusive techniques and will gain first-hand experience in the development and application of sensors that are important in aerospace engineering.',
  generalObjectives: [
    'Understand basic measurement methods, calibration, and error analysis.',
    'Apply digital signal processing techniques for data analysis.',
    'Use strain gauges and related circuits effectively.',
    'Measure physical quantities using various sensors and transducers.',
    'Analyze the dynamic response of systems using mathematical models.',
    'Explore smart sensors, MEMS, and image processing techniques.'
  ],
  methodsOfInstruction: 'Lecture, Tutorial, Discussion, Readings and Practical works',
  units: [
    {
      unitNumber: 'Unit I',
      title: 'Fundamentals of Measurement Systems',
      hours: '6 hrs',
      chapterId: 'unit1',
      specificObjectives: [
        'Describe various methods of measurement and differentiate between analog and digital instruments.',
        'Explain data acquisition techniques and calibration processes.',
        'Identify and evaluate sources of measurement error and uncertainty.',
        'Compare intrusive and non-intrusive measurement techniques.',
        'Familiarize with safety principles during instrumentation and measurement activities.'
      ],
      topics: [
        { code: '1.1', title: 'Methods of measurements' },
        { code: '1.2', title: 'Analog Vs. digital instruments' },
        { code: '1.3', title: 'Data acquisition: methods, devices and features' },
        { code: '1.4', title: 'Calibration concepts and techniques' },
        { code: '1.5', title: 'Measurement uncertainties, errors, and signal to noise ratio' },
        { code: '1.6', title: 'Intrusive and non-intrusive techniques' },
        { code: '1.7', title: 'Safety considerations during measurement and instrumentation' }
      ]
    },
    {
      unitNumber: 'Unit II',
      title: 'Digital Signal Processing',
      hours: '10 hrs',
      chapterId: 'unit2',
      specificObjectives: [
        'Familiarize with common types of signals.',
        'Acquire and characterize digital signals for measurement systems.',
        'Apply signal conditioning methods to prepare signals for processing.',
        'Utilize signal processing techniques including Fourier and inverse transforms.',
        'Present and interpret processed data accurately.'
      ],
      topics: [
        { code: '2.1', title: 'Types of signals' },
        { code: '2.2', title: 'Acquisition and properties of digital signals' },
        { code: '2.3', title: 'Signal conditioning' },
        { code: '2.4', title: 'Signal processing techniques' },
        { code: '2.5', title: 'Fourier transform' },
        { code: '2.6', title: 'Discrete Fourier transform' },
        { code: '2.7', title: 'Fast Fourier transform' },
        { code: '2.8', title: 'Inverse Fourier transform' },
        { code: '2.9', title: 'Processing and presentation of data' }
      ]
    },
    {
      unitNumber: 'Unit III',
      title: 'Strain gauges',
      hours: '6 hrs',
      chapterId: 'unit3',
      specificObjectives: [
        'Understand the concept and significance of gauge factor.',
        'Differentiate between bonded and unbonded strain gauges.',
        'Learn various circuit configurations used with strain gauges: ballast, bridge (quarter, half, full), and constant current circuits.',
        'Understand temperature compensation techniques including adjacent arm balancing and self-temperature compensation.'
      ],
      topics: [
        { code: '3.1', title: 'Gauge factor' },
        { code: '3.2', title: 'Bonded and unbonded strain gauges' },
        {
          code: '3.3',
          title: 'Related circuit configurations',
          subtopics: [
            { code: '3.3.1', title: 'Ballast circuit' },
            { code: '3.3.2', title: 'Bridge circuits (quarter, half and full bridge)' },
            { code: '3.3.3', title: 'Constant current circuit' },
            { code: '3.3.4', title: 'Temperature compensation techniques' }
          ]
        },
        {
          code: '3.4',
          title: 'Temperature compensation techniques',
          subtopics: [
            { code: '3.4.1', title: 'Adjacent arm balancing' },
            { code: '3.4.2', title: 'Self-temperature compensation' }
          ]
        }
      ]
    },
    {
      unitNumber: 'Unit IV',
      title: 'Measurement systems',
      hours: '10 hrs',
      chapterId: 'unit4',
      specificObjectives: [
        'Identify the principles and types of sensors and transducers for various physical quantities.',
        'Measure force, torque, and moment using appropriate load cells and strain gauges.',
        'Apply pressure and flow measurement tools like manometers, pitot tubes, and flow meters.',
        'Employ visualization techniques like PIV and Schlieren imaging.',
        'Utilize thermal and vibration sensors for specific applications.'
      ],
      topics: [
        { code: '3.1', title: 'Sensors and transducers' },
        {
          code: '3.2',
          title: 'Force, Moment and Torque Measurement',
          subtopics: [
            { code: '3.2.1', title: 'Load cells, their types and data acquisition examples' },
            { code: '3.2.2', title: 'Strain gauge, their construction and application' },
            { code: '3.2.3', title: 'Multi-axis measurement for combined force and moment measurements' },
            { code: '3.2.4', title: 'Torque measurement systems: strain gauge and torque meters' }
          ]
        },
        {
          code: '3.3',
          title: 'Flow measurement',
          subtopics: [
            { code: '3.3.1', title: 'Flow meter and pitot probes' },
            { code: '3.3.2', title: 'Pressure gauge/sensors: Manometer, Bourdon tube, digital sensors, etc.' },
            { code: '3.3.3', title: 'Flow visualization: PIV, Schlieren imaging, and BOS' },
            { code: '3.3.4', title: 'Hydraulic and pneumatic systems' }
          ]
        },
        { code: '3.4', title: 'Thermal measurement: thermometer, thermocouple and optical techniques' },
        { code: '3.5', title: 'Pyrometry and infrared measurements' },
        { code: '3.6', title: 'Distance and speed sensors: ultrasound, radar, and laser sensors' },
        { code: '3.7', title: 'Vibration measurement: vibration sensors and accelerometer' }
      ]
    },
    {
      unitNumber: 'Unit V',
      title: 'Response of Measurement System',
      hours: '8 hrs',
      chapterId: 'unit5',
      specificObjectives: [
        'Understand the static characteristics of measurement systems.',
        'Analyze amplitude, frequency, phase behavior, rise time, and time delay.',
        'Learn mathematical modeling of measurement systems: zero-order, first-order, and second-order.',
        'Study the response characteristics of zero-order systems.',
        'Analyze first-order system behavior, time constant, and responses to different inputs.',
        'Explore second-order systems, focusing on natural frequency, damping ratio, and various input responses.',
        'Identify real-world examples of zero, first, and second-order systems.'
      ],
      topics: [
        { code: '4.1', title: 'Static characteristics of Measurement System' },
        { code: '4.2', title: 'Amplitude Characteristics, Frequency and Phase Behavior, Rise Time, and Time Delay' },
        { code: '4.3', title: 'Mathematical Representation of Measurement Systems: Zero-Order, First-Order, and Second-Order Models' },
        { code: '4.4', title: 'Zero-Order System: Properties and Response Characteristics' },
        { code: '4.5', title: 'First-Order System: Behavior and Analysis – Time Constant; Response to Step, Ramp, and Sinusoidal Inputs' },
        { code: '4.6', title: 'Second-Order System: Key Parameters – Natural Frequency and Damping Ratio; Response to Step, Ramp, and Sinusoidal Inputs' },
        { code: '4.7', title: 'Real-World Examples Representing Zero, First, and Second-Order Systems' }
      ]
    },
    {
      unitNumber: 'Unit VI',
      title: 'Smart systems',
      hours: '5 hrs',
      specificObjectives: [
        'Explain the working of image sensors and the fundamentals of image processing.',
        'Analyze data synchronization and processing from multiple sources.',
        'Understand the architecture and function of MEMS and intelligent sensors.'
      ],
      topics: [
        {
          code: '5.1',
          title: 'Image sensor',
          subtopics: [
            { code: '5.1.1', title: 'Imaging systems and image processing' },
            { code: '5.1.2', title: 'Computer Vision' },
            { code: '5.1.3', title: 'Synchronizing, processing and correlating data from multiple sources' }
          ]
        },
        { code: '5.2', title: 'Micro-electromechanical systems (MEMS)' },
        { code: '5.3', title: 'Smart and Intelligent Sensors' }
      ]
    }
  ] as OfficialUnitSyllabus[],
  tutorials: [
    { sn: 1, title: 'Fourier transform, FFT analysis on arbitrary signals', chapterId: 'unit2' },
    { sn: 2, title: 'Response of zero, first and second order systems', chapterId: 'unit5' },
    { sn: 3, title: 'Strain gauge; Wheatstone bridge circuit', chapterId: 'unit3' },
    { sn: 4, title: 'Sensors and transducers', chapterId: 'unit4' }
  ] as SyllabusTutorialItem[],
  practicals: [
    {
      sn: 1,
      title: 'Fourier Analysis of Signals [The instructor can use any of Matlab, Maple for this practical as per their convenience]'
    },
    { sn: 2, title: 'Dynamic response of measurement systems [Zero order and, First order systems]' },
    { sn: 3, title: 'Practical on Variable reluctance transducers' },
    { sn: 4, title: 'Practical on Strain Gage' },
    { sn: 5, title: 'Experiment on Fluid Flow Measurement and power measurement' }
  ] as SyllabusPracticalItem[],
  evaluation: {
    intro:
      'In addition to the formal exam(s), the internal evaluation of a student may consist of quizzes, assignments, lab reports, projects, class participation, etc. The tabular presentation of the internal evaluation is as follows.',
    theoryTotal: 30,
    theoryBreakdown: [
      { component: 'Attendance', weight: '15%' },
      { component: 'Class Assessments', weight: '20%' },
      { component: 'Class Participation', weight: '5%' },
      { component: 'Internal Assessment', weight: '60%' }
    ],
    practicalTotal: 20,
    practicalBreakdown: [
      { component: 'Report submission', weight: '20%' },
      { component: 'Practical Examination', weight: '60%' },
      { component: 'Viva', weight: '20%' }
    ],
    totalInternal: 50,
    externalExam: 'Semester-End examination',
    totalExternal: 50,
    fullMarks: '50 + 50 = 100',
    studentsResponsibilities:
      'Each student must secure at least 45% marks separately in internal assessment and practical evaluation with 80% attendance in the class in order to appear in the Semester End Examination. Failing to get such score will be given NOT QUALIFIED (NQ) to appear the Semester-End Examinations. Students are advised to attend all the classes, formal exam, test, etc. and complete all the assignments within the specified time period. Students are required to complete all the requirements defined for the completion of the course.'
  },
  prescribedTextbooks: [
    'Webster, J. G., & Eren, H. (2018). Measurement, instrumentation, and sensors handbook: Two-volume set. CRC Press.',
    'Beck, T. G., Buck, N. L., & Marangoni, R. D. (1982). Mechanical measurements. Addison-Wesley Publishing Company.'
  ],
  referenceBooks: [
    'Northrop, R. B. (2018). Introduction to instrumentation and measurements (4th ed.). CRC Press.',
    'Bolton, W. (1998). Measurement and instrumentation system. Butterworth-Heinemann.',
    'Doebelin, E. O., & Manik, D. N. (2007). Measurement systems: application and design. India.',
    'Silva, C. W. (2015). Sensors and actuators: Engineering system instrumentation. CRC Press.'
  ]
};
