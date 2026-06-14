-- Optimiza las políticas RLS para evaluar auth.uid() una sola vez por consulta
-- en lugar de una vez por fila (recomendación del linter de seguridad/rendimiento
-- de Supabase: "Auth RLS Initialization Plan").
-- Aplicada directamente en el proyecto `mecania` el 13 jun.

alter policy "Ver mis talleres"
  on public.talleres
  using (
    id in (
      select taller_id from public.usuarios_taller
      where user_id = (select auth.uid())
    )
  );

alter policy "Editar mi taller"
  on public.talleres
  using (
    id in (
      select taller_id from public.usuarios_taller
      where user_id = (select auth.uid()) and rol in ('owner', 'admin')
    )
  )
  with check (
    id in (
      select taller_id from public.usuarios_taller
      where user_id = (select auth.uid()) and rol in ('owner', 'admin')
    )
  );

alter policy "Ver llamadas de mis talleres"
  on public.llamadas
  using (
    taller_id in (
      select taller_id from public.usuarios_taller
      where user_id = (select auth.uid())
    )
  );

alter policy "Ver citas de mis talleres"
  on public.citas
  using (
    taller_id in (
      select taller_id from public.usuarios_taller
      where user_id = (select auth.uid())
    )
  );

alter policy "Ver mis asociaciones de taller"
  on public.usuarios_taller
  using (
    user_id = (select auth.uid())
  );

-- Índice que faltaba en la FK usuarios_taller.taller_id
create index if not exists idx_usuarios_taller_taller_id
  on public.usuarios_taller (taller_id);
