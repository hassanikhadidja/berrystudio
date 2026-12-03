import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/site";
import { Chips, PixelLink } from "@/components/ui";

export function ProjectArticle({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: Project;
  next: Project;
}) {
  const host = project.url?.replace(/^https?:\/\//, "") ?? project.title.toLowerCase();
  const showVisit = Boolean(project.url);
  const contactType = project.category.includes("E-COMMERCE")
    ? "Online store / e-commerce"
    : project.category.includes("BRAND")
      ? "Brand / company website"
      : "Web app / platform";

  return (
    <article className="mx-auto max-w-[760px] px-[18px] py-10 pb-14">
      <Link href="/#projects" className="mb-6 inline-block text-sm font-bold text-berry-text">
        ← ALL PROJECTS
      </Link>
      <span className="mb-2 block text-xs font-bold tracking-[0.14em] text-berry-text uppercase">
        Project {String(project.number).padStart(2, "0")} · {project.category}
      </span>
      <h1 className="mb-3 text-[clamp(32px,6vw,48px)]">{project.title}</h1>
      <p className="mb-6 text-mut">{project.summary}</p>
      {showVisit ? (
        <PixelLink href={project.url!} external>
          VISIT LIVE SITE
        </PixelLink>
      ) : null}

      <div className="card mt-6 overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2 text-xs text-mut">
          <i className="block h-2.5 w-2.5 rounded-full bg-berry" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#ffc933]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-leaf" />
          <span className="ml-2 truncate">{host}</span>
        </div>
        {project.video || project.shots?.length ? (
          <div className="shot-scroll" tabIndex={0} aria-label="Project screenshots">
            {project.shots?.[0] ? (
              <Image
                key={project.shots[0].src}
                src={project.shots[0].src}
                alt={project.shots[0].alt}
                width={project.shots[0].width}
                height={project.shots[0].height}
                loading="eager"
                sizes="(max-width: 1000px) 100vw, 1000px"
                className="shot-frame"
              />
            ) : null}
            {project.video ? (
              <video
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label={`${project.title} demo, playing on repeat`}
                className="shot-frame bg-black"
              />
            ) : null}
            {project.shots?.slice(project.shots[0] ? 1 : 0).map((shot) => (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                sizes="(max-width: 1000px) 100vw, 1000px"
                className="shot-frame"
              />
            ))}
          </div>
        ) : (
          <div className="shot-placeholder text-sm text-mut">
            SCREENSHOTS
            <br />
            COMING SOON
          </div>
        )}
      </div>

      <h2 className="mt-8 mb-3 text-[clamp(24px,4vw,32px)]">
        <em className="text-berry-text not-italic">Overview</em>
      </h2>
      <p>{project.story}</p>

      {project.features.length ? (
        <>
          <h2 className="mt-8 mb-3 text-[clamp(24px,4vw,32px)]">
            &lt;<em className="text-berry-text not-italic">Features</em> /&gt;
          </h2>
          <ul className="grid gap-2.5">
            {project.features.map((feature) => (
              <li key={feature} className="card flex items-start gap-2.5 px-4 py-3 text-[15px]">
                <span aria-hidden="true" className="text-berry-text">
                  ★
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {project.stack.length ? (
        <h2 className="mt-8 mb-3 text-[clamp(24px,4vw,32px)]">Tech stack</h2>
      ) : null}
      {project.stack.map((group) => (
        <div key={group.label} className="mb-3">
          <p className="mt-3.5 mb-2 text-xs font-bold tracking-[0.08em] text-mut uppercase">
            {group.label}
          </p>
          <Chips items={group.items} />
        </div>
      ))}

      <div className="mt-11 rounded-2xl bg-night px-[18px] py-10 text-center text-white">
        <h2 className="mb-4 text-[clamp(26px,4vw,36px)]">LIKE WHAT YOU SEE?</h2>
        <PixelLink
          href={`/contact?type=${encodeURIComponent(contactType)}&idea=${encodeURIComponent(project.title)}`}
        >
          Start a project
        </PixelLink>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-sm font-bold">
        <Link href={`/projects/${prev.slug}`} className="text-berry-text">
          ← {prev.title}
        </Link>
        <Link href={`/projects/${next.slug}`} className="text-berry-text">
          {next.title} →
        </Link>
      </div>
    </article>
  );
}
