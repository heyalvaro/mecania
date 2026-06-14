-- Datos de ejemplo para ver el dashboard poblado.
-- Ejecutar después de 0001_init.sql.
-- Sustituye el taller_id en n8n por el que se genere aquí (consulta `select id from talleres;`).

insert into talleres (nombre, tipo, telefono, hora_corte, horario_apertura, horario_cierre)
values
  ('Taller Demo Mecánica', 'mecanica', '+34900000001', '15:00', '09:00', '19:00'),
  ('Recambios Demo', 'recambios', '+34900000002', '14:00', '08:30', '18:00');

-- Tras conectar el taller real al usuario que hará login en el dashboard:
-- insert into usuarios_taller (user_id, taller_id, rol)
-- values ('<uuid del usuario en auth.users>', '<uuid del taller>', 'owner');

-- Llamadas de ejemplo para el taller de mecánica (ajusta el taller_id real):
-- insert into llamadas (taller_id, call_id, direccion, estado, duracion_ms, categoria, iniciada_at)
-- select
--   '<uuid del taller>',
--   'demo-' || gs,
--   case when random() > 0.3 then 'saliente' else 'entrante' end,
--   (array['completada','completada','completada','no_contesta','fallida'])[ceil(random()*5)]::estado_llamada,
--   (60000 + random()*300000)::int,
--   (array['cita','presupuesto','estado_vehiculo','consulta','otro'])[ceil(random()*5)],
--   now() - (random() * interval '14 days') - (random() * interval '10 hours')
-- from generate_series(1, 60) as gs;
