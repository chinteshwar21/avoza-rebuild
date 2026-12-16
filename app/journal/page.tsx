import type { Metadata } from "next";
import { CONTENT } from "../../data/content";
import JournalIndexClient from "../../components/JournalIndexClient";

const seo = CONTENT.seo.find((s) => s.route === "/journal") ?? CONTENT.seo[0];

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
};

export default function JournalPage() {
  return <JournalIndexClient />;
}
