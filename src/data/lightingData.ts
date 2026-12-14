import heroChandelierImg from '../assets/images/hero_sky_city_chandelier_1797266087749.jpg';
import chandelierLinearBrassImg from '../assets/images/chandelier_linear_brass_1797266089112.jpg';
import chandelierCascadingCrystalImg from '../assets/images/chandelier_cascading_crystal_1797266087775.jpg';
import wallSconceAlabasterImg from '../assets/images/wall_sconce_alabaster_1797266087766.jpg';
import smartElectricalArchitecturalImg from '../assets/images/smart_electrical_architectural_1797266089085.jpg';
import atelierCraftsmanshipBrassImg from '../assets/images/atelier_craftsmanship_brass_1797266088379.jpg';

export const HERO_CHANDELIER_IMAGE = heroChandelierImg;
export const SMART_ELECTRICAL_IMAGE = smartElectricalArchitecturalImg;
export const ATELIER_CRAFT_IMAGE = atelierCraftsmanshipBrassImg;

export interface ChandelierPiece {
  id: string;
  code: string;
  name: string;
  category: 'Grand Foyers' | 'Dining Pendants' | 'Wall Sconces' | 'Bespoke Rings';
  subtitle: string;
  dimensions: string;
  wattage: string;
  kelvin: string;
  cri: string;
  finish: string;
  material: string;
  dimming: string;
  priceGuide: string;
  image?: string;
  illustrationVariant?: 'ring' | 'monolith';
  description: string;
  electricalNote: string;
}

