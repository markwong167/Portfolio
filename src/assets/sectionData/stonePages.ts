import type { StaticImageData } from "next/image";
import * as sectionData from "./sectionData";
import detailJson from "./stoneDetail.json";
import { LucideIcon } from "lucide-react";
import {
  Building2,
  ChartBar,
  ClipboardList,
  GraduationCap,
  Swords,
  Trees,
} from "lucide-react";

// One page per stone. `stepId` ties a page to its stone on the Go board
// (see joseki.ts). The copy for stones 1, 2, 3, 6 and 7 is the written-up
// detail copy; stones 4 and 5 still use the text from the previous site.

export type Block = { p: string } | { ul: string[] };

export type PageSection = {
  heading: string;
  blocks: Block[];
  image?: StaticImageData;
  imageAlt?: string;
  links?: PageLink[];
};

export type PageLink = { text: string; href: string };

export type StonePage = {
  slug: string;
  /** the stone's number on the board (1-7) */
  stepId: number;
  /** short name used in the sidebar and in "previous / next" links */
  name: string;
  icon: LucideIcon;
  title: string;
  /** one line under the title: place, role, dates, tech */
  meta: string;
  image?: StaticImageData;
  imageAlt?: string;
  links: PageLink[];
  sections: PageSection[];
};

type Detail = {
  title: string;
  meta: string;
  sections: { heading: string; blocks: Block[] }[];
};
const detail = detailJson as Record<string, Detail>;

const fromDetail = (slug: string): Pick<StonePage, "title" | "meta" | "sections"> => ({
  title: detail[slug].title,
  meta: detail[slug].meta,
  sections: detail[slug].sections,
});

const link = (l: { linkText: string; link?: string }): PageLink => ({
  text: l.linkText,
  href: l.link ?? "#",
});

export const stonePages: StonePage[] = [
  {
    slug: "seneca-college",
    stepId: 1,
    name: "Seneca College",
    icon: GraduationCap,
    ...fromDetail("seneca-college"),
    links: [{ text: "senecapolytechnic.ca", href: "https://www.senecapolytechnic.ca" }],
  },
  {
    slug: "condologger",
    stepId: 2,
    name: "CondoLogger",
    icon: ClipboardList,
    ...fromDetail("condologger"),
    links: [],
  },
  {
    slug: "aifounded",
    stepId: 3,
    name: "AIFounded",
    icon: ChartBar,
    ...fromDetail("aifounded"),
    image: sectionData.aiFounded.image,
    imageAlt: "AIFounded's Basketball Terminal",
    links: sectionData.aiFounded.links.map(link),
  },
  {
    // interim copy from the previous site until the new write-up is posted
    slug: "builder-lynx",
    stepId: 4,
    name: "Builder Lynx",
    icon: Building2,
    title: sectionData.builderLynx.title,
    meta: `${sectionData.builderLynx.jobTitle} · ${sectionData.builderLynx.tags.join(", ")}`,
    image: sectionData.builderLynx.image,
    imageAlt: "Builder Lynx",
    links: sectionData.builderLynx.links.map(link),
    sections: [
      { heading: "The project", blocks: [{ p: sectionData.builderLynx.description }] },
      { heading: "What I built", blocks: [{ p: sectionData.builderLynx.role }] },
    ],
  },
  {
    // interim copy from the previous site until the new write-up is posted
    slug: "leago",
    stepId: 5,
    name: "Leago",
    icon: Swords,
    title: sectionData.leago.title,
    meta: `${sectionData.leago.jobTitle} · ${sectionData.leago.tags.join(", ")}`,
    image: sectionData.leago.image,
    imageAlt: "Leago",
    links: sectionData.leago.links.map(link),
    sections: [
      { heading: "The platform", blocks: [{ p: sectionData.leago.description }] },
      { heading: "What I did", blocks: [{ p: sectionData.leago.role }] },
      {
        heading: sectionData.usChess.title,
        blocks: [
          { p: sectionData.usChess.description },
          { p: sectionData.usChess.role },
        ],
        image: sectionData.usChess.image,
        imageAlt: "US Chess Ratings",
        links: sectionData.usChess.links.map(link),
      },
    ],
  },
  {
    slug: "seneca-polytechnic",
    stepId: 6,
    name: "Seneca Polytechnic",
    icon: GraduationCap,
    ...fromDetail("seneca-polytechnic"),
    links: [{ text: "senecapolytechnic.ca", href: "https://www.senecapolytechnic.ca" }],
  },
  {
    slug: "green-party-of-ontario",
    stepId: 7,
    name: "Green Party of Ontario",
    icon: Trees,
    ...fromDetail("green-party-of-ontario"),
    image: sectionData.greenParty.image,
    imageAlt: "Green Party of Ontario",
    links: sectionData.greenParty.links.map(link),
  },
];

export const stonePageBySlug = (slug: string) => stonePages.find((p) => p.slug === slug);
