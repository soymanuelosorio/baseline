ÉPICA-03 — Simulación de oferta
HU-03.1 — Mostrar formulario de simulación de oferta
Como usuario con al menos un escenario

Quiero ver un formulario para simular una oferta

Para ingresar los datos clave de la oferta laboral

Criterios de aceptación:

Given que tengo ≥1 financial_scenarios

When hago clic en “Simular oferta laboral”

Then veo un formulario con campos: salario bruto, tipo de salario, ciudad de la oferta, escenario (preseleccionado al activo), label opcional y notas opcionales.

HU-03.2 — Calcular y mostrar resultado de una oferta
Como usuario

Quiero ver el neto estimado y si la oferta me alcanza para un escenario

Para decidir si vale la pena avanzar con esa oferta

Criterios de aceptación:

Given que lleno el formulario de oferta con datos válidos

When hago clic en “Calcular si alcanza”

Then el sistema calcula net_salary, difference_abs, difference_rel y verdict según las reglas de Colombia definidas en el SPEC/PRD.

And persiste un registro en job_offers con estos campos.
​

And la UI muestra una card con el veredicto (“Te alcanza / Te alcanza justo / No te alcanza”), el neto estimado, el costo del escenario y la diferencia.

HU-03.3 — Soportar salario ordinario e integral
Como usuario

Quiero indicar si la oferta es salario ordinario o integral

Para que el cálculo de neto sea más fiel a la realidad

Criterios de aceptación:

Given que estoy en el formulario de oferta

When selecciono “Salario ordinario”

Then el cálculo usa IBC = 100% del bruto y suma auxilio de transporte de acuerdo a SMMLV.

When selecciono “Salario integral”

Then el cálculo usa IBC = 70% del bruto sin auxilio, según lo descrito en el SPEC/PRD.

HU-03.4 — Manejo de errores en simulación
Como usuario

Quiero mensajes claros cuando la simulación falla

Para poder corregir o reintentar sin perder mis datos

Criterios de aceptación:

Given que ingreso un salario con formato inválido

When intento enviar

Then veo mensaje “Ingresa un salario mensual en números, sin puntos ni comas” y no se envía.

When el servidor falla al calcular o guardar

Then veo mensaje “Algo se rompió al simular tu oferta. Tus datos están a salvo. Intenta de nuevo.” y puedo reintentar con el mismo input.
​

HU-03.5 — Listar ofertas simuladas por escenario
Como usuario

Quiero ver una lista de las ofertas que he simulado para un escenario

Para poder revisarlas y seleccionar cuáles comparar

Criterios de aceptación:

Given que tengo ofertas simuladas

When entro a “Mis ofertas”

Then veo una tabla/lista con ofertas asociadas a mi user_id y, si aplica, filtradas por scenario_id.

And cada registro muestra: label, ciudad, bruto, neto, veredicto y fecha de creación.


