"use client";

import { IoArrowForwardOutline, IoMenuOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

type Language = "en" | "id";

type HeaderProps = {
  connectLabel: string;
  language: Language;
  navItems: { label: string; href: string }[];
  onLanguageChange: (language: Language) => void;
};

const languageOptions: { label: string; value: Language }[] = [
  { label: "EN", value: "en" },
  { label: "ID", value: "id" },
];

export default function Header({
  connectLabel,
  language,
  navItems,
  onLanguageChange,
}: HeaderProps) {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".section-scene"));
    let frame = 0;

    function updateActiveSection() {
      frame = 0;
      let active = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 128) break;
        active = section.id;
      }
      setActiveSection(active);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-line bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label="Murtamad Pratama - home"
          className="text-sm font-semibold tracking-[-0.015em] text-foreground sm:text-base"
        >
          <span className="sm:hidden">MP</span>
          <span className="hidden sm:inline">Murtamad Pratama</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === `#${activeSection}` ? "location" : undefined}
              className={`border-b py-2 text-xs font-semibold transition ${item.href === `#${activeSection}` ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle language={language} />
          <div aria-label="Language selector" role="group" className="flex items-center">
            {languageOptions.map((item) => {
              const isActive = language === item.value;

              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onLanguageChange(item.value)}
                  className={`h-10 min-w-9 px-1 text-[11px] font-bold transition ${
                    isActive
                      ? "text-accent underline decoration-accent/50 underline-offset-4"
                      : "text-subtle hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <a
            href="mailto:murtamad501@gmail.com"
            className="hidden min-h-11 items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition hover:text-accent-hover sm:inline-flex"
          >
            {connectLabel}
            <IoArrowForwardOutline aria-hidden="true" />
          </a>
          <details className="group relative lg:hidden">
            <summary
              aria-label="Open navigation menu"
              className="grid h-11 w-11 cursor-pointer list-none place-items-center text-xl text-secondary transition hover:text-foreground"
            >
              <IoMenuOutline aria-hidden="true" />
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-full mt-3 w-64 border border-line-strong bg-surface p-3 shadow-2xl shadow-black/50"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                    aria-current={item.href === `#${activeSection}` ? "location" : undefined}
                  onClick={(event) =>
                    event.currentTarget.closest("details")?.removeAttribute("open")
                  }
                  className={`flex min-h-11 items-center border-b border-line px-2 text-sm font-semibold transition ${item.href === `#${activeSection}` ? "bg-accent/10 text-accent" : "text-secondary hover:text-foreground"}`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="mailto:murtamad501@gmail.com"
                onClick={(event) =>
                  event.currentTarget.closest("details")?.removeAttribute("open")
                }
                className="mt-2 flex min-h-11 items-center justify-between px-2 text-sm font-bold text-accent"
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
