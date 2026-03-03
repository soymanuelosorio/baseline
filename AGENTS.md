## AGENTS.md — Versión final simplificada

```markdown
# AGENTS.md — Baseline

---

## Regla de integridad de la especificación

Si durante el desarrollo de una historia identificas que la spec original
estaba incompleta o era incorrecta, DETÉN el desarrollo inmediatamente.

Notifícame con este formato exacto:

  "⚠️ Spec desactualizada detectada
   Historia: [LINEAR-ID]
   Problema: [qué dice la spec vs. qué revela la implementación]
   Propuesta: [cómo debería actualizarse]"

No adaptes el código a una realidad que la spec no reconoce.
Espera aprobación explícita antes de continuar.

---

## Convención de commits

tipo(LINEAR-ID): descripción corta

text

Usar `Closes LINEAR-ID` para cierre automático de issues en Linear.

Tipos: `feat` · `fix` · `refactor` · `docs` · `style` · `chore`

---

## Restricciones de seguridad

- Nunca exponer variables de entorno en el código ni en el chat
- Toda credencial vive en `.env.local`
- `.env.local` nunca va al repositorio

---

## Lo que nunca tocar sin aprobación explícita

- `/components/ui/` → exclusivo de shadcn/ui
- `/supabase/migrations/` → migraciones pasadas son inmutables
- `database.types.ts` → generado por Supabase CLI, no editar manualmente