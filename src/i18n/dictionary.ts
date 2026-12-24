import type { Locale } from "./locales";

const es = {
  nav: { home: "Inicio", about: "Sobre mí", projects: "Proyectos", skills: "Tecnologías", education: "Formación", contact: "Contacto" },
  ui: { navigation: "Navegación principal", openMenu: "Abrir menú", closeMenu: "Cerrar menú", language: "Idioma", theme: "Tema", light: "Activar tema claro", dark: "Activar tema oscuro", skip: "Saltar al contenido", email: "Correo electrónico", backHome: "Volver al inicio", backToTop: "Volver arriba", backProjects: "Volver a proyectos", next: "Siguiente proyecto", viewProject: "Explorar proyecto", exploreFeatures: "Explorar funcionalidades", previousImage: "Captura anterior", nextImage: "Captura siguiente", openImage: "Ampliar captura", close: "Cerrar", image: "Captura", gallery: "Capturas del proyecto", verify: "Verificar credencial" },
  meta: { description: "Desarrollador de software con foco en backend, Java, Spring Boot y SQL. Explorá mis proyectos, aplicaciones empresariales y formación profesional." },
  hero: {
    available: "Disponible para oportunidades laborales", intro: "Hola, soy Mateo Beccan.",
    description: "Desarrollo aplicaciones empresariales, APIs REST y sistemas de gestión. Traduzco reglas de negocio y requerimientos funcionales en software mantenible y seguro.",
    cta: "Explorar proyectos", profile: "Perfil técnico",
  },
  about: {
    title: "Sobre mí",
    portraitAlt: "Retrato profesional de Mateo Beccan",
    description: [
      "Soy desarrollador de software titulado, con más de un año de experiencia práctica en el diseño y desarrollo de aplicaciones empresariales, con especialización en backend, Java, Spring Boot y bases de datos relacionales.",
      "Mi enfoque abarca el ciclo de desarrollo de software, desde el relevamiento y análisis de requerimientos hasta el modelado de datos, la definición de reglas de negocio y la implementación de soluciones seguras, mantenibles y escalables.",
      "A través de proyectos propios y académicos, he desarrollado sistemas de gestión empresarial, APIs REST y aplicaciones web, aplicando principios de ingeniería de software, seguridad, pruebas y documentación técnica. Busco aportar mis conocimientos a un equipo de desarrollo y continuar creciendo profesionalmente.",
    ],
    capabilities: [
      ["Desarrollo backend", "Diseño de APIs REST, arquitectura multicapa, autenticación y autorización basada en roles."],
      ["Análisis funcional y de negocio", "Relevamiento de requerimientos, modelado de procesos y definición de reglas de negocio."],
      ["Diseño de bases de datos", "Modelado relacional, SQL, integridad de datos y gestión transaccional."],
      ["Ingeniería de software", "Diseño de soluciones, pruebas automatizadas, documentación técnica y control de versiones."],
    ],
  },
  projects: { label: "Proyectos seleccionados", title: "Software en acción.", description: "Casos de estudio con decisiones de arquitectura, reglas de negocio y funcionalidades implementadas.", feature: "Proyecto principal", previous: "Proyecto anterior", select: "Seleccionar proyecto" },
  stack: {
    title: "Stack tecnológico",
    primary: "Especialización principal",
    applied: "Tecnologías aplicadas en proyectos",
  },
  process: {
    title: "Cómo desarrollo software",
    description: "Del análisis de requerimientos a la implementación de soluciones seguras, mantenibles y funcionales.",
    caseLink: "Explorar caso de estudio",
    openImage: "Ampliar imagen",
    originalImage: "Ver a tamaño completo (nueva pestaña)",
    aiTitle: "Desarrollo asistido por IA",
    aiDescription: "Revisión de código, pruebas automatizadas y validación funcional.",
    steps: {
      analysis: {
        label: "Análisis", title: "Comprender antes de construir", project: "Mira que te lavo",
        description: "Relevo requerimientos funcionales y no funcionales, analizo procesos y defino reglas de negocio.",
        caption: "Síntesis visual del análisis funcional y del relevamiento de requerimientos.",
        alt: "Síntesis de Mira que te lavo con requerimientos, casos de uso de gestión de pedidos y reglas de caja.",
      },
      design: {
        label: "Diseño", title: "Diseñar soluciones consistentes", project: "Sistema de Gestión de Concesionaria",
        description: "Modelo entidades, relaciones y restricciones de integridad para facilitar el mantenimiento y la evolución del sistema.",
        caption: "Modelo relacional de la base de datos.",
        alt: "Diagrama relacional con tablas de vehículos, marcas, modelos y detalles de venta de Concesionaria.",
      },
      implementation: {
        label: "Implementación", title: "Transformar el diseño en software", project: "Hogwarts Library",
        description: "Desarrollo APIs y servicios con arquitectura multicapa, separación de responsabilidades y gestión transaccional.",
        caption: "Implementación de servicios backend con Java y Spring Boot.",
        alt: "Código Java del servicio de autores y estructura de paquetes del backend de Hogwarts Library.",
      },
      validation: {
        label: "Validación", title: "Verificar la calidad del software", project: "Hogwarts Library",
        description: "Automatizo pruebas de reglas de negocio, restricciones, flujos funcionales y escenarios de error.",
        caption: "Ejecución de pruebas automatizadas con JUnit.",
        alt: "Editor con una prueba JUnit del servicio de alquileres y resultados de la ejecución en Hogwarts Library.",
      },
      documentation: {
        label: "Documentación", title: "Documentar para facilitar la integración", project: "CityFix",
        description: "Documento contratos de API, autenticación y operaciones para facilitar la integración y el mantenimiento.",
        caption: "Documentación de la API REST mediante Swagger/OpenAPI.",
        alt: "Swagger UI de CityFix con opciones de autorización y endpoints de inicio de sesión y registro.",
      },
    },
  },
  education: {
    title: "Formación y certificaciones",
    graduated: "Graduado",
    credentials: "Certificaciones y formación complementaria",
    categories: { course: "Curso", professional: "Certificado profesional", language: "Formación en idiomas" },
  },
  contact: {
    title: "Construyamos algo juntos.",
    description: "Busco incorporarme a un equipo de desarrollo donde pueda aportar mis conocimientos en ingeniería de software, desarrollo backend y aplicaciones empresariales.",
    email: "Contactar por correo", remote: "Disponible para trabajo remoto",
  },
  resume: {
    title: "Currículum vitae",
    description: "Podés solicitar mi CV por correo o escribirme por LinkedIn.",
    availableLanguages: "Idiomas disponibles",
    languages: { es: "Español", en: "Inglés" },
    request: "Solicitar CV",
    requestLanguage: "Solicitar CV en español",
    subject: "Solicitud de currículum — Mateo Beccan",
    body: "Hola Mateo:\n\nMe interesa conocer más sobre tu perfil profesional y quisiera solicitar una copia de tu currículum en español.\n\nNombre:\nEmpresa u organización:\nMotivo de la solicitud:\n\nMuchas gracias.",
  },
  caseStudy: { problem: "Contexto y problema", solution: "Solución", role: "Mi rol", architecture: "Arquitectura técnica", flow: "Flujo de trabajo", features: "Funcionalidades principales", dataModel: "Modelo de datos", rules: "Reglas de negocio", decisions: "Decisiones técnicas", evidence: "Evidencia técnica", security: "Seguridad", testing: "Calidad de software", lessons: "Aprendizajes", stages: { implemented: "Implementado", development: "En desarrollo", design: "Diseño funcional" }, categories: { laundry: "Software de gestión empresarial", urban: "Gestión de reclamos urbanos", dealership: "Gestión comercial automotriz", career: "Compatibilidad laboral con IA", library: "Gestión bibliotecaria" }, statuses: { development: "En desarrollo", prototype: "Prototipo", academic: "Diseño académico", functional: "Versión funcional", released: "Versión publicada" }, types: { academic: "Proyecto académico", personal: "Proyecto personal", collaborative: "Proyecto colaborativo", hackathon: "Hackathon" } },
  engineeringStudy: { analysis: "Análisis y diseño", modules: "Solución y funcionalidades", implementation: "Implementación técnica", stack: "Stack tecnológico", rules: "Lógica y reglas de negocio" },
  errors: { notFound: "Página no encontrada", missing: "La página que buscás no está disponible.", error: "Ocurrió un error", tryAgain: "Volver a intentar" },
};

