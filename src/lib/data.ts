export type Language = 'fr' | 'en';

// ─── Translations ────────────────────────────────────────────────────────────

export const translations = {
  fr: {
    nav: {
      about: 'À Propos',
      skills: 'Compétences',
      projects: 'Projets',
      experience: 'Expérience',
      education: 'Formation',
      contact: 'Contact',
      cta: 'Travaillons ensemble',
    },
    hero: {
      greeting: 'Bonjour, je suis',
      role: 'Développeur Full-Stack',
      subtitle: 'Étudiant en Bachelor 3 Informatique · Filière IA & BD (2026-2027) · KEYCE, Cameroun',
      description:
        'Je conçois des expériences web modernes, performantes et élégantes avec React, Node.js et Next.js.',
      cta1: 'Voir mes projets',
      cta2: 'Me contacter',
      roles: ['Développeur React JS', 'Développeur Node.js', 'Développeur Next.js', 'IA & BD'],
    },
    about: {
      label: 'À Propos',
      title: 'Passionné par le code\net l\'innovation',
      description:
        'Je suis NZENANG TCHOUANTCHEU MARC DELON, étudiant en Bachelor 3 Informatique, filière IA & BD (2026-2027) à KEYCE, au Cameroun et Développeur Junior à KARBURA SA. Passionné par l\'écosystème web & mobile full-stack et l\'intelligence artificielle, je conçois des solutions logicielles modernes, performantes et élégantes. Mon parcours s\'enrichit de mon rôle chez KARBURA SA, de stages professionnels formateurs, de projets d\'envergure et de la création de ma startup Nova Dev.',
      stats: [
        { value: '8+', label: 'Projets Réalisés' },
        { value: '3', label: 'Mois de Stage' },
        { value: '2', label: 'Langues Parlées' },
        { value: '5+', label: 'Technologies Maîtrisées' },
      ],
      location: 'Douala, Cameroun 🇨🇲',
      available: 'Disponible pour des opportunités',
      downloadCV: 'Télécharger le CV',
    },
    skills: {
      label: 'Compétences',
      title: 'Mes Expertises\nTechniques',
      subtitle:
        'Un ensemble de compétences soigneusement développées à travers des projets concrets et des formations rigoureuses.',
    },
    projects: {
      label: 'Projets 3D · Portfolio',
      title: 'Mes Réalisations',
      subtitle:
        'Une immersion dans mes projets phares : explorez chaque salle 3D pour découvrir les défis relevés, les architectures et les technologies déployées.',
      filters: { all: 'Tous', web: 'Web & Fullstack', stage: 'Stage & Média' },
      details: 'Explorer le projet',
      close: 'Fermer',
      tech: 'Stack & Technologies',
      year: 'Année',
      category: 'Catégorie',
      scrollPrompt: 'Faites défiler pour traverser les salles',
      roomBadge: 'SALLE 3D',
      keyHighlights: 'Points Clés & Métriques',
    },
    experience: {
      label: 'Expérience',
      title: 'Mon Parcours\nProfessionnel',
      subtitle:
        'Des expériences concrètes qui ont forgé ma vision et mes compétences en développement logiciel.',
    },
    education: {
      label: 'Formation',
      title: 'Mon Parcours\nAcadémique',
      subtitle:
        'Un cursus rigoureux alliant théorie et pratique pour maîtriser l\'ingénierie logicielle moderne.',
      current: 'En cours',
    },
    contact: {
      label: 'Contact',
      title: 'Travaillons\nEnsemble',
      subtitle:
        'Une idée de projet, une opportunité ou juste envie d\'échanger ? Je réponds rapidement et avec enthousiasme.',
      info: {
        email: { label: 'Email', value: 'marcnzenang@gmail.com' },
        phone: { label: 'Téléphone', value: '+237 655 46 26 42' },
        location: { label: 'Localisation', value: 'Douala, Cameroun' },
      },
      form: {
        name: 'Nom complet',
        namePlaceholder: 'Jean Dupont',
        email: 'Adresse email',
        emailPlaceholder: 'jean@email.com',
        subject: 'Sujet',
        subjectPlaceholder: 'Proposition de projet, stage...',
        message: 'Message',
        messagePlaceholder: 'Décrivez votre projet ou votre demande en détail...',
        send: 'Envoyer le message',
        sending: 'Envoi en cours...',
        success: 'Message envoyé avec succès ! Je vous répondrai très vite.',
        error: 'Une erreur est survenue. Veuillez réessayer.',
      },
    },
    footer: {
      tagline: 'Développeur Full-Stack passionné basé à Douala, Cameroun.',
      rights: 'Tous droits réservés.',
      builtWith: 'Conçu avec Next.js & TypeScript',
    },
  },

  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
      cta: "Let's Work Together",
    },
    hero: {
      greeting: "Hello, I'm",
      role: 'Full-Stack Developer',
      subtitle: 'Bachelor 3 Computer Science Student · AI & BD Track (2026-2027) · KEYCE, Cameroon',
      description:
        'I design modern, high-performance and elegant web experiences with React, Node.js and Next.js.',
      cta1: 'View my projects',
      cta2: 'Contact me',
      roles: ['React JS Developer', 'Node.js Developer', 'Next.js Developer', 'Software Engineer'],
    },
    about: {
      label: 'About',
      title: 'Passionate about code\nand innovation',
      description:
        'I am NZENANG TCHOUANTCHEU MARC DELON, a Bachelor 3 Computer Science student, AI & BD track (2026-2027), at KEYCE, Cameroon, and Junior Developer at KARBURA SA. Passionate about full-stack web & mobile engineering and artificial intelligence, I build scalable modern solutions combining high performance and sleek aesthetics. My experience includes my role at KARBURA SA, professional internships, multi-scale projects, and founding my startup Nova Dev.',
      stats: [
        { value: '8+', label: 'Projects Completed' },
        { value: '3', label: 'Months Internship' },
        { value: '2', label: 'Languages Spoken' },
        { value: '5+', label: 'Technologies Mastered' },
      ],
      location: 'Douala, Cameroon',
      available: 'Available for opportunities',
      downloadCV: 'Download CV',
    },
    skills: {
      label: 'Skills',
      title: 'My Technical\nExpertise',
      subtitle:
        'A set of skills carefully developed through real-world projects and rigorous training.',
    },
    projects: {
      label: '3D Projects · Showcase',
      title: 'My Work',
      subtitle:
        'An immersive journey through my key projects: step into each 3D room to discover the challenges solved, architectures and technologies built.',
      filters: { all: 'All', web: 'Web & Fullstack', stage: 'Internship & Media' },
      details: 'Explore project',
      close: 'Close',
      tech: 'Stack & Technologies',
      year: 'Year',
      category: 'Category',
      scrollPrompt: 'Scroll to travel through the 3D rooms',
      roomBadge: '3D ROOM',
      keyHighlights: 'Key Highlights & Metrics',
    },
    experience: {
      label: 'Experience',
      title: 'My Professional\nJourney',
      subtitle:
        'Concrete experiences that have shaped my vision and skills in software development.',
    },
    education: {
      label: 'Education',
      title: 'My Academic\nJourney',
      subtitle:
        'A rigorous curriculum combining theory and practice to master modern software engineering.',
      current: 'In progress',
    },
    contact: {
      label: 'Contact',
      title: "Let's Work\nTogether",
      subtitle:
        'A project idea, an opportunity or just want to chat? I respond quickly and with enthusiasm.',
      info: {
        email: { label: 'Email', value: 'marcnzenang@gmail.com' },
        phone: { label: 'Phone', value: '+237 655 46 26 42' },
        location: { label: 'Location', value: 'Douala, Cameroon' },
      },
      form: {
        name: 'Full name',
        namePlaceholder: 'John Doe',
        email: 'Email address',
        emailPlaceholder: 'john@email.com',
        subject: 'Subject',
        subjectPlaceholder: 'Project proposal, internship...',
        message: 'Message',
        messagePlaceholder: 'Describe your project or request in detail...',
        send: 'Send message',
        sending: 'Sending...',
        success: 'Message sent successfully! I will reply very soon.',
        error: 'An error occurred. Please try again.',
      },
    },
    footer: {
      tagline: 'Passionate Full-Stack Developer based in Douala, Cameroon.',
      rights: 'All rights reserved.',
      builtWith: 'Built with Next.js & TypeScript',
    },
  },
} as const;

