import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, User, Tag, ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { mockBlogPosts, ContentBlock } from "@/data/blog";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("ro-RO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function renderBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case "heading":
      if (block.level === 2) {
        return (
          <h2
            key={index}
            className="font-serif text-2xl font-bold text-brand-dark-900 mt-10 mb-4"
          >
            {block.text}
          </h2>
        );
      }
      return (
        <h3
          key={index}
          className="font-semibold text-xl text-brand-dark-900 mt-8 mb-3"
        >
          {block.text}
        </h3>
      );

    case "paragraph":
      return (
        <p key={index} className="text-gray-600 leading-relaxed mb-5">
          {block.text}
        </p>
      );

    case "list":
      return (
        <ul key={index} className="mb-5 space-y-2" role="list">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-gray-600">
              <span
                className="w-2 h-2 rounded-full bg-brand-purple-400 shrink-0 mt-2"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote
          key={index}
          className="my-8 border-l-4 border-brand-gold-500 bg-brand-purple-50 px-6 py-5 rounded-r-xl"
        >
          <p className="font-serif text-lg italic text-brand-dark-900 mb-3">
            &ldquo;{block.text}&rdquo;
          </p>
          {block.source && (
            <cite className="text-sm text-gray-500 not-italic">— {block.source}</cite>
          )}
        </blockquote>
      );
  }
}

export function generateStaticParams() {
  return mockBlogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = mockBlogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | GFS Estate Blog`,
      description: post.excerpt,
      images: [{ url: post.image }],
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = mockBlogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = mockBlogPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <>
      {/* Back link + Hero imagine */}
      <section className="pt-8 pb-0 bg-gray-50">
        <Container>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-brand-purple-700 hover:text-brand-purple-900 transition-colors mb-6"
            aria-label="Înapoi la toate articolele"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Înapoi la Blog
          </Link>

          <div className="relative h-[300px] md:h-[440px] rounded-2xl overflow-hidden bg-gray-200">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 85vw"
              className="object-cover"
              priority
            />
          </div>
        </Container>
      </section>

      {/* Conținut articol */}
      <section className="py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Articol principal */}
            <article className="lg:col-span-2">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider bg-brand-purple-100 text-brand-purple-800 px-3 py-1 rounded-full">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  {post.category}
                </span>
              </div>

              <h1 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark-900 mb-5 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-8 pb-8 border-b border-gray-100">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" aria-hidden="true" />
                  {post.author}
                </span>
                <time
                  dateTime={post.publishedAt}
                  className="flex items-center gap-1.5"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  {formatDate(post.publishedAt)}
                </time>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  {post.readTime} min lectură
                </span>
              </div>

              {/* Body */}
              <div>
                {post.content.map((block, i) => renderBlock(block, i))}
              </div>

              {/* Tags */}
              <div className="mt-10 pt-6 border-t border-gray-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                  Etichete
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Autor */}
                <Card padding="md">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                    Despre autor
                  </p>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-brand-purple-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-brand-purple-700" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-dark-900 text-sm">
                        {post.author}
                      </p>
                      <p className="text-xs text-gray-400">Agent GFS Estate</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Specialist în piața imobiliară din București cu expertiză în tranzacții
                    rezidențiale și consultanță pentru clienți.
                  </p>
                </Card>

                {/* CTA consultanță */}
                <div
                  className="rounded-xl p-5 text-white"
                  style={{ background: "linear-gradient(135deg, #6B21A8, #1A0A2E)" }}
                >
                  <p className="font-serif text-lg font-bold mb-2">
                    Aveți întrebări?
                  </p>
                  <p className="text-brand-purple-200 text-sm mb-4">
                    Un agent GFS Estate vă răspunde gratuit, fără angajamente.
                  </p>
                  <Link
                    href="/contact"
                    className="block w-full text-center py-2.5 bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark-900 font-semibold rounded-lg text-sm transition-colors"
                    aria-label="Mergeți la pagina de contact"
                  >
                    Contactați un agent →
                  </Link>
                </div>

                {/* Articole recente */}
                {related.length > 0 && (
                  <Card padding="md">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
                      Articole similare
                    </p>
                    <ul className="space-y-4" role="list">
                      {related.map((p) => (
                        <li key={p.id}>
                          <Link
                            href={`/blog/${p.slug}`}
                            className="group block"
                            aria-label={p.title}
                          >
                            <p className="text-sm font-medium text-brand-dark-900 group-hover:text-brand-purple-800 transition-colors line-clamp-2 mb-1">
                              {p.title}
                            </p>
                            <p className="text-xs text-gray-400">
                              {formatDate(p.publishedAt)} · {p.readTime} min
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Newsletter inline */}
      <section
        className="py-14"
        style={{ background: "linear-gradient(135deg, #1A0A2E 0%, #3B0764 100%)" }}
      >
        <Container>
          <div className="max-w-lg mx-auto text-center">
            <h2 className="font-serif text-2xl font-bold text-white mb-3">
              V-a plăcut acest articol?
            </h2>
            <p className="text-brand-purple-200 mb-6 text-sm">
              Abonați-vă la newsletter și primiți lunar cele mai noi analize și ghiduri.
            </p>
            <NewsletterForm />
          </div>
        </Container>
      </section>
    </>
  );
}
