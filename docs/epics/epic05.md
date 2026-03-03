ÉPICA-05 — Analítica y métricas (PostHog)
HU-05.1 — Inicializar PostHog en el frontend
Como CGO

Quiero que PostHog se inicialice correctamente en el frontend

Para poder trackear eventos de uso sin romper la experiencia de usuario

Criterios de aceptación:

Given que tengo NEXT_PUBLIC_POSTHOG_API_KEY y host configurados

When la app se monta en el navegador

Then PostHog se inicializa una sola vez en un módulo lib/posthog-client.ts y se expone para uso en features.

HU-05.2 — Trackear registro de usuario (user_signed_up)
Como CGO

Quiero saber cuántos usuarios se registran

Para medir el crecimiento del funnel superior

Criterios de aceptación:

Given que un nuevo usuario completa el registro

When se crea el registro en auth.users / users

Then se envía un evento user_signed_up a PostHog con props: user_id, country.

HU-05.3 — Trackear creación de escenario (scenario_created)
Como CGO

Quiero saber cuántos usuarios llegan a crear al menos un escenario

Para medir el paso del registro al primer valor

Criterios de aceptación:

Given que un usuario guarda un nuevo financial_scenarios

When la operación se completa sin error

Then se envía un evento scenario_created con props: user_id, scenario_id, city.

HU-05.4 — Trackear simulación de oferta (offer_simulated)
Como CGO

Quiero saber cuántas ofertas simulan los usuarios y con qué veredictos

Para entender uso del core del producto

Criterios de aceptación:

Given que se crea un nuevo job_offers

When se persiste en base de datos

Then se emite evento offer_simulated con props: user_id, offer_id, scenario_id, salary_type, verdict, salary_band.

And salary_band usa rangos (ej. “0-2M”, “2-4M”, “4-6M”), no el salario exacto.

HU-05.5 — Trackear comparador y Ahá Moment
Como CGO

Quiero saber cuántos usuarios llegan al comparador y cuántos alcanzan el Ahá Moment

Para optimizar el flujo hacia el insight clave

Criterios de aceptación:

Given que un usuario abre el comparador con ≥2 ofertas

When la vista se monta

Then se envía evento comparison_viewed con props: user_id, scenario_id, offers_count.

Given que un usuario ha creado al menos un escenario y simulado al menos 1 oferta

When se cumple la condición definida para Ahá Moment (ej. permanecer ≥20s en la pantalla de resultado o hacer clic en “Simular otra oferta”)

Then se envía evento aha_moment_reached con props: user_id, scenario_id, offers_simulated_count, first_verdict.


