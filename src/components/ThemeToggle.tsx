"use client";

import { useSyncExternalStore } from "react";
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";

type Theme = "dark" | "light";
const storageKey = "portfolio-theme";
const changeEvent = "portfolio-theme-change";

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerTheme(): Theme {
  return "dark";
}

function subscribeTheme(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== storageKey && event.key !== null) return;
    document.documentElement.dataset.theme = event.newValue === "light" ? "light" : "dark";
    onChange();
  }

  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeToggle({ language = "en" }: { language?: "en" | "id" }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const label =
    language === "id"
      ? theme === "dark"
        ? "Aktifkan mode terang"
        : "Aktifkan mode gelap"
      : theme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode";

  function toggleTheme() {
    const nextTheme = getTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={theme === "light"}
      onClick={toggleTheme}
      className="theme-toggle relative grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-[4px] border border-line-strong bg-surface text-base text-secondary transition hover:border-accent hover:text-accent"
    >
      <IoSunnyOutline aria-hidden="true" className="theme-icon-sun" />
      <IoMoonOutline aria-hidden="true" className="theme-icon-moon" />
    </button>
  );
}
