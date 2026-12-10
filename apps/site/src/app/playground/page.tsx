import type { Metadata } from "next";
import { socialMetadata } from "@/lib/social-metadata";
import { App } from "./App";

const title = "Playground — Azmara Platform";
const description =
  "Interactive, live demo of @azmr/core, @azmr/query, and @azmr/ui working together.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/playground" },
  ...socialMetadata({ title, description, url: "/playground" }),
};

export default function PlaygroundPage() {
  return <App />;
}
