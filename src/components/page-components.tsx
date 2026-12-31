import Image from "next/image";
import type { MouseEvent, ReactNode } from "react";
import { IoArrowForwardOutline, IoOpenOutline } from "react-icons/io5";

import type { Project, Service, Social } from "@/lib/content";

export const sectionContent = "mx-auto w-full max-w-[1120px] px-4 sm:px-6 lg:px-8";

export const contactInputClass =
  "mt-1.5 w-full rounded-[4px] border border-line-strong bg-background px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-subtle hover:border-foreground/30 focus:border-accent";

export function ProfileVisual() {
  return (
    <figure className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[4px] border border-line-strong bg-surface lg:mr-0">
      <div className="relative aspect-[4/5] bg-media">
        <Image
          src="/assets/PhotoProfile.png"
          alt="Murtamad Pratama profile photo"
          fill
          priority
          sizes="(min-width: 1024px) 340px, 82vw"
          className="object-cover object-top"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t border-line px-3.5 py-2.5 text-xs">
        <strong className="font-semibold text-foreground">Murtamad Pratama</strong>
        <span className="font-mono text-[11px] text-muted">Medan, ID · UTC+7</span>
      </figcaption>
    </figure>
  );
}

export function ProjectScreenshot({
  screenshot,
  sizes,
  compact = false,
  className = "",
}: {
  screenshot: NonNullable<Project["screenshot"]>;
  sizes: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-[4px] border border-line-strong bg-media ${className}`}
    >
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        sizes={sizes}
        className={
          compact
            ? "h-auto max-h-[210px] w-full bg-background object-contain"
            : "h-auto w-full object-cover"
        }
      />
      {screenshot.caption && (
        <figcaption className="border-t border-line bg-surface px-3 py-2 text-[11.5px] leading-5 text-muted">
          {screenshot.caption}
        </figcaption>
      )}
    </figure>
  );
}

function getHostname(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function ProjectCard({
  project,
  language,
  variant = "grid",
  onOpen,
}: {
  project: Project;
  language: "en" | "id";
  variant?: "featured" | "grid";
  onOpen?: () => void;
}) {
  const copy =
    language === "id"
      ? { problem: "Masalah yang diselesaikan", solution: "Solusi", scope: "Kontribusi teknis" }
      : { problem: "Problem addressed", solution: "Solution", scope: "Engineering scope" };

  function handleCaseStudyClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      !onOpen ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onOpen();
  }

  if (variant === "featured") {
    return (
      <article className="overflow-hidden rounded-[4px] border border-line-strong bg-surface">
        <div className="grid lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
          <div className="flex flex-col p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px]">
              <span className="font-medium text-accent">{project.role}</span>
              <span className="text-subtle" aria-hidden="true">
                ·
              </span>
              <span className="text-muted">{project.status}</span>
            </div>

            <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[26px]">
              {project.title}
            </h3>
            {project.category && (
              <p className="mt-1 text-xs text-muted">{project.category}</p>
            )}

            {project.problem && (
              <div className="mt-4 border-l-2 border-accent bg-background px-3.5 py-2.5 text-[13px] leading-6 text-secondary">
                <span className="mb-0.5 block font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-subtle">
                  {copy.problem}
                </span>
                {project.problem}
              </div>
            )}

            <p className="mt-3 text-[13.5px] leading-6 text-secondary">
              {project.context}
            </p>

            <ul className="mt-3.5 space-y-1.5">
              {project.responsibilities.slice(0, 2).map((item) => (
                <li
                  key={item}
                  className="relative pl-3.5 text-[13px] leading-5 text-muted before:absolute before:left-0 before:top-[0.6rem] before:h-px before:w-2 before:bg-accent"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-4 font-mono text-[11.5px] leading-5 text-subtle">
              {project.stack.join(" · ")}
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
              {project.actionHref && (
                <a
                  href={project.actionHref}
                  onClick={handleCaseStudyClick}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] bg-accent px-4 text-[13px] font-semibold text-on-accent transition hover:bg-accent-hover"
                >
                  <span>{project.actionLabel}</span>
                  <IoArrowForwardOutline aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 border-b border-transparent text-[13px] font-medium text-accent transition hover:border-accent hover:text-accent-hover"
                >
                  <span>{getHostname(project.liveUrl)}</span>
                  <IoOpenOutline aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {project.screenshot && (
            <div className="flex flex-col justify-center border-t border-line bg-media p-4 sm:p-5 lg:border-l lg:border-t-0">
              <figure className="overflow-hidden rounded-[4px] border border-line-strong bg-background">
                <Image
                  src={project.screenshot.src}
                  alt={project.screenshot.alt}
                  width={project.screenshot.width}
                  height={project.screenshot.height}
                  sizes="(min-width: 1024px) 560px, 92vw"
                  className="h-auto max-h-[360px] w-full object-cover object-top"
                />
              </figure>
              {project.screenshot.caption && (
                <p className="mt-2.5 text-[11.5px] leading-5 text-muted">
                  {project.screenshot.caption}
                </p>
              )}
            </div>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-[4px] border border-line bg-surface transition hover:border-line-strong">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-media px-5 py-2.5 font-mono text-[11px]">
        <span className="font-medium text-accent">{project.role}</span>
        <span className="text-muted">{project.status}</span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {project.screenshot && (
          <ProjectScreenshot
            screenshot={project.screenshot}
            sizes="(min-width: 1024px) 480px, 92vw"
            compact
            className="mb-4"
          />
        )}

        <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground">
          {project.title}
        </h3>
        {project.category && (
          <p className="mt-0.5 text-xs text-muted">{project.category}</p>
        )}

        {project.problem && (
          <div className="mt-3.5 border-l-2 border-accent bg-background px-3 py-2 text-[12.5px] leading-5 text-secondary">
            <span className="mb-0.5 block font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-subtle">
              {copy.problem}
            </span>
            {project.problem}
          </div>
        )}

        <p className="mt-3 text-[13px] leading-6 text-secondary">
          {project.context}
        </p>

        <ul className="mt-3 space-y-1.5">
          {project.responsibilities.slice(0, 2).map((item) => (
            <li
              key={item}
              className="relative pl-3.5 text-[12.5px] leading-5 text-muted before:absolute before:left-0 before:top-[0.6rem] before:h-px before:w-2 before:bg-accent"
            >
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-3.5 font-mono text-[11px] leading-5 text-subtle">
          {project.stack.join(" · ")}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-4">
          {project.actionHref && (
            <a
              href={project.actionHref}
              onClick={handleCaseStudyClick}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-[4px] border border-line-strong bg-background px-3.5 text-[12.5px] font-semibold text-foreground transition hover:border-accent hover:text-accent"
            >
              <span>{project.actionLabel}</span>
              <IoArrowForwardOutline aria-hidden="true" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 border-b border-transparent text-[12.5px] font-medium text-accent transition hover:border-accent hover:text-accent-hover"
            >
              <span>{getHostname(project.liveUrl)}</span>
              <IoOpenOutline aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="rounded-[4px] border border-line bg-surface p-5">
      <div className="flex items-center gap-2.5 text-accent">
        <Icon className="text-lg" aria-hidden="true" />
        <h3 className="text-[15px] font-semibold text-foreground">{service.title}</h3>
      </div>
      <p className="mt-2.5 text-[13px] leading-6 text-secondary">
        {service.description}
      </p>
    </article>
  );
}

export function Sosmed({ item }: { item: Social }) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      aria-label={item.label}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      className="grid h-9 w-9 place-items-center rounded-[4px] text-lg text-muted transition hover:bg-surface hover:text-accent"
    >
      <Icon aria-hidden="true" />
    </a>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 font-mono text-[11.5px] font-medium text-accent">
      {children}
    </p>
  );
}

export function MetricCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-t border-line pt-3.5">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-subtle">
        {label}
      </p>
      <p className="mt-1 text-[13px] font-semibold leading-5 text-foreground">
        {value}
      </p>
    </div>
  );
}
