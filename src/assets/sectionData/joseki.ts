import * as sectionData from "./sectionData";

// ---------------------------------------------------------------------------
// The opening view is a corner of a Go board showing a joseki (a standard
// corner sequence). Two pre-placed stones form the enclosure, stones 1-7 are
// the career steps in order, and the green ghost stone is the reader's company.
// Stone colours only follow normal alternation; they carry no meaning.
// ---------------------------------------------------------------------------

/** Stage geometry in design units. The stage scales to fit; only ratios matter. */
export const STAGE = {
  w: 620,
  h: 548,
  /** where the board's top-left corner point sits */
  ox: 80,
  oy: 80,
  cell: 88,
  /** stone diameter */
  d: 76,
} as const;

export type Tone = "black" | "white" | "ghost";

export type JosekiStep = {
  /** 0 = About me / the enclosure, 1-7 = career steps, 8 = the ghost stone */
  id: number;
  kind: "about" | "step" | "next";
  /** grid position counted from the top-left corner (1 = first line) */
  u?: number;
  v?: number;
  tone: Tone;
  name: string;
  /** shown on the timeline instead of `name` when different */
  timelineName?: string;
  /** full role line, shown in the bubble on wide screens and on the timeline */
  role: string;
  /** short role line for narrow screens */
  roleShort: string;
  date: string;
  /** e.g. "Move 3 of 7" */
  stepLabel: string;
  blurb: string;
  /** placeholder initials until real logos are supplied */
  logo: string;
  /** big bubble button; the stone itself never navigates */
  cta?: { label: string; hoverLabel: string; href: string; aria: string };
};

const intro = sectionData.intro;

export const aboutLinks = (intro.links ?? []).map((l) => ({
  id: l.id,
  text: l.linkText,
  href: l.link ?? "#",
}));
export const aboutImage = intro.image;
export const heading = "My life is like a game of Go";
export const subheading =
  "Over the years I’ve worked on my skills and on how I work with people, the same way I work on my Go. At every step I reflect, try to see things from the other person’s side, and ask what would serve them best.";

// The accessible name starts with the visible label ("Read more") so voice
// control works, then says which step it opens.
const writeUp = (name: string, slug: string) => ({
  label: "Read more",
  hoverLabel: "Open write-up →",
  href: `/work/${slug}/`,
  aria: `Read more: ${name}`,
});

