-- Convierte el tenant en una DEMO genérica: quita el nombre del bar original de la carta
-- y de la ficha del cliente. Solo afecta al tenant de la demo (cliente_id de abajo).
-- Ejecutar a mano en el SQL Editor de Supabase.

update restaurant.productos p set nombre = v.nuevo
from (values
  ('f01b0a48-e120-46d8-ae62-b28bd20f0d4c'::uuid, 'Paloma'),
  ('930d3fae-9ccf-440a-a25d-ec892382a6ac'::uuid, 'Paloma Mexicana'),
  ('91b8f622-980d-40b8-81ac-0fca990c6ee9'::uuid, 'Spritz de Pomelo'),
  ('79cf4c5e-d787-49f2-9037-810f0644ab07'::uuid, 'Nachos de la Casa'),
  ('6c12d18f-da9f-4066-8060-52cc6a7972a3'::uuid, 'Ensalada de la Casa'),
  ('089bc9c5-caef-47ef-86f3-cc0cf849c65e'::uuid, 'Copa Caramelo (especial casa)'),
  ('2d9eed99-bee2-4656-850c-e45fffa1f401'::uuid, 'Tosta de la Casa')
) as v(id, nuevo)
where p.id = v.id
  and p.cliente_id = 'e73669e4-7951-41f0-aa9a-16b391d0015c'::uuid;

update public.clientes
set nombre_negocio = 'Bar de Cócteles',
    slug = 'bar-de-cocteles',
    contacto_telefono = null,
    updated_at = now()
where id = 'e73669e4-7951-41f0-aa9a-16b391d0015c'::uuid;

-- Comprobación: debe devolver 0 filas.
select nombre from restaurant.productos
where cliente_id = 'e73669e4-7951-41f0-aa9a-16b391d0015c'::uuid and nombre ~* 'palomita';
