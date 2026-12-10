export type NavLink = { label: string; href: string };

export type Service = {
  number: string;
  name: string;
  description: string;
};

export type ProjectImage = { src: string; alt: string };

export type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  /** Honest label: completed case study, concept, live project, etc. */
  status: string;
  summary: string;
  images: ProjectImage[];
  cover?: { accent: string; tags: string[] };
};

export type MarqueeImage = { src: string; alt: string };

export const profile = {
  name: 'Prince Mwanda',
  role: 'Product Designer & Digital Creative',
  location: 'Victoria Falls, Zimbabwe',
  discipline: 'UI/UX Design · Graphic Design · AI & Technology',
  tagline:
    'Designing experiences. Solving problems. Exploring possibilities with technology.',
  /*
   * TODO: replace with Prince's real address. It is intentionally an
   * example-domain placeholder and is never printed on the page  -  it only
   * backs the "Contact Me" button.
   */
  email: 'hello@example.com',
  heroLine:
    'a product designer crafting striking and meaningful digital experiences',
  about: `I'm Prince Mwanda, a product designer and digital creative based in Victoria Falls, Zimbabwe. I turn ideas into meaningful digital experiences by combining user-centred thinking, strong visual communication and AI-powered tools to solve real problems. I believe in purpose, simplicity and innovation, and I enjoy working with people who want to stand out and present their best. Let's build something meaningful together!`,
};

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const services: Service[] = [
  {
    number: '01',
    name: 'Product Design',
    description:
      'End-to-end product concepts  -  problem framing, user research, personas, journey maps, information architecture and user flows that turn an idea into a workable product.',
  },
  {
    number: '02',
    name: 'UI/UX Design',
    description:
      'Wireframes, interactive prototypes and usable interfaces built on design systems, usability testing and heuristic evaluation, so the experience holds up once it ships.',
  },
  {
    number: '03',
    name: 'Brand & Graphic Design',
    description:
      'Cohesive visual identities  -  logo, typography, colour and stationery  -  plus posters, social campaigns and print-ready marketing material that communicate a clear presence.',
  },
  {
    number: '04',
    name: 'AI-Assisted Design & Development',
    description:
      'Prompt engineering, AI-assisted research, ideation, content development and website building that speed up the workflow without handing over creative direction.',
  },
  {
    number: '05',
    name: 'Web Design',
    description:
      'Clean, responsive, conversion-focused websites with careful attention to layout, typography, content structure and the experience of the person using them.',
  },
];

export const marqueeImages: MarqueeImage[] = [
  { src: '/images/psm-vogue-wear.webp', alt: 'PSM Vogue Wear event poster' },
  { src: '/images/lewis-hamilton.webp', alt: 'Formula 1 social poster' },
  { src: '/images/neatly-social-kit.webp', alt: 'Neatly social media templates' },
  { src: '/images/kavyn-identity.webp', alt: 'KAVYN brand stationery' },
  { src: '/images/belle-ross-editorial.webp', alt: 'Belle Ross magazine spread' },
  { src: '/images/psm-foods-burger.webp', alt: 'PSM Foods burger social advert' },
  { src: '/images/hm-kids-childrens-day.webp', alt: 'Kids retail social campaign' },
  { src: '/images/wildbridge-app.webp', alt: 'WildBridge mobile concept' },
  { src: '/images/kavyn-brochure.webp', alt: 'KAVYN brochure design' },
  { src: '/images/bellingham-england.webp', alt: 'England football social poster' },
  { src: '/images/hm-kids-girl-child.webp', alt: 'Social campaign for International Day of the Girl Child' },
  { src: '/images/social-campaign-mockup.webp', alt: 'Instagram campaign mockups' },
  { src: '/images/neatly-identity.webp', alt: 'Neatly brand stationery' },
  { src: '/images/kavyn-stationery.webp', alt: 'KAVYN identity flat lay' },
];

export const projects: Project[] = [
  {
    id: 'wildbridge',
    number: '01',
    name: 'WildBridge',
    category: 'Product Design · Wildlife Conservation',
    status: 'Concept',
    summary:
      'A community-driven product concept that bridges people and wildlife in Victoria Falls  -  research, personas and flows through to mobile UI exploration.',
    images: [
      {
        src: '/images/wildbridge-app.webp',
        alt: 'WildBridge mobile app concept shown on a phone resting on concrete',
      },
    ],
  },
  {
    id: 'zimparks',
    number: '02',
    name: 'ZimParks Redesign',
    category: 'UX Research · Website Redesign',
    status: 'Case Study',
    summary:
      'A usability-led redesign of the ZimParks website: heuristic evaluation, interviews, affinity mapping, information architecture and a component-based UI kit.',
    images: [],
    cover: {
      accent: '#4E8C6A',
      tags: ['Heuristics', 'Interviews', 'IA', 'Wireframes', 'UI kit'],
    },
  },
  {
    id: 'chiccos',
    number: '03',
    name: "Chicco's Tours",
    category: 'AI-Assisted Web Design · Tourism',
    status: 'Live Project',
    summary:
      'A tourism website designed and built with AI-assisted tools  -  concept, content structure and visual direction shaped end to end.',
    images: [],
    cover: {
      accent: '#C9763C',
      tags: ['Concept', 'Content structure', 'Prompting', 'Web design'],
    },
  },
  {
    id: 'neatly',
    number: '04',
    name: 'Neatly',
    category: 'Brand Identity · Graphic Design',
    status: 'Brand Concept',
    summary:
      'A document and print services brand for students and young professionals  -  identity, stationery and a social template system built around "Neat work. On time."',
    images: [
      {
        src: '/images/neatly-template-a.webp',
        alt: 'Neatly social media template for academic and career support',
      },
      {
        src: '/images/neatly-identity.webp',
        alt: 'Neatly letterhead and stationery mockup',
      },
      {
        src: '/images/neatly-social-kit.webp',
        alt: 'Neatly social media template kit laid out as a grid',
      },
    ],
  },
  {
    id: 'kavyn',
    number: '05',
    name: 'KAVYN',
    category: 'SaaS Concept · UI/UX',
    status: 'SaaS Concept',
    summary:
      'A unified platform concept that brings small-business customer conversations and marketing from WhatsApp, Instagram, email and web into one place.',
    images: [
      {
        src: '/images/kavyn-brochure.webp',
        alt: 'KAVYN brochure design on a blue background',
      },
      {
        src: '/images/kavyn-stationery.webp',
        alt: 'KAVYN letterhead and stationery flat lay',
      },
      {
        src: '/images/kavyn-identity.webp',
        alt: 'KAVYN business cards and brand collateral',
      },
    ],
  },
];
