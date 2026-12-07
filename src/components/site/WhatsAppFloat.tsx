import { ArrowUpRight, Check, PhoneCall, Send, X } from "lucide-react";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";

const WHATSAPP_NUMBER = "254791260817";
const CALL_NUMBER = "0791260817";
const CALL_DISPLAY = "0791 260 817";

const QUICK_TOPICS = [
  {
    label: "Business Website",
    message:
      "Hi WebMakers, I'd like to build a professional website for my business. Could we discuss the best package?",
  },
  {
    label: "E-Commerce & M-Pesa",
    message: "Hi WebMakers, I'm interested in an online store with M-Pesa and payment integration.",
  },
  {
    label: "Packages & Pricing",
    message: "Hi WebMakers, I'd like guidance on your website packages, pricing, and timelines.",
  },
  {
    label: "Custom Software / AI",
    message:
      "Hi WebMakers, I'd like to discuss a custom business system, dashboard, or AI automation project.",
  },
] as const;

const DEFAULT_MESSAGE = QUICK_TOPICS[0].message;

function buildWhatsAppUrl(text: string) {
  const cleanText = text.trim() || DEFAULT_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleanText)}`;
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.66-.61-2.92-1.26-4.83-4.2-4.98-4.39-.14-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.45.29.15.46.12.63-.07.17-.2.73-.85.93-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>(QUICK_TOPICS[0].label);
  const [customMessage, setCustomMessage] = useState<string>(DEFAULT_MESSAGE);

  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  function handleSelectTopic(topic: (typeof QUICK_TOPICS)[number]) {
    setSelectedTopic(topic.label);
    setCustomMessage(topic.message);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(buildWhatsAppUrl(customMessage), "_blank", "noopener,noreferrer");
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6"
    >
      {isOpen ? (
        <section
          id={panelId}
          role="dialog"
          aria-label="Chat with WebMakers on WhatsApp"
          className="w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-18px_rgba(15,23,42,0.32)] animate-in fade-in slide-in-from-bottom-3 duration-200 sm:w-[23.5rem]"
        >
          {/* Header */}
          <div className="relative overflow-hidden bg-[#07111f] px-4 py-3.5 text-white">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-500/15 blur-2xl" />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-500/15 text-[#25D366]">
                  <WhatsAppIcon className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#07111f] bg-emerald-400" />
                </span>
                <div>
                  <p className="text-sm font-bold tracking-tight text-white">WebMakers Concierge</p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Online · Typically replies in minutes
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close WhatsApp widget"
                onClick={() => setIsOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="bg-slate-50/80 p-4">
            <div className="rounded-2xl rounded-tl-sm border border-slate-200/80 bg-white p-3.5 shadow-2xs">
              <p className="text-[0.68rem] font-bold uppercase tracking-wider text-slate-400">
                Project Team
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-[0.8125rem]">
                Hello! Select what you need below or customize your message to chat directly with
                our team on WhatsApp.
              </p>
            </div>

            {/* Quick topic pills */}
            <div className="mt-3.5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-slate-500">
                Quick topics
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => {
                  const active = selectedTopic === topic.label;
                  return (
                    <button
                      key={topic.label}
                      type="button"
                      onClick={() => handleSelectTopic(topic)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "border-navy bg-navy text-white shadow-2xs"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100/70"
                      }`}
                    >
                      {active ? <Check className="h-3 w-3 text-emerald-400" /> : null}
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editable message & CTA */}
            <form onSubmit={handleSubmit} className="mt-3.5 space-y-2.5">
              <div>
                <label htmlFor={`${panelId}-message`} className="sr-only">
                  Your message
                </label>
                <textarea
                  id={`${panelId}-message`}
                  rows={2}
                  value={customMessage}
                  onChange={(event) => {
                    setCustomMessage(event.target.value);
                    setSelectedTopic("");
                  }}
                  placeholder="Write a brief message..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs leading-relaxed text-slate-800 shadow-2xs transition placeholder:text-slate-400 focus:border-slate-400 focus:outline-none sm:text-[0.8125rem]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16a34a] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#15803d] sm:text-sm"
              >
                <Send className="h-3.5 w-3.5" />
                Continue to WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </button>
            </form>

            <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-[0.68rem] text-slate-500">
              <span>Prefer a direct phone call?</span>
              <a
                href={`tel:${CALL_NUMBER}`}
                className="inline-flex items-center gap-1 font-bold text-royal hover:underline"
              >
                <PhoneCall className="h-3 w-3" />
                Call {CALL_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {/* Floating Quick-Contact Rail */}
      <div className="flex flex-col items-end gap-2.5">
        {!isOpen ? (
          <a
            href={`tel:${CALL_NUMBER}`}
            aria-label={`Call WebMakers now at ${CALL_NUMBER}`}
            className="group inline-flex min-w-[9.5rem] items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/95 p-1.5 pr-4 text-left text-[#07111f] shadow-[0_12px_30px_-10px_rgba(15,23,42,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-royal/40 hover:shadow-[0_18px_38px_-10px_rgba(29,78,216,0.35)]"
          >
            <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1d4ed8] text-white transition-transform duration-200 group-hover:scale-105">
              <PhoneCall className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-extrabold tracking-tight text-[#07111f]">
                Call Now
              </span>
              <span className="block text-[0.65rem] font-semibold text-slate-500">
                {CALL_DISPLAY}
              </span>
            </span>
          </a>
        ) : null}

        <button
          ref={triggerRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          aria-label={isOpen ? "Close WhatsApp chat" : "Chat with WebMakers on WhatsApp"}
          onClick={() => setIsOpen((current) => !current)}
          className={`group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#07111f] p-1.5 pr-4 text-left text-white shadow-[0_14px_34px_-10px_rgba(7,17,31,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(7,17,31,0.72)] ${
            isOpen ? "" : "min-w-[9.5rem]"
          }`}
        >
          <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#16a34a] text-white transition-transform duration-200 group-hover:scale-105">
            {isOpen ? <X className="h-4 w-4" /> : <WhatsAppIcon className="h-5 w-5" />}
            {!isOpen ? (
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#07111f] bg-emerald-300" />
            ) : null}
          </span>
          {isOpen ? (
            <span className="text-xs font-semibold tracking-tight text-white/95">Close</span>
          ) : (
            <span className="leading-tight">
              <span className="block text-xs font-extrabold tracking-tight text-white">
                WhatsApp
              </span>
              <span className="block text-[0.65rem] font-medium text-slate-300">Chat with us</span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
