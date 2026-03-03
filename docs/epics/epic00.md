ÉPICA-00 — Landing & Lista de espera
HU-00.1 — Ver la propuesta de valor en la landing
Como visitante nuevo

Quiero entender en menos de 10 segundos qué es Baseline y para quién es

Para decidir si vale la pena dejar mi correo y seguir leyendo

Criterios de aceptación (DoR/DoD):

Given que entro a la landing

When cargo la página

Then veo above the fold:

Un titular claro que explica qué hace Baseline (ej. “Ponle números a tu próxima decisión laboral”).

Un subtítulo que explica para quién es (profesionales de producto colombianos en transición laboral).

Un CTA visible para unirme a la lista de espera.

HU-00.2 — Unirme a la lista de espera
Como visitante interesado

Quiero dejar mi nombre y correo en un formulario simple

Para unirme a la lista de espera y recibir noticias sobre la beta

Criterios de aceptación:

Given que estoy en la landing

When ingreso nombre y email válidos y hago clic en “Unirme a la lista de espera”

Then el sistema valida que el email tenga formato correcto

And si es válido, crea un registro en Supabase en la tabla waitlist_leads con: id, name, email, created_at

And veo un mensaje de éxito tipo “Listo, te avisaremos cuando la beta esté lista”.

HU-00.3 — Manejo de errores en el formulario de waitlist
Como visitante

Quiero mensajes claros si el formulario falla

Para saber qué corregir o qué está pasando

Criterios de aceptación:

Given que estoy en el formulario de lista de espera

When dejo el email vacío o con formato incorrecto

Then veo un mensaje “Ingresa un correo válido” y no se envía el formulario.

When el servidor devuelve un error al guardar el lead en Supabase

Then veo un mensaje “Algo se rompió al guardar tu registro. Intenta de nuevo en un momento.” y mi input no se borra.

HU-00.4 — Contenido explicativo “Cómo funciona”
Como visitante que duda

Quiero ver una sección simple que explique cómo funciona Baseline en 3 pasos

Para entender si el producto encaja con mi problema

Criterios de aceptación:

Given que estoy en la landing

When hago scroll a la sección “Cómo funciona”

Then veo 3 pasos claros (ejemplo):

Define tu escenario de vida.

Simula tus ofertas laborales.

Decide con números, no con intuición.

HU-00.5 — Contador simple de interés social (opcional PoC)
Como visitante

Quiero ver una señal social (ej. número de personas en lista de espera)

Para sentir que no soy el único interesado

Criterios de aceptación:

Given que hay N registros en waitlist_leads

When cargo la landing

Then veo un texto tipo “Ya hay más de X personas en la lista de espera”

And X se calcula a partir del conteo real (p. ej. redondeado en decenas si prefieres no mostrar el número exacto).