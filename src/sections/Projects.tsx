import SectionTitle from "@components/ui/SectionTitle";
import { PROJECTS } from "@constants/index";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { useTranslation } from "react-i18next";
import amigoDePeloImg from "../assets/projects/amigo-de-pelo.png";
import appMeupassImg from "../assets/projects/app-meupass.jpg";
import blablacampusImg from "../assets/projects/blablacampus.jpeg";
import clineqappImg from "../assets/projects/clineqapp-hut8.jpeg";
import dashMeupassImg from "../assets/projects/dash-meupass.png";
import letralandiaImg from "../assets/projects/letralandia.png";
import logvcinteligenciaImg from "../assets/projects/logvcinteligencia.jpeg";
import presencasSiiepeImg from "../assets/projects/presencas_siiepe.jpeg";
import suiteImg from "../assets/projects/suite.png";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import { useTheme } from "../context/ThemeContext";
import type { IProject } from "../types";

const projectImages: Record<string, string> = {
  "letralandia.png": letralandiaImg,
  "suite.png": suiteImg,
  "app-meupass.jpg": appMeupassImg,
  "dash-meupass.png": dashMeupassImg,
  "clineqapp-hut8.jpeg": clineqappImg,
  "presencas_siiepe.jpeg": presencasSiiepeImg,
  "blablacampus.jpeg": blablacampusImg,
  "amigo-de-pelo.png": amigoDePeloImg,
  "logvcinteligencia.jpeg": logvcinteligenciaImg,
};

/** Projects shown as large case studies; the rest go in the index list. */
const FEATURED_IDS = ["9", "1"];

const categoryLabel = (category: IProject["category"]) =>
  category === "fullstack"
    ? "Full-stack"
    : category === "backend"
      ? "Back-end"
      : "Front-end";

const ProjectLinks = ({ project }: { project: IProject }) => {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <div className="flex gap-4 font-mono text-xs uppercase tracking-wider">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 link-accent no-underline"
        >
          Code
          <ArrowUpRight className="w-3 h-3" />
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 link-accent no-underline"
        >
          Demo
          <ArrowUpRight className="w-3 h-3" />
        </a>
      )}
    </div>
  );
};

const FeaturedProject = ({
  project,
  index,
}: {
  project: IProject;
  index: number;
}) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const image = project.image ? projectImages[project.image] : undefined;
  const reversed = index % 2 === 1;

  return (
    <SpotlightCard
      theme={theme}
      spotlightColor={
        theme === "dark" ? "rgba(244, 63, 94, 0.28)" : "rgba(170, 53, 61, 0.4)"
      }
      spotlightSize={420}
      intensity={0.9}
      borderGlow={0.6}
      grain={0}
      className="group !rounded-none !p-0 border border-line"
      style={
        {
          "--spotlight-card-surface": "rgb(var(--color-surface))",
          "--spotlight-card-shadow": "none",
        } as React.CSSProperties
      }
    >
      <article className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className={`lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[24rem] overflow-hidden bg-sunken border-b lg:border-b-0 border-line ${
            reversed ? "lg:order-2 lg:border-l" : "lg:border-r"
          }`}
        >
          {image ? (
            <img
              src={image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageOff
                className="w-10 h-10 text-ink-muted"
                strokeWidth={1.25}
              />
            </div>
          )}
          <span className="absolute top-4 left-4 px-2 py-1 bg-canvas border border-line text-[10px] font-mono uppercase tracking-wider text-crimson">
            {String(index + 1).padStart(2, "0")} / {t("projects.featured")}
          </span>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6 p-6 sm:p-8">
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.02em] text-ink leading-tight">
              {project.title}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              {t(project.descriptionKey)}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5 text-sm">
            <div className="flex flex-col gap-1">
              <dt className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                {t("projects.role")}
              </dt>
              <dd className="text-ink font-medium">
                {categoryLabel(project.category)}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                {t("projects.context")}
              </dt>
              <dd className="text-ink font-medium">
                {t(`projects.type.${project.projectType}`)}
              </dd>
            </div>
            <div className="col-span-2 flex flex-col gap-2">
              <dt className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                {t("projects.stack")}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 border border-line text-[11px] font-mono text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-auto">
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
};

const ProjectRow = ({
  project,
  index,
}: {
  project: IProject;
  index: number;
}) => {
  const { t } = useTranslation();
  const image = project.image ? projectImages[project.image] : undefined;

  return (
    <li className="group relative grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_6rem_1fr_14rem] gap-x-4 md:gap-x-6 gap-y-3 py-6 px-2 sm:px-4 transition-colors duration-150 hover:bg-surface">
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-0.5 bg-crimson scale-y-0 origin-top transition-transform duration-200 group-hover:scale-y-100"
      />
      <span className="text-xs font-mono text-ink-muted pt-1 transition-colors group-hover:text-crimson">
        {String(index).padStart(2, "0")}
      </span>

      <div className="hidden md:block w-24 aspect-[4/3] overflow-hidden border border-line bg-sunken">
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            title={t("projects.noImage")}
          >
            <ImageOff className="w-5 h-5 text-ink-muted" strokeWidth={1.25} />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold text-ink tracking-[-0.01em]">
            {project.title}
          </h3>
          <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
            {t(`projects.type.${project.projectType}`)} ·{" "}
            {categoryLabel(project.category)}
          </span>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed max-w-2xl">
          {t(project.descriptionKey)}
        </p>
        <ProjectLinks project={project} />
      </div>

      <ul className="col-start-2 md:col-start-auto flex flex-wrap content-start gap-1.5 md:justify-end">
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="px-2 py-0.5 border border-line text-[10px] font-mono uppercase tracking-wider text-ink-muted"
          >
            {tech}
          </li>
        ))}
      </ul>
    </li>
  );
};

const Projects = () => {
  const { t } = useTranslation();
  const featured = FEATURED_IDS.map((id) =>
    PROJECTS.find((project) => project.id === id)
  ).filter((project): project is IProject => Boolean(project));
  const others = PROJECTS.filter(
    (project) => !FEATURED_IDS.includes(project.id)
  );

  return (
    <section
      id="projects"
      className="section-padding bg-canvas relative overflow-hidden"
    >
      <div className="section-container relative z-10 flex flex-col gap-14">
        <SectionTitle
          index="03"
          label={t("header.navigation.projects")}
          title={t("projects.title")}
          subtitle={t("projects.subtitle")}
        />

        <div className="flex flex-col gap-8">
          {featured.map((project, index) => (
            <FeaturedProject key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="flex items-center gap-3 text-[0.8125rem] uppercase tracking-[0.05em] font-mono font-medium text-ink-muted">
            {t("projects.more")}
            <span aria-hidden="true" className="flex-1 h-px bg-line" />
            <span className="text-crimson">
              {String(others.length).padStart(2, "0")}
            </span>
          </h3>
          <ol className="divide-y divide-line border-y border-line">
            {others.map((project, index) => (
              <ProjectRow
                key={project.id}
                project={project}
                index={index + featured.length + 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Projects;