export const WHATSAPP_DISPLAY = '0813 401 8594';
export const WHATSAPP_NUMBER = '2348134018594';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CHANDELIER_COLLECTION: ChandelierPiece[] = [
  {
    id: 'solaris-cascade',
    code: 'SC-01',
    name: 'Solaris Cascading Crystal Atrium',
    category: 'Grand Foyers',
    subtitle: 'Double-height spiral optical crystal & brushed brass suspension',
    dimensions: '1400 mm dia × 4200 mm drop',
    wattage: '185 W LED Array',
    kelvin: '2700K Warm Gold',
    cri: '97 CRI / R9 92',
    finish: 'Unlacquered Champagne Brass',
    material: 'Hand-blown Fluted Bohemian Crystal & Solid Brass',
    dimming: 'DALI-2 / KNX / 0–10V',
    priceGuide: 'Custom Commission',
    image: chandelierCascadingCrystalImg,
    description:
      'Engineered for double-height foyers, spiral staircases, and flagship hotel lobbies. Each fluted glass cylinder refracts warm directional LED light without glare, anchored by a precision-balanced brass helix frame.',
    electricalNote:
      'Includes concealed ceiling transformer box, dual-circuit redundancy, and optional motorized maintenance winch rated to 250 kg.',
  },
  {
    id: 'atelier-linear-alabaster',
    code: 'SC-02',
    name: 'Vespera Linear Alabaster',
    category: 'Dining Pendants',
    subtitle: 'Monolithic stone diffuser framed in brushed architectural brass',
    dimensions: '1800 mm × 240 mm × 950 mm drop',
    wattage: '68 W Linear Core',
    kelvin: '2700K–3000K Tunable',
    cri: '96 CRI / R9 90',
    finish: 'Brushed Champagne Brass',
    material: 'Carved Spanish Alabaster & Machined Brass',
    dimming: 'Phase-Cut & DALI-2',
    priceGuide: '₦2,850,000',
    image: chandelierLinearBrassImg,
    description:
      'Designed specifically to float above limestone dining tables, executive boardrooms, and kitchen islands. Natural veining in each hand-selected alabaster block creates a singular, tranquil luminous signature.',
    electricalNote:
      'Remote constant-current flicker-free driver with 1% deep dimming capability and concealed stainless aircraft-cable power suspension.',
  },
  {
    id: 'nocturne-cascade-double',
    code: 'SC-03',
    name: 'Aurelia Rain Column',
    category: 'Grand Foyers',
    subtitle: 'Vertical raindrop crystal array for contemporary glass pavilions',
    dimensions: '1100 mm dia × 3600 mm drop',
    wattage: '210 W High-Output',
    kelvin: '2400K–2700K Dim-to-Warm',
    cri: '97 CRI / R9 94',
    finish: 'Burnished Satin Brass',
    material: 'Optical Prism Rods & Low-Iron Crystal Droplets',
    dimming: 'DALI-2 / Lutron HomeWorks',
    priceGuide: '₦6,400,000',
    image: heroChandelierImg,
    description:
      'Over 140 individually tensioned brass stems terminate in solid optical crystal teardrops. Crafted to preserve sightlines through panoramic windows while anchoring tall living volumes after dusk.',
    electricalNote:
      'Supplied with numbered modular canopy harness for rapid on-site electrical termination and thermal-managed aluminum driver plate.',
  },
  {
    id: 'monolith-wall-sconce',
    code: 'SC-04',
    name: 'Kanso Carved Stone Sconce',
    category: 'Wall Sconces',
    subtitle: 'Up-and-down architectural wall grazer in alabaster & aged bronze',
    dimensions: '160 mm × 380 mm × 110 mm depth',
    wattage: '18 W Dual Optic',
    kelvin: '2700K Candlelight',
    cri: '95 CRI',
    finish: 'Oil-Rubbed Dark Bronze',
    material: 'Honed Alabaster & Patinated Brass Frame',
    dimming: 'TRIAC / ELV / DALI',
    priceGuide: '₦640,000',
    image: wallSconceAlabasterImg,
    description:
      'Casts balanced upward and downward cones of warm architectural wash across limewash, travertine, or timber paneling while diffusing a soft ambient glow through solid translucent stone.',
    electricalNote:
      'Direct flush backbox mounting with integrated miniature driver; IP44 damp-rated variant available for spa suites and covered terraces.',
  },
  {
    id: 'halo-orbital-ring',
    code: 'SC-05',
    name: 'Halo Concentric Suspension',
    category: 'Bespoke Rings',
    subtitle: 'Triple-tier razor-profile brass rings with 360-degree micro-optics',
    dimensions: '1600 mm / 1100 mm / 650 mm rings',
    wattage: '132 W Seamless Ring',
    kelvin: '2700K–4000K Tunable White',
    cri: '96 CRI',
    finish: 'Champagne Gold or Matte Obsidian',
    material: 'Extruded Architectural Aluminum & Silicone Opal Diffuser',
    dimming: 'KNX / DALI-2 DT8',
    priceGuide: '₦3,900,000',
    illustrationVariant: 'ring',
    description:
      'A weightless geometric study in pure circular geometry. Ideal for minimalist penthouses, gallery lounges, and modern boardrooms seeking uniform shadowless illumination without visual bulk.',
    electricalNote:
      'Coaxial low-voltage suspension eliminates visible power cords; synchronized DT8 tunable white shifting via wall keypad or mobile scene.',
  },
  {
    id: 'obelisk-vertical-pendant',
    code: 'SC-06',
    name: 'Celestia Vertical Triad',
    category: 'Dining Pendants',
    subtitle: 'Cluster of three slender fluted brass and glass light tubes',
    dimensions: '480 mm canopy × 2100 mm staggered drop',
    wattage: '45 W Precision Array',
    kelvin: '2700K Warm',
    cri: '96 CRI',
    finish: 'Brushed Brass & Smoked Glass',
    material: 'Solid Machined Brass & Borosilicate Diffusers',
    dimming: 'Phase-Cut / 0–10V',
    priceGuide: '₦1,950,000',
    illustrationVariant: 'monolith',
    description:
      'Quiet vertical punctuation for stairwell landings, bedside reading drops, and intimate lounge corners. Delivers crisp downward task light paired with softened 360-degree lateral diffusion.',
    electricalNote:
      'Individual drop heights lock effortlessly at canopy with integrated 6kV surge protection.',
  },
];

