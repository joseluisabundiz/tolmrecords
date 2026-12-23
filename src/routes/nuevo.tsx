import { createFileRoute, redirect } from "@tanstack/react-router";

// The prototype now lives at "/".
export const Route = createFileRoute("/nuevo")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
