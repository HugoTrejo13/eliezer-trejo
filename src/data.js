// Todo el contenido del sitio. Editar aquí = editar el sitio.
// Cada texto visible va en los dos idiomas: { en: '…', es: '…' } (i18n.js elige el activo).
// Lo que es igual en ambos (nombres, links, tags técnicos) se queda como texto normal.

export const profile = {
  name: 'Hugo Eliezer',
  fullName: 'Hugo Eliezer Trejo',
  role: { en: 'Software Engineering Intern at IBM', es: 'Practicante de Ingeniería de Software en IBM' },
  location: 'Guadalajara, Mexico',
  email: 'hugo.trejo02@gmail.com',
  linkedin: 'https://linkedin.com/in/hugo-eliezer-trejo',
  github: 'https://github.com/HugoTrejo13',
  repo: 'https://github.com/HugoTrejo13/eliezer-trejo',
  credly: 'https://www.credly.com/users/hugo-eliezer-trejo/badges',
}

export const nav = [
  { id: 'about', label: { en: 'Overview', es: 'Resumen' } },
  { id: 'education', label: { en: 'Education', es: 'Educación' } },
  { id: 'projects', label: { en: 'Projects', es: 'Proyectos' } },
  { id: 'achievements', label: { en: 'Achievements', es: 'Logros' } },
  { id: 'experience', label: { en: 'Experience', es: 'Experiencia' } },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: { en: 'Contact', es: 'Contacto' } },
]

