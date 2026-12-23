export { responsiveSrcset, avifPath } from '../utils/images';

export interface Slide {
  num: string;
  titleLine1: string;
  titleLine2: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaLabel: string;
  href: string;
  realImg: string;
  bgWidth: number;
  bgHeight: number;
  alt: string;
  personImg?: string;
  personAlt?: string;
  personWidth?: number;
  personHeight?: number;
  personTiers?: number[];
  personSizes?: string;
  titleLineHeight?: number;
  subtitleLineHeight?: number;
  titleFontScale?: number;
  ctaMarginTop?: string;
  tagLine?: string;
  introImg?: string;
  introAlt?: string;
  introBgWidth?: number;
  introBgHeight?: number;
  particles?: {
    count: number;
    sizeMin: number;
    sizeMax: number;
    colors: string[];
    speedMin: number;
    speedMax: number;
    centerConcentration: boolean;
    concentration?: number;
    opacityBase: number;
  };
}

export interface Service {
  id: string;
  title: string;
  desc: string;
  href: string;
  realImg: string;
  alt: string;
  imgWidth: number;
  imgHeight: number;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  href: string;
  realImg: string;
  alt: string;
  imgWidth: number;
  imgHeight: number;
  objectPosition?: string;
}

export const slides: Slide[] = [
  {
    num: '01',
    titleLine1: 'We Craft Moments',
    titleLine2: 'Not Just Spaces',
    subtitleLine1: 'Every project starts with a story',
    subtitleLine2: 'we want people to feel.',
    tagLine: 'Exhibition Design & Build in Taiwan',
    ctaLabel: 'VIEW PORTFOLIO',
    href: './portfolio',
    realImg: '/images/letsuan-hero-slide1-marine-illusion-bg-letsuan-design.jpg',
    bgWidth: 4560,
    bgHeight: 3440,
    alt: 'Visitors at the Masters of Marine Illusion exhibition in a dim blue-lit gallery of illuminated marine display cases',
  },
  {
    num: '02',
    titleLine1: 'Exhibitions Come Down.',
    titleLine2: "Memories Don't.",
    subtitleLine1: 'We design spaces people can walk into and experience,',
    subtitleLine2: 'not spaces meant only to be seen.',
    ctaLabel: 'OUR STORY',
    href: './about',
    particles: {
      count: 108,
      sizeMin: 0.3,
      sizeMax: 2.1,
      colors: ['#7ec8e3', '#a0d8ff', '#c2e6ff', '#6bb6d6'],
      speedMin: 0.25,
      speedMax: 0.9,
      centerConcentration: true,
      concentration: 45,
      opacityBase: 0.85,
    },
    realImg: '/images/letsuan-hero-slide2-blue-floral-installation-letsuan-design.jpg',
    bgWidth: 2560,
    bgHeight: 1440,
    alt: 'Blue floral light installation with cascading illuminated strands and scattered petals',
    personImg: '/images/letsuan-hero-slide2-woman-cutout-letsuan-design.png',
    personAlt: 'Woman in an iridescent holographic ruffled gown, side profile looking upward, cut out',
    personWidth: 696,
    personHeight: 1133,
    personTiers: [348],
    personSizes: '(min-width: 901px) 20vw, 60vw',
  },
  {
    num: '03',
    titleLine1: 'One Team',
    titleLine2: 'Start to Finish',
    subtitleLine1: 'From design to completion,',
    subtitleLine2: 'we hold the same standard throughout.',
    ctaLabel: 'HOW WE WORK',
    href: './what-we-do',
    realImg: '/images/letsuan-hero-slide3-fossil-hall-bg-letsuan-design.jpg',
    bgWidth: 4944,
    bgHeight: 2160,
    alt: 'Curved museum exhibition hall with fossil skeletons displayed in glass cases along both sides of the corridor',
    introImg: '/images/letsuan-hero-slide3-speedstreak-bg-letsuan-design.jpg',
    introAlt: 'Abstract vertical motion-blur light streaks in blue tones',
    introBgWidth: 4944,
    introBgHeight: 4000,
    personImg: '/images/letsuan-hero-slide3-worker-cutout-letsuan-design.png',
    personAlt: 'Construction worker in white hard hat and safety glasses, side profile portrait, cut out',
    personWidth: 3840,
    personHeight: 2477,
    personTiers: [800, 1200, 1920],
    personSizes: '(min-width: 901px) 75vw, 100vw',
  },
];

