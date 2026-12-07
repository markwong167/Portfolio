"use client";

import React from "react";
import {
  PRESET_STONES,
  ROUTES,
  STAGE,
  Tone,
  routePoints,
  stagePoint,
  steps,
} from "../../assets/sectionData/joseki";

export const GO_BLUE = "#1d4ed8";
export const GO_GREEN = "#15803d";
const BOARD = "#e2b86f"; // wood, matches .joseki-wood
const GRID = "#3b2a12";
const EDGE = "#2a1d0c";
// pointer lines sit on wood, so green is a shade darker than the CTA green
const lineColor = (step: number) => (step === 8 ? "#166534" : GO_BLUE);

export const accentFor = (step: number) => (step === 8 ? GO_GREEN : GO_BLUE);

/** Flat tones for small badges (bubble header, timeline). */
export const toneClasses: Record<Tone, string> = {
  black: "bg-[#1f1f1f] text-white border-solid border-[#1f1f1f]",
  white: "bg-white text-[#1f1f1f] border-solid border-[#1f1f1f]",
  ghost: "bg-[#15803d]/30 text-[#14532d] border-solid border-[#15803d]/50",
};

/** Glossy stones for the board, like a Go viewer. */
const stoneSurface: Record<Tone, React.CSSProperties> = {
  black: {
    background: "radial-gradient(circle at 34% 30%, #6a6a6a 0%, #262626 38%, #050505 100%)",
    color: "#fff",
  },
  white: {
    background: "radial-gradient(circle at 34% 30%, #ffffff 0%, #f1f1f1 40%, #b9b9b9 100%)",
    color: "#111",
    border: "1px solid rgba(0,0,0,.28)",
  },
  ghost: {
    background: "rgba(21,128,61,.3)",
    color: "#14532d",
    border: "2px solid rgba(21,128,61,.5)",
  },
};

/**
 * Stones that come after the step being shown are not on the board yet, so they
 * are drawn as faint "ghost" stones with a soft solid outline, like a move still to be played.
 * (The green ghost stone is the reader's company and keeps its own look.)
 */
const unplayedSurface: Record<"black" | "white", React.CSSProperties> = {
  black: {
    background: "rgba(31,31,31,.26)",
    color: "#1f1f1f",
    border: "2px solid rgba(31,31,31,.3)",
  },
  white: {
    background: "rgba(255,255,255,.38)",
    color: "#1f1f1f",
    border: "2px solid rgba(31,31,31,.26)",
  },
};

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const stoneBox = (x: number, y: number): React.CSSProperties => ({
  left: pct(x - STAGE.d / 2, STAGE.w),
  top: pct(y - STAGE.d / 2, STAGE.h),
  width: pct(STAGE.d, STAGE.w),
  aspectRatio: "1",
});

const ring = (on: boolean, color: string) =>
  on
    ? `0 0 0 3px ${BOARD}, 0 0 0 6px ${color}, 2px 4px 6px rgba(0,0,0,.35)`
    : "1px 3px 5px rgba(0,0,0,.45)";

type Props = {
  /** what the bubble shows right now: hover/focus preview, else the pinned step */
  active: number;
  /** the step the visitor clicked; this is what the buttons report as pressed */
  pinned: number;
  onPreview: (id: number | null) => void;
  onPin: (id: number) => void;
};

/** The corner of the board: grid, enclosure, stones 1-7, ghost stone and pointer line. */
// The grid keeps going past the stage on every side; the board panel clips it,
// so it never stops in a hard line behind the title card or the bubble.
const GRID_LINES = 24;
const GRID_REACH = GRID_LINES * STAGE.cell;

