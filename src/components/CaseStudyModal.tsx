"use client";

import { useCallback, useEffect, useRef } from "react";
import { IoArrowForwardOutline, IoCloseOutline } from "react-icons/io5";

import { ProjectScreenshot } from "@/components/page-components";
import {
  caseStudyCopy,
  caseStudySections,
  type CaseStudy,
  type CaseStudyLanguage,
} from "@/lib/case-studies";

type CaseStudyModalProps = {
  href: string | null;
  study: CaseStudy | null;
  language: CaseStudyLanguage;
  onClose: () => void;
};

export function CaseStudyModal({ href, study, language, onClose }: CaseStudyModalProps) {
  const copy = caseStudyCopy[language];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finishClose = useCallback(() => {
    dialogRef.current?.close();
    onClose();
  }, [onClose]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.classList.contains("is-closing")) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClose();
      return;
    }

    dialog.classList.add("is-closing");
    closeTimerRef.current = setTimeout(finishClose, 280);
  }, [finishClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !study) return;

    dialog.classList.remove("is-closing");
    if (contentRef.current) contentRef.current.scrollTop = 0;
    dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [study]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      className="case-study-dialog m-auto h-[100dvh] max-h-[100dvh] w-full max-w-none overflow-hidden border border-line bg-surface p-0 text-foreground sm:h-auto sm:max-h-[calc(100dvh-3rem)] sm:w-[min(72rem,calc(100vw-3rem))]"
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      {study && (
        <article ref={contentRef} lang={language} className="max-h-[100dvh] overflow-y-auto overscroll-contain sm:max-h-[calc(100dvh-3rem)]">
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface/95 px-5 py-4 backdrop-blur sm:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              {copy.title} / {study.status}
            </p>
            <button
              autoFocus
              type="button"
              onClick={requestClose}
              aria-label={copy.close}
              className="grid h-11 w-11 place-items-center border border-line-strong text-xl text-secondary transition hover:border-accent/50 hover:text-foreground"
            >
              <IoCloseOutline aria-hidden="true" />
            </button>
          </header>

          <div className="px-5 pb-12 pt-10 sm:px-8 sm:pb-16 lg:px-12 lg:pt-14">
            <div className="max-w-4xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {study.role}
                {study.category && ` / ${study.category}`}
              </p>
              <h2
                id="case-study-title"
                className="text-balance mt-4 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
              >
                {study.title}
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-8 text-secondary sm:text-lg">
                {study.overview}
              </p>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition hover:text-accent-hover"
                  >
                    {study.liveUrl}
                    <IoArrowForwardOutline aria-hidden="true" />
                  </a>
                )}
                {href && (
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-secondary underline decoration-line-strong underline-offset-4 transition hover:text-foreground"
                  >
                    {copy.openPage}
                    <IoArrowForwardOutline aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {study.screenshot && (
              <ProjectScreenshot
                screenshot={study.screenshot}
                sizes="(min-width: 1024px) 1056px, 100vw"
              />
            )}

            <div className="mt-12 border-b border-line">
              {caseStudySections(study, language).slice(1).map(([title, items]) => (
                <section
                  key={title}
                  className="grid gap-4 border-t border-line py-7 sm:py-8 lg:grid-cols-[14rem_1fr] lg:gap-10"
                >
                  <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                  {items.length === 1 ? (
                    <p className="max-w-3xl leading-7 text-secondary">
                      {items[0]}
                    </p>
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
          </div>
        </article>
      )}
    </dialog>
  );
}
