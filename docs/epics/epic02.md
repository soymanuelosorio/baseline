ÉPICA-02 — Escenarios de vida
HU-02.1 — Crear primer escenario de vida tras registro
Como usuario nuevo autenticado

Quiero crear mi primer escenario de vida (ciudad + gastos)

Para que Baseline sepa cuánto me cuesta vivir hoy

Criterios de aceptación:

Given que acabo de registrarme y es la primera vez que entro

When accedo al dashboard

Then veo un estado vacío que me invita a “Crear mi primer escenario de vida”.

When completo el formulario con nombre, ciudad y gastos mínimos y hago clic en “Calcular baseline”

Then se crea un registro en financial_scenarios con is_active = true para mi user_id.

HU-02.2 — Crear escenarios adicionales
Como usuario con un escenario ya creado

Quiero crear escenarios adicionales (por ejemplo, otra ciudad)

Para comparar ofertas con distintos estilos de vida

Criterios de aceptación:

Given que tengo al menos un escenario

When entro a la sección “Escenarios” y hago clic en “Crear nuevo escenario”

Then puedo completar un formulario igual al del primer escenario.

And al guardar, se crea un nuevo financial_scenarios con is_active = false por defecto.

HU-02.3 — Ver y gestionar lista de escenarios
Como usuario

Quiero ver una lista de todos mis escenarios y cuál está activo

Para poder elegir con cuál quiero trabajar

Criterios de aceptación:

Given que tengo ≥1 escenario

When entro a “Escenarios”

Then veo una lista con: nombre, ciudad, total de gastos y un indicador de escenario activo.

And cada item tiene acciones para “Ver”, “Editar” y “Marcar como activo”.
​

HU-02.4 — Marcar escenario activo
Como usuario

Quiero poder marcar un escenario como activo

Para que sea el que se usa por defecto al simular ofertas

Criterios de aceptación:

Given que tengo varios escenarios

When hago clic en “Marcar como activo” sobre uno

Then ese escenario pasa a is_active = true y todos los demás quedan con is_active = false para mi user_id.
​

HU-02.5 — Editar un escenario
Como usuario

Quiero poder editar nombre, ciudad o gastos de un escenario

Para mantener mi baseline actualizado

Criterios de aceptación:

Given que tengo un escenario creado

When entro al detalle y actualizo campos

Then los cambios se guardan en financial_scenarios (incluyendo recálculo de total_monthly_expenses).

And las ofertas ya simuladas NO cambian sus datos calculados; se comportan como snapshots históricos.


