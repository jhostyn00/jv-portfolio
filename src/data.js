// ─────────────────────────────────────────────────────────────
//  JV — LP.2026 · Toda la data del sitio vive aquí.
//  Edita este archivo y el resto del portfolio se actualiza.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Jhostyn',
  lastName: 'Villaty',
  role: 'Full Stack Developer',
  tagline: 'Build clean. Ship sharp.',
  location: 'Lima · PE',
  coords: '12°S 77°W',
  email: 'jmvoficial30@gmail.com',
  phone: '+51 916 621 635',
  whatsapp: 'https://wa.me/51916621635',
  availability: 'Disponible · Q1 2026',

  // ── Formulario de contacto (Web3Forms) ──────────────────────
  // Los mensajes llegan como correo normal a la cuenta con la que
  // generaste el access key en https://web3forms.com
  // La key se pone en .env como VITE_WEB3FORMS_KEY (ver .env.example).
  // Es pública por diseño: Web3Forms la valida contra tu dominio.
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  since: '2022',
  catalog: 'JV-916-LP', // nº de catálogo del "disco"
  rpm: '33⅓ RPM',
}

export const hero = {
  index: '001',
  lead:
    'Construyo productos web con código limpio y diseño cuidado. E-commerce, e-learning, integraciones con IA y sistemas a medida desde Lima.',
  pills: ['WordPress', 'React', 'Next.js', 'WooCommerce', 'Gemini AI', 'SEO', 'GTM', 'Pixel Perfect'],
  stat: { value: '10+', label: 'proyectos lanzados\ndesde 2022' },
}

export const tracks = [
  {
    n: '01',
    title: 'Hegel',
    sub: 'E-learning + Commerce',
    year: '2025',
    client: 'Hegel · Instituto',
    role: 'Full build · Tema custom',
    url: 'https://hegel.edu.pe/',
    desc:
      'Plataforma e-learning completa: WooCommerce + sistema de membresías + certificados con códigos QR + Culqi como pasarela. Tema WordPress 100% custom.',
    tags: ['WordPress', 'WooCommerce', 'PHP', 'Culqi', 'QR', 'Memberships'],
  },
  {
    n: '02',
    title: 'Petfecto',
    sub: 'E-commerce + AI Chatbot',
    year: '2025',
    client: 'Petfecto · Pet shop',
    role: 'Full build · Frontend + AI',
    url: 'https://petfecto.pe/',
    desc:
      'E-commerce con chatbot de atención impulsado por Gemini, tracking de pedidos en tiempo real y experiencia de compra optimizada para conversión.',
    tags: ['React', 'Gemini AI', 'Tracking', 'E-commerce', 'UX', 'Automation'],
  },
  {
    n: '03',
    title: 'Fertilmente',
    sub: 'Plataforma médica Merck',
    year: '2025',
    client: 'Merck · Pharma global',
    role: 'Frontend · Calculadoras',
    url: 'https://linksiv.com/revision/fertilmente2026/',
    desc:
      'Plataforma para Merck con calculadora interactiva de reserva ovocitaria, gráficos dinámicos, calculadora del mejor momento para concebir y directorio multinivel global.',
    tags: ['JavaScript', 'Charts', 'PHP', 'Pixel Perfect', 'Enterprise'],
  },
  {
    n: '04',
    title: 'ACTEC Perú',
    sub: 'Sistema interno',
    year: '2024—25',
    client: 'ACTEC · Operations',
    role: 'Full stack · 6 meses',
    url: 'https://actecperu.com/',
    desc:
      'Desarrollo del sistema interno de la empresa: módulos operativos, control de proyectos, administración y flujos hechos a medida desde cero.',
    tags: ['PHP', 'MySQL', 'Custom System', 'Backend'],
  },
]

export const about = {
  index: '003',
  eyebrow: 'Sobre mí',
  headingA: 'Construyo productos',
  headingEm: 'que se ven bien',
  headingB: 'y funcionan.',
  lead:
    'Full stack con criterio visual, foco en negocio y capacidad para ejecutar de punta a punta.',
  paragraphs: [
    'Trabajo entre React, Next.js, WordPress y backends a medida para convertir necesidades reales en productos claros, rápidos y mantenibles.',
    'Ya he participado en e-commerce, e-learning, calculadoras interactivas, integraciones con IA y sistemas internos para marcas como Merck, Hegel, Biomont, ACTEC y Petfecto.',
    'Me siento cómodo tomando una idea, aterrizándola en interfaz, conectándola con lógica de negocio y dejándola lista para producción.',
  ],
  stats: [
    { k: 'Programando desde', v: '2022' },
    { k: 'Experiencia real', v: '18 meses' },
    { k: 'Proyectos lanzados', v: '10+' },
    { k: 'Marcas clave', v: '05+' },
  ],
  strengths: [
    {
      t: 'Frontend con criterio',
      d: 'Interfaces responsive, claras y pixel perfect, sin perder performance, SEO ni accesibilidad base.',
    },
    {
      t: 'WordPress a medida',
      d: 'Temas custom, WooCommerce, membresías, formularios y flujos especiales pensados para negocio real.',
    },
    {
      t: 'Lógica e integraciones',
      d: 'Sistemas internos, APIs, automatizaciones e IA aplicada cuando realmente mejora la experiencia.',
    },
  ],
  brands: ['Merck', 'Hegel', 'Biomont', 'ACTEC', 'Petfecto'],
  brandsIntro:
    'He trabajado en salud, educación, retail y operaciones internas, combinando ejecución técnica con atención al detalle visual.',
  education: {
    school: 'SENATI · Beca 18',
    desc:
      'Formación técnica en desarrollo de software. Tercio superior durante toda la secundaria y una curva de aprendizaje muy activa.',
    certs: ['Cisco Python', 'Oracle Database'],
  },
}

