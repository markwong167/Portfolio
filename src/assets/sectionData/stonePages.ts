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
  /** the organisation, as shown on the board */
  name: string;
  /** name used in "previous / next" links and the phone menu (tells the two Seneca stones apart) */
  navName: string;
  icon: LucideIcon;
  title: string;
  /** one line under the title: place, role, dates, tech */
  meta: string;
  image?: StaticImageData;
  imageAlt?: string;
  links: PageLink[];
  sections: PageSection[];
};

/** Images and websites a section can pull in by key (set as "media" in stoneDetail.json). */
type Media = { image: StaticImageData; imageAlt: string; links: PageLink[] };

type Detail = {
  title: string;
  meta: string;
  sections: { heading: string; blocks: Block[]; media?: string }[];
};
const detail = detailJson as Record<string, Detail>;

const link = (l: { linkText: string; link?: string }): PageLink => ({
  text: l.linkText,
  href: l.link ?? "#",
});

const media: Record<string, Media> = {
  "us-chess": {
    image: sectionData.usChess.image,
    imageAlt: "The US Chess ratings platform",
    links: sectionData.usChess.links.map(link),
  },
};

const fromDetail = (slug: string): Pick<StonePage, "title" | "meta" | "sections"> => ({
  title: detail[slug].title,
  meta: detail[slug].meta,
  sections: detail[slug].sections.map(({ media: key, ...sec }) =>
    key
      ? { ...sec, image: media[key].image, imageAlt: media[key].imageAlt, links: media[key].links }
      : sec
  ),
});

export const stonePages: StonePage[] = [
  {
    slug: "seneca-polytechnic-diploma",
    stepId: 1,
    name: "Seneca Polytechnic",
    navName: "Seneca Polytechnic (Diploma)",
    icon: GraduationCap,
    ...fromDetail("seneca-polytechnic-diploma"),
    links: [{ text: "senecapolytechnic.ca", href: "https://www.senecapolytechnic.ca" }],
  },
  {
    slug: "condologger",
    stepId: 2,
    name: "CondoLogger",
    navName: "CondoLogger",
    icon: ClipboardList,
    ...fromDetail("condologger"),
    links: [],
  },
  {
    slug: "aifounded",
    stepId: 3,
    name: "AIFounded",
    navName: "AIFounded",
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
    navName: "Builder Lynx",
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
    navName: "Leago",
    icon: Swords,
    ...fromDetail("leago"),
    image: sectionData.leago.image,
    imageAlt: "Leago.gg",
    links: sectionData.leago.links.map(link),
  },
  {
    slug: "seneca-polytechnic-bachelors",
    stepId: 6,
    name: "Seneca Polytechnic",
    navName: "Seneca Polytechnic (Bachelor's)",
    icon: GraduationCap,
    ...fromDetail("seneca-polytechnic-bachelors"),
    links: [{ text: "senecapolytechnic.ca", href: "https://www.senecapolytechnic.ca" }],
  },
  {
    slug: "green-party-of-ontario",
    stepId: 7,
    name: "Green Party of Ontario",
    navName: "Green Party of Ontario",
    icon: Trees,
    ...fromDetail("green-party-of-ontario"),
    image: sectionData.greenParty.image,
    imageAlt: "Green Party of Ontario",
    links: sectionData.greenParty.links.map(link),
  },
];

export const stonePageBySlug = (slug: string) => stonePages.find((p) => p.slug === slug);
