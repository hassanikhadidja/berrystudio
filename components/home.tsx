import Image from "next/image";
import Link from "next/link";
import { achievements, faqs, ideas, reviews, skillGroups, socials } from "@/lib/site";
import { Hero, Marquee } from "@/components/hero";
import { ProjectList } from "@/components/project-list";
import { ChipSet, Chips, PixelImage, PixelLink, Section } from "@/components/ui";

export function HomePage() {
  return (
    <>
      <div className="flex min-h-[calc(100svh-64px)] min-w-0 max-w-full flex-col">
        <Hero />
        <Marquee />
      </div>

      <Section
        id="skills"
        level="01 · Skills"
        title={
          <>
            &lt;<em>Skills</em> /&gt;
          </>
        }
        sub="What I work with."
      >
        <ChipSet>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="card p-5">
              <h3 className="mb-3 flex items-center gap-3 text-lg">
                <PixelImage src={group.icon.src} alt={`${group.title} icon`} width={96} height={96} className="h-11 w-11" />
                {group.title}
              </h3>
              <Chips items={group.items} />
            </article>
          ))}
          </div>
        </ChipSet>
      </Section>

      <Section
        id="achievements"
        level="02 · Certifications"
        title={
          <>
            &lt;<em>Certifications</em> /&gt;
          </>
        }
        sub="Courses and credentials."
      >
        <div className="cert-marquee">
          <div className="cert-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={copy === 1}>
                {[...achievements, ...achievements].map((item, index) => (
                  <article key={`${copy}-${index}`} className="flex w-max max-w-[240px] shrink-0 items-center gap-3">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white p-1">
                      <Image
                        src={item.icon.src}
                        alt={item.icon.alt}
                        width={96}
                        height={96}
                        sizes="40px"
                        className="h-10 w-10 object-contain"
                      />
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-[15px]">{item.title}</strong>
                      <small className="text-mut">{item.by}</small>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="projects"
        level="03"
        title={
          <>
            &lt;<em>Projects</em> /&gt;
          </>
        }
        sub="Selected work."
      >
        <ProjectList />
      </Section>

      <Section
        id="ideas"
        level="Services"
        title={
          <>
            &lt;<em>Project</em> ideas /&gt;
          </>
        }
        sub="Not sure what you need? Here is what I can build for you. Starting prices are in USD, and the final quote depends on your needs."
      >
        <div className="grid gap-3 md:grid-cols-2">
          {ideas.map((idea) => (
            <Link
              key={idea.title}
              href={`/contact?type=${encodeURIComponent(idea.type)}&idea=${encodeURIComponent(idea.title)}`}
              className="card grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-x-3 p-5"
            >
              <PixelImage
                src={idea.icon.src}
                alt={`${idea.title} icon`}
                width={96}
                height={96}
                className="h-10 w-10"
              />
              <h3 className="text-xl">{idea.title}</h3>
              <span className="price-pill">{idea.price}</span>
              <p className="col-span-2 col-start-2 mt-3 text-[15px] leading-normal text-mut">{idea.text}</p>
              <span className="col-span-2 col-start-2 mt-3 text-[15px] font-bold text-berry-text">{idea.cta}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        id="reviews"
        wash="red"
        level="04 · Client reviews"
        title={
          <>
            &lt;Client <em>reviews</em> /&gt;
          </>
        }
        sub="What clients say."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.name} className="card p-5">
              <blockquote className="text-[15px]">“{review.quote}”</blockquote>
              <figcaption className="mt-4 flex items-center gap-2.5 text-sm">
                <i
                  className="grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white not-italic"
                  style={{ background: review.color }}
                >
                  {review.initial}
                </i>
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="faq" level="Help" title={<>&lt;<em>FAQ</em> /&gt;</>} sub="Quick answers before we start.">
        <div className="grid gap-3">
          {faqs.map((item) => (
            <details key={item.q} name="faq" open={item.q === "How does it work?"} className="card group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-base font-bold">
                <span>{item.q}</span>
                <span aria-hidden="true" className="shrink-0 text-[22px] leading-none font-normal text-berry-text">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="px-4 pb-4 text-[15px] whitespace-pre-line">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section
        id="follow"
        level="05 · Follow along"
        title={
          <>
            &lt;<em>Follow</em> along /&gt;
          </>
        }
        sub="Projects, process and the work in progress."
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="card flex min-w-0 items-center gap-3 p-4 text-ink"
            >
              <PixelImage src={social.icon.src} alt={`${social.name} icon`} width={96} height={96} className="h-10 w-10 shrink-0" />
              <span className="min-w-0">
                <span className="block font-bold">{social.name}</span>
                <small className="block text-sm break-words text-mut">{social.handle}</small>
              </span>
            </a>
          ))}
        </div>
      </Section>

      <div id="contact" className="bg-night px-[18px] py-16 text-center text-white">
        <h2 className="mb-3 text-[clamp(28px,6vw,40px)]">READY TO START?</h2>
        <p className="mb-5 text-[#9aa0ab]">Got a project in mind? Let&apos;s talk.</p>
        <PixelLink href="/contact">Start a project</PixelLink>
      </div>
    </>
  );
}