export interface LightingScene {
  id: string;
  label: string;
  kelvin: string;
  dimLevel: number;
  wattDraw: string;
  amps: string;
  lux: string;
  moodTitle: string;
  description: string;
  filterCss: string;
  tintOverlay: string;
}

export const LIGHTING_SCENES: LightingScene[] = [
  {
    id: 'amber-dusk',
    label: '2400K Amber Dusk',
    kelvin: '2400K',
    dimLevel: 35,
    wattDraw: '48 W',
    amps: '0.21 A',
    lux: '140 lx',
    moodTitle: 'Evening Hospitality & Lounge Calm',
    description:
      'Warm candlelight spectrum engineered for late-evening relaxation, suppressing harsh blue wavelengths while enriching travertine and timber textures.',
    filterCss: 'brightness(0.68) sepia(0.32) saturate(1.18) contrast(1.06)',
    tintOverlay: 'rgba(176, 118, 45, 0.22)',
  },
  {
    id: 'warm-salon',
    label: '2700K Warm Salon',
    kelvin: '2700K',
    dimLevel: 70,
    wattDraw: '96 W',
    amps: '0.42 A',
    lux: '310 lx',
    moodTitle: 'Residential Living & Formal Dining',
    description:
      'Our signature architectural baseline. Renders skin tones, fine art, and crystal refraction with 97 CRI fidelity and zero stroboscopic flicker.',
    filterCss: 'brightness(0.88) sepia(0.14) saturate(1.05) contrast(1.02)',
    tintOverlay: 'rgba(201, 167, 110, 0.10)',
  },
  {
    id: 'gallery-neutral',
    label: '3000K Gallery Neutral',
    kelvin: '3000K',
    dimLevel: 85,
    wattDraw: '118 W',
    amps: '0.51 A',
    lux: '420 lx',
    moodTitle: 'Art Walls, Foyers & Reception Spaces',
    description:
      'Balanced architectural warmth that keeps white plaster crisp while preserving metallic brass luster across expansive open-plan interiors.',
    filterCss: 'brightness(0.98) saturate(0.98) contrast(1.01)',
    tintOverlay: 'rgba(255, 248, 235, 0.04)',
  },
  {
    id: 'crisp-daylight',
    label: '4000K Crisp Daylight',
    kelvin: '4000K',
    dimLevel: 100,
    wattDraw: '138 W',
    amps: '0.60 A',
    lux: '580 lx',
    moodTitle: 'Architectural Studio & Executive Focus',
    description:
      'High-clarity neutral illumination designed for daytime architectural tasks, showroom inspections, and seamless transitions with natural daylight.',
    filterCss: 'brightness(1.05) saturate(0.88) hue-rotate(-6deg) contrast(1.03)',
    tintOverlay: 'rgba(218, 230, 248, 0.08)',
  },
];

export const ELECTRICAL_CAPABILITIES = [
  {
    index: '01',
    title: 'DALI-2 & KNX Architectural Dimming',
    detail:
      'Flicker-free digital dimming down to 0.1%, keypad scene engraving, and seamless integration with Lutron, Control4, and Savant automation.',
    spec: '0.1% – 100% Deep Dim · 24V / 48V Bus',
  },
  {
    index: '02',
    title: 'Heavy Chandelier Structural Rigging & Hoists',
    detail:
      'Certified ceiling steel reinforcement and silent motorized drop-winches enabling effortless cleaning and driver servicing at up to 14m ceiling heights.',
    spec: 'Up to 450 kg Load · 4x Safety Factor',
  },
  {
    index: '03',
    title: 'Surge-Hardened Distribution & Voltage Stability',
    detail:
      'Dedicated lighting sub-panels with Type 2 surge arresters, RCBO fault isolation, and clean inverter/solar failover wiring to protect optical LED drivers.',
    spec: '6kV Surge Guard · Pure Sine Compatible',
  },
  {
    index: '04',
    title: 'Trimless Architectural Cove & Micro-Track Wiring',
    detail:
      'Concealed plaster-in LED channels, remote ventilated driver closets, and magnetic 48V low-voltage track distribution milled flush into ceilings.',
    spec: 'Zero Visible Trim · Remote Driver Banks',
  },
];

