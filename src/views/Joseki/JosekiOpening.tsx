"use client";

import React, { useState } from "react";
import { heading, steps, subheading } from "../../assets/sectionData/joseki";
import { JosekiBoard } from "./JosekiBoard";
import { JosekiBubble } from "./JosekiBubble";
import { JosekiTimeline } from "./JosekiTimeline";

/**
 * Opening view: a corner of a Go board showing the career joseki.
 * Hover or focus previews a step, a click pins it, and only the bubble's
 * button opens a write-up. Opens on the enclosure with About me.
 */
export const JosekiOpening = () => {
  const [pinned, setPinned] = useState(0);
  const [hot, setHot] = useState<number | null>(null);
  const active = hot ?? pinned;
  const step = steps.find((s) => s.id === active) ?? steps[0];
  const move = (by: number) => {
    setHot(null);
    setPinned((p) => (p + by + steps.length) % steps.length);
  };
  const pinnedStep = steps.find((s) => s.id === pinned) ?? steps[0];
  const pin = (id: number) => {
    setHot(null);
    setPinned(id);
  };

  return (
    <section
      id='intro'
      aria-label='My career as a joseki on a Go board'
      className='grid w-full gap-4 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-6'
    >
      <div className='overflow-hidden rounded-lg border-[1.5px] border-[#1f1f1f] joseki-wood text-[#1f1f1f]'>
        <div className='flex flex-col lg:flex-row'>
          <div className='order-2 mx-auto w-full max-w-[620px] lg:order-1 lg:mx-0 lg:min-w-[380px] lg:w-[min(62%,calc((100svh-21rem)*1.13))] lg:max-w-none lg:flex-none'>
            <JosekiBoard active={active} pinned={pinned} onPreview={setHot} onPin={pin} />
          </div>
          <div className='relative z-10 order-1 p-3 sm:p-4 lg:order-2 lg:flex-1 lg:p-6'>
            <div className='rounded-xl border-[1.5px] border-[#1f1f1f] bg-white p-4 shadow-[3px_3px_0_rgba(31,31,31,.18)] sm:p-5 lg:p-6'>
              <h1 className='text-2xl font-bold leading-[1.12] tracking-tight sm:text-3xl xl:text-4xl'>
                {heading}
              </h1>
              <p className='mt-3 max-w-[34rem] text-sm leading-relaxed text-[#2b2a27] sm:text-base'>
                {subheading}
              </p>
            </div>
          </div>
        </div>
        <div className='relative z-10 px-3 pb-3 sm:px-4 sm:pb-4'>
          <JosekiBubble step={step} onPrev={() => move(-1)} onNext={() => move(1)} />
        </div>
        <p className='sr-only' aria-live='polite'>
          {pinnedStep.kind === "about" ? "About me selected" : `${pinnedStep.stepLabel}: ${pinnedStep.name} selected`}
        </p>
      </div>
      <JosekiTimeline active={active} pinned={pinned} onPreview={setHot} onPin={pin} />
    </section>
  );
};
