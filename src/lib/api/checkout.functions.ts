import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const LineItemSchema = z.object({
  priceId: z.string().min(1),
  quantity: z.number().int().min(1).max(10),
});

export const createCheckoutSession = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      items: z.array(LineItemSchema).min(1),
      mode: z.enum(["payment", "subscription"]).default("payment"),
      origin: z.string().url(),
    }),
  )
  .handler(async ({ data }) => {
    const secret = process.env.STRIPE_SECRET_KEY;
    if (!secret) {
      throw new Error("Stripe no está configurado.");
    }
    const { default: Stripe } = await import("stripe");
    const stripe = new Stripe(secret);

    const session = await stripe.checkout.sessions.create({
      mode: data.mode,
      line_items: data.items.map((i) => ({
        price: i.priceId,
        quantity: i.quantity,
      })),
      success_url: `${data.origin}/tienda?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${data.origin}/tienda?status=cancel`,
      shipping_address_collection: {
        allowed_countries: ["MX", "US", "ES"],
      },
      phone_number_collection: { enabled: true },
      allow_promotion_codes: true,
    });

    if (!session.url) {
      throw new Error("No se pudo crear la sesión de pago.");
    }
    return { url: session.url };
  });