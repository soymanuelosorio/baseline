ÉPICA-01 — Autenticación y cuenta básica
Descripción:
Todo lo necesario para que un usuario cree cuenta, inicie sesión y acceda de forma segura a las partes privadas de Baseline usando Supabase Auth.

Objetivo de negocio:
Permitir que solo usuarios autenticados creen escenarios y simulen ofertas, protegiendo sus datos financieros.

Prioridad: Alta.
​

HU-01.1 — Registro de usuario por email
Como usuario nuevo

Quiero registrarme con mi email y una contraseña

Para crear mi cuenta y empezar a usar Baseline

Criterios de aceptación:

Given que estoy en la pantalla de registro

When ingreso un email válido y una contraseña que cumpla las reglas mínimas (ej. ≥8 caracteres)

Then se crea un usuario en Supabase Auth y un registro asociado en la tabla users con id, email, created_at.

And si el email ya existe, veo un mensaje “Este correo ya está registrado, intenta iniciar sesión.”

HU-01.2 — Inicio de sesión
Como usuario existente

Quiero iniciar sesión con mi email y contraseña

Para acceder a mis escenarios y ofertas

Criterios de aceptación:

Given que estoy en la pantalla de login

When ingreso un email y contraseña correctos

Then se crea una sesión válida en Supabase Auth

And soy redirigido al dashboard autenticado.

When las credenciales son incorrectas

Then veo un mensaje “Correo o contraseña incorrectos” sin revelar cuál de los dos falló.

HU-01.3 — Cerrar sesión
Como usuario autenticado

Quiero poder cerrar sesión

Para asegurar que nadie más use mi cuenta en ese dispositivo

Criterios de aceptación:

Given que estoy autenticado y veo el dashboard

When hago clic en “Cerrar sesión” en el menú de usuario

Then la sesión en Supabase Auth se invalida

And soy redirigido a la landing pública.

HU-01.4 — Proteger rutas autenticadas
Como usuario

Quiero que mis datos solo se vean si estoy logueado

Para mantener privada mi información financiera

Criterios de aceptación:

Given que intento acceder a una ruta del área autenticada (dashboard, escenarios, ofertas) sin sesión válida

When navego a esas URLs

Then soy redirigido a la pantalla de login.
​

Given que un usuario intenta acceder a escenarios u ofertas que no son suyos vía URL

When el backend recibe la petición

Then solo devuelve datos donde user_id = auth.uid() (cuando se active RLS/reglas de autorización).

HU-01.5 — Mostrar estado de usuario en la UI
Como usuario autenticado

Quiero ver que estoy logueado y acceder fácilmente a opciones de cuenta

Para orientarme dentro de la app

Criterios de aceptación:

Given que tengo sesión activa

When veo el layout autenticado

Then aparece en el header un indicador con mi email o iniciales y un menú desplegable con al menos la opción “Cerrar sesión”.

