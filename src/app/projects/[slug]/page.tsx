import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectScreenshot } from "@/components/page-components";
import { ThemeToggle } from "@/components/ThemeToggle";
import { caseStudies, caseStudyCopy, caseStudySections, getCaseStudy } from "@/lib/case-studies";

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
  const language = (await searchParams).lang === "id" ? "id" : "en";
  const study = getCaseStudy((await params).slug, language);
  const copy = caseStudyCopy[language];

  if (!study) notFound();

  return (
    <main lang={language} className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6 sm:py-16 lg:px-8">
      <article className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={language === "id" ? "/?lang=id#projects" : "/#projects"}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition hover:text-accent-hover"
          >
            &larr; {copy.back}
          </Link>
          <ThemeToggle language={language} />
        </div>

        <header className="pb-12 pt-14 sm:pb-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            {study.role} / {study.status}
            {study.category && ` / ${study.category}`}
          </p>
          <h1 className="text-balance mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl">
            {study.title}
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-secondary sm:text-lg">
            {study.overview}
          </p>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition hover:text-accent-hover"
            >
              {study.liveUrl} &rarr;
            </a>
          )}
          {study.screenshot && (
            <ProjectScreenshot
              screenshot={study.screenshot}
              sizes="(min-width: 1024px) 1024px, 100vw"
            />
          )}
        </header>

        <div className="border-b border-line">
          {caseStudySections(study, language).slice(1).map(([title, items]) => (
            <section
              key={title}
              className="grid gap-4 border-t border-line py-8 lg:grid-cols-[15rem_1fr] lg:gap-12 lg:py-10"
            >
              <h2 className="text-sm font-semibold text-foreground">{title}</h2>
              {items.length === 1 ? (
                <p className="max-w-3xl leading-7 text-secondary">{items[0]}</p>
              ) : (
                <ul className="max-w-3xl space-y-3">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="relative pl-5 leading-7 text-secondary before:absolute before:left-0 before:top-[0.72rem] before:h-px before:w-2 before:bg-accent"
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
