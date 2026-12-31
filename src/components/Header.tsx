"use client";

import { useEffect, useRef } from "react";
import { IoArrowForwardOutline, IoMenuOutline } from "react-icons/io5";
import { ThemeToggle } from "@/components/ThemeToggle";

type Language = "en" | "id";

type HeaderProps = {
  activeSection: string;
  connectLabel: string;
  language: Language;
  navItems: { label: string; href: string }[];
  onLanguageChange: (language: Language) => void;
  onNavigate: (sectionId: string) => void;
};

const languageOptions: { label: string; value: Language }[] = [
  { label: "EN", value: "en" },
  { label: "ID", value: "id" },
];

export default function Header({
  activeSection,
  connectLabel,
  language,
  navItems,
  onLanguageChange,
  onNavigate,
}: HeaderProps) {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const menu = mobileMenuRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) {
        menu.removeAttribute("open");
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && mobileMenuRef.current?.open) {
        mobileMenuRef.current.removeAttribute("open");
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    event.preventDefault();
    mobileMenuRef.current?.removeAttribute("open");
    onNavigate(href.replace("#", ""));
  }

  return (
    <header className="relative z-50 h-16 shrink-0 border-b border-line bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, "#home")}
          aria-label="Murtamad Pratama - home"
          className="whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-foreground transition hover:text-accent"
        >
          <span className="sm:hidden">
            MP<span className="text-accent">.</span>
          </span>
          <span className="hidden sm:inline">
            Murtamad Pratama<span className="text-accent">.</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const isActive = item.href === `#${activeSection}`;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`border-b py-1.5 text-[13px] font-medium transition ${
                  isActive
                    ? "border-accent text-foreground"
                    : "border-transparent text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            aria-label="Language selector"
            role="group"
            className="inline-flex overflow-hidden rounded-[4px] border border-line-strong bg-surface"
          >
            {languageOptions.map((item, idx) => {
              const isActive = language === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onLanguageChange(item.value)}
                  className={`h-9 min-w-9 cursor-pointer px-2.5 text-[11px] font-semibold transition ${
                    idx > 0 ? "border-l border-line" : ""
                  } ${
                    isActive
                      ? "bg-media text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <ThemeToggle language={language} />

          <a
            href="mailto:murtamad501@gmail.com"
            className="hidden h-9 items-center gap-1.5 rounded-[4px] border border-line-strong bg-surface px-3.5 text-[13px] font-semibold text-foreground transition hover:border-accent hover:text-accent sm:inline-flex"
          >
            {connectLabel}
            <IoArrowForwardOutline aria-hidden="true" />
          </a>

          <details ref={mobileMenuRef} className="group relative lg:hidden">
            <summary
              aria-label="Open navigation menu"
              className="grid h-9 w-9 cursor-pointer list-none place-items-center rounded-[4px] border border-line-strong bg-surface text-lg text-secondary transition hover:border-accent hover:text-foreground"
            >
              <IoMenuOutline aria-hidden="true" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-[4px] border border-line-strong bg-surface p-2 shadow-2xl shadow-black/50"
            >
              {navItems.map((item) => {
                const isActive = item.href === `#${activeSection}`;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(event) => handleNavClick(event, item.href)}
                    className={`flex min-h-10 items-center rounded-[4px] px-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-media text-accent"
                        : "text-secondary hover:bg-hover hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="mailto:murtamad501@gmail.com"
                onClick={() => mobileMenuRef.current?.removeAttribute("open")}
                className="mt-1 flex min-h-10 items-center justify-between border-t border-line px-3 pt-2 text-sm font-semibold text-accent"
              >
                {connectLabel}
                <IoArrowForwardOutline aria-hidden="true" />
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
