import { localized as l, type LocalizedContent } from "@/i18n/locales";
import type { Project, ProjectImage } from "@/types/project";

function jobMatchImage(file: string, es: string, en: string): ProjectImage {
  return { src: `/projects/jobmatch-ai/${file}.png`, alt: l(es, en) };
}

function projectImage(folder: string, file: string, width: number, height: number, title: LocalizedContent, alt: LocalizedContent, caption: LocalizedContent): ProjectImage {
  return { src: `/projects/${folder}/${file}.webp`, size: { width, height }, title, alt, caption };
}

const dealershipRevision = "https://github.com/MateoBeccan/concesionaria/blob/ab22628f2d527c4ad6c49722ccf6c5e0062918c5";
const libraryRelease = "https://github.com/MateoBeccan/hogwarts-library/blob/v1.0.0";
const cityRepository = "https://github.com/MateoBeccan/cityfix/blob/master";
const jobRevision = "https://github.com/MateoBeccan/jobmatch-ai/blob/3494b6d57cf3db1fece6e70fab980eebe370d903";

function decision(titleEs: string, titleEn: string, descriptionEs: string, descriptionEn: string) {
  return { title: l(titleEs, titleEn), description: l(descriptionEs, descriptionEn) };
}

function source(href: string, labelEs: string, labelEn: string) {
  return { href, label: l(labelEs, labelEn) };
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
    technicalDecisions: [
      decision("Flujo de pedido documentado", "Documented order workflow",
        "El caso de uso separa el alta del pedido de la asignación de prendas y servicios. El formulario refleja ese orden y permite revisar su detalle antes de guardarlo.",
        "The use case separates order entry from garment and service selection. The form follows that sequence so staff can review the details before saving."),
      decision("Saldo vinculado al pedido", "Order-level balance",
        "La consulta de cobros muestra total y saldo por pedido. El diseño usa el saldo pendiente como límite del cobro para evitar imputaciones por encima de lo adeudado.",
        "The collection screen shows the total and outstanding balance per order. The design caps collections at the outstanding amount to prevent overpayment."),
      decision("Arqueo separado del saldo general", "Cash reconciliation",
        "La consulta distingue efectivo disponible, saldo general y movimientos por medio de pago. Esto permite comparar el efectivo contado con el esperado al cierre.",
        "The register view separates cash on hand, the overall balance, and movements by payment method. Staff can compare counted and expected cash at closing."),
    ],
    evidence: {
      note: l(
        "Las capturas de la versión GeneXus muestran el alta, la consulta del saldo y el reporte de movimientos de caja.",
        "Screenshots from the GeneXus version show order entry, the outstanding balance, and the cash movement report.",
      ),
    },
    engineeringStudy: {
      analysis: l(
        "Relevé el alta de pedidos, la imputación de cobros y la consulta de caja como recorridos separados. El modelo relaciona clientes y pedidos con el detalle de prendas y servicios, y vincula cobros y pagos con movimientos de caja.",
        "I mapped order entry, payment allocation, and cash register review as distinct workflows. The model connects customers and orders to garment and service details and links customer and supplier payments to cash movements.",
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
          "Documenté casos de uso y validaciones para el alta del pedido, el saldo y el arqueo. En GeneXus, las Transactions y los Business Components representan el modelo y la persistencia. Los Procedures encapsulan reglas y los Web Panels exponen las operaciones.",
        ],
        [
          "I documented use cases and validation rules for order entry, outstanding balances, and cash reconciliation. In GeneXus, Transactions and Business Components represent the model and persistence. Procedures encapsulate rules and Web Panels expose operations.",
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
          title: l("Trazabilidad de operaciones", "Transaction traceability"),
          description: l("Cada cobro enlaza un pedido con un ingreso de caja y cada pago enlaza una compra con un egreso.", "Each customer payment links an order to an inflow, and each supplier payment links a purchase to an outflow."),
        },
        {
          title: l("Arqueo de caja", "Cash reconciliation"),
          description: l("Al cerrar la caja, el sistema calcula el efectivo esperado con el saldo inicial y los movimientos en efectivo, y registra la diferencia con el conteo.", "At closing, the system calculates expected cash from the opening balance and cash transactions, then records any difference from the cash counted."),
        },
      ],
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
    technicalHighlights: l(["Confirmación idempotente", "Vencimiento de reservas", "Validación de saldo"], ["Idempotent confirmation", "Reservation expiration", "Balance validation"]),
    technologies: ["Java", "Spring Boot", "Vue.js", "MySQL", "JHipster", "Spring Data JPA", "Hibernate", "Liquibase", "REST APIs", "JUnit", "Maven"],
    summary: l("Operaciones comerciales de una concesionaria, desde la disponibilidad de vehículos hasta la reserva, el cobro y el cierre de la venta.", "Dealership operations from vehicle availability through reservations, payment collection, and sale confirmation."),
    description: l("Sistema comercial para reservar vehículos, aplicar pagos en distintas monedas y confirmar ventas. El backend controla la disponibilidad y el saldo, y permite reintentar la confirmación con la misma clave.", "A dealership system for reserving vehicles, applying payments in multiple currencies, and confirming sales. The backend checks availability and outstanding balances and supports confirmation retries with the same key."),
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
      ["El inventario cambia entre disponible, reservado y vendido según la operación.", "La reserva exige una seña mínima y vence según el plazo configurado.", "La venta se confirma con saldo en cero. Un pago convertido no puede exceder el saldo pendiente."],
      ["Inventory moves through available, reserved, and sold states as the operation progresses.", "A reservation requires a minimum deposit and expires after the configured term.", "A sale can be confirmed once the outstanding balance is zero. A converted payment cannot exceed the remaining balance."],
    ),
    technicalDecisions: [
      decision("Confirmación idempotente", "Idempotent confirmation",
        "La API asocia la clave al usuario, a la operación y al hash de la solicitud. Un reintento equivalente recupera la respuesta guardada y una solicitud distinta con la misma clave se rechaza.",
        "The API binds the key to the user, operation, and request hash. An equivalent retry returns the stored response. A different request with the same key is rejected."),
      decision("Bloqueos sobre inventario y saldo", "Inventory and balance locks",
        "Las consultas con bloqueo pesimista protegen las filas de inventario y venta durante las operaciones que verifican disponibilidad y saldo.",
        "Pessimistic queries lock inventory and sale rows while the corresponding operations check availability and the remaining balance."),
      decision("Importe original y aplicado", "Original and applied amounts",
        "El cobro conserva la moneda y el monto de origen. El importe convertido se compara con el saldo antes de registrarse y queda disponible para conciliación.",
        "A payment retains its original amount and currency. The converted amount is checked against the balance before it is recorded and is available for reconciliation."),
      decision("Vencimiento automatizado", "Automated expiration",
        "Una tarea programada delega al servicio el vencimiento de las reservas. El dominio registra la transición y libera la unidad cuando corresponde.",
        "A scheduled job delegates reservation expiration to the service. The domain records the transition and releases the unit when appropriate."),
    ],
    evidence: {
      metrics: [{ value: 41, label: l("entidades JPA", "JPA entities") }],
      note: l("Conteo de clases anotadas con @Entity en la revisión ab22628.", "Count of classes annotated with @Entity at revision ab22628."),
      links: [
        source("https://github.com/MateoBeccan/concesionaria/tree/ab22628f2d527c4ad6c49722ccf6c5e0062918c5/src/main/java/com/concesionaria/app/domain", "Entidades JPA", "JPA entities"),
        source(dealershipRevision + "/src/main/java/com/concesionaria/app/service/impl/VentaConfirmacionServiceImpl.java", "Confirmación de venta", "Sale confirmation"),
        source(dealershipRevision + "/concesionaria.jdl", "Modelo JDL", "JDL model"),
      ],
      image: {
        src: "/methodology/design.webp",
        alt: l("Diagrama con las relaciones entre marca, modelo, vehículo y detalle de venta.", "Diagram showing relationships between make, model, vehicle, and sale line item."),
        caption: l("Extracto del modelo relacional del catálogo y la venta.", "Excerpt from the relational model for the vehicle catalog and sales."),
      },
    },
    testing: l(["El código incluye pruebas de servicios para confirmación de ventas, actualización del inventario y registro de pagos, además de pruebas de integración de recursos REST."], ["The repository includes service tests for sale confirmation, inventory synchronization, and payment registration, along with REST resource integration tests."]),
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
    description: l("Aplicación de alquiler bibliotecario que sigue cada ejemplar físico y conserva la tarifa aplicada. El backend protege la disponibilidad y el saldo ante operaciones concurrentes.", "A library rental application that tracks each physical copy and preserves the rate charged. The backend protects availability and balances during concurrent operations."),
    problem: l("Una obra puede tener varias copias con distinta disponibilidad. El personal necesita saber qué ejemplar salió, cuándo vuelve y qué saldo queda, incluso si cambia la tarifa de catálogo.", "A title can have several copies with different availability. Staff need to know which copy is out, when it is due back, and what remains payable, even if the catalog rate changes."),
    solution: l("Un catálogo relaciona libros con ejemplares individuales. El alquiler conserva una línea por copia, registra el precio aplicado y coordina la disponibilidad con los cambios de estado.", "The catalog links books to individual copies. A rental stores one line per copy, retains the applied price, and updates availability as its status changes."),
    role: l("Implementé la API REST, el flujo de alquiler y pagos y la autenticación por roles. Después integré la interfaz Vue.", "I implemented the REST API, rental and payment workflows, and role-based authentication. I integrated the Vue interface in a later version."),
    architecture: {
      steps: ["Vue.js / TypeScript", "REST / Spring Security", l("Controladores y DTO", "Controllers and DTOs"), l("Servicios de dominio", "Domain services"), "JPA / MySQL"],
      description: l("En el backend público v1.0.0, Spring Boot recibe DTO validados y los servicios transaccionales aplican las reglas de alquiler y pago. JPA persiste en MySQL y Liquibase versiona el esquema. La interfaz Vue se incorporó después.", "In the public v1.0.0 backend, Spring Boot accepts validated DTOs and transactional services enforce rental and payment rules. JPA persists data in MySQL and Liquibase versions the schema. The Vue interface was added later."),
    },
    flow: [l("Elegir cliente activo", "Choose active customer"), l("Seleccionar ejemplares", "Select physical copies"), l("Confirmar plazo y total", "Confirm due date and total"), l("Registrar pagos y devolución", "Record payments and return")],
    features: [{ stage: "implemented", items: l(
      ["Gestión de libros, categorías, clientes y ejemplares físicos.", "Creación de alquileres con selección de cliente y ejemplares disponibles. Consulta filtrada por estado, finalización y cancelación.", "Pagos parciales vinculados al alquiler y consulta del saldo. Los roles delimitan el alcance administrativo."],
      ["Manage books, categories, customers, and physical copies.", "Create rentals by selecting a customer and available copies. Filter by status, complete rentals, or cancel them.", "Record partial payments against a rental and review its balance. Staff and administrators have different permissions."],
    ) }],
    dataModel: l(
      ["Cada libro pertenece a una categoría y agrupa sus ejemplares físicos.", "El alquiler pertenece a un cliente. Cada detalle enlaza un ejemplar y conserva su tarifa histórica. Los pagos registran movimientos independientes sobre el mismo alquiler."],
      ["Each book belongs to a category and groups its physical copies.", "A rental belongs to a customer. Each rental line links a copy and retains its historical rate. Individual payments are recorded against the rental."],
    ),
    businessRules: l(
      ["El cliente y el libro deben estar activos. Solo se pueden seleccionar ejemplares disponibles, sin repeticiones y dentro de límites configurables de cantidad y duración.", "La creación pasa los ejemplares a alquilados. Finalizar o cancelar devuelve su disponibilidad.", "El importe de un pago debe ser positivo y no superar el saldo. Un alquiler cancelado rechaza pagos, y uno finalizado puede recibirlos si queda saldo."],
      ["The customer and book must be active. Only available copies can be selected, with no duplicates and within configurable quantity and duration limits.", "Creating a rental marks its copies as rented. Completing or cancelling a rental restores availability.", "Payment amounts must be positive and within the remaining balance. Cancelled rentals reject payments, and completed rentals can still receive payment if a balance remains."],
    ),
    technicalDecisions: [
      decision("Disponibilidad bajo bloqueo", "Copy availability under lock",
        "El servicio bloquea los ejemplares antes de comprobar su disponibilidad. La creación del alquiler y el cambio de estado de las copias se guardan en la misma transacción.",
        "The service locks physical copies before checking availability. It creates the rental and updates copy status in the same transaction."),
      decision("Saldo protegido en cada cobro", "Balance guarded on each payment",
        "El servicio bloquea el alquiler antes de calcular el saldo y validar el importe. Los pagos concurrentes se evalúan sobre el saldo correspondiente a cada operación.",
        "The service locks the rental before calculating the balance and validating the amount. Concurrent payments are evaluated against the balance at the time of each operation."),
      decision("Tarifa histórica por ejemplar", "Historical rate per copy",
        "El detalle guarda la tarifa diaria aplicada a cada ejemplar. Un cambio posterior de precio deja intacto el importe del alquiler registrado.",
        "Each line item stores the daily rate applied to its copy. Later price changes leave the recorded rental amount intact."),
      decision("Permisos por rol", "Role-based permissions",
        "Spring Security verifica el JWT. ADMIN y EMPLEADO pueden operar alquileres y pagos, y la administración de usuarios queda reservada a ADMIN.",
        "Spring Security verifies the JWT. ADMIN and EMPLEADO can handle rentals and payments. User management is restricted to ADMIN."),
    ],
    evidence: {
      metrics: [{ value: 40, label: l("pruebas de backend aprobadas", "backend tests passed") }],
      note: l("Suite del tag público v1.0.0, ejecutada el 30/11/2026 con H2 y MySQL local. La galería muestra la interfaz Vue de una versión posterior.", "Public v1.0.0 test suite run on November 30, 2026, with H2 and local MySQL. The gallery shows the Vue interface from a later version."),
      links: [
        source(libraryRelease + "/src/main/java/com/hogwarts/library/service/impl/AlquilerServiceImpl.java", "Servicio de alquileres", "Rental service"),
        source(libraryRelease + "/src/main/java/com/hogwarts/library/service/impl/PagoServiceImpl.java", "Servicio de pagos", "Payment service"),
        source("https://github.com/MateoBeccan/hogwarts-library/tree/v1.0.0/src/test/java/com/hogwarts/library", "Suite del backend v1.0.0", "Backend v1.0.0 test suite"),
      ],
    },
    testing: l(["El repositorio incluye pruebas de servicios, autenticación, autorización y migraciones Liquibase."], ["The repository includes service, authentication, authorization, and Liquibase migration tests."]),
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
    description: l("Plataforma donde vecinos reportan incidencias y operadores gestionan su resolución. La API aplica permisos por rol y titularidad y registra el historial de estados.", "A platform where residents report local issues and operators manage their resolution. The API enforces access by role and ownership and records status history."),
    problem: l("Los reportes dispersos entre distintos canales dificultan saber quién debe atender una incidencia y en qué estado se encuentra.", "When reports arrive through different channels, it is difficult to see who is responsible for an issue and where it stands."),
    solution: l("Una API REST conecta el alta de reclamos con la gestión de estados y un feed paginado con filtros por categoría y estado.", "A REST API connects issue submission and status management with a paginated feed filtered by category and status."),
    role: l("Desarrollé la API, la integración JWT y la interfaz en React.", "I built the API, JWT integration, and React interface."),
    architecture: { steps: ["React", "REST API / Spring Security", l("Servicios", "Services"), "JPA / MySQL"], description: l("Los controladores exponen el contrato REST. Los servicios gestionan reclamos y cambios de estado, y JPA persiste los datos en MySQL.", "Controllers expose the REST contract. Services manage reports and status changes, and JPA stores the data in MySQL.") },
    flow: [l("Ciudadano registra el reclamo", "Resident submits a report"), l("La API valida y registra", "API validates and saves"), l("Operador gestiona", "Operator reviews"), l("Se actualiza el estado", "Status is updated"), l("Ciudadano consulta el progreso", "Resident checks progress")],
    features: [{ stage: "implemented", items: l(["Registro y consulta de reclamos por categoría y estado.", "Historial de cambios y gestión de estados por operadores.", "Feed comunitario con comentarios y apoyos."], ["Submission and lookup of reports by category and status.", "Status history and operator-led updates.", "Community feed with comments and reactions."]) }],
    businessRules: l(["El rol CIUDADANO administra sus reclamos. OPERADOR puede consultar los reclamos y actualizar estados. ADMIN cuenta con permisos de administración."], ["The CIUDADANO role manages its own reports. OPERADOR can review reports and update their status. ADMIN has administrative permissions."]),
    technicalDecisions: [
      decision("Autorización por titularidad", "Ownership-based authorization",
        "La API combina el rol del JWT con la titularidad del reclamo en las rutas del vecino. Los permisos sobre un recurso se validan del lado del servidor.",
        "The API checks both the JWT role and issue ownership on resident routes. Resource permissions are enforced on the server."),
      decision("Historial de estados", "Status history",
        "Cada cambio registrado conserva el estado, el autor, la fecha y la observación. El seguimiento recupera el contexto de los cambios anteriores.",
        "Each logged change records the status, author, timestamp, and note. The history provides context for earlier updates."),
      decision("Contrato REST documentado", "Documented REST contract",
        "OpenAPI expone el contrato y el esquema de autenticación Bearer. La documentación permite distinguir las operaciones públicas de las que requieren permisos.",
        "OpenAPI describes the contract and Bearer authentication scheme. Consumers can distinguish public operations from those requiring permissions."),
      decision("Feed paginado y filtrable", "Paginated, filterable feed",
        "La API recibe página, tamaño, categoría y estado. El cliente puede cargar resultados acotados y cambiar filtros desde la misma vista.",
        "The API accepts page, page size, category, and status. The client can load bounded results and change filters from the same view."),
    ],
    evidence: {
      metrics: [
        { value: 47, label: l("operaciones HTTP", "HTTP operations") },
        { value: 32, label: l("rutas documentadas", "documented paths") },
        { value: 3, label: l("roles de usuario", "user roles") },
      ],
      note: l("Conteo del contrato OpenAPI exportado localmente. Roles contrastados con las reglas de acceso del backend.", "Counts from the locally exported OpenAPI contract. Roles checked against the backend access rules."),
      links: [
        source(cityRepository + "/src/main/java/com/backend/cityfix/config/OpenApiConfig.java", "Configuración OpenAPI", "OpenAPI configuration"),
        source(cityRepository + "/src/main/java/com/backend/cityfix/controller/ClaimController.java", "API de reclamos", "Issue API"),
      ],
      image: {
        src: "/methodology/documentation.webp",
        alt: l("Swagger UI de CityFix con autorización Bearer y operaciones de autenticación.", "CityFix Swagger UI showing Bearer authorization and authentication operations."),
        caption: l("Captura de Swagger UI con el backend ejecutándose en local.", "Swagger UI screenshot from a local backend run."),
      },
    },
    screenshots: [
      {
        src: "/projects/cityfix/home.png",
        size: { width: 1917, height: 907 },
        title: l("Inicio de CityFix", "CityFix homepage"),
        alt: l("Página de inicio con accesos al panel y a los reclamos públicos.", "Homepage with links to the dashboard and public reports."),
        caption: l("La portada explica cómo registrar un reclamo y seguir su resolución.", "The homepage explains how to submit a report and track its resolution."),
      },
      {
        src: "/projects/cityfix/dashboard-ciudadano.png",
        size: { width: 1896, height: 902 },
        title: l("Panel ciudadano", "Resident dashboard"),
        alt: l("Panel ciudadano sin reclamos, con contadores por estado y un botón para crear uno nuevo.", "Empty resident dashboard with status counts and a button to submit a new report."),
        caption: l("El vecino puede iniciar un reclamo y consultar su actividad reciente desde el panel.", "Residents can start a report and review recent activity from the dashboard."),
      },
      {
        src: "/projects/cityfix/reclamo.png",
        size: { width: 1901, height: 905 },
        title: l("Mis reclamos", "My reports"),
        alt: l("Listado personal con filtros por estado y un reclamo pendiente sobre una vereda rota.", "Personal report list with status filters and a pending report about a damaged sidewalk."),
        caption: l("El vecino puede filtrar sus reclamos y consultar el estado de cada uno.", "Residents can filter their reports and check the status of each one."),
      },
      {
        src: "/projects/cityfix/feed.png",
        size: { width: 1900, height: 906 },
        title: l("Reclamos públicos", "Public reports"),
        alt: l("Feed con filtros por estado y categoría, y un reclamo resuelto con foto y comentarios.", "Feed with status and category filters and a resolved report with a photo and comments."),
        caption: l("La comunidad puede consultar reclamos públicos, dejar comentarios y apoyar reportes.", "The community can browse public reports, leave comments, and support reports."),
      },
      {
        src: "/projects/cityfix/dashboard.png",
        size: { width: 1917, height: 902 },
        title: l("Panel de administración", "Admin dashboard"),
        alt: l("Panel con métricas y accesos de gestión para reclamos, usuarios, categorías y estados.", "Dashboard with metrics and management links for reports, users, categories, and statuses."),
        caption: l("El personal de administración puede gestionar los reclamos, los accesos y los catálogos desde un mismo lugar.", "Administrators can manage reports, access, and catalogs from one place."),
      },
    ],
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
    description: l("Proyecto colaborativo de CoderCup AI que compara un CV con una vacante. El análisis contrasta la evidencia del CV y usa reglas explícitas para explicar el puntaje.", "A collaborative CoderCup AI project that compares a résumé with a job posting. The analysis checks the supporting evidence and uses explicit rules to explain the score."),
    problem: l("Comparar CV y oferta requiere distinguir requisitos críticos, experiencia demostrable y brechas que pueden pasar inadvertidas.", "Comparing a résumé with a job posting involves spotting critical requirements, supporting evidence, and gaps that can be easy to miss."),
    solution: l("La persona carga su CV e ingresa la oferta como texto o imagen. La aplicación organiza requisitos, evidencias y brechas en una vista de compatibilidad con recomendaciones.", "Candidates upload a résumé and provide the job description as text or an image. The application organizes requirements, evidence, and gaps into a compatibility report with practical recommendations."),
    role: l("El equipo construyó la aplicación. Mi aporte al backend abarcó la validación de evidencia, la explicación de resultados, la calibración de requisitos críticos y las pruebas de evaluación.", "The team built the application. My backend contributions covered evidence validation, result explanations, scoring calibration for critical requirements, and evaluation tests."),
    architecture: { steps: ["React / Vite", "Spring Boot REST API", "Google Gemini", l("Validación y puntuación", "Validation and scoring")], description: l("Spring Boot procesa el PDF y orquesta el análisis con Gemini. La API valida la respuesta estructurada y calcula la compatibilidad mediante reglas explícitas antes de devolver el resultado a React.", "Spring Boot processes the PDF and orchestrates analysis with Gemini. The API validates the structured response and applies explicit scoring rules before returning the result to React.") },
    flow: [l("Carga de CV", "Upload résumé"), l("Ingreso de oferta", "Enter job posting"), l("Extracción y comparación", "Extract and compare"), l("Revisión de compatibilidad", "Review compatibility"), l("Fortalezas, brechas y recomendaciones", "Strengths, gaps, and recommendations")],
    features: [{ stage: "implemented", items: l(["Carga de CV en PDF y de la oferta como texto o imagen.", "Resumen de compatibilidad, requisitos y recomendaciones de postulación."], ["PDF résumé upload and job description input as text or image.", "Compatibility summary, requirements breakdown, and application recommendations."]) }],
    businessRules: l(
      ["Los requisitos críticos parciales o faltantes pueden limitar el puntaje final."],
      ["Partially met or missing critical requirements can cap the final score."],
    ),
    technicalDecisions: [
      decision("Validación antes de analizar", "Validation before analysis",
        "El backend verifica el archivo y extrae el texto del PDF. La oferta puede llegar como texto o imagen, con validaciones específicas para cada entrada.",
        "The backend validates the file and extracts text from the PDF. A job posting can be submitted as text or an image, with dedicated checks for each input."),
      decision("Evidencia contrastada", "Evidence checked against inputs",
        "El backend contrasta la salida estructurada de Gemini con las entradas y degrada coincidencias que carecen de respaldo suficiente.",
        "The backend checks Gemini's structured output against the inputs and downgrades matches with insufficient evidence."),
      decision("Puntuación determinista", "Deterministic scoring",
        "Java calcula el puntaje sobre los requisitos validados y aplica topes para requisitos críticos. La misma entrada validada produce el mismo cálculo.",
        "Java calculates the score from validated requirements and applies caps for critical ones. The same validated input produces the same calculation."),
      decision("Evaluación repetible", "Repeatable evaluation",
        "Los fixtures y las regresiones prueban combinaciones de evidencia, experiencia y criticidad para comparar cambios de lógica bajo entradas controladas.",
        "Fixtures and regression tests cover combinations of evidence, experience, and criticality so scoring changes can be compared under controlled inputs."),
    ],
    evidence: {
      metrics: [{ value: 30, label: l("escenarios de evaluación", "evaluation scenarios") }],
      note: l("Escenarios con fixtures para validar el comportamiento del análisis y la puntuación.", "Fixture-based scenarios for checking analysis and scoring behavior."),
      links: [
        source(jobRevision + "/src/test/java/com/codercup/jobmatchai/evaluation/GoldenEvaluationSuiteTest.java", "Suite de evaluación", "Evaluation suite"),
        source(jobRevision + "/src/main/java/com/codercup/jobmatchai/service/AnalysisEvidenceValidator.java", "Validación de evidencias", "Evidence validator"),
        source(jobRevision + "/src/main/java/com/codercup/jobmatchai/scoring/MatchScoreCalculator.java", "Cálculo del puntaje", "Score calculation"),
      ],
    },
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
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
