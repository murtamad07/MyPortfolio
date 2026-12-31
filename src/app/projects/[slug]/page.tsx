import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoArrowBackOutline, IoArrowForwardOutline } from "react-icons/io5";

import { ProjectScreenshot } from "@/components/page-components";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  caseStudies,
  caseStudyCopy,
  caseStudySections,
  getCaseStudy,
} from "@/lib/case-studies";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const language = (await searchParams).lang === "id" ? "id" : "en";
  const study = getCaseStudy(slug, language);
  const href = `/projects/${slug}${language === "id" ? "?lang=id" : ""}`;

  return study
    ? {
        title: `${study.title} | Murtamad Pratama`,
        description: study.overview,
        alternates: { canonical: href },
        openGraph: {
          title: `${study.title} | Murtamad Pratama`,
          description: study.overview,
          url: href,
        },
      }
    : {};
}

export default async function ProjectCaseStudy({
  params,
  searchParams,
}: ProjectPageProps) {
  const { slug } = await params;
  const language = (await searchParams).lang === "id" ? "id" : "en";
  const study = getCaseStudy(slug, language);
  const copy = caseStudyCopy[language];

  if (!study) notFound();

  return (
    <main
      lang={language}
      className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 sm:py-14 lg:px-8"
    >
      <article className="mx-auto max-w-[960px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <Link
            href={language === "id" ? "/?lang=id#projects" : "/#projects"}
            className="inline-flex min-h-9 items-center gap-1.5 text-[13px] font-medium text-accent transition hover:text-accent-hover"
          >
            <IoArrowBackOutline aria-hidden="true" />
            <span>{copy.back}</span>
          </Link>

          <div className="flex items-center gap-2">
            <div
              aria-label="Language selector"
              role="group"
              className="inline-flex overflow-hidden rounded-[4px] border border-line-strong bg-surface"
            >
              <Link
                href={`/projects/${slug}`}
                aria-current={language === "en" ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 items-center justify-center px-2.5 text-[11px] font-semibold transition ${
                  language === "en"
                    ? "bg-media text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                EN
              </Link>
              <Link
                href={`/projects/${slug}?lang=id`}
                aria-current={language === "id" ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 items-center justify-center border-l border-line px-2.5 text-[11px] font-semibold transition ${
                  language === "id"
                    ? "bg-media text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                ID
              </Link>
            </div>
            <ThemeToggle language={language} />
          </div>
        </div>

        <header className="pb-10 pt-10 sm:pb-12 sm:pt-12">
          <p className="font-mono text-xs text-accent">
            {study.role} · <span className="text-muted">{study.status}</span>
            {study.category && ` · ${study.category}`}
          </p>
          <h1 className="text-balance mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            {study.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-8 text-secondary sm:text-base">
            {study.overview}
          </p>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition hover:text-accent-hover"
            >
              <span>{study.liveUrl}</span>
              <IoArrowForwardOutline aria-hidden="true" />
            </a>
          )}
          {study.screenshot && (
            <ProjectScreenshot
              screenshot={study.screenshot}
              sizes="(min-width: 1024px) 960px, 100vw"
              className="mt-8"
            />
          )}
        </header>

        <div className="border-b border-line">
          {caseStudySections(study, language)
            .slice(1)
            .map(([title, items]) => (
              <section
                key={title}
                className="grid gap-4 border-t border-line py-7 lg:grid-cols-[14rem_1fr] lg:gap-10"
              >
                <h2 className="text-sm font-semibold text-foreground">{title}</h2>
                {items.length === 1 ? (
                  <p className="max-w-3xl text-sm leading-7 text-secondary sm:text-[15px]">
                    {items[0]}
                  </p>
                ) : (
                  <ul className="max-w-3xl space-y-2.5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4 text-sm leading-7 text-secondary before:absolute before:left-0 before:top-[0.72rem] before:h-px before:w-2 before:bg-accent sm:text-[15px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
        </div>
      </article>
    </main>
  );
}