const en: typeof es = {
  nav: { home: "Home", about: "About", projects: "Projects", skills: "Technologies", education: "Education", contact: "Contact" },
  ui: { navigation: "Main navigation", openMenu: "Open menu", closeMenu: "Close menu", language: "Language", theme: "Theme", light: "Switch to light theme", dark: "Switch to dark theme", skip: "Skip to content", email: "Email", backHome: "Back to home", backToTop: "Back to top", backProjects: "Back to projects", next: "Next project", viewProject: "Explore project", exploreFeatures: "Explore features", previousImage: "Previous screenshot", nextImage: "Next screenshot", openImage: "Enlarge screenshot", close: "Close", image: "Screenshot", gallery: "Project screenshots", verify: "Verify credential" },
  meta: { description: "Software Developer focused on backend development, Java, Spring Boot, and SQL. Explore my software projects, business applications, and technical education." },
  hero: {
    available: "Open to work", intro: "Hi, I’m Mateo Beccan.",
    description: "I build business applications, REST APIs, and management systems. I turn business rules and functional requirements into maintainable, secure software.",
    cta: "Explore projects", profile: "Technical profile",
  },
  about: {
    title: "About me",
    portraitAlt: "Professional portrait of Mateo Beccan",
    description: [
      "I’m a Software Developer with a degree in Software Development and over one year of hands-on software development experience designing and building enterprise applications. I specialize in backend development with Java, Spring Boot, and relational databases.",
      "My approach covers the software development lifecycle, from gathering and analyzing requirements to modeling data, defining business rules, and implementing secure, maintainable, and scalable solutions.",
      "Through personal and academic projects, I’ve built business management systems, REST APIs, and web applications, applying software engineering principles and practices in security, testing, and technical documentation. I’m looking to contribute to a development team and continue growing professionally.",
    ],
    capabilities: [
      ["Backend Development", "REST API design, layered architecture, authentication, and role-based authorization."],
      ["Functional and Business Analysis", "Requirements gathering and analysis, business process modeling, and defining business rules."],
      ["Relational Database Design", "Relational modeling, SQL, data integrity, and transaction management."],
      ["Software Engineering", "Solution design, automated testing, technical documentation, and version control."],
    ],
  },
  projects: { label: "Selected projects", title: "Software in action.", description: "Case studies covering architecture decisions, business rules, and implemented features.", feature: "Featured case study", previous: "Previous project", select: "Select project" },
  stack: {
    title: "Technical stack",
    primary: "Core specialization",
    applied: "Technologies used in projects",
  },
  process: {
    title: "How I build software",
    description: "From requirements analysis to implementing secure, maintainable, and functional software.",
    caseLink: "Explore case study",
    openImage: "Enlarge image",
    originalImage: "View at full size (opens in a new tab)",
    aiTitle: "AI-assisted development",
    aiDescription: "Code review, automated testing, and functional validation.",
    steps: {
      analysis: {
        label: "Analysis", title: "Understand before building", project: "Mira que te lavo",
        description: "I gather functional and non-functional requirements, analyze processes, and define business rules.",
        caption: "Visual summary of the functional analysis and requirements gathering.",
        alt: "Mira que te lavo summary with requirements, order management use cases, and cash register rules.",
      },
      design: {
        label: "Design", title: "Design for consistency", project: "Car Dealership Management System",
        description: "I model entities, relationships, and integrity constraints so systems are easier to maintain and evolve.",
        caption: "Relational database model.",
        alt: "Relational diagram with vehicle, make, model, and sales detail tables for the car dealership system.",
      },
      implementation: {
        label: "Implementation", title: "Turn the design into software", project: "Hogwarts Library",
        description: "I build APIs and services with layered architecture, separation of concerns, and transaction management.",
        caption: "Backend service implementation with Java and Spring Boot.",
        alt: "Java code for the author service alongside the Hogwarts Library backend package structure.",
      },
      validation: {
        label: "Validation", title: "Verify software quality", project: "Hogwarts Library",
        description: "I automate tests for business rules, constraints, workflows, and error scenarios.",
        caption: "Automated test run with JUnit.",
        alt: "Editor showing a JUnit test for the Hogwarts Library rental service and the test run results.",
      },
      documentation: {
        label: "Documentation", title: "Document for easier integration", project: "CityFix",
        description: "I document API contracts, authentication, and operations to simplify integration and maintenance.",
        caption: "REST API documentation with Swagger/OpenAPI.",
        alt: "CityFix Swagger UI with authorization options and endpoints for sign-in and registration.",
      },
    },
  },
  education: {
    title: "Education and certifications",
    graduated: "Graduated",
    credentials: "Certifications and additional training",
    categories: { course: "Course", professional: "Professional certificate", language: "Language training" },
  },
  contact: {
    title: "Let’s build something together.",
    description: "I’m looking to join a development team where I can contribute my skills in software engineering, backend development, and business applications.",
    email: "Contact by email", remote: "Available for remote work",
  },
  resume: {
    title: "Résumé",
    description: "Request my résumé by email or message me on LinkedIn.",
    availableLanguages: "Available languages",
    languages: { es: "Spanish", en: "English" },
    request: "Request résumé",
    requestLanguage: "Request résumé in English",
    subject: "Résumé request — Mateo Beccan",
    body: "Hi Mateo,\n\nI would like to learn more about your professional background and request a copy of your résumé in English.\n\nName:\nCompany or organization:\nReason for the request:\n\nThank you.",
  },
  caseStudy: { problem: "Context and problem", solution: "Solution", role: "My role", architecture: "Technical architecture", flow: "Workflow", features: "Key features", dataModel: "Data model", rules: "Business rules", decisions: "Technical decisions", evidence: "Technical evidence", security: "Security", testing: "Software quality", lessons: "Lessons learned", stages: { implemented: "Implemented", development: "In development", design: "Functional design" }, categories: { laundry: "Business Management Software", urban: "Urban issue management", dealership: "Dealership operations", career: "AI-powered job matching", library: "Library management" }, statuses: { development: "In development", prototype: "Prototype", academic: "Academic design", functional: "Working version", released: "Released version" }, types: { academic: "Academic project", personal: "Personal project", collaborative: "Collaborative project", hackathon: "Hackathon" } },
  engineeringStudy: { analysis: "Analysis and design", modules: "Solution and features", implementation: "Technical implementation", stack: "Technology stack", rules: "Business logic and rules" },
  errors: { notFound: "Page not found", missing: "The page you’re looking for is unavailable.", error: "Something went wrong", tryAgain: "Try again" },
};

export const dictionaries: Record<Locale, typeof es> = { es, en };
export type Dictionary = typeof es;