// Textos de la interfaz. Las etiquetas pixel de videojuego (RINGS, TIME, ZONE, ACT CLEAR!, GAME OVER) se quedan en inglés
export const ui = {
  skip: { en: 'Skip to content', es: 'Saltar al contenido' },
  mainNav: { en: 'Main', es: 'Principal' },
  openMenu: { en: 'Open menu', es: 'Abrir menú' },
  closeMenu: { en: 'Close menu', es: 'Cerrar menú' },
  // El letrero de idioma se anuncia en el idioma al que va a cambiar
  switchLang: { en: 'Cambiar a español', es: 'Switch to English' },
  hello: { en: "Hi, I'm", es: 'Hola, soy' },
  viewProjects: { en: 'View projects', es: 'Ver proyectos' },
  contactMe: { en: 'Contact me', es: 'Contactar' },
  pause: { en: 'Pause', es: 'Pausar' },
  resume: { en: 'Resume', es: 'Reanudar' },
  featured: { en: 'Featured project', es: 'Proyecto destacado' },
  readCase: { en: 'View case study', es: 'Ver caso completo' },
  backProjects: { en: 'Back to projects', es: 'Volver a proyectos' },
  credly: { en: 'Credly badges', es: 'Insignias de Credly' },
  details: { en: 'Details', es: 'Detalles' },
  stackFilters: [
    { id: 'all', label: { en: 'All', es: 'Todo' } },
    { id: 'backend', label: 'Backend' },
    { id: 'cloud', label: { en: 'Cloud & DevOps', es: 'Cloud y DevOps' } },
    { id: 'data', label: { en: 'Data', es: 'Datos' } },
    { id: 'tools', label: { en: 'Testing & Tools', es: 'Pruebas y Tools' } },
  ],
  planet: {
    en: 'Low-poly Green Hill planet with golden rings in orbit. Click a ring to collect it.',
    es: 'Planeta Green Hill low-poly con anillos dorados en órbita. Haz clic en un anillo para recogerlo.',
  },
  titles: {
    about: { en: 'Overview', es: 'Resumen' },
    experience: { en: 'Experience', es: 'Experiencia' },
    education: { en: 'Education', es: 'Educación' },
    stack: 'Stack',
    projects: { en: 'Projects', es: 'Proyectos' },
    achievements: { en: 'Achievements', es: 'Logros' },
    contact: { en: 'Contact', es: 'Contacto' },
  },
  projectsIntro: {
    en: 'Selected systems and apps. Open any card for architecture details and my exact role.',
    es: 'Sistemas y apps seleccionados. Abre cualquier tarjeta para ver la arquitectura y mi rol.',
  },
  achievementsIntro: {
    en: 'Challenges where I built under pressure and presented to judges. Open for the full story.',
    es: 'Retos donde construí bajo presión y presenté frente a jueces. Abre para ver la historia.',
  },
  sourceCode: { en: (name) => `${name} source code on GitHub`, es: (name) => `Código fuente de ${name} en GitHub` },
  diagram: { en: (name) => `${name} architecture diagram`, es: (name) => `Diagrama de arquitectura de ${name}` },
  // Etiquetas dentro de los diagramas de arquitectura (Sections.jsx)
  browser: { en: 'Browser', es: 'Navegador' },
  bus: { en: 'RabbitMQ · events · MongoDB per service', es: 'RabbitMQ · eventos · MongoDB por servicio' },
  pdfEvidence: { en: 'PDF evidence', es: 'Evidencias PDF' },
  myFix: { en: 'post check · my fix', es: 'valida el cargo · mi arreglo' },
  myPart: { en: 'my part', es: 'mi parte' },
  close: { en: 'Close', es: 'Cerrar' },
  prevPhoto: { en: 'Previous photo', es: 'Foto anterior' },
  nextPhoto: { en: 'Next photo', es: 'Foto siguiente' },
  viewCode: { en: 'View code', es: 'Ver código' },
  liveSite: { en: 'Live site', es: 'Ver sitio' },
  form: {
    name: { en: 'Your name', es: 'Tu nombre' },
    namePlaceholder: { en: 'What should I call you?', es: '¿Cómo te llamo?' },
    email: { en: 'Your email', es: 'Tu correo' },
    emailPlaceholder: { en: 'Where can I reply?', es: '¿A dónde te respondo?' },
    message: { en: 'Your message', es: 'Tu mensaje' },
    messagePlaceholder: { en: 'What do you want to build?', es: '¿Qué quieres construir?' },
    send: { en: 'Send message', es: 'Enviar mensaje' },
    sending: { en: 'Sending…', es: 'Enviando…' },
    error: {
      en: "The message didn't go through. Try again, or email me directly below.",
      es: 'El mensaje no se envió. Inténtalo de nuevo o escríbeme directo abajo.',
    },
    thanks: { en: "Thanks for your message. I'll reply to your email soon.", es: 'Gracias por tu mensaje. Pronto te respondo a tu correo.' },
    another: { en: 'Send another message', es: 'Enviar otro mensaje' },
    copied: { en: 'Email copied', es: 'Correo copiado' },
    subject: { en: (name) => `Portfolio: message from ${name}`, es: (name) => `Portafolio: mensaje de ${name}` },
  },
  goal: {
    en: 'Green Hill goal signpost. It spins when your message is sent.',
    es: 'Letrero de meta de Green Hill. Gira cuando se envía tu mensaje.',
  },
  backToTop: { en: 'Back to top', es: 'Volver arriba' },
  notFound: { en: 'Page not found:', es: 'Página no encontrada:' },
}

export const about = {
  en: "Hi, I’m Hugo. I study computer systems engineering at the University of Guadalajara. I like working on backend systems, exploring the cloud and figuring out how to automate the tasks people do over and over.",
  es: 'Hola, soy Hugo. Estudio Ingeniería en Sistemas Computacionales en la Universidad de Guadalajara. Me gustan el backend y la nube, y disfruto encontrar formas de automatizar esas tareas que hacemos una y otra vez.',
}

