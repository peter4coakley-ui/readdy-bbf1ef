import { Link } from "react-router-dom";
import type { BlogPost } from "@/data/blog";

export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group border border-foreground-950/10 bg-background-50 transition-colors duration-300 hover:border-primary-400">
      <div className="grid grid-cols-1 md:grid-cols-12">
        <div className="relative h-[220px] overflow-hidden bg-background-100 md:col-span-5 md:h-full md:min-h-[280px]">
          <img
            src={post.image.src}
            alt={post.image.alt}
            title={post.title}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-6 md:col-span-7 md:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-label text-[10px] tracking-[0.16em] text-foreground-500">
            <span className="text-primary-600">{post.category}</span>
            <span className="h-3 w-px bg-foreground-950/15"></span>
            <span>{post.dateLabel}</span>
          </div>
          <h2 className="font-display mt-4 text-[24px] leading-[1.02] text-foreground-950 md:text-[30px]">
            <Link to={`/blog/${post.slug}`} className="hover:text-primary-700">
              {post.title}
            </Link>
          </h2>
          <p className="mt-3 text-[14px] leading-[1.7] text-foreground-700">{post.excerpt}</p>
          <Link
            to={`/blog/${post.slug}`}
            className="mt-5 inline-flex items-center gap-2 font-label text-[11.5px] tracking-[0.16em] text-foreground-950 transition-colors hover:text-primary-600"
          >
            Read <i className="ri-arrow-right-line text-primary-600"></i>
          </Link>
        </div>
      </div>
    </article>
  );
}