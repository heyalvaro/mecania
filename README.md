# MecanIA — Dashboard (Next.js + Supabase)

Dashboard de métricas para el agente de voz MecanIA. Funciona con **datos de ejemplo desde el primer momento** (sin configurar nada); en cuanto exista un proyecto Supabase con datos reales sincronizados desde n8n, los lee automáticamente.

## Levantar en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000 — verás el dashboard con datos de ejemplo (aviso amarillo "Mostrando datos de ejemplo").

## Conectar a Supabase real

1. Crea (o usa) el proyecto Supabase del PoC.
2. En el **SQL Editor**, ejecuta en orden:
   - `supabase/migrations/0001_init.sql` (esquema: `talleres`, `llamadas`, `citas`, `usuarios_taller` + RLS)
   - `supabase/seed.sql` (crea 2 talleres de ejemplo)
3. Copia `.env.example` a `.env.local` y rellena con los valores de **Project Settings > API**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Crea un usuario en **Authentication → Users → Add user** (con "Auto Confirm User") y asócialo a un taller insertando una fila en `usuarios_taller` (`user_id`, `taller_id`, `rol: 'owner'`) — ver comentario en `supabase/seed.sql`. **Sin esto, RLS bloquea todas las lecturas y el dashboard siempre mostrará datos de ejemplo**, aunque haya filas reales en `llamadas`/`citas`.
5. Reinicia `npm run dev`, entra en `/login` con ese usuario. Si hay talleres pero aún no hay llamadas, el dashboard sigue mostrando datos de ejemplo sobre el taller real (mismo aviso). En cuanto el Workflow B de n8n inserte filas en `llamadas` con ese `taller_id`, el aviso desaparece y se ven las métricas reales.

## Conectar n8n (Workflow B)

El nodo "Guardar en Supabase" debe insertar en la tabla `llamadas` (no en `llamadas_recordatorio`), incluyendo `taller_id` (el `id` del taller creado en el paso 2) y `iniciada_at`. Usa la **service_role key** de Supabase solo en n8n — nunca en este proyecto.

## Estructura

- `app/login/` — página de login (Supabase Auth)
- `app/(dashboard)/` — páginas protegidas (Inicio, Llamadas, Citas, Agente IA, Configuración) + layout con sidebar y botón de cerrar sesión
- `middleware.ts` + `lib/supabase/middleware.ts` — refresca la sesión y redirige a `/login` si no hay usuario autenticado (se desactiva solo si Supabase no está configurado, para no romper el modo demo local)
- `lib/auth-actions.ts` — server actions `login` / `logout`
- `components/` — tarjetas de métricas, gráfica de hora pico, tabla de llamadas, sidebar
- `lib/metrics.ts` — cálculo de métricas (total, citas, fuera de horario según `hora_corte` del taller, duración media, hora pico)
- `lib/data.ts` — carga de datos (Supabase real o demo según configuración)
- `lib/mockData.ts` — generador de datos de ejemplo
- `supabase/` — migraciones SQL y seed (`0001_init.sql` esquema + RLS, `0002_talleres_update_policy.sql` permite editar el taller propio)

## Pendiente (no bloqueante para el demo)

- Sincronizar citas reales desde Google Calendar a la tabla `citas` (la página `/citas` ya lee de Supabase con el mismo fallback a datos de ejemplo que el resto del dashboard, pero hoy nada escribe en `citas` — solo Workflow A registra en `llamadas`).
- Gestión de usuarios/roles desde la UI (hoy `usuarios_taller` se gestiona por SQL).
