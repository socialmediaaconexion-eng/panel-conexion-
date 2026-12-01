-- ALMA: precio único USD 74 (decisión de Fer, 30-nov-2026; antes USD 45).
-- La landing /workshop, /workshop/comprar, la barra fija, las preguntas frecuentes y el monto del link de Bold
-- leen cursos.precio_usd: con este cambio todo pasa a USD 74 sin tocar el código.
-- precio_cop se deja como está (en producción va vacío desde el 20-nov: todos pagan en USD con tarjeta).
-- Equivale a cambiar «Precio USD» en Panel → Workshop → Contenido. Se aplica a mano en el SQL Editor de Supabase.
update cursos set precio_usd = 74 where slug = 'alma';
