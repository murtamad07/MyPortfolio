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

export function CaseStudyModal({
  href,
  study,
  language,
  onClose,
}: CaseStudyModalProps) {
  const copy = caseStudyCopy[language];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finishClose = useCallback(() => {
    dialogRef.current?.classList.remove("is-closing");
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
    closeTimerRef.current = setTimeout(finishClose, 300);
  }, [finishClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !study) return;

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    dialog.classList.remove("is-closing");
    if (contentRef.current) contentRef.current.scrollTop = 0;
    dialog.showModal();

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      dialog.classList.remove("is-closing");
      if (dialog.open) dialog.close();
    };
  }, [study]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      className="case-study-dialog m-auto h-[100dvh] max-h-[100dvh] w-full max-w-none overflow-hidden rounded-none border border-line-strong bg-surface p-0 text-foreground sm:h-auto sm:max-h-[calc(100dvh-3rem)] sm:w-[min(60rem,calc(100vw-3rem))] sm:rounded-[4px]"
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      {study && (
        <article
          ref={contentRef}
          lang={language}
          className="max-h-[100dvh] overflow-y-auto overscroll-contain sm:max-h-[calc(100dvh-3rem)]"
        >
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface/95 px-5 py-3.5 backdrop-blur sm:px-7">
            <p className="font-mono text-[11.5px] text-accent">
              {copy.title} · <span className="text-muted">{study.status}</span>
            </p>
            <button
              autoFocus
              type="button"
              onClick={requestClose}
              aria-label={copy.close}
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-[4px] border border-line-strong text-lg text-secondary transition hover:border-accent hover:text-foreground"
            >
              <IoCloseOutline aria-hidden="true" />
            </button>
          </header>

          <div className="px-5 pb-10 pt-8 sm:px-7 sm:pb-12 sm:pt-9">
            <div className="max-w-3xl">
              <p className="font-mono text-[11.5px] text-accent">
                {study.role}
                {study.category && ` · ${study.category}`}
              </p>
              <h2
                id="case-study-title"
                className="text-balance mt-2.5 text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl"
              >
                {study.title}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-secondary">
                {study.overview}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-accent underline decoration-accent/40 underline-offset-4 transition hover:text-accent-hover"
                  >
                    <span>{study.liveUrl}</span>
                    <IoArrowForwardOutline aria-hidden="true" />
                  </a>
                )}
                {href && (
                  <a
                    href={href}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-secondary underline decoration-line-strong underline-offset-4 transition hover:text-foreground"
                  >
                    <span>{copy.openPage}</span>
                    <IoArrowForwardOutline aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {study.screenshot && (
              <ProjectScreenshot
                screenshot={study.screenshot}
                sizes="(min-width: 1024px) 896px, 95vw"
                className="mt-7"
              />
            )}

            <div className="mt-8 border-b border-line">
              {caseStudySections(study, language)
                .slice(1)
                .map(([title, items]) => (
                  <section
                    key={title}
                    className="grid gap-3 border-t border-line py-6 lg:grid-cols-[13rem_1fr] lg:gap-8"
                  >
                    <h3 className="text-[13px] font-semibold text-foreground">
                      {title}
                    </h3>
                    {items.length === 1 ? (
                      <p className="max-w-2xl text-sm leading-7 text-secondary">
                        {items[0]}
                      </p>
                    ) : (
                      <ul className="max-w-2xl space-y-2">
                        {items.map((item) => (
                          <li
                            key={item}
                            className="relative pl-4 text-sm leading-6 text-secondary before:absolute before:left-0 before:top-[0.65rem] before:h-px before:w-2 before:bg-accent"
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
