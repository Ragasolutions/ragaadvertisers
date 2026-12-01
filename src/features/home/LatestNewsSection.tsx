import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Tag, User } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function LatestNewsSection() {
  const { latestNews } = homeContent;

  const slides = latestNews.posts.map((post) => (
    <article key={post.title} className="group flex h-full flex-col">
      <Link
        href={post.href}
        className="block overflow-hidden rounded-xl border border-[var(--color-border-subtle)] bg-white shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 95vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      <div className="relative z-10 mx-3 -mt-7 flex flex-1 flex-col justify-between rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 shadow-[var(--shadow-card)] sm:mx-4 sm:p-6">
        <div>
          <div className="-mt-9 mb-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-brand-green)] px-3.5 py-1 text-xs font-bold text-white shadow-xs">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <time>{post.date}</time>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[var(--color-text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <User
                className="h-3.5 w-3.5 text-[var(--color-brand-green)]"
                aria-hidden="true"
              />
              <span>{post.author}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tag
                className="h-3.5 w-3.5 text-[var(--color-brand-green)]"
                aria-hidden="true"
              />
              <span>{post.category}</span>
            </span>
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug text-[var(--color-text-primary)]">
            <Link
              href={post.href}
              className="transition-colors hover:text-[var(--color-brand-green)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
            >
              {post.title}
            </Link>
          </h3>
        </div>

        <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-3.5">
          <Link
            href={post.href}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[var(--color-brand-green)] transition-colors hover:text-[var(--color-brand-green-hover)]"
          >
            <span>View All Blogs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  ));

  return (
    <section
      aria-labelledby="latest-news-heading"
      className="border-y border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="latest-news-heading"
          eyebrow={latestNews.eyebrow}
          title={latestNews.heading}
        />

        <div className="mt-12">
          <Carousel
            slides={slides}
            ariaLabel="Latest news and blog articles"
            desktopPerPage={3}
            tabletPerPage={2}
            mobilePerPage={1}
          />
        </div>
      </div>
    </section>
  );
}
