# SPEC.md — Baseline
Versión: 1.0.0
Última actualización: 3 de marzo de 2026

---

## 1. Qué es este producto

Baseline es una calculadora de decisiones laborales para profesionales colombianos
que conecta su vida financiera actual (escenarios de gastos mensuales reales) con
las ofertas laborales que están evaluando.

Convierte un salario bruto mensual en un salario neto estimado usando reglas
simplificadas de Colombia 2026 y lo compara contra el costo de vida del usuario
para entregar un veredicto claro: "Te alcanza / Te alcanza justo / No te alcanza".

---

## 2. Para quién es

Profesionales de producto colombianos en transición laboral o evaluando un cambio
de trabajo, que entienden productos digitales pero no son expertos en finanzas
personales. Quieren saber si una oferta les alcanza para mantener o mejorar su
estilo de vida actual o planeado.

Usuario #1: Manu Osorio — Solo-Founder, no técnico, profesional de producto.
Comunidad de distribución: 3.600 diseñadores y profesionales de producto en 42 países.

---

## 3. Problema que resuelve

Hoy, la mayoría decide con intuición:
- No tienen claro cuánto les cuesta vivir al mes (arriendo, mercado, deudas, etc.)
- No entienden cuánto de un salario bruto se va en aportes obligatorios
- No pueden comparar varias ofertas contra distintos escenarios de vida

Baseline resuelve esto permitiendo definir escenarios de vida, simular ofertas
con netos aproximados y compararlas de forma visual y explicable.

---

## 4. Stack técnico — NO NEGOCIABLE

| Capa | Herramienta | Decisión |
|---|---|---|
| Framework | Next.js 15 (App Router) | Estándar actual, bien soportado por IA |
| Lenguaje | TypeScript sin strict mode | Reduce bloqueos en vibe coding |
| Estilos | Tailwind CSS 4 | Estándar de facto, IA lo domina |
| Componentes | shadcn/ui | Código editable, no caja negra |
| Formularios | React Hook Form + Zod | Captura y validación de datos financieros |
| Base de datos | Supabase Postgres | Free tier suficiente para PoC |
| Auth | Supabase Auth | Incluido en Supabase, sin costo adicional |
| Estado | useState + useContext | Sin dependencias extra en PoC |
| Analytics | PostHog | Free tier hasta 1M eventos/mes |
| Deploy | Vercel | Free tier, integración nativa con Next.js |
| Versiones | GitHub (rama main) | Historial de cambios |

Este stack debe mantenerse salvo ADR que lo cambie explícitamente.
Nunca sugerir ni instalar alternativas sin aprobación del fundador.

---

## 5. Arquitectura de carpetas (Vertical Slice)

/
├─ app/
│ ├─ (marketing)/
│ │ └─ page.tsx
│ ├─ (app)/
│ │ ├─ layout.tsx
│ │ ├─ page.tsx # Dashboard principal autenticado
│ │ ├─ scenarios/
│ │ │ ├─ page.tsx # Lista y gestión de escenarios
│ │ │ └─ new/
│ │ │ └─ page.tsx # Crear escenario
│ │ ├─ offers/
│ │ │ ├─ page.tsx # Lista de ofertas
│ │ │ ├─ [offerId]/
│ │ │ │ └─ page.tsx # Detalle de oferta
│ │ │ └─ compare/
│ │ │ └─ page.tsx # Comparador
│ │ └─ api/
│ │ └─ ...
│ └─ layout.tsx
│
├─ features/
│ ├─ auth/
│ │ ├─ components/
│ │ │ ├─ login-form.tsx
│ │ │ └─ signup-form.tsx
│ │ ├─ hooks/
│ │ │ └─ use-auth.ts
│ │ └─ services/
│ │ └─ auth-service.ts
│ │
│ ├─ scenarios/
│ │ ├─ components/
│ │ │ ├─ scenario-form.tsx
│ │ │ ├─ scenario-list.tsx
│ │ │ └─ scenario-summary-card.tsx
│ │ ├─ hooks/
│ │ │ └─ use-scenarios.ts
│ │ ├─ services/
│ │ │ └─ scenarios-service.ts
│ │ └─ types/
│ │ └─ scenarios-types.ts
│ │
│ ├─ offers/
│ │ ├─ components/
│ │ │ ├─ offer-form.tsx
│ │ │ ├─ offer-result-card.tsx
│ │ │ └─ offers-table.tsx
│ │ ├─ hooks/
│ │ │ └─ use-offers.ts
│ │ ├─ services/
│ │ │ ├─ offers-service.ts
│ │ │ └─ calculations.ts # Lógica de negocio: neto + veredictos
│ │ └─ types/
│ │ └─ offers-types.ts
│ │
│ └─ analytics/
│ ├─ services/
│ │ └─ analytics-service.ts
│ └─ events.ts # Constantes de nombres de eventos PostHog
│
├─ components/
│ └─ ui/ # SOLO componentes de shadcn/ui
│
├─ lib/
│ ├─ supabase-client.ts # Inicialización cliente Supabase
│ ├─ posthog-client.ts # Inicialización PostHog
│ └─ utils.ts # Utilidades compartidas entre 2+ features
│
├─ hooks/ # Solo hooks compartidos entre 2+ features
│
├─ supabase/
│ ├─ migrations/
│ └─ types/
│ └─ database.types.ts # Generado por Supabase CLI — NO editar
│
├─ docs/
│ ├─ epics/
│ ├─ baseline.md
│ ├─ prd.md
│ ├─ architecture.md
│ ├─ brief.md
│ └─ brandbook.md
│
├─ AGENTS.md
├─ SPEC.md
└─ README.md

