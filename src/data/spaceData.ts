import {
  DocumentaryItem,
  EnquiryTrack,
  Monograph,
  PodcastEpisode,
  QuizQuestion,
  SpaceSpecimen,
} from '../types/space';

export const IMAGES = {
  mars: '/src/assets/images/specimen_mars_1797307483487.jpg',
  blackHole: '/src/assets/images/specimen_black_hole_1797307483230.jpg',
  exoplanet: '/src/assets/images/specimen_exoplanet_1797307485377.jpg',
  andromeda: '/src/assets/images/galaxy_andromeda_1797307483436.jpg',
  astronaut: '/src/assets/images/astronaut_commander_1797307484391.jpg',
  saturnV: '/src/assets/images/mission_apollo_launch_1797307485581.jpg',
} as const;

export const SPECIMENS: SpaceSpecimen[] = [
  {
    id: 'mars-jezero',
    code: 'SPECIMEN SOL-1340 · MARS',
    category: 'Planetary Science',
    classification: 'TERRESTRIAL PLANET · FOURTH FROM SUN',
    title: 'Mars & Jezero Crater',
    shortTitle: 'Mars & Jezero',
    summary:
      'An ancient 45-kilometer lacustrine impact basin where rivers once carved clay-rich deltas—now the primary astrobiology and sample-return site for NASA Perseverance.',
    image: IMAGES.mars,
    imageAlt: 'Mars Jezero Crater orbital survey',
    keyMetricLabel: 'HELIOCENTRIC DISTANCE',
    keyMetricValue: '1.52 AU',
    telemetry: [
      { label: 'HELIOCENTRIC DISTANCE', value: '1.52 AU', accent: 'primary' },
      { label: 'SURFACE GRAVITY', value: '3.72 m/s²', accent: 'default' },
      { label: 'ORBITAL PERIOD', value: '687 Days', accent: 'default' },
      { label: 'MEAN TEMPERATURE', value: '-63 °C', accent: 'secondary' },
    ],
    missionLogs: [
      {
        title: 'Perseverance Rover',
        statusTag: 'ACTIVE · SOL 1,340',
        accent: 'primary',
        summary:
          'Caching 24+ core rock samples from the Neretva Vallis ancient river channel for future Mars Sample Return.',
      },
      {
        title: 'MOXIE Oxygen Experiment',
        statusTag: 'COMPLETED · 122G O2',
        accent: 'secondary',
        summary:
          'Validated in-situ conversion of Martian CO2 into breathable oxygen and propellant oxidizer.',
      },
    ],
    relatedMonographIndex: 2,
    monographButtonLabel: 'Read Mars Monograph',
    enquiryHeading: 'Need Mars Imagery or Educator Briefs?',
    enquiryPromptContext:
      'Requesting Jezero Crater orbital survey datasets, 3D terrain references, and Mars exploration curriculum materials.',
  },
  {
    id: 'sagittarius-a',
    code: 'SPECIMEN SGR-A* · GALACTIC CENTER',
    category: 'Astrophysics',
    classification: 'SUPERMASSIVE BLACK HOLE · MILKY WAY CORE',
    title: 'Sagittarius A* Event Horizon',
    shortTitle: 'Sagittarius A*',
    summary:
      'Our galaxy’s central gravitational anchor, imaged via Earth-sized VLBI interferometry to reveal coherent magnetic plasma fields orbiting at relativistic velocities.',
    image: IMAGES.blackHole,
    imageAlt: 'Supermassive black hole accretion disk and photon ring',
    keyMetricLabel: 'MASS SCALE',
    keyMetricValue: '4.15M M☉',
    telemetry: [
      { label: 'SOLAR MASS EQUIVALENT', value: '4.15M M☉', accent: 'primary' },
      { label: 'DISTANCE FROM EARTH', value: '26,670 ly', accent: 'default' },
      { label: 'SHADOW DIAMETER', value: '51.8 μas', accent: 'default' },
      { label: 'ACCRETION FLUX', value: '3.4 Jy', accent: 'secondary' },
    ],
    missionLogs: [
      {
        title: 'Event Horizon Telescope VLBI',
        statusTag: 'POLARIMETRY · 230 GHZ',
        accent: 'primary',
        summary:
          'Synchronized eight global radio observatories at 1.3 mm wavelength to resolve the glowing accretion ring.',
      },
      {
        title: 'S2 Star Pericenter Passage',
        statusTag: 'GRAVITY TEST · 7,650 KM/S',
        accent: 'secondary',
        summary:
          'Confirmed Schwarzschild orbital precession and gravitational redshift predictions of general relativity.',
      },
    ],
    relatedMonographIndex: 0,
    monographButtonLabel: 'Read Black Holes Monograph',
    enquiryHeading: 'Need VLBI Interferometry Datasets?',
    enquiryPromptContext:
      'Requesting Sagittarius A* polarimetric plates, gravitational lensing models, and astrophysics lecture briefs.',
  },
  {
    id: 'trappist-1e',
    code: 'SPECIMEN T1E-40.7 · AQUARIUS',
    category: 'Planetary Science',
    classification: 'TEMPERATE ROCKY EXOPLANET · HABITABLE ZONE',
    title: 'TRAPPIST-1e & Ocean Worlds',
    shortTitle: 'TRAPPIST-1e',
    summary:
      'An Earth-sized rocky world orbiting within the conservative habitable zone of an ultra-cool M-dwarf star, paired with comparative ocean-world telemetry from Europa.',
    image: IMAGES.exoplanet,
    imageAlt: 'TRAPPIST-1e ocean exoplanet backlit by red dwarf star',
    keyMetricLabel: 'RADIAL DISTANCE',
    keyMetricValue: '40.7 ly',
    telemetry: [
      { label: 'DISTANCE FROM EARTH', value: '40.7 ly', accent: 'primary' },
      { label: 'PLANETARY RADIUS', value: '0.92 R⊕', accent: 'default' },
      { label: 'ORBITAL PERIOD', value: '6.10 Days', accent: 'default' },
      { label: 'EQUILIBRIUM TEMP', value: '251 K', accent: 'secondary' },
    ],
    missionLogs: [
      {
        title: 'JWST NIRSpec Transit Survey',
        statusTag: 'SPECTROSCOPY · CYCLE 3',
        accent: 'primary',
        summary:
          'Probing atmospheric transmission bands for carbon dioxide, methane, and water vapor disequilibrium.',
      },
      {
        title: 'Europa Clipper Comparative Baseline',
        statusTag: 'EN ROUTE · 5.20 AU',
        accent: 'secondary',
        summary:
          'Ice-penetrating radar and mass spectrometry benchmarking subsurface saltwater ocean chemistry.',
      },
    ],
    relatedMonographIndex: 1,
    monographButtonLabel: 'Read Astrobiology Monograph',
    enquiryHeading: 'Need Exoplanet Spectroscopy Kits?',
    enquiryPromptContext:
      'Requesting TRAPPIST-1e transmission spectroscopy figures and astrobiology classroom guides.',
  },
  {
    id: 'andromeda-m31',
    code: 'SPECIMEN NGC-224 · LOCAL GROUP',
    category: 'Astrophysics',
    classification: 'SPIRAL GALAXY · SA(S)B MORPHOLOGY',
    title: 'Andromeda Galaxy (M31)',
    shortTitle: 'Andromeda M31',
    summary:
      'The largest spiral galaxy in the Local Group, spanning 152,000 light-years across and hosting over one trillion stars on a 4.5-billion-year convergence trajectory with the Milky Way.',
    image: IMAGES.andromeda,
    imageAlt: 'Andromeda Galaxy spiral structure and dust lanes',
    keyMetricLabel: 'HELIO DISTANCE',
    keyMetricValue: '2.54 Mly',
    telemetry: [
      { label: 'DISTANCE', value: '2.54 Mly', accent: 'primary' },
      { label: 'SPAN DIAMETER', value: '152,000 ly', accent: 'default' },
      { label: 'ESTIMATED STARS', value: '1.0 × 10¹²', accent: 'default' },
      { label: 'RADIAL VELOCITY', value: '-301 km/s', accent: 'secondary' },
    ],
    missionLogs: [
      {
        title: 'PHAT Panchromatic Survey',
        statusTag: 'CATALOGUED · 117M STARS',
        accent: 'primary',
        summary:
          'Resolved individual stellar populations across M31’s northern disk from ultraviolet through near-infrared.',
      },
      {
        title: 'Dark Matter Halo Kinematics',
        statusTag: 'HALO MAPPING · VERIFIED',
        accent: 'secondary',
        summary:
          'Flat outer rotation curves trace an extended non-baryonic halo spanning over 300 kiloparsecs.',
      },
    ],
    relatedMonographIndex: 0,
    monographButtonLabel: 'Read Deep-Space Monograph',
    enquiryHeading: 'License 4K Deep-Field Plates?',
    enquiryPromptContext:
      'Requesting Andromeda M31 panchromatic mosaic plates and screening permissions for "Galaxies Beyond the Milky Way".',
  },
  {
    id: 'apollo-saturn-v',
    code: 'SPECIMEN SA-506 · KENNEDY LC-39A',
    category: 'Missions & Hardware',
    classification: 'SUPER HEAVY-LIFT LAUNCH VEHICLE · APOLLO 11',
    title: 'Saturn V Launch Architecture',
    shortTitle: 'Saturn V',
    summary:
      'Three-stage liquid-propellant launch vehicle producing 35.1 meganewtons of sea-level thrust via five F-1 engines—delivering 48.6 metric tons to trans-lunar injection.',
    image: IMAGES.saturnV,
    imageAlt: 'Saturn V rocket liftoff at twilight',
    keyMetricLabel: 'LIFTOFF THRUST',
    keyMetricValue: '35.1 MN',
    telemetry: [
      { label: 'LIFTOFF THRUST', value: '35.1 MN', accent: 'primary' },
      { label: 'VEHICLE HEIGHT', value: '110.6 m', accent: 'default' },
      { label: 'TLI PAYLOAD', value: '48,600 kg', accent: 'default' },
      { label: 'STAGE 1 BURN', value: '168 sec', accent: 'secondary' },
    ],
    missionLogs: [
      {
        title: 'S-IC First Stage Ignition',
        statusTag: 'ARCHIVED · T+00:08.9',
        accent: 'primary',
        summary:
          'Five Rocketdyne F-1 engines consumed 20 metric tons of RP-1 and liquid oxygen per second at liftoff.',
      },
      {
        title: 'S-IVB Trans-Lunar Injection',
        statusTag: 'COMPLETED · 10.8 KM/S',
        accent: 'secondary',
        summary:
          'Reignited single J-2 engine in parking orbit to accelerate Apollo 11 toward lunar intercept.',
      },
    ],
    relatedMonographIndex: 2,
    monographButtonLabel: 'Read Propulsion & Mars Brief',
    enquiryHeading: 'Request Archival Flight Telemetry?',
    enquiryPromptContext:
      'Requesting restored Saturn V launch pad telemetry packets and "Ignition: The Saturn V Story" curriculum access.',
  },
  {
    id: 'orbital-eva-suit',
    code: 'SPECIMEN EMU-X4 · LOW EARTH ORBIT',
    category: 'Missions & Hardware',
    classification: 'EXTRAVEHICULAR MOBILITY UNIT · ORBITAL OPS',
    title: 'Orbital EVA Command Suit',
    shortTitle: 'Orbital EVA Suit',
    summary:
      'Self-contained anthropomorphic spacecraft engineered to sustain astronauts during seven-hour extravehicular repairs across thermal extremes from -157 °C to +121 °C.',
    image: IMAGES.astronaut,
    imageAlt: 'Astronaut commander inside orbital suit looking out cupola',
    keyMetricLabel: 'OPERATING PRESSURE',
    keyMetricValue: '29.6 kPa',
    telemetry: [
      { label: 'SUIT PRESSURE', value: '29.6 kPa', accent: 'primary' },
      { label: 'THERMAL RANGE', value: '±140 °C', accent: 'default' },
      { label: 'OXYGEN RESERVE', value: '8.5 hrs', accent: 'default' },
      { label: 'ORBITAL VELOCITY', value: '7.66 km/s', accent: 'secondary' },
    ],
    missionLogs: [
      {
        title: 'Primary Life Support Subsystem',
        statusTag: 'NOMINAL · DUAL-LOOP',
        accent: 'primary',
        summary:
          'Sublimator cooling loop and dual CO2 scrubbers regulate metabolic heat during high-exertion station assembly.',
      },
      {
        title: 'Gold-Coated Solar Visor Assembly',
        statusTag: 'CERTIFIED · UV/IR',
        accent: 'secondary',
        summary:
          'Vapor-deposited gold film attenuates unshielded solar glare while preserving high-contrast instrument visibility.',
      },
    ],
    relatedMonographIndex: 2,
    monographButtonLabel: 'Read Human Habitat Monograph',
    enquiryHeading: 'Book Commander Speaker Session?',
    enquiryPromptContext:
      'Enquiring about "Inside the Orbital Suit" speaker briefings and microgravity life-support teaching modules.',
  },
];

