import Link from "next/link";
import { ArrowRight, FileText, Globe, Search, Share2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { academyContent } from "@/content/academy";

function CourseIcon({ id }: { id: string }) {
  switch (id) {
    case "seo":
      return <Search className="h-7 w-7" aria-hidden="true" />;
    case "smm":
      return <Share2 className="h-7 w-7" aria-hidden="true" />;
    case "content":
      return <FileText className="h-7 w-7" aria-hidden="true" />;
    default:
      return <Globe className="h-7 w-7" aria-hidden="true" />;
  }
}

export function AcademyCoursesSection() {
  const { courses } = academyContent;

  return (
    <section
      aria-labelledby="academy-courses-heading"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading id="academy-courses-heading" title={courses.heading} />
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
            {courses.intro}
          </p>
          <p className="mt-2 text-sm font-medium text-[var(--color-text-primary)]">
            {courses.availabilityNote}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.items.map((course) => (
            <div key={course.id} className="flex h-full flex-col">
              <article className="flex flex-1 flex-col items-center rounded-[21px] bg-[var(--color-brand-green)] px-6 py-8 text-center text-white shadow-sm transition-colors duration-200 hover:bg-[var(--color-brand-green-hover)]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <CourseIcon id={course.id} />
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/95">
                  {course.description}
                </p>
              </article>

              <div className="mt-4 flex flex-col items-center gap-2">
                <ButtonLink href={course.ctaHref} variant="dark" className="w-full justify-center px-5">
                  <span>{course.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                {course.relatedLink && (
                  <Link
                    href={course.relatedLink.href}
                    className="inline-flex min-h-[36px] items-center text-xs font-semibold text-[var(--color-brand-green)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-green)]"
                  >
                    {course.relatedLink.label}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
