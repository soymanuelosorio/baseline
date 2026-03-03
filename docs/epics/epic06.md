ÉPICA-06 — Infraestructura y dev experience
HU-06.1 — Repo GitHub y estructura base Next.js
Como CTO del proyecto

Quiero un repositorio GitHub con un proyecto Next.js 15 y estructura de carpetas según SPEC.md

Para tener una base limpia y escalable para el desarrollo

Criterios de aceptación:

Given que se crea el repo en GitHub

When inicializo el proyecto

Then existe un proyecto Next.js 15 con TypeScript y App Router configurados.

And la estructura base de carpetas coincide con la sección de Arquitectura de carpetas del SPEC.md (/app, /features, /components/ui, /lib, /hooks, /supabase, /docs, SPEC.md, AGENTS.md).

HU-06.2 — Configurar Supabase (DB + Auth) en el proyecto
Como desarrollador

Quiero tener Supabase configurado en el proyecto con cliente y tipos

Para poder usar base de datos y autenticación sin reconfigurar cada vez

Criterios de aceptación:

Given que el proyecto Next.js está creado

When agrego Supabase

Then existe un proyecto Supabase asociado.

And se genera supabase/types/database.types.ts.

And hay un archivo lib/supabase-client.ts que inicializa el cliente de Supabase en front/back según la doc oficial.

HU-06.3 — Migraciones para users, financial_scenarios, job_offers
Como desarrollador

Quiero tener migraciones en Supabase que creen las tablas del schema aprobado

Para asegurar que entornos de desarrollo y producción compartan estructura

Criterios de aceptación:

Given que Supabase CLI está configurado

When ejecuto las migraciones

Then se crean las tablas users, financial_scenarios, job_offers con campos y relaciones definidos en el SPEC.md.

And los archivos de migración viven en /supabase/migrations/.
​

HU-06.4 — Configurar Vercel con variables de entorno
Como CTO

Quiero que el proyecto se pueda desplegar automáticamente a Vercel

Para tener un entorno accesible para pruebas y demos

Criterios de aceptación:

Given que el repo está en GitHub

When lo conecto a Vercel

Then cada push a main dispara un deploy automático.

And las variables de entorno (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_POSTHOG_API_KEY, etc.) están configuradas en Vercel y no en el código.
​

HU-06.5 — Integrar Linear con GitHub
Como PM/CTO

Quiero que Linear y GitHub estén integrados

Para que cada historia tenga su rama y PR asociados automáticamente

Criterios de aceptación:

Given que existe un workspace en Linear

When conecto la integración con GitHub

Then puedo crear ramas feature/[LINEAR-ID]-... desde Linear.

And los PR que incluyen “Closes [LINEAR-ID]” cierran issues automáticamente al mergear.