export const ATELIER_STAGES = [
  {
    step: '01. Spatial Photometry & Electrical Audit',
    summary:
      'We review architectural CAD elevations, ceiling slab loads, natural daylight orientation, and existing DB panel capacities to draft a full lux-level and circuit plan.',
    timeline: 'Days 1–4',
  },
  {
    step: '02. Bespoke Brass & Crystal Fabrication',
    summary:
      'Canopies, suspension rings, and solid brass stems are CNC-machined to your exact drop height, paired with hand-selected Bohemian crystal or honed alabaster.',
    timeline: 'Weeks 2–4',
  },
  {
    step: '03. Certified First-Fix & Concealed Rough-In',
    summary:
      'Our licensed electrical engineers install structural anchor plates, fire-rated low-smoke cabling, remote driver enclosures, and flush wall keypads prior to plastering.',
    timeline: 'On-Site Phase',
  },
  {
    step: '04. Precision Rigging & Scene Commissioning',
    summary:
      'Every crystal drop is tensioned and laser-leveled, circuits are megger-tested for insulation integrity, and evening dimming scenes are calibrated on-site.',
    timeline: 'Final Handover',
  },
];

export const MATERIAL_LIBRARY = [
  {
    name: 'Unlacquered Aged Brass',
    origin: 'Precision CNC Solid Bar',
    property: 'Develops subtle architectural patina; 3mm structural wall thickness.',
  },
  {
    name: 'Bohemian Optical Crystal',
    origin: 'Low-Iron Lead-Free Glass',
    property: '99.2% light transmission index with crisp facet refraction.',
  },
  {
    name: 'Carved Spanish Alabaster',
    origin: 'Natural Quarried Stone',
    property: 'Unique mineral veining; warm organic diffusion at 2700K.',
  },
  {
    name: 'Anodized Obsidian Aluminum',
    origin: '6063 Architectural Extrusion',
    property: 'Passive thermal heatsink ensuring 50,000+ hour LED driver life.',
  },
];

export const SIGNATURE_PROJECTS = [
  {
    id: 'ikoyi-atrium',
    title: 'Ikoyi Twin-Atrium Private Residence',
    location: 'Lagos · Residential Commission',
    scope: 'Custom 4.8m Cascading Crystal Chandelier + Full KNX Lighting Control',
    metrics: [
      { label: 'Vertical Drop', value: '4.8 m' },
      { label: 'Energy Reduction', value: '-38%' },
      { label: 'Color Accuracy', value: '97 CRI' },
    ],
    quote:
      'Sky City engineered both the 180 kg ceiling steel cradle and the DALI dimming scenes seamlessly before our marble walls were sealed. At dusk, the atrium feels effortlessly calm.',
    author: 'Arc. Tunde Adeyemi',
    role: 'Principal Architect, Studio Forma Lagos',
  },
  {
    id: 'victoria-island-penthouse',
    title: 'Victoria Island Sky Penthouse',
    location: 'Lagos · Hospitality & Residential',
    scope: 'Vespera Alabaster Dining Series + Trimless Cove & Motorized Hoist',
    metrics: [
      { label: 'Circuits Balanced', value: '24 Zones' },
      { label: 'Dimming Floor', value: '0.5%' },
      { label: 'Commissioning', value: '14 Days' },
    ],
    quote:
      'Previous electrical contractors left our LED strips flickering on the inverter changeover. Sky City re-wired our sub-panel with Type 2 surge arresters and zero-flicker drivers—complete reliability.',
    author: 'Ngozi Okafor',
    role: 'Director of Operations, Meridian Residences',
  },
  {
    id: 'maitama-diplomatic-villa',
    title: 'Maitama Diplomatic Reception Villa',
    location: 'Abuja · Executive Estate',
    scope: 'Halo Concentric Rings + Concealed Gallery Framing Projectors',
    metrics: [
      { label: 'Illuminance Uniformity', value: '350 lx' },
      { label: 'Surge Rating', value: '6 kV SPD' },
      { label: 'Warranty Coverage', value: '5 Years' },
    ],
    quote:
      'From photometric calculation to final laser-leveling of the triple brass rings, their engineering discipline matched the architecture line for line.',
    author: 'Engr. Ibrahim Danjuma',
    role: 'Estate Project Lead, Northern Capital Developments',
  },
];

