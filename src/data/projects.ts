// Agrega, quita o edita proyectos aquí. Cada proyecto tiene su propia página en /proyectos/<slug>.
// Para usar una captura, coloca la imagen en /public/projects/ y define `image: "/projects/archivo.webp"`.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  course: string;
  year: string;
  tags: string[];
  role?: string;
  highlights?: string[];
  image?: string;
  repos?: { label: string; href: string }[];
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "solarsync",
    title: "SolarSync",
    summary:
      "Sistema distribuido de monitoreo IoT para paneles solares: sensores en una Raspberry Pi, una plataforma web y una app móvil.",
    description: [
      "SolarSync monitorea en tiempo real el rendimiento de paneles solares para detectar fallas y aprovechar mejor la energía. El sistema se compone de tres partes, cada una en su propio repositorio.",
      "Una Raspberry Pi instalada junto al panel lee cada 5 segundos sensores de temperatura, luz, corriente y voltaje, y envía cada 10 minutos un resumen de las lecturas a la API. Cada dispositivo se identifica con una llave única que valida al arrancar.",
      "La plataforma web, hecha con Next.js y Firebase, ofrece un panel con gráficas de voltaje, corriente, potencia, humedad y temperatura, notificaciones y cuentas de cliente y administrador. Además, el equipo desarrolló una versión móvil en Flutter.",
    ],
    course: "Proyecto en equipo",
    year: "2025",
    tags: ["Next.js", "TypeScript", "Firebase", "Python", "Raspberry Pi", "Flutter", "IoT"],
    role: "Líder técnico",
    highlights: [
      "Lectura de sensores BH1750, DHT22, DS18B20 y SCT-013 desde la Raspberry Pi",
      "Envío de resúmenes de lecturas a la API cada 10 minutos",
      "Panel de monitoreo con gráficas de las lecturas de cada panel solar",
      "Autenticación con JWT y roles de cliente y administrador",
    ],
    image: "/projects/solarsync.webp",
    repos: [
      { label: "Código web", href: "https://github.com/sweetgoals88/sweet-goals-on-vercel" },
      { label: "Código de la Raspberry Pi", href: "https://github.com/sweetgoals88/sweet-goals-on-python" },
      { label: "Código móvil", href: "https://github.com/sweetgoals88/sweet-goals-on-flutter" },
    ],
    liveUrl: "https://solar-sync.com.mx/",
    featured: true,
  },
  {
    slug: "ut-report-generator",
    title: "UT Report Generator",
    summary:
      "Aplicación interna de la UTSJR que automatiza los reportes de desempeño de los grupos que Secretaría Académica solicita a los tutores.",
    description: [
      "UT Report Generator es una aplicación de escritorio interna de la Universidad Tecnológica de San Juan del Río. Su objetivo es aligerar la carga de trabajo de los profesores generando automáticamente los reportes de desempeño de los grupos que solicita Secretaría Académica.",
      "La aplicación procesa los datos de los grupos, genera gráficas y produce presentaciones de PowerPoint listas para entregar. El frontend está hecho en Flutter y se comunica con un servidor en Python (Flask) que se encarga del análisis de datos y de la generación de archivos.",
      "El proyecto se desarrolló en conjunto con un profesor de la universidad y con la mentoría de una profesora investigadora.",
    ],
    course: "Proyecto institucional",
    year: "2025",
    tags: ["Flutter", "Dart", "Python", "Flask", "Pandas"],
    role: "Codesarrollador",
    highlights: [
      "Generación automática de presentaciones con python-pptx",
      "Análisis de datos y gráficas con Pandas y Matplotlib",
      "Instalador para Windows con PyInstaller e InnoSetup",
      "Pruebas automatizadas del servidor de Python",
    ],
    image: "/projects/ut-report-generator.webp",
    repos: [{ label: "Ver código fuente", href: "https://github.com/edgar-ta/ut-report-generator" }],
    featured: true,
  },
  {
    slug: "the-house-of-blues",
    title: "The House of Blues",
    summary:
      "Sitio web oficial de The House of Blues, una compañía de baile contemporáneo de San Juan del Río.",
    description: [
      "Sitio web realizado como práctica universitaria para la materia de Metodologías de Modelado y Desarrollo de Software, entre enero y abril de 2024. Para el proyecto, el equipo formó una empresa ficticia de desarrollo de software llamada «Spiders».",
      "La página de inicio es una línea del tiempo con los hitos más importantes de la compañía, con tipografía imponente, una paleta de colores contrastante e imágenes audaces. El sitio incluye además una página «Acerca de» que presenta al cuerpo directivo y a los bailarines, y una página de «Merch» para la futura tienda en línea.",
    ],
    course: "Metodologías de Modelado y Desarrollo de Software",
    year: "2024",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    role: "Líder técnico (equipo de 4)",
    highlights: [
      "Diseño responsivo pensado desde el inicio para múltiples tamaños de pantalla",
      "Línea del tiempo interactiva con la historia de la compañía",
      "Diseño de la interfaz en Figma",
    ],
    image: "/projects/the-house-of-blues.webp",
    repos: [{ label: "Ver código fuente", href: "https://github.com/edgar-ta/example-react-website" }],
    liveUrl: "https://example-react-website.vercel.app",
    featured: true,
  },
  {
    slug: "sistema-de-ventas",
    title: "Sistema de Ventas",
    summary:
      "Aplicación de escritorio para registrar ventas, clientes, productos y proveedores de una empresa hipotética.",
    description: [
      "Sistema gestor de base de datos para una empresa hipotética que necesita registrar las ventas a sus clientes, junto con los proveedores, productos, categorías y demás entidades involucradas.",
      "Desarrollado para la materia de Bases de Datos para Aplicaciones entre mayo y agosto de 2024. Para darle a la aplicación una apariencia moderna, creé una pequeña librería de componentes personalizados de Java Swing, basada en un diseño hecho en Figma.",
    ],
    course: "Bases de Datos para Aplicaciones",
    year: "2024",
    tags: ["Java", "Java Swing", "MySQL", "Figma"],
    role: "Líder del proyecto",
    highlights: [
      "Inicio de sesión de usuarios",
      "Registro de categorías, clientes, productos, ventas, proveedores y usuarios",
      "Validación de datos en los formularios antes de guardarlos",
      "Actualización automática del stock al realizar una venta",
    ],
    image: "/projects/sistema-de-ventas.webp",
    repos: [{ label: "Ver código fuente", href: "https://github.com/edgar-ta/utsjr--bases-de-datos--sistema-de-ventas" }],
  },
  {
    slug: "fenix-db",
    title: "FénixDB",
    summary:
      "Sistema gestor de bases de datos web para crear y administrar bases de datos, tablas y registros de MySQL desde el navegador.",
    description: [
      "Proyecto del tercer parcial para las materias de Aplicaciones Web y Bases de Datos para Aplicaciones. FénixDB permite administrar bases de datos MySQL desde una interfaz web sin escribir SQL.",
      "Desde la aplicación se pueden crear, renombrar y eliminar bases de datos; crear tablas y editar sus columnas; e insertar, editar y eliminar registros siguiendo el esquema de cada tabla.",
    ],
    course: "Aplicaciones Web · Bases de Datos para Aplicaciones",
    year: "2024",
    tags: ["Node.js", "Express", "EJS", "MySQL", "JavaScript"],
    role: "Desarrollador (equipo de 3)",
    highlights: [
      "CRUD de bases de datos",
      "CRUD de tablas y columnas",
      "CRUD de registros según el esquema de cada tabla",
      "Trabajo en equipo con Git y GitHub",
    ],
    image: "/projects/fenix-db.webp",
    repos: [{ label: "Ver código fuente", href: "https://github.com/edgar-ta/utsjr--aplicaciones-web--proyecto-del-3er-parcial" }],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort((a, b) =>
  a.localeCompare(b, "es"),
);
