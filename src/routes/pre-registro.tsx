import { createFileRoute, redirect } from "@tanstack/react-router";

// Old URL, kept as a redirect so already-shared links keep working.
export const Route = createFileRoute("/pre-registro")({
  beforeLoad: () => {
    throw redirect({ to: "/showcases" });
  },
});
