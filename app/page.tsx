import Image from "next/image";
import Link from "next/link";
import { site } from "./site-config";

const nav = [
  { href: "#bio", label: "Bio" },
  { href: "#press", label: "Press" },
  { href: "#photos", label: "Photos" },
  { href: "#videos", label: "Videos" },
  { href: "#favorites", label: "Favorites" },
  { href: "#connect", label: "Connect" },
] as const;

function Section({
  id,
  title,
  eyebrow,
  children,
}: {
  id: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-black/10 py-16 dark:border-white/10"
    >
      <div className="mx-auto max-w-3xl px-6">
        {eyebrow ? (
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-amber-800/90 dark:text-amber-200/90">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[color-mix(in_oklab,var(--background)_92%,transparent)] backdrop-blur-md dark:border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Link
            href="#top"
            className="font-serif text-lg font-semibold tracking-tight text-foreground"
          >
            {site.name}
          </Link>
          <nav className="-mr-2 flex max-w-[min(100%,42rem)] flex-1 flex-nowrap justify-end gap-x-4 gap-y-2 overflow-x-auto overscroll-x-contain pb-1 text-sm font-medium text-foreground/70 sm:mr-0 sm:max-w-none sm:flex-wrap sm:overflow-visible sm:pb-0">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div id="top" className="flex min-h-0 flex-col">
        <div className="relative isolate min-h-[min(72vh,520px)] w-full overflow-hidden bg-zinc-900">
          <Image
            src={site.coverImages[0]?.src ?? "/DSC01098.JPEG"}
            alt={site.coverImages[0]?.alt ?? `${site.name} — cover photo`}
            fill
            priority
            className="object-cover opacity-95"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20"
            aria-hidden
          />
          <div className="absolute inset-0 flex flex-col justify-end pb-12 pl-6 pr-6 pt-24 sm:pl-12 sm:pr-12">
            <p className="max-w-xl font-serif text-4xl font-medium leading-tight tracking-tight text-white sm:text-5xl">
              {site.name}
            </p>
            <p className="mt-3 max-w-md text-lg text-white/85">{site.tagline}</p>
          </div>
        </div>

        <main className="flex-1 bg-[var(--background)]">
          <Section id="bio" title="About" eyebrow="Bio">
            <p className="text-lg leading-relaxed text-foreground/85">
              {site.bio.lead}
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80">
              {site.bio.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Section>

          <Section id="press" title="Articles &amp; press" eyebrow="In the news">
            <ul className="space-y-6">
              {site.publications.map((pub) => (
                <li key={`${pub.title}-${pub.outlet}`}>
                  {pub.url && pub.url !== "#press" ? (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-lg border border-black/10 bg-black/[0.02] p-5 transition-colors hover:border-amber-900/30 hover:bg-amber-950/[0.06] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-amber-200/25"
                    >
                      <span className="font-medium text-foreground group-hover:underline">
                        {pub.title}
                      </span>
                      <span className="mt-2 block text-sm text-foreground/65">
                        {pub.outlet}
                        {pub.date ? ` · ${pub.date}` : ""}
                      </span>
                    </a>
                  ) : (
                    <div className="rounded-lg border border-dashed border-black/15 p-5 dark:border-white/15">
                      <span className="font-medium text-foreground">{pub.title}</span>
                      <span className="mt-2 block text-sm text-foreground/65">
                        {pub.outlet}
                        {pub.date ? ` · ${pub.date}` : ""}
                      </span>
                      <p className="mt-3 text-sm text-foreground/55">
                        Add a URL in site-config when you have a live link.
                      </p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="photos" title="Photo Gallery" eyebrow="Gallery">
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {site.coverImages.map((img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden rounded-xl border border-black/10 bg-black/5 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </Section>

          <Section id="videos" title="Video" eyebrow="YouTube">
            {site.videos.length === 0 ? (
              <p className="text-foreground/75">
                Add YouTube video IDs and titles to the{" "}
                <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm dark:bg-white/10">
                  videos
                </code>{" "}
                array in{" "}
                <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm dark:bg-white/10">
                  site-config.ts
                </code>
                . Each embed uses the <span className="font-mono text-sm">id</span> from{" "}
                <span className="font-mono text-sm">youtube.com/watch?v=…</span>
              </p>
            ) : (
              <ul className="space-y-10">
                {site.videos.map((v) => (
                  <li key={v.id}>
                    <p className="mb-3 font-medium text-foreground">{v.title}</p>
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-black/10 bg-black dark:border-white/10">
                      <iframe
                        title={v.title}
                        src={`https://www.youtube.com/embed/${v.id}`}
                        className="absolute inset-0 h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section id="favorites" title="Favorites" eyebrow="Off the clock">
            <div className="grid gap-10 sm:grid-cols-2">
              <div className="rounded-xl border border-black/10 bg-black/[0.02] p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="font-serif text-xl font-medium text-foreground">Music</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                  {site.favorites.music.intro}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/80">
                  {site.favorites.music.picks.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-black/10 bg-black/[0.02] p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="font-serif text-xl font-medium text-foreground">
                  Favorite president
                </h3>
                <p className="mt-4 font-medium text-foreground">{site.favorites.president.name}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                  {site.favorites.president.note}
                </p>
              </div>
            </div>
          </Section>

          <Section id="connect" title="Connect &amp; support" eyebrow="Say hi">
            <p className="text-foreground/75">
              Email is the most direct line — I read what lands there. Social links below; if you
              want to send a tip, Venmo is open.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                {site.email}
              </a>
              <a
                href={site.venmoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-black/15 bg-transparent px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-amber-800/40 hover:bg-amber-950/10 dark:border-white/20 dark:hover:border-amber-200/30 dark:hover:bg-amber-200/10"
              >
                {site.venmoLabel}
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-4 text-sm font-medium">
              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={site.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
                >
                  X
                </a>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </Section>

          <footer className="border-t border-black/10 py-10 text-center text-sm text-foreground/50 dark:border-white/10">
            <p>© {new Date().getFullYear()} {site.name}</p>
            <p className="mt-3 text-xs">
              <a
                href="https://andytech.it.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/45 underline-offset-2 transition-colors hover:text-foreground/70 hover:underline"
              >
                Site created by AndyTech
              </a>
            </p>
          </footer>
        </main>
      </div>
    </>
  );
}
