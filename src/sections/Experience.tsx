import SectionTitle from "@components/ui/SectionTitle";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import camaraCangucuLogo from "@/assets/images/camara_cangucu.png";
import cangucuLogo from "@/assets/images/cangucu.png";
import dhauzLogo from "@/assets/images/dhauz_logo.jpeg";
import hut8Logo from "@/assets/images/hut8_logo.jpeg";
import meupassLogo from "@/assets/images/meupass_logo.jpeg";
import murabeiLogo from "@/assets/images/murabei_logo.jpeg";
import quantumRiseLogo from "@/assets/images/quantumrise_logo.png";
import smartnxLogo from "@/assets/images/smartnx_logo.webp";
import CountUp from "../components/reactbits/CountUp";

interface IExperienceItem {
  key: string;
  url?: string | string[];
  logo?: string | string[];
  current?: boolean;
}

interface IHighlight {
  key: string;
  /** Numeric highlights count up; text highlights read from i18n. */
  value?: number;
  prefix?: string;
  suffix?: string;
}

const ITEMS: IExperienceItem[] = [
  {
    key: "experience3",
    url: ["https://dhauz.com/pt/", "https://www.quantumrise.com/"],
    logo: [dhauzLogo, quantumRiseLogo],
    current: true,
  },
  {
    key: "experience5",
    url: "https://murabei.com/",
    logo: murabeiLogo,
    current: true,
  },
  { key: "experience1", url: "https://www.smartnx.com/", logo: smartnxLogo },
  {
    key: "experience2",
    url: "https://parceiros.meupass.com.br/",
    logo: meupassLogo,
  },
  { key: "experience4", url: "https://www.hut8.com.br/", logo: hut8Logo },
  {
    key: "experience6",
    url: "https://www.cangucu.rs.gov.br/",
    logo: cangucuLogo,
  },
  {
    key: "experience7",
    url: "https://camaracangucu.rs.gov.br/",
    logo: camaraCangucuLogo,
  },
];

// Figures taken from the experience descriptions themselves.
const HIGHLIGHTS: IHighlight[] = [
  { key: "chats", value: 4, suffix: "M" },
  { key: "lead" },
  { key: "e2e" },
  { key: "students", value: 25, suffix: "+" },
];

const toList = (value?: string | string[]) =>
  Array.isArray(value) ? value : value ? [value] : [];

const CompanyLinks = ({ item }: { item: IExperienceItem }) => {
  const { t } = useTranslation();
  const parts = t(`about.journey.${item.key}.company`).split(" | ");
  const urls = toList(item.url);
  const logos = toList(item.logo);

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {parts.map((part, index) => {
        const url = urls[index];
        const logo = logos[index];
        const content = (
          <>
            {logo && (
              <img
                src={logo}
                alt=""
                className="w-6 h-6 object-contain shrink-0 border border-line bg-white p-0.5"
              />
            )}
            <span>{part}</span>
          </>
        );

        return url ? (
          <a
            key={part}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 text-sm font-mono text-ink-muted hover:text-crimson transition-colors duration-150"
            aria-label={`Visit ${part} website`}
          >
            {content}
            <ArrowUpRight className="w-3 h-3 opacity-50 group-hover/link:opacity-100 transition-opacity" />
          </a>
        ) : (
          <span
            key={part}
            className="inline-flex items-center gap-2 text-sm font-mono text-ink-muted"
          >
            {content}
          </span>
        );
      })}
    </div>
  );
};

const Experience = () => {
  const { t } = useTranslation();
  const bio = t("about.bio.paragraph");
  const splitAt = bio.indexOf(". ");
  const bioLead = splitAt > 0 ? bio.slice(0, splitAt + 1) : bio;
  const bioRest = splitAt > 0 ? bio.slice(splitAt + 2) : "";

  return (
    <section
      id="about"
      className="section-padding bg-canvas border-b border-line relative overflow-hidden"
    >
      <div className="section-container relative z-10 flex flex-col gap-16">
        <SectionTitle
          index="01"
          label={t("header.navigation.about")}
          title={t("about.title")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="text-xl sm:text-2xl font-medium text-ink leading-snug tracking-[-0.015em]">
              {bioLead}
            </p>
            {bioRest && (
              <p className="text-base text-ink-muted leading-relaxed border-l-2 border-crimson pl-4">
                {bioRest}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-[0.8125rem] font-mono font-medium uppercase tracking-[0.05em] text-ink-muted">
              {t("about.highlightsTitle")}
            </h3>
            <dl className="grid grid-cols-2 border-t border-l border-line">
              {HIGHLIGHTS.map((highlight) => (
                <div
                  key={highlight.key}
                  className="flex flex-col gap-2 p-5 border-r border-b border-line bg-surface"
                >
                  <dt className="sr-only">
                    {t(`about.highlights.${highlight.key}`)}
                  </dt>
                  <dd className="flex flex-col gap-2">
                    {highlight.value !== undefined ? (
                      <span className="text-4xl font-semibold tracking-[-0.03em] text-ink tabular-nums">
                        {highlight.prefix}
                        <CountUp to={highlight.value} duration={1.6} />
                        <span className="text-crimson">{highlight.suffix}</span>
                      </span>
                    ) : (
                      <span className="text-xl leading-[2.5rem] whitespace-nowrap font-semibold tracking-[-0.02em] text-ink">
                        {t(`about.highlightValues.${highlight.key}`)}
                        <span className="text-crimson">.</span>
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="text-xs text-ink-muted leading-snug"
                    >
                      {t(`about.highlights.${highlight.key}`)}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="flex items-center gap-3 text-[0.8125rem] uppercase tracking-[0.05em] font-mono font-medium text-ink-muted">
            {t("about.timelineTitle")}
            <span aria-hidden="true" className="flex-1 h-px bg-line" />
            <span className="text-crimson">
              {String(ITEMS.length).padStart(2, "0")}
            </span>
          </h3>

          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-3 bottom-3 w-px bg-line"
            />
            {ITEMS.map((item) => (
              <li key={item.key} className="group relative pl-10 pb-3">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-7 w-[15px] h-[15px] border-2 border-crimson transition-colors duration-150 ${
                    item.current
                      ? "bg-crimson"
                      : "bg-canvas group-hover:bg-crimson"
                  }`}
                />
                <article className="grid grid-cols-1 md:grid-cols-[1fr_12rem] gap-4 md:gap-8 p-5 sm:p-6 border border-transparent transition-colors duration-150 group-hover:border-line group-hover:bg-surface">
                  <div className="flex flex-col gap-3 min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="text-xl font-semibold tracking-[-0.01em] text-ink">
                        {t(`about.journey.${item.key}.title`)}
                      </h4>
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 border border-crimson text-[10px] font-mono uppercase tracking-wider text-crimson">
                          <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse" />
                          {t("about.current")}
                        </span>
                      )}
                    </div>
                    <CompanyLinks item={item} />
                    <p className="text-sm text-ink-muted leading-relaxed max-w-2xl">
                      {t(`about.journey.${item.key}.description`)}
                    </p>
                  </div>
                  <p className="order-first md:order-none text-xs font-mono uppercase tracking-wider text-ink-muted md:text-right md:pt-1.5 transition-colors group-hover:text-crimson">
                    {t(`about.journey.${item.key}.period`)}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
