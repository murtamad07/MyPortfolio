"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function SectionScene({
  id,
  className,
  children,
}: {
  id: string;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section || id === "home" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });

    observer.observe(section);
    return () => observer.disconnect();
  }, [id]);

  return (
    <section
      ref={ref}
      id={id}
      data-entered={entered || undefined}
      className={`section-scene ${className}`}
    >
      {children}
    </section>
  );
}