export const experience = [
  {
    title: { en: 'Software Engineering Intern', es: 'Software Engineering Intern' },
    org: 'IBM',
    date: { en: 'January 2027 – Present', es: 'Enero 2027 – Actualidad' },
    place: { en: 'Guadalajara, Jalisco, Mexico', es: 'Guadalajara, Jalisco, México' },
    focus: { en: 'Cloud Infrastructure', es: 'Infraestructura Cloud' },
    points: [],
  },
  {
    title: { en: 'Project Management Office (PMO) Intern', es: 'Practicante en la Oficina de Gestión de Proyectos (PMO)' },
    org: 'iNBest',
    date: 'Jul 2025 – May 2026',
    place: { en: 'Guadalajara, Jalisco, Mexico · On-site / Remote', es: 'Guadalajara, Jalisco, México · Presencial / Remoto' },
    // **texto** = negritas (como en el CV)
    points: [
      {
        en: 'Prototyped a **Power Automate** flow syncing MS Project schedules into **Azure DevOps** via SharePoint staging with duplicate prevention.',
        es: 'Prototipé un flujo en **Power Automate** para sincronizar MS Project con **Azure DevOps** vía SharePoint evitando duplicados.',
      },
      {
        en: 'Managed Azure DevOps planning for **3 teams (12 engineers)**: bulk-imported **thousands of work items**, saving **10 h/week**, and built capacity dashboards.',
        es: 'Llevé la planeación en Azure DevOps de **3 equipos (12 ingenieros)**: importé **miles de work items** ahorrando **10 h/semana** y creé dashboards de capacidad.',
      },
      {
        en: 'Coordinated **8+ client projects** across web, Azure, and Power BI/Fabric — leading kickoffs, weekly syncs, and **100+ AI-assisted minutes** and closure reports.',
        es: 'Coordiné **8+ proyectos de clientes** en web, Azure y Power BI/Fabric, liderando kickoffs, juntas semanales y **100+ minutas con IA** y reportes de cierre.',
      },
    ],
  },
  {
    title: { en: 'Sales Associate & Customer Service', es: 'Asesor de ventas y atención a clientes' },
    org: 'Mr. CD',
    date: 'May 2023 – Sep 2023',
    place: { en: 'Guadalajara, Jalisco, Mexico', es: 'Guadalajara, Jalisco, México' },
    points: [
      {
        en: 'Advised customers on technical specs and operated POS and inventory software for daily sales, stock control, and reporting.',
        es: 'Asesoré a clientes en especificaciones técnicas y operé el sistema POS e inventario para ventas diarias, stock y reportes.',
      },
    ],
  },
]

export const education = {
  degree: { en: 'Computer Systems Engineering', es: 'Ingeniería en Sistemas Computacionales' },
  school: 'Universidad de Guadalajara',
  logo: '/media/udg.png',
  campus: { en: 'CUTonalá Campus', es: 'Campus CUTonalá' },
  date: '2024–2028',
  semester: { en: '7th semester', es: 'Séptimo semestre' },
}