// Rack de amplificación — cada unidad es una categoría del stack.
// `level` (0–100) posiciona el fader de cada skill.
export const rack = [
  {
    unit: 'CH-1',
    label: 'Frontend',
    skills: [
      { name: 'React', level: 92 },
      { name: 'Next.js', level: 88 },
      { name: 'JavaScript', level: 94 },
      { name: 'Framer Motion', level: 80 },
      { name: 'CSS', level: 95 },
      { name: 'HTML', level: 97 },
    ],
  },
  {
    unit: 'CH-2',
    label: 'Backend',
    skills: [
      { name: 'PHP', level: 90 },
      { name: 'Node.js', level: 82 },
      { name: 'Python', level: 78 },
      { name: 'Java', level: 62 },
      { name: 'C/C++', level: 58 },
      { name: 'MySQL', level: 88 },
      { name: 'REST', level: 90 },
    ],
  },
  {
    unit: 'CH-3',
    label: 'CMS · E-commerce',
    skills: [
      { name: 'WordPress', level: 96 },
      { name: 'WooCommerce', level: 93 },
      { name: 'Custom themes', level: 95 },
      { name: 'Memberships', level: 85 },
      { name: 'Culqi', level: 82 },
    ],
  },
  {
    unit: 'CH-4',
    label: 'AI · Integration',
    skills: [
      { name: 'Gemini', level: 86 },
      { name: 'OpenAI', level: 82 },
      { name: 'Chatbots', level: 88 },
      { name: 'APIs', level: 91 },
      { name: 'Webhooks', level: 84 },
    ],
  },
  {
    unit: 'CH-5',
    label: 'SEO · Analytics',
    skills: [
      { name: 'Technical SEO', level: 88 },
      { name: 'GTM', level: 86 },
      { name: 'GA4', level: 84 },
      { name: 'Schema', level: 80 },
      { name: 'Core Web Vitals', level: 87 },
    ],
  },
  {
    unit: 'CH-6',
    label: 'Design · UX',
    skills: [
      { name: 'Figma', level: 85 },
      { name: 'Pixel Perfect', level: 96 },
      { name: 'Responsive', level: 95 },
      { name: 'Motion', level: 84 },
      { name: 'A11y', level: 80 },
    ],
  },
]

// Liner notes — trayectoria
export const timeline = [
  {
    when: '05.2025 — Presente',
    role: 'Web Developer',
    org: 'Invitro',
    url: 'https://invitro.pe/',
    where: 'Lima, Perú',
    desc:
      'Páginas web para Merck, Hegel, Biomont y otras cuentas. E-commerce, e-learning, calculadoras y entregas pixel perfect.',
    tags: ['WordPress', 'React', 'WooCommerce', 'SEO'],
  },
  {
    when: '11.2024 — 05.2025',
    role: 'Internal System Dev',
    org: 'ACTEC Peru',
    url: 'https://actecperu.com/',
    where: 'Lima, Perú',
    desc:
      'Sistema interno completo: módulos operativos, control de proyectos, administración. Full stack desde cero.',
    tags: ['PHP', 'MySQL', 'Custom system'],
  },
  {
    when: '2023 — 06.2026',
    role: 'Software Development',
    org: 'SENATI · Beca 18',
    where: 'Surquillo, Lima',
    desc:
      'Carrera técnica de desarrollo de software por Beca 18. Último semestre y base académica sólida.',
    tags: ['Beca 18', 'Algorithms', 'DB', 'Software Eng'],
  },
  {
    when: '2022 — Presente',
    role: 'Self-directed',
    org: 'Cisco · Oracle · Practice',
    where: 'Continuo',
    desc:
      'Certificaciones Cisco (Python) y Oracle. Aprendizaje constante en stacks modernos y arquitectura web.',
    tags: ['Python', 'Oracle', 'Continuous'],
  },
]

export const contact = {
  index: '004',
  availability: 'Trabajo en empresa, freelance, soporte y proyectos remotos',
  response: 'Menos de 24 h hábiles',
}

export const marquee = [
  'Full Stack', 'WordPress', 'React', 'Next.js', 'PHP', 'WooCommerce',
  'Gemini AI', 'Pixel Perfect', 'SEO', 'GTM', 'Figma', 'Lima — Perú',
]
