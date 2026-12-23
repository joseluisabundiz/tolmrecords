import { createFileRoute } from "@tanstack/react-router";
import { renderPage } from "@/lib/prototype-page";

export const Route = createFileRoute("/artistas/$slug")({
  server: {
    handlers: {
      GET: ({ request }: { request: Request }) => renderPage(new URL(request.url).pathname),
    },
  },
});
