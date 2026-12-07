import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StonePage } from "../../../views/Work/StonePage";
import { stonePageBySlug, stonePages } from "../../../assets/sectionData/stonePages";

export const dynamicParams = false;

export function generateStaticParams() {
  return stonePages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = stonePageBySlug(slug);
  return { title: page ? `${page.title} | Mark Wong` : "Mark Wong's Portfolio" };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = stonePageBySlug(slug);
  if (!page) notFound();
  return <StonePage page={page} />;
}
