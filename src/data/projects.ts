import { localized as l, type LocalizedContent } from "@/i18n/locales";
import type { Project, ProjectImage } from "@/types/project";

function jobMatchImage(file: string, es: string, en: string): ProjectImage {
  return { src: `/projects/jobmatch-ai/${file}.png`, alt: l(es, en) };
}

function projectImage(folder: string, file: string, width: number, height: number, title: LocalizedContent, alt: LocalizedContent, caption: LocalizedContent): ProjectImage {
  return { src: `/projects/${folder}/${file}.webp`, size: { width, height }, title, alt, caption };
}

export const projects: Project[] = [
  {
    slug: "mira-que-te-lavo",
    title: "Mira que te lavo",
    subtitle: l("Sistema integral de gestión de lavandería", "Laundry Management System"),
    category: "laundry",
    featured: true,
    status: "functional",
    summary: l(
      "Sistema integral de gestión empresarial desarrollado con GeneXus. Integra pedidos, cobros, compras y administración de caja, desde el análisis de requerimientos y modelado de datos hasta la implementación de reglas de negocio.",
      "Business management system built with GeneXus. It brings orders, payment collection, purchasing, and cash management together, covering requirements analysis, data modeling, and business rule implementation.",
    ),
    description: l(
      "Aplicación web desarrollada con GeneXus para gestionar pedidos, compras, cobros y caja.",
      "A GeneXus web application for orders, purchasing, payment collection, and cash management.",
    ),
    technologies: ["GeneXus 17", ".NET Framework", "SQL Server"],
    technicalHighlights: l(["Trazabilidad de movimientos de caja"], ["Traceable cash movements"]),
    problem: l(
      "La lavandería necesitaba datos consistentes entre atención, compras y caja, y trazabilidad desde cada movimiento financiero hasta su origen.",
      "The business needed shared records across customer service, purchasing, and cash management, with traceable financial movements.",
    ),
    solution: l(
      "El personal registra cobros y pagos ya efectuados desde un panel interno.",
      "Staff use an internal dashboard to record completed customer and supplier payments.",
    ),
    engineeringStudy: {
      analysis: l(
        "Relevé requerimientos funcionales y no funcionales e identifiqué actores y casos de uso. Modelé las entidades y sus relaciones y documenté los procesos y validaciones a nivel funcional y técnico.",
        "I gathered functional and non-functional requirements, identified actors and use cases, modeled the entities and relationships, and wrote functional and technical documentation for workflows and validations.",
      ),
      modules: [
        { title: l("Pedidos y servicios", "Orders and services"), description: l("Registro de prendas, servicios y fechas de entrega por pedido.", "Record garments, services, and delivery dates for each order.") },
        { title: l("Cobros", "Payment collection"), description: l("Consulta de saldos pendientes y registro de cobros.", "Review outstanding balances and record customer payments.") },
        { title: l("Caja", "Cash management"), description: l("Apertura, cierre e historial de ingresos y egresos.", "Open and close the register and review inflows and outflows.") },
        { title: l("Compras y proveedores", "Purchasing and suppliers"), description: l("Gestión de proveedores, insumos, compras y pagos.", "Manage suppliers, supplies, purchases, and payments.") },
        { title: l("Seguridad", "Security"), description: l("Autenticación y control de acceso para usuarios internos.", "Authentication and access control for internal users.") },
        { title: l("Reportes", "Reporting"), description: l("Historiales de pedidos, compras y movimientos de caja.", "Review order, purchase, and cash movement histories.") },
      ],
      implementation: l(
        [
          "El sistema sigue un enfoque basado en modelos. Usa Transactions y Business Components para la persistencia e integridad de datos, Procedures para centralizar la lógica de negocio y Web Panels para implementar interfaces operativas personalizadas.",
          "La solución combina componentes reutilizables, validaciones de negocio y control transaccional para mantener la consistencia de las operaciones.",
        ],
        [
          "The system follows a model-driven approach. Transactions and Business Components handle data persistence and integrity, Procedures centralize business logic, and Web Panels provide interfaces tailored to daily operations.",
          "Reusable components, business validations, and transaction controls keep operations consistent.",
        ],
      ),
      rules: [
        {
          title: l("Gestión de pedidos", "Order validation"),
          description: l("Cada pedido exige un cliente válido y al menos una prenda con servicio y cantidad positiva. La entrega no puede preceder al ingreso.", "An order requires a valid customer and at least one garment line with a service and a positive quantity. Delivery cannot precede intake."),
        },
        {
          title: l("Control de saldos", "Outstanding balances"),
          description: l("El saldo se calcula restando los cobros o pagos ya registrados al total. Solo se aceptan importes positivos hasta cubrir ese saldo.", "The system subtracts recorded payments from the total to calculate the outstanding balance. It accepts positive amounts up to that balance."),
        },
        {
          title: l("Control financiero", "Cash controls"),
          description: l("Los cobros y pagos requieren una caja abierta. Para pagar en efectivo a proveedores, la caja debe tener fondos suficientes.", "Customer and supplier payments require an open register. Cash payments to suppliers also require sufficient cash on hand."),
        },
        {
          title: l("Integridad transaccional", "Transactional integrity"),
          description: l("Commit confirma los cambios del registro. Si falla el guardado del cobro o pago asociado, Rollback revierte el movimiento de caja.", "Commit persists the changes. If saving the linked customer or supplier payment fails, Rollback reverses the cash movement."),
        },
        {
          title: l("Trazabilidad de operaciones", "Transaction traceability"),
          description: l("Cada cobro enlaza un pedido con un ingreso de caja y cada pago enlaza una compra con un egreso.", "Each customer payment links an order to an inflow, and each supplier payment links a purchase to an outflow."),
        },
        {
          title: l("Arqueo de caja", "Cash reconciliation"),
          description: l("Al cerrar la caja, el sistema calcula el efectivo esperado con el saldo inicial y los movimientos en efectivo, y registra la diferencia con el conteo.", "At closing, the system calculates expected cash from the opening balance and cash transactions, then records any difference from the cash counted."),
        },
      ],
      results: l(
        [
          "El proyecto permitió transformar requerimientos empresariales en una solución funcional, consolidando competencias en análisis de sistemas, modelado relacional, implementación de lógica de negocio, integridad transaccional y documentación técnica.",
          "La experiencia reforzó la importancia de comprender los procesos del negocio antes de diseñar e implementar una solución de software.",
        ],
        [
          "The project turned business requirements into a working system and deepened my skills in systems analysis, relational modeling, business logic, transactional integrity, and technical documentation.",
          "It reinforced the importance of understanding business processes before designing and implementing software.",
        ],
      ),
    },
    screenshots: [
      {
        src: "/projects/lavanderia/panel.webp",
        title: l("Panel central de operaciones", "Central operations dashboard"),
        alt: l("Panel principal con accesos a nuevo pedido, caja y gestión administrativa.", "Main dashboard with shortcuts to new orders, cash operations, and administration."),
        caption: l("Acceso integrado a los módulos operativos, administrativos y financieros.", "One place to access operational, administrative, and financial modules."),
        size: { width: 1400, height: 1069 },
      },
      {
        src: "/projects/lavanderia/login%20seguro.jpeg",
        title: l("Autenticación y control de acceso", "Authentication and access control"),
        alt: l("Pantalla de inicio de sesión del sistema de lavandería.", "Sign-in screen for the laundry management system."),
        caption: l("El personal autorizado inicia sesión con sus credenciales.", "Authorized staff sign in with their credentials."),
        size: { width: 1763, height: 844 },
      },
      {
        src: "/projects/lavanderia/pedido.webp",
        title: l("Registro de pedidos", "Order entry"),
        alt: l("Formulario de alta con búsqueda de cliente, fecha de entrega y detalle de prendas, servicios y cobro.", "Order form with customer search, delivery date, and sections for garments, services, and payment."),
        caption: l("Selección del cliente y carga de prendas, servicios y fechas de entrega.", "Select a customer and record garments, services, and delivery dates."),
        size: { width: 1400, height: 1171 },
      },
      {
        src: "/projects/lavanderia/cobrar%20pedido.jpeg",
        title: l("Gestión de cobros", "Payment collection"),
        alt: l("Pantalla para cobrar un pedido de lavandería.", "Screen for collecting payment on a laundry order."),
        caption: l("Consulta del saldo pendiente y registro del cobro en el pedido.", "Check the outstanding balance and record the payment against the order."),
        size: { width: 1763, height: 844 },
      },
      {
        src: "/projects/lavanderia/Consula%20de%20caja.jpeg",
        title: l("Administración de caja", "Cash register management"),
        alt: l("Pantalla de consulta de caja de la lavandería.", "Laundry cash register overview screen."),
        caption: l("Apertura, cierre y seguimiento de los movimientos de caja.", "Open and close the register and track cash movements."),
        size: { width: 1763, height: 1338 },
      },
      {
        src: "/projects/lavanderia/reportes.webp",
        title: l("Consultas y reportes", "History and reports"),
        alt: l("Menú con accesos a los historiales de pedidos, movimientos de caja y compras.", "Menu linking to order, cash movement, and purchase histories."),
        caption: l("Acceso a historiales y a información consolidada del negocio.", "Access transaction histories and consolidated business records."),
        size: { width: 1400, height: 670 },
      },
      {
        src: "/projects/lavanderia/reporte%20de%20movimientos.png",
        title: l("Reporte de movimientos financieros", "Cash transaction report"),
        alt: l("Reporte con el listado de movimientos de caja.", "Report listing cash register transactions."),
        caption: l("Historial de ingresos y egresos para rastrear cada movimiento.", "A history of inflows and outflows for tracing individual transactions."),
        size: { width: 1917, height: 915 },
      },
    ],
  },
  {
    slug: "concesionaria",
    title: l("Sistema de Gestión de Concesionaria", "Car Dealership Management System"),
    shortTitle: l("Concesionaria", "Car Dealership"),
    category: "dealership",
    status: "development",
    repositoryUrl: "https://github.com/MateoBeccan/concesionaria",
    backendFocus: true,
    technicalHighlights: l(["Vencimiento de reservas", "Pagos en distintas monedas", "Validación de saldo"], ["Reservation expiration", "Multi-currency payments", "Balance validation"]),
    technologies: ["Java", "Spring Boot", "Vue.js", "MySQL", "JHipster", "Spring Data JPA", "Hibernate", "Liquibase", "REST APIs", "JUnit", "Maven"],
    summary: l("Operaciones comerciales de una concesionaria, desde la disponibilidad de vehículos hasta la reserva, el cobro y el cierre de la venta.", "Dealership operations from vehicle availability through reservations, payment collection, and sale confirmation."),
    description: l("Sistema de gestión comercial que conecta el catálogo de vehículos, las unidades en inventario y los clientes con las reservas, ventas y pagos. Un asistente guía la operación y deja visibles el importe pagado y el saldo pendiente.", "A dealership system that connects the vehicle catalog, stock units, and customers with reservations, sales, and payments. A guided sales workflow keeps the amount paid and outstanding balance visible."),
    problem: l("El equipo comercial necesita conocer la disponibilidad de cada unidad mientras registra señas, recibe pagos en distintas monedas y consulta cuánto falta cobrar para cerrar la operación.", "Sales staff need to know which units are available while recording deposits, accepting payments in different currencies, and tracking how much remains due."),
    solution: l("Centralizar la operación en un asistente que vincula cliente, unidad y pagos. La API comprueba las condiciones de cada etapa y actualiza los estados de inventario cuando se confirma una reserva o venta.", "A guided workflow connects the customer, vehicle unit, and payments. The API validates each step and updates inventory status when a reservation or sale is confirmed."),
    role: l("Participé en el modelado, las reglas de negocio y el desarrollo de las vistas administrativas y los endpoints.", "I contributed to domain modeling, business rules, admin views, and API endpoints."),
    architecture: {
      steps: ["Vue.js", "Spring Boot REST / JHipster", l("Servicios de dominio", "Domain services"), "JPA / Hibernate", "MySQL"],
      description: l("La interfaz Vue.js consume la API REST de un monolito Spring Boot generado con JHipster. Los servicios coordinan inventario, reservas y cobros. JPA/Hibernate persiste el dominio en MySQL y Liquibase versiona el esquema.", "The Vue.js interface consumes the REST API of a JHipster-generated Spring Boot monolith. Services coordinate inventory, reservations, and payments. JPA/Hibernate persists the domain in MySQL, and Liquibase versions the schema."),
    },
    flow: [l("Seleccionar cliente", "Select customer"), l("Elegir unidad disponible", "Choose available unit"), l("Registrar pagos", "Record payments"), l("Confirmar reserva o venta", "Confirm reservation or sale")],
    features: [{ stage: "implemented", items: l(
      ["Catálogo de marcas, modelos y vehículos con unidades de inventario y seguimiento de su disponibilidad.", "Gestión de clientes y asistente comercial para seleccionar una unidad, cargar pagos y confirmar la reserva o venta.", "Registro de pagos en distintas monedas, conversión aplicada al saldo y tasación de usados como parte de pago."],
      ["Catalog of makes, models, and vehicles, with individual stock units and availability tracking.", "Customer management and a guided workflow for selecting a unit, recording payments, and confirming a reservation or sale.", "Payments in multiple currencies, conversion against the outstanding balance, and trade-in appraisals recorded as part of payment."],
    ) }],
    dataModel: l(
      ["Marca, modelo y vehículo describen el catálogo. Inventario representa la unidad comercial disponible y registra sus cambios de estado.", "La operación asocia al cliente con inventario y registra por separado la reserva, la venta y sus pagos. El importe original y el importe aplicado permiten revisar efectos de conversión."],
      ["Make, model, and vehicle describe the catalog. Inventory represents the stock unit and tracks its status changes.", "An operation links the customer to inventory and records the reservation, sale, and payments separately. Original and applied amounts make the effect of currency conversion traceable."],
    ),
    businessRules: l(
      ["El inventario cambia entre disponible, reservado y vendido según la operación.", "La reserva aplica una seña mínima configurable del 10 % sobre el valor del vehículo y un vencimiento predeterminado de 30 días.", "La venta se confirma con saldo en cero. Un pago convertido no puede exceder el saldo pendiente."],
      ["Inventory moves through available, reserved, and sold states as the operation progresses.", "A reservation uses a configurable minimum deposit of 10% of the vehicle value and defaults to a 30-day expiry.", "A sale can be confirmed once the outstanding balance is zero. A converted payment cannot exceed the remaining balance."],
    ),
    technicalDecisions: l(
      ["Separar catálogo e inventario permite conservar los datos del vehículo mientras cambia la disponibilidad comercial.", "El historial de inventario registra las transiciones provocadas por reservas y ventas. Los servicios de cobro aplican la conversión antes de actualizar el saldo."],
      ["Separating catalog and inventory keeps vehicle data stable as commercial availability changes.", "Inventory history records transitions caused by reservations and sales. Payment services apply currency conversion before updating the balance."],
    ),
    testing: l(["El código incluye pruebas de servicios para confirmación de ventas, actualización del inventario y registro de pagos, además de pruebas de integración de recursos REST."], ["The repository includes service tests for sale confirmation, inventory synchronization, and payment registration, along with REST resource integration tests."]),
    lessonsLearned: l(["Modelar la disponibilidad y el cobro como estados independientes permite expresar transiciones comerciales y validarlas en los servicios."], ["Modeling availability and payment as independent states makes commercial transitions explicit and testable at the service layer."]),
    screenshots: [
      projectImage("concesionaria", "panel", 1917, 905, l("Panel de operaciones", "Operations dashboard"), l("Panel administrativo con indicadores de inventario, reservas y ventas.", "Admin dashboard with inventory, reservation, and sales indicators."), l("El panel reúne la disponibilidad comercial y los accesos a las operaciones.", "The dashboard brings together stock availability and links to commercial operations.")),
      projectImage("concesionaria", "seleccion-cliente", 1608, 910, l("Selección de cliente", "Customer selection"), l("Primer paso del asistente de venta con selección de cliente y observaciones.", "First step of the sales wizard with customer selection and notes."), l("El cliente queda asociado a la operación antes de seleccionar el vehículo.", "The wizard links a customer to the operation before vehicle selection.")),
      projectImage("concesionaria", "seleccion-vehiculo", 1585, 907, l("Selección de unidad", "Vehicle selection"), l("Búsqueda de una unidad disponible dentro del asistente de venta.", "Search for an available vehicle in the sales wizard."), l("La unidad disponible se incorpora al resumen de la operación.", "The available unit is added to the transaction summary.")),
      projectImage("concesionaria", "registro-pagos", 1586, 907, l("Registro de pagos", "Payment entry"), l("Formulario de pago con método, moneda y resumen de saldo.", "Payment form with method, currency, and balance summary."), l("El sistema conserva la moneda original y muestra el importe aplicado.", "The system retains the original currency and shows the applied amount.")),
      projectImage("concesionaria", "confirmacion-reserva", 1606, 902, l("Confirmación de reserva", "Reservation confirmation"), l("Diálogo de confirmación con el resumen de operación y el tipo de comprobante.", "Confirmation dialog with transaction summary and receipt type."), l("El cierre presenta los datos de la reserva para su revisión.", "The final step presents the reservation details for review.")),
    ],
  },
  {
    slug: "hogwarts-library",
    title: "Hogwarts Library",
    subtitle: l("Sistema de gestión bibliotecaria", "Library Management System"),
    category: "library",
    status: "released",
    repositoryUrl: "https://github.com/MateoBeccan/hogwarts-library",
    backendFocus: true,
    technicalHighlights: l(["Bloqueos pesimistas", "Alquileres y pagos parciales", "Migraciones Liquibase"], ["Pessimistic locking", "Rentals and partial payments", "Liquibase migrations"]),
    technologies: ["Java 21", "Spring Boot", "Vue.js", "MySQL", "TypeScript", "Spring Security", "JWT", "Spring Data JPA", "Hibernate", "Liquibase", "REST APIs", "JUnit", "Maven"],
    summary: l("Catálogo bibliográfico y alquiler de ejemplares físicos, con control de disponibilidad, devoluciones y pagos parciales.", "A library catalog and physical book rental system with availability tracking, returns, and partial payments."),
    description: l("Aplicación web de gestión bibliotecaria que separa el catálogo de las copias físicas y organiza los alquileres por cliente. Incluye seguimiento de devoluciones y saldos, con acceso diferenciado para administración y atención.", "A library management web application that separates catalog records from physical copies and organizes rentals by customer. It tracks returns and balances, with distinct access for administrators and staff."),
    problem: l("Una obra puede tener varias copias con distinta disponibilidad. El personal necesita saber qué ejemplar salió, cuándo vuelve y qué saldo queda, incluso si cambia la tarifa de catálogo.", "A title can have several copies with different availability. Staff need to know which copy is out, when it is due back, and what remains payable, even if the catalog rate changes."),
    solution: l("Un catálogo relaciona libros con ejemplares individuales. El alquiler conserva una línea por copia, registra el precio aplicado y coordina la disponibilidad con los cambios de estado.", "The catalog links books to individual copies. A rental stores one line per copy, retains the applied price, and updates availability as its status changes."),
    role: l("Implementé la API REST, el flujo de alquiler y pagos, la autenticación por roles y la integración de la interfaz Vue. El historial registra también mi trabajo sobre los códigos de ejemplar y la normalización de autores.", "I implemented the REST API, rental and payment workflows, role-based authentication, and Vue interface integration. The repository history also records my work on copy codes and normalized author records."),
    architecture: {
      steps: ["Vue.js / TypeScript", "REST / Spring Security", l("Controladores y DTO", "Controllers and DTOs"), l("Servicios de dominio", "Domain services"), "JPA / MySQL"],
      description: l("La SPA Vue.js usa Axios para acceder a una API REST Spring Boot. Los controladores reciben DTO validados y los servicios transaccionales aplican las reglas de alquiler y pago. Spring Data JPA con Hibernate persiste en MySQL. Liquibase gestiona el esquema inicial y sus cambios.", "The Vue.js SPA uses Axios to call a Spring Boot REST API. Controllers accept validated DTOs, and transactional services enforce rental and payment rules. Spring Data JPA and Hibernate persist to MySQL. Liquibase manages the initial schema and later changes."),
    },
    flow: [l("Elegir cliente activo", "Choose active customer"), l("Seleccionar ejemplares", "Select physical copies"), l("Confirmar plazo y total", "Confirm due date and total"), l("Registrar pagos y devolución", "Record payments and return")],
    features: [{ stage: "implemented", items: l(
      ["Gestión de libros, categorías, autores, clientes y ejemplares con código individual.", "Creación de alquileres con selección de cliente y ejemplares disponibles. Consulta filtrada por estado, finalización y cancelación.", "Pagos parciales vinculados al alquiler y consulta del saldo. Los roles delimitan el alcance administrativo."],
      ["Manage books, categories, authors, customers, and individually coded copies.", "Create rentals by selecting a customer and available copies. Filter by status, complete rentals, or cancel them.", "Record partial payments against a rental and review its balance. Staff and administrators have different permissions."],
    ) }],
    dataModel: l(
      ["Cada libro pertenece a una categoría, puede relacionarse con varios autores y agrupa sus ejemplares físicos.", "El alquiler pertenece a un cliente. Cada detalle enlaza un ejemplar y conserva su tarifa histórica. Los pagos registran movimientos independientes sobre el mismo alquiler."],
      ["Each book belongs to a category, can reference multiple authors, and groups its physical copies.", "A rental belongs to a customer. Each rental line links a copy and retains its historical rate. Individual payments are recorded against the rental."],
    ),
    businessRules: l(
      ["El cliente y el libro deben estar activos. Solo se pueden seleccionar ejemplares disponibles, sin repeticiones y dentro de límites configurables de cantidad y duración.", "La creación pasa los ejemplares a alquilados. Finalizar o cancelar devuelve su disponibilidad.", "El importe de un pago debe ser positivo y no superar el saldo. Un alquiler cancelado rechaza pagos, y uno finalizado puede recibirlos si queda saldo."],
      ["The customer and book must be active. Only available copies can be selected, with no duplicates and within configurable quantity and duration limits.", "Creating a rental marks its copies as rented. Completing or cancelling a rental restores availability.", "Payment amounts must be positive and within the remaining balance. Cancelled rentals reject payments, and completed rentals can still receive payment if a balance remains."],
    ),
    technicalDecisions: l(
      ["El bloqueo pesimista en las transacciones de alquiler y pago protege la disponibilidad y el saldo frente a operaciones concurrentes.", "El detalle conserva la tarifa diaria aplicada al crear el alquiler. Las migraciones incorporan códigos de ejemplar y normalizan autores."],
      ["Pessimistic locking in rental and payment transactions protects availability and balances against concurrent operations.", "Each rental line captures the daily rate when the rental is created. Migrations add copy codes and normalize author records."],
    ),
    security: l(
      ["Spring Security autentica la API con JWT y utiliza bcrypt para las contraseñas. ADMIN y EMPLEADO comparten las operaciones habituales, con permisos exclusivos de administración para usuarios y acciones restringidas."],
      ["Spring Security authenticates API requests with JWT and uses bcrypt for passwords. ADMIN and EMPLEADO can perform day-to-day operations, with user management and restricted actions reserved for administrators."],
    ),
    testing: l(["El repositorio incluye pruebas de servicios, autenticación, autorización y migraciones Liquibase."], ["The repository includes service, authentication, authorization, and Liquibase migration tests."]),
    lessonsLearned: l(["Separar la obra de su unidad física facilita controlar disponibilidad. Guardar la tarifa histórica permite conservar el significado del total a lo largo del tiempo."], ["Separating bibliographic records from physical copies makes availability easier to track. Storing historical rates keeps the rental total meaningful over time."]),
    screenshots: [
      projectImage("hogwarts", "ejemplares", 1897, 862, l("Inventario de ejemplares", "Copy inventory"), l("Tabla de ejemplares con códigos, tarifas y estados de disponibilidad.", "Copy inventory table with identification codes, rates, and availability statuses."), l("La vista organiza las copias físicas y ofrece filtros por estado.", "The view lists physical copies and offers status filters.")),
      projectImage("hogwarts", "alquileres", 1892, 853, l("Listado de alquileres", "Rental list"), l("Tabla de alquileres con fechas de vencimiento, devolución y filtros de estado.", "Rental table with due dates, return dates, and status filters."), l("El personal puede consultar alquileres activos, finalizados y cancelados.", "Staff can review active, completed, and cancelled rentals.")),
      projectImage("hogwarts", "seleccion-cliente", 1516, 845, l("Selección de cliente", "Customer selection"), l("Primer paso de un alquiler nuevo con búsqueda y selección de un cliente activo.", "First step of a new rental with search and active customer selection."), l("El asistente comienza por asociar un cliente al alquiler.", "The wizard starts by linking a customer to the rental.")),
      projectImage("hogwarts", "seleccion-ejemplares", 1610, 857, l("Selección de ejemplares", "Copy selection"), l("Tarjetas de ejemplares disponibles y reseña de la selección actual.", "Cards for available copies and a summary of the current selection."), l("La búsqueda admite código de ejemplar, título e ISBN.", "Copies can be found by copy code, title, or ISBN.")),
      projectImage("hogwarts", "confirmacion-alquiler", 1642, 867, l("Confirmación del alquiler", "Rental confirmation"), l("Formulario de confirmación con vencimiento, ejemplares elegidos y estimación.", "Confirmation form with due date, selected copies, and an estimate."), l("El último paso reúne las condiciones antes de registrar el alquiler.", "The final step gathers the terms before registering the rental.")),
      projectImage("hogwarts", "inicio-sesion", 1918, 857, l("Inicio de sesión", "Sign-in screen"), l("Formulario de acceso con los campos de usuario y contraseña vacíos.", "Sign-in form with empty username and password fields."), l("El sistema requiere autenticación para acceder a las operaciones.", "Staff sign in to access library operations.")),
    ],
  },
  {
    slug: "cityfix",
    title: "CityFix",
    category: "urban",
    backendFocus: true,
    technicalHighlights: l(["Autorización por rol y propiedad", "Historial de reclamos"], ["Role- and ownership-based access", "Issue status history"]),
    status: "functional",
    technologies: ["Java 21", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "MySQL", "JWT", "React", "Vite", "Tailwind CSS", "Swagger / OpenAPI", "REST APIs", "Maven"],
    repositoryUrl: "https://github.com/MateoBeccan/cityfix",
    summary: l("Registro y seguimiento de reclamos urbanos con perfiles diferenciados e historial de estados.", "Urban issue reporting and tracking with distinct user roles and a status history."),
    description: l("Plataforma donde vecinos reportan incidencias y operadores gestionan su resolución. La API aplica permisos por perfil y mantiene el historial de cada reclamo.", "A platform where residents report local issues and operators manage their resolution. The API enforces role-based permissions and records each issue’s history."),
    problem: l("Los reportes dispersos entre distintos canales dificultan saber quién debe atender una incidencia y en qué estado se encuentra.", "When reports arrive through different channels, it is difficult to see who is responsible for an issue and where it stands."),
    solution: l("Un flujo que conecta el alta, la clasificación y la gestión operativa de los reclamos con una vista de seguimiento.", "One workflow connects submission, categorization, and operator actions with a view for tracking progress."),
    role: l("Desarrollé la API, la integración JWT y la interfaz en React.", "I built the API, JWT integration, and React interface."),
    architecture: { steps: ["React", "REST API / Spring Security", l("Servicios", "Services"), "JPA / MySQL"], description: l("Los controladores exponen el contrato REST. Los servicios gestionan reclamos y cambios de estado, y JPA persiste los datos en MySQL.", "Controllers expose the REST contract. Services manage reports and status changes, and JPA stores the data in MySQL.") },
    flow: [l("Ciudadano registra el reclamo", "Resident submits a report"), l("La API valida y registra", "API validates and saves"), l("Operador gestiona", "Operator reviews"), l("Se actualiza el estado", "Status is updated"), l("Ciudadano consulta el progreso", "Resident checks progress")],
    features: [{ stage: "implemented", items: l(["Registro y consulta de reclamos por categoría y estado.", "Historial de cambios y gestión de estados por operadores.", "Feed comunitario con comentarios y apoyos."], ["Submission and lookup of reports by category and status.", "Status history and operator-led updates.", "Community feed with comments and reactions."]) }],
    businessRules: l(["El rol CIUDADANO administra sus reclamos. OPERADOR puede consultar los reclamos y actualizar estados. ADMIN cuenta con permisos de administración."], ["The CIUDADANO role manages its own reports. OPERADOR can review reports and update their status. ADMIN has administrative permissions."]),
    security: l(["JWT y autorización en los endpoints según perfil y propiedad del reclamo."], ["JWT and endpoint authorization based on role and report ownership."]),
    technicalDecisions: l(["Conservar un historial permite rastrear los cambios sin perder estados anteriores.", "Swagger/OpenAPI documenta el contrato para que la interfaz y la API puedan evolucionar por separado."], ["A status history makes changes traceable while preserving earlier states.", "Swagger/OpenAPI documents the contract so that the UI and API can evolve independently."]),
  },
  {
    slug: "jobmatch-ai",
    title: "JobMatch AI",
    category: "career",
    status: "functional",
    repositoryUrl: "https://github.com/MateoBeccan/jobmatch-ai",
    demoUrl: "https://jobmatch-ai-ten.vercel.app/",
    type: "collaborative",
    technicalHighlights: l(["Validación de evidencias", "Puntuación explicable"], ["Evidence validation", "Explainable scoring"]),
    technologies: ["Java 21", "Spring Boot", "React", "TypeScript", "Vite", "Google Gemini", "REST APIs", "JUnit", "Maven"],
    summary: l("Compara un CV con una oferta laboral y explica qué requisitos se cumplen, qué falta y cómo preparar la postulación.", "Compares a résumé with a job posting and explains which requirements are met, where gaps remain, and how to prepare an application."),
    description: l("Proyecto colaborativo de CoderCup AI. La herramienta organiza la comparación de un CV con una vacante para que el candidato pueda revisar la evidencia detrás del resultado.", "A collaborative CoderCup AI project. The application compares a résumé with a job posting so candidates can review the evidence behind the result."),
    problem: l("Comparar CV y oferta requiere distinguir requisitos críticos, experiencia demostrable y brechas que pueden pasar inadvertidas.", "Comparing a résumé with a job posting involves spotting critical requirements, supporting evidence, and gaps that can be easy to miss."),
    solution: l("La persona carga su CV e ingresa la oferta como texto o imagen. La aplicación organiza requisitos, evidencias y brechas en una vista de compatibilidad con recomendaciones.", "Candidates upload a résumé and provide the job description as text or an image. The application organizes requirements, evidence, and gaps into a compatibility report with practical recommendations."),
    role: l("Contribuí al backend con validación de evidencias, explicaciones del análisis, calibración de puntuación para requisitos críticos y pruebas de evaluación.", "I contributed to the backend by validating evidence, explaining results, calibrating scores for critical requirements, and adding evaluation tests."),
    architecture: { steps: ["React / Vite", "Spring Boot REST API", "Google Gemini", l("Validación y puntuación", "Validation and scoring")], description: l("Spring Boot procesa el PDF y orquesta el análisis con Gemini. La API valida la respuesta estructurada y calcula la compatibilidad mediante reglas explícitas antes de devolver el resultado a React.", "Spring Boot processes the PDF and orchestrates analysis with Gemini. The API validates the structured response and applies explicit scoring rules before returning the result to React.") },
    flow: [l("Carga de CV", "Upload résumé"), l("Ingreso de oferta", "Enter job posting"), l("Extracción y comparación", "Extract and compare"), l("Revisión de compatibilidad", "Review compatibility"), l("Fortalezas, brechas y recomendaciones", "Strengths, gaps, and recommendations")],
    features: [{ stage: "implemented", items: l(["Carga de CV en PDF y de la oferta como texto o imagen.", "Resumen de compatibilidad, requisitos y recomendaciones de postulación."], ["PDF résumé upload and job description input as text or image.", "Compatibility summary, requirements breakdown, and application recommendations."]) }],
    technicalDecisions: l(["Separar la extracción asistida de la puntuación permite explicar cómo incide cada requisito en el resultado.", "La interfaz desglosa compatibilidad, evidencias y próximos pasos para que cada resultado pueda revisarse por partes."], ["Separating assisted extraction from scoring makes it possible to explain how each requirement affects the result.", "The interface breaks the result into compatibility, supporting evidence, and next steps so each part can be reviewed independently."]),
    testing: l(["Pruebas de regresión y casos de evaluación para la validación de evidencias y las reglas de compatibilidad."], ["Regression and evaluation cases cover evidence validation and matching rules."]),
    screenshots: [
      { ...jobMatchImage("home", "Inicio de JobMatch AI, con acceso al análisis del CV.", "JobMatch AI homepage with a link to start a résumé analysis."), size: { width: 1919, height: 1079 } },
      jobMatchImage("hom1", "Explicación de los pasos del análisis.", "Overview of the analysis steps."),
      jobMatchImage("home2", "Sección de exploración de caminos profesionales.", "Career path exploration section."),
      jobMatchImage("analisis", "Formulario para adjuntar el CV e ingresar la oferta laboral.", "Form for uploading a résumé and entering a job posting."),
      jobMatchImage("carga-analisis", "Estado de carga durante el análisis de compatibilidad.", "Loading state during compatibility analysis."),
      jobMatchImage("resultado", "Resultado con evaluación de compatibilidad y lectura general.", "Results screen with compatibility assessment and an overview."),
      jobMatchImage("resultado1", "Requisitos detectados, acciones sugeridas y preguntas de entrevista.", "Identified requirements, suggested actions, and interview questions."),
    ],
  },
  {
    slug: "conectaros",
    title: "ConectaRos",
    category: "community",
    repositoryUrl: "https://github.com/Dieguito678/ConectaRos",
    type: "hackathon",
    status: "prototype",
    technicalHighlights: l(["Prototipado en equipo", "Autenticación y persistencia con Supabase"], ["Team prototyping", "Supabase authentication and persistence"]),
    event: l("Shippear · Rosario · 24 de octubre de 2026", "Shippear · Rosario · October 24, 2026"),
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    summary: l("Prototipo ciudadano para registrar y seguir incidencias barriales, con una propuesta de participación de comercios.", "A civic prototype for reporting and tracking neighborhood issues, with a proposal for involving local businesses."),
    description: l("Prototipo desarrollado en equipo en Shippear, Rosario. Explora cómo compartir incidencias entre vecinos y cómo sumar comercios a través de incentivos comunitarios.", "A team prototype developed at Shippear in Rosario. It explores how neighbors can share local issues and how community incentives could involve local businesses."),
    problem: l("La información sobre incidencias barriales suele circular dispersa y es difícil seguir su evolución.", "Information about neighborhood issues tends to be scattered, making progress difficult to follow."),
    solution: l("Un listado comunitario filtrable y una cuenta para registrar reclamos y consultar el historial propio.", "A filterable community listing and accounts for submitting reports and checking their history."),
    role: l("Participé en el equipo que definió y construyó el prototipo durante el hackathon.", "I was part of the team that scoped and built the prototype during the hackathon."),
    architecture: { steps: ["React / Vite", "Supabase Auth", "PostgreSQL / Supabase"], description: l("La interfaz consulta los reclamos publicados a través de Supabase. La sesión habilita el formulario de alta y el acceso a los reclamos propios.", "The UI reads published reports through Supabase. A signed-in session enables report submission and access to the resident’s own reports.") },
    features: [
      { stage: "implemented", items: l(["Listado de incidencias con filtros por barrio, categoría y estado.", "Autenticación, registro de reclamos y consulta del historial propio."], ["Issue listing with neighborhood, category, and status filters.", "Authentication, report submission, and a history of the user’s own reports."]) },
      { stage: "design", items: l(["Comentarios y apoyos de la comunidad.", "Comercios embajadores, incentivos y canje de beneficios."], ["Community comments and reactions.", "Local business ambassadors, incentives, and rewards redemption."]) },
    ],
    technicalDecisions: l(["Supabase concentra autenticación y persistencia para acotar la infraestructura del MVP.", "El equipo priorizó un recorrido completo de consulta y registro para evaluar la idea durante el evento."], ["Supabase provides authentication and persistence, keeping the MVP infrastructure small.", "The team prioritized an end-to-end browsing and submission flow to test the idea during the event."]),
    lessonsLearned: l(["Delimitar el flujo mínimo permitió al equipo concentrar el tiempo del hackathon en una experiencia demostrable."], ["Scoping a minimal workflow helped the team use the hackathon time to build something it could demonstrate."]),
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
