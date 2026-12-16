import { assetUrl } from '../utils/assetUrl';

export const THEMED_PROJECTS = [
  {
    id: 'rock-house',
    title: 'Rock House',
    caption: 'Site photograph',
    image: assetUrl('assets/rock-facade.webp'),
    alt: 'Rock-form façade under construction with openings between sculpted piers',
    description:
      'A cottage shaped around sculpted rock forms, layered stone textures and recessed openings. Lighting can pick out the rock surfaces around the entrance, terrace and interiors.',
  },
  {
    id: 'mud-house',
    title: 'Mud House',
    caption: 'Design visualisation',
    image: assetUrl('assets/mud-house.webp'),
    alt: 'Illustration of a mud house with a shaded veranda and textured earthen walls',
    description:
      'Earth-toned walls, lime or earthen finishes, timber accents and shaded verandas draw on vernacular building traditions. Deep roof overhangs and raised plinths help protect exposed finishes during the monsoon.',
  },
  {
    id: 'avatar-house',
    title: 'Avatar-Themed House',
    caption: 'Design visualisation',
    image: assetUrl('assets/avatar-house-waterfall.webp'),
    alt: 'Photorealistic visualisation of the Avatar-themed forest retreat with sculpted root supports, planted roofs and waterfalls over a lagoon at sunset',
    description:
      'A fantasy forest retreat with root-like forms, curved openings, tropical planting and soft, bioluminescence-inspired lighting. The theme can extend from the entrance and façade to custom interior features.',
    extraImage: {
      src: assetUrl('assets/avatar-house.webp'),
      label: 'View the cottage design',
      title: 'Avatar-Themed Cottage Design',
    },
  },
  {
    id: 'eagle-house',
    title: 'Eagle House',
    caption: 'Design visualisation',
    image: assetUrl('assets/eagle-close.webp'),
    alt: 'Eagle House concept showing the wing-shaped roof and eagle sculpture',
    description:
      'A landmark building with a wing-shaped roof and a wide glazed frontage. The form can frame a resort arrival or shelter a reception, lounge or gathering space.',
  },
];

export const THEMED_CAPABILITIES = [
  {
    title: 'Themed Buildings: Architecture That Tells a Story',
    description:
      'Themed buildings combine architecture with a recognizable concept, narrative, or artistic identity. They may incorporate unusual shapes, sculptural features, specialized finishes, and immersive spatial arrangements.',
    points: [
      'Theme parks',
      'Tourist attractions',
      'Resorts and hospitality developments',
      'Entertainment facilities',
      'Cultural destinations',
      'Visitor centers',
      'Exhibition environments',
      'Destination architecture',
    ],
  },
  {
    title: 'Sculptural Architecture: When Buildings Become Works of Art',
    description:
      'Sculptural architecture transforms conventional building forms into expressive three-dimensional compositions.',
    points: [
      'Organic building geometries',
      'Curved and flowing roof forms',
      'Large-scale sculptural elements',
      'Nature-inspired architecture',
      'Animal-inspired architectural forms',
      'Artistic façades',
      'Customized architectural features',
      'Landmark structures',
    ],
  },
  {
    title: 'Rockwork and Nature-Inspired Structures',
    description:
      'Inspired by Nature. Created Through Design. Natural landscapes provide inspiration for unique architectural environments.',
    points: [
      'Artificial rock formations',
      'Rock-themed cottages',
      'Cave-inspired environments',
      'Landscape rock features',
      'Waterfall structures',
      'Themed resort environments',
      'Nature-inspired architectural installations',
    ],
  },
  {
    title: 'Landmark and Iconic Structures',
    description:
      'Creating Architecture That Becomes a Destination. Iconic structures can establish a strong identity for developments, institutions, public spaces, and tourism destinations.',
    points: [
      'Architectural landmarks',
      'Entrance monuments',
      'Sculptural installations',
      'Themed gateways',
      'Cultural structures',
      'Tourism attractions',
      'Signature architectural features',
    ],
    note: 'For themed and sculptural projects, the selected concept must be integrated with architectural functionality, structural feasibility, appropriate materials, fabrication, and long-term performance.',
  },
];