export const TECHNICAL_SPECS = [
  { parameter: 'Mains Input Rating', specification: '220–240V AC · 50/60Hz (Pure Sine Inverter Ready)' },
  { parameter: 'Optical Color Fidelity', specification: 'CRI 95–97 · R9 > 90 · SDCM < 2 Binning' },
  { parameter: 'Control Protocols', specification: 'DALI-2, KNX, 0–10V, Lutron & Phase-Cut ELV' },
  { parameter: 'Transient Surge Protection', specification: 'Integrated 6kV / 3kA Type 2 SPD per Zone' },
  { parameter: 'Thermal & Ingress Rating', specification: 'IP20 Interior / IP44 Bath & Covered Veranda' },
  { parameter: 'Structural Safety Factor', specification: '4:1 Certified Anchor Load & Aircraft Steel Cable' },
  { parameter: 'Warranty & Aftercare', specification: '5-Year Structural Brass & Electronic Driver Coverage' },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Do you handle both the chandelier supply and complete electrical installation?',
    answer:
      'Yes. Sky City Luxury Light operates as an integrated lighting house and licensed electrical engineering team. We handle architectural load calculations, concealed conduit & rough-in wiring, ceiling steel reinforcement, motorized hoist installation, fixture rigging, and smart keypad programming.',
  },
  {
    id: 'faq-2',
    question: 'Can your chandeliers and LED drivers run safely on solar inverters and generators?',
    answer:
      'Every luminaire is fitted with wide-tolerance constant-current drivers (180V–265V) and dedicated surge suppression to eliminate flickering or driver burnout during generator/inverter switchovers.',
  },
  {
    id: 'faq-3',
    question: 'Can chandelier drop lengths, diameters, and brass finishes be customized?',
    answer:
      'Yes. Every foyer and dining suspension is fabricated to your ceiling height and table dimensions. Standard drops adjust from 600 mm to 14 meters, with finishes in Unlacquered Champagne Brass, Satin Nickel, Oil-Rubbed Bronze, or Matte Obsidian.',
  },
  {
    id: 'faq-4',
    question: 'How is a 4-meter high chandelier cleaned or serviced after installation?',
    answer:
      'For ceilings above 4.2 meters, we recommend our concealed motorized chandelier lift system. With a key-switch operation, the entire fixture lowers smoothly to floor level for effortless crystal cleaning and then locks mechanically back into place.',
  },
  {
    id: 'faq-5',
    question: 'What lead time should architects and homeowners plan for?',
    answer:
      'In-stock dining pendants and wall sconces ship and install within 3–5 business days. Custom multi-tier atrium chandeliers and DALI-2 automated projects typically require 3–5 weeks from photometric sign-off to commissioning.',
  },
  {
    id: 'faq-6',
    question: 'How do I book a site assessment or request a quick quote?',
    answer:
      'Use the consultation form below or tap the WhatsApp concierge widget (0813 401 8594) to send your room dimensions, ceiling height, or architectural floor plan directly to our lead lighting engineer.',
  },
];
