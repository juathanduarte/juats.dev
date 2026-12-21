import SectionTitle from "@components/ui/SectionTitle";
import { useId } from "react";
import { useTranslation } from "react-i18next";
import { FaWindows } from "react-icons/fa";
import {
  SiAntdesign,
  SiBitbucket,
  SiCplusplus,
  SiCss3,
  SiDjango,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJira,
  SiLinux,
  SiMongodb,
  SiMui,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRadixui,
  SiReact,
  SiRedux,
  SiShadcnui,
  SiSqlite,
  SiStyledcomponents,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import LogoLoop, { type LogoItem } from "../components/reactbits/LogoLoop";
import { useTheme } from "../context/ThemeContext";

const SiPlaywright = ({ className }: { className?: string }) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.753 11.233c.414-.239.556-.769.317-1.183l-2.02-3.498a.798.798 0 0 0-.256-.282.802.802 0 0 0-1.127.202l-2.072 2.825a16.892 16.892 0 0 0-3.324-.766l.322-3.486a.795.795 0 0 0-.462-.806.797.797 0 0 0-.916.241L8.76 8.01a16.924 16.924 0 0 0-3.398.986l-2.31-2.634c-.161-.184-.395-.29-.641-.29a.801.801 0 0 0-.742 1.101l1.583 3.714c-.66.602-1.258 1.272-1.782 1.998l-3.21-.926a.798.798 0 0 0-.92.38.797.797 0 0 0 .167.933l2.84 2.05a16.93 16.93 0 0 0.174 3.535L.302 18.064c-.198.143-.314.372-.302.616a.798.798 0 0 0 .866.721l3.5-.164c.531.637 1.134 1.21 1.796 1.706l-1.077 3.326a.8.8 0 0 0 .399.967c.105.05.219.075.332.075a.799.799 0 0 0 .614-.287l2.584-3.056c1.076.326 2.2.494 3.332.497 4.14 0 7.933-2.18 10.024-5.748.163-.277.164-.619.004-.897l-1.637-2.836zm-8.22 6.643c-3.13 0-5.67-2.54-5.67-5.67s2.54-5.67 5.67-5.67 5.67 2.54 5.67 5.67-2.54 5.67-5.67 5.67z" />
  </svg>
);

