PRD v1.0 — Baseline (Bloque 1: Funcional)
1. Contexto y objetivo del producto
1.1 Visión general
Baseline es una calculadora de decisiones laborales para profesionales colombianos, que conecta su vida financiera actual (gastos reales) con las ofertas laborales que están evaluando.

En lugar de solo mostrar “salario bruto”, Baseline aproxima el salario neto bajo reglas colombianas simples y lo compara contra el costo de vida del usuario en uno o varios escenarios (ciudad, estilo de vida), entregando un veredicto claro: “Te alcanza holgado / Te alcanza justo / No te alcanza”.

1.2 Problema que resuelve
Profesionales de producto toman decisiones laborales “a ojo” porque:

No tienen claro cuánto les cuesta vivir hoy (gastos mensuales reales).

No saben convertir una oferta de salario bruto a cuánto recibirían realmente después de aportes obligatorios.

No pueden comparar fácilmente varias ofertas contra su estilo de vida actual o futuro.

1.3 Usuario objetivo
Profesionales de producto colombianos (perfil similar a Manu), en transición laboral o evaluando cambios de trabajo.
​

Nivel de educación media/alta, acostumbrados a herramientas digitales pero no necesariamente expertos financieros.
​

1.4 Objetivos del producto (PoC)
Permitir que el usuario:

Defina uno o varios escenarios de vida (ciudad + gastos mensuales).

Simule ofertas laborales (salario bruto) y obtenga un neto estimado.

Sepa si la oferta le alcanza o no, con un veredicto claro y explicable.

Compare hasta 3 ofertas lado a lado para ver cuál es mejor para un escenario determinado.

2. Escenarios de uso
2.1 Escenario 01 — Diagnóstico financiero inicial (crear escenario de vida)
Actor: Usuario nuevo o existente sin escenarios creados.

Objetivo: Que el usuario construya al menos un escenario de vida (“baseline”) con sus gastos mensuales reales, en menos de 10 minutos, desde cualquier dispositivo.
​

Punto de inicio:

Onboarding: tras crear cuenta se le sugiere crear su primer escenario.

Dashboard: botón principal “Conocer mi baseline” o “Crear escenario de vida”.
​

2.2 Escenario 02 — Simular oferta única
Actor: Usuario con al menos un escenario de vida creado.

Objetivo: Que el usuario ingrese los datos de una oferta (salario bruto, tipo, ciudad) y reciba un neto estimado más un veredicto claro de si esa oferta le alcanza o no para un escenario específico.

Punto de inicio:

Desde resultado del escenario: CTA “Simular una oferta”.

Desde dashboard: CTA “Simular oferta laboral”.
​

2.3 Escenario 03 — Comparar hasta 3 ofertas
Actor: Usuario con al menos un escenario y al menos 1 oferta simulada para ese escenario.

Objetivo: Ver hasta 3 ofertas, comparadas entre sí y contra el escenario de vida seleccionado, con un ranking simple de cuál es mejor para ese escenario.

Punto de inicio:

Desde el resultado de una simulación: “Comparar con otras ofertas”.

Desde dashboard: sección “Mis ofertas simuladas” → “Comparar ofertas”.
​

3. Flujos de usuario y estados de interfaz
3.1 Escenario 01 — Crear escenario de vida (baseline)
3.1.1 Happy path
Usuario autenticado hace clic en “Conocer mi baseline” o “Crear escenario de vida”.

Sistema verifica si ya existe al menos un escenario.

Si no existe ninguno, muestra flujo de creación obligatorio.

Si existe, puede mostrar botón “Crear nuevo escenario” adicional.
​

Sistema muestra pantalla “Define tu escenario de vida” con:

Campo “Nombre del escenario” (ej. “Bogotá solo”).

Campo “Ciudad donde vives en este escenario” (select con ciudades colombianas + “Otra”).
​

Usuario llena nombre y ciudad y hace clic en “Siguiente”.

Sistema muestra formulario de gastos dividido en secciones colapsables:

Vivienda: arriendo/hipoteca, administración, servicios.

Vida diaria: mercado, transporte, salud, suscripciones.

Compromisos: deudas, tarjetas, créditos.

Otros: educación, ocio, imprevistos, etc.

Cada campo de gasto:

Label claro (“Arriendo o hipoteca mensual”).

Placeholder (“Ej: 1.500.000”).

Helper text (“Solo números, sin puntos ni comas”).

Input numérico.
​

Validaciones en tiempo real:

Solo números positivos.

Si es texto, borde rojo + mensaje “Ingresa solo números, sin puntos ni comas”.

Si valor extremadamente alto (ej. > 100.000.000 COP), mensaje “¿Seguro? Este valor parece inusualmente alto, revísalo porfa.”
​

Usuario puede navegar entre secciones con “Anterior” / “Siguiente”.

Botón “Calcular baseline” se habilita cuando al menos:

Vivienda > 0.

Vida diaria > 0.

Compromisos ≥ 0.

Otros ≥ 0.

Usuario hace clic en “Calcular baseline”.

Sistema muestra estado de carga corto (“Haciendo las cuentas por ti…”) mientras suma todos los campos y calcula totales.
​

Sistema calcula:

total_monthly_expenses = suma de todas las categorías.

Porcentaje de cada categoría sobre el total (para visuales).

Sistema crea un registro en financial_scenarios con:

name, city, gastos por categoría, total, is_active = true si es el primer escenario para ese usuario.
​

Sistema muestra pantalla de resultado del escenario:

Card principal: “Tu baseline mensual en ‘{name}’ es $X”.

Subtítulo: “Así se reparte tu dinero hoy”.

Gráfico simple (donut o barras) con % por categoría.

CTA destacado: “Simular una oferta para este escenario”.

3.1.2 Estados especiales
Estado vacío absoluto (usuario sin escenarios):

Mensaje: “Aún no has definido ningún escenario de vida. Empecemos por saber cuánto te cuesta vivir hoy.”

CTA único: “Crear mi primer escenario”.
​

Estado con múltiples escenarios:

Lista simple de escenarios con: nombre, ciudad, total gastos, indicador de cuál es activo.

Acciones por escenario: “Ver detalle”, “Editar”, “Marcar como activo”, “Eliminar” (solo si no rompe restricciones que se definan).
​

Cambio de escenario activo:

Al marcar uno como activo, el sistema debe poner todos los demás del usuario en is_active = false.
​

Errores:

Fallo al guardar: mensaje “No pudimos guardar tu escenario. Tus datos están a salvo en este navegador. Intenta de nuevo.” + botón “Reintentar”.
​

3.2 Escenario 02 — Simular oferta única
3.2.1 Precondiciones
Usuario autenticado.

Usuario tiene al menos un financial_scenarios.

Si hay varios escenarios, uno está marcado como is_active = true.

3.2.2 Entradas del formulario
Formulario “Datos de la oferta”:

Obligatorios:

gross_salary

Tipo: numérico.

Unidad: COP.

Validaciones:

Requerido.

≥ 0.

Si < SMMLV → mostrar advertencia de legalidad, pero permitir.

city de la oferta

Tipo: select de ciudades + “Otra”.

Requerido.

salary_type

Valores: ordinary | integral.

Default: ordinary.

scenario_id

Select de escenarios del usuario, default al is_active = true.

Opcional:

label (nombre de la oferta).

notes (texto libre).
​

3.2.3 Happy path
Usuario abre “Simular oferta laboral”.

Sistema:

Si no hay escenarios: redirige a flujo 3.1 con mensaje “Primero necesitamos un escenario de vida para comparar tus ofertas.”

Si hay escenarios: carga el escenario activo preseleccionado en un dropdown.
​

Usuario llena formulario con los campos descritos.

Botón “Calcular si alcanza” se habilita solo si todos los obligatorios son válidos.

Usuario hace clic en “Calcular si alcanza”.

