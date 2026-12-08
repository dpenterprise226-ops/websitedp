import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteData } from "@/data/siteData";

export function generateStaticParams() {
  return siteData.blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = siteData.blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Artículo no encontrado" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = siteData.blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6F2EF]/65 hover:text-[#19F0A0]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al blog
        </Link>

        <div className="mt-8 flex items-center gap-4 text-xs text-[#E6F2EF]/60">
          <span className="eyebrow text-[#19F0A0]">{post.category}</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="heading-2 mt-4 text-[#E6F2EF]">{post.title}</h1>
        <p className="mt-6 text-lg font-medium text-[#E6F2EF]/85">{post.excerpt}</p>

        <div className="mt-10 space-y-6 border-t border-[#E6F2EF]/10 pt-10 text-base leading-relaxed text-[#E6F2EF]/75">
          {post.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
