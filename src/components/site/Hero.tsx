import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#07111f] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-royal/20 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-teal-500/12 blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      <div className="container-x relative pb-16 pt-12 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
        <div className="max-w-4xl animate-fade-up">
          <span className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white shadow-soft backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-current text-teal-400" /> Premium Digital Experiences
            for Ambitious Businesses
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
              href="/describe-your-idea"
              className="btn-gold h-full px-2.5 py-3 text-center text-xs leading-snug sm:h-auto sm:px-[1.4rem] sm:py-[0.85rem] sm:text-base"
            >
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
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["#0d9488", "#1d4ed8", "#0d9488", "#1d4ed8"].map((c, index) => (
                  <div
                    key={`${c}-${index}`}
                    className="h-8 w-8 rounded-full border-2 border-white/90"
                    style={{ background: c }}
                  />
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
      </div>
    </section>
  );
}