Sistema muestra estado de carga: “Calculando tu sueldo neto y comparándolo con tu vida actual…”.
​

Backend aplica lógica de negocio de cálculo (ver sección 4):

Calcula NETO según tipo de salario.

Recupera total_monthly_expenses del scenario_id.

Calcula difference_abs, difference_rel, verdict.

Sistema persiste en job_offers todos los datos de entrada + resultados calculados.
​

Sistema muestra pantalla de resultado:

Card principal:

Título dinámico:

“Te alcanza” / “Te alcanza justo” / “No te alcanza”.

Subtítulo:

“Con esta oferta recibirías aproximadamente $NETO netos al mes.”

Texto explicativo:

“Tu escenario ‘{scenario_name}’ cuesta $GASTOS al mes.”

“Te sobrarían $Z” o “Te faltarían $Z”.

Visual: barra o termómetro comparando GASTOS vs NETO.

Nota legal visible: “Esto es una estimación basada en reglas simplificadas. No reemplaza asesoría contable ni laboral profesional.”

Acciones disponibles:

“Guardar esta oferta” (si aún no se guardó; en el PoC podemos guardar siempre por defecto).

“Editar datos de la oferta”.

“Simular otra oferta para este escenario”.

“Comparar con otras ofertas” (si ya hay ≥1 oferta guardada para este escenario).
​

3.2.4 Estados y errores
Sin escenarios: redirección al flujo de creación con mensaje explicativo (ya descrito).
​

Estado vacío (con escenarios, sin ofertas previas):

Mensaje: “No has simulado ninguna oferta todavía para ‘{scenario_name}’.”

CTA: “Simular mi primera oferta”.
​

Errores de validación:

gross_salary no numérico: borde rojo + “Ingresa un salario mensual en números, sin puntos ni comas.”

gross_salary < SMMLV: advertencia “Este valor está por debajo del salario mínimo legal. Revisa que esté correcto.” pero se permite continuar.

city vacía: “Selecciona una ciudad para continuar.”

Error backend (fallo cálculo/guardado):

Mensaje: “Algo se rompió al simular tu oferta. Tus datos están a salvo. Intenta de nuevo.”

Botón: “Reintentar”.

Link: “Volver al inicio”.
​

3.3 Escenario 03 — Comparar hasta 3 ofertas
3.3.1 Precondiciones
Usuario autenticado.

Usuario tiene al menos un financial_scenarios.

Usuario tiene al menos 1 job_offers asociado a ese usuario (idealmente al escenario seleccionado).
​

3.3.2 Happy path
Usuario entra al comparador desde:

Resultado de una simulación (“Comparar con otras ofertas”).

Dashboard (“Comparar ofertas”).
​

Sistema muestra selector de escenario (dropdown), default al is_active = true.

Sistema carga todas las job_offers de ese usuario para ese scenario_id.
​

Si hay 1 oferta:

Muestra comparador con esa columna llena y 2 espacios vacíos con CTA “Agregar otra oferta simulada”.

Si hay ≥2 ofertas:

Preselecciona las últimas 3 simulaciones (ordenadas por created_at desc).
​

Muestra tabla comparativa con hasta 3 columnas (ofertas) y filas:

Nombre de la oferta (label, editable inline).

Ciudad.

Salario bruto.

Salario neto estimado.

Gasto mensual del escenario (total_monthly_expenses, mismo en todas).

Diferencia (Z que sobra o falta).

Veredicto (badge de color: rojo/amarillo/verde).

Arriba de la tabla, card de resumen:

Título: “Según tu escenario ‘{scenario_name}’, esta es la mejor oferta para ti:”

Card con: nombre de la oferta “ganadora”, su diferencia y veredicto.

Regla de selección de ganadora:

Filtrar ofertas con difference_abs ≥ 0.

Si hay, elegir la de mayor difference_abs.

Si ninguna ≥ 0, elegir la de difference_abs más alta (la que menos pierde).
​