export const services: Service[] = [
  { id: 'curatorial', title: 'Curatorial Services', desc: "A good exhibition needs more than objects on display. We build the curatorial framework underneath it, the concept, the research and the storyline, so a museum or brand walks into opening day with a show that actually holds together. Doing this for museums and cultural venues since 2010 means we know where an exhibition idea tends to fall apart, and how to catch it early.", href: './project-air-force-academy', realImg: '/images/air-force-academy-eagle-sculpture-installation-with-archway-letsuan-design.jpg', alt: 'R.O.C. Air Force Academy 90th Founding Anniversary — Eagle sculpture installation with archway feature wall', imgWidth: 800, imgHeight: 400 },
  { id: 'exhibition', title: 'Exhibition Design', desc: "From museum exhibition design to interactive exhibits, an exhibition lives or dies on how it moves people through it. We design the storyline, the lighting and the interactive pieces as one system, not separate vendors bolted together, so a visitor at a museum or aquarium follows the idea without needing a wall of text to explain it.", href: './project-cat-art', realImg: '/images/cat-art-dream-painting-cat-parody-with-visitor-letsuan-design.jpg', alt: "Cat Art Museum — Visitor viewing a gold-framed cat parody reinterpretation of Picasso's The Dream painting", imgWidth: 1376, imgHeight: 1824 },
  { id: 'interior', title: 'Interior Design', desc: "We handle interior design and fit-out for offices, commercial and public spaces in Taiwan. These spaces get used by real people moving through them all day, and that's what we design around. As a licensed interior decorator, we plan layout and circulation first, then finish and materials, so an office or public space works the way people actually move through it, not just how it looks in a rendering.", href: './project-securities-office', realImg: '/images/securities-company-office-design-02-letsuan-design.jpg', alt: 'Securities Company Office waiting area', imgWidth: 750, imgHeight: 400 },
  { id: 'visual', title: 'Visual Design', desc: "A brand only holds together if it looks the same on the entrance sign as it does on the sixth wayfinding panel. We build the identity system, the signage and the environmental graphics as one set, so a visitor recognizes the brand the same way from the front door to the far corner of the building.", href: './project-westernmost-point', realImg: '/images/westernmost-point-taiwan-01-letsuan-design.jpg', alt: 'The Westernmost Point of Taiwan — Westernmost Point of Taiwan entrance', imgWidth: 800, imgHeight: 334 },
  { id: 'construction', title: 'Construction', desc: 'In exhibition fabrication and construction, design and build usually split into two companies pointing fingers at each other when something goes wrong. We keep it one team: we manage factory fabrication and site work directly, specialist trades work under our supervision, and someone accountable is on site from groundbreaking to the final walkthrough.', href: './project-engineering-construction', realImg: '/images/engineering-construction-circular-exhibition-hall-with-central-planter-letsuan-design.jpg', alt: 'Disaster Prevention Hall — Circular exhibition hall with central planter and panel walls', imgWidth: 700, imgHeight: 383 },
];

