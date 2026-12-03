# Auditoría técnica de los casos de estudio del portfolio

**Fecha de revisión** 30 de noviembre de 2026  
**Objetivo editorial** Darle a un entrevistador una regla de negocio concreta, la decisión de ingeniería que la sostiene y una evidencia que pueda revisar.

## Prioridad de implementación

| Prioridad | Caso | Cambio con mayor valor |
| --- | --- | --- |
| 1 | Hogwarts Library | Mostrar cómo el backend protege la disponibilidad de un ejemplar y el saldo de un alquiler ante escrituras concurrentes. Usar la versión pública como referencia. |
| 1 | Concesionaria | Llevar la confirmación idempotente y el control de inventario al primer plano. Validar la prueba de arquitectura antes de destacar resultados de la suite. |
| 1 | JobMatch AI | Mostrar un requisito crítico, la evidencia que lo respalda y su efecto sobre el puntaje. Distinguir la evaluación con fixtures de la integración con Gemini. |
| 2 | CityFix | Combinar una matriz breve de permisos con una muestra del contrato OpenAPI y una captura del historial. |
| 2 | ConectaRos | Explicar permisos en la base, alta idempotente y alcance comprobado del prototipo. |
| 1–2 | Mira que te lavo | Si incorporás la evolución Spring, mostrar cobro atómico y reintento idempotente. Si conservás el caso histórico, acreditar las reglas GeneXus con una fuente de esa versión. |

## Alcance y criterio de verificación

- Revisé las seis fichas de [`src/data/projects.ts`](src/data/projects.ts), las capturas del portfolio y las copias originales disponibles en las carpetas hermanas. Los repositorios públicos se comprobaron con metadatos GitHub y lecturas de archivos concretos. La sección de enlaces indica las ramas consultadas.
- **Implementado** identifica código, contrato o interfaz observada e indica su versión. **Planificado** identifica diseño explícito, evolución documentada o trabajo pendiente. **Resultado comprobado** indica el alcance de un artefacto, una ejecución o una observación directa. Los XML de Maven son registros históricos y pueden mezclar corridas parciales. En ConectaRos se repitieron frontend y SQL en entornos locales. Los informes de ejecución que identifican su suite se presentan con ese contexto.
- Las métricas de estructura distinguen operaciones HTTP, entidades persistentes y migraciones. Una captura acredita una pantalla. La ejecución de pruebas en un entorno local acredita el comportamiento cubierto por sus casos. La apertura de una demo acredita la vista inspeccionada.
- No se verificaron fechas de inicio y fin aptas para calcular horas de desarrollo ni indicadores de producción. El evento de ConectaRos ubica el prototipo en el tiempo. Los logros redactados se refieren a capacidades técnicas observables. Las fuentes locales se identifican por carpeta y archivo, sin adjuntar bases, registros privados ni configuraciones. Los esquemas, JDL y migraciones se consignan como fuentes para diagramas. La auditoría no generó ni publicó diagramas o capturas adicionales.

## 1. Mira que te lavo

### Diagnóstico y alcance

