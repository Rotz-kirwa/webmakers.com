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

function StarRating({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-0.5" aria-label="Five out of five stars">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
        ))}
      </div>
      <span className="text-xs font-semibold text-slate-500">{label}</span>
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
        className={`relative flex flex-col items-center justify-center overflow-hidden border border-slate-200 bg-slate-100 text-slate-800 ${className}`}
      >
        <span className="grid h-14 w-14 place-items-center rounded-full border border-slate-300 bg-white text-base font-extrabold tracking-tight text-slate-900 shadow-2xs">
          {client.initials}
        </span>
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
        className={`h-full w-full object-cover ${
          client.imageOrientation === "landscape" ? "object-center" : "object-top"
        } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
      />
    </div>
  );
}

function TestimonialsPage() {
  const [educationOnlineGroup, faithLegal, drBen, lemuel, raphael, madamGrace, elvis] =
    clientTestimonials;
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselId = useId();

  function showPrevious() {
    setActiveSlide(
      (current) => (current - 1 + clientTestimonials.length) % clientTestimonials.length,
    );
  }

  function showNext() {
    setActiveSlide((current) => (current + 1) % clientTestimonials.length);
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-950">
      <Header />
      <main>
        {/* 1. Brief, Clean Light Editorial Hero */}
        <section className="border-b border-slate-200 bg-white">
          <div className="container-x py-10 sm:py-12 lg:py-14">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl animate-fade-up">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-500">
                  CLIENT SUCCESS STORIES
                </p>

                <h1 className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem]">
                  Businesses Grow Better With the Right Digital Partner.
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Discover what business owners, entrepreneurs, educators, and professionals say
                  about working with WebMakers to build powerful digital experiences.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="/describe-your-idea"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                  >
                    Start Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50"
                  >
                    Explore Our Services
                  </a>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="flex -space-x-2">
                    {clientTestimonials.slice(0, 5).map((client) => (
                      <div
                        key={client.id}
                        className="h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-2xs"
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
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                    <Star
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>5.0 across 7 client stories</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Featured Client Spotlight (Client 1) */}
        <section id="client-stories" className="container-x py-12 sm:py-16">
          <RevealSection>
            <article className="group overflow-hidden border border-slate-200 bg-white shadow-soft transition hover:border-slate-300">
              <div className="grid lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
                <ClientPortrait
                  client={educationOnlineGroup}
                  priority
                  className="aspect-[3/2] w-full"
                />
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-slate-800">
                        {educationOnlineGroup.storyLabel}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                        {educationOnlineGroup.industry}
                      </span>
                    </div>

                    <div className="mt-5">
                      <StarRating label={educationOnlineGroup.ratingLabel} />
                    </div>

                    <blockquote className="mt-5 text-lg font-semibold leading-relaxed text-slate-900 sm:text-xl">
                      <Quote className="mb-2 h-6 w-6 text-slate-300" aria-hidden="true" />
                      &ldquo;{educationOnlineGroup.quote}&rdquo;
                    </blockquote>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      <strong className="font-bold text-slate-900">Project Delivered:</strong>{" "}
                      {educationOnlineGroup.projectDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {educationOnlineGroup.highlights.map((item) => (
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
                      <h2 className="text-lg font-extrabold text-slate-950">
                        {educationOnlineGroup.name}
                      </h2>
                      <p className="text-xs font-semibold text-slate-500">
                        {educationOnlineGroup.roleOrTitle} · {educationOnlineGroup.project}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-emerald-700">
                      {educationOnlineGroup.verificationLabel}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </RevealSection>

          {/* 3. Asymmetric Two-Column Executive Pair (Clients 2 & 3) */}
          <RevealSection className="mt-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Client 2: Legal Services */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-slate-800">
                      {faithLegal.storyLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {faithLegal.industry}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <ClientPortrait
                      client={faithLegal}
                      className="h-20 w-20 shrink-0 rounded-lg border border-slate-200"
                    />
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-950">{faithLegal.name}</h3>
                      <p className="text-xs font-semibold text-slate-600">
                        {faithLegal.roleOrTitle}
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {faithLegal.project}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <StarRating label={faithLegal.ratingLabel} />
                  </div>

                  <blockquote className="mt-5 border-l-2 border-slate-300 pl-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    &ldquo;{faithLegal.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-bold text-slate-900">Scope:</strong>{" "}
                    {faithLegal.projectDescription}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-700">
                    {faithLegal.verificationLabel}
                  </p>
                </div>
              </article>

              {/* Client 3: Zion Hospital */}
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

                      <h3 className="mt-5 text-2xl font-extrabold text-slate-950">{drBen.name}</h3>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                        {drBen.project}
                      </p>

                      <div className="mt-4">
                        <StarRating label={drBen.ratingLabel} />
                      </div>

                      <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                        &ldquo;{drBen.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <p className="text-xs leading-relaxed text-slate-600">
                        <strong className="font-bold text-slate-900">Scope:</strong>{" "}
                        {drBen.projectDescription}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-emerald-700">
                        {drBen.verificationLabel}
                      </p>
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
                        <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-slate-800">
                          {lemuel.storyLabel}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {lemuel.industry}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-extrabold text-slate-950">{lemuel.name}</h3>
                      <p className="text-xs font-bold text-slate-600">{lemuel.project}</p>

                      <div className="mt-3">
                        <StarRating label={lemuel.ratingLabel} />
                      </div>

                      <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                        &ldquo;{lemuel.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-xs leading-relaxed text-slate-600">
                        <strong className="font-bold text-slate-900">Project Summary:</strong>{" "}
                        {lemuel.projectDescription}
                      </p>
                      <p className="mt-2 text-xs font-semibold text-emerald-700">
                        {lemuel.verificationLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </article>

              {/* Client 6: Madam Grace — School Website */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 sm:p-7 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-slate-800">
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
                      <h3 className="text-xl font-extrabold text-slate-950">{madamGrace.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {madamGrace.roleOrTitle}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-slate-700">
                        {madamGrace.project}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <StarRating label={madamGrace.ratingLabel} />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{madamGrace.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-bold text-slate-900">Project Summary:</strong>{" "}
                    {madamGrace.projectDescription}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-700">
                    {madamGrace.verificationLabel}
                  </p>
                </div>
              </article>

              {/* Client 5: Raphael — Gym Website */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 sm:p-7 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-slate-800">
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
                      <h3 className="text-xl font-extrabold text-slate-950">{raphael.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">{raphael.roleOrTitle}</p>
                      <p className="mt-0.5 text-xs font-bold text-slate-700">{raphael.project}</p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <StarRating label={raphael.ratingLabel} />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    &ldquo;{raphael.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-bold text-slate-900">Project Summary:</strong>{" "}
                    {raphael.projectDescription}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-700">
                    {raphael.verificationLabel}
                  </p>
                </div>
              </article>

              {/* Client 7: Elvis — Auto Service & Booking Website */}
              <article className="group flex flex-col justify-between overflow-hidden border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300 sm:p-7 lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-slate-800">
                      {elvis.storyLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{elvis.industry}</span>
                  </div>

                  <div className="mt-5 flex items-center gap-4">
                    <ClientPortrait
                      client={elvis}
                      className="h-20 w-20 shrink-0 rounded-lg border border-slate-200"
                    />
                    <div>
                      <h3 className="text-xl font-extrabold text-slate-950">{elvis.name}</h3>
                      <p className="text-xs font-semibold text-slate-500">{elvis.roleOrTitle}</p>
                      <p className="mt-0.5 text-xs font-bold text-slate-700">{elvis.project}</p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <StarRating label={elvis.ratingLabel} />
                  </div>

                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                    &ldquo;{elvis.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-bold text-slate-900">Project Summary:</strong>{" "}
                    {elvis.projectDescription}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-emerald-700">
                    {elvis.verificationLabel}
                  </p>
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
                  <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">
                    Interactive Spotlight
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold text-slate-950">
                    Explore every project deliverable
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-controls={carouselId}
                    aria-label="Previous spotlight story"
                    onClick={showPrevious}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-900 transition hover:border-slate-900"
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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-900 transition hover:border-slate-900"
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
                      <div className="grid gap-6 lg:grid-cols-[18rem_1fr] lg:items-center">
                        <ClientPortrait
                          client={item}
                          className={`${
                            item.imageOrientation === "landscape"
                              ? "aspect-[3/2] max-w-[18rem]"
                              : "aspect-[4/4] max-w-[15rem]"
                          } w-full rounded-lg border border-slate-200`}
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-slate-800">
                              {item.storyLabel}
                            </span>
                            <span className="text-xs font-bold text-slate-500">
                              {item.industry}
                            </span>
                          </div>
                          <h3 className="mt-3 text-2xl font-extrabold text-slate-950">
                            {item.name} — {item.project}
                          </h3>
                          <div className="mt-3">
                            <StarRating label={item.ratingLabel} />
                          </div>
                          <blockquote className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
                            &ldquo;{item.quote}&rdquo;
                          </blockquote>
                          <p className="mt-3 max-w-3xl text-sm text-slate-600">
                            {item.projectDescription}
                          </p>
                          <p className="mt-3 text-xs font-semibold text-emerald-700">
                            {item.verificationLabel}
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
                        ? "border-slate-950 bg-slate-950 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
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
                <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
                  Cross-Industry Capability
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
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
                      className="border border-slate-200 bg-[#f8fafc] p-6 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-soft"
                    >
                      <span className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 bg-white text-slate-900 shadow-2xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-extrabold text-slate-950">{sector.name}</h3>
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
            <div className="border border-slate-200 bg-white p-8 shadow-soft sm:p-12 lg:p-14">
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
                    Start With Confidence
                  </span>
                  <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                    Your Business Could Be Our Next Success Story.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                    Join businesses and professionals building stronger digital experiences with
                    WebMakers. Let&apos;s turn your vision into a powerful online presence.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href="/describe-your-idea"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 sm:text-base"
                  >
                    Build My Website <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    Explore Our Services
                  </a>
                  <a
                    href="/contact"
                    className="text-center text-xs font-semibold text-slate-600 transition hover:text-slate-950 hover:underline"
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
