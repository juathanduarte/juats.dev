import SectionTitle from "@components/ui/SectionTitle";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface IVolunteerItem {
  key: string;
  url: string;
}

const Volunteer = () => {
  const { t } = useTranslation();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const items: IVolunteerItem[] = [
    {
      key: "experience",
      url: "https://amigo-de-pelo-937434044574.us-west1.run.app",
    },
    {
      key: "experience_gc",
      url: "https://gamersclub-booster.github.io/",
    },
  ];

  return (
    <section
      id="volunteer"
      className="section-padding bg-canvas relative overflow-hidden"
    >
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <SectionTitle
              index="04"
              label={t("header.navigation.volunteer")}
              title={t("volunteer.title")}
              subtitle={t("volunteer.subtitle")}
            />
          </div>

          <div className="lg:col-span-8 relative border-y border-line">
            <div className="divide-y divide-line">
              {items.map((item, idx) => {
                const title = t(`volunteer.${item.key}.title`);
                const company = t(`volunteer.${item.key}.company`);
                const description = t(`volunteer.${item.key}.description`);

                return (
                  // biome-ignore lint/a11y/noStaticElementInteractions: hover only drives a decorative highlight; keyboard users get focus-within styling
                  <div
                    key={item.key}
                    className="relative grid grid-cols-1 gap-3 px-2 sm:px-6 py-8 transition-colors duration-200 focus-within:bg-sunken outline-none"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                  >
                    {hoveredIdx === idx && (
                      <motion.div
                        layoutId="active-volunteer-bg"
                        className="absolute inset-0 bg-sunken border-l-2 border-crimson z-0 pointer-events-none"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}

                    <div className="relative z-10 self-center flex flex-col gap-0.5">
                      <h3 className="text-xl font-semibold text-ink tracking-[-0.01em]">
                        {title}
                      </h3>
                      <div className="text-xs font-mono text-ink-muted">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline decoration-crimson underline-offset-4 hover:text-crimson inline-flex items-center gap-1 group/link transition-colors duration-150"
                          aria-label={`Visit ${company} website`}
                        >
                          {company}
                          <ArrowUpRight className="w-3 h-3 opacity-50 group-hover/link:opacity-100 transition-opacity" />
                        </a>
                      </div>
                    </div>

                    <div className="relative z-10 text-sm text-ink-muted leading-relaxed max-w-2xl">
                      {description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Volunteer;
