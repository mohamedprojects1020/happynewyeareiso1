import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Gift } from "@/components/gift/Gift";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EISO 2027 — Happy New Year" },
      { name: "description", content: "A New Year 2027 gift, made for Eiso." },
      { property: "og:title", content: "EISO 2027 — Happy New Year" },
      { property: "og:description", content: "A New Year 2027 gift, made for Eiso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  // The gift depends on the visitor's clock, so it starts in the browser; the server sends only the dark ground.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <Gift /> : <main className="gift-root" />;
}
