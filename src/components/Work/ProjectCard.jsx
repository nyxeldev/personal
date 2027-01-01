"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import useLanguage from "@/hooks/useLanguage";

export function ProjectCardContent({ kicker, title, blurb, imgAlt, image }) {
  const { t } = useLanguage();

  return (
    <>
      <div className="project-card__media">
        <div className="project-card__frame" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="project-card__shot">
          <picture>
            <source
              srcSet={`${image.src640} 640w, ${image.src1100} 1100w`}
              sizes="(max-width: 760px) 94vw, 46vw"
              type="image/webp"
            />
            <img
              src={image.src1100}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              alt={imgAlt}
            />
          </picture>
        </div>
      </div>
      <div className="project-card__body">
        <span className="project-card__kicker mono">{kicker}</span>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__blurb">{blurb}</p>
        <span className="project-card__cta">
          {t("work.viewProject")}
          <ArrowUpRight size={14} />
        </span>
      </div>
    </>
  );
}

export default function ProjectCard({ slug, ...content }) {
  return (
    <Link href={`/projects/${slug}`} className="project-card">
      <ProjectCardContent {...content} />
    </Link>
  );
}
