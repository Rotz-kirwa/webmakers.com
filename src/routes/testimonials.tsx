import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Quote,
  Rocket,
  Scale,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { clientTestimonials, trustIndustries, type ClientTestimonial } from "@/data/testimonials";

const industryIconMap: Record<(typeof trustIndustries)[number]["name"], LucideIcon> = {
  "Education & E-Learning": GraduationCap,
  "Healthcare & Hospitals": HeartPulse,
  "Legal Services": Scale,
  "E-Commerce": ShoppingBag,
  "Fitness & Wellness": Dumbbell,
  Entrepreneurship: Rocket,
};

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Client Success Stories & Testimonials | WebMakers" },
      {
        name: "description",
        content:
          "Discover how businesses, schools, healthcare providers, legal practices, e-commerce brands, and fitness studios build trusted digital experiences with WebMakers.",
      },
      {
        name: "keywords",
        content:
          "WebMakers testimonials, client success stories, enterprise web design portfolio, Kenya web development reviews, school website, hospital website, ecommerce website",
      },
      { property: "og:title", content: "Client Success Stories & Testimonials | WebMakers" },
      {
        property: "og:description",
        content:
          "Businesses grow better with the right digital partner. Explore WebMakers client stories across education, healthcare, legal, e-commerce, and fitness.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://webmakers.com/testimonials" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://webmakers.com/testimonials" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:ital,wght@0,600;0,700;0,800;1,600;1,700;1,800&display=swap",
      },
    ],
  }),
  component: TestimonialsPage,
});

function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setRevealed(true);
      return;
    }

    setRevealed(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed };
}

function RevealSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, revealed } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal-block transition-all duration-700 ease-out ${
        revealed ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function StarRatingPlaceholder({
  label,
  tone = "light",
}: {
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex items-center gap-0.5" aria-label="Five-star visual rating placeholder">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
        ))}
      </div>
      <span
        className={`text-xs font-semibold ${tone === "dark" ? "text-slate-300" : "text-slate-500"}`}
      >
        {label}
      </span>
    </div>
  );
}

