import { useTranslation } from "react-i18next";
import { SOCIAL_LINKS } from "../../constants";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-canvas text-ink-muted border-t border-line">
      <div className="section-container py-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-base font-bold text-neutral-950 dark:text-white">
            Juathan Coelho Duarte
          </h3>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 max-w-sm leading-relaxed font-sans">
            {t("footer.description")}
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-4">
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-wider font-mono text-ink-muted hover:text-crimson transition-colors duration-150"
                aria-label={`${t("common.followMe")} ${link.name}`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono">
            © {currentYear} {"//"} {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