Usuario puede:

Quitar una oferta de la comparación (icono eliminar en cabecera).

Agregar otra oferta de la lista de ofertas del escenario (modal o dropdown).

Hacer clic en “Ver detalle” para ir a pantalla 3.2 de esa oferta.
​

Sistema actualiza el resumen de “mejor oferta” cuando cambia la selección de columnas.
​

3.3.3 Estados y restricciones
Sin escenarios: igual que en Escenario 02, se redirige a creación de escenario.
​

Con escenarios pero sin ofertas para ese escenario:

Mensaje: “Aún no tienes ofertas simuladas para ‘{scenario_name}’.”

CTA: “Simular mi primera oferta para este escenario”.
​

Solo 1 oferta:

Tabla con una columna y 2 placeholders que dicen “Agrega otra oferta simulada para comparar”.

El resumen puede decir: “Por ahora solo tienes una oferta simulada para este escenario.”
​

Restricción técnica:

No se permite que el usuario deje la tabla sin columnas.

Si intenta eliminar la última columna, se muestra mensaje: “Debes dejar al menos una oferta en la comparación.” y se cancela la acción.
​

Error al cargar ofertas:

Mensaje: “No pudimos cargar tus ofertas simuladas. Tus datos están a salvo. Intenta de nuevo.”

Botón: “Reintentar cargar”.

Link: “Volver al dashboard”.
​

4. Lógica de negocio / Reglas de cálculo
4.1 Constantes Colombia 2026
SMMLV 2026 (salario mínimo mensual legal vigente, sin auxilio): ~COP 1.750.905.

Auxilio de transporte 2026: COP 249.095, aplica si salario ≤ 2 × SMMLV.
​

Aportes del trabajador (empleado):

Salud: 4% del IBC.

Pensión: 4% del IBC.

IBC (Ingreso Base de Cotización) v1:

Para salario ordinario: IBC = salario bruto mensual (BRUTO).

El auxilio NO entra en IBC.
​

Suposiciones explícitas v1:

No se aplican topes máximos de IBC en el cálculo; se asume IBC = BRUTO para efectos de simplicidad.
​

No se consideran aportes voluntarios (AFC, fondos voluntarios, etc.).
​

No se calcula retención en la fuente.

Nota legal para el usuario: “Esta calculadora no incluye retención en la fuente ni otros conceptos tributarios avanzados. El neto real puede ser menor, especialmente para salarios altos.”

4.2 Cálculo de salario neto — Salario ordinario
Entradas:

gross_salary (BRUTO).

salary_type = ordinary.

Pasos:

Auxilio de transporte:

Si BRUTO ≤ 2 × SMMLV → AUX = 249.095.

Si BRUTO > 2 × SMMLV → AUX = 0.

IBC:

IBC = BRUTO.

Descuentos trabajador:

DES_SALUD = IBC × 0.04.

DES_PENSION = IBC × 0.04.

DES_TOTALES = DES_SALUD + DES_PENSION.

Neto estimado:

NETO = BRUTO + AUX − DES_TOTALES.
​

4.3 Cálculo de salario neto — Salario integral (v1)
Entradas:

gross_salary (BRUTO).

salary_type = integral.

Suposición: salario integral tiene factor prestacional de 30% del total, mínimo legal.

Pasos:

IBC = BRUTO × 0.7 (70% del salario, asumiendo 30% prestacional).
​

DES_SALUD = IBC × 0.04.

DES_PENSION = IBC × 0.04.

DES_TOTALES = DES_SALUD + DES_PENSION.

AUX = 0 (auxilio no aplica para salario integral).
​

NETO = BRUTO − DES_TOTALES.

Nota en PRD: esto es una aproximación didáctica que puede subestimar ligeramente el neto real en empresas con factor prestacional > 30%.

4.4 Comparación contra escenario de vida
Entradas:

NETO (de 4.2 o 4.3).

GASTOS_SCENARIO = total_monthly_expenses del financial_scenarios.