export const MONOGRAPHS: Monograph[] = [
  {
    id: 'black-holes',
    indexLabel: 'MONOGRAPH 01',
    readTime: '18 MIN READ',
    shortTitle: 'Mysteries of Black Holes',
    shortTeaser: 'Event horizons, Hawking radiation, and interferometric imaging.',
    accentColor: 'primary',
    image: IMAGES.blackHole,
    imageAlt: 'Supermassive black hole accretion disk',
    kicker: 'ASTROPHYSICS MONOGRAPH · DR. ELENA VANCE',
    publishedDate: 'PUBLISHED DEC 2026',
    title: 'Mysteries of Black Holes: Event Horizons & Quantum Information',
    lead: 'Supermassive black holes like Sagittarius A* and M87* represent the most extreme gravitational laboratories in the known universe—regions where general relativity and quantum mechanics collide.',
    primaryTarget: 'Sagittarius A*',
    keyInstrument: 'EHT VLBI Array',
    referenceScale: '4.15M M☉',
    paragraphs: [
      'By linking radio observatories across continents into an Earth-sized virtual telescope, astrophysicists resolved the glowing plasma ring orbiting Sagittarius A* at 26,670 light-years away. Polarized light measurements reveal coherent magnetic fields threading the accretion flow, driving relativistic jets outward across thousands of light-years.',
      'At the theoretical boundary—the event horizon—escape velocity exceeds the speed of light. Yet Stephen Hawking demonstrated that quantum vacuum fluctuations near the horizon cause black holes to slowly radiate thermal energy, raising the enduring information paradox now probed through gravitational-wave interferometry.',
      'Recent Page-curve calculations suggest that entanglement entropy between an evaporating black hole and its outgoing radiation peaks mid-evaporation before returning to zero—indicating that quantum information is preserved within subtle correlations across the Hawking spectrum.',
    ],
    relatedSpecimenId: 'sagittarius-a',
    citationText:
      'Vance, E. (2026). Mysteries of Black Holes: Event Horizons & Quantum Information. BEYOND EARTH Archive Monograph 01.',
    doi: '10.48550/be.2026.01.sgrA',
  },
  {
    id: 'extraterrestrial-life',
    indexLabel: 'MONOGRAPH 02',
    readTime: '15 MIN READ',
    shortTitle: 'Possibility of Extraterrestrial Life',
    shortTeaser: 'Atmospheric biosignatures on TRAPPIST-1e and Europa.',
    accentColor: 'secondary',
    image: IMAGES.exoplanet,
    imageAlt: 'Rocky ocean exoplanet atmospheric limb',
    kicker: 'ASTROBIOLOGY MONOGRAPH · DR. MARCUS CHEN',
    publishedDate: 'PUBLISHED NOV 2026',
    title: 'The Possibility of Extraterrestrial Life: Biosignatures & Ocean Worlds',
    lead: 'With over 5,600 confirmed exoplanets and subsurface oceans confirmed on Europa and Enceladus, the search for life has shifted from speculation to quantitative atmospheric spectroscopy.',
    primaryTarget: 'TRAPPIST-1e',
    keyInstrument: 'JWST NIRSpec',
    referenceScale: '40.7 ly',
    paragraphs: [
      'Transmission spectroscopy during planetary transits allows astronomers to isolate starlight filtering through distant exoplanet atmospheres. Detecting simultaneous chemical disequilibrium—such as oxygen paired with methane—remains one of the strongest potential indicators of biological metabolism.',
      'Closer to home, tidal heating inside Jupiter’s moon Europa maintains a global saltwater ocean beneath kilometers of fractured ice, making plume sampling and ice-penetrating radar key priorities for upcoming astrobiology missions.',
      'By combining high-resolution infrared phase curves with geochemical hydrothermal vent models, planetary scientists can now distinguish abiotic volcanic outgassing from sustained biological carbon cycling across ocean worlds.',
    ],
    relatedSpecimenId: 'trappist-1e',
    citationText:
      'Chen, M. (2026). The Possibility of Extraterrestrial Life: Biosignatures & Ocean Worlds. BEYOND EARTH Archive Monograph 02.',
    doi: '10.48550/be.2026.02.t1e',
  },
  {
    id: 'mars-exploration',
    indexLabel: 'MONOGRAPH 03',
    readTime: '14 MIN READ',
    shortTitle: 'Future of Mars Exploration',
    shortTeaser: 'In-situ resource utilization, sample return, and habitats.',
    accentColor: 'tertiary',
    image: IMAGES.mars,
    imageAlt: 'Mars Jezero Crater orbital survey',
    kicker: 'PLANETARY SCIENCE MONOGRAPH · DR. SARA AL-MANSOOR',
    publishedDate: 'PUBLISHED OCT 2026',
    title: 'Future of Mars Exploration: Sample Return & Orbital Habitats',
    lead: 'Humanity’s next decade on Mars transitions from robotic reconnaissance in Jezero Crater to sample return architecture, oxygen production, and sustainable surface habitats.',
    primaryTarget: 'Jezero Crater',
    keyInstrument: 'Perseverance & MOXIE',
    referenceScale: '1.52 AU',
    paragraphs: [
      'Core samples cached across Jezero’s ancient river delta preserve clay minerals and carbonates formed when liquid water flowed across Mars 3.5 billion years ago. Returning those sealed tubes to terrestrial laboratories will enable isotopic dating and microfossil analysis.',
      'Meanwhile, the MOXIE experiment validated solid-oxide electrolysis of Martian carbon dioxide into breathable oxygen—demonstrating that future crewed missions can manufacture propellant oxidizer directly from the thin Martian atmosphere.',
      'With orbital transfer windows opening every 26 months, upcoming mission architectures pair nuclear fission surface power with regolith-shielded pressurized habitats and subsurface water-ice extraction.',
    ],
    relatedSpecimenId: 'mars-jezero',
    citationText:
      'Al-Mansoor, S. (2026). Future of Mars Exploration: Sample Return & Orbital Habitats. BEYOND EARTH Archive Monograph 03.',
    doi: '10.48550/be.2026.03.jezero',
  },
];

