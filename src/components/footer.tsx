import { socialLinks } from "@/lib/content";
import { Sosmed } from "./page-components";

export function Footer({
  rights,
  onGoHome,
}: {
  rights: string;
  onGoHome?: () => void;
}) {
  return (
    <footer className="mt-8 border-t border-line pt-6">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <a
          href="#home"
          aria-label="Back to top"
          onClick={(event) => {
            if (!onGoHome) return;
            event.preventDefault();
            onGoHome();
          }}
          className="text-lg font-bold tracking-[-0.04em] text-foreground transition hover:text-accent"
        >
          MP<span className="text-accent">.</span>
        </a>
        <p className="text-[12.5px] text-subtle">
          &copy; 2026 Murtamad Pratama. {rights}
        </p>
        <div className="flex gap-1">
          {socialLinks.map((item) => (
            <Sosmed key={item.label} item={item} />
          ))}
        </div>
      </div>
    </footer>
  );
}
