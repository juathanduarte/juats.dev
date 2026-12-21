import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Github,
  Languages,
  Linkedin,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { scroller } from "react-scroll";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../hooks/useLanguage";

const OPEN_EVENT = "juats:open-command-palette";
const EMAIL = "juathanduarte13@gmail.com";
const CV_URL =
  "https://drive.google.com/file/d/1Gu7oQmcLx0UFqUKQ8OpyqPiv_-QJBU04/view?usp=sharing";
const SECTIONS = [
  "home",
  "about",
  "technologies",
  "projects",
  "volunteer",
  "contact",
];

const LANGUAGE_KEYWORDS: Record<string, string> = {
  "pt-BR": "portugues portuguese portugues brasil",
  en: "ingles english",
  es: "espanhol espanol spanish",
};

export const openCommandPalette = () => {
  window.dispatchEvent(new Event(OPEN_EVENT));
};

type TGroup = "navigate" | "actions" | "links";

interface ICommand {
  id: string;
  group: TGroup;
  label: string;
  hint?: string;
  keywords?: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
  keepOpen?: boolean;
  run: () => void;
}

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const CommandPalette = () => {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const listId = useId();
  const titleId = useId();

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
    setCopied(false);
    previousFocus.current?.focus?.();
  }, []);

  const open = useCallback(() => {
    previousFocus.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isOpen) close();
        else open();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(OPEN_EVENT, open);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(OPEN_EVENT, open);
    };
  }, [isOpen, open, close]);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [isOpen]);

  const commands = useMemo<ICommand[]>(() => {
    const navigate: ICommand[] = SECTIONS.map((section) => {
      const name = t(`header.navigation.${section}`);
      return {
        id: `go-${section}`,
        group: "navigate",
        label: t("palette.goTo", { section: name }),
        keywords: section,
        icon: ArrowRight,
        run: () =>
          scroller.scrollTo(section, {
            smooth: true,
            duration: 800,
            offset: -80,
          }),
      };
    });

    const actions: ICommand[] = [
      {
        id: "theme",
        group: "actions",
        label: t("palette.toggleTheme"),
        keywords: "theme dark light tema escuro claro oscuro",
        icon: theme === "dark" ? Sun : Moon,
        keepOpen: true,
        run: toggleTheme,
      },
      ...availableLanguages.map<ICommand>((language) => ({
        id: `lang-${language.code}`,
        group: "actions",
        label: t("palette.language", { language: language.name }),
        keywords: `language idioma lingua ${language.code} ${LANGUAGE_KEYWORDS[language.code] ?? ""}`,
        icon: Languages,
        active: currentLanguage === language.code,
        keepOpen: true,
        run: () => changeLanguage(language.code),
      })),
      {
        id: "copy-email",
        group: "actions",
        label: copied ? t("palette.copied") : t("palette.copyEmail"),
        hint: EMAIL,
        keywords: "email mail contato contact",
        icon: copied ? Check : Copy,
        keepOpen: true,
        run: () => {
          navigator.clipboard
            ?.writeText(EMAIL)
            .then(() => setCopied(true))
            .catch(() => setCopied(false));
        },
      },
    ];

    const links: ICommand[] = [
      {
        id: "github",
        group: "links",
        label: t("palette.openGithub"),
        icon: Github,
        run: () =>
          window.open("https://github.com/juathanduarte", "_blank", "noopener"),
      },
      {
        id: "linkedin",
        group: "links",
        label: t("palette.openLinkedin"),
        icon: Linkedin,
        run: () =>
          window.open(
            "https://www.linkedin.com/in/juathanduarte",
            "_blank",
            "noopener"
          ),
      },
      {
        id: "cv",
        group: "links",
        label: t("palette.openCv"),
        keywords: "cv resume curriculo",
        icon: FileText,
        run: () => window.open(CV_URL, "_blank", "noopener"),
      },
    ];

    return [...navigate, ...actions, ...links];
  }, [
    t,
    theme,
    toggleTheme,
    availableLanguages,
    currentLanguage,
    changeLanguage,
    copied,
  ]);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    if (!needle) return commands;
    return commands.filter((command) =>
      normalize(
        `${command.label} ${command.keywords ?? ""} ${command.hint ?? ""}`
      ).includes(needle)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex((index) =>
      Math.min(index, Math.max(filtered.length - 1, 0))
    );
  }, [filtered.length]);

  useEffect(() => {
    if (!isOpen) return;
    const element = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`
    );
    element?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, isOpen]);

  const runCommand = (command: ICommand) => {
    command.run();
    if (!command.keepOpen) close();
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % Math.max(filtered.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(
        (index) =>
          (index - 1 + Math.max(filtered.length, 1)) %
          Math.max(filtered.length, 1)
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const command = filtered[activeIndex];
      if (command) runCommand(command);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      event.preventDefault();
    }
  };

  if (!isOpen) return null;

  const groups: TGroup[] = ["navigate", "actions", "links"];
  const activeId = filtered[activeIndex]
    ? `${listId}-${filtered[activeIndex].id}`
    : undefined;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close"
        className="absolute inset-0 bg-canvas/70 backdrop-blur-sm animate-fade-in cursor-default"
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-xl bg-surface border border-line shadow-2xl animate-slide-up"
      >
        <h2 id={titleId} className="sr-only">
          {t("palette.title")}
        </h2>
        <div className="flex items-center gap-3 px-4 border-b border-line">
          <Search
            className="w-4 h-4 text-crimson shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={t("palette.placeholder")}
            className="w-full py-4 bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none focus-visible:outline-none"
          />
          <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] font-mono border border-line text-ink-muted">
            esc
          </kbd>
        </div>

        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={t("palette.title")}
          className="max-h-[50vh] overflow-y-auto py-2"
        >
          {filtered.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-ink-muted">
              {t("palette.empty")}
            </p>
          )}
          {groups.map((group) => {
            const items = filtered.filter((command) => command.group === group);
            if (!items.length) return null;
            return (
              <div key={group} role="presentation" className="py-1">
                <p
                  role="presentation"
                  className="px-4 pt-2 pb-1 text-[10px] font-mono uppercase tracking-[0.08em] text-ink-muted"
                >
                  {t(`palette.groups.${group}`)}
                </p>
                {items.map((command) => {
                  const index = filtered.indexOf(command);
                  const isActive = index === activeIndex;
                  const Icon = command.icon;
                  return (
                    <div
                      key={command.id}
                      id={`${listId}-${command.id}`}
                      role="option"
                      tabIndex={-1}
                      aria-selected={isActive}
                      data-index={index}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => runCommand(command)}
                      onKeyDown={() => {}}
                      className={`mx-2 flex items-center gap-3 px-3 py-2.5 text-sm cursor-pointer border-l-2 transition-colors duration-100 ${
                        isActive
                          ? "bg-canvas border-crimson text-ink"
                          : "border-transparent text-ink-muted"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${isActive ? "text-crimson" : ""}`}
                      />
                      <span className="flex-1 truncate">{command.label}</span>
                      {command.hint && (
                        <span className="hidden sm:inline text-xs font-mono text-ink-muted truncate">
                          {command.hint}
                        </span>
                      )}
                      {command.active && (
                        <Check
                          className="w-4 h-4 text-crimson"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <p className="px-4 py-2.5 border-t border-line text-[10px] font-mono text-ink-muted">
          {t("palette.footer")}
        </p>
      </div>
    </div>
  );
};

export default CommandPalette;