export const THEMED_SKETCHES = [
  {
    title: 'Planted rock façade sketch',
    subtitle: 'Concept sketch',
    image: assetUrl('assets/planted-rock-facade-sketch.jpg'),
    alt: 'Hand-drawn concept of a rock façade with planted roofs and blue glazing',
    submitted: true,
  },
  {
    title: 'Avatar-Themed House design views',
    subtitle: 'Design visualisation',
    image: assetUrl('assets/avatar-house-design-views.jpg'),
    alt: 'Three views of a forest retreat with a planted roof, cascading waterfalls and a lagoon',
    submitted: true,
  },
];

export const LANDSCAPE_SERVICES = [
  {
    title: 'Architectural Landscaping',
    description:
      'Integration of landscape features with building architecture, circulation areas, and outdoor spaces.',
  },
  {
    title: 'Themed Landscapes',
    description:
      'Creative outdoor environments developed around artistic, cultural, or nature-inspired concepts.',
  },
  {
    title: 'Water Features',
    description:
      'Design integration of decorative fountains, waterfalls, reflective pools, and other architectural water features.',
  },
  {
    title: 'Sculptural Landscape Elements',
    description:
      'Artistic installations, customized outdoor structures, and sculptural features.',
  },
  {
    title: 'Outdoor Recreational Environments',
    description:
      'Landscape concepts for resorts, hospitality developments, recreational spaces, and visitor destinations.',
  },
  {
    title: 'Landscape Lighting Integration',
    description:
      'Coordination of lighting concepts to highlight architectural features, landscape elements, circulation routes, and outdoor environments.',
  },
];

export const LANDSCAPE_GALLERY = [
  {
    title: 'Miyawaki forest walk',
    image: assetUrl('assets/forest-walk-preview.webp'),
    alt: 'Stepping stones beneath a dense woodland canopy',
  },
  {
    title: 'Forest glamping',
    image: assetUrl('assets/forest-tents-preview.webp'),
    alt: 'Canvas tents set beside a stone path through layered planting',
  },
  {
    title: 'Poolside stage',
    image: assetUrl('assets/poolside-stage-preview.webp'),
    alt: 'Outdoor stage framed by tropical foliage and a lawn',
  },
  {
    title: 'Bonfire garden',
    image: assetUrl('assets/bonfire-preview.webp'),
    alt: 'Circular seating around a fire pit under trees',
  },
  {
    title: 'Open-air amphitheatre',
    image: assetUrl('assets/amphitheatre-preview.webp'),
    alt: 'Woodland stage with curved rows of timber seating',
  },
  {
    title: 'Outdoor cinema lawn',
    image: assetUrl('assets/cinema-lawn-preview.webp'),
    alt: 'Garden screen and covered seating framed by tropical plants',
  },
  {
    title: 'Tree-lined parking',
    image: assetUrl('assets/parking-preview.webp'),
    alt: 'Shaded parking and driveway with tropical planting at the edge',
  },
  {
    title: 'Kaivalya central roundabout',
    image: assetUrl('assets/roundabout-preview.webp'),
    alt: 'Planted arrival island with sculpted rockwork and a waterfall',
  },
  {
    title: 'Equestrian garden from above',
    image: assetUrl('assets/horse-aerial-preview.webp'),
    alt: 'Aerial view of horse sculptures with a pergola and planted water feature',
  },
  {
    title: 'Equestrian garden at ground level',
    image: assetUrl('assets/horse-front-preview.webp'),
    alt: 'Horse sculptures framed by a timber pergola and low cascades',
  },
  {
    title: 'Equestrian arrival plaza',
    image: assetUrl('assets/horse-plaza-preview.webp'),
    alt: 'Horse and chariot sculpture above a terraced garden fountain',
  },
  {
    title: 'Woodland pavilion from above',
    image: assetUrl('assets/garden-aerial-preview.webp'),
    fullImage: assetUrl('assets/garden-aerial.webp'),
    alt: 'Aerial rendering of a pavilion, screening lawn and ponds among trees',
  },
  {
    title: 'Woodland screening pavilion',
    image: assetUrl('assets/garden-pavilion-preview.webp'),
    alt: 'Covered seating overlooking a garden screen and lily pond',
  },
  {
    title: 'Woodland pavilion layout',
    image: assetUrl('assets/garden-model-preview.webp'),
    alt: 'Oblique aerial visualisation of trees, curved paths, ponds and a garden pavilion',
  },
];

