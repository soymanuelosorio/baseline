ÉPICA-04 — Comparador de ofertas
HU-04.1 — Ver comparador de ofertas por escenario
Como usuario con ofertas simuladas

Quiero ver un comparador para un escenario específico

Para evaluar fácilmente varias ofertas lado a lado

Criterios de aceptación:

Given que tengo al menos 1 financial_scenarios y ≥1 job_offers

When entro a “Comparar ofertas”

Then veo un selector de escenario (preseleccionado al activo) y, al elegir uno, se cargan las ofertas asociadas a ese scenario_id.

HU-04.2 — Comparar hasta 3 ofertas
Como usuario

Quiero ver hasta 3 ofertas comparadas en una tabla

Para entender cuál se ajusta mejor a mi escenario de vida

Criterios de aceptación:

Given que tengo ≥2 job_offers para un escenario

When entro al comparador

Then se muestran hasta 3 columnas (una por oferta), con filas: label, ciudad, bruto, neto, gasto del escenario, diferencia, veredicto.

And si tengo más de 3 ofertas, se preseleccionan las 3 más recientes por created_at.

HU-04.3 — Elegir automáticamente la “mejor” oferta
Como usuario indeciso

Quiero que el sistema me indique cuál oferta es la mejor según mis números

Para tener una recomendación inicial basada en datos

Criterios de aceptación:

Given que el comparador tiene al menos 1 oferta con difference_abs ≥ 0

When se calculan las ofertas en pantalla

Then la “mejor oferta” se define como la de mayor difference_abs entre las que tienen difference_abs ≥ 0.
​

And si todas las ofertas tienen difference_abs < 0, la mejor es la de difference_abs más alto (la que menos pierde).

And se muestra una card de resumen arriba de la tabla resaltando esa oferta.

HU-04.4 — Gestionar columnas del comparador
Como usuario

Quiero poder agregar o quitar ofertas del comparador

Para enfocarme solo en las opciones relevantes

Criterios de aceptación:

Given que tengo más de 3 ofertas simuladas para un escenario

When estoy en el comparador

Then puedo quitar una oferta de la tabla (icono eliminar en cabecera).

And puedo abrir un selector para agregar otra oferta disponible del mismo escenario.
​

And si intento quitar la última columna, veo mensaje “Debes dejar al menos una oferta en la comparación” y la acción no se ejecuta.
​

HU-04.5 — Manejo de estados vacíos del comparador
Como usuario

Quiero ver mensajes claros cuando no haya suficientes ofertas

Para saber qué hacer a continuación

Criterios de aceptación:

Given que tengo escenarios pero 0 ofertas para el escenario seleccionado

When entro al comparador

Then veo mensaje “Aún no tienes ofertas simuladas para ‘{scenario_name}’.” y un CTA “Simular mi primera oferta para este escenario”.

Given que solo tengo 1 oferta

When entro al comparador

Then veo la tabla con 1 columna y 2 columnas vacías con texto “Agrega otra oferta simulada para comparar”.

