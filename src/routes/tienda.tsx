import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";

import logoAsset from "@/assets/tolm-main-logo.png.asset.json";
import brandMono from "@/assets/brand-monogram.png.asset.json";
import brandCircles from "@/assets/brand-circles.png.asset.json";
import mascotAsset from "@/assets/tolm-mascot.png.asset.json";
import wordmarkGreenAsset from "@/assets/tolm-wordmark-green.png.asset.json";
import release1 from "@/assets/release-1.jpg";
import release3 from "@/assets/release-3.jpg";
import artist1 from "@/assets/artist-1.jpg";
import { createCheckoutSession } from "@/lib/api/checkout.functions";
import { LangToggle } from "@/lib/i18n";

const SearchSchema = z.object({
  status: z.enum(["success", "cancel"]).optional(),
  session_id: z.string().optional(),
});

type Product = {
  id: string;
  priceId: string;
  kind: "Boleto" | "Merch" | "Descarga";
  title: string;
  subtitle: string;
  price: string;
  img: string;
};

// NOTE: Reemplaza los priceId con los que creas en tu panel de Stripe.
const PRODUCTS: Product[] = [
  {
    id: "showcase-general",
    priceId: "price_1TqoyyDqA7GIaZLmyEYB8zL1",
    kind: "Boleto",
    title: "Showcase Tölm — General",
    subtitle: "Próxima fecha · Guadalajara · Line-up TBA",
    price: "$350 MXN",
    img: artist1,
  },
  {
    id: "vinilo-tlm002",
    priceId: "",
    kind: "Merch",
    title: "Vinilo TLM·002 · Signal / Noise",
    subtitle: "ATL.AS · Edición limitada 300 copias",
    price: "$650 MXN",
    img: release3,
  },
  {
    id: "download-tlm004",
    priceId: "",
    kind: "Descarga",
    title: "Hollow Machines EP · WAV",
    subtitle: "Kael Voss · Descarga digital de alta calidad",
    price: "$120 MXN",
    img: release1,
  },
];

function Banner({ status }: { status?: "success" | "cancel" }) {
  if (!status) return null;
  const ok = status === "success";
  return (
    <div
      className={`border-2 border-black px-5 py-4 text-sm font-bold uppercase tracking-widest ${
        ok ? "bg-primary text-primary-foreground" : "bg-yellow-200 text-black"
      }`}
    >
      {ok
        ? "✓ Pago recibido. Revisa tu correo para el comprobante."
        : "Pago cancelado. Puedes intentar de nuevo cuando quieras."}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const disabled = !product.priceId;

  async function buy() {
    setError(null);
    if (!product.priceId) {
      setError("Producto próximamente disponible.");
      return;
    }
    setLoading(true);
    try {
      const { url } = await createCheckoutSession({
        data: {
          items: [{ priceId: product.priceId, quantity: 1 }],
          mode: "payment",
          origin: window.location.origin,
        },
      });
      window.location.href = url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al iniciar el pago.");
      setLoading(false);
    }
  }

  return (
    <article className="group flex flex-col border-2 border-black bg-background">
      <div className="relative aspect-square overflow-hidden border-b-2 border-black bg-muted">
        <img
          src={product.img}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 border-2 border-black bg-primary px-2 py-1 text-[10px] font-black uppercase tracking-widest text-primary-foreground">
          {product.kind}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-black uppercase leading-tight tracking-tight">
          {product.title}
        </h3>
        <p className="text-sm text-muted-foreground">{product.subtitle}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-xl font-black">{product.price}</span>
          <button
            onClick={buy}
            disabled={loading || disabled}
            className="border-2 border-black bg-primary px-4 py-2 text-xs font-black uppercase tracking-widest text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Cargando…" : disabled ? "Próximamente" : "Comprar"}
          </button>
        </div>
        {error && <p className="text-xs font-bold text-red-600">{error}</p>}
      </div>
    </article>
  );
}

function TiendaPage() {
  const search = useSearch({ from: "/tienda" });

  return (
    <main
      className="min-h-screen bg-background text-foreground"
      style={{ cursor: `url(${mascotAsset.url}) 16 16, auto` }}
    >
      <header className="sticky top-0 z-40 border-b-2 border-black bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Tölm Records" className="h-16 w-auto md:h-20" />
                      <img src={brandMono.url} alt="" aria-hidden className="hidden h-16 w-auto sm:block md:h-20" />
                      <img src={brandCircles.url} alt="" aria-hidden className="hidden h-16 w-auto sm:block md:h-20" />
          </Link>
          <div className="flex items-center gap-3">
            <LangToggle />
            <Link
              to="/"
              className="border-2 border-black px-3 py-2 text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-primary-foreground"
            >
              ← Volver
            </Link>
          </div>
        </div>
      </header>

      <section className="border-b-2 border-black bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
          <p className="text-xs font-black uppercase tracking-[0.3em]">Tienda · Est. 2025</p>
          <h1 className="mt-3 text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
            Boletos, vinilos <br /> y descargas.
          </h1>
          <p className="mt-5 max-w-xl text-sm md:text-base">
            Pago seguro con tarjeta vía Stripe. Los boletos y descargas llegan a tu
            correo; los vinilos los enviamos a toda la República.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 md:py-16">
        <div className="mb-8">
          <Banner status={search.status} />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-14 border-2 border-black bg-black p-6 text-white md:p-10">
          <div className="flex items-center gap-4">
            <img src={logoAsset.url} alt="" className="h-14 w-auto" />
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                ¿Cómo funciona?
              </p>
              <p className="mt-2 text-sm text-white/80">
                Al pulsar “Comprar” te llevamos a Stripe Checkout. Aceptamos tarjetas
                de crédito, débito y OXXO Pay. Recibirás la confirmación por correo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-black py-8 text-center text-xs uppercase tracking-widest text-muted-foreground">
        © {new Date().getFullYear()} Tölm Records · Guadalajara
      </footer>
    </main>
  );
}

export const Route = createFileRoute("/tienda")({
  validateSearch: SearchSchema,
  component: TiendaPage,
  head: () => ({
    meta: [
      { title: "Tienda — Tölm Records" },
      {
        name: "description",
        content:
          "Boletos para showcases, vinilos y descargas digitales de Tölm Records. Pago seguro con Stripe.",
      },
      { property: "og:title", content: "Tienda — Tölm Records" },
      {
        property: "og:description",
        content: "Boletos, vinilos y música de Tölm Records.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
