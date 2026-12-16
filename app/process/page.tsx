import type { Metadata } from "next";
import { CONTENT } from "../../data/content";
import ProcessPageClient from "../../components/ProcessPageClient";

const seo = CONTENT.seo.find((s) => s.route === "/process") ?? CONTENT.seo[0];

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
};

export default function ProcessPage() {
  return <ProcessPageClient />;
}
