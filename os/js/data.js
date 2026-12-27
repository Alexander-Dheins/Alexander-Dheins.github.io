/* ==========================================================================
   LexOS Configuration & Repository Data
   Edita este archivo para agregar/modificar proyectos, enlaces o tu música.
   ========================================================================== */

window.LEXOS_CONFIG = {
  user: {
    name: "Alexander Dheins",
    fullName: "Alexander PY.",
    handle: "Alexander-Dheins",
    hostname: "lexos",
    osName: "Linux 26.12",
    kernel: "6.12.8-arch1-lex",
    wm: "HyprWeb Compositor",
    shell: "zsh 5.9",
    role: "Analista de Infraestructura de TI & Full-Stack Dev",
    company: "Dimarza Corp. · Systems Lex Peru",
    community: "GDG Arequipa",
    location: "Arequipa, Perú",
    email: "alexanderdheins@hotmail.com",
    altEmail: "testdev@lexaqpdev.com",
    website: "https://lexpy.dev/",
    avatar: "https://github.com/Alexander-Dheins.png?size=240",
    avatarFallback: "assets/img/perfilharry.jpeg",
    logo: "assets/img/system-logo.png",
    profileAutoOpenCooldownHours: 6,
    bio: "Analista de Infraestructura de TI y desarrollador Full-Stack enfocado en data centers, optimización de redes, seguridad informática y plataformas web modernas.",
    githubApi: "https://api.github.com/users/Alexander-Dheins",
    githubReposApi: "https://api.github.com/users/Alexander-Dheins/repos?sort=updated&per_page=30",
    socials: [
      { id: "github", label: "GitHub", url: "https://github.com/Alexander-Dheins", user: "@Alexander-Dheins" },
      { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/alexander-puma", user: "/in/alexander-puma" },
      { id: "web", label: "Web", url: "https://lexpy.dev/", user: "lexpy.dev" },
      { id: "mail", label: "Correo", url: "mailto:alexanderdheins@hotmail.com", user: "alexanderdheins@hotmail.com" }
    ],
    badges: [
      { name: "Cisco CCNA: Introduction to Networks", src: "assets/img/badges/cisco-ccna.png" },
      { name: "Fortinet Certified Associate Cybersecurity", src: "assets/img/badges/badge-2.png" },
      { name: "AWS Well-Architected Proficient", src: "assets/img/badges/badge-3.png" }
    ],
    cvUrl: "assets/docs/CV-Alexander-Puma.pdf"
  },

  /* Trayectoria profesional para la ventana de Perfil y Sistema */
  trajectory: [
    {
      period: "ENE. 2026 — ACTUALIDAD",
      current: true,
      role: "Analista de Infraestructura de TI Jr.",
      company: "Dimarza Corporación · Presencial",
      summary: "Creación de soluciones tecnológicas para mejora de data centers, optimización de redes y seguridad informática. Diseño y desarrollo de plataforma core con PHP, React y PostgreSQL."
    },
    {
      period: "JUN. 2024 — ACTUALIDAD",
      current: true,
      role: "Fundador",
      company: "SYSTEMS LEX PERU · Autónomo · Remoto",
      summary: "Desarrollo web a medida, arquitectura frontend/backend, automatización de procesos y pruebas de APIs."
    },
    {
      period: "MAY. 2025 — ENE. 2026",
      current: false,
      role: "Asistente de Infraestructura de TI",
      company: "Dimarza Corporación · Arequipa, Perú",
      summary: "Gestión de infraestructura de TI, integridad de la información, optimización de redes y soporte técnico continuo de sistemas internos."
    },
    {
      period: "ENE. 2025 — ABR. 2025",
      current: false,
      role: "Asistente de TI",
      company: "Dimarza Corporación · Presencial",
      summary: "Soporte técnico corporativo y planificación de inventario tecnológico."
    },
    {
      period: "OCT. 2023 — ENE. 2025",
      current: false,
      role: "Asistente de TI & Practicante de TI",
      company: "VyP ICE S.A.C. · Arequipa, Perú",
      summary: "Soporte técnico y mejora de procesos (Jul. 2024 – Ene. 2025); prácticas de TI desarrollando sistemas de ventas, interfaces interactivas y APIs REST (Oct. 2023 – Jul. 2024)."
    },
    {
      period: "JUN. 2023 — NOV. 2023",
      current: false,
      role: "Técnico de Mantenimiento / Ayudante de Soporte",
      company: "CEPROTEC AQP · Híbrido",
      summary: "Mantenimiento preventivo, reparación de equipos informáticos y resolución de incidencias de hardware y software."
    }
  ],

  /* Configuración del reproductor de audio estilo Apple en el escritorio */
  music: {
    title: "Sweet Heat Lightning",
    artist: "Gregory Alan Isakov · Appaloosa Bones",
    cover: "assets/audio/appaloosa-bones.jpg",
    src: "assets/audio/sweet-heat-lightning.mp3"
  },

  wallpapers: [
    {
      id: "misti",
      name: "Arequipa Misti",
      tag: "Arequipa",
      type: "image",
      src: "assets/img/misti-bg.jpg",
      preview: "url('assets/img/misti-bg.jpg')"
    },
    {
      id: "ocean-sunset",
      name: "Atardecer en el Mar",
      tag: "Océano",
      type: "image",
      src: "assets/img/wallpapers/ocean-sunset.jpg",
      preview: "url('assets/img/wallpapers/ocean-sunset.jpg')"
    },
    {
      id: "city-sunset",
      name: "Ciudad al Atardecer",
      tag: "Urbano",
      type: "image",
      src: "assets/img/wallpapers/city-sunset.jpg",
      preview: "url('assets/img/wallpapers/city-sunset.jpg')"
    },
    {
      id: "fuji-clouds",
      name: "Monte Fuji",
      tag: "Amanecer",
      type: "image",
      src: "assets/img/wallpapers/fuji-clouds.jpg",
      preview: "url('assets/img/wallpapers/fuji-clouds.jpg')"
    }
  ],
  wallpaperIntervalMs: 8000,

  /* Acentos Linux: Verde, Azul Oscuro/Intenso, Blanco (reemplaza Catppuccin) y Gruvbox */
  accents: [
    {
      id: "green",
      name: "Verde Linux",
      hex: "#22c55e",
      onAccent: "#031208",
      soft: "rgba(34, 197, 94, 0.16)",
      glow: "rgba(34, 197, 94, 0.34)"
    },
    {
      id: "blue",
      name: "Azul Profundo",
      hex: "#2563eb",
      onAccent: "#ffffff",
      soft: "rgba(37, 99, 235, 0.22)",
      glow: "rgba(37, 99, 235, 0.42)"
    },
    {
      id: "white",
      name: "Blanco Puro",
      hex: "#f8fafc",
      onAccent: "#05080f",
      soft: "rgba(248, 250, 252, 0.16)",
      glow: "rgba(248, 250, 252, 0.30)"
    },
    {
      id: "amber",
      name: "Gruvbox",
      hex: "#f59e0b",
      onAccent: "#140d02",
      soft: "rgba(245, 158, 11, 0.16)",
      glow: "rgba(245, 158, 11, 0.34)"
    }
  ],

  /* Enlaces del Menu Bar inferior: proyectos abiertos (GitHub y LinkedIn pasaron a la barra superior) */
  dockDirectLinks: [
    {
      id: "dock-lexpy",
      title: "lexpy.dev",
      windowTitle: "lexpy.dev — Portfolio Principal",
      subtitle: "Sitio web oficial y hub profesional",
      url: "https://lexpy.dev/",
      repoUrl: "https://github.com/Alexander-Dheins/lexpy_cloud_portfolio",
      tag: "Web Oficial",
      tech: "TypeScript · Cloud",
      icon: "globe",
      favicon: "assets/img/favicons/lexpy.png",
      blocksIframe: true,
      pinnedDesktop: true
    },
    {
      id: "dock-lexbar",
      title: "LexBar",
      windowTitle: "lexbar_win — Rust Desktop Bar",
      subtitle: "Barra de escritorio moderna escrita en Rust",
      url: "https://lexpy.cloud/",
      repoUrl: "https://github.com/Alexander-Dheins/lexbar_win",
      tag: "Rust App",
      tech: "Rust · Desktop UI",
      icon: "layers",
      favicon: "assets/img/favicons/lexbar.png",
      pinnedDesktop: true
    },
    {
      id: "dock-mineops",
      title: "MineOps",
      windowTitle: "MineOps Demo — Operations Suite",
      subtitle: "Plataforma interactiva de gestión operativa",
      url: "https://mineops-demo-navy.vercel.app",
      repoUrl: "https://github.com/Alexander-Dheins/mineops_demo",
      tag: "Live Demo",
      tech: "TypeScript · Vercel",
      icon: "cpu",
      favicon: "assets/img/favicons/mineops.png",
      pinnedDesktop: true
    },
    {
      id: "dock-hse",
      title: "Gestión HSE",
      windowTitle: "gestion_hse_dmz — Dimarza HSE",
      subtitle: "Sistema de seguridad, salud y medio ambiente",
      url: "https://gestionhsedmz.vercel.app",
      repoUrl: "https://github.com/Alexander-Dheins/gestion_hse_dmz",
      tag: "Enterprise",
      tech: "JavaScript · Web App",
      icon: "shield",
      favicon: "assets/img/favicons/hse.png",
      pinnedDesktop: true
    },
    {
      id: "dock-gastos",
      title: "Gastos App",
      windowTitle: "Control de Gastos — Presupuesto",
      subtitle: "Aplicación multiplataforma de control financiero",
      url: "https://fanpagecontroldegastosapp.vercel.app",
      repoUrl: "https://github.com/Alexander-Dheins/fanpage_control_de_gastos_app",
      tag: "App Web",
      tech: "Flutter · Web",
      icon: "wallet",
      favicon: "assets/img/favicons/gastos.ico",
      pinnedDesktop: true
    },
    {
      id: "dock-dimarza",
      title: "Dimarza",
      windowTitle: "dimarza.com — Sitio Corporativo",
      subtitle: "Página oficial de Dimarza Corp",
      url: "https://www.dimarza.com/",
      repoUrl: "https://github.com/Alexander-Dheins/web-dimarza",
      tag: "Producción",
      tech: "HTML · CSS · JS",
      icon: "building",
      favicon: "assets/img/favicons/dimarza.png",
      pinnedDesktop: false
    }
  ],

  skills: [
    { name: "TypeScript / JavaScript", level: 92, group: "Frontend & Web" },
    { name: "Next.js / React / Node.js", level: 88, group: "Full-Stack" },
    { name: "Rust / Systems UI", level: 78, group: "Systems" },
    { name: "Linux / Shell / Networking", level: 86, group: "Infra & OS" },
    { name: "Python / AI Foundations", level: 80, group: "Backend & Data" },
    { name: "Kotlin / Flutter / Android", level: 82, group: "Mobile" },
    { name: "PHP / MySQL / SQLite", level: 84, group: "Databases" },
    { name: "AWS / GCP / Vercel / Git", level: 85, group: "Cloud & DevOps" }
  ],

  fallbackRepos: [
    {
      name: "lexbar_win",
      description: "Barra de herramientas moderna estilo escritorio desarrollada en Rust.",
      language: "Rust",
      stargazers_count: 0,
      forks_count: 0,
      size: 319,
      fork: false,
      homepage: "https://lexpy.cloud/",
      html_url: "https://github.com/Alexander-Dheins/lexbar_win",
      created_at: "2026-12-20T23:29:10Z",
      updated_at: "2026-12-21T00:00:37Z"
    },
    {
      name: "gestion_hse_dmz",
      description: "Plataforma web de gestión HSE y control operativo para Dimarza.",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      size: 1095,
      fork: false,
      homepage: "https://gestionhsedmz.vercel.app",
      html_url: "https://github.com/Alexander-Dheins/gestion_hse_dmz",
      created_at: "2026-11-26T04:11:30Z",
      updated_at: "2026-11-26T04:29:11Z"
    },
    {
      name: "fanpage_control_de_gastos_app",
      description: "Landing y portal de la aplicación multiplataforma de control de gastos y presupuesto.",
      language: "HTML",
      stargazers_count: 0,
      forks_count: 0,
      size: 5827,
      fork: false,
      homepage: "https://fanpagecontroldegastosapp.vercel.app",
      html_url: "https://github.com/Alexander-Dheins/fanpage_control_de_gastos_app",
      created_at: "2026-11-22T20:47:52Z",
      updated_at: "2026-11-22T21:10:57Z"
    },
    {
      name: "mineops_demo",
      description: "Demo de plataforma operativa y analítica industrial en TypeScript.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      size: 185,
      fork: false,
      homepage: "https://mineops-demo-navy.vercel.app",
      html_url: "https://github.com/Alexander-Dheins/mineops_demo",
      created_at: "2026-11-16T16:59:43Z",
      updated_at: "2026-11-16T17:18:36Z"
    },
    {
      name: "lexpy_cloud_portfolio",
      description: "Portafolio principal en TypeScript para lexpy.dev y lexpy.cloud.",
      language: "TypeScript",
      stargazers_count: 0,
      forks_count: 0,
      size: 582,
      fork: false,
      homepage: "https://lexpy.dev/",
      html_url: "https://github.com/Alexander-Dheins/lexpy_cloud_portfolio",
      created_at: "2026-11-02T04:06:53Z",
      updated_at: "2026-11-10T03:34:49Z"
    },
    {
      name: "web-dimarza",
      description: "Proyecto de la página oficial de Dimarza Corp.",
      language: "HTML",
      stargazers_count: 1,
      forks_count: 0,
      size: 41601,
      fork: false,
      homepage: "https://www.dimarza.com/",
      html_url: "https://github.com/Alexander-Dheins/web-dimarza",
      created_at: "2025-04-21T00:31:50Z",
      updated_at: "2025-06-03T20:17:26Z"
    },
    {
      name: "Portfolioplan_one_lex",
      description: "Diseño e implementación de portafolio interactivo desplegado en Vercel.",
      language: "JavaScript",
      stargazers_count: 6,
      forks_count: 0,
      size: 25409,
      fork: false,
      homepage: "https://portfolioplan-one-lex.vercel.app",
      html_url: "https://github.com/Alexander-Dheins/Portfolioplan_one_lex",
      created_at: "2023-08-08T20:13:09Z",
      updated_at: "2024-08-01T21:02:01Z"
    },
    {
      name: "tienda_virtual_papistore",
      description: "Proyecto de tienda virtual y sustentación en SENATI.",
      language: "CSS",
      stargazers_count: 6,
      forks_count: 0,
      size: 32984,
      fork: false,
      homepage: "",
      html_url: "https://github.com/Alexander-Dheins/tienda_virtual_papistore",
      created_at: "2024-03-03T20:25:18Z",
      updated_at: "2024-08-01T21:01:54Z"
    },
    {
      name: "Coldplay-lex",
      description: "Experiencia web tributo con diseño multimedia interactivo.",
      language: "HTML",
      stargazers_count: 4,
      forks_count: 0,
      size: 35,
      fork: false,
      homepage: "",
      html_url: "https://github.com/Alexander-Dheins/Coldplay-lex",
      created_at: "2024-03-03T21:09:59Z",
      updated_at: "2024-07-28T14:47:46Z"
    },
    {
      name: "widgets",
      description: "Colección de widgets modernos desarrollados con JavaScript y CSS.",
      language: "HTML",
      stargazers_count: 3,
      forks_count: 1,
      size: 4,
      fork: false,
      homepage: "",
      html_url: "https://github.com/Alexander-Dheins/widgets",
      created_at: "2024-07-24T19:48:54Z",
      updated_at: "2024-08-01T21:02:23Z"
    },
    {
      name: "webs-desing",
      description: "Experimentos de interfaces y maquetación web moderna.",
      language: "CSS",
      stargazers_count: 3,
      forks_count: 0,
      size: 12,
      fork: false,
      homepage: "",
      html_url: "https://github.com/Alexander-Dheins/webs-desing",
      created_at: "2024-07-24T20:37:25Z",
      updated_at: "2024-08-01T21:02:19Z"
    },
    {
      name: "contenedores-div",
      description: "Biblioteca práctica de patrones y contenedores CSS/JS.",
      language: "JavaScript",
      stargazers_count: 2,
      forks_count: 0,
      size: 2,
      fork: false,
      homepage: "",
      html_url: "https://github.com/Alexander-Dheins/contenedores-div",
      created_at: "2024-07-24T20:25:13Z",
      updated_at: "2024-07-25T03:14:39Z"
    },
    {
      name: "sysgestionescolar",
      description: "Sistema web de gestión académica y escolar desarrollado en PHP.",
      language: "PHP",
      stargazers_count: 1,
      forks_count: 0,
      size: 1,
      fork: false,
      homepage: "",
      html_url: "https://github.com/Alexander-Dheins/sysgestionescolar",
      created_at: "2024-02-11T00:07:40Z",
      updated_at: "2024-07-24T19:08:48Z"
    },
    {
      name: "SplashScreen",
      description: "Componente de pantalla de carga animada en C#.",
      language: "C#",
      stargazers_count: 1,
      forks_count: 0,
      size: 301,
      fork: false,
      homepage: "",
      html_url: "https://github.com/Alexander-Dheins/SplashScreen",
      created_at: "2022-04-16T01:02:54Z",
      updated_at: "2024-07-28T14:45:58Z"
    },
    {
      name: "Alexander-Dheins.github.io",
      description: "Repositorio raíz de GitHub Pages — interfaz Web Desktop Linux.",
      language: "JavaScript",
      stargazers_count: 1,
      forks_count: 0,
      size: 7804,
      fork: false,
      homepage: "https://alexander-dheins.github.io/",
      html_url: "https://github.com/Alexander-Dheins/Alexander-Dheins.github.io",
      created_at: "2023-04-01T21:55:20Z",
      updated_at: "2026-12-25T15:00:00Z"
    }
  ],

  langColors: {
    Rust: "#22c55e",
    TypeScript: "#3b82f6",
    JavaScript: "#e2e8f0",
    HTML: "#38bdf8",
    CSS: "#60a5fa",
    PHP: "#94a3b8",
    Java: "#22c55e",
    "C#": "#10b981",
    Python: "#3b82f6",
    Kotlin: "#60a5fa",
    Hack: "#94a3b8"
  }
};
