import { assetUrl } from '../utils/assetUrl';

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Architecture & Engineering', to: '/engineering' },
  { label: 'Themed Builds', to: '/themed-builds' },
  { label: 'Landscape', to: '/landscape' },
  { label: 'Projects', to: '/projects' },
  { label: 'Project Delivery', to: '/delivery' },
  { label: 'Contact', to: '/contact', isCta: true },
];

export const COMPANY_INFO = {
  name: 'Dynamic Design and Construction Pvt. Ltd.',
  shortName: 'Dynamic Design',
  subName: 'and Construction Pvt. Ltd.',
  tagline: 'Where Art Meets Engineering & Construction',
  city: 'Bhubaneswar, Odisha, India',
  email: 'info@dynamicdesignconstruction.com',
  cin: 'U41001OD2025PTC051368',
  registeredAddress: [
    'Plot No. 474/6962 TE/14, Trishna Exotica',
    'Kanan Vihar 2, Patia GDS',
    'Bhubaneswar, Khorda, Orissa 751024, India',
  ],
  officeAddress: [
    'F-101, SS Plaza, Kanan Vihar',
    'Patia, Chandrasekharpur',
    'Bhubaneswar, Odisha 759020, India',
  ],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SS+Plaza+KananVihar+Patia+Chandrasekharpur+Bhubaneswar+Odisha',
};

export const EXPERTISE_ITEMS = [
  {
    title: 'Architectural Design',
    description:
      'Innovative architectural concepts combining creativity, functionality, and engineering considerations.',
    image: assetUrl('assets/eagle-aerial.webp'),
    alt: 'Aerial view of the Eagle House concept',
    to: '/engineering',
  },
  {
    title: 'Engineering Consultancy',
    description:
      'Technical engineering support to develop practical, safe, and constructible design solutions.',
    image: assetUrl('assets/eagle-views.webp'),
    alt: 'Eagle House design studies',
    to: '/engineering#consultancy',
  },
  {
    title: 'Artistic & Themed Construction',
    description:
      'Specialized design and construction of imaginative structures, themed environments, and sculptural architectural elements.',
    image: assetUrl('assets/avatar-house-waterfall.webp'),
    alt: 'Avatar-Themed House above a waterfall lagoon',
    to: '/themed-builds',
  },
  {
    title: 'Landscape & Outdoor Environments',
    description:
      'Creative integration of architecture, landscape features, artistic elements, and outdoor spaces.',
    image: assetUrl('assets/garden-aerial-preview.webp'),
    alt: 'Aerial view of a tropical garden concept',
    to: '/landscape',
  },
  {
    title: 'Construction & Project Delivery',
    description:
      'Coordinated construction execution, project planning, and technical management from design development through completion.',
    image: assetUrl('assets/waterfall-site.webp'),
    alt: 'Waterfall and rockwork during construction',
    to: '/delivery',
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Creativity',
    description: 'We encourage original thinking and innovative approaches to architectural design.',
  },
  {
    title: 'Engineering Integrity',
    description:
      'Every ambitious architectural concept requires sound technical development and engineering consideration.',
  },
  {
    title: 'Quality',
    description:
      'We emphasize attention to detail, appropriate materials, and workmanship throughout design and construction.',
  },
  {
    title: 'Collaboration',
    description:
      'We value coordination between artists, architects, engineers, contractors, and clients.',
  },
  {
    title: 'Innovation',
    description:
      'We explore new materials, construction techniques, and design approaches to expand architectural possibilities.',
  },
  {
    title: 'Responsibility',
    description:
      'We consider safety, functionality, environmental impact, and long-term performance in project decisions.',
  },
];

