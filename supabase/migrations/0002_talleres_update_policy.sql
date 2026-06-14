-- Permite a usuarios owner/admin de un taller editar los datos de ese taller
-- (necesario para el formulario de Configuración del dashboard).
create policy "Editar mi taller"
  on public.talleres
  for update
  to public
  using (
    id in (
      select taller_id from public.usuarios_taller
      where user_id = auth.uid() and rol in ('owner', 'admin')
    )
  )
  with check (
    id in (
      select taller_id from public.usuarios_taller
      where user_id = auth.uid() and rol in ('owner', 'admin')
    )
  );
