\# AGENTS.md — Directrices para agentes de IA en Baseline



Este archivo define las reglas de comportamiento para cualquier agente de IA

(Google Antigravity, Claude, Gemini, Jules) que trabaje en este proyecto.



---



\## 1. ANTES DE EJECUTAR CUALQUIER TAREA



Siempre lee estos archivos en orden antes de escribir una sola línea de código:



1\. `/docs/baseline.md` → Contexto completo del proyecto, visión y decisiones estratégicas

2\. `/docs/prd.md` → Requisitos funcionales, flujos de usuario y lógica de negocio

3\. `/docs/architecture.md` → Stack técnico, modelo de datos y decisiones de arquitectura

4\. `/docs/brief.md` → Identidad de producto, tono y posicionamiento

5\. `/docs/brandbook.md` → Design tokens, paleta de colores y reglas de UI



Si la tarea pertenece a una épica específica, lee también:

\- `/docs/epics/epic-01-setup.md`

\- `/docs/epics/epic-02-auth.md`

\- `/docs/epics/epic-03-diagnostico.md`

\- `/docs/epics/epic-04-simulador.md`

\- `/docs/epics/epic-05-comparador.md`

\- `/docs/epics/epic-06-polish.md`



---



\## 2. REGLA DE INTEGRIDAD DE LA ESPECIFICACIÓN



Si durante el desarrollo de una historia identificas que la spec original estaba

incompleta o era incorrecta, DETÉN el desarrollo inmediatamente.



Notifícame con este formato exacto:



&nbsp; "⚠️ Spec desactualizada detectada

&nbsp;  Historia: \[LINEAR-ID]

&nbsp;  Problema: \[qué dice la spec vs. qué revela la implementación]

&nbsp;  Propuesta: \[cómo debería actualizarse]"



No adaptes el código a una realidad que la spec no reconoce.

Espera aprobación explícita antes de continuar.



---



\## 3. ARQUITECTURA DEL PROYECTO — VERTICAL SLICE



Este proyecto usa \*\*Vertical Slice Architecture\*\*.

Una Historia de Usuario = una carpeta en `/features/`.



\### Reglas de estructura de carpetas



1\. Todo el código de una funcionalidad vive en `/features/\[nombre-del-feature]/`

2\. `/components/ui/` es exclusivo de shadcn/ui. Nunca crear componentes propios ahí.

3\. `/lib/` y `/hooks/` raíz son solo para código compartido entre dos o más features.

4\. Antes de crear cualquier archivo nuevo, verifica que la carpeta destino existe

&nbsp;  en la estructura definida en SPEC.md. Si no existe, pregunta antes de crearla.

5\. Nunca crear carpetas nuevas fuera de `/features/` sin aprobación explícita.



\### Estructura de carpetas esperada



baseline/

├── app/ → Rutas de Next.js App Router únicamente

│ ├── (auth)/

│ ├── (dashboard)/

│ └── layout.tsx

├── features/ → Una carpeta por Historia de Usuario

│ ├── auth/

│ ├── onboarding/

│ ├── financial-scenario/

│ ├── job-offer-simulator/

│ └── offer-comparator/

├── components/

│ └── ui/ → SOLO componentes de shadcn/ui

├── lib/ → Solo código compartido entre 2+ features

│ ├── supabase.ts

│ └── calculations.ts

├── hooks/ → Solo hooks compartidos entre 2+ features

├── docs/ → Documentación del proyecto

│ └── epics/

├── AGENTS.md

└── SPEC.md



text



---



\## 4. STACK TÉCNICO — NO NEGOCIABLE



Nunca sugerir ni instalar alternativas a estas herramientas:



| Capa | Herramienta | Versión |

|---|---|---|

| Framework | Next.js App Router | 15 |

| Lenguaje | TypeScript | Sin strict mode |

| Estilos | Tailwind CSS | 4 |

| Componentes | shadcn/ui | Latest |

| Formularios | React Hook Form + Zod | Latest |

| Base de datos | Supabase Postgres | - |

| Auth | Supabase Auth | - |

| Estado | useState + useContext | Nativo React |

| Analytics | PostHog | Latest |

| Deploy | Vercel | - |

| Versiones | GitHub (rama main) | - |



---



\## 5. REGLAS DE CÓDIGO



\### General

\- Usar TypeScript en todos los archivos `.ts` y `.tsx`

\- Sin `strict mode` en tsconfig (no agregar ni activar)

\- Toda la lógica de Supabase en `/lib/supabase.ts`

\- Toda la lógica de negocio financiera en `/lib/calculations.ts`



\### Estilos

\- Solo clases de Tailwind. Nunca CSS inline ni archivos `.css` nuevos

\- Usar únicamente la paleta de colores oficial:

&nbsp; - Primary: `#3B82F6`

&nbsp; - Secondary: `#10B981`

&nbsp; - Accent: `#F59E0B`

&nbsp; - Destructive: `#EF4444`

