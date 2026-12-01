export type Language = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  current?: boolean;
  featured?: boolean;
  brands?: string[];
  bullets: {
    en: string[];
    es: string[];
  };
  technologies: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: 'sfra' | 'headless' | 'integrations' | 'fullstack';
  categoryLabel: LocalizedText;
  clientOrContext: string;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    es: string[];
  };
  stack: string[];
  links?: ProjectLink[];
  featured?: boolean;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  credentialId: string;
  date: LocalizedText;
  primary?: boolean;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: string[];
}

export interface CourseItem {
  name: LocalizedText;
  date: LocalizedText;
  provider?: string;
}

export interface SpokenLanguageItem {
  id: string;
  name: LocalizedText;
  level: LocalizedText;
  code: string;
}

export const profileData = {
  fullName: 'Héctor Alionzo Félix Covarrubias',
  shortName: 'Héctor Félix',
  monogram: 'HF',
  role: {
    en: 'Salesforce B2C Commerce Technical Lead & Senior Software Developer',
    es: 'Technical Lead en Salesforce B2C Commerce y Desarrollador Senior',
  },
  availability: {
    en: 'Available for Tech Lead & Architecture Consulting',
    es: 'Disponible para Tech Lead y Consultoría de Arquitectura',
  },
  location: {
    en: 'Mexico · Remote Worldwide',
    es: 'México · Remoto Global',
  },
  summary: {
    en: 'Certified Salesforce B2C Commerce Technical Lead and Senior Developer with 7+ years of experience architecting and delivering enterprise e-commerce solutions across SFRA, Composable Storefront (Headless & PWA Kit), Managed Runtime (MRT), and SiteGenesis — including 3+ years leading multi-developer engineering teams for global retail brands.',
    es: 'Technical Lead y Desarrollador Senior certificado en Salesforce B2C Commerce con más de 7 años de experiencia diseñando y entregando soluciones enterprise de e-commerce en SFRA, Composable Storefront (Headless & PWA Kit), Managed Runtime (MRT) y SiteGenesis — incluyendo más de 3 años liderando equipos de ingeniería para marcas globales.',
  },
  contact: {
    email: 'healfeco@gmail.com',
    phone: '311-156-9564',
    phoneHref: 'tel:+523111569564',
    linkedin: 'https://www.linkedin.com/in/hector-alionzo-felix-covarrubias',
    linkedinLabel: 'linkedin.com/in/hector-alionzo-felix-covarrubias',
    trailblazer: 'https://www.salesforce.com/trailblazer/hector-felix',
    trailblazerLabel: 'salesforce.com/trailblazer/hector-felix',
  },
  metrics: [
    {
      value: '7+',
      label: {
        en: 'Years in Enterprise E-Commerce & Web',
        es: 'Años en E-Commerce Enterprise y Web',
      },
    },
    {
      value: '3+',
      label: {
        en: 'Years Leading Engineering Teams',
        es: 'Años Liderando Equipos de Ingeniería',
      },
    },
    {
      value: '4x',
      label: {
        en: 'Official Certifications (3 Salesforce + Scrum)',
        es: 'Certificaciones Oficiales (3 Salesforce + Scrum)',
      },
    },
    {
      value: '40+',
      label: {
        en: 'Global & Enterprise Retail Storefronts',
        es: 'Tiendas Enterprise y Marcas Globales',
      },
    },
  ],
  pdfs: {
    standard: './Hector_Felix_CV.pdf',
    ats: './Hector_Felix_CV_ATS.pdf',
  },
};

