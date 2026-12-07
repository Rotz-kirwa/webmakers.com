import { Clock3, EyeOff, Globe2, MessageCircle, ShieldCheck } from "lucide-react";

const visibilityThemes = [
  {
    icon: Clock3,
    label: "24/7 online presence",
    text: "Your website keeps explaining, selling, and collecting inquiries even after business hours.",
    color: "#0d9488",
    deep: "#042f2e",
  },
  {
    icon: EyeOff,
    label: "Do not stay invisible",
    text: "Customers search online first. If they cannot find you, they move to a business they can trust.",
    color: "#1d4ed8",
    deep: "#071b49",
  },
  {
    icon: ShieldCheck,
    label: "Instant credibility",
    text: "A polished website makes your brand feel established before the first call or WhatsApp message.",
    color: "#0d9488",
    deep: "#042f2e",
  },
  {
    icon: MessageCircle,
    label: "More actions",
    text: "Turn visitors into bookings, orders, reservations, applications, quote requests, and leads.",
    color: "#1d4ed8",
    deep: "#071b49",
  },
];

export function VisibilityHighlights() {
  return (
    <section className="relative overflow-hidden bg-[#07111f] py-16 text-white lg:py-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-royal/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-teal-500/14 blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-25" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {visibilityThemes.map((theme) => (
            <div
              key={theme.label}
              className="relative overflow-hidden border-2 p-5 shadow-soft backdrop-blur-md transition duration-300 hover:-translate-y-1"
              style={{
                borderColor: theme.color,
                background: `linear-gradient(135deg, ${theme.deep}, color-mix(in oklab, ${theme.color} 42%, #07111f) 52%, #07111f)`,
                boxShadow: `0 24px 70px -34px ${theme.color}`,
              }}
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 opacity-55 blur-3xl"
                style={{ background: theme.color }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1"
                style={{ background: theme.color }}
              />
              <div className="relative flex items-center gap-3">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center text-white shadow-soft"
                  style={{
                    background: theme.color,
                    boxShadow: `0 14px 35px -14px ${theme.color}`,
                  }}
                >
                  <theme.icon className="h-4 w-4" />
                </span>
                <h2 className="text-base font-bold leading-snug text-white">{theme.label}</h2>
              </div>
              <p className="relative mt-4 text-sm font-medium leading-relaxed text-white/86">
                {theme.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="border border-white/14 bg-white/[0.08] p-5 shadow-soft backdrop-blur-md">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-300">
                  Built for real business goals
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
                  Restaurants get orders. Hotels get reservations. Clinics get appointments. Stores
                  get sales. Service businesses get quote requests. Your website should do more than
                  look nice.
                </p>
              </div>
              <a href="#categories" className="btn-primary shrink-0">
                Match My Industry
              </a>
            </div>
          </div>
          <div className="border border-white/14 bg-white/[0.08] p-5 shadow-soft backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#0d9488] text-white">
                <Globe2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-black uppercase tracking-[0.14em] text-white">
                  Open on phones, Google, and WhatsApp
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  Fast, mobile-first pages that make action easy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

