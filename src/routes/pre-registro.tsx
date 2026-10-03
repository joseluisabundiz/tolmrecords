import { createFileRoute, redirect } from "@tanstack/react-router";

// Pre-registro temporarily disabled site-wide. The full original page is
// backed up at /_disabled-routes/pre-registro.tsx (outside src/routes/ so
// the router never picks it up) — restore by moving it back here.
export const Route = createFileRoute("/pre-registro")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
