"use client";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import useLanguage from "@/hooks/useLanguage";
import { PROOF, PROJECT_IMAGES, PROJECT_LINKS } from "@/lib/projects";
import "@/components/Work/work.css";
import "./project-detail.css";

export default function ProjectDetail({ slug }) {
  const { t } = useLanguage();
  const image = PROJECT_IMAGES[slug];
  const links = PROJECT_LINKS[slug];

  return (
    <article className="project-detail">
      <div className="shell">
        <Link className="worklink project-detail__back" href="/">
          <ArrowLeft size={14} />
          {t("notFound.back")}
        </Link>

        {slug === "antiplagiat" && (
          <AntiplagiatDetail t={t} image={image} links={links} />
        )}
        {slug === "ielts" && <IeltsDetail t={t} image={image} links={links} />}
      </div>
    </article>
  );
}

function AntiplagiatDetail({ t, image, links }) {
  const highlights = t("work.antiplagiat.highlights");
  const stack = t("work.antiplagiat.stack");
  const details = t("work.antiplagiat.details");

  return (
    <div className="cs">
      <div className="cs__head">
        <div>
          <span className="cs__kicker mono">{t("work.antiplagiat.kicker")}</span>
          <h1 className="cs__title">{t("work.antiplagiat.title")}</h1>
          <p className="cs__sub">{t("work.antiplagiat.subtitle")}</p>
          <p className="cs__meta mono">{t("work.antiplagiat.meta")}</p>
        </div>
        <div className="cs__aside">
          <a
            className="worklink"
            href={links.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("work.antiplagiat.liveDemo")}
            <ArrowUpRight size={15} />
          </a>
          {links.closedSource && (
            <span className="cs__meta cs__closed mono">
              <Lock size={12} aria-hidden="true" />
              {t("work.antiplagiat.closedSource")}
            </span>
          )}
        </div>
      </div>
      <a
        className="cs__media"
        href={links.liveDemo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("work.antiplagiat.imgAlt")}
      >
        <div className="mini__frame" aria-hidden="true">
          <span className="mini__frame-dot" />
          <span className="mini__frame-dot" />
          <span className="mini__frame-dot" />
        </div>
        <div className="cs__media-crop">
          <picture>
            <source
              srcSet={`${image.src640} 640w, ${image.src1100} 1100w`}
              sizes="(max-width: 960px) 94vw, 1040px"
              type="image/webp"
            />
            <img
              src={image.src1100}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              alt={t("work.antiplagiat.imgAlt")}
            />
          </picture>
        </div>
      </a>
      <div className="cs__highlights" aria-label="Project highlights">
        {highlights.map((h) => (
          <div key={h.k}>
            <span className="mono">{h.k}</span>
            <strong>{h.v}</strong>
            <p>{h.p}</p>
          </div>
        ))}
      </div>
      <div className="cs__overview">
        <div>
          <span className="mono">{t("work.antiplagiat.problemLabel")}</span>
          <p>{t("work.antiplagiat.problem")}</p>
        </div>
        <div>
          <span className="mono">{t("work.antiplagiat.contributionLabel")}</span>
          <p>{t("work.antiplagiat.contribution")}</p>
        </div>
      </div>
      <div className="stackmap" aria-label="Antiplagiat service structure">
        {stack.map((row) => (
          <div className="stackmap__row" key={row.tier}>
            <span className="stackmap__tier mono">{row.tier}</span>
            <span className="stackmap__cell">{row.text}</span>
          </div>
        ))}
      </div>
      <div className="cs__details">
        {details.map((d) => (
          <section className="cs__detail" key={d.title}>
            <h4>{d.title}</h4>
            <p>{d.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

function IeltsDetail({ t, image, links }) {
  return (
    <div className="cs">
      <div className="cs__head">
        <div>
          <span className="cs__kicker mono">{t("work.ielts.kicker")}</span>
          <h1 className="cs__title">{t("work.ielts.title")}</h1>
        </div>
        <div className="cs__aside">
          <a
            className="worklink"
            href={links.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("work.ielts.liveDemo")}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <a
        className="cs__media"
        href={links.liveDemo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("work.ielts.imgAlt")}
      >
        <div className="mini__frame" aria-hidden="true">
          <span className="mini__frame-dot" />
          <span className="mini__frame-dot" />
          <span className="mini__frame-dot" />
        </div>
        <div className="cs__media-crop cs__media-crop--tall">
          <picture>
            <source
              srcSet={`${image.src640} 640w, ${image.src1100} 1100w`}
              sizes="(max-width: 960px) 94vw, 1040px"
              type="image/webp"
            />
            <img
              src={image.src1100}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              alt={t("work.ielts.imgAlt")}
            />
          </picture>
        </div>
      </a>
      <div className="project-detail__body">
        <p className="mini__text project-detail__text">{t("work.ielts.text")}</p>
        <div className="mini__chips">
          {links.tech.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="mini__links">
          <a
            className="worklink"
            href={links.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("work.ielts.liveDemo")}
            <ArrowUpRight size={15} />
          </a>
          <a
            className="worklink"
            href={links.source || PROOF.ielts}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("work.ielts.practiceImplementation")}
            <ArrowUpRight size={15} />
          </a>
        </div>
        <p className="mini__caption">{t("work.ielts.caption")}</p>
      </div>
    </div>
  );
}
