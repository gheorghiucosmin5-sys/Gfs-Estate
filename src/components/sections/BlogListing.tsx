"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, Tag, User } from "lucide-react";
import Container from "@/components/ui/Container";
import { mockBlogPosts, CATEGORIES } from "@/data/blog";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogListing() {
  const [activeCategory, setActiveCategory] = useState("Toate");

  const filtered =
    activeCategory === "Toate"
      ? mockBlogPosts
      : mockBlogPosts.filter((p) => p.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <div className="bg-white py-12">
      <Container>
        {/* Filtre categorii */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="tablist"
          aria-label="Filtrează după categorie"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-brand-purple-800 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-brand-purple-50 hover:text-brand-purple-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-20">
            Nu există articole în această categorie momentan.
          </p>
        )}

        {/* Articol featured */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group block mb-10 rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white hover:shadow-md transition-all"
            aria-label={featured.title}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64 md:h-80 overflow-hidden bg-gray-100">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  priority
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-brand-purple-100 text-brand-purple-800 px-2.5 py-1 rounded-full">
                    <Tag className="w-3 h-3" aria-hidden="true" />
                    {featured.category}
                  </span>
                  <span className="text-xs text-brand-gold-500 font-semibold uppercase tracking-wider">
                    Articol principal
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-brand-dark-900 mb-3 leading-tight group-hover:text-brand-purple-800 transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {featured.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" aria-hidden="true" />
                    {featured.author}
                  </span>
                  <time dateTime={featured.publishedAt} className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatDate(featured.publishedAt)}
                  </time>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {featured.readTime} min lectură
                  </span>
                </div>
                <p className="mt-5 text-brand-purple-700 font-semibold text-sm group-hover:text-brand-purple-900 transition-colors">
                  Citește articolul →
                </p>
              </div>
            </div>
          </Link>
        )}

        {/* Grid articole rămase */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group block rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-white hover:shadow-md transition-all hover:-translate-y-0.5"
                aria-label={post.title}
              >
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                      {post.readTime} min
                    </span>
                  </div>
                  <h3 className="font-semibold text-brand-dark-900 mb-2 line-clamp-2 group-hover:text-brand-purple-800 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    <span className="text-brand-purple-700 font-semibold group-hover:text-brand-purple-900">
                      Citește →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
