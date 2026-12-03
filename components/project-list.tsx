"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { publicProjects, type ProjectGroup } from "@/lib/site";

const filters: { id: "all" | ProjectGroup; label: string }[] = [
  { id: "all", label: "All" },
  { id: "client", label: "Client work" },
  { id: "personal", label: "Personal & concepts" },
];

export function ProjectList() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const visible = publicProjects.filter((project) => filter === "all" || project.group === filter);

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                active ? "bg-berry text-white" : "border border-line bg-card text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="grid items-start gap-4 sm:grid-cols-2">
        {visible.map((project) => {
          const cover = project.cover ? project.shots?.[0] : undefined;
          return (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="card block overflow-hidden">
              {cover ? (
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="h-auto w-full"
                />
              ) : project.video ? (
                <video
                  src={project.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  className="pointer-events-none h-auto w-full"
                />
              ) : null}
              <div className="p-5">
                <h3 className="text-xl">{project.title}</h3>
                <p className="mt-2 text-[15px] text-mut">{project.cardLine}</p>
                {project.tags.length ? (
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-line px-3 py-1 text-sm text-mut">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
                <span className="mt-3.5 block text-[13px] font-bold tracking-[0.08em] text-berry-text uppercase">
                  View project →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
