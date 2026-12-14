export const PROFILE = {
  fullName: 'Tirumareddy Gagan',
  displayName: 'Gagan',
  brand: 'GAGAN.DEV',
  subBrand: 'Where Electronics Meets Software.',
  tagline: 'From Circuits to Code. From Ideas to Innovation.',
  heroIntro:
    'Engineering student building hardware, embedded systems and software solutions.',
  heroSupport:
    "I'm Gagan, an Electronics and Communication Engineering student passionate about connecting electronics, embedded systems and software to build practical solutions.",
  heroBadge: 'ECE × SOFTWARE × INNOVATION',
  degree: 'B.Tech in Electronics and Communication Engineering',
  minor: 'Computer Science',
  college: 'Gayatri Vidya Parishad College of Engineering (GVPCE), Visakhapatnam',
  expectedGraduation: '2027',
  links: {
    github: 'https://github.com/gagantirumareddy',
    linkedin: 'https://www.linkedin.com/in/gagan-tirumareddy-a08020301/',
    email: 'gagantirumareddy@gmail.com',
    phone: '+91 7569623114',
    phoneHref: 'tel:+917569623114',
    linktree: 'https://linktr.ee/gagantirumareddy',
  },
  aboutParagraphs: [
    "I'm Gagan, an Electronics and Communication Engineering undergraduate with a minor in Computer Science at Gayatri Vidya Parishad College of Engineering.",
    "I'm interested in exploring the connection between hardware and software through Embedded Systems, Firmware Development, IoT, Electronics and Software Development.",
    'I enjoy learning through hands-on projects, experimenting with technology and building practical solutions.',
    'From understanding electronic circuits and working with microcontrollers to developing software applications and websites, I enjoy turning ideas into working solutions.',
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'ece', label: 'ECE' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ECE_AREAS = [
  {
    id: 'analog',
    title: 'Analog Electronics',
    code: 'ECE-01',
    signalType: 'sine',
    summary: 'Core semiconductor devices, amplification stages, and continuous-time circuit behavior.',
    topics: [
      'Basic Electronics',
      'Electronic Devices and Circuits',
      'Diodes and Transistors',
      'Amplifiers',
      'Operational Amplifiers',
      'Analog Circuit Concepts',
    ],
  },
  {
    id: 'digital',
    title: 'Digital Electronics',
    code: 'ECE-02',
    signalType: 'square',
    summary: 'Binary logic foundations, combinational blocks, and sequential state machines.',
    topics: [
      'Number Systems',
      'Boolean Algebra',
      'Logic Gates',
      'Combinational Circuits',
      'Sequential Circuits',
      'Flip-Flops and Counters',
      'Multiplexers and Decoders',
      'Digital Logic Design',
    ],
  },
  {
    id: 'circuit-analysis',
    title: 'Circuit Analysis',
    code: 'ECE-03',
    signalType: 'transient',
    summary: 'Systematic analysis of DC, AC, and transient electrical networks.',
    topics: [
      'Network Theory',
      "Ohm's Law",
      "Kirchhoff's Laws",
      'Network Theorems',
      'Transient Analysis',
      'AC and DC Circuit Concepts',
    ],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems',
    code: 'ECE-04',
    signalType: 'pwm',
    summary: 'Connecting low-level C firmware with microcontrollers, sensors, and physical hardware.',
    topics: [
      'Embedded C',
      'Microcontrollers',
      'Arduino',
      'Microprocessors',
      'Sensor Interfacing',
      'Hardware Prototyping',
      'Firmware Concepts',
    ],
  },
  {
    id: 'communication',
    title: 'Communication Systems',
    code: 'ECE-05',
    signalType: 'modulated',
    summary: 'Signal representation, modulation fundamentals, and information transmission concepts.',
    topics: [
      'Analog Communication',
      'Digital Communication',
      'Signals and Systems',
      'Modulation Concepts',
      'Communication Fundamentals',
    ],
  },
  {
    id: 'iot-hardware',
    title: 'IoT and Hardware',
    code: 'ECE-06',
    signalType: 'pulse',
    summary: 'Hands-on hardware integration combining sensors, controllers, and connected applications.',
    topics: [
      'Sensor-Based Projects',
      'Microcontroller-Based Applications',
      'Hardware Integration',
      'Electronic Component Interfacing',
      'IoT Concepts',
    ],
  },
];

export const SOFTWARE_AREAS = [
  {
    id: 'programming',
    title: 'Programming',
    tag: 'CORE LOGIC',
    description: 'Strong foundations in structured programming, OOP, and algorithmic problem solving.',
    items: ['C', 'Java', 'Python', 'Data Structures and Algorithms'],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    tag: 'FRONTEND & UI',
    description: 'Building responsive, interactive web interfaces with modern React tooling.',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'],
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    tag: 'COMPETITIVE',
    description: 'Regularly practicing algorithmic thinking and data structures on coding platforms.',
    items: ['LeetCode', 'CodeChef', 'Codeforces'],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud and Tools',
    tag: 'WORKFLOW',
    description: 'Version control, cloud fundamentals, and everyday software engineering tooling.',
    items: ['AWS Fundamentals', 'Git', 'GitHub', 'VS Code'],
  },
];

export const SKILLS_OVERVIEW = {
  hardware: [
    'Electronics',
    'Digital Logic',
    'Circuit Analysis',
    'Embedded C',
    'Microcontrollers',
    'Arduino',
    'Sensors',
    'IoT',
    'Hardware Prototyping',
  ],
  software: [
    'C',
    'Java',
    'Python',
    'DSA',
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Vite',
    'Git',
    'AWS Fundamentals',
  ],
};

export const ACHIEVEMENTS = {
  certifications: [
    {
      title: 'AWS Certified Cloud Practitioner (CLF-C02)',
      issuer: 'Amazon Web Services',
      category: 'Cloud Certification',
    },
    {
      title: 'ServiceNow Certified System Administrator',
      issuer: 'ServiceNow',
      category: 'Platform Certification',
    },
    {
      title: 'Diploma in Computer Applications (DCA)',
      issuer: 'A+ Grade',
      category: 'Computer Applications',
    },
    {
      title: 'NPTEL: Embedded Systems',
      issuer: 'NPTEL',
      category: 'Electronics & Embedded',
    },
    {
      title: 'NPTEL: Internet of Things',
      issuer: 'NPTEL',
      category: 'IoT & Hardware',
    },
    {
      title: 'NPTEL: Sensors & Actuators',
      issuer: 'NPTEL',
      category: 'Hardware & Sensing',
    },
    {
      title: 'NPTEL: Optical Wireless Communication',
      issuer: 'NPTEL',
      category: 'Communication Systems',
    },
  ],
  dsaMilestone: {
    title: '200+ DSA Problems Solved',
    detail: 'Across LeetCode, CodeChef, and Codeforces',
  },
  codingProfiles: [
    {
      id: 'leetcode',
      platform: 'LeetCode',
      username: 'gagantirumareddy',
      badge: 'Knight',
      ratingNote: 'Highest previously achieved rating 2050+',
      url: 'https://leetcode.com/u/gagantirumareddy/',
    },
    {
      id: 'codechef',
      platform: 'CodeChef',
      username: 'gagan134',
      badge: '2-Star',
      ratingNote: 'Competitive Programming',
      url: 'https://www.codechef.com/users/gagan134',
    },
    {
      id: 'codeforces',
      platform: 'Codeforces',
      username: 'gagantirumareddy',
      badge: 'Pupil',
      ratingNote: 'Previously achieved rating 1200+',
      url: 'https://codeforces.com/profile/gagantirumareddy',
    },
    {
      id: 'github',
      platform: 'GitHub',
      username: 'gagantirumareddy',
      badge: 'Developer',
      ratingNote: 'Repositories & Engineering Projects',
      url: 'https://github.com/gagantirumareddy',
    },
  ],
  leadership: [
    {
      role: 'Executive Member',
      organization: 'VLSID Club',
      category: 'Technical Club',
    },
    {
      role: 'External Affairs Lead',
      organization: 'NSS',
      category: 'Community & Outreach',
    },
    {
      role: 'Marketing Team Member',
      organization: 'IETE Student Forum',
      category: 'Student Chapter',
    },
    {
      role: 'Conducted 4+ College Events',
      organization: 'Campus Technical & Community Activities',
      category: 'Event Organization',
    },
    {
      role: 'Participated in 4+ Hackathons',
      organization: 'Achieved a Top 10 finish in one',
      category: 'Hackathons',
    },
  ],
};

export const EDUCATION_TIMELINE = [
  {
    period: '2023 – Present',
    institution: 'Gayatri Vidya Parishad College of Engineering (A)',
    location: 'Visakhapatnam, India',
    qualifications: [
      {
        title: 'B.Tech in Electronics and Communication Engineering (ECE)',
        score: '8.85 CGPA',
      },
      {
        title: 'Minor in Computer Science and Engineering (CSE)',
        score: '8.5 CGPA',
      },
    ],
    highlights: [
      'Core coursework across Analog & Digital Electronics, Circuit Analysis, Signals & Systems, and Microcontrollers',
      'Minor specialization in Computer Science covering Programming, Data Structures & Algorithms, and Software Systems',
      'Hands-on academic prototyping across Embedded Systems, IoT, and Web Applications',
    ],
  },
  {
    period: '2021 – 2023',
    institution: 'Narayana Junior College',
    location: 'Andhra Pradesh, India',
    qualifications: [
      {
        title: 'Intermediate',
        score: '98%',
      },
    ],
    highlights: [],
  },
  {
    period: '2020 – 2021',
    institution: 'Ravindra Bharathi School',
    location: 'Andhra Pradesh, India',
    qualifications: [
      {
        title: 'SSC (Secondary School Certificate)',
        score: '10 CGPA',
      },
    ],
    highlights: [],
  },
];