export const WHY_WORK_WITH_US = [
  {
    title: 'Artist-Led Design Philosophy',
    description:
      'We approach architecture as a creative discipline capable of producing distinctive forms and meaningful environments.',
  },
  {
    title: 'Integration of Art and Engineering',
    description:
      'We consider engineering requirements during design development to bridge imagination and constructability.',
  },
  {
    title: 'Customized Architectural Solutions',
    description:
      'Artistic and themed structures often require project-specific design solutions rather than standardized approaches.',
  },
  {
    title: 'Multidisciplinary Coordination',
    description:
      'We emphasize coordination between architectural design, engineering, materials, fabrication, and construction.',
  },
  {
    title: 'Focus on Quality',
    description:
      'We value material selection, careful detailing, construction workmanship, and quality verification.',
  },
  {
    title: 'Design-to-Build Perspective',
    description:
      'We consider both architectural appearance and the practical requirements of execution.',
  },
  {
    title: 'Commitment to Innovation',
    description:
      'We encourage creative design approaches, specialized materials, and appropriate construction technologies.',
  },
];

export const PROJECT_SECTORS = [
  {
    title: 'Hospitality & Resorts',
    description:
      'Distinctive resort buildings, themed accommodation, architectural attractions, and outdoor environments.',
  },
  {
    title: 'Tourism & Entertainment',
    description:
      'Themed structures, visitor attractions, sculptural landmarks, and immersive architectural concepts.',
  },
  {
    title: 'Residential Developments',
    description:
      'Customized residences, nature-inspired architecture, artistic villas, and distinctive residential features.',
  },
  {
    title: 'Commercial Developments',
    description:
      'Architectural concepts and specialized building features that establish a recognizable identity.',
  },
  {
    title: 'Cultural & Institutional Projects',
    description:
      'Creative architectural concepts, landmark features, and public-facing environments.',
  },
  {
    title: 'Public Spaces & Landscapes',
    description:
      'Artistic outdoor installations, themed landscape features, and architectural elements for public environments.',
  },
];

export const MISSION_POINTS = [
  'Transform imaginative architectural concepts into practical construction solutions.',
  'Integrate artistic creativity with engineering knowledge.',
  'Develop distinctive and functional architectural environments.',
  'Promote innovation in construction materials, methods, and technologies.',
  'Maintain quality, safety, and technical integrity throughout project development.',
  'Deliver value through coordinated design, engineering, and construction services.',
  'Build long-term relationships through transparency, professionalism, and commitment.',
];

export const FAQ_ITEMS = [
  {
    question: 'What services does Dynamic Design and Construction provide?',
    answer:
      'Dynamic Design and Construction Pvt. Ltd. specializes in architectural design, engineering consultancy, artistic and themed construction, landscape-related design, and construction contracts.',
  },
  {
    question: 'What makes Dynamic Design and Construction different?',
    answer:
      'Our defining approach is the integration of artistic creativity with architectural design, engineering considerations, and practical construction methods, particularly for distinctive and unconventional architectural forms.',
  },
  {
    question: 'Can you develop a building from an artistic concept or sketch?',
    answer:
      'Yes. Artistic concepts and preliminary sketches can form the starting point for architectural development, including concept refinement, 3D visualization, technical feasibility assessment, and detailed design development.',
  },
  {
    question: 'Do you undertake themed architectural projects?',
    answer:
      'Yes. Themed and artistic construction is a principal focus of the company’s stated services. Scope and responsibilities are agreed for each project.',
  },
  {
    question: 'Can you undertake both design and construction?',
    answer:
      'The company offers architectural design, engineering consultancy, and construction contracting services. The precise division of responsibilities is agreed for each project.',
  },
  {
    question: 'Can you work with existing architects and engineering consultants?',
    answer:
      'Projects can accommodate collaboration with external architects, engineers, specialist designers, and stakeholders, subject to agreed responsibilities.',
  },
  {
    question: 'Do you undertake projects outside your home city?',
    answer:
      'Availability depends on location, project requirements, resources, and commercial arrangements. Contact the company to discuss the proposed location.',
  },
  {
    question: 'How can I request a project consultation?',
    answer:
      'Use the project inquiry form to prepare an email with the location, intended use, design concept and expected schedule. You can attach a sketch or drawing before sending.',
  },
];