interface ITechnology {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

interface ITechnologyCategory {
  title: string;
  icon: string;
  technologies: ITechnology[];
}

const Technologies = () => {
  const { t } = useTranslation();
  const sectionId = useId();

  const technologyCategories: ITechnologyCategory[] = [
    {
      title: t("technologies.frontend.title"),
      icon: "",
      technologies: [
        { name: "HTML5", icon: SiHtml5, color: "group-hover:text-orange-500" },
        { name: "CSS3", icon: SiCss3, color: "group-hover:text-blue-500" },
        {
          name: "JavaScript",
          icon: SiJavascript,
          color: "group-hover:text-yellow-500",
        },
        {
          name: "TypeScript",
          icon: SiTypescript,
          color: "group-hover:text-blue-600",
        },
        { name: "React", icon: SiReact, color: "group-hover:text-cyan-500" },
        {
          name: "Next.js",
          icon: SiNextdotjs,
          color: "group-hover:text-neutral-900 dark:group-hover:text-white",
        },
        { name: "Redux", icon: SiRedux, color: "group-hover:text-purple-500" },
        {
          name: "Zustand",
          icon: SiRedux,
          color: "group-hover:text-orange-600",
        },
        {
          name: "Styled Components",
          icon: SiStyledcomponents,
          color: "group-hover:text-pink-500",
        },
        {
          name: "Tailwind CSS",
          icon: SiTailwindcss,
          color: "group-hover:text-cyan-400",
        },
        {
          name: "Ant Design",
          icon: SiAntdesign,
          color: "group-hover:text-blue-500",
        },
        {
          name: "shadcn/ui",
          icon: SiShadcnui,
          color: "group-hover:text-neutral-900 dark:group-hover:text-white",
        },
        {
          name: "Radix UI",
          icon: SiRadixui,
          color: "group-hover:text-neutral-900 dark:group-hover:text-white",
        },
        {
          name: "Material UI",
          icon: SiMui,
          color: "group-hover:text-blue-500",
        },
        { name: "Vitest", icon: SiVitest, color: "group-hover:text-green-500" },
        { name: "Jest", icon: SiJest, color: "group-hover:text-red-500" },
        {
          name: "Playwright",
          icon: SiPlaywright,
          color: "group-hover:text-green-600 dark:group-hover:text-green-500",
        },
      ],
    },
    {
      title: t("technologies.backend.title"),
      icon: "",
      technologies: [
        {
          name: "JavaScript",
          icon: SiJavascript,
          color: "group-hover:text-yellow-500",
        },
        {
          name: "TypeScript",
          icon: SiTypescript,
          color: "group-hover:text-blue-600",
        },
        {
          name: "Node.js",
          icon: SiNodedotjs,
          color: "group-hover:text-green-600",
        },
        {
          name: "Express",
          icon: SiExpress,
          color:
            "group-hover:text-neutral-600 dark:group-hover:text-neutral-300",
        },
        { name: "NestJS", icon: SiNestjs, color: "group-hover:text-red-500" },
        {
          name: "Django",
          icon: SiDjango,
          color: "group-hover:text-green-800 dark:group-hover:text-green-600",
        },
        {
          name: "Flask",
          icon: SiFlask,
          color:
            "group-hover:text-neutral-700 dark:group-hover:text-neutral-300",
        },
        {
          name: "Next.js",
          icon: SiNextdotjs,
          color: "group-hover:text-neutral-900 dark:group-hover:text-white",
        },
        {
          name: "Prisma",
          icon: SiPrisma,
          color:
            "group-hover:text-neutral-700 dark:group-hover:text-neutral-200",
        },
        {
          name: "PostgreSQL",
          icon: SiPostgresql,
          color: "group-hover:text-blue-700",
        },
        { name: "SQLite", icon: SiSqlite, color: "group-hover:text-blue-500" },
        {
          name: "MongoDB",
          icon: SiMongodb,
          color: "group-hover:text-green-500",
        },
        {
          name: "Supabase",
          icon: SiSupabase,
          color: "group-hover:text-green-600",
        },
        {
          name: "Firebase",
          icon: SiFirebase,
          color: "group-hover:text-amber-500",
        },
      ],
    },
    {
      title: t("technologies.mobile.title"),
      icon: "",
      technologies: [
        {
          name: "React Native",
          icon: SiReact,
          color: "group-hover:text-cyan-500",
        },
        {
          name: "Expo",
          icon: SiExpo,
          color: "group-hover:text-neutral-900 dark:group-hover:text-white",
        },
        { name: "Redux", icon: SiRedux, color: "group-hover:text-purple-500" },
        {
          name: "Zustand",
          icon: SiRedux,
          color: "group-hover:text-orange-600",
        },
        {
          name: "Styled Components",
          icon: SiStyledcomponents,
          color: "group-hover:text-pink-500",
        },
        { name: "Jest", icon: SiJest, color: "group-hover:text-red-500" },
      ],
    },
    {
      title: t("technologies.others.title"),
      icon: "",
      technologies: [
        { name: "C", icon: SiCplusplus, color: "group-hover:text-blue-600" },
        {
          name: "Python",
          icon: SiPython,
          color: "group-hover:text-yellow-600",
        },
        { name: "Java", icon: SiOpenjdk, color: "group-hover:text-red-600" },
        { name: "Docker", icon: SiDocker, color: "group-hover:text-blue-500" },
        { name: "Git", icon: SiGit, color: "group-hover:text-orange-500" },
        {
          name: "GitHub",
          icon: SiGithub,
          color: "group-hover:text-neutral-900 dark:group-hover:text-white",
        },
        {
          name: "Bitbucket",
          icon: SiBitbucket,
          color: "group-hover:text-blue-600",
        },
        { name: "Linux", icon: SiLinux, color: "group-hover:text-yellow-600" },
        { name: "Jira", icon: SiJira, color: "group-hover:text-blue-500" },
        {
          name: "Windows",
          icon: FaWindows,
          color: "group-hover:text-blue-500",
        },
      ],
    },
  ];

  const { theme } = useTheme();
  const seen = new Set<string>();
  const logos: LogoItem[] = technologyCategories
    .flatMap((category) => category.technologies)
    .filter((tech) => {
      if (seen.has(tech.name)) return false;
      seen.add(tech.name);
      return true;
    })
    .map((tech) => {
      const IconComponent = tech.icon;
      return {
        node: <IconComponent className="w-[1em] h-[1em]" />,
        title: tech.name,
        ariaLabel: tech.name,
      };
    });

  return (
    <section
      id="technologies"
      className="section-padding bg-sunken border-b border-line relative overflow-hidden"
    >
      <div className="section-container relative z-10">
        <div className="flex flex-col gap-12">
          <SectionTitle
            index="02"
            label={t("header.navigation.technologies")}
            title={t("technologies.title")}
            subtitle={t("technologies.subtitle")}
          />

          <div className="text-ink-muted border-y border-line py-8 -mx-6 sm:mx-0">
            <LogoLoop
              logos={logos}
              speed={45}
              direction="left"
              logoHeight={30}
              gap={52}
              pauseOnHover={true}
              scaleOnHover={true}
              fadeOut={true}
              fadeOutColor={theme === "dark" ? "#0f0f0f" : "#f4f4f5"}
              labels="hover"
              ariaLabel={t("technologies.title")}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {technologyCategories.map((category) => (
              <div
                key={`${sectionId}-${category.title}`}
                className="flex flex-col gap-4"
              >
                <h3 className="flex items-center gap-3 text-[0.8125rem] uppercase tracking-[0.05em] font-mono font-medium text-ink-muted">
                  {category.title}
                  <span aria-hidden="true" className="flex-1 h-px bg-line" />
                  <span className="text-crimson">
                    {String(category.technologies.length).padStart(2, "0")}
                  </span>
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => {
                    const IconComponent = tech.icon;
                    return (
                      <li
                        key={`${sectionId}-${category.title}-${tech.name}`}
                        className="group flex items-center gap-2 px-3 py-1.5 border border-line bg-surface text-ink-muted hover:border-crimson hover:text-ink transition-colors duration-150"
                      >
                        <IconComponent
                          className={`w-3.5 h-3.5 text-ink-muted transition-colors duration-150 ${tech.color}`}
                        />
                        <span className="text-xs font-mono tracking-tight">
                          {tech.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