- **Problema.** Atención y administración necesitan seguir el saldo de un pedido o una compra y relacionar cobros y pagos registrados con los movimientos y el arqueo de caja.
- **Versión mostrada en el portfolio.** La ficha y siete capturas documentan la interfaz GeneXus de pedidos, cobros, caja, reportes y acceso al historial de compras. La copia local `Lavanderia` contiene archivos de base GeneXus y un esqueleto Java. `Lavanderia Project` no ofreció archivos legibles para verificar las reglas. Las Transactions, Business Components, Procedures, `Commit` y `Rollback` de la versión GeneXus se describen en la ficha. Quedaron sin corroborar en una fuente primaria de esa versión.
- **Evolución implementada verificable.** El repositorio público `MateoBeccan/Lavanderia`, `main` en `452cdf2`, implementa el mismo dominio con Spring Boot, PostgreSQL y React. Agrupa autenticación, caja, clientes, pedidos, cobros, compras, proveedores y reportes por módulo. Los controladores exponen DTO, los servicios coordinan validación y persistencia, y PostgreSQL sostiene las restricciones. El modelo vincula pedido con cobro y compra con pago a proveedor, y cada operación financiera con su movimiento. JWT y roles `ADMINISTRADOR` y `EMPLEADO` delimitan las acciones, incluido el cierre administrativo. El README describe la API y errores de los flujos inspeccionados. [Repositorio público](https://github.com/MateoBeccan/Lavanderia), [README del commit inspeccionado](https://github.com/MateoBeccan/Lavanderia/blob/452cdf26eff374c2deb9a7e693a5d988568de468/README.md).
- **Planificado y pendiente.** El repositorio incluye facturación simulada y un diagnóstico separado para homologación ARCA. El informe documenta verificaciones locales y deja la conexión real condicionada a autorización y configuración del titular. No se verificaron homologación efectiva, facturación real, Swagger público ni una demo anónima. [Alcance y verificación de facturación](https://github.com/MateoBeccan/Lavanderia/blob/452cdf26eff374c2deb9a7e693a5d988568de468/docs/etapa-7.8-homologacion-arca.md).

### Decisiones técnicas para explicar

| Problema | Solución en la versión Spring | Beneficio |
| --- | --- | --- |
| Registrar el pago y su movimiento por separado puede dejar saldos inconsistentes | Los servicios coordinan caja, pedido o compra y movimiento en una transacción. Cobros y pagos bloquean primero la caja y después su documento. | Mantiene el vínculo financiero y protege el saldo comprobado frente a escrituras concurrentes en esos flujos. |
| Un reintento tras perder la respuesta puede duplicar un movimiento | V032 persiste la solicitud exitosa por cuenta y clave. Un bloqueo asesor transaccional arbitra reintentos y la respuesta almacenada se recupera para la misma operación e intención. | Permite reconciliar el resultado aunque cambie el estado de la operación original. El contrato admite un modo que exige la clave. |
| El arqueo requiere separar el efectivo físico del saldo general | Caja exige una jornada abierta para operar y valida el efectivo disponible en egresos en efectivo. El cierre bloquea la jornada por ID, registra el conteo y exige autoridad administrativa. | Evita cerrar dos veces la misma jornada y permite explicar diferencias de efectivo. |
| Emitir un documento fiscal simulado debe preservar el historial financiero | Pedido y facturación comparten el bloqueo del pedido. El esquema conserva la instantánea fiscal y la suite compara registros financieros antes y después de la emisión simulada. | Protege la consistencia del documento y mantiene comprobable la independencia respecto de caja. |

Fuentes de las decisiones. [Contrato y pruebas históricas de idempotencia](https://github.com/MateoBeccan/Lavanderia/blob/452cdf26eff374c2deb9a7e693a5d988568de468/docs/idempotencia-financiera.md), [servicio de cobros](https://github.com/MateoBeccan/Lavanderia/blob/452cdf26eff374c2deb9a7e693a5d988568de468/src/main/java/com/miraquetelavo/lavanderia/cobro/service/impl/CobroServiceImpl.java), [verificación de la facturación simulada](https://github.com/MateoBeccan/Lavanderia/blob/452cdf26eff374c2deb9a7e693a5d988568de468/docs/etapa-7.8-homologacion-arca.md).

### Métricas verificadas

| Resultado | Fuente | Método |
| --- | --- | --- |
| 5 operaciones POST con contrato de idempotencia | `docs/idempotencia-financiera.md`, repositorio público | Conteo de las operaciones de apertura, ingreso y egreso manual, cobro y pago a proveedor en el documento. El cierre por PATCH tiene su propia guarda y queda fuera de la cifra. |
| 536 casos de backend aprobados según el informe de regresión del 25/11/2026 | `docs/etapa-7.8-homologacion-arca.md`, sección de verificación local | Lectura de la corrida reportada e inspección del árbol de pruebas del mismo repositorio. La auditoría no reprodujo esa ejecución ni encontró un artefacto de CI vinculado. |
| 55 clases de prueba Java versionadas, 16 de ellas con sufijo `PostgresqlTest` | Árbol de Git de `452cdf2` | Conteo de archivos `*Test.java` bajo `src/test/java` y del subconjunto por sufijo. Mide inventario de código, con alcance diferente al de casos ejecutados. |

### Propuesta para la ficha

> Sistema de gestión de lavandería que vincula cada cobro o pago con un movimiento de caja. La evolución en Spring Boot y PostgreSQL registra ambos en una transacción y permite recuperar el resultado si se repite el envío con la misma clave.

Reducir la lista de módulos y las conclusiones genéricas sobre aprendizaje. Conservar una captura GeneXus identificada como versión original y usar datos ficticios o anonimizarla. La captura de cobros ya incluida en el portfolio muestra nombres y números con formato de DNI. No se pudo confirmar que sean ficticios. Si incorporás la evolución pública, sumar una captura actual del cobro y un diagrama de secuencia con datos ficticios que muestre saldo, movimiento y reintento. Elegir entre una reseña histórica breve de GeneXus o una ficha que presente la evolución como elemento central. Usar la cifra 536 únicamente con la fecha y la referencia al informe. **Prioridad 1 si incorporás la evolución pública, prioridad 2 si conservás la ficha histórica.** [Capturas GeneXus del portfolio](public/projects/lavanderia), [código público de la evolución](https://github.com/MateoBeccan/Lavanderia).

## 2. Sistema de Gestión de Concesionaria

### Diagnóstico y alcance

- **Problema.** Una misma unidad no debería comprometerse dos veces. Además, el equipo comercial necesita calcular el saldo cuando intervienen señas, monedas distintas y vehículos usados.
- **Solución implementada.** El asistente Vue consume la API de un monolito Spring Boot/JHipster. El dominio separa catálogo, unidad de inventario, reserva, venta y pago. Los servicios coordinan estados y saldos. JPA/MySQL persiste el modelo y Liquibase versiona el esquema. La copia local corresponde a `deploy/render-aiven-demo`, HEAD `ab22628`. La rama pública predeterminada es `master`. También se leyó la guía de despliegue de la rama de demo.
- **Reglas observadas.** Reserva con seña mínima configurable del 10 % y vencimiento por defecto de 30 días. Un pago convertido se valida contra el saldo y el cierre exige saldo cero. Spring Security aplica autenticación y reserva determinadas escrituras para la autoridad administrativa. El flujo de cierre valida la clave idempotente y el cuerpo de la solicitud.
- **Resultado comprobado y pendientes.** Se observaron el modelo, los servicios y artefactos de pruebas. La entrega se presenta en desarrollo. La guía de demo usa un dominio de ejemplo. Quedaron pendientes la validación de una instancia pública, la publicación de un contrato navegable, la comprobación de concurrencia en el entorno desplegado y la asociación de los artefactos históricos a un mismo commit.

### Decisiones técnicas para explicar

| Problema | Solución en código | Beneficio |
| --- | --- | --- |
| La disponibilidad cambia sin modificar el catálogo | Inventario representa la unidad comercial. Reservas, venta e historial registran sus cambios. `ReservaScheduler` delega el vencimiento a un servicio. | Conserva la identidad del vehículo y hace revisable el ciclo de la unidad. |
| Dos escrituras pueden competir por una unidad o por el saldo | Servicios transaccionales con consultas pesimistas en repositorios de inventario, venta y reserva en caminos de modificación. | Reduce carreras sobre filas compartidas. La garantía depende de que las rutas utilicen las consultas de bloqueo dentro de su transacción. |
| Un reintento puede duplicar una confirmación | `VentaConfirmacionServiceImpl` reclama una operación por usuario, tipo y clave, compara el hash de la solicitud y reutiliza la respuesta guardada. | Permite reintentar la confirmación y detecta la reutilización de la misma clave con otro pedido. |
| Los pagos tienen monedas y valores de origen diferentes | Los servicios conservan el importe de origen y calculan cuánto se aplica a la venta. El monto convertido se compara con el saldo antes de guardar. | Facilita explicar la conversión y evita aplicar un importe superior al pendiente en ese camino. |

### Métricas verificadas

| Resultado | Fuente | Método |
| --- | --- | --- |
| 41 clases de entidades JPA confirmadas | Git de `concesionaria`, rama `deploy/render-aiven-demo`, commit `ab22628` | Conteo exacto de declaraciones `@Entity` el 30/11/2026. La cifra preliminar de 45 incluía `@EntityGraph` y `@EntityListeners`. |
| Surefire registra 308 casos y 1 falla. Failsafe registra 31 casos, todos aprobados | `concesionaria/target/{surefire-reports,failsafe-reports}/TEST-*.xml`, 28/09/2026 | Suma por directorio de `tests`, `failures`, `errors` y `skipped`. Sin errores ni omitidos en los XML leídos. La falla corresponde a `TechnicalStructureTest.respectsTechnicalArchitectureLayers`. Los conjuntos quedan como registros separados. |
| 35,86 % de líneas cubiertas en el reporte histórico de JaCoCo | `concesionaria/target/site/jacoco/jacoco.xml`, 28/09/2026 | Contador global `LINE`, 6.714 cubiertas de 18.724. Reporta el alcance instrumentado ese día. |

### Evidencia y propuesta para la ficha

> Sistema comercial que coordina disponibilidad de vehículos, reservas y pagos. El backend aplica la conversión al saldo y registra la confirmación con una clave idempotente para que un reintento pueda recuperar el mismo resultado.

Usar el asistente actual como contexto y dejar una imagen del registro de pagos junto a la confirmación de reserva. Complementar con un diagrama de estados de inventario y una llamada de confirmación con datos ficticios. Reemplazar la lista extensa de tecnologías y el aprendizaje genérico por las decisiones de bloqueo, idempotencia y conversión. Aprovechar el JDL como modelo de referencia. Springdoc está presente y el acceso a `/v3/api-docs/**` exige autoridad administrativa en la configuración inspeccionada. Los porcentajes históricos sirven para revisión interna hasta reproducir la suite identificando rama y commit. **Prioridad 1.** [JDL público](https://github.com/MateoBeccan/concesionaria/blob/master/concesionaria.jdl), [guía de demo](https://github.com/MateoBeccan/concesionaria/blob/deploy/render-aiven-demo/docs/demo-deploy.md), [capturas del asistente](public/projects/concesionaria).

## 3. Hogwarts Library

### Diagnóstico y alcance

- **Problema.** Una obra puede tener varias copias con distinta disponibilidad. El personal debe prestar la copia concreta, devolverla al inventario y conservar el saldo y la tarifa histórica.
- **Solución implementada.** API Spring Boot con DTO validados, servicios transaccionales y persistencia JPA/MySQL. El modelo separa libro, ejemplar, alquiler, detalle y pago. Cada detalle conserva la tarifa aplicada. El alquiler rechaza ejemplares repetidos o indisponibles y opera con límites configurables. Los pagos positivos respetan el saldo. Un alquiler finalizado todavía puede cobrar saldo y uno cancelado rechaza pagos. El producto mostrado en el portfolio incluye interfaz Vue. El README público de `main` describe la base estable del backend y documenta pruebas de esa versión.
- **Evolución local.** Se inspeccionó `feature/v2.3-interactive-sandbox`, HEAD `0900225`, y su árbol de trabajo. Contiene bases del modelo por ámbito y servicios con consultas que incorporan explícitamente el ámbito. Los informes distinguen demo de lectura, base de aislamiento y sandbox interactivo. Admisión pública, ciclo de vida de sesiones, purga y acceso de escritura de visitantes quedan planificados o sin corroboración pública. El archivo V2.3.2 devolvió 404 al consultarlo en esa rama remota.
- **Resultado comprobado y pendientes.** Hay evidencia local de pruebas de locks, migraciones y aislamiento. El informe de preparación registra comprobaciones de compatibilidad y deja un smoke test de Render pendiente. No se verificaron una URL pública de demo, una publicación de Swagger/OpenAPI, capacidad, latencia ni concurrencia en TiDB bajo carga representativa.

### Decisiones técnicas para explicar

| Problema | Solución en código | Beneficio |
| --- | --- | --- |
| Una obra puede tener más de una copia y la tarifa puede cambiar | Libro y ejemplar son entidades separadas. El detalle del alquiler enlaza la copia y guarda la tarifa aplicada. | Mantiene disponibilidad individual y preserva el importe histórico. |
| Dos operadores pueden alquilar la misma copia o consumir el mismo saldo | `AlquilerServiceImpl` bloquea ejemplares al crear y restaurar disponibilidad. `PagoServiceImpl` bloquea el alquiler antes de validar y registrar el pago. | Protege las decisiones sobre disponibilidad y saldo dentro de la transacción. |
| Atención y administración requieren distintos permisos | Spring Security usa JWT y BCrypt para cuentas internas y asigna permisos a `ADMIN` y `EMPLEADO`. La evolución local incluye un perfil de demo de solo lectura. | Restringe acciones administrativas y acota el acceso de la demo descrita. |
| Una demo interactiva necesita separar datos de distintas sesiones | La rama local agrega ámbito explícito en repositorios y restricciones de persistencia. Liquibase conserva el historial de migración y las pruebas A/B MySQL ejercen la separación. | Permite evaluar aislamiento de persistencia antes de abrir escrituras de visitantes. |

### Métricas verificadas

| Resultado | Fuente | Método |
| --- | --- | --- |
| 2 roles operativos, `ADMIN` y `EMPLEADO` | README público y configuración de seguridad local | Contraste de roles y permisos sobre operaciones cotidianas y administración. El perfil DEMO local se considera aparte. |
| 45 pruebas, 0 fallos y 0 errores informados para la base pública | README de `main`, sección de pruebas | Lectura del resumen Maven incluido por el proyecto. Cifra histórica de la versión base, sin artefacto de corrida adjunto. |
| 98 pruebas, 0 fallos, 0 errores y 0 omitidas en la ejecución V2.3.2 informada | `hogwarts-library/V2.3.2_SCOPE_ISOLATION_REPORT.md`, sección de pruebas | Lectura de la ejecución identificada por el informe. Los XML locales corroboran componentes como `ScopedBusinessMysqlTest` con 12 pruebas aprobadas. La carpeta contiene además XML de diferentes fechas y paquetes. Mantener las 98 ligadas al informe de esa rama local. |

### Evidencia y propuesta para la ficha

> Aplicación de alquiler bibliotecario que sigue el ejemplar físico y conserva el precio aplicado. El backend bloquea los registros relevantes al prestar ejemplares y al recibir pagos parciales para proteger disponibilidad y saldo.

Mostrar la selección de ejemplares o la confirmación de alquiler, seguida de un esquema corto del lock y un diagrama libro–ejemplar–detalle–pago. Sustituir explicaciones repetidas del modelo por un ejemplo de dos operaciones sobre el mismo ejemplar. El README público sirve para la arquitectura base y la documentación local de endpoints para preparar una muestra saneada. Para el relato principal, usar el núcleo de alquiler y pagos. Reservar el aislamiento por ámbito para una nota de evolución si se publica evidencia correspondiente. **Prioridad 1.** [Repositorio y README público](https://github.com/MateoBeccan/hogwarts-library), [capturas del alquiler](public/projects/hogwarts).


## 4. CityFix

### Diagnóstico y alcance

- **Problema.** Un reclamo urbano llega por distintos canales, con poca visibilidad sobre su estado y quién lo atiende. La solución une registro, seguimiento operativo y participación comunitaria.
- **Implementado.** React consume una API Spring Boot con controladores, DTO, servicios y repositorios JPA/MySQL. Un vecino puede gestionar sus reclamos, un operador trabaja sobre estados y un administrador gestiona recursos administrativos. Hay feed público con filtros, apoyos y comentarios, historial asociado al reclamo y notificaciones. El alta valida la entrada y la categoría y crea en estado Pendiente. El cambio de estado registra autor, fecha, nuevo estado y observación según el flujo.
- **Resultado comprobado.** En la copia local hay un contrato OpenAPI 3.1 generado y pruebas MockMvc sobre documentación pública y controles en rutas de negocio. La configuración OpenAPI también existe en la rama pública `master`. El JSON local tiene su propia fecha y alcance.
- **Planificado y pendiente.** No se identificó una hoja de ruta suficiente para atribuir evolución futura. En el servicio revisado, el estado y su historial se guardan mediante llamadas separadas y el método de cambio de estado carece de un límite transaccional explícito. Quedaron sin demostrar atomicidad, coordinación ante escrituras paralelas, cobertura, integración municipal y una URL pública de la aplicación o de Swagger.

### Decisiones técnicas para explicar

| Problema | Solución en código | Beneficio |
| --- | --- | --- |
| El rol de vecino por sí solo no determina qué reclamo puede modificar | JWT y `@PreAuthorize` combinan rol y verificación de titularidad en las rutas correspondientes. | La API protege el recurso según la identidad del solicitante. |
| El estado actual pierde el contexto de cambios previos | `ClaimHistory` guarda cada cambio con su autor, fecha y observación. El detalle y el historial tienen controles propios. | Explica la evolución del reclamo sin depender del valor actual. |
| La UI y el API deben acordar operaciones, cuerpos y errores | Springdoc describe operaciones y seguridad Bearer. `CityfixApplicationTests` verifica el acceso público a la documentación y el acceso restringido a operaciones. | Hace verificable el contrato y permite documentar ejemplos de integración. |
| El seguimiento propio tiene necesidades distintas al feed comunitario | La API ofrece vista de reclamos propios y un feed público paginado. Los apoyos y comentarios se vinculan al reclamo. | Permite consultar la actividad pública con filtros, mientras la gestión se rige por permisos. |

### Métricas verificadas

| Resultado | Fuente | Método |
| --- | --- | --- |
| 3 roles, `CIUDADANO`, `OPERADOR` y `ADMIN` | `SecurityConfig`, `ClaimController` y README | Lectura de reglas por rol y de los casos donde se exige titularidad. |
| 47 operaciones HTTP en 32 rutas documentadas | `cityfix/target/cityfix-openapi-preview.json`, 30/11/2026 | Parseo del mapa `paths` de OpenAPI 3.1, contando pares método y ruta. El resultado mide el contrato exportado. |
| 3 pruebas aprobadas en el reporte local | `cityfix/target/surefire-reports/TEST-com.backend.cityfix.CityfixApplicationTests.xml`, 30/11/2026 | Lectura de XML y contraste de los tres métodos. Cubren carga de contexto, contrato Swagger y controles de JWT y rol seleccionados. Sin fallos, errores ni omitidas. |

### Evidencia y propuesta para la ficha

> Plataforma de reclamos urbanos con seguimiento del estado. La API controla quién puede gestionar cada reclamo y conserva quién cambió su estado, cuándo y con qué observación.

Conservar el flujo existente y reemplazar “Swagger permite evolucionar por separado” por una muestra del contrato de actualización de estado. Una tabla mínima con vecino propietario, operador y administrador hace visible la autorización. Hay capturas locales en `cityfix/output/playwright/` de portada y reclamos. Para la ficha, priorizar una imagen de detalle con historial y datos ficticios. El esquema SQL y la configuración de Swagger sirven para preparar un modelo y un extracto OpenAPI. **Prioridad 2.** [Repositorio y documentación](https://github.com/MateoBeccan/cityfix), [configuración OpenAPI pública](https://github.com/MateoBeccan/cityfix/blob/master/src/main/java/com/backend/cityfix/config/OpenApiConfig.java).

## 5. JobMatch AI

### Diagnóstico y alcance

- **Problema.** La persona que prepara una postulación necesita distinguir requisitos críticos, evidencia explícita del CV y brechas que requieren atención.
- **Implementado en la copia local.** React y Spring Boot con carga multipart, extracción de PDF mediante PDFBox, interpretación estructurada con Gemini, validación de evidencia, normalización de habilidades y cálculo en Java. Los DTO separan la salida para interfaz del modelo de evaluación. El código incluye búsqueda con Jobicy y caché con TTL, funciones de exploración profesional y una ruta de historial explícito con H2/JPA. En el flujo habitual documentado, el historial de la interfaz se guarda localmente. La configuración protege o deshabilita el acceso al historial del servidor según el perfil y aplica límites de solicitudes a las rutas seleccionadas.
- **Resultado comprobado.** El 30/11 abrió la [demo en Vercel](https://jobmatch-ai-ten.vercel.app/) y se navegó al formulario de evaluación. Se observaron los controles de PDF y oferta como texto o imagen. La prueba en navegador terminó antes de enviar un análisis. Hay capturas del resultado en el portfolio. La suite local aporta evidencia sobre reglas, casos sintéticos y clientes simulados.
- **Planificado y pendiente.** El README local propone ampliar fuentes de oportunidades, exploración profesional y regresiones. Quedaron sin confirmar un análisis desplegado de punta a punta con Gemini, estado de Jobicy en la demo, cobertura, resultados actuales de CI para el HEAD inspeccionado, calidad fuera de fixtures y correspondencia exacta entre el README público y las extensiones locales. No se encontró Swagger/OpenAPI publicado.

### Decisiones técnicas para explicar

| Problema | Solución en código | Beneficio |
| --- | --- | --- |
| Una salida de IA puede afirmar experiencia sin respaldo suficiente | `AnalysisEvidenceValidator` revisa la evidencia contra las entradas y condiciona el resultado validado. La normalización unifica variantes de habilidades. | Disminuye el riesgo de presentar una inferencia como evidencia explícita. |
| Un puntaje alto puede esconder un requisito excluyente | `MatchScoreCalculator` calcula en Java sobre requisitos validados, con ponderaciones y topes ante requisitos críticos parciales o faltantes. | Permite reproducir el cálculo con la misma entrada validada y explicar por qué se limita el puntaje. |
| Los archivos y la dependencia externa pueden fallar | `AnalysisService` valida tipo, tamaño y contenido antes de invocar Gemini. El manejo de errores distingue problemas de entrada y de proveedor. Se aplican límites de solicitudes en el backend. | Delimita el contrato y facilita diagnosticar fallos sin atribuirlos a la evaluación del candidato. |
| Cambiar pesos o reglas puede alterar perfiles que ya funcionaban | Fixtures de evaluación, regresiones y calibración prueban escenarios de habilidades, experiencia y requisitos críticos. | Permite revisar cambios de lógica bajo condiciones repetibles. |

### Métricas verificadas

| Resultado | Fuente | Método |
| --- | --- | --- |
| 30 casos de evaluación con fixtures. El XML de esa clase registra 33 pruebas aprobadas | `GoldenCaseFixtures.java`, `GoldenEvaluationSuiteTest.java` y XML homónimo en `jobmatch-ai/target/surefire-reports/` | Lectura del conteo exigido por la suite y del XML de Surefire. Los 33 incluyen verificaciones adicionales y están comprendidos en el total histórico siguiente. |
| 430 casos sin fallos, errores ni omitidos en los XML de backend consultados | `jobmatch-ai/target/surefire-reports/TEST-*.xml`, archivos del 13 al 23/08/2026 | Suma de atributos en los 33 XML existentes. Registro acumulado del directorio, sin atribución a una única corrida. |
| 8 operaciones de aplicación declaradas en los controladores | `jobmatch-ai/src/main/java/…/controller` y tabla API del README local | Conteo de métodos anotados con HTTP. Incluye historial, análisis, mercado y búsqueda. Excluye health de Actuator y no presupone acceso público a las ocho. |

### Evidencia y propuesta para la ficha

> Herramienta de apoyo a la postulación que compara un CV con una vacante. Gemini estructura los requisitos y el backend verifica su respaldo en el CV y calcula un puntaje que explica el peso de los requisitos críticos.

Mantener una captura de resultado y añadir un ejemplo ficticio por requisito con su nivel de cumplimiento, evidencia y efecto en el cálculo. Atribuir a Mateo el trabajo reportado en validación, explicación, calibración y evaluación, y al equipo la aplicación completa. Mostrar los 30 escenarios de evaluación como prueba representativa y reservar el total histórico para el informe. Para hablar de operación en vivo, comprobar primero el recorrido con un CV ficticio. **Prioridad 1.** [Repositorio y README](https://github.com/MateoBeccan/jobmatch-ai), [demo](https://jobmatch-ai-ten.vercel.app/), [capturas del resultado](public/projects/jobmatch-ai).

## 6. ConectaRos

### Diagnóstico y alcance

- **Problema.** Los vecinos necesitan publicar incidencias barriales y seguir sus propios reportes desde un listado comunitario. La visión del hackathon también incluye incentivos y comercios.
- **Implementado.** React lee reclamos publicados y categorías vía Supabase. El formulario autenticado carga un reclamo con foto opcional y muestra el historial propio. PostgreSQL distingue moderación y gestión, aplica RLS y usa una RPC para el alta. La migración 007 crea reclamos aprobados para publicación con gestión en estado publicado, que la UI muestra como pendiente de gestión. Los pendientes históricos conservan su visibilidad anterior. El almacenamiento de evidencia tiene políticas específicas y el flujo contempla fallos parciales de subida y asociación.
- **Planificado o con soporte parcial.** El esquema y las funciones SQL incluyen soporte para aportes, comercios, puntos y canjes. Los recorridos de incentivos, comercios y participación comunitaria descritos como visión quedan fuera del flujo de usuario actual. La documentación deja pendiente probar alta y Storage HTTP contra Supabase con el contrato 007. No se verificó una URL pública ni una intervención municipal automática.
- **Resultado comprobado.** Se ejecutó el runner local de SQL en PGlite con éxito y pasaron las 57 pruebas de frontend en una copia temporal con los mismos fuentes y dependencias. La copia permitió que Vite escribiera sus archivos transitorios y se eliminó después de la prueba. El README registra una lectura remota histórica del listado de ejemplo y un intento posterior con error de red. Esos antecedentes corresponden a pruebas de lectura previas al contrato actual.

### Decisiones técnicas para explicar

| Problema | Solución en código | Beneficio |
| --- | --- | --- |
| Un mismo listado tiene lecturas públicas y registros que requieren identidad | Supabase Auth y RLS autorizan consultas según autoría y moderación. Las RPC validan el usuario en servidor y la creación directa queda revocada en 007. | La base aplica el permiso incluso cuando el cliente omite sus filtros de interfaz. |
| Una respuesta perdida puede provocar que se reenvíe el alta | `submit_demo_claim` vincula la clave de reintento con el autor y conserva el resultado de un envío equivalente. | Mantiene una sola operación lógica ante reintentos admitidos. |
| El archivo y su asociación atraviesan operaciones diferentes | Storage tiene políticas de lectura y escritura. `attach_own_claim_photo` comprueba autoría y estado, y permite reintentar la misma asociación. | Acota el acceso a evidencia y permite recuperar parte del flujo tras un fallo. |
| Publicar una incidencia y resolverla son etapas diferentes | La migración 007 separa el estado de publicación de la gestión y conserva la moderación histórica. | Permite aparecer en el listado sin indicar que existe una intervención oficial o una resolución. |

### Métricas verificadas

| Resultado | Fuente | Método |
| --- | --- | --- |
| 7 migraciones y 5 suites SQL aprobadas en la auditoría | `conectaros/scripts/run-sql-tests.mjs`, `supabase/migrations/` y `supabase/tests/` | Ejecución local de `node scripts/run-sql-tests.mjs` con PGlite. El runner informó `PASS` por migración y suite, además de controles sobre el seed y el script opcional. |
| 57 de 57 pruebas de frontend aprobadas en la auditoría | `scripts/tests/*.test.mjs` y salida del runner Node | Ejecución del mismo comando de `npm test` en una copia temporal. 57 aprobadas, 0 fallos y 0 omitidas. Incluye pruebas con mocks y JSDOM. |
| 19 tablas propias en el esquema inicial, 15 públicas y 4 privadas | `supabase/migrations/20261024000100_initial_schema.sql` | Conteo de sentencias `CREATE TABLE` por esquema. Incluye estructuras de soporte y futuras extensiones del prototipo. |

### Evidencia y propuesta para la ficha

> Prototipo comunitario para publicar incidencias barriales y seguir su estado. El equipo implementó alta autenticada, lectura pública de reclamos publicados y reintentos de envío mediante reglas en PostgreSQL.

Mostrar un diagrama de las vistas pública y propia y la RPC de creación. Complementarlo con una captura de alta y detalle obtenida con datos ficticios e indicar su origen si proviene del entorno visual de fixtures. Usar el resultado de SQL como evidencia principal. Confirmar con el equipo la contribución individual antes de reemplazar la atribución colectiva de la ficha. **Prioridad 2.** [Repositorio](https://github.com/Dieguito678/ConectaRos), [contrato del alta y la foto](https://github.com/Dieguito678/ConectaRos/blob/main/docs/claims-setup.md).

## Comprobación de enlaces y recursos públicos

| Caso | GitHub | Demo o documentación interactiva | Recurso visual o de modelo |
| --- | --- | --- | --- |
| Mira que te lavo | [Evolución pública en Spring y PostgreSQL, rama main](https://github.com/MateoBeccan/Lavanderia). La ficha GeneXus carece de enlace y no se halló el código de esa versión. | API documentada en el README público. Sin URL de demo ni Swagger comprobados. | Capturas GeneXus, SQL y modelo de la evolución en GitHub. |
| Concesionaria | [Público, rama predeterminada `master`](https://github.com/MateoBeccan/concesionaria). Se comprobó también el archivo de guía en `deploy/render-aiven-demo`. | Guía con URL de ejemplo. Springdoc existe en código y el contrato inspeccionado está sujeto a autoridad administrativa. Sin demo pública verificada. | Capturas del asistente, JDL y migraciones Liquibase. |
| Hogwarts Library | [Público, rama `main`](https://github.com/MateoBeccan/hogwarts-library). El enlace de la ficha funciona. El informe V2.3.2 no se pudo abrir en la rama remota consultada. | Documentación y pruebas locales de demo de lectura. Sin enlace público funcional ni Swagger comprobados. | Capturas del flujo Vue. Modelo de dominio y migraciones sirven de fuente para un diagrama. |
| CityFix | [Público, rama `master`](https://github.com/MateoBeccan/cityfix). Se leyó la configuración OpenAPI. | Swagger del README apunta a `localhost` y requiere iniciar el backend. El JSON exportado existe en local. Sin demo pública comprobada. | Esquema SQL y capturas Playwright locales. |
| JobMatch AI | [Público, rama `main`](https://github.com/MateoBeccan/jobmatch-ai). | [Vercel accesible](https://jobmatch-ai-ten.vercel.app/), portada y formulario verificados. Ejecución de Gemini en la demo pendiente de verificar. | Capturas del resultado y documentación textual de la API. |
| ConectaRos | [Público, rama `main`](https://github.com/Dieguito678/ConectaRos). Se leyó la guía del contrato 007. | Guías funcionales y de despliegue disponibles. El enlace de Vercel en la guía de autenticación es un ejemplo. Sin demo anónima comprobada. | Migraciones y suite SQL. La revisión visual aislada usa fixtures. |

Los cinco enlaces de GitHub de las fichas apuntan a repositorios públicos existentes. La evolución de Mira que te lavo tiene también un repositorio público, aún sin enlace en la ficha. El enlace de JobMatch llega a la interfaz. Los enlaces a `localhost` y los dominios de ejemplo son instrucciones de configuración. Antes de añadir un enlace a una rama o una demo en cualquier ficha, conviene verificar el archivo o flujo exacto que respalda la afirmación pública.

## Preparación de la evolución de Mira que te lavo

La ficha pública de esta iteración se centra en GeneXus. La evolución Spring Boot, PostgreSQL y React puede presentarse después con sus propias capturas, versión de referencia y resultados de pruebas.

| Tema | Recurso de código | Evidencia para preparar |
| --- | --- | --- |
| Cobros y pagos transaccionales | Servicios de cobro y pago a proveedor. Modelo del documento, saldo y movimiento de caja. | Diagrama de secuencia y prueba de reversión que compruebe saldo, pago y caja ante un fallo. |
| Idempotencia financiera | Contrato de V032 y pruebas de PostgreSQL. | Ejemplo saneado de primera respuesta y reintento con la misma clave. Registrar el resultado y el movimiento único. |
| Concurrencia | Bloqueos de caja y documento en servicios y repositorios. | Prueba reproducible con dos transacciones sobre el mismo saldo o jornada. Documentar orden de bloqueo y resultado. |
| Seguridad | Configuración JWT, roles y permisos del cierre. | Tabla de permisos verificada y ejemplos de solicitudes autorizadas y rechazadas. |
| Pruebas automatizadas | Suites de Maven, Vitest y Playwright del repositorio. | Repetir sobre un commit fijado con una base descartable y guardar el resumen, la fecha y el alcance de la ejecución. |

Capturar el flujo React con datos ficticios, en particular cobro, pago a proveedor y cierre de caja. Preparar un modelo relacional acotado y un extracto del contrato REST. La etapa de homologación fiscal requiere evidencia propia antes de figurar como resultado. [Repositorio de la evolución](https://github.com/MateoBeccan/Lavanderia), [contrato de idempotencia](https://github.com/MateoBeccan/Lavanderia/blob/452cdf26eff374c2deb9a7e693a5d988568de468/docs/idempotencia-financiera.md).

**Pendiente técnico de Concesionaria.** Reproducir `TechnicalStructureTest.respectsTechnicalArchitectureLayers` en la revisión elegida para la ficha, revisar las dependencias entre capas y documentar el resultado. La ficha omite la cobertura y los resultados históricos de Surefire y Failsafe.

## Verificación de las cifras incorporadas a las fichas

Comprobaciones al 30 de noviembre de 2026.

| Ficha | Cifra | Fuente, versión y método |
| --- | --- | --- |
| Hogwarts Library | 40 pruebas de backend aprobadas | Tag público `v1.0.0`, commit `389929c`. Ejecución completa de Maven Surefire con H2 y MySQL 8.0.43 descartable para Liquibase. Cero fallos, errores u omitidas. |
| Concesionaria | 41 entidades JPA | Rama pública `deploy/render-aiven-demo`, commit `ab22628`. Conteo de archivos de clases con la anotación exacta `@Entity` sobre el árbol Git del commit. |
| CityFix | 47 operaciones, 32 rutas y 3 roles | OpenAPI 3.1 exportado el 30/11/2026 en la copia local. Conteo de pares método/ruta y claves del objeto `paths`. Roles cotejados con `ClaimController` y `SecurityConfig`. |
| JobMatch AI | 30 escenarios de evaluación | `GoldenEvaluationSuiteTest` en el commit público `3494b6d`. Verificación del tamaño esperado y del uso de los fixtures en la suite. La cifra mide escenarios, no una ejecución remota. |
| ConectaRos | 57 pruebas de frontend, 5 suites SQL y 7 migraciones aprobadas | Prototipo con contrato 007, revisión pública `102effa`. Ejecuciones locales con Node y PGlite. Los mocks y contratos usados en las pruebas locales no equivalen a una prueba contra Supabase remoto. |
| Mira que te lavo | Evidencia visual de GeneXus | Se omiten cantidades de requerimientos y resultados de pruebas. La ficha enlaza narrativamente el alta, el saldo y el reporte a las capturas de esa versión. |
