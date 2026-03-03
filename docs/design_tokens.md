DESIGN_TOKENS.md — Baseline v1.0
Para usar directamente en Tailwind/shadcn/ui

css
/* COLORS — Paleta oficial */
:root {
  --primary: #3B82F6;     /* Azul confianza (Stripe-like) */
  --primary-fg: #FFFFFF;
  --secondary: #10B981;   /* Verde éxito */
  --secondary-fg: #FFFFFF;
  --accent: #F59E0B;      /* Amarillo atención */
  --accent-fg: #1F2937;
  --destructive: #EF4444; /* Rojo error */
  --neutral-50: #F9FAFB;
  --neutral-950: #030712;
}

/* TIPO — Inter / SF Pro */
--font-sans: 'Inter', ui-sans-serif, system-ui;
--font-mono: 'SF Mono', Monaco, monospace;

/* ESPACIADO — Scale consistente */
--spacing-xs: 0.5rem;
--spacing-sm: 0.75rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
--spacing-2xl: 3rem;

/* SOMBRA — Sutil, profesional */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);

/* BORDES — Redondeados suaves */
--radius-sm: 0.375rem;
--radius-md: 0.5rem;
--radius-lg: 0.75rem;
Componentes base obligatorios (shadcn/ui):

text
- Button (primary, secondary, destructive)
- Card (con header + content + footer)
- Input (con label + helper text)
- Table (con sortable headers)
- Badge (success, warning, error)
- Tooltip (para explicaciones de campos)
- Progress (para onboarding)
Reglas de UI obligatorias:

text
1. Cada input financiero: label + input + helper text (ej: "Salario bruto mensual")
2. Cada resultado: Card grande con veredicto bold + breakdown colapsable
3. Colores solo de la paleta oficial. Sin excepciones.
4. Mobile-first: funciona perfecto en < 640px
5. Accesibilidad: contraste ≥ 4.5:1, keyboard nav

