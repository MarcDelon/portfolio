import { Language } from './data';

export interface JourneyItem {
  id: string;
  role: { fr: string; en: string };
  org: string;
  period: string;
  location: string;
  summary: { fr: string; en: string };
  bullets: { fr: string[]; en: string[] };
  tech: string[];
  accentBg: string;
  accentText: string;
  badge: string;
  logo?: string;
  bigNumber?: string;
  bigLabel?: { fr: string; en: string };
}

export const PROFILE = {
  fullName: 'NZENANG TCHOUANTCHEU MARC DELON',
  shortName: 'Marc Delon',
  wordmark: 'MARC DELON',
  email: 'marcnzenang@gmail.com',
  phone: '+237 655 46 26 42',
  phoneHref: 'tel:+237655462642',
  whatsappHref: 'https://wa.me/237655462642',
  location: { fr: 'Douala, Cameroun', en: 'Douala, Cameroon' },
  linkedin: 'https://www.linkedin.com/in/marc-delon-nzenang-tchouantcheu-57909b22a',
  github: 'https://github.com/MarcDelon',
  cvUrl: '/CV - NZENANG TCHOUANTCHEU MARC DELON.pdf',
  portrait: '/portrait-cutout.png',
  avatar: '/portrait.jpg',
  timezone: 'Africa/Douala',
};

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'karbura',
    role: { fr: 'Développeur Full-Stack', en: 'Full-Stack Developer' },
    org: 'Karbura SA',
    period: 'Actuellement',
    location: 'Douala, Cameroun',
    summary: {
      fr: 'Poste actuel — conception et développement d’applications web et solutions logicielles.',
      en: 'Current role — designing and shipping web applications and software solutions.',
    },
    bullets: {
      fr: [
        'Développement et maintenance de solutions web modernes et performantes',
        'Collaboration étroite avec l’équipe technique sur l’architecture et les livraisons',
        'Optimisation de l’expérience utilisateur et fiabilité des interfaces en production',
      ],
      en: [
        'Building and maintaining modern, high-performance web solutions',
        'Collaborating with the engineering team on architecture and delivery',
        'Improving user experience and reliability of production interfaces',
      ],
    },
    tech: ['React JS', 'Next.js', 'Node.js', 'PostgreSQL'],
    accentBg: '#1E2A6E',
    accentText: '#FFFFFF',
    badge: 'Actuel',
    logo: '/logos/companies/karbura.png',
    bigLabel: { fr: 'Karbura SA · En poste', en: 'Karbura SA · Current' },
  },
  {
    id: 'legacy-group',
    role: { fr: 'Développeur Full-Stack', en: 'Full-Stack Developer' },
    org: 'Legacy Group',
    period: '2025',
    location: 'Douala, Cameroun',
    summary: {
      fr: 'Développement de la plateforme B2B Legacy Workspace de réservation et location d’espaces pro.',
      en: 'Built the B2B Legacy Workspace booking and rental platform for professional offices.',
    },
    bullets: {
      fr: [
        'Plateforme complète de recherche, filtrage et réservation d’espaces de travail',
        'Gestion des disponibilités en temps réel et tableau de bord entreprise',
        'Architecture moderne avec Next.js, Node.js, PostgreSQL et paiement Stripe',
      ],
      en: [
        'Complete search, filtering and online workspace booking platform',
        'Real-time availability management and company dashboard',
        'Modern stack powered by Next.js, Node.js, PostgreSQL and Stripe',
      ],
    },
    tech: ['Next.js', 'React JS', 'Node.js', 'PostgreSQL', 'Stripe'],
    accentBg: '#2D4BFF',
    accentText: '#FFFFFF',
    badge: 'Client Pro',
    logo: '/image projet/legacy/logo.webp',
  },
  {
    id: 'ccn-tech',
    role: { fr: 'Développeur', en: 'Developer' },
    org: 'CCN Technologie',
    period: '2025',
    location: 'Douala, Cameroun',
    summary: {
      fr: 'Collaboration technique et développement de solutions digitales pour CCN Technologie.',
      en: 'Technical collaboration and digital product development at CCN Technologie.',
    },
    bullets: {
      fr: [
        'Contribution au développement et à l’intégration de solutions numériques',
        'Travail en équipe agile sur des livrables web et applicatifs',
        'Respect des bonnes pratiques de code, de performance et de maintenance',
      ],
      en: [
        'Contributed to the development and integration of digital solutions',
        'Agile teamwork on web and application deliverables',
        'Applied clean coding, performance and maintainability standards',
      ],
    },
    tech: ['JavaScript', 'React JS', 'Node.js', 'SQL'],
    accentBg: '#0E76BC',
    accentText: '#FFFFFF',
    badge: 'Tech',
    logo: '/logos/companies/ccn.webp',
    bigLabel: { fr: 'CCN Technologie', en: 'CCN Technologie' },
  },
  {
    id: 'egalite',
    role: { fr: 'Stage Développeur Web', en: 'Web Developer Intern' },
    org: 'Egalité pour Tous',
    period: '2025 · 3 mois',
    location: 'Douala, Cameroun',
    summary: {
      fr: "Site événementiel national « Journée de l'Emploi » couvert par TV & Radio Balafon.",
      en: 'National "Job Day" event website covered by Balafon TV & Radio.',
    },
    bullets: {
      fr: [
        "Conception & développement complet frontend et backend du site « Journée de l'Emploi »",
        'Système d’inscription en ligne et affichage interactif du programme',
        'Couverture médiatique nationale à la télévision et radio Balafon',
      ],
      en: [
        'End-to-end frontend and backend development for the "Job Day" event website',
        'Online attendee registration flow and full interactive schedule',
        'National media coverage on Balafon TV and Radio',
      ],
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    accentBg: '#FF5B1F',
    accentText: '#FFFFFF',
    badge: 'TV Balafon',
    logo: '/image projet/job day/logo.webp',
  },
  {
    id: 'novadev',
    role: { fr: 'Fondateur & Full-Stack Dev', en: 'Founder & Full-Stack Dev' },
    org: 'Nova Dev',
    period: '2025 – Présent',
    location: 'Douala, Cameroun',
    summary: {
      fr: 'Startup de développement web & mobile accompagnant entreprises locales et projets ambitieux.',
      en: 'Web & mobile development startup supporting businesses and ambitious digital products.',
    },
    bullets: {
      fr: [
        'Lancement de ma startup dédiée aux applications web & mobile sur mesure',
        'Collaborations avec plus de 3 entreprises (Legacy Group, CCN Technologie, Jada…)',
        'Architecture complète : UI, API REST, bases de données & déploiement',
      ],
      en: [
        'Launched my own web & mobile software development startup',
        'Delivered collaborations with 3+ companies (Legacy Group, CCN Technologie, Jada…)',
        'Full ownership: UI engineering, REST APIs, databases & deployment',
      ],
    },
    tech: ['Next.js', 'React JS', 'Node.js', 'MongoDB'],
    accentBg: '#124653',
    accentText: '#FFFFFF',
    badge: 'Startup',
    logo: '/logos/companies/novadev.jpg',
    bigLabel: { fr: 'Entreprises accompagnées', en: 'Partner companies' },
  },
  {
    id: 'keyce-b3',
    role: { fr: 'Bachelor 3 — IA & Big Data', en: 'Bachelor 3 — AI & Big Data' },
    org: 'KEYCE Informatique',
    period: 'Actuellement',
    location: 'Cameroun',
    summary: {
      fr: 'Spécialisation en Intelligence Artificielle & Big Data, après validation du B1 et B2 Informatique.',
      en: 'Specializing in Artificial Intelligence & Big Data, following B1 and B2 Computer Science.',
    },
    bullets: {
      fr: [
        'Formation actuelle en Bachelor 3 spécialité Intelligence Artificielle & Big Data',
        'Réalisation de projets full-stack majeurs (Vano Chat, Jada E-Commerce, Eventpass)',
        'Architecture de données, machine learning, développement web & mobile avancé',
      ],
      en: [
        'Currently pursuing Bachelor 3 in Artificial Intelligence & Big Data',
        'Built flagship full-stack platforms (Vano Chat, Jada E-Commerce, Eventpass)',
        'Data engineering, machine learning, and advanced web & mobile development',
      ],
    },
    tech: ['IA & Big Data', 'Python', 'React JS', 'Next.js', 'SQL'],
    accentBg: '#0369A1',
    accentText: '#FFFFFF',
    badge: 'B3 · IA & Big Data',
    bigNumber: 'B3',
    bigLabel: { fr: 'IA & Big Data · En cours', en: 'AI & Big Data · Current' },
  },
  {
    id: 'esprit-prepa',
    role: { fr: 'Classe Préparatoire Maths-Physique', en: 'Math-Physics Preparatory Class' },
    org: 'Esprit Prépa',
    period: '2021 – 2024',
    location: 'Cameroun',
    summary: {
      fr: "Formation scientifique intensive. Admis dans 13 grandes écoles d'ingénieurs.",
      en: 'Intensive scientific training. Admitted to 13 engineering schools.',
    },
    bullets: {
      fr: [
        'Rigueur mathématique, analyse et physique appliquée à haut niveau',
        'Admis dans 13 grandes écoles d’ingénieurs à l’issue des concours',
      ],
      en: [
        'High-level mathematics, analysis and applied physics',
        'Admitted to 13 prestigious engineering schools',
      ],
    },
    tech: ['Maths', 'Physique', 'Algorithmique'],
    accentBg: '#27272A',
    accentText: '#FFFFFF',
    badge: 'Prépa MP',
    bigNumber: '13',
    bigLabel: { fr: "Écoles d'ingénieurs", en: 'Engineering schools' },
  },
];

