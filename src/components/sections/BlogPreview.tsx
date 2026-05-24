import Image from "next/image";
import Link from "next/link";
import { mockBlogPosts } from "@/data/blog";
import { Clock, Tag } from "lucide-react";
import Button from "@/components/ui/Button";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPreview() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-4">
          Noutăți și sfaturi de la experții GFS Estate
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Rămâneți informați cu privire la piața imobiliară din București — tendințe,
          prețuri și ghiduri utile.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {mockBlogPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group block rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            aria-label={post.title}
          >
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {post.readTime} min lectură
                </span>
              </div>
              <h3 className="font-semibold text-brand-dark-900 mb-2 line-clamp-2 group-hover:text-brand-purple-800 transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span className="text-brand-purple-700 font-semibold group-hover:text-brand-purple-900 transition-colors">
                  Citește →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center">
        <Link href="/blog" aria-label="Vezi toate articolele din blog">
          <Button variant="secondary" size="md">
            Vezi toate articolele
          </Button>
        </Link>
      </div>
    </div>
  );
}
