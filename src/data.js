// Todo el contenido del sitio. Editar aquí = editar el sitio.
// Cada texto visible va en los dos idiomas: { en: '…', es: '…' } (i18n.js elige el activo).
// Lo que es igual en ambos (nombres, links, tags técnicos) se queda como texto normal.

export const profile = {
  name: 'Hugo Eliezer',
  fullName: 'Hugo Eliezer Trejo',
  role: { en: 'Backend & Cloud Engineer', es: 'Ingeniero Backend y Cloud' },
  tagline: {
    en: 'Computer Science Engineering student building backend systems with Java, Spring and the cloud.',
    es: 'Estudiante de Ingeniería en Ciencias Computacionales que construye sistemas backend con Java, Spring y la nube.',
  },
  status: { en: 'Incoming SWE Intern @ IBM', es: 'SWE Intern @ IBM · Ene 2027' },
  location: 'Guadalajara, Mexico',
  email: 'hugo.trejo02@gmail.com',
  linkedin: 'https://linkedin.com/in/hugo-eliezer-trejo',
  github: 'https://github.com/HugoTrejo13',
  repo: 'https://github.com/HugoTrejo13/eliezer-trejo',
  credly: 'https://www.credly.com/users/hugo-eliezer-trejo/badges',
}

export const nav = [
  { id: 'about', label: { en: 'About', es: 'Sobre mí' } },
  { id: 'experience', label: { en: 'Experience', es: 'Experiencia' } },
  { id: 'projects', label: { en: 'Projects', es: 'Proyectos' } },
  { id: 'achievements', label: { en: 'Achievements', es: 'Logros' } },
  { id: 'contact', label: { en: 'Contact', es: 'Contacto' } },
]

