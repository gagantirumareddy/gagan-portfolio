export const PROJECT_FILTERS = [
  'All Projects',
  'Embedded Systems',
  'Electronics & IoT',
  'Software Development',
  'Web Development',
  'Engineering Innovation',
];

/**
 * Central editable project catalog.
 * Strictly contains the 6 verified projects.
 * Visuals use clearly labelled engineering schematics / UI previews when real photos are not yet added.
 */
export const PROJECTS = [
  {
    id: 'underground-cable-fault-car',
    number: '01',
    title: 'Underground Cable Fault Detection Robotic Car',
    category: 'Embedded Systems / Electronics',
    filterCategories: ['Embedded Systems', 'Electronics & IoT'],
    variant: 'hardware',
    image: '/images/cable-fault-car.jpg.jpeg',
    description:
      'An academic hardware prototype exploring underground cable fault detection concepts through electronic components, sensing and sequential output logic.',
    technologies: [
      'CD4017 Decade Counter',
      'Copper Sensing Coil',
      'IR Sensor',
      'TIP32C Transistor',
      'LEDs',
      'DC Motor',
      'Pump / Load Components',
    ],
    implementedFeatures: [
      'Sequential output logic driven by CD4017 decade counter IC',
      'Copper sensing coil paired with IR sensor and LED indicators for fault-zone demonstration',
      'TIP32C transistor switching stage controlling DC motor and pump/load components',
    ],
    plannedFeatures: [],
    visualPlaceholder: {
      label: 'Hardware Schematic & Prototype Placeholder — Add real prototype photo in src/data/projects.js',
      blueprintCode: 'HW-PROTO-01 // CD4017 + COIL + IR',
    },
    githubUrl: 'https://github.com/gagantirumareddy',
    liveUrl: null,
  },
  {
    id: 'smart-environment-monitoring',
    number: '02',
    title: 'Smart Environment Monitoring Station',
    category: 'Electronics / IoT / Embedded Systems',
    filterCategories: ['Embedded Systems', 'Electronics & IoT'],
    variant: 'hardware',
    image: '/images/environment-monitoring.jpg.jpeg',
    description:
      'A hardware-based project focused on monitoring environmental conditions using electronic sensors and embedded systems.',
    technologies: [
      'Embedded Systems',
      'Electronic Sensors',
      'Microcontroller Interfacing',
      'Hardware Prototyping',
    ],
    implementedFeatures: [
      'Hardware setup integrating electronic sensors with a microcontroller unit',
      'Environmental condition reading and local hardware monitoring workflow',
    ],
    plannedFeatures: [],
    visualPlaceholder: {
      label: 'Hardware Station Placeholder — Add verified sensor schematic or build photo',
      blueprintCode: 'IOT-NODE-02 // ENV SENSING',
    },
    githubUrl: 'https://github.com/gagantirumareddy',
    liveUrl: null,
  },
  {
    id: 'ai-mail-alert-system',
    number: '03',
    title: 'AI Mail Alert System',
    category: 'Software Development / Automation',
    filterCategories: ['Software Development'],
    variant: 'software',
    image: null,
    description:
      'A Python-based email monitoring and alert system designed to identify incoming emails and provide notifications.',
    technologies: [
      'Python',
      'Gmail API / OAuth',
      'Email Automation',
      'WhatsApp Web Integration',
    ],
    implementedFeatures: [
      'Python automation script connecting to Gmail via OAuth / Gmail API',
      'Incoming email monitoring and notification trigger pipeline',
      'WhatsApp Web alert integration workflow where configured',
    ],
    plannedFeatures: [
      'Expanded filtering rules and customizable notification templates',
    ],
    visualPlaceholder: {
      label: 'Software Workflow Preview Placeholder — Add terminal or app screenshot',
      blueprintCode: 'SW-AUTO-03 // GMAIL OAUTH -> ALERT',
    },
    githubUrl: 'https://github.com/gagantirumareddy',
    liveUrl: null,
  },
  {
    id: 'campushire',
    number: '04',
    title: 'CampusHire',
    category: 'Software Development / Web Development',
    filterCategories: ['Software Development', 'Web Development'],
    variant: 'software',
    image: '/images/campus-hire.jpg.jpeg',
    description:
      'A smart campus placement portal concept designed to centralize placement-related activities and student opportunities.',
    technologies: ['Web Development', 'Frontend UI', 'Placement Portal Concept'],
    implementedFeatures: [
      'Centralized placement portal interface concept for student opportunities',
      'Structured layout for campus placement workflows and updates',
    ],
    plannedFeatures: [
      'Additional role-based workflows and live backend data integration',
    ],
    visualPlaceholder: {
      label: 'Application UI Preview Placeholder — Add CampusHire screenshots when linked',
      blueprintCode: 'WEB-APP-04 // CAMPUS PORTAL',
    },
    githubUrl: 'https://github.com/gagantirumareddy',
    liveUrl: 'https://campus-hire-nine.vercel.app/',
  },
  {
    id: 'eswar-doors-aluminium',
    number: '05',
    title: 'Eswar Doors & Aluminium Website',
    category: 'Web Development / Business Website',
    filterCategories: ['Web Development'],
    variant: 'software',
    image: '/images/eswar-doors.jpg.jpeg',
    description:
      'A website developed for Eswar Doors & Aluminium, a family business dealing with PVC doors, aluminium works, materials and ACP aluminium panels.',
    technologies: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS'],
    implementedFeatures: [
      'Responsive business showcase built with React and Vite',
      'Dedicated presentation for PVC doors, aluminium works, materials, and ACP aluminium panels',
      'Clean navigation and mobile-friendly product/service overview',
    ],
    plannedFeatures: [],
    visualPlaceholder: {
      label: 'Website Preview Placeholder — Add live site screenshots when available',
      blueprintCode: 'WEB-BIZ-05 // REACT + VITE',
    },
    githubUrl: 'https://github.com/gagantirumareddy',
    liveUrl: 'https://eswar-doors-website-git-main-gagantirumareddy-s-projects.vercel.app/',
  },
  {
    id: 'expandable-bike-safety-rod',
    number: '06',
    title: 'Expandable Bike Safety Rod',
    category: 'Engineering Innovation / Hardware Concept',
    filterCategories: ['Engineering Innovation'],
    variant: 'hardware',
    image: '/images/bike-safety-rod.jpg.jpeg',
    description:
      'An engineering innovation project focused on an expandable bike safety rod concept.',
    technologies: ['Engineering Innovation', 'Hardware Concept', 'Product Design'],
    implementedFeatures: [
      'Concept design exploring an expandable safety rod form factor for two-wheelers',
    ],
    plannedFeatures: [
      'Physical prototyping and further mechanical validation',
    ],
    visualPlaceholder: {
      label: 'Concept Visual Placeholder — Add genuine project photos when available',
      blueprintCode: 'INNOV-06 // HARDWARE CONCEPT',
    },
    githubUrl: 'https://github.com/gagantirumareddy',
    liveUrl: null,
  },
  {
    id: 'gagan-dev-portfolio',
    number: '07',
    title: 'GAGAN.DEV – Interactive 3D Personal Portfolio',
    category: 'Web Development | UI/UX | Creative Development',
    filterCategories: ['Web Development'],
    variant: 'software',
    image: '/images/portfolio-website.png.png',
    description:
      'Designed and developed my personal portfolio website to showcase my engineering journey, technical skills, projects, achievements and professional profile. It features an immersive 3D animated electronics environment, interactive UI elements, modern web design and responsive layouts.',
    technologies: [
      'React',
      'Vite',
      'Three.js',
      'React Three Fiber',
      'Framer Motion',
      'Tailwind CSS',
      'Lucide React',
    ],
    implementedFeatures: [
      'Full-screen interactive 3D microprocessor and PCB electronics background with cursor parallax',
      'Dedicated Electronics & Communication Engineering and Software Development sections',
      'Filterable project showcase with hardware and software detail modals',
      'Responsive dark glassmorphic layout across desktop, tablet, and mobile',
    ],
    plannedFeatures: [],
    visualPlaceholder: {
      label: 'GAGAN.DEV Portfolio Screenshot',
      blueprintCode: 'WEB-3D-07 // REACT + THREE.JS',
    },
    githubUrl: 'https://github.com/gagantirumareddy',
    liveUrl: 'https://gagan-portfolio-8xwx.vercel.app/',
  },
];
