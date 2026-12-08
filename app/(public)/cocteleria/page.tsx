import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { getCartaClientes, getCategorias } from "@/lib/restaurant/queries";
import { CategoryMenu } from "@/components/menu/CategoryMenu";
import { buildMenuJsonLd } from "@/lib/restaurant/menu-jsonld";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Coctelería",
  description: "Coctelería de autor: clásicos bien ejecutados y cócteles de la casa.",
};

export default async function CocteleriaPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const [{ product }, categorias, productos] = await Promise.all([
    searchParams,
    getCategorias(),
    getCartaClientes(),
  ]);
  const bebidas = categorias.filter((categoria) => categoria.tipo === "bebida");
  const menuJsonLd = buildMenuJsonLd(bebidas, productos, `Coctelería — ${SITE.name}`);

  return (
    <div className="mx-auto max-w-4xl px-6 py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <p className="text-xs uppercase tracking-widest2 text-noche-primary">Coctelería</p>
      <h1 className="mt-4 font-display text-5xl text-noche-ink">De la barra</h1>
      <p className="mt-4 max-w-lg text-noche-ink-muted">
        Clásicos bien ejecutados y la casa: nuestro cóctel insignia, con jimador
        reposado, pomelo y soda. ¿Buscas el picoteo? Está en{" "}
        <a href="/carta" className="underline underline-offset-2 hover:text-noche-primary">
          Carta
        </a>
        .
      </p>

      <div className="mt-8">
        <CategoryMenu categorias={bebidas} productos={productos} highlightProductId={product} />
      </div>
    </div>
  );
}
