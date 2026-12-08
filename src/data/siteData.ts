export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string[];
  features: string[];
  imagePlaceholder: string;
}

export interface PhilosophyStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Software" | "Web" | "Seguridad" | "Producto";
  client: string;
  year: string;
  summary: string;
  metrics: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

export const siteData = {
  brand: {
    name: "DP INTECH",
    tagline: "TECNOLOGÍA · INNOVACIÓN · SOLUCIONES DIGITALES",
    heroHeadline: ["Transformamos ideas", "en soluciones que", "impulsan negocios."],
    heroSubtitle:
      "En DP INTECH creemos que la tecnología debe tener un propósito: simplificar procesos, resolver problemas y abrir nuevas oportunidades de crecimiento.",
    introHeadline: "No ofrecemos soluciones genéricas.",
    introCopy:
      "Somos una empresa especializada en desarrollar soluciones tecnológicas que se adaptan a las necesidades de cada negocio. Combinamos desarrollo de software, diseño de experiencias digitales, productos tecnológicos y sistemas de seguridad para ayudar a las empresas a evolucionar, optimizar sus operaciones y alcanzar nuevos objetivos.",
    introSubcopy: "Escuchamos, analizamos y construimos tecnología pensada para cada necesidad.",
    contact: {
      email: "contacto@dpintech.com",
      phone: "+502 2200-0000",
      whatsapp: "https://wa.me/50222000000",
      location: "Ciudad de Guatemala, Guatemala",
      socials: [
        { name: "LinkedIn", href: "https://linkedin.com" },
        { name: "Instagram", href: "https://instagram.com" },
        { name: "GitHub", href: "https://github.com" },
      ],
    },
  },

  stats: [
    { value: 10, suffix: "+", label: "Años creando tecnología" },
    { value: 120, suffix: "+", label: "Soluciones implementadas" },
    { value: 99, suffix: "%", label: "Continuidad operativa" },
    { value: 24, suffix: "/7", label: "Soporte y monitoreo" },
  ],

  services: [
    {
      slug: "desarrollo-de-software",
      number: "01",
      title: "Desarrollo de software a la medida",
      shortDesc:
        "Sistemas diseñados específicamente para automatizar tareas, centralizar información y facilitar la toma de decisiones.",
      fullDesc: [
        "Creamos soluciones de software diseñadas específicamente para las necesidades de cada empresa. Nuestro proceso comienza escuchando y comprendiendo los desafíos de nuestros clientes, identificando procesos que pueden optimizarse y oportunidades para mejorar su productividad.",
        "Desarrollamos sistemas que automatizan tareas, centralizan información y facilitan la toma de decisiones con arquitecturas escalables y seguras.",
      ],
      features: [
        "Automatización de flujos operativos y administrativos",
        "Integración con ERPs, CRMs y APIs existentes",
        "Paneles de control y analítica en tiempo real",
        "Arquitectura cloud escalable y mantenimiento continuo",
      ],
      imagePlaceholder: "1600x1000 px — Interfaz de software a la medida / dashboard corporativo",
    },
    {
      slug: "diseno-y-desarrollo-web",
      number: "02",
      title: "Diseño y desarrollo de sitios web",
      shortDesc:
        "Sitios web modernos, estratégicos y funcionales que fortalecen tu marca y conectan con nuevos clientes.",
      fullDesc: [
        "Llevamos tu negocio al mundo digital mediante sitios web modernos, estratégicos y funcionales.",
        "Diseñamos experiencias digitales que fortalecen la presencia de tu marca, comunican el valor de tus servicios y permiten conectar con nuevos clientes. Te acompañamos desde la conceptualización hasta el lanzamiento de tu sitio web.",
      ],
      features: [
        "Diseño UI/UX orientado a conversión y autoridad de marca",
        "Desarrollo de alto rendimiento (Core Web Vitals > 90)",
        "SEO técnico, arquitectura semántica y animaciones fluidas",
        "Acompañamiento integral desde el concepto hasta producción",
      ],
      imagePlaceholder: "1600x1000 px — Experiencia web premium en escritorio y móvil",
    },
    {
      slug: "sistemas-de-seguridad",
      number: "03",
      title: "Sistemas de seguridad integrales",
      shortDesc:
        "Protección tecnológica para personas, instalaciones y activos empresariales mediante videovigilancia y control de acceso.",
      fullDesc: [
        "Diseñamos e implementamos soluciones tecnológicas de seguridad para proteger personas, instalaciones y activos empresariales.",
        "Integramos tecnologías de videovigilancia, control de acceso, monitoreo y otras herramientas de seguridad, adaptándonos a las características y necesidades de cada proyecto.",
      ],
      features: [
        "Videovigilancia IP de alta definición y analítica inteligente",
        "Control de acceso biométrico y credenciales digitales",
        "Monitoreo centralizado y alertas en tiempo real",
        "Infraestructura redundante para continuidad operativa",
      ],
      imagePlaceholder: "1600x1000 px — Centro de monitoreo y control de acceso inteligente",
    },
  ] as ServiceItem[],

  pixnuby: {
    badge: "Ecosistema DP INTECH · Producto Digital",
    name: "PIXNUBY",
    tagline: "CLOUD STORAGE FOR PHOTOGRAPHERS",
    headline: "Tu trabajo merece un espacio a su altura.",
    description:
      "Pixnuby es una plataforma de almacenamiento digital en la nube diseñada especialmente para fotógrafos y profesionales de la imagen. Ofrecemos un espacio donde pueden almacenar, organizar y gestionar sus fotografías de manera centralizada, manteniendo su trabajo accesible y protegido.",
    valueProps: [
      "Almacenamiento de fotografías en la nube de alta disponibilidad.",
      "Organización y gestión inteligente de archivos digitales.",
      "Acceso a fotografías desde diferentes dispositivos en cualquier lugar.",
      "Una solución pensada exclusivamente para las necesidades de los fotógrafos.",
    ],
    targetMarket: "Fotógrafos independientes, estudios fotográficos y profesionales de la imagen.",
  },

  philosophy: [
    {
      number: "01",
      title: "Escuchamos",
      description: "Comprendemos las necesidades, dificultades y objetivos de cada cliente.",
      detail: "Inmersión en tu operación para entender el problema real antes de escribir una línea de código.",
    },
    {
      number: "02",
      title: "Analizamos",
      description: "Identificamos oportunidades, procesos que pueden optimizarse y la tecnología más adecuada.",
      detail: "Diseñamos la arquitectura técnica y estratégica con el mejor retorno de inversión.",
    },
    {
      number: "03",
      title: "Desarrollamos",
      description: "Diseñamos y construimos soluciones funcionales, escalables y adaptadas a cada proyecto.",
      detail: "Iteraciones ágiles, código limpio, pruebas rigurosas y enfoque en experiencia de usuario.",
    },
    {
      number: "04",
      title: "Impulsamos",
      description: "Acompañamos la implementación y evolución de nuestras soluciones para generar resultados reales.",
      detail: "Despliegue, capacitación, monitoreo y evolución continua como tu aliado estratégico.",
    },
  ] as PhilosophyStep[],

  whyUs: [
    {
      title: "Tecnología con propósito",
      desc: "Cada desarrollo responde a un objetivo de negocio medible: ahorrar tiempo, reducir errores o escalar ventas.",
    },
    {
      title: "Ecosistema integral",
      desc: "Unimos software a la medida, presencia web y seguridad física/digital bajo un mismo aliado estratégico.",
    },
    {
      title: "Acompañamiento real",
      desc: "No entregamos y desaparecemos. Evolucionamos tus plataformas junto al crecimiento de tu empresa.",
    },
  ],

  projects: [
    {
      slug: "plataforma-logistica-erp",
      title: "Centralización Operativa & ERP",
      category: "Software",
      client: "Grupo Logístico Regional",
      year: "2026",
      summary: "Sistema a la medida para automatizar inventarios, facturación y trazabilidad de rutas en tiempo real.",
      metrics: "-42% en tiempos administrativos",
    },
    {
      slug: "pixnuby-cloud-platform",
      title: "Pixnuby Cloud Storage",
      category: "Producto",
      client: "Producto Propio DP INTECH",
      year: "2026",
      summary: "Plataforma cloud especializada para fotógrafos y estudios con gestión centralizada de galerías.",
      metrics: "Acceso multi-dispositivo 99.9%",
    },
    {
      slug: "portal-corporativo-b2b",
      title: "Ecosistema Web B2B",
      category: "Web",
      client: "Consultora Industrial",
      year: "2025",
      summary: "Rediseño estratégico y desarrollo Next.js orientado a captación de leads corporativos.",
      metrics: "+180% en solicitudes calificadas",
    },
    {
      slug: "seguridad-campus-empresarial",
      title: "Seguridad Integral Campus",
      category: "Seguridad",
      client: "Parque Empresarial",
      year: "2025",
      summary: "Integración de videovigilancia IP, control de acceso biométrico y monitoreo centralizado.",
      metrics: "Cobertura 24/7 sin puntos ciegos",
    },
  ] as ProjectItem[],

  clients: [
    "NEXUS CORP",
    "PIXNUBY",
    "GRUPO VÉRTICE",
    "ALTIPLANO LOGISTICS",
    "ESTUDIO LUMEN",
    "SOLARIS ENERGY",
    "KINETIC LABS",
    "METROSEGURIDAD",
  ],

  blogPosts: [
    {
      slug: "software-a-la-medida-vs-generico",
      title: "¿Cuándo dar el salto de herramientas genéricas a software a la medida?",
      date: "18 Nov 2026",
      category: "Software",
      readTime: "4 min",
      excerpt:
        "Analizamos las señales clave que indican que tu empresa está perdiendo competitividad por adaptar sus procesos a plantillas rígidas.",
      content: [
        "Muchas empresas comienzan operando con hojas de cálculo y herramientas genéricas. Al principio funciona, pero conforme crece el volumen de operaciones, aparecen cuellos de botella.",
        "El software a la medida permite que la tecnología se adapte a tu flujo de trabajo y no al revés, centralizando datos y automatizando tareas repetitivas.",
      ],
    },
    {
      slug: "pixnuby-almacenamiento-fotografos",
      title: "Pixnuby: por qué los fotógrafos necesitan una nube diseñada para su flujo",
      date: "04 Nov 2026",
      category: "Producto",
      readTime: "3 min",
      excerpt:
        "Las nubes genéricas no entienden el peso, la organización ni la urgencia de un estudio fotográfico profesional.",
      content: [
        "Pixnuby nace dentro de DP INTECH para resolver un problema concreto: mantener miles de fotografías organizadas, accesibles y protegidas desde cualquier dispositivo.",
        "Con una arquitectura pensada para profesionales de la imagen, el almacenamiento deja de ser un archivo muerto para convertirse en una herramienta de trabajo diaria.",
      ],
    },
    {
      slug: "seguridad-integral-empresarial",
      title: "Convergencia entre seguridad física y monitoreo digital en empresas",
      date: "22 Oct 2026",
      category: "Seguridad",
      readTime: "5 min",
      excerpt:
        "Cómo la integración de videovigilancia IP y control de acceso inteligente protege activos y optimiza la gestión.",
      content: [
        "La seguridad moderna ya no consiste en cámaras aisladas. Hoy se trata de integrar control de acceso, analítica de video y monitoreo centralizado.",
        "En DP INTECH diseñamos sistemas adaptados a la infraestructura y nivel de riesgo real de cada instalación.",
      ],
    },
  ] as BlogPost[],
};
