"use client";

import Image, { StaticImageData } from "next/image";
import { useMemo, useState } from "react";
import iconmap from "@/iconmap";

const TAG_BORDER_COLORS: Record<number, string> = {
  1: "rgba(38, 77, 228, 0.7)",    // CSS
  2: "rgba(70, 70, 70, 0.7)",     // Expo
  3: "rgba(0, 179, 149, 0.7)",    // FastAPI
  5: "rgba(248, 152, 32, 0.75)",  // Java
  6: "rgba(247, 223, 30, 0.8)",   // JavaScript
  9: "rgba(0, 117, 143, 0.72)",   // MySQL
  10: "rgba(255, 255, 255, 0.55)",// Next.js
  11: "rgba(51, 103, 145, 0.72)", // PostgreSQL
  12: "rgba(97, 218, 251, 0.7)",  // React
  13: "rgba(97, 218, 251, 0.7)",  // React Native
  14: "rgba(220, 40, 47, 0.74)",  // Redis
  15: "rgba(109, 179, 63, 0.72)", // Spring Boot
  16: "rgba(255, 218, 68, 1)",  // SQL
  17: "rgba(35, 171, 237, 0.72)", // SQLite
  18: "rgba(62, 207, 142, 0.72)", // Supabase
  19: "rgba(21, 190, 184, 1)", // Tailwind
  20: "rgba(49, 120, 198, 0.74)", // TypeScript
  23: "rgba(55, 118, 171, 0.72)", // Python
  24: "rgba(238, 126, 44, 0.75)", // PyTorch
};

type ProjectProps = {
  title: string;
  desc: string;
  tech: number[] | string;
  img: { src: StaticImageData | string; alt: string };
  hidden?: boolean;
  onOpen?: (projectData: ProjectProps, element: HTMLDivElement) => void;
  [key: string]: unknown;
};

export default function Project(props: ProjectProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 8;
    const rotateX = -((y - centerY) / centerY) * 8;

    setTilt({ x: rotateX, y: rotateY });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  function openProject(element: HTMLDivElement) {
    props.onOpen?.(props, element);
  }

  const tagIDs: number[] = Array.isArray(props.tech) ? props.tech : [];
  const tags = useMemo(
    () =>
      tagIDs
        .map((id) => iconmap.find((icon) => icon.id === id))
        .filter(Boolean),
    [tagIDs]
  );
  const shouldRenderTags = Array.isArray(props.tech) && tags.length > 0;
  const visibleTags = shouldRenderTags ? tags.slice(0, 3) : [];
  const hasMoreTags = shouldRenderTags && tags.length > 3;
  const isHidden = props.hidden ?? false;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => openProject(e.currentTarget)}
      onKeyDown={(e) => {
        if (isHidden) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProject(e.currentTarget);
        }
      }}
      role="button"
      tabIndex={isHidden ? -1 : 0}
      aria-hidden={isHidden || undefined}
      aria-label={`View details for ${props.title}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
      }}
      className="group mx-auto w-full max-w-96 cursor-pointer rounded-xl transition-transform duration-200 ease-out"
    >
      <div className="relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl">

        {/* Shine overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/30 to-transparent opacity-20" />

        {/* Image */}
        <div className="relative w-full h-[200px] overflow-hidden">
          <Image
            src={props.img.src}
            alt={props.img.alt}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <h3>{props.title}</h3>
          {!shouldRenderTags && (
            <p className="text-sm text-neutral-300">{props.tech}</p>
          )}
          {shouldRenderTags && (
            <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
              {visibleTags.map((icon: any) => (
                <div
                  key={icon.id}
                  style={{
                    borderColor:
                      TAG_BORDER_COLORS[icon.id] || "rgba(255,255,255,0.22)",
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border bg-transparent px-2 py-1 text-xs italic text-zinc-200"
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
              {hasMoreTags && <span className="text-xs italic text-zinc-300">...</span>}
            </div>
          )}
          <p className="text-sm">{props.desc}</p>
        </div>

      </div>
    </div>
  );
}