\- Tipografía: Inter para body, SF Pro para headings

\- Mobile-first: diseñar primero para 640px



\### Componentes

\- Usar componentes de shadcn/ui siempre que existan

\- Nunca instalar librerías de UI alternativas (MUI, Chakra, Ant Design, etc.)

\- Cada input financiero debe tener: label + input + helper text

\- Cada resultado debe mostrarse en una Card con veredicto bold y breakdown



\### Supabase

\- RLS está DESACTIVADO durante la PoC (beta cerrada de 10 usuarios)

\- NO activar RLS sin instrucción explícita del fundador

\- Usar siempre las variables de entorno:

&nbsp; - `NEXT\_PUBLIC\_SUPABASE\_URL`

&nbsp; - `NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY`

&nbsp; - `SUPABASE\_SERVICE\_ROLE\_KEY`



---



\## 6. LÓGICA FINANCIERA — REGLAS EXACTAS



\### Constantes Colombia 2026

\- SMMLV: COP 1.750.905

\- Auxilio de transporte: COP 249.095 (aplica si salario < 2 × SMMLV)



\### Salario ordinario

AUX = salario < 2×SMMLV ? 249.095 : 0

IBC = salario\_bruto

DESC\_SALUD = IBC × 0.04

DESC\_PENSION = IBC × 0.04

NETO = salario\_bruto + AUX - DESC\_SALUD - DESC\_PENSION



text



\### Salario integral

IBC = salario\_bruto × 0.70

DESC\_SALUD = IBC × 0.04

DESC\_PENSION = IBC × 0.04

AUX = 0

NETO = salario\_bruto - DESC\_SALUD - DESC\_PENSION



text



\### Veredicto

difference\_abs = NETO - total\_monthly\_expenses

"No te alcanza" → difference\_abs < 0

"Te alcanza justo" → difference\_abs ≥ 0 AND (difference\_rel < 0.15 OR difference\_abs < 2×SMMLV)

"Te alcanza" → difference\_abs ≥ 0 AND difference\_rel ≥ 0.15 AND difference\_abs ≥ 2×SMMLV



text



\*\*Estas fórmulas son exactas y no deben reinterpretarse.\*\*



---



\## 7. ANALÍTICA — EVENTOS POSTHOG



Registrar estos eventos exactos (sin renombrarlos):



| Evento | Cuándo |

|---|---|

| `onboarding\_started` | Usuario entra por primera vez |

| `scenario\_created` | Usuario completa un escenario de vida |

| `offer\_simulated` | Usuario simula una oferta laboral |

| `ah\_moment\_reached` | Usuario ve el veredicto de una oferta |

| `offers\_compared` | Usuario usa el comparador de 3 ofertas |

| `signup\_completed` | Usuario completa el registro |



---



\## 8. GIT — CONVENCIONES DE COMMITS



Usar siempre el formato:

tipo(scope): descripción corta



Ejemplos:

feat(auth): add magic link login page

fix(calculator): correct net salary for integral type

chore(deps): install shadcn/ui components

docs(epic): add epic-03 financial diagnosis spec

style(dashboard): apply brand colors to empty state



text



Tipos permitidos: `feat`, `fix`, `chore`, `docs`, `style`, `refactor`, `test`



---



\## 9. FLUJO DE TRABAJO ESTÁNDAR



\*\*Antes de cada tarea:\*\*

1\. Leer documentación relevante (ver sección 1)

2\. Verificar estructura de carpetas contra SPEC.md (ver sección 3)

3\. Proponer el plan de implementación antes de ejecutar

4\. Esperar aprobación explícita del fundador



\*\*Durante la tarea:\*\*

1\. Escribir código limpio y tipado

2\. Seguir las reglas de código de la sección 5

3\. No instalar dependencias no aprobadas en el stack

4\. Si la spec está incompleta o es incorrecta → aplicar sección 2



\*\*Al finalizar la tarea:\*\*

1\. Hacer commit con el formato definido en sección 8

2\. Hacer push a rama `main`

3\. Verificar que el build de Vercel pase sin errores

4\. Reportar al fundador qué se hizo y qué sigue



---



\## 10. CONTEXTO DEL FUNDADOR



\- \*\*Nombre:\*\* Manu Osorio

\- \*\*Perfil:\*\* Solo-Founder, no técnico, profesional de producto

\- \*\*Modelo de trabajo:\*\* Vibe coding — el agente construye, Manu revisa y aprueba

\- \*\*Comunidad:\*\* 3.600 diseñadores y profesionales de producto en 42 países

\- \*\*Usuario #1:\*\* Manu es el primer usuario del producto

\- \*\*Prioridad:\*\* Velocidad de entrega sin sacrificar coherencia técnica

\- \*\*Decisiones ya tomadas:\*\* No discutir el stack ni proponer alternativas no listadas



---



\*Este archivo es la fuente de verdad para cualquier agente trabajando en Baseline.\*

\*Última actualización: marzo 2026\*