text

### Reglas de gobernanza de carpetas

**REGLA 1 — Vertical Slice**
Todo el código de una funcionalidad vive en `/features/[nombre-del-feature]/`.
Una Historia de Usuario en Linear se implementa dentro de un feature existente
o crea uno nuevo si está justificado con un ADR.

**REGLA 2 — UI pura**
`/components/ui/` es exclusivo para componentes de shadcn/ui.
Nunca crear componentes de negocio ahí.
Componentes propios de Baseline siempre van en `/features/[feature]/components/`.

**REGLA 3 — Infraestructura compartida**
`/lib/` y `/hooks/` raíz se reservan para código compartido entre dos o más features.
Si una función solo la usa un feature, vive dentro de ese feature.
Antes de mover algo a `/lib/`, deben existir al menos dos usos reales.

**REGLA 4 — Nuevas carpetas**
Antes de crear cualquier carpeta nueva, verificar que no se resuelve dentro de
`/features/[feature]/`. No crear carpetas en raíz fuera de las definidas aquí
sin una decisión documentada en ADR.

---

## 6. Schema de datos

### 6.1 users
Perfil básico del usuario. Complementa `auth.users` de Supabase.

| Campo | Tipo | Notas |
|---|---|---|
| id | uuid | PK — igual a auth.users.id |
| email | text | not null |
| full_name | text | nullable |
| country | text | default 'CO' |
| created_at | timestamptz | default now() |
| updated_at | timestamptz | default now() |

### 6.2 financial_scenarios
Escenarios de vida (gastos mensuales por ciudad).

| Campo | Tipo | Notas |
|---|---|---|
| id | uuid | PK default gen_random_uuid() |
| user_id | uuid | FK → users.id |
| name | text | Ej: "Bogotá solo" |
| city | text | not null |
| housing | numeric | default 0 |
| daily_life | numeric | default 0 |
| commitments | numeric | default 0 |
| others | numeric | default 0 |
| total_monthly_expenses | numeric | default 0 — suma de categorías |
| is_active | boolean | default false — solo uno activo por usuario |
| created_at | timestamptz | default now() |
| updated_at | timestamptz | default now() |

### 6.3 job_offers
Cada simulación de oferta laboral vinculada a un escenario.

| Campo | Tipo | Notas |
|---|---|---|
| id | uuid | PK default gen_random_uuid() |
| user_id | uuid | FK → users.id |
| scenario_id | uuid | FK → financial_scenarios.id |
| label | text | Nombre de la oferta (opcional) |
| city | text | Ciudad de la oferta |
| gross_salary | numeric | Salario bruto mensual |
| salary_type | text | 'ordinary' o 'integral' |
| net_salary | numeric | Calculado y persistido |
| difference_abs | numeric | NETO − total_monthly_expenses |
| difference_rel | numeric | difference_abs / NETO |
| verdict | text | 'Te alcanza' / 'Te alcanza justo' / 'No te alcanza' |
| notes | text | nullable |
| created_at | timestamptz | default now() |

⚠️ Las migraciones de Supabase deben reflejar exactamente estas tablas.
Cualquier cambio estructural debe pasar por un ADR y actualización de SPEC.md.

