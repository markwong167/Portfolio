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
// (see joseki.ts). All copy comes from the written-up detail pages (stoneDetail.json).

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
    slug: "builder-lynx",
    stepId: 4,
    name: "Builder Lynx",
    icon: Building2,
    ...fromDetail("builder-lynx"),
    image: sectionData.builderLynx.image,
    imageAlt: "Builder Lynx",
    links: sectionData.builderLynx.links.map(link),
  },
  {
    slug: "leago",
    stepId: 5,
    name: "Leago",
    icon: Swords,
    ...fromDetail("leago"),
    image: sectionData.leago.image,
    imageAlt: "Leago.gg",
    links: sectionData.leago.links.map(link),
    // the US Chess section shows the platform and links to it
    sections: detail["leago"].sections.map((sec) =>
      sec.heading === "US Chess"
        ? {
            ...sec,
            image: sectionData.usChess.image,
            imageAlt: "The US Chess ratings platform",
            links: sectionData.usChess.links.map(link),
          }
        : sec
    ),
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
