import { notFound } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail/ProjectDetail";
import { PROJECT_SLUGS } from "@/lib/projects";
import { en } from "@/lib/i18n/en";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

const SEO_TEXT = {
  antiplagiat: {
    title: en.work.antiplagiat.title,
    description: en.work.antiplagiat.subtitle,
  },
  ielts: {
    title: en.work.ielts.title,
    description: en.work.ielts.text,
  },
};

export function generateMetadata({ params }) {
  const seo = SEO_TEXT[params.slug];
  if (!seo) return {};
  return {
    title: `${seo.title} — ${SITE.name}`,
    description: seo.description,
  };
}

export default function ProjectPage({ params }) {
  if (!PROJECT_SLUGS.includes(params.slug)) notFound();
  return <ProjectDetail slug={params.slug} />;
}
