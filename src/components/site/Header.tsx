import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Boxes,
  ChevronRight,
  Home,
  LayoutGrid,
  Lightbulb,
  Menu,
  MessageSquare,
  PackageCheck,
  Phone,
  Puzzle,
  Quote,
  Workflow,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { TechMarquee } from "./TechMarquee";

const SHOW_TECH_MARQUEE = false;

const links: Array<{ href: string; label: string; icon: LucideIcon }> = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#categories", label: "Categories", icon: LayoutGrid },
  { href: "/services", label: "Services", icon: Boxes },
  { href: "/#packages", label: "Packages", icon: PackageCheck },
  { href: "/#addons", label: "Add-ons", icon: Puzzle },
  { href: "/#process", label: "Process", icon: Workflow },
  { href: "/testimonials", label: "Testimonials", icon: Quote },
  { href: "/describe-your-idea", label: "Describe Your Idea", icon: Lightbulb },
  { href: "/contact", label: "Contact", icon: MessageSquare },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between">
          <a href="/#top" aria-label="WebMakers home">
            <Logo festive />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-3 md:flex lg:gap-5 xl:gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-navy"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="/describe-your-idea" className="btn-primary text-sm">
              Describe Idea
            </a>
          </div>

          {/* Right-Sided Mobile Menu Drawer */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200/80 bg-white/90 text-navy shadow-2xs transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal/40 md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="flex w-[min(80vw,19.5rem)] flex-col justify-between border-l border-slate-200/90 bg-white p-0 shadow-2xl md:hidden"
            >
              <div className="overflow-y-auto">
                <SheetHeader className="border-b border-slate-100 px-5 py-4 text-left">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Browse WebMakers sections and start your project
                  </SheetDescription>
                  <a href="/#top" onClick={() => setOpen(false)} aria-label="WebMakers home">
                    <Logo festive />
                  </a>
                </SheetHeader>

                <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-3 py-3">
                  {links.map((l) => {
                    const Icon = l.icon;
                    return (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50 hover:text-royal active:bg-slate-100"
                      >
                        <span className="flex items-center gap-3">
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-slate-200/70 bg-slate-50 text-royal transition-colors group-hover:border-royal group-hover:bg-royal group-hover:text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span>{l.label}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-royal" />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-2.5 border-t border-slate-100 bg-slate-50/80 p-4">
                <a
                  href="/describe-your-idea"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full py-2.5 text-sm"
                >
                  Describe Idea <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:0791260817"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-navy transition hover:border-royal/40 hover:text-royal"
                >
                  <Phone className="h-3.5 w-3.5 text-royal" />
                  Call 0791 260 817
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      {SHOW_TECH_MARQUEE ? <TechMarquee /> : null}
    </>
  );
}