Cálculos:

difference_abs = NETO − GASTOS_SCENARIO.

difference_rel = difference_abs / NETO (si NETO > 0, si NETO ≤ 0, tratamos difference_rel = -1 o similar).

Estos dos valores se guardan y se muestran.

4.5 Veredicto (“Te alcanza…”)
Usamos combinación de porcentaje y piso en pesos.

“No te alcanza”

Si difference_abs < 0.

“Te alcanza justo”

Si difference_abs ≥ 0 y

difference_rel < 0.15 o difference_abs < 2 × SMMLV (colchón < 2 mínimos).
​

“Te alcanza holgado”

Si difference_abs ≥ 0 y

difference_rel ≥ 0.15 y difference_abs ≥ 2 × SMMLV.

El PRD deja estas fórmulas literalmente para que el agente no las reinterprete.

PRD v1.0 — Baseline (Bloque 2: Datos, No funcionales y Analítica)
5. Modelo de datos (schema)
5.1 Tabla users
Uso: perfil básico del usuario de producto (complementa auth.users de Supabase).

Campos:

id (uuid, PK)

Igual a auth.users.id.

email (text, not null)

full_name (text, null)

country (text, default "CO")

created_at (timestamptz, default now())

updated_at (timestamptz, default now())

Reglas:

No se almacenan contraseñas aquí; solo en auth.users.

5.2 Tabla financial_scenarios
Uso: escenarios de vida (baseline financiero) por usuario: ciudad + gastos mensuales.

Campos:

id (uuid, PK)

user_id (uuid, FK → users.id, not null)

name (text, not null)

Ej: “Bogotá solo”, “Medellín con pareja”.

city (text, not null)

is_active (boolean, not null, default false)

total_monthly_expenses (numeric, not null)

housing (numeric, not null, default 0)

living (numeric, not null, default 0)

commitments (numeric, not null, default 0)

other (numeric, not null, default 0)

currency (text, not null, default "COP")

version (integer, not null, default 1)

created_at (timestamptz, default now())

updated_at (timestamptz, default now())

Restricciones de negocio:

Para cada user_id debe haber máximo un registro con is_active = true.

El primer escenario creado para un usuario se guarda con is_active = true.

Cambiar el escenario activo: setear is_active = false a todos los escenarios del usuario, excepto el nuevo activo.
​

5.3 Tabla job_offers
Uso: cada simulación de oferta vinculada a un escenario.

Campos:

id (uuid, PK)

user_id (uuid, FK → users.id, not null)

scenario_id (uuid, FK → financial_scenarios.id, not null)

label (text, null)

Nombre libre de la oferta (ej: “Startup A Sr PM”).

gross_salary (numeric, not null)

salary_type (text, not null, check en ('ordinary', 'integral'))
​

city (text, not null)

notes (text, null)

Campos calculados persistidos:

net_salary (numeric, not null)

difference_abs (numeric, not null)

difference_rel (numeric, not null)

verdict (text, not null, check en ('not_enough', 'tight', 'comfortable'))

created_at (timestamptz, default now())

updated_at (timestamptz, default now())

Reglas:

Estos campos calculados se escriben al momento de la simulación usando la lógica de la sección 4 y no se recalculan automáticamente si cambian los gastos del escenario. Cada simulación es un snapshot.

5.4 Relaciones clave
1 user → N financial_scenarios.

1 user → N job_offers.

1 financial_scenarios → N job_offers.

El agente de código debe usar estas relaciones para:

Traer todas las ofertas de un escenario en el comparador.

Asegurar que solo el dueño vea sus escenarios y ofertas (a nivel de API y RLS cuando se active).

6. Requisitos no funcionales
6.1 Rendimiento
Carga inicial de app (landing/dashboard autenticado):

Tiempo de respuesta objetivo < 2 segundos para el 95% de las solicitudes en conexiones ≥10 Mbps.

Simulación de oferta (acción clave):

