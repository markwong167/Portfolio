"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { JosekiStep, steps } from "../../assets/sectionData/joseki";
import { toneClasses } from "./JosekiBoard";

type Props = {
  /** what the bubble shows right now (preview or pinned) */
  active: number;
  /** the step the visitor clicked */
  pinned: number;
  onPreview: (id: number | null) => void;
  onPin: (id: number) => void;
};

/** Plain-language timeline: date, company, role, logo. Placeholder initials stand in for logos. */
const Logo = ({ step, size }: { step: JosekiStep; size: number }) => {
  const ghost = step.tone === "ghost";
  return (
    <span className='relative block flex-none' style={{ width: size, height: size }}>
      <span
        aria-hidden='true'
        className={`flex items-center justify-center rounded-md border-[1.5px] border-dashed font-mono text-[11px] ${
          ghost
            ? "border-[#15803d] bg-[#e3f3e8] text-[#14532d]"
            : "border-[#8a8678] bg-[#f1efe8] text-[#4a4842]"
        }`}
        style={{ width: size, height: size }}
      >
        {step.logo}
      </span>
      <span
        aria-hidden='true'
        className={`absolute -left-1.5 -top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px] text-[10px] font-bold ${toneClasses[step.tone]} ${
          ghost
            ? 'dark:border-green-400 dark:bg-green-500/40 dark:text-green-100'
            : 'dark:border-white'
        }`}
      >
        {step.kind === "about" ? "" : step.id}
      </span>
    </span>
  );
};

const rowTone = (step: JosekiStep, on: boolean) => {
  if (!on) return "hover:bg-black/5 dark:hover:bg-white/5";
  return step.tone === "ghost"
    ? "bg-green-100 dark:bg-green-900/40"
    : "bg-blue-100 dark:bg-blue-900/40";
};

// the highlighted row has a tinted background, so its small text needs to be darker
const rowMuted = (on: boolean) =>
  on ? "text-slate-700 dark:text-slate-200" : "text-muted-foreground";

export const JosekiTimeline = ({ active, pinned, onPreview, onPin }: Props) => {
  const [open, setOpen] = useState(false);
  return (
    <aside
      aria-label='Timeline'
      className='flex min-h-0 flex-col overflow-hidden rounded-lg border-[1.5px] border-foreground/80 bg-card text-card-foreground'
    >
      <div className='flex flex-none items-center justify-between gap-3 border-b-[1.5px] border-foreground/80 px-4 py-2 lg:py-3'>
        <h2 className='text-base font-bold'>Timeline</h2>
        <button
          type='button'
          aria-expanded={open}
          aria-controls='joseki-timeline-rows'
          onClick={() => setOpen((o) => !o)}
          className='flex h-11 items-center gap-1.5 rounded-full border-[1.5px] border-foreground/80 px-3.5 text-xs font-semibold lg:hidden'
        >
          {open ? "Collapse" : "Expand"}
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* chips: phone and tablet, collapsed */}
      {!open && (
        <ol className='flex gap-1 px-4 pb-4 pt-3 lg:hidden'>
          {steps.map((s) => (
            <li key={s.id}>
              <button
                type='button'
                title={`${s.timelineName ?? s.name} · ${s.date}`}
                aria-label={`${s.timelineName ?? s.name}, ${s.date}`}
                aria-pressed={pinned === s.id}
                onClick={() => onPin(s.id)}
                className={`rounded-lg p-1 ${rowTone(s, active === s.id)}`}
              >
                <Logo step={s} size={26} />
              </button>
            </li>
          ))}
        </ol>
      )}

      <ol
        id='joseki-timeline-rows'
        className={`min-h-0 flex-1 overflow-auto ${open ? "block" : "hidden lg:block"}`}
      >
        {steps.map((s) => (
          <li key={s.id} className='border-b border-border last:border-b-0'>
            <button
              type='button'
              aria-pressed={pinned === s.id}
              onMouseEnter={() => onPreview(s.id)}
              onMouseLeave={() => onPreview(null)}
              onFocus={() => onPreview(s.id)}
              onBlur={() => onPreview(null)}
              onClick={() => onPin(s.id)}
              className={`flex w-full gap-3 py-2.5 pl-[18px] pr-3.5 text-left ${rowTone(s, active === s.id)}`}
            >
              <Logo step={s} size={38} />
              <span className='min-w-0'>
                <span className={`block font-mono text-[11px] ${rowMuted(active === s.id)}`}>{s.date}</span>
                <span
                  className={`block text-sm font-semibold leading-tight ${
                    s.tone === "ghost" ? "text-[#15803d] dark:text-green-400" : ""
                  }`}
                >
                  {s.timelineName ?? s.name}
                </span>
                <span className={`block text-xs leading-snug ${rowMuted(active === s.id)}`}>
                  {s.kind === "step" ? s.roleShort : s.role}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
};