export const JosekiBoard = ({ active, pinned, onPreview, onPin }: Props) => {
  const { w, h, ox, oy, cell } = STAGE;
  const accent = accentFor(active);

  return (
    <div
      className='relative w-full select-none [container-type:inline-size]'
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className='pointer-events-none absolute inset-0 h-full w-full overflow-visible'
        aria-hidden='true'
        focusable='false'
      >
        <defs>
          <radialGradient
            id='joseki-fade'
            gradientUnits='userSpaceOnUse'
            cx={ox}
            cy={oy}
            r={780}
          >
            <stop offset='0.7' stopColor='#fff' />
            <stop offset='1' stopColor='#fff' stopOpacity='0.4' />
          </radialGradient>
          <mask id='joseki-mask' maskUnits='userSpaceOnUse' x='0' y='0' width={GRID_REACH} height={GRID_REACH}>
            <rect width={GRID_REACH} height={GRID_REACH} fill='url(#joseki-fade)' />
          </mask>
        </defs>
        <g mask='url(#joseki-mask)' strokeLinecap='square'>
          {Array.from({ length: GRID_LINES }, (_, i) => (
            <line
              key={`v${i}`}
              x1={ox + (i + 1) * cell}
              x2={ox + (i + 1) * cell}
              y1={oy}
              y2={GRID_REACH}
              stroke={GRID}
              strokeWidth={1.25}
              strokeOpacity={0.8}
              vectorEffect='non-scaling-stroke'
            />
          ))}
          {Array.from({ length: GRID_LINES }, (_, i) => (
            <line
              key={`h${i}`}
              y1={oy + (i + 1) * cell}
              y2={oy + (i + 1) * cell}
              x1={ox}
              x2={GRID_REACH}
              stroke={GRID}
              strokeWidth={1.25}
              strokeOpacity={0.8}
              vectorEffect='non-scaling-stroke'
            />
          ))}
          <line x1={ox} x2={ox} y1={oy} y2={GRID_REACH} stroke={EDGE} strokeWidth={3.5} vectorEffect='non-scaling-stroke' />
          <line x1={ox} x2={GRID_REACH} y1={oy} y2={oy} stroke={EDGE} strokeWidth={3.5} vectorEffect='non-scaling-stroke' />
        </g>
        {ROUTES.map((r, i) => {
          const pts = routePoints(r.pts);
          const on = r.step === active;
          const end = pts[pts.length - 1];
          const color = lineColor(r.step);
          return (
            <g
              key={i}
              opacity={on ? 1 : 0}
              className='transition-opacity duration-150 motion-reduce:transition-none'
            >
              <polyline
                points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
                fill='none'
                stroke={color}
                strokeWidth={3}
                strokeLinejoin='round'
                strokeLinecap='round'
                vectorEffect='non-scaling-stroke'
              />
              <circle cx={end.x} cy={end.y - 4} r={6} fill={color} />
            </g>
          );
        })}
      </svg>

      {PRESET_STONES.map((p, i) => {
        const { x, y } = stagePoint(p.u, p.v);
        return (
          <button
            key={`pre${i}`}
            type='button'
            aria-label='Starting enclosure: the board before move 1. Shows About me.'
            aria-pressed={pinned === 0}
            onMouseEnter={() => onPreview(0)}
            onMouseLeave={() => onPreview(null)}
            onFocus={() => onPreview(0)}
            onBlur={() => onPreview(null)}
            onClick={() => onPin(0)}
            className='absolute z-[3] rounded-full outline-none transition-shadow duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#1d4ed8]'
            style={{ ...stoneBox(x, y), ...stoneSurface.black, boxShadow: ring(active === 0, GO_BLUE), zIndex: active === 0 ? 7 : 4 }}
          />
        );
      })}

      {steps
        .filter((s) => s.kind !== "about")
        .map((s) => {
          const { x, y } = stagePoint(s.u!, s.v!);
          const on = active === s.id;
          // steps 1-7 are played once the shown step reaches them; the next move (8) is always a ghost
          const unplayed = s.kind === "step" && s.id > active;
          return (
            <button
              key={s.id}
              type='button'
              aria-label={`Move ${s.id}: ${s.name}${unplayed ? " (not played yet at the shown step)" : ""}. Previews it below; press to pin.`}
              aria-pressed={pinned === s.id}
              onMouseEnter={() => onPreview(s.id)}
              onMouseLeave={() => onPreview(null)}
              onFocus={() => onPreview(s.id)}
              onBlur={() => onPreview(null)}
              onClick={() => onPin(s.id)}
              className='absolute rounded-full font-bold outline-none transition-shadow duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#1d4ed8]'
              style={{
                ...stoneBox(x, y),
                ...(unplayed ? unplayedSurface[s.tone as "black" | "white"] : stoneSurface[s.tone]),
                fontSize: "clamp(15px, 6cqw, 30px)",
                lineHeight: 1,
                boxShadow: unplayed ? "none" : ring(on, accent),
                zIndex: on ? 7 : 4,
              }}
            >
              {s.id}
            </button>
          );
        })}
    </div>
  );
};
