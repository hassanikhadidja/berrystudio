import Image from "next/image";
import Link from "next/link";
import { achievements, faqs, featuredSkills, ideas, reviews, skillGroups, socials } from "@/lib/site";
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
        id="services"
        level="Services"
        title={
          <>
            &lt;<em>Services</em> /&gt;
          </>
        }
        sub="Choose the package that fits your needs. Each includes its features, benefits, and starting price in USD. Final pricing depends on your project requirements."
      >
        <div className="grid gap-3 md:grid-cols-2">
          {ideas.map((idea) => (
            <Link
              key={idea.title}
              href={`/contact?type=${encodeURIComponent(idea.type)}&idea=${encodeURIComponent(idea.title)}`}
              className="card grid grid-cols-[40px_minmax(0,1fr)_auto] items-start gap-x-3 p-5"
            >
              <PixelImage
                src={idea.icon.src}
                alt={`${idea.title} icon`}
                width={96}
                height={96}
                className="h-10 w-10"
              />
              <h3 className="text-xl leading-tight">{idea.title}</h3>
              <span className="price-pill self-start">{idea.price}</span>
              <div className="col-span-3 mt-3 grid gap-2 text-[14px] leading-snug">
                <p className="font-semibold text-ink">{idea.audience}</p>
                <p className="text-mut">{idea.problem}</p>
                <p>
                  <span className="font-bold text-berry-text">You get: </span>
                  <span className="text-mut">{idea.delivers}</span>
                </p>
              </div>
              <span className="col-span-3 mt-3 text-[15px] font-bold text-berry-text">{idea.cta}</span>
            </Link>
          ))}
        </div>
      </Section>

      <Section
        id="projects"
        level="Work"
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
        id="reviews"
        wash="red"
        level="Client reviews"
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

      <section id="skills" className="py-3">
        <div className="mx-auto max-w-[1000px] px-[18px]">
          <p className="mb-3 max-w-[40rem] text-sm text-mut">
            Websites and online stores are built with a small modern stack.
          </p>
          <ChipSet>
            <Chips items={featuredSkills} />
          </ChipSet>
          <details className="mt-4">
            <summary className="w-fit cursor-pointer list-none text-sm font-bold text-berry-text">
              Technical background
            </summary>
            <dl className="mt-3 grid max-w-[40rem] gap-2 text-sm">
              {skillGroups.map((group) => (
                <div key={group.title} className="grid gap-0.5 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-bold">{group.title}</dt>
                  <dd className="text-mut">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </section>

      <Section
        id="achievements"
        level="Credentials"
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
        level="Follow"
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
