import { createFileRoute } from "@tanstack/react-router";
import nuevoHtml from "@/assets/nuevo.html?raw";

// Prototype of the new interactive home, served as a standalone document (indexable).
export const Route = createFileRoute("/nuevo")({
  server: {
    handlers: {
      GET: () =>
        new Response(nuevoHtml, {
          headers: {
            "content-type": "text/html; charset=utf-8",
            "x-robots-tag": "index, follow",
            "cache-control": "public, max-age=0, must-revalidate",
          },
        }),
    },
  },
});