export const featuredProjects: FeaturedProject[] = [
  { id: 'serialization-anniversary', title: 'Incident in Conan Exhibit', subtitle: '20-Year Serialization Congratulatory Exhibit', category: 'Exhibition', year: '2015–2016', href: './project-serialization-anniversary', realImg: '/images/conan-anniv-kaito-kid-pre-installation-photo-letsuan-design.jpg', alt: 'Kaito Kid figure photographed before installation, ready to be fixed onto the rooftop platform', imgWidth: 2160, imgHeight: 3840, objectPosition: 'center 35%' },
  { id: 'ocean', title: 'Beyond Just an Exhibition—You Are Part of the Art!', subtitle: 'A Breathing Magical Universe of Light and Shadows', category: 'Exhibition', year: '2024', href: './project-beyond-just-an-exhibition', realImg: '/images/beyond-exhibition-visitors-interacting-with-pulsating-valley-letsuan-design.jpg', alt: 'Beyond Just an Exhibition–You Are Part of the Art! — Visitors interacting with Pulsating Valley floor projection among sunflowers', imgWidth: 960, imgHeight: 425 },
  { id: 'notre-dame', title: 'Eternal Notre-Dame', subtitle: 'A Free-Roaming VR Journey Through the Cathedral', category: 'Exhibition', year: '2023–2024', href: './project-notre-dame', realImg: '/images/notre-dame-vr-users-letsuan-design.jpg', alt: "Staff adjusting a visitor's VR headset strap while other visitors wear headsets nearby", imgWidth: 960, imgHeight: 520 },
  { id: 'cat-art', title: 'Cat Art Museum', subtitle: 'A Super-Healing World by Shu Yamamoto', category: 'Exhibition', year: '2024', href: './project-cat-art', realImg: '/images/cat-art-mona-lisa-cat-scene-with-visitor-letsuan-design.jpg', alt: 'Mona Lisa cat scene with visitor seated at desk', imgWidth: 800, imgHeight: 600 },
  { id: 'nmh-highlights', title: 'Treasures of the Collection', subtitle: 'Highlights from the National Museum of History', category: 'Exhibition', year: '2014', href: './project-nmh-highlights', realImg: '/images/nmh-highlights-visitor-glass-display-niches-ceramic-bronze-letsuan-design.jpg', alt: 'Visitor walking past illuminated glass display niches holding ceramic and bronze pieces', imgWidth: 1920, imgHeight: 1284 },
];

export const navMenuItems = [
  { key: 'portfolio', label: 'All Work', href: '/portfolio' },
  { key: 'exhibition', label: 'Exhibition Design', href: '/portfolio?cat=Exhibition+Design' },
  { key: 'interior', label: 'Interior Design', href: '/portfolio?cat=Interior+Design' },
  { key: 'visual', label: 'Visual Design', href: '/portfolio?cat=Visual+Design' },
  { key: 'about', label: 'About', href: '/about' },
  { key: 'what-we-do', label: 'What We Do', href: '/what-we-do' },
  { key: 'contact', label: 'Contact', href: '/contact' },
];

export const navFeaturedItems = [
  { num: '01', title: 'Seeing Is Believing?', meta: 'Masters of Marine Illusion: Mimicry & Camouflage', href: '/project-marine-illusion' },
  { num: '02', title: 'Beyond Just an Exhibition—You Are Part of the Art!', meta: 'Step Into a Breathing Magical Universe of Light and Shadows', href: '/project-beyond-just-an-exhibition' },
  { num: '03', title: 'Eternal Notre-Dame', meta: 'International Debut of the VR Immersive Exhibition in Taiwan', href: '/project-notre-dame' },
  { num: '04', title: 'Cat Art Museum', meta: 'A Super-Healing World by Shu Yamamoto', href: '/project-cat-art' },
  { num: '05', title: 'Incident in Conan Exhibit', meta: 'Congratulatory Exhibit “Conan Exhibit”', href: '/project-serialization-anniversary' },
  { num: '06', title: 'Experience the Yokai World', meta: '100 Stories of Yokai Exhibition', href: '/project-yokai-world' },
  { num: '07', title: 'Treasures of the Collection', meta: 'Highlights from the National Museum of History', href: '/project-nmh-highlights' },
];
