import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailClient from "../../../components/ProjectDetailClient";
import {
  AVOZA2_ALL_SLUGS,
  getAvoza2ProjectBySlug,
  getAvoza2RelatedProjects,
} from "../../../data/avoza2Projects";

export const dynamicParams = false;

export async function generateStaticParams() {
  return AVOZA2_ALL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getAvoza2ProjectBySlug(slug);
  if (!project) return { title: "Not Found | AVOZA" };
  return {
    title: `Work - ${project.title} | AVOZA`,
    description: project.subtitle,
    openGraph: {
      title: `Work - ${project.title} | AVOZA`,
      description: project.subtitle,
      images: [project.heroImage.src],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getAvoza2ProjectBySlug(slug);
  if (!project) notFound();

  const related = getAvoza2RelatedProjects(project.slug, 2);
  return <ProjectDetailClient project={project} related={related} />;
}
