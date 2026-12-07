"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  JosekiStep,
  aboutImage,
  aboutLinks,
} from "../../assets/sectionData/joseki";
import { accentFor, toneClasses } from "./JosekiBoard";

type Props = {
  step: JosekiStep;
  onPrev: () => void;
  onNext: () => void;
};

const NavButton = ({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type='button'
    aria-label={label}
    onClick={onClick}
    className='flex h-11 w-11 flex-none items-center justify-center rounded-full border-[1.5px] border-[#1f1f1f] bg-white text-[#1f1f1f] hover:bg-[#f1efe8] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]'
  >
    {children}
  </button>
);

/** Internal links navigate client-side; mailto and external links stay plain anchors. */
const CtaLink = ({
  href,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) =>
  href.startsWith("/") ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;

/** The one big bubble under the board: the active step's write-up teaser. */
export const JosekiBubble = ({ step, onPrev, onNext }: Props) => {
  const accent = accentFor(step.id);
  const isAbout = step.kind === "about";
  return (
    <div
      role='region'
      aria-label='Details for the highlighted move'
      className='flex gap-4 rounded-[14px] border-[2.5px] bg-white p-3 text-[#1f1f1f] sm:gap-5 sm:p-4'
      style={{ borderColor: accent, boxShadow: `4px 4px 0 ${accent}` }}
    >
      {isAbout && aboutImage && (
        <img
          src={aboutImage.src}
          alt='Portrait of Mark Wong'
          className='hidden h-[186px] w-[150px] flex-none rounded-lg border-[1.5px] border-[#1f1f1f] object-cover sm:block'
        />
      )}
      <div className='flex min-w-0 flex-1 flex-col'>
        <div className='flex items-center gap-3'>
          <span
            aria-hidden='true'
            className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border-[1.5px] text-sm font-bold sm:h-8 sm:w-8 ${toneClasses[step.tone]}`}
          >
            {isAbout ? "" : step.id}
          </span>
          <div className='min-w-0 flex-1'>
            <h2 className='text-base font-bold leading-tight sm:text-xl'>{step.name}</h2>
            <p className='mt-0.5 text-xs text-[#4a4842] sm:text-[13px]'>
              <span className='sm:hidden'>{step.roleShort}</span>
              <span className='hidden sm:inline'>{step.role}</span>
            </p>
          </div>
          <span className='mr-1 hidden font-mono text-xs text-[#4a4842] sm:inline'>
            {step.stepLabel}
          </span>
          <NavButton label='Previous move' onClick={onPrev}>
            <ChevronLeft size={18} />
          </NavButton>
          <NavButton label='Next move' onClick={onNext}>
            <ChevronRight size={18} />
          </NavButton>
        </div>

        <div className='mt-2 flex gap-3'>
          {isAbout && aboutImage && (
            <img
              src={aboutImage.src}
              alt='Portrait of Mark Wong'
              className='h-28 w-[84px] flex-none rounded-lg border-[1.5px] border-[#1f1f1f] object-cover sm:hidden'
            />
          )}
          <p className='text-[13.5px] leading-[1.45] text-[#2b2a27] sm:text-[15px]'>
            {step.blurb}
          </p>
        </div>

        <div className='mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 sm:mt-auto sm:pt-3'>
          {step.cta && (
            <CtaLink
              href={step.cta.href}
              aria-label={step.cta.aria}
              className={`joseki-roll ${step.kind === "next" ? "joseki-roll--go" : ""}`}
            >
              <span className='joseki-roll-inner'>
                <span>{step.cta.label}</span>
                <span aria-hidden='true' data-text={step.cta.hoverLabel} />
              </span>
            </CtaLink>
          )}
          {isAbout &&
            aboutLinks.map((l) => (
              <a
                key={l.id}
                href={l.href}
                target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                rel='noreferrer noopener'
                className='text-sm font-semibold text-[#1f1f1f] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]'
              >
                {l.text}
              </a>
            ))}
        </div>
      </div>
    </div>
  );
};

