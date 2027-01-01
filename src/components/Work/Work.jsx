"use client";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "./ProjectCard";
import ProjectCarousel from "./ProjectCarousel";
import { PROOF, PROJECT_IMAGES } from "@/lib/projects";
import useLanguage from "@/hooks/useLanguage";
import useMediaQuery from "@/hooks/useMediaQuery";
import "./work.css";

const DETAIL_IDS = [
  "seasmp-architecture",
  "seasmp-attendance",
  "seasmp-model",
  "seasmp-security",
];
const DETAIL_PROOFS = [PROOF.analytics, PROOF.attendance, PROOF.retraining, PROOF.auth];

export default function Work() {
  const { t } = useLanguage();
  const isMobile = useMediaQuery("(max-width: 760px)");
  const highlights = t("work.seasmp.highlights");
  const stack = t("work.seasmp.stack");
  const details = t("work.seasmp.details");
  const next = t("work.seasmp.next");

  const projects = [
    {
      slug: "antiplagiat",
      kicker: t("work.antiplagiat.kicker"),
      title: t("work.antiplagiat.title"),
      blurb: t("work.antiplagiat.subtitle"),
      imgAlt: t("work.antiplagiat.imgAlt"),
      image: PROJECT_IMAGES.antiplagiat,
    },
    {
      slug: "ielts",
      kicker: t("work.ielts.kicker"),
      title: t("work.ielts.title"),
      blurb: t("work.ielts.text"),
      imgAlt: t("work.ielts.imgAlt"),
      image: PROJECT_IMAGES.ielts,
    },
  ];

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="sec-label">
          <span className="sec-label__num">01</span>
          <span>{t("work.sectionLabel")}</span>
          <span className="sec-label__bar" />
        </div>
        <h2 className="work__head" id="work-title">
          {t("work.heading")}
        </h2>
        <p className="work__intro lead">{t("work.intro")}</p>
        <Reveal className="cs" id="seasmp">
          <div className="cs__head">
            <div>
              <span className="cs__kicker mono">{t("work.seasmp.kicker")}</span>
              <h3 className="cs__title">{t("work.seasmp.title")}</h3>
              <p className="cs__sub">{t("work.seasmp.subtitle")}</p>
              <p className="cs__meta mono">{t("work.seasmp.meta")}</p>
            </div>
            <a
              className="worklink"
              href="https://github.com/nyxeldev/seasmp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} />
              {t("work.seasmp.source")} <ArrowUpRight size={15} />
            </a>
          </div>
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
              <span className="mono">{t("work.seasmp.problemLabel")}</span>
              <p>{t("work.seasmp.problem")}</p>
            </div>
            <div>
              <span className="mono">{t("work.seasmp.contributionLabel")}</span>
              <p>{t("work.seasmp.contribution")}</p>
            </div>
          </div>
          <div className="stackmap" aria-label="SEASMP service structure">
            {stack.map((row) => (
              <div className="stackmap__row" key={row.tier}>
                <span className="stackmap__tier mono">{row.tier}</span>
                <span className="stackmap__cell">{row.text}</span>
              </div>
            ))}
          </div>
          <div className="cs__details">
            {details.map((d, i) => (
              <section
                className="cs__detail"
                id={DETAIL_IDS[i]}
                key={DETAIL_IDS[i]}
                aria-labelledby={`${DETAIL_IDS[i]}-title`}
              >
                <h4 id={`${DETAIL_IDS[i]}-title`}>{d.title}</h4>
                <p>{d.body}</p>
                <a
                  className="worklink"
                  href={DETAIL_PROOFS[i]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {d.label}
                  <ArrowUpRight size={14} />
                </a>
              </section>
            ))}
          </div>
          <div className="find" id="seasmp-testing">
            <span className="find__label mono">{t("work.seasmp.testingLabel")}</span>
            <div className="find__body">
              <p>{t("work.seasmp.testing")}</p>
              <a
                className="worklink"
                href={PROOF.ci}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("work.seasmp.inspectWorkflow")}
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <details className="next">
            <summary className="next__label mono">
              {t("work.seasmp.nextLabel")} <span aria-hidden="true">+</span>
            </summary>
            <ul className="next__list">
              {next.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </details>
        </Reveal>
        {isMobile ? (
          <ProjectCarousel projects={projects} />
        ) : (
          <div className="project-grid">
            {projects.map((p) => (
              <Reveal key={p.slug} id={p.slug}>
                <ProjectCard {...p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
