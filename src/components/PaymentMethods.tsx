/** Logos oficiales de métodos de pago, centrados, para el pie de página. */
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

export function PaymentMethods() {
  return (
    <div className="bg-[#161916] px-6 pb-20 pt-6 md:py-6">
      <ul className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-3 md:gap-5">
        {METHODS.map((m) => (
          <li key={m.id}>
            <img
              src={`/payments/${m.id}.png`}
              alt={m.name}
              title={m.name}
              draggable={false}
              className="h-8 w-auto select-none md:h-10"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