---

## 7. Lógica de negocio financiera — REGLAS EXACTAS

### Constantes Colombia 2026
- SMMLV: COP 1.750.905
- Auxilio de transporte: COP 249.095 (aplica si salario < 2 × SMMLV)

### Salario ordinario
AUX = gross_salary < 2×SMMLV ? 249.095 : 0
IBC = gross_salary
DESC_SALUD = IBC × 0.04
DESC_PENSION = IBC × 0.04
NETO = gross_salary + AUX − DESC_SALUD − DESC_PENSION

text

### Salario integral
IBC = gross_salary × 0.70
DESC_SALUD = IBC × 0.04
DESC_PENSION = IBC × 0.04
AUX = 0
NETO = gross_salary − DESC_SALUD − DESC_PENSION

text

### Veredicto
difference_abs = NETO − total_monthly_expenses
difference_rel = difference_abs / NETO

"No te alcanza" → difference_abs < 0
"Te alcanza justo" → difference_abs ≥ 0 AND (difference_rel < 0.15 OR difference_abs < 2×SMMLV)
"Te alcanza" → difference_abs ≥ 0 AND difference_rel ≥ 0.15 AND difference_abs ≥ 2×SMMLV

text

Estas fórmulas son la fuente de verdad. Viven implementadas en
`/features/offers/services/calculations.ts`. No deben reinterpretarse.

---

## 8. Nomenclatura oficial de pantallas y componentes

### Pantallas (App Router)
| Ruta | Descripción |
|---|---|
| `(marketing)/page.tsx` | Landing pública |
| `(app)/page.tsx` | Dashboard principal autenticado |
| `(app)/scenarios/page.tsx` | Lista y gestión de escenarios |
| `(app)/scenarios/new/page.tsx` | Crear/editar escenario |
| `(app)/offers/page.tsx` | Lista de ofertas simuladas |
| `(app)/offers/[offerId]/page.tsx` | Detalle de oferta simulada |
| `(app)/offers/compare/page.tsx` | Comparador de hasta 3 ofertas |

### Componentes clave
| Componente | Ubicación |
|---|---|
| scenario-form.tsx | features/scenarios/components/ |
| scenario-list.tsx | features/scenarios/components/ |
| scenario-summary-card.tsx | features/scenarios/components/ |
| offer-form.tsx | features/offers/components/ |
| offer-result-card.tsx | features/offers/components/ |
| offers-table.tsx | features/offers/components/ |

El agente debe respetar estos nombres o extenderlos de forma consistente.
Nunca inventar nomenclaturas paralelas.

---

## 9. Analítica — Eventos PostHog

| Evento | Cuándo dispararlo |
|---|---|
| `onboarding_started` | Usuario entra por primera vez |
| `signup_completed` | Usuario completa el registro |
| `scenario_created` | Usuario completa un escenario de vida |
| `offer_simulated` | Usuario simula una oferta laboral |
| `ah_moment_reached` | Usuario ve el veredicto de una oferta |
| `offers_compared` | Usuario usa el comparador de 3 ofertas |

Implementados en `/features/analytics/events.ts`.
No renombrar estos eventos sin actualizar SPEC.md.

---

## 10. Funcionalidades implementadas

> Se actualiza al cierre de cada Historia de Usuario.
> Formato: ✅ F00X — Nombre de la funcionalidad (LINEAR-ID)

✅ F00.0 — Setup base de datos Supabase (N/A - Pre-requisito)
✅ F001 — Landing Value Proposition + Waitlist (BAS-15)
✅ F002 — Infraestructura Supabase (Tablas & Cliente) (PICA-06)
✅ F003 — Autenticación Magic Link & Protección de rutas (PICA-01)
✅ F004 — Gestión de Escenarios de Vida (PICA-02) (BAS-25..29)

---

---

## 11. Funcionalidades en desarrollo

> Vinculado al sprint actual en Linear.
> El agente marca aquí qué historias están en curso.

🏗️ PICA-03 — Simulación de ofertas (Próximo)

---

## 12. Funcionalidades pendientes

Backlog alineado con PRD v1.0:

- Autenticación con magic link
- Onboarding post-login
- Crear escenario de vida
- Gestionar múltiples escenarios y escenario activo
- Simular oferta ordinaria e integral
- Comparador de hasta 3 ofertas
- Integración PostHog
- Estados de error y carga en todos los flujos
- Mobile-first responsive (640px)
- Activar RLS antes de abrir beta pública

