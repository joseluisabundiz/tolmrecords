import { createFileRoute } from "@tanstack/react-router";
import { renderPage } from "@/lib/prototype-page";

export const Route = createFileRoute("/aviso-privacidad")({
  server: {
    handlers: {
      GET: ({ request }: { request: Request }) => renderPage(new URL(request.url).pathname),
    },
  },
});