export const PORTFOLIO_GALLERY = [
  {
    id: 'eagle-house',
    category: 'Iconic & Concept',
    title: 'Eagle House — Front Elevation',
    subtitle: 'Design visualisation',
    image: assetUrl('assets/eagle-front.webp'),
    alt: 'Eagle House concept with a sweeping wing-shaped roof and glazed frontage',
  },
  {
    category: 'Iconic & Concept',
    title: 'Eagle House — Aerial Context',
    subtitle: 'Design visualisation',
    image: assetUrl('assets/eagle-aerial.webp'),
    alt: 'Aerial view of the Eagle House concept within its landscape setting',
  },
  {
    category: 'Iconic & Concept',
    title: 'Eagle House — Design Studies',
    subtitle: 'Multi-angle study',
    image: assetUrl('assets/eagle-views.webp'),
    alt: 'Eagle House design studies from multiple perspectives',
  },
  {
    category: 'Themed & Rockwork',
    title: 'Avatar-Themed House',
    subtitle: 'Design visualisation',
    image: assetUrl('assets/avatar-house.webp'),
    alt: 'Avatar-themed forest cottage concept with organic root-like supports',
  },
  {
    category: 'Themed & Rockwork',
    title: 'Avatar-Themed House — Design Views',
    subtitle: 'Three-view composition',
    image: assetUrl('assets/avatar-house-design-views.jpg'),
    alt: 'Three views of a forest retreat with a planted roof, cascading waterfalls and a lagoon',
    submitted: true,
  },
  {
    category: 'Themed & Rockwork',
    title: 'Rock House',
    subtitle: 'Themed cottage study',
    image: assetUrl('assets/rock-house.webp'),
    alt: 'Sculpted rock-themed cottage integrated with stone forms',
  },
  {
    category: 'Themed & Rockwork',
    title: 'Planted Rock Façade Sketch',
    subtitle: 'Concept sketch',
    image: assetUrl('assets/planted-rock-facade-sketch.jpg'),
    alt: 'Hand-drawn concept of a rock façade with planted roofs and blue glazing',
    submitted: true,
  },
  {
    category: 'Themed & Rockwork',
    title: 'Tree & Rock Study',
    subtitle: 'Sculptural material study',
    image: assetUrl('assets/tree-rock-study.webp'),
    alt: 'Combined tree-form and sculpted rockwork architectural study',
  },
  {
    category: 'Water & Woodland',
    title: 'Waterfall Feature — Concept',
    subtitle: 'Water & rockwork design',
    image: assetUrl('assets/waterfall.webp'),
    alt: 'Architectural waterfall and sculpted rockwork concept visualisation',
  },
  {
    category: 'Water & Woodland',
    title: 'Waterfall & Rockwork — Site Execution',
    subtitle: 'Site photograph',
    image: assetUrl('assets/waterfall-site.webp'),
    alt: 'Waterfall and rockwork during construction on site',
  },
  {
    category: 'Water & Woodland',
    title: 'Woodland Timber Installation',
    subtitle: 'External design reference · Xiaohongshu ID 7411561700',
    image: assetUrl('assets/woodland-timber-installation.jpg'),
    alt: 'A circular timber sculpture framed by trees and stepped log seating',
    submitted: true,
  },
];
