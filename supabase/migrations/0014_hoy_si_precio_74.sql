-- HOY SÍ mantiene "el mismo precio de ALMA": pasa de USD 45 a USD 74 (decisión del 1-dic-2026).
-- La venta sigue cerrada (cursos.activo = false y HOYSI.ventaAbierta = false) hasta que Fer y Alex confirmen la edición.
update cursos set precio_usd = 74 where slug = 'hoy-si';
