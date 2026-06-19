"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef } from "react";
import githubLogo from "@/images/logos/github.svg";
import iconmap from "@/iconmap";

type ProjectModalProps = {
  isOpen: boolean;
  project: any | null;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLElement | null>;
};

const TAG_BORDER_COLORS: Record<number, string> = {
  1: "rgba(38, 77, 228, 0.7)",
  2: "rgba(70, 70, 70, 0.7)",
  3: "rgba(0, 179, 149, 0.7)",
  5: "rgba(248, 152, 32, 0.75)",
  6: "rgba(247, 223, 30, 0.8)",
  9: "rgba(0, 117, 143, 0.72)",
  10: "rgba(255, 255, 255, 0.55)",
  11: "rgba(51, 103, 145, 0.72)",
  12: "rgba(97, 218, 251, 0.7)",
  13: "rgba(97, 218, 251, 0.7)",
  14: "rgba(220, 40, 47, 0.74)",
  15: "rgba(109, 179, 63, 0.72)",
  16: "rgba(255, 218, 68, 1)",
  17: "rgba(35, 171, 237, 0.72)",
  18: "rgba(62, 207, 142, 0.72)",
  19: "rgba(21, 190, 184, 1)",
  20: "rgba(49, 120, 198, 0.74)",
  23: "rgba(55, 118, 171, 0.72)",
  24: "rgba(238, 126, 44, 0.75)",
};

function getFocusableElements(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);
}

export default function ProjectModal({
  isOpen,
  project,
  onClose,
  returnFocusRef,
}: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const tags = useMemo(() => {
    const tagIds: number[] = Array.isArray(project?.tech) ? project.tech : [];
    return tagIds
      .map((id) => iconmap.find((icon) => icon.id === id))
      .filter(Boolean);
  }, [project]);

  useEffect(() => {
    if (!isOpen) return;

    const main = document.getElementById("main-content");
    main?.setAttribute("inert", "");

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = getFocusableElements(panelRef.current);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      returnFocusRef.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      <div
        ref={panelRef}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950/95 pb-6 shadow-2xl backdrop-blur-xl sm:pb-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="absolute inset-0 pointer-events-none rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-20" />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-zinc-300 transition hover:bg-white/10 hover:text-white"
          aria-label="Close project modal"
        >
          ×
        </button>

        <div className="relative space-y-6">
          <div className="relative h-60 w-full overflow-hidden rounded-t-2xl border-b border-white/10 sm:h-96">
            <Image
              src={project.img.src}
              alt={project.img.alt}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-5 px-6 sm:px-8">
            <h2 id="modal-title" className="text-3xl font-bold tracking-tight text-zinc-300 sm:text-4xl">
              {project.title}
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              {project.ghLink && (
                <a
                  href={project.ghLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/15 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/30 hover:text-white"
                >
                  <Image
                    src={githubLogo}
                    alt=""
                    width={14}
                    height={14}
                    className="shrink-0 opacity-90 invert"
                  />
                  GitHub
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center rounded-lg border border-white/15 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition hover:border-white/30 hover:text-white"
                >
                  Website
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {tags.map((icon: any) => (
                <div
                  key={icon.id}
                  style={{
                    borderColor: TAG_BORDER_COLORS[icon.id] || "rgba(255,255,255,0.22)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border bg-transparent px-2 py-1 text-xs italic text-zinc-200"
                >
                  {icon.img?.src && (
                    <Image
                      src={icon.img.src}
                      alt=""
                      width={12}
                      height={12}
                      className="shrink-0"
                    />
                  )}
                  <span>{icon.icon}</span>
                </div>
              ))}
            </div>
            <p className="leading-relaxed text-zinc-300 whitespace-pre-line">{project.fullDesc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
