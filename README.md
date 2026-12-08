# Bar de Cócteles — web y software de gestión para restaurantes

Proyecto de demostración de
[LocalIA Soluciones Digitales](https://github.com/LocalIA-Soluciones-Digitales): web pública
de un bar/restaurante ficticio con carta digital, pedidos en mesa por QR, reservas y opiniones,
más el panel de gestión (TPV de barra y salón, cocina en vivo, carta, mesas, reservas,
fidelización, informes de ventas y TicketBAI).

Todos los datos del negocio (nombre, NIF, dirección, teléfono, redes) son ficticios y están en
`SITE` (`src/lib/constants.ts`). Para adaptar la demo a un restaurante real basta con cambiar
ese objeto, el logo (`public/images/logo.png`, `app/icon.png`, `app/apple-icon.png`) y la carta
desde el panel.

Ver [`ARCHITECTURE.md`](./ARCHITECTURE.md) para la auditoría de la
infraestructura compartida (Supabase multi-tenant de LocalIA), el estado
actual del proyecto y las fases de desarrollo.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Supabase (Postgres, Auth, Storage, Realtime) — proyecto compartido de LocalIA
- Stripe Checkout + Webhooks
- Vercel

## Desarrollo

```bash
npm install
npm run dev
```

Copia `.env.example` a `.env.local` y rellena las variables (ver
`ARCHITECTURE.md` §7 para el detalle de cada una).

## Funcionalidad

Web pública con identidad visual oscura y flujo de pedido en mesa con dos
modos ("juntos" o cada comensal por separado, con reparto de cuenta y pago
individual real por Stripe) — ver `ARCHITECTURE.md` §16.