export const DOCUMENTARIES: DocumentaryItem[] = [
  {
    id: 'galaxies-beyond',
    formatLabel: '4K DOCUMENTARY',
    duration: '42 MIN',
    accentColor: 'primary',
    title: 'Galaxies Beyond the Milky Way',
    description:
      'Tracing galactic collisions and dark matter halos across the Local Group.',
    image: IMAGES.andromeda,
    imageAlt: 'Andromeda Galaxy spiral structure',
    actionLabel: 'Request Screening Link',
    enquiryTrack: 'Media & Content Partnerships',
    director: 'Directed by Hannah Lindqvist · Score by Oslo Observatory Ensemble',
    synopsis:
      'Combining Hubble PHAT mosaics with N-body dark matter simulations, this 42-minute feature visualizes the kinematic arc of Andromeda (M31) and Triangulum as they reshape the Local Group.',
    chapters: [
      { time: '00:00', title: 'Island Universes & Hubble’s Cepheids' },
      { time: '12:40', title: 'Dust Lanes of M31 in Panchromatic Light' },
      { time: '26:15', title: 'Simulating the Milky Way–Andromeda Merger' },
    ],
  },
  {
    id: 'orbital-suit',
    formatLabel: 'INTERVIEW SERIES',
    duration: '28 MIN',
    accentColor: 'secondary',
    title: 'Inside the Orbital Suit',
    description:
      'Commander briefings on extravehicular repairs and microgravity adaptation.',
    image: IMAGES.astronaut,
    imageAlt: 'Astronaut commander inside orbital suit',
    actionLabel: 'Book Speaker Session',
    enquiryTrack: 'Events & Webinars',
    director: 'Hosted by Cmdr. David Mercer · Low Earth Orbit Archive',
    synopsis:
      'An intimate engineering walkthrough inside the Extravehicular Mobility Unit, examining thermal micrometeoroid shielding, sublimator cooling loops, and crew psychology during seven-hour spacewalks.',
    chapters: [
      { time: '00:00', title: 'Depressurization & Quest Airlock Protocol' },
      { time: '09:50', title: 'Working at 7.66 km/s Above the Terminator' },
      { time: '19:30', title: 'Next-Generation Lunar Surface Suit Joints' },
    ],
  },
  {
    id: 'saturn-v-story',
    formatLabel: 'SHORT FILM',
    duration: '18 MIN',
    accentColor: 'tertiary',
    title: 'Ignition: The Saturn V Story',
    description:
      'Restored launch pad telemetry and archival audio from Apollo 11.',
    image: IMAGES.saturnV,
    imageAlt: 'Saturn V rocket liftoff',
    actionLabel: 'Curriculum Access',
    enquiryTrack: 'Educational Partnerships',
    director: 'Archival Restoration by BEYOND EARTH Motion Lab',
    synopsis:
      'High-speed engineering camera reels from Launch Complex 39A synchronized with multi-channel flight director loops from T-minus 60 seconds through S-IC staging.',
    chapters: [
      { time: '00:00', title: 'Cryogenic Propellant Loading at Dawn' },
      { time: '05:20', title: 'Five F-1 Engines: 35.1 Meganewtons' },
      { time: '12:45', title: 'Max-Q & Trans-Lunar Injection' },
    ],
  },
];