export const uiLabels = {
  nav: {
    overview: { en: 'Overview', es: 'Resumen' },
    brands: { en: 'Work', es: 'Proyectos' },
    experience: { en: 'Experience', es: 'Experiencia' },
    stack: { en: 'Stack', es: 'Stack' },
    credentials: { en: 'Credentials', es: 'Credenciales' },
  },
  actions: {
    copyEmail: { en: 'Copy email', es: 'Copiar email' },
    copied: { en: 'Copied!', es: '¡Copiado!' },
    downloadCv: { en: 'CV / Export PDF', es: 'CV / Exportar PDF' },
    printPage: { en: 'Print / Save Live CV (PDF)', es: 'Imprimir / Guardar CV (PDF)' },
    downloadStandardPdf: { en: 'Download Visual CV (EN)', es: 'Descargar CV Visual (EN)' },
    downloadAtsPdf: { en: 'Download Executive ATS CV (EN)', es: 'Descargar CV ATS (EN)' },
    expandDetails: { en: 'Show details', es: 'Ver detalles' },
    collapseDetails: { en: 'Hide details', es: 'Ocultar detalles' },
    viewTrailblazer: { en: 'Trailblazer Profile', es: 'Perfil Trailblazer' },
  },
  sections: {
    brandsTitle: {
      en: 'Selected Brands & Architecture',
      es: 'Marcas y Arquitectura Destacada',
    },
    brandsSubtitle: {
      en: 'Enterprise storefronts, headless architectures, and mission-critical integrations delivered across LATAM, US, and global markets.',
      es: 'Storefronts enterprise, arquitecturas headless e integraciones críticas entregadas para mercados globales y de LATAM.',
    },
    experienceTitle: {
      en: 'Career Timeline',
      es: 'Trayectoria Profesional',
    },
    experienceSubtitle: {
      en: 'Progression from full-stack software engineering to technical leadership in Salesforce B2C Commerce.',
      es: 'Evolución desde ingeniería de software full-stack hasta liderazgo técnico en Salesforce B2C Commerce.',
    },
    stackTitle: {
      en: 'Technical Architecture & Stack',
      es: 'Arquitectura Técnica y Stack',
    },
    stackSubtitle: {
      en: 'Production-tested capabilities across SFCC storefronts, APIs, Business Manager operations, and modern web engineering.',
      es: 'Capacidades probadas en producción sobre storefronts SFCC, APIs, operaciones en Business Manager e ingeniería web moderna.',
    },
    credentialsTitle: {
      en: 'Certifications, Education & Compliance',
      es: 'Certificaciones, Educación y Cursos',
    },
  },
  filters: {
    all: { en: 'All', es: 'Todos' },
    sfra: { en: 'SFRA', es: 'SFRA' },
    headless: { en: 'Composable', es: 'Composable' },
    integrations: { en: 'Integrations', es: 'Integraciones' },
    fullstack: { en: 'SaaS & Full-Stack', es: 'SaaS y Full-Stack' },
  },
};

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 'habitos-saas',
    title: 'HabitOS — All-in-One Gym & Fitness SaaS',
    category: 'fullstack',
    categoryLabel: {
      en: 'Founder · SaaS Product',
      es: 'Founder · Producto SaaS',
    },
    clientOrContext: 'HabitOS (habit-os.com.mx)',
    period: { en: '2026 – Present', es: '2026 – Actualidad' },
    featured: true,
    summary: {
      en: 'Founded and engineered an all-in-one SaaS platform for gyms, CrossFit boxes, and fitness centers — unifying automated memberships, recurring billing, POS & inventory, financial analytics, and an athlete mobile web portal.',
      es: 'Fundador y desarrollador de una plataforma SaaS integral para gimnasios, boxes de CrossFit y centros de fitness — unificando control de membresías, facturación recurrente, punto de venta e inventario, analítica y portal web móvil para atletas.',
    },
    highlights: {
      en: [
        'Official WhatsApp Business API integration for automated reminders & bulk messaging',
        'Athlete mobile web portal with QR digital check-in, class booking, WODs & PR tracking',
        'Admin dashboard with traffic-light expiration alerts, Cmd+K spotlight & multi-branch support',
      ],
      es: [
        'Integración oficial con WhatsApp Business API para recordatorios y mensajería automatizada',
        'Portal web móvil para atletas con check-in por QR, reservas de clases, WODs y récords personales',
        'Panel administrativo con semáforo de vencimientos, búsqueda Cmd+K y soporte multi-sucursal',
      ],
    },
    stack: ['React', 'SaaS Architecture', 'WhatsApp Business API', 'POS & Billing', 'QR Check-in'],
    links: [{ label: 'habit-os.com.mx', url: 'https://habit-os.com.mx/' }],
  },
  {
    id: 'enterprise-sfcc-architecture',
    title: 'Enterprise Multi-Site SFRA & Composable Architecture',
    category: 'headless',
    categoryLabel: {
      en: 'Composable & SFRA',
      es: 'Composable y SFRA',
    },
    clientOrContext: 'The Blue Option @ Viseo',
    period: { en: '2026 – Present', es: '2026 – Actualidad' },
    featured: true,
    summary: {
      en: 'End-to-end technical leadership for enterprise B2C storefronts across SFRA and Composable Storefront (PWA Kit & Managed Runtime), aligning custom cartridges, Page Designer, and SCAPI/SLAS integrations.',
      es: 'Liderazgo técnico integral para storefronts B2C enterprise en SFRA y Composable Storefront (PWA Kit y Managed Runtime), alineando cartridges propios, Page Designer e integraciones SCAPI/SLAS.',
    },
    highlights: {
      en: [
        'Scalable custom & LINK cartridges, hooks, and modular controllers',
        'OMS/ERP & payment gateway architecture via SFCC Services & Job Framework',
        'Multi-site localization, caching strategy, and CI/CD release governance',
      ],
      es: [
        'Cartridges custom y LINK escalables, hooks y controladores modulares',
        'Arquitectura OMS/ERP y pasarelas de pago con SFCC Services y Job Framework',
        'Localización multi-sitio, estrategia de caché y gobierno de releases CI/CD',
      ],
    },
    stack: ['SFRA', 'Composable Storefront', 'PWA Kit', 'MRT', 'SCAPI', 'SLAS', 'React', 'Node.js'],
  },
  {
    id: 'latam-retail-flagships',
    title: 'High-Traffic LATAM Retail Storefronts',
    category: 'sfra',
    categoryLabel: {
      en: 'Enterprise SFRA',
      es: 'SFRA Enterprise',
    },
    clientOrContext:
      'Under Armour · New Balance · Rotter & Krauss · DAX · Landmark · Chic Denim · Indian · Pastelería Lety · Pits2Go · Sears · Sanborns',
    period: { en: '2022 – 2026', es: '2022 – 2026' },
    featured: true,
    summary: {
      en: 'Led multi-developer Salesforce B2C Commerce delivery teams across flagship retail, fashion, home, automotive, and food-tech storefronts — scaling checkout reliability, automated catalog/inventory jobs, and reusable Page Designer ecosystems.',
      es: 'Liderazgo de equipos multidisciplinarios SFCC para marcas líderes de retail, moda, hogar, automotriz y food-tech — optimizando la estabilidad de checkout, jobs automatizados de catálogo/inventario y componentes reutilizables en Page Designer.',
    },
    highlights: {
      en: [
        'Mission-critical payment gateway & third-party webhook integrations',
        'Business Manager production governance across multi-site environments',
        'Peer code reviews, sprint estimation, and developer mentoring',
      ],
      es: [
        'Integraciones críticas de pasarelas de pago y webhooks de terceros',
        'Gobierno productivo en Business Manager para entornos multi-sitio',
        'Code reviews, estimaciones técnicas y mentoría a desarrolladores',
      ],
    },
    stack: ['Salesforce B2C', 'SFRA', 'OCAPI', 'SCAPI', 'Page Designer', 'Payment Gateways', 'ISML'],
    links: [
      { label: 'underarmour.com.ar', url: 'https://www.underarmour.com.ar/' },
      { label: 'newbalance.com.ar', url: 'https://www.newbalance.com.ar/' },
      { label: 'ryk.cl', url: 'https://www.ryk.cl/' },
      { label: 'dax.com.mx', url: 'https://www.dax.com.mx/' },
      { label: 'landmark.com.ar', url: 'https://www.landmark.com.ar/' },
      { label: 'chicdenim.com.ar', url: 'https://chicdenim.com.ar/' },
      { label: 'indian.ar', url: 'https://www.indian.ar/' },
      { label: 'pastelerialety.com', url: 'https://www.pastelerialety.com/' },
      { label: 'pits2go.com', url: 'https://www.pits2go.com/' },
    ],
  },
  {
    id: 'global-luxury-lifestyle',
    title: 'Global Luxury, Energy, Travel & Media',
    category: 'integrations',
    categoryLabel: {
      en: 'Custom Cartridges',
      es: 'Cartridges y APIs',
    },
    clientOrContext:
      'Montblanc · MySamsung · PAE Agro · PAE Spot · Flecha Bus · Vocento (Oferplan) · Fantasilandia · Vans · ArticFox',
    period: { en: '2019 – 2024', es: '2019 – 2024' },
    summary: {
      en: 'Engineered custom cartridges, localization resource bundles (.properties), ISML templates, and third-party service integrations for global luxury, consumer electronics, energy, travel, and digital media brands.',
      es: 'Desarrollo de cartridges a medida, resource bundles (.properties), plantillas ISML e integraciones de servicios externos para marcas internacionales de lujo, tecnología, energía, transporte y medios digitales.',
    },
    highlights: {
      en: [
        'Resilient REST/SOAP & SFCC Services Framework adapters',
        'Custom storefront UI modules and cross-functional QA delivery',
      ],
      es: [
        'Adaptadores resilientes REST/SOAP sobre SFCC Services Framework',
        'Módulos UI personalizados en storefront y entrega con QA multidisciplinario',
      ],
    },
    stack: ['Custom Cartridges', 'ISML', 'SFCC Script API', 'REST/SOAP', 'SCSS', 'JavaScript'],
    links: [
      { label: 'montblanc.com', url: 'https://www.montblanc.com/en-ae' },
      { label: 'mysamsung.com.mx', url: 'https://www.mysamsung.com.mx/' },
      { label: 'PAE Agro', url: 'https://www.axionenergy.com/agro-360/#01' },
      { label: 'PAE Spot', url: 'https://www.spottogo.com.ar/' },
      { label: 'flechabus.com.ar', url: 'https://www.flechabus.com.ar/' },
      { label: 'Vocento · Oferplan', url: 'https://www.vocento.com/' },
      { label: 'fantasilandia.cl', url: 'https://www.fantasilandia.cl/' },
    ],
  },
  {
    id: 'healthcare-and-virtual-agent',
    title: 'Healthcare Operations & Museum Virtual Agent',
    category: 'fullstack',
    categoryLabel: {
      en: 'Full-Stack Web',
      es: 'Web Full-Stack',
    },
    clientOrContext: 'CareOptimize · CICESE – UT3 · ITESG',
    period: { en: '2017 – 2019', es: '2017 – 2019' },
    summary: {
      en: 'Built HIPAA-compliant healthcare appointment and reporting dashboards with SQL Server/SSRS alongside an interactive Q&A Virtual Agent for a local museum.',
      es: 'Desarrollo de sistemas clínicos y reportería bajo estándar HIPAA con SQL Server/SSRS, además de un Agente Virtual interactivo de preguntas y respuestas para museo local.',
    },
    highlights: {
      en: [
        'Hospital operations & patient history reporting via SSRS & PostgreSQL',
        'Interactive Q&A assistant using React, C#, PHP, and JSON/XML',
      ],
      es: [
        'Reportería hospitalaria e historial clínico con SSRS y PostgreSQL',
        'Asistente interactivo Q&A desarrollado con React, C#, PHP y JSON/XML',
      ],
    },
    stack: ['React', 'C#', 'PHP', 'SQL Server', 'SSRS', 'PostgreSQL', 'Jaspersoft'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'viseo',
    role: {
      en: 'Senior Developer | Tech Lead',
      es: 'Desarrollador Senior | Tech Lead',
    },
    company: 'The Blue Option @ Viseo',
    period: {
      en: 'Mar 2026 – Present',
      es: 'Mar 2026 – Actualidad',
    },
    current: true,
    featured: true,
    bullets: {
      en: [
        'Spearheading Salesforce B2C Commerce (SFCC) engineering teams on enterprise e-commerce implementations, owning end-to-end technical architecture across SFRA and Composable Storefront (Headless / PWA Kit & Managed Runtime).',
        'Designing and reviewing scalable custom and LINK cartridges, modular controllers, hooks, ISML templates, Page Designer components, and localization resource bundles (.properties) aligned with Salesforce B2C Commerce best practices.',
        'Architecting resilient third-party, OMS/ERP, and payment gateway integrations leveraging OCAPI, SCAPI, SLAS, REST/SOAP APIs, Webhooks, the SFCC Services Framework, and custom batch processes via the SFCC Job Framework.',
        'Leading advanced Business Manager configuration and operations — Services & Credentials, Jobs, Catalogs, Pricing, Promotions, Site Preferences, Custom/System Objects, Multi-Site localization, Caching/Performance tuning, and Code/Data Replication.',
        'Driving sprint technical planning, effort estimations, rigorous Bitbucket pull-request code reviews, CI/CD release coordination, developer mentoring, and direct technical alignment with client stakeholders via Jira.',
      ],
      es: [
        'Liderazgo de equipos de ingeniería Salesforce B2C Commerce (SFCC) en implementaciones enterprise, siendo responsable de la arquitectura técnica integral en SFRA y Composable Storefront (Headless / PWA Kit y Managed Runtime).',
        'Diseño y revisión de cartridges custom y LINK escalables, controladores modulares, hooks, plantillas ISML, componentes de Page Designer y resource bundles (.properties) alineados con mejores prácticas de SFCC.',
        'Arquitectura de integraciones resilientes con terceros, OMS/ERP y pasarelas de pago usando OCAPI, SCAPI, SLAS, APIs REST/SOAP, Webhooks, SFCC Services Framework y procesos batch con Job Framework.',
        'Configuración avanzada y operación en Business Manager: Services & Credentials, Jobs, Catálogos, Precios, Promociones, Site Preferences, Custom/System Objects, localización multi-sitio, caché/performance y replicación.',
        'Planeación técnica de sprints, estimaciones, revisiones rigurosas de PRs en Bitbucket, coordinación de releases CI/CD, mentoría técnica y alineación directa con clientes en Jira.',
      ],
    },
    technologies: [
      'SFRA',
      'Composable Storefront',
      'PWA Kit',
      'MRT',
      'Custom & LINK Cartridges',
      'OCAPI / SCAPI / SLAS',
      'React',
      'Node.js',
      'Page Designer',
      'Business Manager',
      'CI/CD',
    ],
  },
  {
    id: 'solucionet',
    role: {
      en: 'Senior Developer | Tech Lead',
      es: 'Desarrollador Senior | Tech Lead',
    },
    company: 'Solucionet',
    period: {
      en: 'Apr 2024 – Feb 2026',
      es: 'Abr 2024 – Feb 2026',
    },
    featured: true,
    brands: ['Under Armour', 'New Balance', 'Rotter & Krauss', 'Sears', 'Sanborns'],
    bullets: {
      en: [
        'Led multi-developer Salesforce B2C Commerce delivery teams across high-traffic enterprise retail storefronts including Under Armour, New Balance, Rotter & Krauss, Sears, and Sanborns.',
        'Architected and delivered scalable SFRA and Headless (Composable Storefront / PWA Kit) solutions — building custom and LINK cartridges, controllers, hooks, ISML templates, localization resource bundles, and reusable Page Designer components.',
        'Engineered and coordinated mission-critical third-party and payment gateway integrations using OCAPI, SCAPI, SLAS, REST/SOAP APIs, Webhooks, SFCC Services Framework, and automated catalog/order/inventory batch jobs.',
        'Managed Business Manager administration and production readiness across multi-site environments, caching & performance optimization, and Code/Data Replication.',
        'Established engineering standards through Bitbucket code reviews, technical documentation, effort estimation, CI/CD workflows, and mentoring mid-level and junior developers.',
      ],
      es: [
        'Liderazgo de equipos de entrega Salesforce B2C Commerce en tiendas retail de alto tráfico: Under Armour, New Balance, Rotter & Krauss, Sears y Sanborns.',
        'Arquitectura y desarrollo en SFRA y Headless (Composable Storefront / PWA Kit): cartridges custom y LINK, controladores, hooks, plantillas ISML, localización y componentes reutilizables de Page Designer.',
        'Implementación y coordinación de pasarelas de pago e integraciones críticas mediante OCAPI, SCAPI, SLAS, REST/SOAP, Webhooks, SFCC Services Framework y jobs batch automatizados.',
        'Administración integral de Business Manager y preparación productiva multi-sitio, optimización de caché/rendimiento y replicación de código y datos.',
        'Definición de estándares mediante code reviews en Bitbucket, documentación técnica, estimaciones, flujos CI/CD y mentoría a desarrolladores junior y mid-level.',
      ],
    },
    technologies: [
      'Salesforce B2C',
      'SFRA',
      'Composable Storefront',
      'PWA Kit',
      'OCAPI / SCAPI',
      'Payment Gateways',
      'React',
      'Node.js',
      'SCSS',
      'Webpack',
    ],
  },
  {
    id: 'acid-labs',
    role: {
      en: 'Technical Lead',
      es: 'Technical Lead',
    },
    company: 'Acid Labs',
    period: {
      en: 'Sep 2022 – Apr 2024',
      es: 'Sep 2022 – Abr 2024',
    },
    featured: true,
    brands: ['Under Armour', 'New Balance', 'Fantasilandia', 'Rotter & Krauss'],
    bullets: {
      en: [
        'Led technical implementation and guided development teams on Salesforce B2C Commerce projects for Under Armour, New Balance, Fantasilandia, and Rotter & Krauss (RyK).',
        'Enforced code quality through peer reviews, built custom cartridges, resource properties, and third-party integrations, supported architecture design and technical estimations, and mentored junior and mid-level developers.',
      ],
      es: [
        'Liderazgo de implementación técnica y guía de equipos en proyectos Salesforce B2C Commerce para Under Armour, New Balance, Fantasilandia y Rotter & Krauss (RyK).',
        'Aseguramiento de calidad con peer reviews, desarrollo de cartridges propios, resource properties e integraciones con terceros, apoyo en arquitectura, estimaciones y mentoría.',
      ],
    },
    technologies: [
      'Salesforce B2C',
      'SFRA',
      'Custom Cartridges',
      'Business Manager',
      'Jobs & Services',
      'JavaScript',
      'ISML',
      'Bitbucket',
    ],
  },
  {
    id: 'tech-mahindra',
    role: {
      en: 'Technical Lead',
      es: 'Technical Lead',
    },
    company: 'Tech Mahindra — Born Group — Gray Wolf',
    period: {
      en: 'Jul 2021 – Sep 2022',
      es: 'Jul 2021 – Sep 2022',
    },
    featured: true,
    brands: ['Montblanc', 'Vans', 'ArticFox'],
    bullets: {
      en: [
        'Salesforce B2C Commerce e-commerce development and implementation projects (custom cartridges, ISML templates, resource properties, and third-party integrations) for global brands including Montblanc, Vans, and ArticFox.',
      ],
      es: [
        'Desarrollo e implementación de soluciones e-commerce en Salesforce B2C Commerce (cartridges propios, plantillas ISML, resource properties e integraciones de terceros) para marcas globales como Montblanc, Vans y ArticFox.',
      ],
    },
    technologies: ['Salesforce B2C', 'Custom Cartridges', 'ISML', 'JavaScript', 'Third-Party Integrations', 'SCSS'],
  },
  {
    id: 'united-virtualities',
    role: {
      en: 'Software Developer',
      es: 'Desarrollador de Software',
    },
    company: 'United Virtualities',
    period: {
      en: 'Nov 2019 – May 2020',
      es: 'Nov 2019 – May 2020',
    },
    bullets: {
      en: [
        'Salesforce B2C Commerce e-commerce development and implementation projects, including custom cartridges, ISML templates, resource properties, and third-party integrations.',
      ],
      es: [
        'Desarrollo e implementación en Salesforce B2C Commerce, incluyendo cartridges personalizados, plantillas ISML, archivos de propiedades e integraciones con servicios externos.',
      ],
    },
    technologies: ['Salesforce B2C', 'Custom Cartridges', 'ISML', 'JavaScript', 'jQuery', 'Bootstrap'],
  },
  {
    id: 'careoptimize',
    role: {
      en: 'Software Developer',
      es: 'Desarrollador de Software',
    },
    company: 'CareOptimize @ Arteaga Desarrollo de Software',
    period: {
      en: 'Jul 2018 – Nov 2019',
      es: 'Jul 2018 – Nov 2019',
    },
    bullets: {
      en: [
        'Web development and healthcare reporting for appointments, patient history, and hospital operations, improving system efficiency and patient care.',
      ],
      es: [
        'Desarrollo web y reportería médica para citas, historial clínico y operación hospitalaria, mejorando la eficiencia del sistema y atención al paciente.',
      ],
    },
    technologies: ['JavaScript', 'HTML/CSS', 'Bootstrap', 'jQuery', 'SQL Server', 'SSRS'],
  },
  {
    id: 'cicese',
    role: {
      en: 'Software Developer',
      es: 'Desarrollador de Software',
    },
    company: 'Unidad de Transferencia Tecnológica Tepic (CICESE – UT3)',
    period: {
      en: 'Jan 2018 – May 2018',
      es: 'Ene 2018 – May 2018',
    },
    bullets: {
      en: [
        'Developed an interactive Q&A Virtual Agent providing visitor information for a local museum; completed Salesforce Commerce Cloud development courses, sandbox integrations, and SFCC site setup.',
      ],
      es: [
        'Desarrollo de un Agente Virtual interactivo de preguntas y respuestas para visitantes de un museo local; formación inicial en Salesforce Commerce Cloud, integraciones en sandbox y configuración de sitios.',
      ],
    },
    technologies: ['C#', 'React', 'PHP', 'JavaScript', 'JSON / XML', 'WordPress'],
  },
  {
    id: 'itesg',
    role: {
      en: 'Software Developer',
      es: 'Desarrollador de Software',
    },
    company: 'Instituto Tecnológico Superior de Guanajuato (ITESG)',
    period: {
      en: 'Jun 2017 – Aug 2017',
      es: 'Jun 2017 – Ago 2017',
    },
    bullets: {
      en: [
        'Delivered 5+ new client functionalities, improved 20+ existing features, and provided on-site client support to enhance system performance and user experience.',
      ],
      es: [
        'Entrega de más de 5 nuevas funcionalidades para cliente, mejora de más de 20 módulos existentes y soporte técnico en sitio optimizando rendimiento y experiencia de usuario.',
      ],
    },
    technologies: ['PHP', 'JavaScript', 'PostgreSQL', 'Jaspersoft Studio', 'Bootstrap'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'sfcc-core',
    title: {
      en: 'SFCC Storefront & Architecture',
      es: 'SFCC Storefront y Arquitectura',
    },
    description: {
      en: 'End-to-end storefront engineering across classic, SFRA, and headless runtimes.',
      es: 'Ingeniería completa de storefronts en arquitecturas clásicas, SFRA y headless.',
    },
    skills: [
      'Salesforce B2C Commerce',
      'SFRA',
      'Composable Storefront',
      'PWA Kit & Headless',
      'Managed Runtime (MRT)',
      'SiteGenesis',
      'Custom & LINK Cartridges',
      'Controllers & Hooks',
      'B2C Script API',
      'ISML Templates',
      'Page Designer',
      'Resource Bundles (.properties)',
    ],
  },
  {
    id: 'apis-integrations',
    title: {
      en: 'APIs, Auth & Integrations',
      es: 'APIs, Auth e Integraciones',
    },
    description: {
      en: 'Resilient omnichannel, OMS/ERP, and payment gateway connectivity.',
      es: 'Conectividad omnicanal resiliente con OMS/ERP y pasarelas de pago.',
    },
    skills: [
      'OCAPI',
      'SCAPI',
      'SLAS',
      'REST / SOAP APIs',
      'Webhooks',
      'SFCC Services Framework',
      'SFCC Job Framework',
      'Payment Gateways',
      'Third-Party Integrations',
      'Postman',
      'JSON / XML',
    ],
  },
  {
    id: 'bm-ops',
    title: {
      en: 'Business Manager & Operations',
      es: 'Business Manager y Operación',
    },
    description: {
      en: 'Production governance, localization, performance tuning, and release pipelines.',
      es: 'Gobierno productivo, localización multi-sitio, caché y pipelines de entrega.',
    },
    skills: [
      'Business Manager',
      'Catalogs & Pricing',
      'Promotions & Campaigns',
      'Site Preferences',
      'Custom & System Objects',
      'Content Slots & Assets',
      'Multi-Site & Localization',
      'Caching & Performance',
      'Code & Data Replication',
    ],
  },
  {
    id: 'web-leadership',
    title: {
      en: 'Frontend, Backend & Leadership',
      es: 'Frontend, Backend y Liderazgo',
    },
    description: {
      en: 'Modern JavaScript engineering paired with Agile technical leadership.',
      es: 'Ingeniería JavaScript moderna combinada con liderazgo técnico ágil.',
    },
    skills: [
      'JavaScript (ES6+)',
      'React',
      'Node.js',
      'HTML5 / CSS3 / SCSS',
      'Webpack',
      'Bootstrap / jQuery',
      'Git & Bitbucket',
      'CI/CD & Jira',
      'SQL Server / PostgreSQL / SSRS',
      'PHP / C#',
      'Team Leadership (3+ yrs)',
      'Code Reviews & Mentoring',
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'b2c-dev',
    name: 'Salesforce B2C Commerce Developer',
    issuer: 'Salesforce',
    credentialId: '22527468',
    date: { en: 'Oct 11, 2021', es: '11 Oct 2021' },
    primary: true,
  },
  {
    id: 'js-dev',
    name: 'Salesforce JavaScript Developer I',
    issuer: 'Salesforce',
    credentialId: '3971746',
    date: { en: 'Dec 22, 2023', es: '22 Dic 2023' },
    primary: true,
  },
  {
    id: 'platform-admin',
    name: 'Salesforce Platform Administrator',
    issuer: 'Salesforce',
    credentialId: '23056306',
    date: { en: 'Mar 17, 2022', es: '17 Mar 2022' },
    primary: true,
  },
  {
    id: 'scrum-master',
    name: 'Scrum Master',
    issuer: 'Scrum Certification',
    credentialId: '45319036822766',
    date: { en: 'Feb 2019', es: 'Feb 2019' },
  },
];

export const education = {
  degree: {
    en: "Bachelor's Degree in Computer Systems",
    es: 'Ingeniería / Licenciatura en Sistemas Computacionales',
  },
  institution: 'Universidad Autónoma de Nayarit',
  year: '2018',
};

export const courses: CourseItem[] = [
  {
    name: {
      en: 'JS, PHP, React, HTML, CSS Flexbox, Bootstrap, Git & WordPress',
      es: 'Cursos de JS, PHP, React, HTML, CSS Flexbox, Bootstrap, Git y WordPress',
    },
    date: { en: 'Nov 2019', es: 'Nov 2019' },
  },
  {
    name: {
      en: 'HIPAA Compliance (Health Insurance Portability & Accountability Act)',
      es: 'Certificación de Cumplimiento HIPAA (Salud y Privacidad de Datos)',
    },
    date: { en: 'Nov 2018', es: 'Nov 2018' },
  },
  {
    name: {
      en: 'Introduction to Android Operating System Programming',
      es: 'Introducción a la Programación en Sistema Operativo Android',
    },
    provider: 'Open Knowledge Center',
    date: { en: 'Oct 2015', es: 'Oct 2015' },
  },
];

export const spokenLanguages: SpokenLanguageItem[] = [
  {
    id: 'es',
    code: 'ES',
    name: { en: 'Spanish', es: 'Español' },
    level: { en: 'Native', es: 'Nativo' },
  },
  {
    id: 'en',
    code: 'EN',
    name: { en: 'English', es: 'Inglés' },
    level: { en: 'Professional', es: 'Profesional' },
  },
];
