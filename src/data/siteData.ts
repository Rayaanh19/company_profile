export const companyInfo = {
  name: 'ENOCH TECH & TRAINING PVT. LTD.',
  tagline: 'Innovative Education • STEM • Robotics • Academic Projects',
  establishedTimeline: [
    { year: '2023', label: 'Beginning of operations' },
    { year: '2024', label: 'Expansion with more institutions' },
    { year: '2025', label: 'Pvt. Ltd. registration & new branches' },
  ],
  branches: [
    'Hyderabad, Telangana (Head Office)',
    'Partner institutions across Telangana & Andhra Pradesh',
  ],
};

export const roadmap = [
  {
    year: '2023',
    title: 'Beginning',
    description:
      'Started with a vision to bridge the gap between academics and industry through hands-on STEM and project-based learning.',
  },
  {
    year: '2024',
    title: 'Expansion',
    description:
      'Onboarded multiple schools and colleges, expanded robotics and STEM labs, and delivered structured training programs.',
  },
  {
    year: '2025',
    title: 'Pvt. Ltd. Formation',
    description:
      'Registered as ENOCH TECH & TRAINING PVT. LTD. with new branches and formalized academic partnerships.',
  },
  {
    year: 'Future',
    title: 'Nationwide Vision',
    description:
      'Aim to build a nationwide network of innovation labs, project centers, and teacher enablement programs across India.',
  },
];

export const missionVision = {
  mission:
    'To empower students and institutions with practical, innovation-driven training in STEM, Robotics, IoT, AI and real-time academic projects.',
  vision:
    'To become a trusted academic technology partner for schools and colleges across India, enabling future-ready learners and educators.',
};

export const services = [
  {
    id: 'academic-projects',
    title: 'Academic Project Development',
    description:
      'End-to-end guidance for B.Tech, M.Tech, Diploma, and Degree students with implementation, documentation, and reviews.',
    cta: 'Explore Projects',
  },
  {
    id: 'stem-robotics',
    title: 'STEM & Robotics Training',
    description:
      'School and college-level STEM programs with robotics kits, challenges, and activity-based learning.',
    cta: 'View Training Models',
  },
  {
    id: 'iot-ai',
    title: 'IoT & AI Programs',
    description:
      'Hands-on IoT & AI/ML modules with real-world use cases for engineering and computer science students.',
    cta: 'Discover IoT & AI',
  },
  {
    id: 'lab-setup',
    title: 'Lab Setup & Teacher Training',
    description:
      'Design and setup of STEM, Robotics, and IoT labs with capacity building for faculty and coordinators.',
    cta: 'Plan Your Lab',
  },
  {
    id: 'institutional-workshops',
    title: 'Institutional Workshops',
    description:
      'Custom short-term workshops, bootcamps, and FDPs tailored for schools and colleges.',
    cta: 'Schedule Workshop',
  },
];

export const features = [
  'Multi-domain expertise (Robotics, IoT, AI/ML, Mechanical, Civil, ECE/EEE)',
  '100% plagiarism-free reports and documentation',
  'End-to-end execution from idea to deployment',
  '20+ School and college tie-ups',
  'Affordable, value-driven packages',
  'MCA / MSME / ISO / GST compliance',
  'Post-delivery support and reviews',
  'Innovation-driven, activity-based training',
];

export type PortfolioCategory =
  | 'Robotics Projects'
  | 'IoT Projects'
  | 'AI/ML Projects'
  | 'Mechanical Design Projects'
  | 'Civil Engineering Projects'
  | 'ECE/EEE Projects';

export interface PortfolioItem {
  id: string;
  category: PortfolioCategory;
  title: string;
  description: string;
  imageUrl: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'rob-fire-robot',
    category: 'Robotics Projects',
    title: 'Fire Fighting Robot',
    description: 'Autonomous robot capable of detecting and extinguishing fire in indoor environments.',
    imageUrl:
      'https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'rob-line-follower',
    category: 'Robotics Projects',
    title: 'Line Follower Robot',
    description: 'Sensor-based robot that follows predefined tracks for logistics and automation demos.',
    imageUrl:
      'https://images.pexels.com/photos/73910/pexels-photo-73910.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'iot-home-auto',
    category: 'IoT Projects',
    title: 'Smart Home Automation',
    description: 'IoT-enabled control of lighting and appliances with mobile app and cloud monitoring.',
    imageUrl:
      'https://images.pexels.com/photos/8091134/pexels-photo-8091134.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'ai-traffic',
    category: 'AI/ML Projects',
    title: 'Intelligent Traffic Monitoring',
    description: 'Computer vision-based system for vehicle counting and congestion analytics.',
    imageUrl:
      'https://images.pexels.com/photos/104836/pexels-photo-104836.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'mech-thermal',
    category: 'Mechanical Design Projects',
    title: 'Thermal Management of EV Battery Pack',
    description: 'Simulation-based analysis using ANSYS for better cooling and safety.',
    imageUrl:
      'https://images.pexels.com/photos/159298/volt-battery-energy-accumulator-159298.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'civil-green',
    category: 'Civil Engineering Projects',
    title: 'Green Building Design',
    description: 'STAAD.Pro-based structural design with sustainable material considerations.',
    imageUrl:
      'https://images.pexels.com/photos/439416/pexels-photo-439416.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'ece-smart-grid',
    category: 'ECE/EEE Projects',
    title: 'Smart Grid Monitoring',
    description: 'Embedded system for monitoring power quality and load conditions.',
    imageUrl:
      'https://images.pexels.com/photos/4254168/pexels-photo-4254168.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export interface DepartmentProjectItem {
  title: string;
  description: string;
}