---

## 13. Architecture Decision Records (ADR)

Formato por entrada:
- **Decisión tomada:**
- **Contexto que la motivó:**
- **Alternativas evaluadas:**
- **Consecuencias de esta decisión:**
- **Estado:** Proposed / Accepted / Deprecated / Superseded

---

**ADR-001 — Vertical Slice como arquitectura principal**
- Decisión: Todo el código de un feature vive en `/features/[nombre]/`
- Contexto: Facilita el trabajo de agentes de IA que operan feature por feature
- Alternativas: Feature folders planos, arquitectura por tipo (components/services/hooks)
- Consecuencias: Mayor claridad de scope por tarea; requiere disciplina en /lib/
- Estado: Accepted

**ADR-002 — Persistir campos calculados en job_offers**
- Decisión: net_salary, difference_abs, difference_rel y verdict se calculan una vez y se guardan en la BD
- Contexto: Evita recalcular en cada lectura; simplifica queries del comparador
- Alternativas: Calcular en runtime en cada lectura
- Consecuencias: Si cambian las constantes (SMMLV), los registros históricos no se recalculan automáticamente
- Estado: Accepted

**ADR-003 — RLS desactivado durante la PoC**
- Decisión: Row Level Security de Supabase desactivado en beta cerrada
- Contexto: Beta cerrada de 10 usuarios de confianza; RLS mal configurado genera errores silenciosos difíciles de diagnosticar
- Alternativas: Activar RLS desde el inicio
- Consecuencias: Se activa obligatoriamente antes de abrir al público general
- Estado: Accepted

**ADR-004 — Protección de rama main en GitHub**
- Decisión: La rama main está protegida con reglas estrictas de merge
- Contexto: En vibe coding, un push directo a main con código roto
  puede romper producción sin posibilidad de rollback limpio
- Configuración aplicada en GitHub Settings → Branches → main:
  - Require pull request before merging ✅
  - Require at least 1 approval ✅
  - Require status checks to pass before merging ✅
  - Do not allow bypassing these settings ✅
  - Block force pushes ✅
- Procedimiento de rollback si algo falla:
  1. No hacer merge del PR con errores
  2. Cerrar el PR sin mergear
  3. Eliminar la rama del feature
  4. Crear nueva rama desde main limpio
  5. Mover el issue en Linear de vuelta a "In Progress"
- Consecuencias: Nadie hace push directo a main. Nunca.
- Estado: Accepted


---

## 14. Convenciones de código

- TypeScript en todos los archivos `.ts` y `.tsx` — sin strict mode
- Nombres de archivos en `kebab-case`
- Hooks comienzan con `use`
- Servicios en `/services/` no tocan UI directamente
- Lógica de cálculo centralizada en `features/offers/services/calculations.ts`
- Solo clases de Tailwind — nunca CSS inline ni archivos `.css` nuevos
- Paleta oficial: Primary `#3B82F6` · Secondary `#10B981` · Accent `#F59E0B` · Destructive `#EF4444`
- Mobile-first: diseñar primero para 640px
- Accesibilidad: contraste mínimo 4.5:1, navegación por teclado

---

## 15. Variables de entorno requeridas

NEXT_PUBLIC_SUPABASE_URL → URL del proyecto Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY → Clave pública de Supabase
SUPABASE_SERVICE_ROLE_KEY → Solo en servidor, nunca en cliente
NEXT_PUBLIC_POSTHOG_API_KEY → Clave de PostHog
NEXT_PUBLIC_POSTHOG_HOST → Host de PostHog

text

Todas viven en `.env.local` — excluido del repositorio.
Nunca exponer en código, commits ni en el chat con el agente.

---

## 16. Cómo correr el proyecto localmente

```bash
git clone https://github.com/soymanuelosorio/baseline.git
cd baseline
npm install
cp .env.example .env.local   # Completar con credenciales reales
npm run dev                  # Disponible en http://localhost:3000
17. Cómo hacer deploy
Deploy automático a Vercel en cada merge a main

Variables de entorno configuradas en panel de Vercel

No se hace deploy desde ramas feature/

Verificar que el build pase sin errores antes de mergear

Última actualización: 3 de marzo de 2026
Actualizar al cierre de cada sesión de desarrollo.