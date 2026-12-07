import mark from "@/assets/images/Mark_Wong.webp";
import leagoJpg from "@/assets/images/leago.webp";
import aiFoundedJpg from "@/assets/images/aiFounded.webp";
import greenPartyWebp from "@/assets/images/greenParty.webp";
import builderLynxPng from "@/assets/images/builderLynx.webp";
import usChessWebp from "@/assets/images/usChess.webp";

// Images and websites that go with each stone. The copy itself lives in
// joseki.ts (the board) and stoneDetail.json (the write-up pages).

type Link = { id: number; linkText: string; link: string };

/** About me: the portrait and links shown when the board opens. */
export const intro = {
  title: "Hi, I'm Mark!",
  description:
    "I build fast, reliable web apps with React and TypeScript.\nI've led a UI migration that cut 300KB from a production bundle and written data hooks my team adopted as the standard.",
  links: [
    {
      id: 1,
      linkText: "LinkedIn",
      link: "https://www.linkedin.com/in/markwong167/",
    },
    {
      id: 2,
      linkText: "Email Me",
      link: "mailto:markwong167@gmail.com",
    },
  ] as Link[],
  image: mark,
};

export const greenParty = {
  image: greenPartyWebp,
  links: [{ id: 1, linkText: "gpo.ca", link: "https://gpo.ca" }] as Link[],
};

export const builderLynx = {
  image: builderLynxPng,
  links: [
    { id: 58, linkText: "builderlynx.com", link: "https://builderlynx.com/" },
  ] as Link[],
};

export const usChess = {
  image: usChessWebp,
  links: [
    {
      id: 1,
      linkText: "ratings.uschess.org",
      link: "https://ratings.uschess.org",
    },
  ] as Link[],
};

export const leago = {
  image: leagoJpg,
  links: [{ id: 1, linkText: "leago.gg", link: "https://leago.gg" }] as Link[],
};

export const aiFounded = {
  image: aiFoundedJpg,
  links: [
    {
      id: 1,
      linkText: "Ask Me About AIFounded",
      link: "mailto:markwong167@gmail.com",
    },
  ] as Link[],
};