export interface ToolkitItem {
  name: string;
  category: { fr: string; en: string };
  level: number;
  color: string;
  bg: string;
  angleDeg: number;
  ring: 'inner' | 'outer';
  abbr: string;
  logo: string;
}

export const TOOLKIT_ITEMS: ToolkitItem[] = [
  { name: 'React JS', category: { fr: 'Frontend', en: 'Frontend' }, level: 85, color: '#0284C7', bg: '#E0F2FE', angleDeg: -90, ring: 'inner', abbr: 'Re', logo: '/logos/react.svg' },
  { name: 'Next.js', category: { fr: 'Frontend', en: 'Frontend' }, level: 75, color: '#111111', bg: '#F4F4F5', angleDeg: -38, ring: 'outer', abbr: 'Nx', logo: '/logos/nextjs.svg' },
  { name: 'JavaScript', category: { fr: 'Frontend', en: 'Frontend' }, level: 82, color: '#CA8A04', bg: '#FEF9C3', angleDeg: 0, ring: 'inner', abbr: 'JS', logo: '/logos/javascript.svg' },
  { name: 'HTML / CSS', category: { fr: 'Frontend', en: 'Frontend' }, level: 90, color: '#EA580C', bg: '#FFEDD5', angleDeg: 40, ring: 'outer', abbr: '</>', logo: '/logos/html5.svg' },
  { name: 'Node.js', category: { fr: 'Backend', en: 'Backend' }, level: 80, color: '#15803D', bg: '#DCFCE7', angleDeg: 78, ring: 'inner', abbr: 'Nd', logo: '/logos/nodejs.svg' },
  { name: 'Express.js', category: { fr: 'Backend', en: 'Backend' }, level: 78, color: '#18181B', bg: '#E4E4E7', angleDeg: 118, ring: 'outer', abbr: 'Ex', logo: '/logos/express.svg' },
  { name: 'PHP', category: { fr: 'Backend', en: 'Backend' }, level: 70, color: '#4F46E5', bg: '#E0E7FF', angleDeg: 152, ring: 'inner', abbr: 'PHP', logo: '/logos/php.svg' },
  { name: 'Java', category: { fr: 'Backend', en: 'Backend' }, level: 60, color: '#B91C1C', bg: '#FEE2E2', angleDeg: 192, ring: 'outer', abbr: 'Jv', logo: '/logos/java.svg' },
  { name: 'SQL / MySQL', category: { fr: 'Bases de Données', en: 'Databases' }, level: 78, color: '#0369A1', bg: '#E0F2FE', angleDeg: 224, ring: 'inner', abbr: 'SQL', logo: '/logos/mysql.svg' },
  { name: 'MongoDB', category: { fr: 'Bases de Données', en: 'Databases' }, level: 72, color: '#16A34A', bg: '#DCFCE7', angleDeg: 256, ring: 'outer', abbr: 'Mg', logo: '/logos/mongodb.svg' },
  { name: 'PostgreSQL', category: { fr: 'Bases de Données', en: 'Databases' }, level: 65, color: '#1D4ED8', bg: '#DBEAFE', angleDeg: -145, ring: 'inner', abbr: 'PG', logo: '/logos/postgresql.svg' },
  { name: 'Git / GitHub', category: { fr: 'Outils', en: 'Tools' }, level: 80, color: '#C2410C', bg: '#FFEDD5', angleDeg: -115, ring: 'outer', abbr: 'Git', logo: '/logos/git.svg' },
  { name: 'Cisco CCNA', category: { fr: 'Réseaux', en: 'Networks' }, level: 70, color: '#0E7490', bg: '#CFFAFE', angleDeg: 20, ring: 'outer', abbr: 'CCNA', logo: '/logos/cisco.svg' },
  { name: 'CapCut', category: { fr: 'Média', en: 'Media' }, level: 85, color: '#111111', bg: '#F3F4F6', angleDeg: -64, ring: 'outer', abbr: 'CC', logo: '/logos/capcut.svg' },
];

