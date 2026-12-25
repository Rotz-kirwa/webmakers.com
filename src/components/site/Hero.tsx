import { ArrowRight, Star } from "lucide-react";
import santaHeroImg from "@/assets/santa-hero.jpg";
import { ChristmasLights, HeroSnowfall, SantaHat } from "./ChristmasDecor";

const industryProfiles = [
  {
    name: "Hotels & Hospitality",
    src: "https://i.pinimg.com/1200x/aa/44/46/aa4446a717686d7e3aff9b08e9cc13e5.jpg",
  },
  {
    name: "Tourism & Travel",
    src: "https://i.pinimg.com/1200x/20/e8/a8/20e8a87e596d07d3ce8677ffce503e29.jpg",
  },
  {
    name: "E-commerce Stores",
    src: "https://i.pinimg.com/736x/ff/0d/e2/ff0de26c8e4c56481730c912ad4fb5d5.jpg",
  },
  {
    name: "Schools & Education",
    src: "https://i.pinimg.com/736x/d1/ed/ee/d1edee28a71e310529d23886e973d4f2.jpg",
  },
] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#07111f] text-white">
      {/* Ambient festive + brand background lighting */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-royal/20 blur-3xl" />
        <div className="absolute -right-16 -top-16 h-80 w-80 rounded-full bg-red-600/18 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-emerald-500/14 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      {/* Twinkling fairy lights along the top edge beneath the header */}
      <ChristmasLights />

      {/* Continuous snowfall spanning the entire hero section */}
      <HeroSnowfall />

      <div className="container-x relative z-10 pb-12 pt-14 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8">
          <div className="max-w-4xl animate-fade-up">
            <span className="relative inline-flex items-center gap-2 border border-red-400/35 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white shadow-soft backdrop-blur">
              <SantaHat className="absolute -left-3.5 -top-4 h-7 w-8 -rotate-[18deg]" />
              <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
              Merry Christmas • Premium Digital Experiences
            </span>
            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Turn Your Business Into a{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-teal-300 bg-clip-text text-transparent">
                Powerful Digital Experience.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Your customers are online. Your business should be too. We design and develop
              high-performance websites and digital solutions that build credibility, attract
              customers, streamline operations, and turn opportunities into measurable business
              growth.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#categories"
                className="btn-gold relative h-full px-2.5 py-3 text-center text-xs leading-snug sm:h-auto sm:px-[1.4rem] sm:py-[0.85rem] sm:text-base"
              >
                <SantaHat className="absolute -right-2.5 -top-3.5 h-6 w-7 rotate-[18deg]" />
                <span>Get a Website That Works 24/7</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </a>
              <a
                href="/contact"
                className="btn-primary h-full px-2.5 py-3 text-center text-xs leading-snug sm:h-auto sm:px-[1.4rem] sm:py-[0.85rem] sm:text-base"
              >
                <span>Book consultation with us now</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
              </a>
              <a
                href="#categories"
                className="col-span-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#eab308] bg-[#facc15] px-5 py-3 text-sm font-extrabold text-[#07111f] shadow-soft transition hover:-translate-y-0.5 hover:border-[#ca8a04] hover:bg-[#eab308] sm:w-auto sm:px-[1.4rem] sm:py-[0.85rem] sm:text-base"
              >
                Explore Business Solutions <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/76">
              <div className="flex items-center gap-2.5">
                <div className="relative flex -space-x-2.5">
                  {industryProfiles.map((industry, index) => (
                    <div
                      key={industry.name}
                      title={industry.name}
                      className="relative h-9 w-9 rounded-full border-2 border-white/95 bg-slate-900 shadow-sm transition-transform duration-200 hover:z-10 hover:scale-110"
                    >
                      {index === 0 ? (
                        <SantaHat className="absolute -left-1.5 -top-3 z-20 h-4 w-5 -rotate-[18deg]" />
                      ) : null}
                      <img
                        src={industry.src}
                        alt={industry.name}
                        className="h-full w-full rounded-full object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
                <span>
                  <b className="text-white">200+</b> businesses online
                </span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-amber-400" />
                ))}
                <span className="ml-1">
                  <b className="text-white">4.9/5</b> client rating
                </span>
              </div>
            </div>
          </div>

          {/* Santa Claus festive centerpiece */}
          <div className="relative mx-auto flex w-full max-w-xs flex-col items-center justify-center sm:max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-red-500/20 via-amber-400/12 to-emerald-400/18 blur-3xl"
            />
            <div className="animate-float relative w-full">
              <img
                src={santaHeroImg}
                alt="Cheerful Santa Claus waving and holding a gift box for the holiday season"
                loading="eager"
                className="relative z-10 aspect-square w-full object-cover [mask-image:radial-gradient(ellipse_at_center,black_54%,transparent_98%)]"
              />
            </div>
            <div className="relative z-10 -mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold text-white shadow-soft backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Season&apos;s Greetings from WebMakers
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
