"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";

import { CaseStudyModal } from "@/components/CaseStudyModal";
import Header from "@/components/Header";
import { SectionScene, type ScenePosition } from "@/components/SectionScene";
import {
  IoArrowDownOutline,
  IoArrowUpOutline,
  IoChevronDownOutline,
  IoCloudUploadOutline,
  IoSendOutline,
} from "react-icons/io5";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { content, socialLinks } from "@/lib/content";
import {
  contactInputClass,
  MetricCard,
  ProfileVisual,
  ProjectCard,
  sectionContent,
  SectionLabel,
  ServiceCard,
} from "@/components/page-components";
import { Footer } from "@/components/footer";

type Language = "en" | "id";

const SCENE_IDS = [
  "home",
  "projects",
  "experience",
  "about",
  "services",
  "contact",
] as const;

const TRANSITION_COOLDOWN_MS = 680;

function subscribeLanguage(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("portfolio-language-change", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("portfolio-language-change", onChange);
  };
}

function getLanguage(): Language {
  return new URLSearchParams(window.location.search).get("lang") === "id"
    ? "id"
    : "en";
}

function setLanguage(language: Language) {
  const url = new URL(window.location.href);
  if (language === "id") url.searchParams.set("lang", "id");
  else url.searchParams.delete("lang");
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event("portfolio-language-change"));
}

const socialHandles: Record<string, string> = {
  GitHub: "@murtamad07",
  LinkedIn: "Murtamad Pratama",
  Instagram: "Gulekuning",
  Tiktok: "gulekuning",
  Portfolio: "murtamadpratama.my.id",
  Email: "murtamad501@gmail.com",
  WhatsApp: "+62 857 6283 5973",
};

function getScenePosition(index: number, activeIndex: number): ScenePosition {
  if (index === activeIndex) return "active";
  return index < activeIndex ? "above" : "below";
}