export const PODCASTS: PodcastEpisode[] = [
  {
    id: 'ep-42',
    episodeNumber: 'EPISODE 42',
    duration: '36 MIN',
    durationSeconds: 2160,
    topic: 'ASTROPHYSICS',
    accentColor: 'primary',
    title: 'Listening to Gravitational Ripples',
    description:
      'How LIGO and pulsar timing arrays detect colliding supermassive black holes.',
    guest: 'Dr. Elena Vance & Prof. Tariq Nair (LIGO Collaboration)',
    actionLabel: 'Syndicate Podcast →',
    enquiryTrack: 'Media & Content Partnerships',
    frequencyHz: 110,
    transcriptExcerpt:
      '“When two black holes spiral inward, spacetime itself rings like a struck bell. Converting that strain waveform into audible acoustic frequencies lets researchers literally hear the chirp of merger.”',
  },
  {
    id: 'ep-41',
    episodeNumber: 'EPISODE 41',
    duration: '29 MIN',
    durationSeconds: 1740,
    topic: 'EXOPLANETS',
    accentColor: 'secondary',
    title: 'Decoding Alien Atmospheres',
    description:
      'Infrared spectroscopy on TRAPPIST-1e and ocean-world habitability.',
    guest: 'Dr. Marcus Chen (Exoplanet Spectroscopy Lab)',
    actionLabel: 'Sponsor Episode →',
    enquiryTrack: 'Advertising & Sponsorships',
    frequencyHz: 146.83,
    transcriptExcerpt:
      '“Every molecule leaves an unmistakable barcode in infrared starlight. Our challenge is separating faint planetary absorption lines from the magnetic flares of its host red dwarf.”',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'voyager-1',
    question:
      'Which spacecraft is currently operating beyond the heliopause in interstellar space, over 165 AU from Earth?',
    options: [
      { label: 'A. James Webb Space Telescope', isCorrect: false },
      { label: 'B. Voyager 1 Interstellar Probe', isCorrect: true },
      { label: 'C. Perseverance Mars Rover', isCorrect: false },
    ],
    correctFeedback:
      'Verified: Voyager 1 is at 165.4 AU in interstellar space, with a one-way signal lag of 22h 54m.',
    incorrectFeedback:
      'Try again: Voyager 1 is the only probe currently transmitting plasma readings from beyond the heliopause.',
    funFact: 'FUN FACT: 1 AU = 149.6M KM',
  },
  {
    id: 'jezero-delta',
    question:
      'Why did mission planners select Jezero Crater as the landing site for the NASA Perseverance rover?',
    options: [
      { label: 'A. It contains an active shield volcano', isCorrect: false },
      { label: 'B. It preserves an ancient river delta rich in clay minerals', isCorrect: true },
      { label: 'C. It sits directly at the Martian south polar ice cap', isCorrect: false },
    ],
    correctFeedback:
      'Verified: Jezero hosted a 45 km paleolake 3.5 billion years ago, concentrating carbonate and clay biosignature targets.',
    incorrectFeedback:
      'Not quite: Jezero Crater was chosen specifically for its preserved ancient river delta and lacustrine sediments.',
    funFact: 'FUN FACT: MARS DAY (SOL) = 24H 39M',
  },
  {
    id: 'sgr-a-distance',
    question:
      'Approximately how far is the supermassive black hole Sagittarius A* from Earth?',
    options: [
      { label: 'A. 4.24 light-years', isCorrect: false },
      { label: 'B. 26,670 light-years', isCorrect: true },
      { label: 'C. 2.54 million light-years', isCorrect: false },
    ],
    correctFeedback:
      'Verified: Sagittarius A* sits 26,670 light-years away at the Milky Way dynamical center with 4.15 million solar masses.',
    incorrectFeedback:
      'Check the scale: 4.24 ly is Proxima Centauri and 2.54 Mly is Andromeda; Sagittarius A* lies 26,670 light-years away.',
    funFact: 'FUN FACT: SGR A* MASS = 4.15M M☉',
  },
];

export const ENQUIRY_TRACKS: { label: string; value: EnquiryTrack }[] = [
  { label: 'Educational Partnerships', value: 'Educational Partnerships' },
  { label: 'Research Collaborations', value: 'Research Collaborations' },
  { label: 'Media & Content', value: 'Media & Content Partnerships' },
  { label: 'Advertising & Sponsors', value: 'Advertising & Sponsorships' },
  { label: 'Events & Webinars', value: 'Events & Webinars' },
  { label: 'General Enquiries', value: 'General Enquiries' },
];