// Textos de la interfaz. Las etiquetas pixel de videojuego (RINGS, TIME, ZONE · ACT, ACT CLEAR!, GAME OVER) se quedan en inglés
export const ui = {
  skip: { en: 'Skip to content', es: 'Saltar al contenido' },
  mainNav: { en: 'Main', es: 'Principal' },
  openMenu: { en: 'Open menu', es: 'Abrir menú' },
  closeMenu: { en: 'Close menu', es: 'Cerrar menú' },
  // El letrero de idioma se anuncia en el idioma al que va a cambiar
  switchLang: { en: 'Cambiar a español', es: 'Switch to English' },
  hello: { en: "Hi, I'm", es: 'Hola, soy' },
  viewProjects: { en: 'View projects', es: 'Ver proyectos' },
  contactMe: { en: 'Contact me', es: 'Contáctame' },
  credly: { en: 'Credly badges', es: 'Insignias de Credly' },
  certifications: { en: 'Certifications', es: 'Certificaciones' },
  planet: {
    en: 'Low-poly Green Hill planet with golden rings in orbit. Click a ring to collect it.',
    es: 'Planeta Green Hill low-poly con anillos dorados en órbita. Haz clic en un anillo para recogerlo.',
  },
  titles: {
    about: { en: 'Overview.', es: 'Resumen.' },
    experience: { en: 'Experience.', es: 'Experiencia.' },
    education: { en: 'Education.', es: 'Educación.' },
    stack: 'Stack.',
    projects: { en: 'Projects.', es: 'Proyectos.' },
    achievements: { en: 'Achievements.', es: 'Logros.' },
    contact: { en: 'Contact.', es: 'Contacto.' },
  },
  educationIntro: {
    en: "Where I'm learning the fundamentals, between work and side projects.",
    es: 'Donde aprendo los fundamentos, entre el trabajo y mis proyectos personales.',
  },
  projectsIntro: {
    en: 'Code I have written: microservices, full-stack apps and this site. Some repositories are private or belong to a team; each card says what part was mine. Open a card to see how it works.',
    es: 'Código que he escrito: microservicios, apps full-stack y este sitio. Algunos repositorios son privados o de un equipo; cada tarjeta dice qué parte fue mía. Abre una tarjeta para ver cómo funciona.',
  },
  achievementsIntro: {
    en: 'Challenges and hackathons where I built something and presented it. Open a card for the story.',
    es: 'Retos y hackathons donde construí algo y lo presenté. Abre una tarjeta para conocer la historia.',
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
  builtWith: { en: 'Built with React and Three.js.', es: 'Hecho con React y Three.js.' },
  email: { en: 'Email', es: 'Correo' },
  backToTop: { en: 'Back to top', es: 'Volver arriba' },
  notFound: { en: 'Page not found:', es: 'Página no encontrada:' },
}

export const about = {
  summary: [
    {
      en: "I'm a Computer Science Engineering student focused on the parts of software people don't see: APIs, services and the cloud they run on. I enjoy solving problems and turning ideas into practical tools, and I'm now growing toward backend, cloud and AI development.",
      es: 'Soy estudiante de Ingeniería en Ciencias Computacionales y me enfoco en la parte del software que no se ve: APIs, servicios y la nube donde corren. Me gusta resolver problemas y convertir ideas en herramientas prácticas, y ahora estoy creciendo hacia el desarrollo backend, cloud e IA.',
    },
    {
      en: "I've worked side by side with engineers and clients on real projects, so I communicate clearly, adapt quickly when priorities change and treat feedback as a chance to improve.",
      es: 'He trabajado de la mano con ingenieros y clientes en proyectos reales, así que me comunico con claridad, me adapto rápido cuando cambian las prioridades y tomo la retroalimentación como una oportunidad para mejorar.',
    },
  ],
  services: [
    {
      icon: 'server',
      title: { en: 'Backend development', es: 'Desarrollo backend' },
      text: {
        en: 'REST APIs and microservices with Java, Spring Boot and Spring Security.',
        es: 'APIs REST y microservicios con Java, Spring Boot y Spring Security.',
      },
    },
    {
      icon: 'cloud',
      title: { en: 'Cloud & infrastructure', es: 'Nube e infraestructura' },
      text: {
        en: 'AWS, Azure, Docker, Jenkins CI/CD and Linux. AWS Certified Cloud Practitioner.',
        es: 'AWS, Azure, Docker, CI/CD con Jenkins y Linux. AWS Certified Cloud Practitioner.',
      },
    },
    {
      icon: 'database',
      title: { en: 'Data & databases', es: 'Datos y bases de datos' },
      text: {
        en: 'PostgreSQL, MySQL, MongoDB and Power BI dashboards.',
        es: 'PostgreSQL, MySQL, MongoDB y dashboards en Power BI.',
      },
    },
    {
      icon: 'board',
      title: { en: 'Agile delivery', es: 'Entrega ágil' },
      text: {
        en: 'Scrum, Azure DevOps backlogs and sprint planning from my PMO work.',
        es: 'Scrum, backlogs en Azure DevOps y planeación de sprints desde mi trabajo en la PMO.',
      },
    },
  ],
}

export const experience = [
  {
    title: { en: 'Software Engineering Intern', es: 'Practicante de Ingeniería de Software' },
    org: 'IBM',
    date: { en: 'Starting Jan 2027', es: 'Inicio ene 2027' },
    place: { en: 'Guadalajara, Jalisco, Mexico', es: 'Guadalajara, Jalisco, México' },
    // **texto** = negritas (como en el CV)
    points: [
      {
        en: 'Joining IBM Guadalajara as a Software Engineering Intern focused on **cloud infrastructure** and **CI/CD pipelines** with **Jenkins** and **Docker**.',
        es: 'Ingreso a IBM Guadalajara como practicante de Ingeniería de Software enfocado en **infraestructura cloud** y **pipelines CI/CD** con **Jenkins** y **Docker**.',
      },
    ],
  },
  {
    title: { en: 'Project Management Office (PMO) Intern', es: 'Practicante en la Oficina de Gestión de Proyectos (PMO)' },
    org: 'iNBest',
    date: 'Jul 2025 – May 2026',
    place: { en: 'Guadalajara, Jalisco, Mexico · On-site / Remote', es: 'Guadalajara, Jalisco, México · Presencial / Remoto' },
    // **texto** = negritas (como en el CV)
    points: [
      {
        en: 'Prototyped a Power Automate flow syncing MS Project schedules into Azure DevOps (iterations, area paths, required fields) via SharePoint Excel staging with duplicate prevention, to remove manual re-entry between both tools.',
        es: 'Prototipé un flujo de Power Automate que sincroniza cronogramas de MS Project con Azure DevOps (iteraciones, area paths y campos obligatorios) mediante un Excel intermedio en SharePoint que evita duplicados, para eliminar la recaptura manual entre ambas herramientas.',
      },
      {
        en: 'Ran Azure DevOps planning for 3 teams (12 engineers): bulk-imported **thousands of work items** from Excel, saving **10 h/week** of manual entry, and built tag-based queries and dashboards to track team capacity.',
        es: 'Llevé la planeación en Azure DevOps de 3 equipos (12 ingenieros): importé de forma masiva **miles de work items** desde Excel, lo que ahorró **10 h/semana** de captura manual, y armé consultas por etiquetas y dashboards para seguir la capacidad de los equipos.',
      },
      {
        en: 'Coordinated **8+ client projects** in web, Azure cloud and Power BI/Fabric: led a client kickoff, dailies and weekly client syncs; delivered **100+ AI-assisted meeting minutes**, status reports and sprint-closure letters used for invoicing.',
        es: 'Coordiné **8+ proyectos de clientes** de web, nube en Azure y Power BI/Fabric: dirigí un kickoff con cliente, dailies y reuniones semanales con clientes; entregué **100+ minutas asistidas por IA**, reportes de estatus y cartas de cierre de sprint usadas para facturar.',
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
        en: "Advised customers with technical product recommendations and operated the store's point-of-sale (POS) and inventory software for daily transactions, stock tracking and sales reporting.",
        es: 'Asesoré a clientes con recomendaciones técnicas de productos y operé el software de punto de venta (POS) e inventario de la tienda para las transacciones diarias, el control de stock y los reportes de ventas.',
      },
    ],
  },
]

export const education = [
  {
    degree: { en: 'B.S. Computer Science Engineering', es: 'Ingeniería en Ciencias Computacionales' },
    school: 'Universidad de Guadalajara',
    campus: 'CUTONALÁ',
    date: '2024 – 2027',
    details: [
      { en: 'GPA 94.13/100', es: 'Promedio 94.13/100' },
      { en: '6th semester', es: '6.º semestre' },
      { en: 'Expected graduation: Dec 2027', es: 'Egreso previsto: dic 2027' },
    ],
  },
]

export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    meta: { en: 'Feb 2026 – Feb 2029', es: 'Feb 2026 – Feb 2029' },
  },
  {
    name: 'Google Prompting Essentials (Specialization)',
    issuer: 'Google',
    meta: { en: 'Completed Jun 2026', es: 'Completada jun 2026' },
  },
  {
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    meta: { en: 'AI Developer Tools', es: 'AI Developer Tools' },
  },
  {
    name: 'Scrum Fundamentals Certified (SFC)',
    issuer: 'SCRUMstudy',
    meta: { en: 'Completed', es: 'Completada' },
  },
  {
    name: 'Oracle Java Foundations',
    issuer: 'Oracle University',
    meta: { en: 'In progress', es: 'En curso' },
    inProgress: true,
  },
  {
    name: 'MongoDB Java Developer Path',
    issuer: 'MongoDB University',
    meta: { en: 'In progress', es: 'En curso' },
    inProgress: true,
  },
]

