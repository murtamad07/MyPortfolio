import type { ReactNode, RefObject } from "react";

export type ScenePosition = "active" | "above" | "below";

export function SectionScene({
  id,
  position,
  alt = false,
  sceneRef,
  className = "",
  children,
}: {
  id: string;
  position: ScenePosition;
  alt?: boolean;
  sceneRef?: RefObject<HTMLElement | null>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      ref={sceneRef}
      id={id}
      aria-hidden={position !== "active"}
      className={`deck-scene ${alt ? "is-alt" : ""} is-${position} ${className}`}
    >
      <div className="flex min-h-full flex-col justify-center py-8 sm:py-10">
        {children}
      </div>
    </section>
  );
}
