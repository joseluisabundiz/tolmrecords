import { Link } from "@tanstack/react-router";

import { useI18n } from "@/lib/i18n";

const METHODS = [
  { id: "mercadopago", name: "Mercado Pago" },
  { id: "visa", name: "Visa" },
  { id: "mastercard", name: "Mastercard" },
  { id: "amex", name: "American Express" },
  { id: "paypal", name: "PayPal" },
  { id: "applepay", name: "Apple Pay" },
  { id: "googlepay", name: "Google Pay" },
  { id: "spei", name: "SPEI" },
  { id: "oxxo", name: "OXXO" },
] as const;

/** Barra final del sitio: copyright · métodos de pago (centro, discretos) · aviso de privacidad. */
export function FooterBar() {
  const { t } = useI18n();
  return (
    <div className="border-t border-ink/25 bg-accent text-ink">
      <div className="mx-auto grid max-w-[1400px] items-center gap-4 px-6 pb-20 pt-5 font-mono md:pb-5 md:pr-44 text-[11px] uppercase tracking-[0.2em] lg:grid-cols-[1fr_auto_1fr]">
        <span className="lg:justify-self-start">
          © {new Date().getFullYear()} Tölm Records — {t("ft.rights")}
        </span>
        <ul className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-self-center">
          {METHODS.map((m) => (
            <li key={m.id}>
              <img
                src={`/payments/${m.id}.png`}
                alt={m.name}
                title={m.name}
                draggable={false}
                className="h-4 w-auto select-none opacity-90 md:h-5"
              />
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-5 lg:justify-self-end">
          <Link to="/aviso-privacidad" className="hover:text-cream">
            {t("ft.privacy")}
          </Link>
          <span>{t("ft.powered")}</span>
        </div>
      </div>
    </div>
  );
}
