import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artículos sobre desarrollo de software, diseño web, seguridad integral y Pixnuby.",
};

export default function BlogPage() {
  return (
    <div className="bg-[#05090D] pb-24 pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow mb-4 text-[#19F0A0]">Insights</p>
        <h1 className="heading-1 text-[#E6F2EF]">Blog DP INTECH.</h1>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {siteData.blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E6F2EF]/12 bg-[#0B1218] p-8 transition-colors hover:border-[#19F0A0]/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#E6F2EF]/55">
                  <span className="eyebrow text-[#0DB9B5]">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="heading-3 mt-4 text-[#E6F2EF] group-hover:text-[#19F0A0]">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E6F2EF]/75">{post.excerpt}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#E6F2EF]/10 pt-4 text-xs text-[#E6F2EF]/60">
                <span>{post.date}</span>
                <ArrowUpRight className="h-4 w-4 text-[#19F0A0]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