// Logos de devicon (MIT), servidos desde jsDelivr con versión fija
const devicon = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${path}.svg`

export const stack = [
  { name: 'Java', icon: devicon('java/java-original') },
  { name: 'Python', icon: devicon('python/python-original') },
  { name: 'Spring Framework', icon: devicon('spring/spring-original-wordmark') },
  { name: 'Spring Boot', icon: devicon('spring/spring-original') },
  { name: 'PostgreSQL', icon: devicon('postgresql/postgresql-original') },
  { name: 'MySQL', icon: devicon('mysql/mysql-original') },
  { name: 'MongoDB', icon: devicon('mongodb/mongodb-original') },
  { name: 'AWS', icon: devicon('amazonwebservices/amazonwebservices-original-wordmark') },
  { name: 'Azure', icon: devicon('azure/azure-original') },
  { name: 'Azure DevOps', icon: devicon('azuredevops/azuredevops-original') },
  { name: 'Docker', icon: devicon('docker/docker-original') },
  { name: 'Jenkins', icon: devicon('jenkins/jenkins-original') },
  { name: 'Linux', icon: devicon('linux/linux-plain') },
  { name: 'Git', icon: devicon('git/git-original') },
  { name: 'GitHub', icon: devicon('github/github-original') },
  { name: 'JUnit 5', icon: devicon('junit/junit-original') },
  { name: 'Pytest', icon: devicon('pytest/pytest-original') },
  { name: 'Postman', icon: devicon('postman/postman-original') },
  { name: 'IntelliJ IDEA', icon: devicon('intellij/intellij-original') },
  { name: 'VS Code', icon: devicon('vscode/vscode-original') },
  { name: 'Maven', icon: devicon('maven/maven-original') },
]

// Títulos de las secciones del pop-up, para no repetirlos en cada proyecto
// "Lo que hice": en la fuente pixel la Í mayúscula se ve como una i chiquita
const BUILT = { en: 'What I built', es: 'Lo que hice' }
const WORKS = { en: 'How it works', es: 'Cómo funciona' }

// Proyectos de código. cover: imagen, o un diagrama de arquitectura dibujado en Sections.jsx
export const projects = [
  {
    slug: 'monpoint',
    name: 'MonPoint',
    subtitle: { en: 'Point of sale: monolith to microservices', es: 'Punto de venta: de monolito a microservicios' },
    team: { en: 'Team of 3 · I built 4 of the services', es: 'Equipo de 3 · hice 4 de los servicios' },
    date: { en: 'Aug 2026 – Nov 2026', es: 'Ago 2026 – Nov 2026' },
    summary: {
      en: 'Re-engineered a JavaFX point-of-sale app into six event-driven Spring Boot services. I built auth, the gateway, Eureka and reports.',
      es: 'Reingeniería de una app de punto de venta en JavaFX hacia seis servicios Spring Boot orientados a eventos. Yo hice auth, el gateway, Eureka y reports.',
    },
    tags: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'RabbitMQ', 'MongoDB', 'Eureka', 'API Gateway', 'Docker'],
    cover: { diagram: 'monpoint' },
    photos: [],
    sections: [
      {
        title: BUILT,
        points: [
          {
            en: 'ms-auth, complete: stateless login with Spring Security and JWT, roles, password rules, an audit trail and auth events published to RabbitMQ. Errors follow RFC 9457. Covered by 68 automated tests and a 21/21 Postman suite.',
            es: 'ms-auth completo: login sin estado con Spring Security y JWT, roles, reglas de contraseña, bitácora de auditoría y eventos de autenticación publicados en RabbitMQ. Los errores siguen el RFC 9457. Cubierto por 68 pruebas automatizadas y una suite de Postman 21/21.',
          },
          {
            en: 'The Eureka service registry and the API Gateway, which verifies the JWT and routes every request through Eureka, with no session state.',
            es: 'El registro de servicios Eureka y el API Gateway, que verifica el JWT y enruta cada petición a través de Eureka, sin estado de sesión.',
          },
          {
            en: 'ms-reports: turns RabbitMQ sales events into insights for store owners. It projects sales, products and customers, aggregates sales for charts and generates PDF tickets, histories and listings.',
            es: 'ms-reports: convierte los eventos de venta de RabbitMQ en información útil para los dueños de la tienda. Proyecta ventas, productos y clientes, agrega las ventas para gráficas y genera tickets, historiales y listados en PDF.',
          },
          {
            en: 'The Docker Compose setup that brings the whole system up with one command.',
            es: 'La configuración de Docker Compose que levanta todo el sistema con un solo comando.',
          },
          { en: 'I used LLM-supported development on selected tasks.', es: 'Usé desarrollo apoyado por LLM en tareas puntuales.' },
        ],
      },
      {
        title: WORKS,
        text: {
          en: 'Six domain services (auth, inventory, sales, customers, reports and notifications), each with its own MongoDB database. No service calls another over HTTP: they publish and react to RabbitMQ events, which is why a sale is accepted as pending and confirmed afterwards. The browser only talks to the gateway. It replaces a JavaFX 21 + Hibernate + MariaDB desktop monolith.',
          es: 'Seis servicios de dominio (auth, inventario, ventas, clientes, reportes y notificaciones), cada uno con su propia base de datos MongoDB. Ningún servicio llama a otro por HTTP: publican y reaccionan a eventos de RabbitMQ, por eso una venta se acepta como pendiente y se confirma después. El navegador solo habla con el gateway. Reemplaza un monolito de escritorio en JavaFX 21 + Hibernate + MariaDB.',
        },
      },
    ],
    links: { code: 'https://github.com/MopGEN/MonPoint' },
  },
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
