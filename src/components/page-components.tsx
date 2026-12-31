import Image from "next/image";
import type { MouseEvent, ReactNode } from "react";
import { IoArrowForwardOutline } from "react-icons/io5";

import type { Project, Service, Social } from "@/lib/content";

export const sectionShell =
  "relative scroll-mt-24 border-t border-line py-20 sm:py-24 lg:py-28";

export const sectionContent =
  "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

export const contactInputClass =
  "mt-2 w-full border border-line-strong bg-transparent px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-subtle hover:border-foreground/30 focus:border-accent/70 focus:ring-2 focus:ring-accent/15";

export function ProfileVisual() {
  return (
    <figure className="mx-auto w-full max-w-md border-y border-line-strong py-3 lg:mr-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-media">
        <Image
          src="/assets/PhotoProfile.png"
          alt="Murtamad Pratama profile photo"
          fill
          priority
          sizes="(min-width: 1024px) 448px, 88vw"
          className="object-cover saturate-[0.9]"
        />
      </div>
    </figure>
  );
}

export function ProjectCard({
  index,
  project,
  language,
  onOpen,
}: {
  index: number;
  project: Project;
  language: "en" | "id";
  onOpen?: () => void;
}) {
  const copy = language === "id"
    ? { problem: "Masalah yang diselesaikan", solution: "Solusi", scope: "Kontribusi teknis" }
    : { problem: "Problem addressed", solution: "Solution", scope: "Engineering scope" };

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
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

  return (
    <article className="border-t border-line">
      <a
        href={project.actionHref}
        onClick={handleClick}
        className="group grid gap-6 py-9 transition hover:bg-hover sm:py-11 lg:grid-cols-[3rem_minmax(0,0.9fr)_minmax(22rem,1.1fr)] lg:gap-10"
      >
        <p className="font-mono text-xs text-subtle">
          {String(index + 1).padStart(2, "0")}
        </p>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
            {project.role} / {project.status}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-foreground transition group-hover:text-accent-hover sm:text-3xl">
            {project.title}
          </h3>
          {project.category && (
            <p className="mt-3 font-mono text-xs text-accent">
              {project.category}
            </p>
          )}
          {project.problem && (
            <div className="mt-5 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-subtle">
                {copy.problem}
              </p>
              <p className="mt-2 text-sm leading-7 text-secondary">{project.problem}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                {copy.solution}
              </p>
            </div>
          )}
          <p className={`${project.problem ? "mt-2" : "mt-4"} max-w-xl text-sm leading-7 text-muted`}>
            {project.context}
          </p>
          {project.screenshot && (
            <ProjectScreenshot
              screenshot={project.screenshot}
              sizes="(min-width: 1024px) 480px, (min-width: 640px) 90vw, 100vw"
            />
          )}
          {project.liveUrl && (
            <p className="mt-4 break-all font-mono text-[11px] text-accent">
              Live · {project.liveUrl}
            </p>
          )}
        </div>

        <div className="lg:border-l lg:border-line lg:pl-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">
            {copy.scope}
          </p>
          <ul className="mt-4 space-y-3">
            {project.responsibilities.slice(0, 2).map((item) => (
              <li
                key={item}
                className="relative pl-5 text-sm leading-6 text-secondary before:absolute before:left-0 before:top-[0.65rem] before:h-px before:w-2 before:bg-accent"
              >
                {item}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="whitespace-nowrap border border-line-strong px-2 py-1 font-mono text-[11px] leading-5 text-secondary"
              >
                {technology}
              </li>
            ))}
          </ul>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4">
            {project.actionLabel}
            <IoArrowForwardOutline aria-hidden="true" />
          </span>
        </div>
      </a>
    </article>
  );
}

export function ProjectScreenshot({
  screenshot,
  sizes,
}: {
  screenshot: NonNullable<Project["screenshot"]>;
  sizes: string;
}) {
  return (
    <figure className="mt-6 overflow-hidden border border-line-strong">
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        sizes={sizes}
        className="h-auto w-full"
      />
      {screenshot.caption && (
        <figcaption className="border-t border-line bg-surface px-3 py-2 text-xs leading-6 text-muted">
          {screenshot.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="border-t border-line py-6">
      <div className="flex items-center gap-3 text-accent">
        <Icon className="text-lg" aria-hidden="true" />
        <h3 className="text-base font-semibold text-foreground">{service.title}</h3>
      </div>
      <p className="mt-3 max-w-md text-sm leading-7 text-muted">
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
      className="grid h-11 w-11 place-items-center text-xl text-muted transition hover:text-accent"
    >
      <Icon aria-hidden="true" />
    </a>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        {children}
      </span>
      <span className="h-px w-16 bg-line-strong" aria-hidden="true" />
    </div>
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
    <div className="border-t border-line-strong pt-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium leading-6 text-secondary">{value}</p>
    </div>
  );
}
