import { createFileRoute, redirect } from "@tanstack/react-router";

// The anniversary now lives only as a showcase entry.
export const Route = createFileRoute("/primer-aniversario")({
  beforeLoad: () => {
    throw redirect({ to: "/showcases" });
  },
});