export default function Home() {
  const language = useSyncExternalStore<Language>(
    subscribeLanguage,
    getLanguage,
    () => "en",
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(
    null,
  );
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  const stageRef = useRef<HTMLElement>(null);
  const cvMenuRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const transitioningRef = useRef(false);
  const modalOpenRef = useRef(false);

  const copy = content[language];
  const selectedStudy = selectedProjectSlug
    ? (getCaseStudy(selectedProjectSlug, language) ?? null)
    : null;
  const selectedStudyHref = selectedProjectSlug
    ? `/projects/${selectedProjectSlug}${language === "id" ? "?lang=id" : ""}`
    : null;
  const closeProject = useCallback(() => setSelectedProjectSlug(null), []);

  const pagerLabels =
    language === "id"
      ? {
          names: ["Beranda", "Karya Pilihan", "Pengalaman", "Tentang", "Layanan", "Kontak"],
          prev: "Sebelum",
          next: "Lanjut",
        }
      : {
          names: ["Home", "Selected Work", "Experience", "About", "Services", "Contact"],
          prev: "Prev",
          next: "Next",
        };

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    modalOpenRef.current = Boolean(selectedProjectSlug);
  }, [selectedProjectSlug]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const goToScene = useCallback(
    (nextIndex: number, { instant = false, updateHash = true } = {}) => {
      if (nextIndex < 0 || nextIndex >= SCENE_IDS.length) return;
      if (nextIndex === activeIndexRef.current && !instant) return;
      if (transitioningRef.current && !instant) return;

      setCvMenuOpen(false);
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      const targetEl = document.getElementById(SCENE_IDS[nextIndex]);
      if (targetEl) targetEl.scrollTop = 0;

      if (!instant) {
        transitioningRef.current = true;
        window.setTimeout(() => {
          transitioningRef.current = false;
        }, TRANSITION_COOLDOWN_MS);
      }

      if (updateHash) {
        const url = new URL(window.location.href);
        url.hash = `#${SCENE_IDS[nextIndex]}`;
        window.history.replaceState(window.history.state, "", url);
      }
    },
    [],
  );

  const navigateById = useCallback(
    (sectionId: string) => {
      const idx = SCENE_IDS.indexOf(sectionId as (typeof SCENE_IDS)[number]);
      if (idx >= 0) goToScene(idx);
    },
    [goToScene],
  );

  // Honor initial URL hash (e.g. returning from /projects/[slug] to /#projects)
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const idx = SCENE_IDS.indexOf(hash as (typeof SCENE_IDS)[number]);
    if (idx > 0) {
      const frame = window.requestAnimationFrame(() => {
        goToScene(idx, { instant: true, updateHash: false });
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [goToScene]);

  // Close CV dropdown on outside click or Escape
  useEffect(() => {
    if (!cvMenuOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (cvMenuRef.current && !cvMenuRef.current.contains(event.target as Node)) {
        setCvMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setCvMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [cvMenuOpen]);

  // Wheel, touch swipe, and keyboard scene switching
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let touchStartY = 0;
    let touchStartAtTop = false;
    let touchStartAtBottom = false;

    function getEdgeState() {
      const current = document.getElementById(SCENE_IDS[activeIndexRef.current]);
      if (!current) return { atTop: true, atBottom: true };
      const atTop = current.scrollTop <= 6;
      const atBottom =
        current.scrollTop + current.clientHeight >= current.scrollHeight - 6;
      return { atTop, atBottom };
    }

    function handleWheel(event: WheelEvent) {
      if (modalOpenRef.current) return;
      if (Math.abs(event.deltaY) < 16) return;

      const { atTop, atBottom } = getEdgeState();
      if (event.deltaY > 0) {
        if (!atBottom) return;
        event.preventDefault();
        if (!transitioningRef.current && activeIndexRef.current < SCENE_IDS.length - 1) {
          goToScene(activeIndexRef.current + 1);
        }
      } else {
        if (!atTop) return;
        event.preventDefault();
        if (!transitioningRef.current && activeIndexRef.current > 0) {
          goToScene(activeIndexRef.current - 1);
        }
      }
    }

    function handleTouchStart(event: TouchEvent) {
      if (modalOpenRef.current || event.touches.length !== 1) return;
      const { atTop, atBottom } = getEdgeState();
      touchStartY = event.touches[0].clientY;
      touchStartAtTop = atTop;
      touchStartAtBottom = atBottom;
    }

    function handleTouchEnd(event: TouchEvent) {
      if (modalOpenRef.current || event.changedTouches.length !== 1) return;
      const deltaY = touchStartY - event.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 50) return;

      if (deltaY > 0 && touchStartAtBottom && activeIndexRef.current < SCENE_IDS.length - 1) {
        goToScene(activeIndexRef.current + 1);
      } else if (deltaY < 0 && touchStartAtTop && activeIndexRef.current > 0) {
        goToScene(activeIndexRef.current - 1);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (modalOpenRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const { atTop, atBottom } = getEdgeState();
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        if (atBottom && activeIndexRef.current < SCENE_IDS.length - 1) {
          event.preventDefault();
          goToScene(activeIndexRef.current + 1);
        }
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        if (atTop && activeIndexRef.current > 0) {
          event.preventDefault();
          goToScene(activeIndexRef.current - 1);
        }
      } else if (event.key === "Home") {
        event.preventDefault();
        goToScene(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goToScene(SCENE_IDS.length - 1);
      }
    }

    stage.addEventListener("wheel", handleWheel, { passive: false });
    stage.addEventListener("touchstart", handleTouchStart, { passive: true });
    stage.addEventListener("touchend", handleTouchEnd, { passive: true });
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      stage.removeEventListener("wheel", handleWheel);
      stage.removeEventListener("touchstart", handleTouchStart);
      stage.removeEventListener("touchend", handleTouchEnd);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [goToScene]);

  const contactCopy =
    language === "id"
      ? {
          sending: "Mengirim...",
          success: "Pesan terkirim. Terima kasih!",
          error: "Pesan gagal dikirim. Coba lagi sebentar lagi.",
        }
      : {
          sending: "Sending...",
          success: "Message sent. Thank you!",
          error: "Message failed to send. Please try again soon.",
        };
  const contactNotice =
    contactStatus === "sent"
      ? contactCopy.success
      : contactStatus === "error"
        ? contactCopy.error
        : "";

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (response.ok) {
        form.reset();
        setContactStatus("sent");
        return;
      }
    } catch {
      // The visible status below is enough for this simple form.
    }

    setContactStatus("error");
  }

  function mapProjectHref(href?: string) {
    if (!href) return undefined;
    return `${href}${language === "id" ? "?lang=id" : ""}`;
  }

  function getProjectOpen(href?: string) {
    const slug = href?.split("/").pop();
    if (slug && caseStudies[slug]) {
      return () => setSelectedProjectSlug(slug);
    }
    return undefined;
  }

  const featuredProject = copy.projects[0];
  const secondaryProjects = copy.projects.slice(1, 3);
  const servicesHeading = `${copy.ui.servicesHeadingAccent} ${copy.ui.servicesHeadingText} ${copy.ui.servicesHeadingLine} ${copy.ui.servicesHeadingLineAccent}`;

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-background text-foreground">
      <Header
        activeSection={SCENE_IDS[activeIndex]}
        connectLabel={copy.headerConnect}
        language={language}
        navItems={copy.navItems}
        onLanguageChange={setLanguage}
        onNavigate={navigateById}
      />

      <main ref={stageRef} className="relative flex-1 overflow-hidden">
        {/* Scene 0: Home / Hero */}
        <SectionScene
          id="home"
          position={getScenePosition(0, activeIndex)}
        >
          <div className={sectionContent}>
            <div className="grid items-center gap-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
              <div>
                <p className="font-mono text-xs text-accent">
                  Murtamad Pratama · {copy.ui.profileBadge}
                </p>
                <h1 className="text-balance mt-4 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.25rem]">
                  {copy.ui.heroHeadline}
                </h1>
                <p className="mt-5 max-w-xl text-[15px] leading-7 text-secondary sm:text-base">
                  {copy.ui.heroSummary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => goToScene(1)}
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-[4px] bg-accent px-5 text-[13.5px] font-semibold text-on-accent transition hover:bg-accent-hover"
                  >
                    {copy.ui.heroCtaProjects}
                  </button>

                  <div ref={cvMenuRef} className="relative">
                    <button
                      type="button"
                      aria-expanded={cvMenuOpen}
                      aria-haspopup="menu"
                      onClick={() => setCvMenuOpen((open) => !open)}
                      className="flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-line-strong bg-surface px-4 text-[13.5px] font-semibold text-foreground transition hover:border-accent hover:text-accent"
                    >
                      <IoCloudUploadOutline aria-hidden="true" />
                      <span>{copy.ui.heroCtaCv}</span>
                      <IoChevronDownOutline
                        aria-hidden="true"
                        className={`transition ${cvMenuOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {cvMenuOpen && (
                      <div
                        role="menu"
                        className="absolute left-0 top-full z-20 mt-1.5 min-w-52 overflow-hidden rounded-[4px] border border-line-strong bg-surface shadow-2xl shadow-black/50"
                      >
                        <a
                          role="menuitem"
                          href="/assets/Murtamad-Pratama-Full-Stack-Resume.pdf"
                          download="Murtamad-Pratama-Full-Stack-Resume.pdf"
                          onClick={() => setCvMenuOpen(false)}
                          className="block whitespace-nowrap px-4 py-2.5 text-[13px] font-medium text-secondary transition hover:bg-hover hover:text-foreground"
                        >
                          {copy.ui.heroCtaFullStackCv}
                        </a>
                        <a
                          role="menuitem"
                          href="/assets/Murtamad-Pratama-OutSystems-Resume.pdf"
                          download="Murtamad-Pratama-OutSystems-Resume.pdf"
                          onClick={() => setCvMenuOpen(false)}
                          className="block whitespace-nowrap border-t border-line px-4 py-2.5 text-[13px] font-medium text-secondary transition hover:bg-hover hover:text-foreground"
                        >
                          {copy.ui.heroCtaOutSystemsCv}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-9 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                  {copy.heroStats.map((stat) => (
                    <MetricCard
                      key={stat.label}
                      label={stat.label}
                      value={stat.value}
                    />
                  ))}
                </div>
              </div>
              <ProfileVisual />
            </div>
          </div>
        </SectionScene>

        {/* Scene 1: Selected Work */}
        <SectionScene
          id="projects"
          alt
          position={getScenePosition(1, activeIndex)}
        >
          <div className={sectionContent}>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionLabel>{copy.ui.workLabel}</SectionLabel>
                <h2 className="text-balance text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                  {copy.ui.projectsTitle}
                </h2>
              </div>
              <p className="max-w-md text-[13.5px] leading-6 text-muted">
                {copy.ui.projectsDescription}
              </p>
            </div>

            {featuredProject && (
              <ProjectCard
                language={language}
                variant="featured"
                project={{
                  ...featuredProject,
                  actionHref: mapProjectHref(featuredProject.actionHref),
                }}
                onOpen={getProjectOpen(featuredProject.actionHref)}
              />
            )}

            <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-2">
              {secondaryProjects.map((project) => (
                <ProjectCard
                  key={project.title}
                  language={language}
                  variant="grid"
                  project={{
                    ...project,
                    actionHref: mapProjectHref(project.actionHref),
                  }}
                  onOpen={getProjectOpen(project.actionHref)}
                />
              ))}
            </div>

            <div className="mt-5 overflow-hidden rounded-[4px] border border-line bg-surface">
              <div className="border-b border-line bg-media px-5 py-2.5">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-subtle">
                  {copy.ui.careerHighlightsTitle}
                </h3>
              </div>
              <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
                {copy.roadmap.map((item) => (
                  <div key={item.quarter} className="p-4 sm:px-5">
                    <p className="font-mono text-[11px] font-medium text-accent">
                      {item.quarter}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-5 text-secondary">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionScene>

        {/* Scene 2: Experience & Skills */}
        <SectionScene
          id="experience"
          position={getScenePosition(2, activeIndex)}
        >
          <div className={sectionContent}>
            <div className="mb-6">
              <SectionLabel>{copy.ui.experienceTitle}</SectionLabel>
              <h2 className="text-balance text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                {copy.ui.experienceTitle}
              </h2>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.65fr] lg:gap-10">
              <div className="border-t border-line">
                {copy.experiences.map((item) => (
                  <article
                    key={item.role}
                    className="grid gap-2 border-b border-line py-5 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-5"
                  >
                    <p className="font-mono text-[11.5px] leading-5 text-subtle sm:pt-0.5">
                      {item.period}
                    </p>
                    <div>
                      <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-foreground">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] text-accent">
                        {item.type}
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {item.details.map((detail) => (
                          <li
                            key={detail}
                            className="relative pl-3.5 text-[13px] leading-5 text-secondary before:absolute before:left-0 before:top-[0.6rem] before:h-px before:w-2 before:bg-line-strong"
                          >
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="rounded-[4px] border border-line bg-surface p-5 sm:p-6 lg:sticky lg:top-6 lg:self-start">
                <h2 className="text-[15px] font-semibold text-foreground">
                  {copy.ui.skillsTitle}
                </h2>
                <div className="mt-3 divide-y divide-line">
                  {copy.skills.map((group) => (
                    <div key={group.category} className="py-3 first:pt-0 last:pb-0">
                      <h3 className="font-mono text-[11px] font-medium text-accent">
                        {group.category}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-5 text-secondary">
                        {group.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </SectionScene>

        {/* Scene 3: About */}
        <SectionScene
          id="about"
          alt
          position={getScenePosition(3, activeIndex)}
        >
          <div className={sectionContent}>
            <div className="grid gap-8 rounded-[4px] border border-line-strong bg-surface p-6 sm:p-9 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
              <div>
                <SectionLabel>{copy.ui.aboutTitle}</SectionLabel>
                <h2 className="text-balance text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                  {copy.ui.aboutTitle}
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-8 text-secondary">
                  {copy.ui.aboutBody}
                </p>
              </div>
              <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
                <h3 className="text-base font-semibold text-foreground">
                  {copy.ui.currentFocusTitle}
                </h3>
                <ul className="mt-4 divide-y divide-line border-t border-line">
                  {copy.focusItems.map((item) => (
                    <li
                      key={item}
                      className="py-3 text-[13.5px] leading-6 text-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </SectionScene>

        {/* Scene 4: Services & Credentials */}
        <SectionScene
          id="services"
          position={getScenePosition(4, activeIndex)}
        >
          <div className={sectionContent}>
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-12">
              <div>
                <SectionLabel>{copy.ui.servicesLabel}</SectionLabel>
                <h2 className="text-balance text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                  {servicesHeading}
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-secondary">
                {copy.ui.servicesIntro}
              </p>
            </div>

            <div className="mt-7">
              <h3 className="font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-subtle">
                {copy.ui.capabilitiesTitle}
              </h3>
              <div className="mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {copy.services.map((service) => (
                  <ServiceCard key={service.title} service={service} />
                ))}
              </div>
            </div>

            <div className="mt-7 border-t border-line pt-6">
              <h3 className="font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-subtle">
                {copy.ui.credentialsTitle}
              </h3>
              <div className="mt-3 grid gap-4 lg:grid-cols-3">
                {copy.credentials.map((item) => (
                  <article
                    key={item.name}
                    className="rounded-[4px] border border-line bg-surface p-5"
                  >
                    <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-[15px] font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[12.5px] leading-5 text-muted">
                      {item.meta}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {item.features.map((feature) => (
                        <li
                          key={feature}
                          className="relative pl-3.5 text-[12.5px] leading-5 text-secondary before:absolute before:left-0 before:top-[0.6rem] before:h-px before:w-2 before:bg-accent"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </SectionScene>

        {/* Scene 5: Contact & Footer */}
        <SectionScene
          id="contact"
          alt
          position={getScenePosition(5, activeIndex)}
        >
          <div className={sectionContent}>
            <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              <div>
                <SectionLabel>{copy.ui.contactLabel}</SectionLabel>
                <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                  {copy.ui.contactTitle}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-secondary">
                  {copy.ui.contactDescription}
                </p>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-foreground">
                    {copy.ui.contactSocialTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {copy.ui.contactSocialDescription}
                  </p>
                  <div className="mt-3 border-t border-line">
                    {socialLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          className="group flex items-center justify-between gap-3 border-b border-line py-2.5 text-sm transition"
                        >
                          <span className="flex items-center gap-2.5 text-xs text-muted">
                            <Icon className="text-base text-accent" aria-hidden="true" />
                            <span>{item.label}</span>
                          </span>
                          <span className="truncate text-[13px] font-medium text-foreground group-hover:text-accent">
                            {socialHandles[item.label]}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="rounded-[4px] border border-line-strong bg-surface p-6"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {copy.ui.contactFormTitle}
                </h3>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-medium text-secondary">
                    {copy.ui.contactNameLabel}
                    <input
                      required
                      name="name"
                      type="text"
                      maxLength={120}
                      autoComplete="name"
                      placeholder={copy.ui.contactNamePlaceholder}
                      className={contactInputClass}
                    />
                  </label>
                  <label className="text-xs font-medium text-secondary">
                    {copy.ui.contactEmailLabel}
                    <input
                      required
                      name="email"
                      type="email"
                      maxLength={254}
                      autoComplete="email"
                      placeholder={copy.ui.contactEmailPlaceholder}
                      className={contactInputClass}
                    />
                  </label>
                </div>

                <label className="hidden" aria-hidden="true">
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>

                <label className="mt-4 block text-xs font-medium text-secondary">
                  {copy.ui.contactSubjectLabel}
                  <input
                    required
                    name="subject"
                    type="text"
                    maxLength={160}
                    placeholder={copy.ui.contactSubjectPlaceholder}
                    className={contactInputClass}
                  />
                </label>

                <label className="mt-4 block text-xs font-medium text-secondary">
                  {copy.ui.contactMessageLabel}
                  <textarea
                    required
                    name="message"
                    rows={5}
                    maxLength={4000}
                    placeholder={copy.ui.contactMessagePlaceholder}
                    className={`${contactInputClass} resize-y`}
                  />
                </label>

                <button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className="mt-5 flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-accent px-5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {contactStatus === "sending"
                    ? contactCopy.sending
                    : copy.ui.contactButton}
                  <IoSendOutline className="text-base" aria-hidden="true" />
                </button>
                {contactNotice && (
                  <p
                    role="status"
                    className={`mt-3 text-xs ${
                      contactStatus === "sent" ? "text-accent" : "text-danger"
                    }`}
                  >
                    {contactNotice}
                  </p>
                )}
              </form>
            </div>

            <Footer
              rights={copy.ui.footerRights}
              onGoHome={() => goToScene(0)}
            />
          </div>
        </SectionScene>
      </main>

      {/* Fixed Bottom Scene Pager */}
      <nav
        aria-label="Section pager"
        className="relative z-40 h-11 shrink-0 border-t border-line bg-background"
      >
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="min-w-0 truncate font-mono text-[11.5px] text-muted sm:min-w-[150px]">
            <strong className="font-semibold text-foreground">
              {activeIndex + 1} / {SCENE_IDS.length}
            </strong>{" "}
            · {pagerLabels.names[activeIndex]}
          </p>

          <div className="hidden items-center gap-2 sm:flex">
            {SCENE_IDS.map((id, idx) => (
              <button
                key={id}
                type="button"
                aria-label={pagerLabels.names[idx]}
                aria-current={idx === activeIndex ? "step" : undefined}
                onClick={() => goToScene(idx)}
                className="group flex h-5 w-7 cursor-pointer items-center p-0"
              >
                <span
                  className={`block w-full transition ${
                    idx === activeIndex
                      ? "h-[3px] bg-accent"
                      : "h-[2px] bg-line-strong group-hover:bg-muted"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:min-w-[150px]">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => goToScene(activeIndex - 1)}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[4px] border border-line-strong bg-surface px-2.5 text-[11.5px] font-medium text-secondary transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <IoArrowUpOutline aria-hidden="true" />
              <span>{pagerLabels.prev}</span>
            </button>
            <button
              type="button"
              disabled={activeIndex === SCENE_IDS.length - 1}
              onClick={() => goToScene(activeIndex + 1)}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-[4px] border border-line-strong bg-surface px-2.5 text-[11.5px] font-medium text-secondary transition hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              <span>{pagerLabels.next}</span>
              <IoArrowDownOutline aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      <CaseStudyModal
        href={selectedStudyHref}
        study={selectedStudy}
        language={language}
        onClose={closeProject}
      />
    </div>
  );
}