// ─── Projects ────────────────────────────────────────────────────────────────

export interface Project {
  id: number;
  slug: string;
  title: string;
  displayTitle: string;
  tagline?: { fr: string; en: string };
  description: { fr: string; en: string };
  longDescription: { fr: string; en: string };
  tech: string[];
  category: 'web' | 'desktop' | 'stage';
  year: string;
  featured: boolean;
  gradient: string;
  icon: string;
  logo: string;
  images: string[];
  liveUrl?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: { fr: string; en: string };
  roomTheme: {
    roofTop: string;
    ceiling: string;
    wallLeft: string;
    wallRight: string;
    back: string;
    floor: string;
    accent: string;
    accentGlow: string;
    textColor: string;
    roomNumber: string;
    subLabel: string;
  };
  metrics?: { label: { fr: string; en: string }; value: string }[];
}

export const projects: Project[] = [
  {
    id: 0,
    slug: 'acam-vie',
    title: 'ACAM Vie — Groupe & Cameroun',
    displayTitle: 'ACAM VIE',
    tagline: {
      fr: 'Portail Panafricain d’Assurance Vie & Simulateur Interactif de Produits (Karbura SA)',
      en: 'Pan-African Life Insurance Portal & Interactive Product Simulator (Karbura SA)',
    },
    description: {
      fr: 'Plateforme web multi-pays (Groupe, Cameroun, Centrafrique) réalisée chez Karbura SA avec simulateur interactif de produits d’épargne, placement et prévoyance.',
      en: 'Multi-country web platform (Group, Cameroon, CAR) built at Karbura SA featuring an interactive savings, investment & life protection simulator.',
    },
    longDescription: {
      fr: 'Conçue et développée au sein de Karbura SA pour la compagnie panafricaine d’assurance vie ACAM Vie (10 ans d’expertise, Cameroun & Centrafrique). La plateforme réunit le portail institutionnel ACAM Vie Groupe et le portail commercial ACAM Vie Cameroun, avec catalogue complet des solutions (Épargne pure, Mixte, Placement, Prévoyance), un moteur de simulation financière exécuté en temps réel côté client (calcul des primes, capital garanti, revalorisation et tableau d’évolution année par année), un espace agences et un accompagnement digital bilingue FR/EN.',
      en: 'Designed and developed at Karbura SA for pan-African life insurer ACAM Vie (10 years of expertise across Cameroon & CAR). The platform combines the corporate ACAM Vie Group portal and ACAM Vie Cameroon customer portal, featuring a full product catalog (Pure Savings, Mixed, Investment, Protection), a real-time client-side actuarial estimation engine (premiums, guaranteed capital, yield projections & year-by-year table), branch locator and bilingual FR/EN experience.',
    },
    tech: ['Next.js', 'React JS', 'TypeScript', 'Moteur de Simulation', 'UI/UX', 'Bilingue FR/EN'],
    category: 'web',
    year: '2026',
    featured: true,
    gradient: 'linear-gradient(135deg, #163A1F 0%, #EAF2E8 100%)',
    icon: '🛡️',
    logo: '/logos/companies/karbura.png',
    images: [
      '/projects/acam-vie/acam-cameroun-hero.png',
      '/projects/acam-vie/acam-groupe-hero.png',
      '/projects/acam-vie/acam-simulateur-resultat.png',
      '/projects/acam-vie/acam-simulateur-intro.png',
      '/projects/acam-vie/acam-cameroun-solutions.png',
      '/projects/acam-vie/acam-cameroun-offres.png',
      '/projects/acam-vie/acam-groupe-presence.png',
      '/projects/acam-vie/acam-groupe-valeurs.png',
      '/projects/acam-vie/acam-cameroun-agences.png',
    ],
    liveUrl: 'https://acamvie-com.karbura.com/fr/cameroun',
    secondaryLiveUrl: 'https://acamvie-com.karbura.com/fr/groupe',
    secondaryLiveLabel: { fr: 'Portail ACAM Vie Groupe', en: 'ACAM Vie Group Portal' },
    roomTheme: {
      roofTop: '#163A1F',
      ceiling: '#EAF2E8',
      wallLeft: '#1E4D2B',
      wallRight: '#1E4D2B',
      back: '#0E2414',
      floor: '#1A3B22',
      accent: '#2E5E2E',
      accentGlow: 'rgba(46, 94, 46, 0.35)',
      textColor: '#ffffff',
      roomNumber: 'ROOM // 00',
      subLabel: 'Karbura SA · Simulateur',
    },
    metrics: [
      { label: { fr: 'Produits simulables', en: 'Simulatable Products' }, value: '14 solutions' },
      { label: { fr: 'Portails déployés', en: 'Portals Shipped' }, value: 'Groupe & CM' },
      { label: { fr: 'Entreprise', en: 'Company' }, value: 'Karbura SA' },
    ],
  },
  {
    id: 1,
    slug: 'vano-chat',
    title: 'Vano Chat',
    displayTitle: 'VANO CHAT',
    tagline: {
      fr: 'Réseau social immersif & Messagerie temps réel WebSockets',
      en: 'Immersive Social Network & Real-time WebSockets Messaging',
    },
    description: {
      fr: 'Réseau social complet avec messagerie instantanée temps réel, profils et fil d\'actualités.',
      en: 'Complete social network with real-time messaging, profiles and news feed.',
    },
    longDescription: {
      fr: 'Vano Chat est une plateforme de réseau social développée avec React JS et Node JS. Elle offre une messagerie instantanée en temps réel via WebSockets, la gestion de profils utilisateurs personnalisés, un système d\'amis, un fil d\'actualités dynamique et une authentification sécurisée avec JWT.',
      en: 'Vano Chat is a social network platform developed with React JS and Node JS. It offers real-time instant messaging via WebSockets, personalized user profile management, a friends system, a dynamic news feed and secure JWT authentication.',
    },
    tech: ['React JS', 'Node JS', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    category: 'web',
    year: '2025',
    featured: true,
    gradient: 'linear-gradient(135deg, #2b170e 0%, #dfcbaf 100%)',
    icon: '💬',
    logo: '/image projet/nova/logo.webp',
    images: [
      '/image projet/nova/nova accueil.webp',
      '/image projet/nova/nova messagerie.webp',
      '/image projet/nova/nova.webp',
    ],
    liveUrl: 'https://nova-chat-drab.vercel.app',
    roomTheme: {
      roofTop: '#180e08',
      ceiling: '#dfcbaf',
      wallLeft: '#381c0e',
      wallRight: '#381c0e',
      back: '#120905',
      floor: '#2a140a',
      accent: '#f5ede3',
      accentGlow: 'rgba(224, 123, 31, 0.35)',
      textColor: '#ffffff',
      roomNumber: 'ROOM // 01',
      subLabel: 'WebSockets · 2025',
    },
    metrics: [
      { label: { fr: 'Latence Messagerie', en: 'Chat Latency' }, value: '< 20ms' },
      { label: { fr: 'Architecture', en: 'Architecture' }, value: 'Full-Stack' },
      { label: { fr: 'Sécurité', en: 'Security' }, value: 'JWT / Auth' },
    ],
  },
  {
    id: 2,
    slug: 'e-commerce',
    title: 'E-Commerce Vêtements',
    displayTitle: 'E-COMMERCE',
    tagline: {
      fr: 'Boutique de Mode Haute Performance avec Paiement Intégré',
      en: 'High-Performance Fashion Store with Integrated Payments',
    },
    description: {
      fr: 'Boutique e-commerce moderne avec catalogue complet, panier dynamique et paiement sécurisé.',
      en: 'Modern e-commerce shop with catalog, cart and order management.',
    },
    longDescription: {
      fr: 'Plateforme e-commerce complète pour la vente de vêtements. Catalogue produits avec filtres avancés, panier d\'achat persistant, système de paiement sécurisé, espace client avec historique de commandes et un tableau de bord administrateur pour la gestion des stocks et ventes.',
      en: 'Complete e-commerce platform for clothing sales. Product catalog with advanced filters, persistent shopping cart, secure payment system, customer area with order history and an admin dashboard for inventory and sales management.',
    },
    tech: ['React JS', 'Node JS', 'Express', 'MongoDB', 'Stripe'],
    category: 'web',
    year: '2025',
    featured: true,
    gradient: 'linear-gradient(135deg, #3d1e10 0%, #e8dac8 100%)',
    icon: '🛍️',
    logo: '/image projet/jada/logo.webp',
    images: [
      '/projects/jada/jada-hero.png',
      '/projects/jada/jada-collections.png',
      '/projects/jada/jada-footer.png',
    ],
    liveUrl: 'https://ja-da.vercel.app',
    roomTheme: {
      roofTop: '#2a140a',
      ceiling: '#e8dac8',
      wallLeft: '#442211',
      wallRight: '#442211',
      back: '#150a06',
      floor: '#200f08',
      accent: '#ffffff',
      accentGlow: 'rgba(245, 160, 64, 0.35)',
      textColor: '#ffffff',
      roomNumber: 'ROOM // 02',
      subLabel: 'E-Shop · Stripe',
    },
    metrics: [
      { label: { fr: 'Gestion Panier', en: 'Cart Management' }, value: 'Temps Réel' },
      { label: { fr: 'Paiements', en: 'Payments' }, value: 'Stripe API' },
      { label: { fr: 'Catalogue', en: 'Catalog' }, value: 'Multi-Filtres' },
    ],
  },
  {
    id: 3,
    slug: 'legacy-work',
    title: 'Legacy Workspace',
    displayTitle: 'LEGACY WORK',
    tagline: {
      fr: 'Plateforme B2B de réservation et location d\'espaces professionnels',
      en: 'B2B Professional Workspace Booking & Rental Platform',
    },
    description: {
      fr: 'Plateforme de réservation et location d\'espaces de travail professionnels pour l\'entreprise Legacy.',
      en: 'Professional workspace rental platform for the Legacy company.',
    },
    longDescription: {
      fr: 'Application web professionnelle développée pour l\'entreprise Legacy permettant la location d\'espaces de travail. Recherche et filtrage d\'espaces par localisation/capacité, système de réservation en ligne, paiement intégré, gestion des disponibilités en temps réel et tableau de bord entreprise complet. Développée avec React JS et Next.js pour des performances optimales.',
      en: 'Professional web application developed for the Legacy company allowing workspace rental. Space search and filtering by location/capacity, online booking system, integrated payment, real-time availability management and complete company dashboard. Built with React JS and Next.js for optimal performance.',
    },
    tech: ['React JS', 'Next.js', 'Node JS', 'PostgreSQL', 'Stripe'],
    category: 'web',
    year: '2025',
    featured: true,
    gradient: 'linear-gradient(135deg, #2b140a 0%, #f3e7d8 100%)',
    icon: '🏢',
    logo: '/image projet/legacy/logo.webp',
    images: [
      '/projects/legacy/legacy-hero.png',
      '/projects/legacy/legacy-spaces.png',
      '/projects/legacy/legacy-bureau.png',
    ],
    liveUrl: 'https://group-legacy.com',
    roomTheme: {
      roofTop: '#200f08',
      ceiling: '#f3e7d8',
      wallLeft: '#34190c',
      wallRight: '#34190c',
      back: '#100704',
      floor: '#30160b',
      accent: '#e07b1f',
      accentGlow: 'rgba(224, 123, 31, 0.45)',
      textColor: '#ffffff',
      roomNumber: 'ROOM // 03',
      subLabel: 'Next.js · B2B App',
    },
    metrics: [
      { label: { fr: 'Stack Moderne', en: 'Modern Stack' }, value: 'Next.js App' },
      { label: { fr: 'Base Données', en: 'Database' }, value: 'PostgreSQL' },
      { label: { fr: 'Disponibilités', en: 'Availability' }, value: 'Live Calendar' },
    ],
  },
  {
    id: 4,
    slug: 'eventpass',
    title: 'Eventpass',
    displayTitle: 'EVENTPASS',
    tagline: {
      fr: 'Billetterie Événementielle & Validation Instantanée par QR Code',
      en: 'Event Ticketing & Instant QR Code Ticket Validation',
    },
    description: {
      fr: 'Système de billetterie événementielle et contrôle d\'accès sécurisé par QR Code.',
      en: 'Event ticketing system and secure QR Code access control.',
    },
    longDescription: {
      fr: 'Application complète de billetterie événementielle Eventpass. Création de billets personnalisés avec QR codes uniques et sécurisés, système de validation instantanée à l\'entrée, gestion de la liste des participants, statistiques d\'affluence et export PDF des billets. Interface organisateur complète.',
      en: 'Complete Eventpass ticketing application. Creation of personalized tickets with unique and secure QR codes, instant entry validation system, participant list management, attendance statistics and PDF export of tickets. Full organizer interface.',
    },
    tech: ['React JS', 'Node JS', 'QR Code API', 'PDF.js', 'MongoDB'],
    category: 'web',
    year: '2025',
    featured: false,
    gradient: 'linear-gradient(135deg, #38190d 0%, #d8c4ab 100%)',
    icon: '🎟️',
    logo: '/image projet/billeterie/logo.webp',
    images: [
      '/projects/eventpass/eventpass-hero.png',
      '/projects/eventpass/eventpass-create.png',
      '/projects/eventpass/eventpass-scan.png',
    ],
    liveUrl: 'https://eventpass-ruddy.vercel.app',
    roomTheme: {
      roofTop: '#30160b',
      ceiling: '#d8c4ab',
      wallLeft: '#4a2514',
      wallRight: '#4a2514',
      back: '#130805',
      floor: '#241109',
      accent: '#ffffff',
      accentGlow: 'rgba(255, 255, 255, 0.35)',
      textColor: '#ffffff',
      roomNumber: 'ROOM // 04',
      subLabel: 'QR Code · Event App',
    },
    metrics: [
      { label: { fr: 'Génération PDF', en: 'PDF Generation' }, value: 'Automatisée' },
      { label: { fr: 'Scan & Contrôle', en: 'Scan & Control' }, value: 'QR Unique' },
      { label: { fr: 'Vérification', en: 'Verification' }, value: '100% Instant' },
    ],
  },
  {
    id: 5,
    slug: 'job-day',
    title: "Journée de l'Emploi",
    displayTitle: 'JOB DAY',
    tagline: {
      fr: 'Site Événementiel Médiatisé à l\'échelle Nationale (TV & Radio Balafon)',
      en: 'Nationally Media-Covered Event Website (Balafon TV & Radio)',
    },
    description: {
      fr: 'Site web événementiel professionnel avec inscriptions en ligne, médiatisé à la TV & radio Balafon.',
      en: 'Event website for Job Day — covered by Balafon TV and radio.',
    },
    longDescription: {
      fr: 'Site web événementiel professionnel réalisé lors de mon stage chez l\'organisation Egalité pour Tous. Le projet présentait l\'événement "Journée de l\'emploi", permettait l\'inscription des participants, affichait le programme complet et les informations pratiques. Ce projet a bénéficié d\'une couverture médiatique nationale sur la chaîne de télévision et radio Balafon — une fierté majeure de mon parcours.',
      en: 'Professional event website created during my internship at the organization Egalité pour Tous. The project presented the "Job Day" event, allowed participant registration, displayed the full schedule and practical information. This project received national media coverage on the Balafon TV and radio channel — a major pride of my journey.',
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    category: 'stage',
    year: '2025',
    featured: true,
    gradient: 'linear-gradient(135deg, #2a1107 0%, #faeedd 100%)',
    icon: '📺',
    logo: '/image projet/job day/logo.webp',
    images: [
      '/projects/job-day/jobday-hero.png',
      '/projects/job-day/jobday-activities.png',
      '/projects/job-day/jobday-register.png',
    ],
    liveUrl: 'https://journees-emploi-formation-f98x.vercel.app',
    roomTheme: {
      roofTop: '#241109',
      ceiling: '#faeedd',
      wallLeft: '#36180c',
      wallRight: '#36180c',
      back: '#0d0503',
      floor: '#1a0b06',
      accent: '#ea8524',
      accentGlow: 'rgba(234, 133, 36, 0.45)',
      textColor: '#ffffff',
      roomNumber: 'ROOM // 05',
      subLabel: 'TV Balafon · 2025',
    },
    metrics: [
      { label: { fr: 'Médiatisation', en: 'Media Coverage' }, value: 'Balafon TV' },
      { label: { fr: 'Inscriptions', en: 'Registrations' }, value: 'En Ligne' },
      { label: { fr: 'Cadre', en: 'Context' }, value: 'Stage Pro' },
    ],
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export interface SkillGroup {
  category: { fr: string; en: string };
  icon: string;
  color: string;
  skills: { name: string; level: number }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: { fr: 'Frontend', en: 'Frontend' },
    icon: '🎨',
    color: '#8B6347',
    skills: [
      { name: 'React JS', level: 85 },
      { name: 'Next.js', level: 75 },
      { name: 'HTML / CSS', level: 90 },
      { name: 'JavaScript', level: 82 },
    ],
  },
  {
    category: { fr: 'Backend', en: 'Backend' },
    icon: '⚙️',
    color: '#5C3D2E',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'PHP', level: 70 },
      { name: 'Java', level: 60 },
      { name: 'Express.js', level: 78 },
    ],
  },
  {
    category: { fr: 'Bases de Données', en: 'Databases' },
    icon: '🗄️',
    color: '#7A5438',
    skills: [
      { name: 'SQL / MySQL', level: 78 },
      { name: 'MongoDB', level: 72 },
      { name: 'PostgreSQL', level: 65 },
    ],
  },
  {
    category: { fr: 'Réseaux & Outils', en: 'Networks & Tools' },
    icon: '🛠️',
    color: '#C4A882',
    skills: [
      { name: 'Git / GitHub', level: 80 },
      { name: 'Cisco CCNA', level: 70 },
      { name: 'CapCut', level: 85 },
    ],
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────

export interface Experience {
  id: number;
  role: { fr: string; en: string };
  company: string;
  period: string;
  type: 'poste' | 'stage' | 'projet';
  description: { fr: string[]; en: string[] };
  tech: string[];
}

export const experiences: Experience[] = [
  {
    id: 0,
    role: { fr: 'Fondateur & Lead Développeur', en: 'Founder & Lead Developer' },
    company: 'Nova Dev',
    period: '2025 - Présent',
    type: 'poste',
    description: {
      fr: [
        'Fondation et direction technique d\'une équipe de développeurs talentueux',
        'Conception et développement d\'architectures web, mobiles et 3D sur-mesure',
        'Intégration de modèles d\'intelligence artificielle et d\'expériences immersives',
        'Gestion de projet agile, pilotage technique et livraison de solutions d\'entreprise',
      ],
      en: [
        'Founding and technical leadership of an elite developer team',
        'Engineering custom web, mobile, and 3D software architectures',
        'Integration of cutting-edge artificial intelligence models and immersive interfaces',
        'Agile project management, technical leadership, and enterprise client delivery',
      ],
    },
    tech: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Three.js', 'PostgreSQL', 'IA'],
  },
  {
    id: 1,
    role: { fr: 'Développeur Junior', en: 'Junior Developer' },
    company: 'KARBURA SA',
    period: '2026 - 2027 · Bachelor 3',
    type: 'poste',
    description: {
      fr: [
        'Poste occupé en parallèle de mon Bachelor 3 (filière IA & BD) à KEYCE Informatique',
        'Développement et maintenance d\'applications web et mobiles d\'entreprise',
        'Conception de composants modulaires et architectures logicielles évolutives',
        'Intégration d\'APIs RESTful et optimisation des flux de données',
        'Participation active aux cycles agiles et collaboration d\'équipe',
      ],
      en: [
        'Held alongside my Bachelor 3 (AI & BD track) at KEYCE Informatique',
        'Development and maintenance of enterprise web & mobile applications',
        'Design of modular components and scalable software architectures',
        'RESTful API integration and data flow optimization',
        'Active participation in agile cycles and technical collaboration',
      ],
    },
    tech: ['React JS', 'Node.js', 'Next.js', 'TypeScript', 'PostgreSQL', 'Git'],
  },
  {
    id: 2,
    role: { fr: 'Stage Développeur Web', en: 'Web Developer Internship' },
    company: 'CCN Technologie & Nje Lih Fa',
    period: '2025 - 2026 · Bachelor 2',
    type: 'stage',
    description: {
      fr: [
        'Réalisation de Mentora, une plateforme LMS de formations en ligne',
        'Stage effectué dans le cadre de mon Bachelor 2 à KEYCE Informatique',
      ],
      en: [
        'Built Mentora, an LMS platform for online training courses',
        'Internship completed as part of my Bachelor 2 at KEYCE Informatique',
      ],
    },
    tech: ['React JS', 'Next.js', 'Node.js'],
  },
  {
    id: 3,
    role: { fr: 'Projets Bachelor 2', en: 'Bachelor 2 Projects' },
    company: 'KEYCE Informatique',
    period: '2025 - 2026',
    type: 'projet',
    description: {
      fr: [
        'Vano Chat — réseau social complet (React JS + Node JS)',
        'Site e-commerce de vêtements (React JS + Node JS)',
        'Legacy — location d\'espace de travail (React JS + Next JS)',
        'Générateur de billets d\'événement QR (React JS + Node JS)',
      ],
      en: [
        'Vano Chat — complete social network (React JS + Node JS)',
        'Clothing e-commerce website (React JS + Node JS)',
        'Legacy — workspace rental platform (React JS + Next JS)',
        'QR event ticket generator (React JS + Node JS)',
      ],
    },
    tech: ['React JS', 'Next.js', 'Node.js', 'PostGreSQL'],
  },
  {
    id: 4,
    role: { fr: 'Stage Développeur Web', en: 'Web Developer Internship' },
    company: 'Egalité pour Tous',
    period: '2024 - 2025 · 3 mois · Bachelor 1',
    type: 'stage',
    description: {
      fr: [
        'Stage de 3 mois effectué dans le cadre de mon Bachelor 1 à KEYCE Informatique',
        'Développement du site web de l\'événement « La Journée de l\'emploi »',
        'Couverture médiatique nationale à la télévision et radio Balafon',
      ],
      en: [
        '3-month internship completed during my Bachelor 1 at KEYCE Informatique',
        'Developed the website for the "Job Day" event',
        'National media coverage on Balafon TV and radio',
      ],
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP'],
  },
  {
    id: 5,
    role: { fr: 'Projets Bachelor 1', en: 'Bachelor 1 Projects' },
    company: 'KEYCE Informatique',
    period: '2024 - 2025',
    type: 'projet',
    description: {
      fr: [
        'Conception d\'algorithmes et programmation orientée objet',
        'Modélisation et requêtage bases de données relationnelles SQL',
        'Projets web fondamentaux et architecture logicielle',
      ],
      en: [
        'Algorithm design and object-oriented programming',
        'Relational SQL database modeling and query engineering',
        'Core web development projects and software architecture',
      ],
    },
    tech: ['Python', 'SQL', 'HTML / CSS', 'JavaScript', 'Git'],
  },
];

// ─── Education ────────────────────────────────────────────────────────────────

export interface Education {
  id: number;
  degree: { fr: string; en: string };
  school: string;
  period: string;
  current: boolean;
  description: { fr: string; en: string };
}

export const educationList: Education[] = [
  {
    id: 1,
    degree: {
      fr: 'Bachelor 3 Informatique - Filière IA & BD (2026-2027)',
      en: 'Bachelor 3 Computer Science - AI & BD Track (2026-2027)'
    },
    school: 'KEYCE Informatique & IA',
    period: '2026 - 2027 (En cours)',
    current: true,
    description: {
      fr: 'Spécialisation avancée en informatique et intelligence artificielle : ingénierie logicielle, intégration de modèles d\'IA, architectures distribuées, bases de données et développement full-stack.',
      en: 'Advanced specialization in computer science and artificial intelligence: software engineering, AI model integration, distributed architectures, databases, and full-stack development.'
    },
  },
  {
    id: 2,
    degree: {
      fr: 'Bachelor 2 Informatique - Tronc Commun (2025-2026)',
      en: 'Bachelor 2 Computer Science - Core Curriculum (2025-2026)'
    },
    school: 'KEYCE Informatique',
    period: '2025 - 2026',
    current: false,
    description: {
      fr: 'Formation en tronc commun informatique : algorithmique avancée, programmation orientée objet, technologies web & mobile et bases de données.',
      en: 'Core curriculum in computer science: advanced algorithms, object-oriented programming, web & mobile technologies, and databases.'
    },
  },
  {
    id: 3,
    degree: { fr: 'Bachelor 1 Informatique', en: 'Bachelor 1 Computer Science' },
    school: 'KEYCE Informatique',
    period: '2024 – 2025',
    current: false,
    description: {
      fr: 'Fondamentaux de l\'informatique, programmation orientée objet, bases de données et développement web.',
      en: 'Computer science fundamentals, object-oriented programming, databases and web development.',
    },
  },
  {
    id: 4,
    degree: { fr: 'Classe Préparatoire Maths-Physique', en: 'Mathematics-Physics Preparatory Class' },
    school: 'Esprit Prépa',
    period: '2021 – 2024',
    current: false,
    description: {
      fr: 'Formation scientifique intensive en mathématiques et physique. Admis dans 13 grandes écoles d\'ingénieurs.',
      en: 'Intensive scientific training in mathematics and physics. Admitted to 13 engineering schools.',
    },
  },
  {
    id: 5,
    degree: { fr: 'Baccalauréat', en: 'High School Diploma (Baccalauréat)' },
    school: 'Collège La Conquête',
    period: '2021',
    current: false,
    description: {
      fr: 'Obtention du diplôme de baccalauréat.',
      en: 'Obtained the baccalauréat diploma.',
    },
  },
];