function ClientPortrait({
  client,
  className = "",
  priority = false,
}: {
  client: ClientTestimonial;
  className?: string;
  priority?: boolean;
}) {
  if (!client.image) {
    return (
      <div
        role="img"
        aria-label={client.imageAlt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#07111f] text-white ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid-bg opacity-30"
        />
        <div className="relative flex flex-col items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border border-white/20 bg-white/8 text-lg font-extrabold tracking-tight text-white">
            {client.initials}
          </span>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/6 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-slate-300">
            <Dumbbell className="h-3 w-3 text-sky-300" aria-hidden="true" />
            Photo Pending
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={client.image}
        alt={client.imageAlt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

function TestimonialsPage() {
  const [faithEdu, faithLegal, drBen, lemuel, raphael, madamGrace, robin] = clientTestimonials;
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselId = useId();

  const currentSlide = clientTestimonials[activeSlide];

  function showPrevious() {
    setActiveSlide(
      (current) => (current - 1 + clientTestimonials.length) % clientTestimonials.length,
    );
  }

  function showNext() {
    setActiveSlide((current) => (current + 1) % clientTestimonials.length);
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-navy">
      <Header />
      <main>
        {/* 1. Enterprise Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-800 bg-[#07111f] text-white">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="animate-subtle-drift absolute -left-24 -top-24 h-96 w-96 rounded-full bg-royal/20 blur-3xl" />
            <div className="animate-subtle-drift absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-teal-500/12 blur-3xl" />
            <div className="absolute inset-0 grid-bg opacity-28" />
          </div>

          <div className="container-x relative py-16 sm:py-20 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
              <div className="animate-fade-up">
                <span className="inline-flex items-center gap-2 border border-white/18 bg-white/6 px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-sky-300">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  CLIENT SUCCESS STORIES
                </span>

                <h1
                  className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
                  style={{ color: "#ffffff" }}
                >
                  Businesses Grow Better With the Right Digital Partner.
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Don&apos;t just take our word for it. Discover what business owners,
                  entrepreneurs, educators, and professionals say about working with WebMakers to
                  build powerful digital experiences.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="/describe-your-idea"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-royal px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-600 sm:text-base"
                  >
                    Start Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/6 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/12 sm:text-base"
                  >
                    Explore Our Services
                  </a>
                </div>

                {/* Client Satisfaction Indicator */}
                <div className="mt-10 border border-white/12 bg-white/[0.04] p-4 sm:p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2.5">
                        {clientTestimonials.slice(0, 5).map((client) => (
                          <div
                            key={client.id}
                            className="h-9 w-9 overflow-hidden rounded-full border-2 border-[#07111f] bg-slate-800"
                          >
                            {client.image ? (
                              <img
                                src={client.image}
                                alt={client.name}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : null}
                          </div>
                        ))}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          7 Featured Client Stories · 6 Sectors
                        </p>
                        <p className="text-xs text-slate-400">
                          Education, Healthcare, Legal, E-Commerce &amp; Fitness
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                      <div className="flex items-center gap-1" aria-hidden="true">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="mt-1 text-[0.7rem] font-semibold text-slate-300">
                        Draft Showcase · Ratings Pending Confirmation
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Testimonial-Inspired Visual */}
              <aside
                aria-label="Featured client spotlight preview"
                className="relative border border-white/14 bg-[#0c1a30]/95 p-6 shadow-[0_32px_80px_-36px_rgba(0,0,0,0.85)] sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-sky-300">
                    Client Dossier · 0{activeSlide + 1} / 0{clientTestimonials.length}
                  </span>
                  <span className="rounded-sm border border-white/15 bg-white/8 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-slate-200">
                    {currentSlide.storyLabel}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <ClientPortrait
                    client={currentSlide}
                    priority
                    className="h-16 w-16 shrink-0 rounded-lg border border-white/20"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-lg font-extrabold text-white">
                      {currentSlide.name}
                    </p>
                    <p className="text-xs font-semibold text-sky-300">{currentSlide.industry}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{currentSlide.project}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <StarRatingPlaceholder label={currentSlide.ratingPlaceholder} tone="dark" />
                </div>

                <blockquote className="mt-5 border-l-2 border-royal pl-4 text-sm leading-relaxed text-slate-200">
                  &ldquo;{currentSlide.draftQuote}&rdquo;
                </blockquote>

                <p className="mt-4 text-[0.7rem] font-medium text-slate-400">
                  {currentSlide.draftStatusNote}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex gap-1.5">
                    {clientTestimonials.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Preview story from ${item.name} (${item.project})`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          activeSlide === idx
                            ? "w-6 bg-sky-400"
                            : "w-2 bg-white/25 hover:bg-white/45"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous client preview"
                      className="grid h-8 w-8 place-items-center rounded-md border border-white/15 bg-white/6 text-white transition hover:bg-white/15"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next client preview"
                      className="grid h-8 w-8 place-items-center rounded-md border border-white/15 bg-white/6 text-white transition hover:bg-white/15"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Transparency Notice */}
        <div className="border-b border-slate-200 bg-white">
          <div className="container-x flex flex-col gap-2 py-3.5 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">
              <strong className="font-bold text-navy">Editorial Note:</strong> Project summaries
              reflect delivered WebMakers engagements; quotation copy and five-star indicators below
              are editable drafts awaiting formal client confirmation.
            </p>
            <a
              href="#client-stories"
              className="shrink-0 font-bold text-royal transition hover:underline"
            >
              Browse all 7 stories ↓
            </a>
          </div>
        </div>

        {/* 2. Featured Client Spotlight (Client 1) */}
        <section id="client-stories" className="container-x py-14 sm:py-16 lg:py-20">
          <RevealSection>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                  Featured Case Story
                </span>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                  Enterprise builds across high-trust sectors
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Every website is architected around clarity, credibility, and measurable user
                outcomes for the organization it serves.
              </p>
            </div>

            <article className="group overflow-hidden border border-slate-200 bg-white shadow-soft transition hover:border-slate-300">
              <div className="grid lg:grid-cols-[0.84fr_1.16fr]">
                <ClientPortrait
                  client={faithEdu}
                  priority
                  className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]"
                />
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-blue-200 bg-blue-50 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-royal">
                        {faithEdu.storyLabel}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                        {faithEdu.industry}
                      </span>
                    </div>

                    <div className="mt-5">
                      <StarRatingPlaceholder label={faithEdu.ratingPlaceholder} />
                    </div>

                    <blockquote className="mt-5 text-lg font-semibold leading-relaxed text-navy sm:text-xl">
                      <Quote className="mb-2 h-6 w-6 text-royal/30" aria-hidden="true" />
                      &ldquo;{faithEdu.draftQuote}&rdquo;
                    </blockquote>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      <strong className="font-bold text-navy">Project Delivered:</strong>{" "}
                      {faithEdu.projectDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {faithEdu.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-2 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-extrabold text-navy">{faithEdu.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {faithEdu.roleOrTitle} · {faithEdu.project}
                      </p>
                    </div>
                    <p className="text-[0.7rem] font-semibold text-slate-400">
                      {faithEdu.draftStatusNote}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </RevealSection>

          {/* 3. Asymmetric Two-Column Executive Pair (Clients 2 & 3) */}
          <RevealSection className="mt-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Client 2: Legal Services (Dark Executive Card) */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-800 bg-[#07111f] p-6 text-white shadow-soft transition hover:-translate-y-0.5 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-white/15 bg-white/8 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-sky-300">
                      {faithLegal.storyLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {faithLegal.industry}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <ClientPortrait
                      client={faithLegal}
                      className="h-20 w-20 shrink-0 rounded-lg border border-white/20"
                    />
                    <div>
                      <h3
                        className="text-xl font-extrabold text-white"
                        style={{ color: "#ffffff" }}
                      >
                        {faithLegal.name}
                      </h3>
                      <p className="text-xs font-semibold text-sky-300">{faithLegal.roleOrTitle}</p>
                      <p className="mt-1 text-xs text-slate-400">{faithLegal.project}</p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <StarRatingPlaceholder label={faithLegal.ratingPlaceholder} tone="dark" />
                  </div>

                  <blockquote className="mt-5 border-l-2 border-sky-400 pl-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                    &ldquo;{faithLegal.draftQuote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-xs leading-relaxed text-slate-300">
                    <strong className="text-white">Scope:</strong> {faithLegal.projectDescription}
                  </p>
                  <p className="mt-2 text-[0.68rem] text-slate-400">{faithLegal.draftStatusNote}</p>
                </div>
              </article>

              {/* Client 3: Zion Hospital (Wide Editorial Light Card) */}
              <article className="group overflow-hidden border border-slate-200 bg-white shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 lg:col-span-7">
                <div className="grid h-full sm:grid-cols-[0.44fr_0.56fr]">
                  <ClientPortrait
                    client={drBen}
                    className="aspect-[4/4] sm:aspect-auto sm:h-full"
                  />
                  <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-sm border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-emerald-800">
                          {drBen.storyLabel}
                        </span>
                        <span className="text-xs font-bold text-slate-500">{drBen.industry}</span>
                      </div>

                      <h3 className="mt-5 text-2xl font-extrabold text-navy">{drBen.name}</h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-royal">
                        {drBen.project}
                      </p>

                      <div className="mt-4">
                        <StarRatingPlaceholder label={drBen.ratingPlaceholder} />
                      </div>

                      <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                        &ldquo;{drBen.draftQuote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <p className="text-xs leading-relaxed text-slate-600">
                        <strong className="font-bold text-navy">Scope:</strong>{" "}
                        {drBen.projectDescription}
                      </p>
                      <p className="mt-2 text-[0.68rem] text-slate-400">{drBen.draftStatusNote}</p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </RevealSection>

          {/* 4. Asymmetric Editorial Grid (Clients 4–7) */}
          <RevealSection className="mt-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Client 4: Lemuel — Enterprise E-Commerce */}
              <article className="group overflow-hidden border border-slate-200 bg-white shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 lg:col-span-7">
                <div className="grid h-full sm:grid-cols-[15rem_1fr]">
                  <ClientPortrait
                    client={lemuel}
                    className="aspect-[4/4] sm:aspect-auto sm:h-full"
                  />
                  <div className="flex flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-navy">
                          {lemuel.storyLabel}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {lemuel.industry}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-extrabold text-navy">{lemuel.name}</h3>
                      <p className="text-xs font-bold text-royal">{lemuel.project}</p>

                      <div className="mt-3">
                        <StarRatingPlaceholder label={lemuel.ratingPlaceholder} />
                      </div>

                      <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                        &ldquo;{lemuel.draftQuote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-xs leading-relaxed text-slate-600">
                        <strong className="font-bold text-navy">Project Summary:</strong>{" "}
                        {lemuel.projectDescription}
                      </p>
                      <p className="mt-2 text-[0.68rem] text-slate-400">{lemuel.draftStatusNote}</p>
                    </div>
                  </div>
                </div>
              </article>

              {/* Client 6: Madam Grace — School Website */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 sm:p-7 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-blue-200 bg-blue-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-royal">
                      {madamGrace.storyLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {madamGrace.industry}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-4">
                    <ClientPortrait
                      client={madamGrace}
                      className="h-20 w-20 shrink-0 rounded-lg border border-slate-200"
                    />
                    <div>
                      <h3 className="text-xl font-extrabold text-navy">{madamGrace.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {madamGrace.roleOrTitle}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-royal">{madamGrace.project}</p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <StarRatingPlaceholder label={madamGrace.ratingPlaceholder} />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{madamGrace.draftQuote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-bold text-navy">Project Summary:</strong>{" "}
                    {madamGrace.projectDescription}
                  </p>
                  <p className="mt-2 text-[0.68rem] text-slate-400">{madamGrace.draftStatusNote}</p>
                </div>
              </article>

              {/* Client 5: Raphael — Gym Website */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 sm:p-7 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-navy">
                      {raphael.storyLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{raphael.industry}</span>
                  </div>

                  <div className="mt-5 flex items-center gap-4">
                    <ClientPortrait
                      client={raphael}
                      className="h-20 w-20 shrink-0 rounded-lg border border-slate-200"
                    />
                    <div>
                      <h3 className="text-xl font-extrabold text-navy">{raphael.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">{raphael.roleOrTitle}</p>
                      <p className="mt-0.5 text-xs font-bold text-royal">{raphael.project}</p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <StarRatingPlaceholder label={raphael.ratingPlaceholder} />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    &ldquo;{raphael.draftQuote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-bold text-navy">Project Summary:</strong>{" "}
                    {raphael.projectDescription}
                  </p>
                  <p className="mt-2 text-[0.68rem] text-slate-400">{raphael.draftStatusNote}</p>
                </div>
              </article>

              {/* Client 7: Robin — Gym & Fitness Website (Avatar Placeholder) */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 sm:p-7 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-navy">
                      {robin.storyLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{robin.industry}</span>
                  </div>

                  <div className="mt-5 flex items-center gap-4">
                    <ClientPortrait
                      client={robin}
                      className="h-20 w-20 shrink-0 rounded-lg border border-slate-200"
                    />
                    <div>
                      <h3 className="text-xl font-extrabold text-navy">{robin.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">{robin.roleOrTitle}</p>
                      <p className="mt-0.5 text-xs font-bold text-royal">{robin.project}</p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <StarRatingPlaceholder label={robin.ratingPlaceholder} />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    &ldquo;{robin.draftQuote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-bold text-navy">Project Summary:</strong>{" "}
                    {robin.projectDescription}
                  </p>
                  <p className="mt-2 text-[0.68rem] text-slate-400">{robin.draftStatusNote}</p>
                </div>
              </article>
            </div>
          </RevealSection>

          {/* 5. Horizontal Interactive Spotlight Carousel */}
          <RevealSection className="mt-14">
            <div
              aria-roledescription="carousel"
              aria-label="Client stories spotlight carousel"
              className="overflow-hidden border border-slate-200 bg-white shadow-soft"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50/70 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
                <div>
                  <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-royal">
                    Interactive Spotlight
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-navy">
                    Explore every project deliverable
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-controls={carouselId}
                    aria-label="Previous spotlight story"
                    onClick={showPrevious}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-navy transition hover:border-royal hover:text-royal"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <span className="min-w-[3.5rem] text-center text-xs font-bold tabular-nums text-slate-600">
                    {activeSlide + 1} / {clientTestimonials.length}
                  </span>
                  <button
                    type="button"
                    aria-controls={carouselId}
                    aria-label="Next spotlight story"
                    onClick={showNext}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-navy transition hover:border-royal hover:text-royal"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div id={carouselId} className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
                  style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
                >
                  {clientTestimonials.map((item) => (
                    <div key={item.id} className="w-full shrink-0 p-6 sm:p-8 lg:p-10">
                      <div className="grid gap-6 lg:grid-cols-[15rem_1fr] lg:items-center">
                        <ClientPortrait
                          client={item}
                          className="aspect-[4/4] w-full max-w-[15rem] rounded-lg border border-slate-200"
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="rounded-sm border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-royal">
                              {item.storyLabel}
                            </span>
                            <span className="text-xs font-bold text-slate-500">
                              {item.industry}
                            </span>
                          </div>
                          <h3 className="mt-3 text-2xl font-extrabold text-navy">
                            {item.name} — {item.project}
                          </h3>
                          <div className="mt-3">
                            <StarRatingPlaceholder label={item.ratingPlaceholder} />
                          </div>
                          <blockquote className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
                            &ldquo;{item.draftQuote}&rdquo;
                          </blockquote>
                          <p className="mt-3 max-w-3xl text-sm text-slate-600">
                            {item.projectDescription}
                          </p>
                          <p className="mt-3 text-[0.7rem] text-slate-400">
                            {item.draftStatusNote}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-slate-50/40 px-6 py-3.5 sm:px-8">
                {clientTestimonials.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-bold transition ${
                      activeSlide === idx
                        ? "border-navy bg-navy text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy"
                    }`}
                  >
                    {item.name} · {item.industry.split(" & ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </RevealSection>
        </section>

        {/* 6. Trust-Building Section */}
        <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
          <div className="container-x">
            <RevealSection>
              <div className="max-w-3xl">
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                  Cross-Industry Capability
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                  Different Industries. One Commitment to Excellence.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  From ambitious startups to established institutions, WebMakers delivers digital
                  solutions designed around real business needs.
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {trustIndustries.map((sector) => {
                  const Icon = industryIconMap[sector.name];
                  return (
                    <article
                      key={sector.name}
                      className="border border-slate-200 bg-[#f8fafc] p-6 transition hover:-translate-y-0.5 hover:border-royal/40 hover:bg-white hover:shadow-soft"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-lg border border-blue-200 bg-blue-50 text-royal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-extrabold text-navy">{sector.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {sector.summary}
                      </p>
                    </article>
                  );
                })}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* 7. Conversion CTA Section */}
        <section className="container-x py-16 sm:py-20">
          <RevealSection>
            <div className="relative overflow-hidden border border-slate-800 bg-[#07111f] p-8 text-white shadow-[0_32px_80px_-38px_rgba(7,17,31,0.75)] sm:p-12 lg:p-14">
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-royal/22 blur-3xl" />
                <div className="absolute -bottom-16 left-8 h-72 w-72 rounded-full bg-teal-500/14 blur-3xl" />
                <div className="absolute inset-0 grid-bg opacity-25" />
              </div>

              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-300">
                    Start With Confidence
                  </span>
                  <h2
                    className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                    style={{ color: "#ffffff" }}
                  >
                    Your Business Could Be Our Next Success Story.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                    Join businesses and professionals building stronger digital experiences with
                    WebMakers. Let&apos;s turn your vision into a powerful online presence.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href="/describe-your-idea"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-extrabold text-[#07111f] shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-50 sm:text-base"
                  >
                    Build My Website{" "}
                    <ArrowRight className="h-4 w-4 text-royal" aria-hidden="true" />
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/8 px-6 py-3 text-sm font-bold text-white transition hover:border-white/45 hover:bg-white/15"
                  >
                    Explore Our Services
                  </a>
                  <a
                    href="/contact"
                    className="text-center text-xs font-semibold text-slate-300 transition hover:text-white hover:underline"
                  >
                    Or contact our team directly →
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </section>
      </main>
      <Footer />
    </div>
  );
}