export interface MapMilestone {
  id: string;
  label: string;
  subtitle: { fr: string; en: string };
  quote: { fr: string; en: string };
  image: string;
  xPct: number;
  yPct: number;
  rotate: number;
  slug?: string;
}

export const MAP_MILESTONES: MapMilestone[] = [
  {
    id: 'job-day',
    label: 'Journée de l’Emploi',
    subtitle: { fr: 'Douala · Egalité pour Tous', en: 'Douala · Egalité pour Tous' },
    quote: {
      fr: 'Site événementiel couvert à la TV & Radio Balafon.',
      en: 'Event platform featured on Balafon TV & Radio.',
    },
    image: '/image projet/job day/job day accueil.webp',
    xPct: 50,
    yPct: 58,
    rotate: -2.5,
    slug: 'job-day',
  },
  {
    id: 'legacy',
    label: 'Legacy Workspace',
    subtitle: { fr: 'Douala · B2B SaaS', en: 'Douala · B2B SaaS' },
    quote: {
      fr: 'Réservation et location d’espaces de travail en temps réel.',
      en: 'Real-time workspace booking & rental platform.',
    },
    image: '/image projet/legacy/legacy accueille.webp',
    xPct: 26,
    yPct: 44,
    rotate: 2,
    slug: 'legacy-work',
  },
  {
    id: 'vano-chat',
    label: 'Vano Chat',
    subtitle: { fr: 'Web · Temps réel', en: 'Web · Real-time' },
    quote: {
      fr: 'Réseau social complet avec messagerie instantanée WebSockets.',
      en: 'Full social network with WebSocket instant messaging.',
    },
    image: '/image projet/nova/nova accueil.webp',
    xPct: 47,
    yPct: 30,
    rotate: -1.5,
    slug: 'vano-chat',
  },
  {
    id: 'jada',
    label: 'E-Commerce Jada',
    subtitle: { fr: 'Web · Stripe', en: 'Web · Stripe' },
    quote: {
      fr: 'Boutique mode moderne avec panier persistant et paiement.',
      en: 'Modern fashion store with persistent cart & Stripe checkout.',
    },
    image: '/image projet/jada/jada.webp',
    xPct: 72,
    yPct: 46,
    rotate: 2.5,
    slug: 'e-commerce',
  },
  {
    id: 'eventpass',
    label: 'Eventpass',
    subtitle: { fr: 'Web · QR Code', en: 'Web · QR Code' },
    quote: {
      fr: 'Billetterie événementielle et validation instantanée par QR.',
      en: 'Event ticketing with instant QR code verification.',
    },
    image: '/image projet/billeterie/billeterie.webp',
    xPct: 78,
    yPct: 72,
    rotate: -2,
    slug: 'eventpass',
  },
];

export const LANGUAGES_DATA = [
  { name: 'Français', code: 'FR', level: { fr: 'Langue maternelle', en: 'Native' }, pct: 100 },
  { name: 'Anglais', code: 'EN', level: { fr: 'Intermédiaire B1', en: 'Intermediate B1' }, pct: 55 },
];

export const HOBBIES_DATA = [
  { fr: 'Basketball & Sport', en: 'Basketball & Sports' },
  { fr: 'Montage Vidéo (CapCut)', en: 'Video Editing (CapCut)' },
  { fr: 'Développement Mobile', en: 'Mobile Development' },
  { fr: 'Cinéma & Veille Tech', en: 'Cinema & Tech Trends' },
];

export function tText(obj: { fr: string; en: string }, lang: Language): string {
  return obj[lang];
}