Desde clic en “Calcular si alcanza” hasta respuesta del servidor, el tiempo de procesamiento debe ser < 1 segundo para el 95% de los casos.
​

Carga de lista de ofertas por escenario:

Debe responder en < 2 segundos para usuarios con hasta 50 job_offers por escenario.

El agente debe evitar consultas N+1 y usar índices en job_offers.user_id, job_offers.scenario_id, financial_scenarios.user_id.

6.2 Disponibilidad y errores
Target de disponibilidad PoC: 99% mensual (hasta ~7 horas de caída/mes aceptables).

En caso de error de servidor al guardar escenario u oferta:

No se debe limpiar el formulario actual.

Mostrar mensaje claro y opción “Reintentar” que reenvíe los mismos datos.

6.3 Seguridad y privacidad de datos
Todo el tráfico debe usar HTTPS (Vercel + Supabase con TLS habilitado).
​

Autenticación:

Gestionada por Supabase Auth; nunca se implementan auth caseros ni se almacenan contraseñas en tablas propias.

Autorización (cuando se active RLS):

Regla: un usuario solo puede acceder a financial_scenarios y job_offers donde user_id = auth.uid().

Privacidad de datos financieros:

Campos como gross_salary, net_salary, total_monthly_expenses no deben enviarse como propiedades legibles en eventos de analytics.

Para PostHog, se deben usar:

IDs (scenario_id, offer_id).

Rangos de ingresos/gastos (ej: salary_band = "4M-6M").

No se debe registrar en logs de servidor el contenido de campos notes (limitar logs a errores técnicos).

6.4 Usabilidad y accesibilidad
Diseño mobile-first: todas las pantallas clave deben funcionar bien en ancho ≤ 640 px, sin scroll horizontal.

Navegación por teclado:

Todos los campos de formularios deben ser accesibles por tab.

Botones y enlaces deben tener focus visible.
​

Accesibilidad mínima:

Colores con contraste ≥ 4.5:1.

Labels conectados a inputs, mensajes de error legibles por lectores de pantalla.

7. Analítica y métricas (PostHog)
7.1 Eventos obligatorios
Basado en buenas prácticas de event tracking para SaaS.

user_signed_up

Momento: cuando se crea el usuario en auth.users.

Props:

user_id

country

scenario_created

Momento: cuando se inserta un nuevo financial_scenarios.

Props:

user_id

scenario_id

city

scenario_set_active

Momento: cuando el usuario cambia el escenario activo.

Props:

user_id

scenario_id

offer_simulated

Momento: cuando se inserta un nuevo job_offers.

Props:

user_id

offer_id

scenario_id

salary_type (ordinary/integral)

verdict (not_enough/tight/comfortable)

salary_band (rango, no valor exacto, ej: "0-2M", "2-4M", "4-6M", etc.)

comparison_viewed

Momento: cuando el usuario abre el comparador con al menos 2 ofertas cargadas.

Props:

user_id

scenario_id

offers_count

aha_moment_reached

Definición PoC:

Usuario crea al menos un escenario,

simula al menos 1 oferta,

permanece ≥ N segundos en la pantalla de resultado o realiza una acción específica (ej. hace scroll completo o clic en “Simular otra oferta”).

Props:

user_id

scenario_id

offers_simulated_count

first_verdict

En el PRD se puede dejar el umbral temporal N parametrizable (ej. 20–30 segundos) y que se ajuste en implementación.
​

7.2 Métricas clave (para CGO/PLG)
% de usuarios registrados que crean al menos un escenario.

% de usuarios con escenario que simulan al menos 1 oferta.

% de usuarios que alcanzan el aha_moment_reached.

Número promedio de ofertas simuladas por usuario activo.
​

Con estos dos bloques, el PRD v1.0 queda funcionalmente completo y ejecutable:

Qué hace el producto.

Cómo se comporta en cada flujo y estado.

Cómo calcula y clasifica.

Cómo guarda datos.

Qué exige en rendimiento, seguridad y analítica.