// Logos de devicon (MIT), servidos desde jsDelivr con versión fija
const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${path}.svg`

export const stack = [
  { name: 'Java', group: 'backend', icon: devicon('java/java-original') },
  { name: 'Python', group: 'backend', icon: devicon('python/python-original') },
  { name: 'Spring Framework', group: 'backend', icon: devicon('spring/spring-original-wordmark') },
  { name: 'Spring Boot', group: 'backend', icon: devicon('spring/spring-original') },
  { name: 'PostgreSQL', group: 'data', icon: devicon('postgresql/postgresql-original') },
  { name: 'MySQL', group: 'data', icon: devicon('mysql/mysql-original') },
  { name: 'MongoDB', group: 'data', icon: devicon('mongodb/mongodb-original') },
  { name: 'AWS', group: 'cloud', icon: devicon('amazonwebservices/amazonwebservices-original-wordmark') },
  { name: 'Azure', group: 'cloud', icon: devicon('azure/azure-original') },
  { name: 'Azure DevOps', group: 'cloud', icon: devicon('azuredevops/azuredevops-original') },
  { name: 'Docker', group: 'cloud', icon: devicon('docker/docker-original') },
  { name: 'Jenkins', group: 'cloud', icon: devicon('jenkins/jenkins-original') },
  { name: 'Linux', group: 'cloud', icon: devicon('linux/linux-plain') },
  { name: 'Git', group: 'tools', icon: devicon('git/git-original') },
  { name: 'GitHub', group: 'tools', icon: devicon('github/github-original') },
  { name: 'JUnit 5', group: 'tools', icon: devicon('junit/junit-original') },
  { name: 'Pytest', group: 'tools', icon: devicon('pytest/pytest-original') },
  { name: 'Postman', group: 'tools', icon: devicon('postman/postman-original') },
  { name: 'IntelliJ IDEA', group: 'tools', icon: devicon('intellij/intellij-original') },
  { name: 'VS Code', group: 'tools', icon: devicon('vscode/vscode-original') },
  { name: 'Maven', group: 'backend', icon: devicon('maven/maven-original') },
]

// Títulos de las secciones del pop-up, para no repetirlos en cada proyecto
// "Lo que hice": en la fuente pixel la Í mayúscula se ve como una i chiquita
const BUILT = { en: 'What I built', es: 'Lo que hice' }
const WORKS = { en: 'How it works', es: 'Cómo funciona' }

export const monpoint = {
  path: '/projects/monpoint',
  name: 'MonPoint',
  subtitle: {
    en: 'From desktop checkout to six microservices',
    es: 'De un punto de venta de escritorio a seis microservicios',
  },
  team: { en: 'Academic project', es: 'Proyecto académico' },
  date: { en: 'Aug – Nov 2026', es: 'Ago – Nov 2026' },
  summary: {
    en: 'Our team of three moved a point-of-sale system from JavaFX to Spring Boot. I built four components covering authentication, reporting, API routing and service discovery.',
    es: 'Entre tres migramos un punto de venta de JavaFX a Spring Boot. Desarrollé cuatro componentes para autenticar usuarios, generar reportes, dirigir peticiones y localizar servicios.',
  },
  services: [
    { name: { en: 'Auth', es: 'Acceso' }, mine: true },
    { name: 'Stock' },
    { name: { en: 'Sales', es: 'Ventas' } },
    { name: { en: 'Clients', es: 'Clientes' } },
    { name: { en: 'Reports', es: 'Reportes' }, mine: true },
    { name: { en: 'Alerts', es: 'Avisos' } },
  ],
  links: { code: 'https://github.com/MopGEN/MonPoint' },
  problem: {
    title: { en: 'The challenge', es: 'El reto' },
    text: {
      en: 'For this university project, we started with a desktop application built with JavaFX, Hibernate and MariaDB. Our goal was to move sales, inventory and reporting to the web while keeping a single entry point for the browser.',
      es: 'En este proyecto universitario partimos de una aplicación de escritorio con JavaFX, Hibernate y MariaDB. El reto era llevar las ventas, el inventario y los reportes a la web con un único punto de acceso para el navegador.',
    },
  },
  contribution: {
    title: { en: 'My contribution', es: 'Mi aporte' },
    points: [
      {
        en: 'I built stateless sign-in with Spring Security and JWT. The service manages roles, enforces password rules, logs activity and returns errors in RFC 9457 format.',
        es: 'Implementé el inicio de sesión sin estado con Spring Security y JWT. El servicio gestiona roles, aplica reglas de contraseñas, registra la actividad y devuelve errores en formato RFC 9457.',
      },
      {
        en: 'I set up Eureka and the API gateway. The gateway checks each token and uses the registry to locate the right service.',
        es: 'Configuré Eureka y el API Gateway. El gateway verifica cada token y consulta el registro para localizar el servicio correspondiente.',
      },
      {
        en: 'I built the reporting service that turns sales events into charts, receipts and PDF reports for store owners.',
        es: 'Desarrollé el servicio de reportes que convierte los eventos de venta en gráficas, tickets e informes en PDF para los dueños de la tienda.',
      },
      {
        en: 'I configured Docker Compose so the team could start the entire system with one command.',
        es: 'Configuré Docker Compose para que el equipo pudiera iniciar todo el sistema con un solo comando.',
      },
    ],
    note: { en: 'I used language models for selected development tasks.', es: 'Usé modelos de lenguaje en tareas puntuales de desarrollo.' },
  },
  architecture: {
    title: { en: 'How a sale works', es: 'Cómo se procesa una venta' },
    text: {
      en: 'The browser sends a sale to the gateway. The sales service accepts it as pending and publishes an event. Services exchange events through RabbitMQ, so confirmation comes later. Each of the six domain services has its own MongoDB database.',
      es: 'El navegador envía la venta al gateway. El servicio de ventas la recibe como pendiente y publica un evento. Los servicios intercambian eventos mediante RabbitMQ, por lo que la confirmación llega después. Cada uno de los seis servicios de dominio tiene su propia base de datos MongoDB.',
    },
  },
  evidence: {
    title: { en: 'Authentication tests', es: 'Pruebas de autenticación' },
    tests: { en: '68 automated tests for authentication', es: '68 pruebas automatizadas de autenticación' },
    postman: { en: '21/21 Postman checks passed', es: '21/21 comprobaciones en Postman superadas' },
  },
}

// Proyectos de la galería. La portada puede ser una imagen o un diagrama.
export const projects = [
  {
    slug: 'sea',
    name: 'SEA',
    subtitle: {
      en: 'Academic evidence platform · Universidad de Guadalajara',
      es: 'Plataforma de evidencias académicas · Universidad de Guadalajara',
    },
    team: { en: 'Social service · team project', es: 'Servicio social · proyecto en equipo' },
    date: { en: 'Sep 2026 – present', es: 'Sep 2026 – actualidad' },
    status: { en: 'In progress', es: 'En curso' },
    summary: {
      en: 'Microservices platform that collects and reviews faculty evaluation evidence for program accreditation.',
      es: 'Plataforma de microservicios que recopila y revisa las evidencias de evaluación docente para la acreditación de programas.',
    },
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Spring Cloud Gateway', 'Eureka', 'Config Server', 'JWT', 'React 19', 'TypeScript', 'SOAP'],
    cover: { diagram: 'sea' },
    photos: [],
    sections: [
      {
        title: BUILT,
        points: [
          {
            en: 'Backend developer on the Evidence Manager service (Spring Boot, PostgreSQL): I maintain the professor workflows and fix bugs for the Version 1 release.',
            es: 'Desarrollador backend del servicio Evidence Manager (Spring Boot, PostgreSQL): mantengo los flujos de los profesores y corrijo bugs para el lanzamiento de la versión 1.',
          },
          {
            en: 'Rejecting evidence now requires a reason that the professor can see, a rejected file can be replaced, and uploaded Excel files are validated before they are accepted. Covered by tests and documented in Swagger.',
            es: 'Rechazar una evidencia ahora exige un motivo que el profesor puede ver, un archivo rechazado se puede reemplazar y los Excel que se suben se validan antes de aceptarse. Con pruebas y documentado en Swagger.',
          },
          {
            en: 'A cross-service fix: Academic Structure now checks with Auth that a person actually holds the right post before naming them to a presidency, department head or direction, with a dedicated error when Auth is unavailable.',
            es: 'Un arreglo entre servicios: Academic Structure ahora le consulta a Auth que la persona de verdad tenga el cargo correcto antes de nombrarla en una presidencia, jefatura de departamento o dirección, con un error propio cuando Auth no está disponible.',
          },
        ],
      },
      {
        title: WORKS,
        text: {
          en: 'Three Spring Boot services (Auth & Roles, Academic Structure and Evidence Manager) behind Spring Cloud Gateway, with Eureka discovery and a central Config Server. Auth validates university credentials against SIIAU over SOAP and issues JWT access and refresh tokens. No institutional data is shown here.',
          es: 'Tres servicios Spring Boot (Auth & Roles, Academic Structure y Evidence Manager) detrás de Spring Cloud Gateway, con descubrimiento en Eureka y un Config Server central. Auth valida las credenciales universitarias contra SIIAU por SOAP y emite tokens JWT de acceso y de refresco. Aquí no se muestra ningún dato institucional.',
        },
      },
    ],
    links: {},
  },
  {
    slug: 'mora',
    name: 'Mora',
    subtitle: { en: 'Personal finance for interest-free installments', es: 'Finanzas personales para meses sin intereses' },
    team: { en: 'Solo project', es: 'Proyecto individual' },
    date: { en: 'Nov 2025 – present', es: 'Nov 2025 – actualidad' },
    summary: {
      en: 'Know in three seconds how much you pay this month and when your card closes, without connecting your bank.',
      es: 'Saber en tres segundos cuánto pagas este mes y cuándo corta tu tarjeta, sin conectar tu banco.',
    },
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'React', 'Vite', 'Docker'],
    cover: {
      src: '/media/mora/cover.webp',
      alt: { en: 'Mora landing page: "Cada corte, en calma."', es: 'Página de inicio de Mora: "Cada corte, en calma."' },
    },
    photos: [
      {
        src: '/media/mora/1.webp',
        alt: { en: 'Mora landing page with a watercolor valley', es: 'Página de inicio de Mora con un valle en acuarela' },
      },
      {
        src: '/media/mora/2.webp',
        alt: {
          en: 'Feature cards: cut-off date, installments and separate spaces',
          es: 'Tarjetas de funciones: fecha de corte, meses sin intereses y espacios separados',
        },
      },
      {
        src: '/media/mora/3.webp',
        alt: { en: 'Installment simulator: 12 payments of $1,000 MXN', es: 'Simulador de meses: 12 pagos de $1,000 MXN' },
      },
    ],
    sections: [
      {
        title: BUILT,
        points: [
          {
            en: 'The whole product, solo: a FastAPI + PostgreSQL backend with Alembic migrations and tests, and a React front end.',
            es: 'Todo el producto, yo solo: un backend en FastAPI + PostgreSQL con migraciones de Alembic y pruebas, y un front end en React.',
          },
          {
            en: 'One headline number: how much you pay this month, how it changed from last month and how many days are left until your cut-off date.',
            es: 'Un número principal: cuánto pagas este mes, cómo cambió respecto al mes pasado y cuántos días faltan para tu fecha de corte.',
          },
          {
            en: 'Interest-free installments tracked month by month ("payment 3 of 12"), a simulator that shows the payment before you buy, CSV export and separate spaces for personal, home or trip expenses.',
            es: 'Meses sin intereses con seguimiento mes a mes ("pago 3 de 12"), un simulador que muestra el pago antes de comprar, exportación a CSV y espacios separados para gastos personales, de la casa o de un viaje.',
          },
        ],
      },
      {
        title: WORKS,
        text: {
          en: "Every amount is computed on the server with decimal arithmetic and banker's rounding, never floating point. Privacy by design: no bank credentials or card numbers are ever requested, and each space is isolated to its members.",
          es: 'Cada monto se calcula en el servidor con aritmética decimal y redondeo bancario, nunca con punto flotante. Privacidad desde el diseño: nunca se piden credenciales bancarias ni números de tarjeta, y cada espacio está aislado para sus miembros.',
        },
      },
    ],
    links: {},
  },
  {
    slug: 'mychangarro',
    name: 'MyChangarro',
    subtitle: { en: 'Local businesses, online', es: 'Negocios locales, en línea' },
    team: { en: 'Team project · contributor', es: 'Proyecto en equipo · colaborador' },
    date: 'Nov 2025',
    summary: {
      en: 'A web platform that gives Mexican neighborhood businesses a digital profile, photos, reviews and discovery by category.',
      es: 'Plataforma web que da a los negocios de barrio en México un perfil digital, fotos, reseñas y búsqueda por categoría.',
    },
    tags: ['React', 'React Router', 'Flask', 'Python', 'MySQL', 'Cloudinary', 'Vercel'],
    cover: { title: 'MyChangarro', kicker: { en: 'Local businesses, online', es: 'Negocios locales, en línea' }, tone: 'gold' },
    photos: [],
    sections: [
      {
        title: BUILT,
        points: [
          {
            en: 'Login validation for usernames and passwords, a show-password toggle and fixes to error handling.',
            es: 'Validación del login para usuarios y contraseñas, un botón para mostrar la contraseña y correcciones al manejo de errores.',
          },
          { en: 'Fixes to the profile shown after signing in.', es: 'Correcciones al perfil que se muestra después de iniciar sesión.' },
        ],
      },
      {
        title: WORKS,
        text: {
          en: 'Owners create a business profile with hours, contact details and a photo gallery; customers browse by category, leave reviews and save favorites. React front end, Flask API with MySQL, images on Cloudinary.',
          es: 'Los dueños crean el perfil de su negocio con horario, datos de contacto y galería de fotos; los clientes exploran por categoría, dejan reseñas y guardan favoritos. Front end en React, API en Flask con MySQL e imágenes en Cloudinary.',
        },
      },
    ],
    links: { code: 'https://github.com/HugoTrejo13/mychangarro' },
  },
  {
    slug: 'portfolio',
    name: { en: 'This portfolio', es: 'Este portafolio' },
    subtitle: { en: 'A Green Hill planet in the browser', es: 'Un planeta Green Hill en el navegador' },
    team: { en: 'Solo project', es: 'Proyecto individual' },
    date: '2026',
    summary: {
      en: 'React + Three.js portfolio with a low-poly Green Hill planet built entirely in code, with Sonic, Eggman and collectible rings.',
      es: 'Portafolio en React + Three.js con un planeta Green Hill low-poly hecho completamente con código, con Sonic, Eggman y anillos coleccionables.',
    },
    tags: ['React', 'Three.js', 'React Three Fiber', 'Tailwind CSS', 'Vite', 'Vercel'],
    cover: {
      src: '/media/portfolio/cover.webp',
      alt: { en: 'Portfolio hero with the Green Hill planet', es: 'Portada del portafolio con el planeta Green Hill' },
    },
    photos: [
      {
        src: '/media/portfolio/1.webp',
        alt: { en: 'Portfolio hero with the Green Hill planet', es: 'Portada del portafolio con el planeta Green Hill' },
      },
    ],
    sections: [
      {
        title: BUILT,
        points: [
          {
            en: 'A procedural planet: 720 terrain tiles with checkered cliffs, palms, flowers and a spiral loop, merged into a single draw call.',
            es: 'Un planeta procedural: 720 piezas de terreno con acantilados a cuadros, palmeras, flores y un loop en espiral, unidas en un solo draw call.',
          },
          {
            en: 'Sonic with an articulated run cycle that follows a track through the loop, jumps the cliffs and collects rings that feed the HUD.',
            es: 'Sonic con un ciclo de carrera articulado que sigue una pista por el loop, salta los acantilados y recoge anillos que suman en el HUD.',
          },
          {
            en: 'A canvas sky with twinkling stars and a comet. Rendering pauses off-screen and everything respects reduced motion.',
            es: 'Un cielo en canvas con estrellas que titilan y un cometa. El render se pausa fuera de pantalla y todo respeta la preferencia de movimiento reducido.',
          },
        ],
      },
    ],
    links: { code: 'https://github.com/HugoTrejo13/eliezer-trejo', demo: 'https://eliezertrejo.lat' },
  },
]

// Logros presentados en eventos (con fotos). Agregar uno = un objeto aquí + fotos en public/media/<slug>/
export const achievements = [
  {
    slug: 'hpe-innovation-challenge',
    name: 'HPE Innovation Challenge 2026',
    subtitle: { en: 'Stock Rotation Automation', es: 'Automatización de rotación de inventario' },
    badge: 'TOP 6',
    date: 'May 2026',
    summary: {
      en: 'Top 6 finalist with a VBA tool that turned a 5-hour SAP workflow into under 3 minutes.',
      es: 'Finalista del Top 6 con una herramienta en VBA que convirtió un proceso de 5 horas en SAP en menos de 3 minutos.',
    },
    tags: ['Excel VBA', 'SAP S/4HANA', 'Automation'],
    cover: { title: 'TOP 6', kicker: 'HPE Innovation Challenge 2026', tone: 'blue' },
    photos: [],
    sections: [
      {
        title: { en: 'What I did', es: 'Lo que hice' },
        text: {
          en: "Built an Excel VBA tool that parses SAP S/4HANA sales and billing reports (VA05, VF05) and computes CAP balances for HPE's AMS-region distributors automatically.",
          es: 'Construí una herramienta en Excel VBA que lee los reportes de ventas y facturación de SAP S/4HANA (VA05, VF05) y calcula automáticamente los saldos CAP de los distribuidores de HPE en la región AMS.',
        },
      },
      {
        title: { en: 'How it went', es: 'Cómo me fue' },
        text: {
          en: 'It cut a 5-hour manual workflow to under 3 minutes (99% faster) and reached the final round as one of the top 6 teams.',
          es: 'Redujo un proceso manual de 5 horas a menos de 3 minutos (99% más rápido) y llegó a la ronda final como uno de los 6 mejores equipos.',
        },
      },
    ],
    links: {},
  },
]
