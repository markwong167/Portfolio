import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Mail } from "lucide-react";
import { steps } from "../../assets/sectionData/joseki";
import {
  Block,
  PageLink,
  PageSection,
  StonePage as StonePageData,
  stonePages,
} from "../../assets/sectionData/stonePages";

/** Renders **bold** and [text](url) inside a line of copy. */
const Inline = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        return (
          <a
            key={i}
            href={link[2]}
            target='_blank'
            rel='noreferrer noopener'
            className='text-secondary underline underline-offset-2 hover:text-secondary-foreground'
          >
            {link[1]}
          </a>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    })}
  </>
);

const Blocks = ({ blocks }: { blocks: Block[] }) => (
  <>
    {blocks.map((b, i) =>
      "p" in b ? (
        <p key={i} className='text-lg leading-relaxed'>
          <Inline text={b.p} />
        </p>
      ) : (
        <ul key={i} className='list-disc space-y-3 pl-6 text-lg leading-relaxed'>
          {b.ul.map((li, j) => (
            <li key={j}>
              <Inline text={li} />
            </li>
          ))}
        </ul>
      )
    )}
  </>
);

const Links = ({ links }: { links: PageLink[] }) =>
  links.length === 0 ? null : (
    <ul className='flex flex-wrap gap-x-6 gap-y-2'>
      {links.map((l) => {
        const mail = l.href.startsWith("mailto:");
        return (
          <li key={l.href}>
            <a
              href={l.href}
              target={mail ? undefined : "_blank"}
              rel='noreferrer noopener'
              className='flex items-center gap-2 text-lg text-secondary hover:underline'
            >
              {l.text}
              {mail ? <Mail size={20} /> : <ExternalLink size={20} />}
            </a>
          </li>
        );
      })}
    </ul>
  );

const Picture = ({ image, alt }: { image: NonNullable<PageSection["image"]>; alt: string }) => (
  <img
    src={image.src}
    alt={alt}
    className='w-full rounded-lg border object-cover max-h-[28rem]'
  />
);

const toneBadge: Record<string, string> = {
  black: "bg-[#1f1f1f] text-white",
  white: "bg-white text-[#1f1f1f]",
};

/** A write-up page for one stone: the full story behind a step on the board. */
export const StonePage = ({ page }: { page: StonePageData }) => {
  const step = steps.find((s) => s.id === page.stepId)!;
  const i = stonePages.findIndex((p) => p.slug === page.slug);
  const prev = stonePages[i - 1];
  const next = stonePages[i + 1];
  return (
    <article className='mx-auto flex w-11/12 max-w-3xl flex-col gap-6 pb-6'>
      <Link
        href='/#intro'
        className='flex w-fit items-center gap-2 text-lg hover:underline'
      >
        <ArrowLeft size={20} /> Back to the board
      </Link>

      <header className='flex flex-col gap-4 rounded-lg border bg-card p-6 text-card-foreground shadow-lg md:p-8'>
        <div className='flex items-center gap-3 font-mono text-sm text-muted-foreground'>
          <span
            aria-hidden='true'
            className={`flex h-8 w-8 items-center justify-center rounded-full border border-black/40 font-sans text-base font-bold ${toneBadge[step.tone]}`}
          >
            {step.id}
          </span>
          {step.stepLabel} · {page.name}
        </div>
        <h1 className='text-3xl font-bold leading-tight md:text-4xl'>{page.title}</h1>
        <p className='text-lg text-muted-foreground'>{page.meta}</p>
        <Links links={page.links} />
        {page.image && <Picture image={page.image} alt={page.imageAlt ?? page.title} />}
      </header>

      {page.sections.map((s) => (
        <section
          key={s.heading}
          className='flex flex-col gap-4 rounded-lg border bg-card p-6 text-card-foreground md:p-8'
        >
          <h2 className='text-2xl font-bold'>{s.heading}</h2>
          <Blocks blocks={s.blocks} />
          {s.image && <Picture image={s.image} alt={s.imageAlt ?? s.heading} />}
          {s.links && <Links links={s.links} />}
        </section>
      ))}

      <nav aria-label='More moves' className='flex flex-wrap justify-between gap-4 text-lg'>
        {prev ? (
          <Link href={`/work/${prev.slug}/`} className='flex items-center gap-2 hover:underline'>
            <ArrowLeft size={20} /> {prev.navName}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/work/${next.slug}/`} className='flex items-center gap-2 hover:underline'>
            {next.navName} <ArrowRight size={20} />
          </Link>
        ) : (
          <Link href='/#intro' className='flex items-center gap-2 hover:underline'>
            Your company is the next move <ArrowRight size={20} />
          </Link>
        )}
      </nav>
    </article>
  );
};