export const steps: JosekiStep[] = [
  {
    id: 0,
    kind: "about",
    tone: "black",
    name: intro.title,
    timelineName: "About me",
    role: "About me",
    roleShort: "About me",
    date: "Start",
    stepLabel: "Start",
    blurb: intro.description.replace(/\s*\n\s*/g, " "),
    logo: "ME",
  },
  {
    id: 1,
    kind: "step",
    u: 4,
    v: 4,
    tone: "white",
    name: "Seneca Polytechnic",
    role: "Advanced Diploma, Computer Programming and Analysis · Sept 2015 – Aug 2018",
    roleShort: "Advanced Diploma · 2015–2018",
    date: "2015–2018",
    stepLabel: "Move 1 of 7",
    blurb:
      "The first move. I came to programming for the same reason I love Go and chess: deep analysis of hard problems. Three years of fundamentals, databases, SQL, and the Microsoft enterprise stack, including a deep dive into data warehousing.",
    logo: "SP",
    cta: writeUp("Seneca Polytechnic, Advanced Diploma", "seneca-polytechnic-diploma"),
  },
  {
    id: 2,
    kind: "step",
    u: 4,
    v: 5,
    tone: "black",
    name: "CondoLogger",
    role: "History Tracking Software · Freelance · June – Sept 2019",
    roleShort: "Freelance · June – Sept 2019",
    date: "2019",
    stepLabel: "Move 2 of 7",
    blurb:
      "My first paying client. A condo board needed a history of repairs on its building assets that couldn’t be quietly rewritten. I rebuilt their app from scratch in React and Firebase, learning both as I went.",
    logo: "CL",
    cta: writeUp("CondoLogger", "condologger"),
  },
  {
    id: 3,
    kind: "step",
    u: 3,
    v: 3,
    tone: "white",
    name: "AIFounded",
    role: "Basketball Terminal · Full Stack Developer · Oct 2019 – Oct 2020",
    roleShort: "Full Stack Developer · 2019–2020",
    date: "2019–2020",
    stepLabel: "Move 3 of 7",
    blurb:
      "I built a basketball analytics web app from scratch in React, plotting season stats and league leaders. Moving its data into Firebase cut the first load from 6–10 seconds to about half a second.",
    logo: "AF",
    cta: writeUp("AIFounded", "aifounded"),
  },
  {
    id: 4,
    kind: "step",
    u: 4,
    v: 3,
    tone: "black",
    name: "Builder Lynx",
    role: "Digital Sales Office · React Developer · Oct 2020 – May 2023",
    roleShort: "React Developer · Oct 2020 – May 2023",
    date: "2020–2023",
    stepLabel: "Move 4 of 7",
    blurb:
      "I led development of the Digital Sales Office, where home buyers pick a unit, choose upgrades, and sign their Agreement of Purchase and Sale, on their own or with a realtor connecting remotely. It ran on more than 200 home builder projects, with real-time sync so no unit could ever be sold twice.",
    logo: "BL",
    cta: writeUp("Builder Lynx", "builder-lynx"),
  },
  {
    id: 5,
    kind: "step",
    u: 5,
    v: 4,
    tone: "white",
    name: "Leago",
    role: "US Chess Ratings Platform & Leago.gg · Full Stack Developer (Front End Focus) · Aug 2024 – Jan 2025",
    roleShort: "Full Stack Developer · Aug 2024 – Jan 2025",
    date: "2024–2025",
    stepLabel: "Move 5 of 7",
    blurb:
      "I worked across the front end of Leago.gg and the new US Chess ratings platform, sent wherever a change would have the most impact, and served as the bridge between the back end and UX/UI design. I wrote the team’s standard for data hooks and fixed a critical bug just before a major US Chess demo.",
    logo: "LG",
    cta: writeUp("Leago", "leago"),
  },
  {
    id: 6,
    kind: "step",
    u: 5,
    v: 3,
    tone: "black",
    name: "Seneca Polytechnic",
    role: "Honours Bachelor of Technology, Software Development · Sept 2025 – Aug 2027 (expected)",
    roleShort: "Hons. B.Tech. · 2025–2027",
    date: "2025–2027",
    stepLabel: "Move 6 of 7",
    blurb:
      "I went back to school to deepen my skills and get hands-on co-op experience, and I’ve held a 3.9 GPA since returning. I’m leading a four-person capstone team building CondoLedger, a modern successor to CondoLogger.",
    logo: "SP",
    cta: writeUp("Seneca Polytechnic, Honours Bachelor of Technology", "seneca-polytechnic-bachelors"),
  },
  {
    id: 7,
    kind: "step",
    u: 3,
    v: 5,
    tone: "white",
    name: "Green Party of Ontario",
    role: "Canopy · Software Developer Co-op · May – Aug 2026",
    roleShort: "Co-op · May – Aug 2026",
    date: "2026",
    stepLabel: "Move 7 of 7",
    blurb:
      "Ontario’s provincial Green Party. I set up Canopy, a WordPress multisite that brings constituency association and campaign sites under one centrally managed system, and handled everything outside platform engineering: the Phase 1 technical design and architecture decision records, the core theme, and the reusable sections that let campaigns assemble a full site without writing code.",
    logo: "GP",
    cta: writeUp("Green Party of Ontario", "green-party-of-ontario"),
  },
  {
    id: 8,
    kind: "next",
    u: 2,
    v: 4,
    tone: "ghost",
    name: "Your company",
    role: "The next move",
    roleShort: "The next move",
    date: "Next",
    stepLabel: "Your move",
    // placeholder: one personalised line per visitor's company comes later
    blurb:
      "The next move could be yours. If you’re hiring, I’d like to hear what you’re building and what would serve your team best.",
    logo: "?",
    cta: {
      label: "Start a conversation",
      hoverLabel: "Say hello →",
      href: "mailto:markwong167@gmail.com",
      aria: "Start a conversation",
    },
  },
];

/** The two pre-placed stones (the enclosure). Selecting either shows About me. */
export const PRESET_STONES = [
  { u: 3, v: 4 },
  { u: 6, v: 3 },
] as const;

export const stagePoint = (u: number, v: number) => ({
  x: STAGE.ox + (u - 1) * STAGE.cell,
  y: STAGE.oy + (v - 1) * STAGE.cell,
});

/**
 * Pointer routes from a stone down to the bubble, in grid units. "B" is the
 * bottom of the stage, where the bubble starts. Each route threads between the
 * other stones (diagonals pass through the gaps), so it never crosses one.
 * About me (the enclosure) has no pointer line.
 */
type RoutePoint = [number, number | "B"];
export const ROUTES: { step: number; pts: RoutePoint[] }[] = [
  { step: 1, pts: [[4, 4], [5, 5], [5, "B"]] },
  { step: 2, pts: [[4, 5], [4, "B"]] },
  { step: 3, pts: [[3, 3], [1.36, 3], [1.36, "B"]] },
  { step: 4, pts: [[4, 3], [4, 2.32], [6.86, 2.32], [6.86, "B"]] },
  { step: 5, pts: [[5, 4], [5, "B"]] },
  { step: 6, pts: [[5, 3], [6, 4], [6, "B"]] },
  { step: 7, pts: [[3, 5], [3, "B"]] },
  { step: 8, pts: [[2, 4], [2, "B"]] },
];

export const routePoints = (pts: RoutePoint[]) =>
  pts.map(([u, v]) => {
    const p = stagePoint(u, v === "B" ? 1 : v);
    return { x: p.x, y: v === "B" ? STAGE.h : p.y };
  });
