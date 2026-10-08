import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL, kept as a redirect so any already-shared /pre-registro links
// (old posts, bio links, QR codes) keep working after the route moved to
// /primer-aniversario.
export const Route = createFileRoute("/pre-registro")({
  beforeLoad: () => {
    throw redirect({ to: "/primer-aniversario" });
  },
});
