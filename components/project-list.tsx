"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { publicProjects, type Project, type ProjectGroup, type ProjectShot } from "@/lib/site";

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
        {visible.map((project) => (
          <article key={project.slug} className="card overflow-hidden">
            <CardPictures project={project} />
            <Link href={`/projects/${project.slug}`} className="block p-5">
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
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}

function CardPictures({ project }: { project: Project }) {
  const router = useRouter();
  const moved = useRef(false);
  const startX = useRef(0);
  const shots = project.shots ?? [];
  const frames: { key: string; shot?: ProjectShot; video?: string }[] = [];
  if (shots[0]) frames.push({ key: shots[0].src, shot: shots[0] });
  if (project.video) frames.push({ key: project.video, video: project.video });
  for (const shot of shots.slice(shots[0] ? 1 : 0)) frames.push({ key: shot.src, shot });
  if (!frames.length) return null;

  return (
    <div
      className="shot-scroll cursor-pointer"
      aria-label={`${project.title} pictures`}
      onPointerDown={(event) => {
        moved.current = false;
        startX.current = event.clientX;
      }}
      onPointerMove={(event) => {
        if (Math.abs(event.clientX - startX.current) > 8) moved.current = true;
      }}
      onClick={() => {
        if (!moved.current) router.push(`/projects/${project.slug}`);
      }}
    >
      {frames.map((frame) =>
        frame.video ? (
          <video
            key={frame.key}
            src={frame.video}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={`${project.title} demo`}
            className="shot-frame bg-black"
          />
        ) : (
          <Image
            key={frame.key}
            src={frame.shot!.src}
            alt={frame.shot!.alt}
            width={frame.shot!.width}
            height={frame.shot!.height}
            sizes="(max-width: 640px) 100vw, 480px"
            draggable={false}
            className="shot-frame"
          />
        ),
      )}
    </div>
  );
}
