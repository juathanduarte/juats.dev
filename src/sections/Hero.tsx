import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import { useTranslation } from "react-i18next";
import DecryptedText from "../components/reactbits/DecryptedText";
import DotGrid from "../components/reactbits/DotGrid";
import Magnet from "../components/reactbits/Magnet";
import { useTheme } from "../context/ThemeContext";

const avatarWebp = "/avatar.webp";
const avatarJpg = "/avatar.jpg";

const CV_URL =
  "https://drive.google.com/file/d/1Gu7oQmcLx0UFqUKQ8OpyqPiv_-QJBU04/view?usp=sharing";

const HeroAvatar = () => (
  <picture>
    <source srcSet={avatarWebp} type="image/webp" />
    <img
      src={avatarJpg}
      alt="Juathan Coelho Duarte"
      width={350}
      height={470}
      fetchPriority="high"
      decoding="async"
      className="w-full h-full object-cover grayscale contrast-[1.05] transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.02]"
    />
  </picture>
);

const CornerTicks = () => (
  <>
    {[
      "top-0 left-0 border-t border-l",
      "top-0 right-0 border-t border-r",
      "bottom-0 left-0 border-b border-l",
      "bottom-0 right-0 border-b border-r",
    ].map((position) => (
      <span
        key={position}
        aria-hidden="true"
        className={`absolute w-3 h-3 border-crimson ${position}`}
      />
    ))}
  </>
);

const Hero = () => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.userAgent);

  const secondaryLinks = [
    {
      name: t("hero.cta.github"),
      url: "https://github.com/juathanduarte",
      icon: Github,
    },
    {
      name: t("hero.cta.linkedin"),
      url: "https://www.linkedin.com/in/juathanduarte",
      icon: Linkedin,
    },
  ];

  return (
    <section
      id="home"
      className="min-h-[88vh] flex flex-col justify-center relative overflow-hidden bg-canvas border-b border-line pt-28 pb-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(ellipse_80%_70%_at_60%_45%,#000_35%,transparent_100%)]"
      >
        <DotGrid
          dotSize={3}
          gap={22}
          baseColor={isDark ? "#2a2a2a" : "#d9d9d9"}
          activeColor={isDark ? "#f43f5e" : "#aa353d"}
          proximity={130}
          shockRadius={220}
          shockStrength={3}
          glow={0.3}
          swell={0.5}
          clickShock={true}
          dpr={1.5}
        />
      </div>

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-8 animate-slide-up">
            <p className="inline-flex w-fit items-center gap-2 px-3 py-1 bg-surface border border-line text-xs font-mono uppercase tracking-wider text-ink-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
              {t("hero.tagline")}
            </p>

            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold tracking-[-0.03em] text-ink leading-[1.02]">
              <DecryptedText
                key={t("hero.name")}
                text={t("hero.name")}
                animateOn="view"
                sequential={true}
                revealDirection="start"
                speed={35}
                characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}_"
                encryptedClassName="text-crimson"
              />
            </h1>

            <p className="max-w-xl text-base sm:text-lg font-mono text-ink-muted tracking-tight leading-relaxed">
              <span className="text-crimson font-medium">&gt;</span>{" "}
              {t("hero.impact")}
              <span
                aria-hidden="true"
                className="inline-block w-2 h-[1.1em] ml-1 align-text-bottom bg-crimson animate-cursor-blink"
              />
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Magnet
                padding={40}
                magnetStrength={4}
                wrapperClassName="block sm:inline-block"
                innerClassName="w-full"
              >
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-crimson hover:bg-crimson-hover text-white text-xs font-mono uppercase tracking-wider transition-colors duration-150"
                >
                  <FileText className="w-3.5 h-3.5" />
                  {t("hero.cta.cv")}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </Magnet>
              {secondaryLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Magnet
                    key={link.name}
                    padding={40}
                    magnetStrength={4}
                    wrapperClassName="block sm:inline-block"
                    innerClassName="w-full"
                  >
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-line bg-surface text-ink text-xs font-mono uppercase tracking-wider transition-colors duration-150 hover:border-crimson hover:text-crimson"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {link.name}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnet>
                );
              })}
            </div>

            <p className="hidden md:flex items-center gap-2 text-xs font-mono text-ink-muted">
              <kbd className="px-1.5 py-0.5 border border-line bg-surface text-ink">
                {isMac ? "⌘" : "Ctrl"}
              </kbd>
              <kbd className="px-1.5 py-0.5 border border-line bg-surface text-ink">
                K
              </kbd>
              <span>{t("hero.paletteHint")}</span>
            </p>
          </div>

          <div className="md:col-span-5 order-first md:order-none">
            <div className="group relative w-full max-w-[380px] aspect-[4/5] mx-auto md:ml-auto p-2 border border-line bg-surface">
              <CornerTicks />
              <div className="relative w-full h-full overflow-hidden bg-sunken">
                <HeroAvatar />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