export interface DepartmentProjectsGroup {
  id: string;
  name: string;
  items: DepartmentProjectItem[];
}

export const departmentProjects: DepartmentProjectsGroup[] = [
  {
    id: 'robotics',
    name: 'Robotics',
    items: [
      { title: 'Fire Fighting Robot', description: 'Sensor-based robot for automatic fire detection and suppression.' },
      { title: 'Line Follower Robot', description: 'Programmable robot for track following and obstacle negotiation.' },
      { title: 'Smart Waste Management Robot', description: 'Autonomous robot for segregating and collecting waste.' },
      { title: 'Obstacle Avoiding Robot', description: 'Ultrasonic sensor robot for safe navigation.' },
    ],
  },
  {
    id: 'cse-it',
    name: 'CSE / IT',
    items: [
      { title: 'AI/ML Predictive Analytics', description: 'Machine learning models for academic and industrial datasets.' },
      { title: 'Cybersecurity Threat Monitor', description: 'Network security dashboard and alerting system.' },
      { title: 'Full-stack Application Development', description: 'MERN/MEAN based web and mobile applications.' },
      { title: 'Chatbot for Student Support', description: 'AI chatbot to handle FAQs and academic queries.' },
    ],
  },
  {
    id: 'iot',
    name: 'IoT',
    items: [
      { title: 'Home Automation System', description: 'App-controlled smart lighting and appliance automation.' },
      { title: 'Smart City Monitoring', description: 'IoT nodes for pollution, traffic, and environment sensing.' },
      { title: 'Intelligent Watering System', description: 'Soil-moisture-based irrigation with analytics dashboard.' },
      { title: 'Cold Storage Monitoring', description: 'Temperature & humidity monitoring with alerts.' },
    ],
  },
  {
    id: 'mechanical',
    name: 'Mechanical',
    items: [
      { title: 'CAD/ANSYS Simulations', description: 'Design and FEA analysis for mechanical components.' },
      { title: 'Thermal System Modelling', description: 'Study of heat transfer in automotive systems.' },
      { title: 'Automotive Suspension Model', description: 'Dynamic modelling and simulation of vehicle suspension.' },
      { title: 'Wind Turbine Blade Design', description: 'Optimization of blade profiles for better efficiency.' },
    ],
  },
  {
    id: 'civil',
    name: 'Civil',
    items: [
      { title: 'STAAD.Pro Structural Designs', description: 'Multi-storey building models and analysis.' },
      { title: 'Planning & Estimation', description: 'Cost estimation and scheduling for residential projects.' },
      { title: 'Green Building Projects', description: 'Eco-friendly design concepts and energy analysis.' },
      { title: 'Transportation Planning', description: 'Traffic surveys and road network optimization.' },
    ],
  },
  {
    id: 'schools',
    name: 'Schools',
    items: [
      { title: 'STEM Activity Kits', description: 'Hands-on STEM project kits aligned with school curriculum.' },
      { title: 'Robotics Club Modules', description: 'Year-long robotics challenges and club activities.' },
      { title: 'Science Fair Prototypes', description: 'End-to-end guidance for school science exhibition models.' },
      { title: 'Coding for Kids', description: 'Block-based and introductory text coding bootcamps.' },
    ],
  },
  {
    id: 'ece',
    name: 'ECE',
    items: [
      { title: 'Wireless Sensor Networks', description: 'Design and deployment of low-power sensor nodes.' },
      { title: 'Embedded Health Monitoring', description: 'Wearable embedded system for basic vital tracking.' },
      { title: 'FPGA-based Signal Processing', description: 'Implementation of DSP algorithms on FPGA boards.' },
      { title: 'Smart Traffic Signal Controller', description: 'Microcontroller-based adaptive signal timing.' },
    ],
  },
  {
    id: 'eee',
    name: 'EEE',
    items: [
      { title: 'Solar Power Management System', description: 'Design and monitoring of small-scale solar installations.' },
      { title: 'Energy Efficient Motor Drive', description: 'Control strategies for improving motor efficiency.' },
      { title: 'Home Energy Audit System', description: 'Measurement and analysis of household energy usage.' },
      { title: 'Industrial Automation Panel', description: 'PLC-based control panel for industrial processes.' },
    ],
  },
];

export interface VideoItem {
  id: string;
  title: string;
  src: string;
  description?: string;
}

// Sample videos – replace src values with your final hosted video URLs (MP4, etc.).
export const videos: VideoItem[] = [
  {
    id: 'smart-helmet',
    title: 'ECE Project - Smart Helmet for Alerting System',
    src: 'https://drive.google.com/file/d/1785JA3vvVDu3K2rHdmojvVCRKpnWqcv2/view?usp=sharing',
    description: 'Smart Helmet for unconscious / over-drinking alcohol',
  },
  {
    id: 'stem-workshop',
    title: 'School STEM Workshop',
    src: 'https://videos.pexels.com/video-files/6201130/6201130-uhd_2560_1440_24fps.mp4',
    description: 'Hands-on activity session with school students.',
  },
  {
    id: 'project-demo',
    title: 'IoT Project Demo',
    src: 'https://videos.pexels.com/video-files/7651985/7651985-uhd_2560_1440_30fps.mp4',
    description: 'Engineering students explaining their IoT project prototype.',
  },
];
