import { type ReactNode, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BellRing,
  Bot,
  Boxes,
  Building2,
  Calculator,
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  Crown,
  Database,
  Gamepad2,
  GraduationCap,
  Headphones,
  Home,
  Landmark,
  LayoutDashboard,
  LineChart,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  PackageCheck,
  Plane,
  Receipt,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Upload,
  UserRound,
  Users,
  Wallet,
  Workflow,
} from "lucide-react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { adminApi } from "@/admin/api";

const projectTypes = [
  {
    name: "E-commerce",
    desc: "Products, checkout, payments, inventory, and orders.",
    icon: ShoppingBag,
    gradient: "linear-gradient(135deg,#0f766e,#14b8a6)",
  },
  {
    name: "Real Estate",
    desc: "Property listings, lead forms, maps, and agent trust.",
    icon: Home,
    gradient: "linear-gradient(135deg,#1d4ed8,#06b6d4)",
  },
  {
    name: "Tours & Travel",
    desc: "Packages, destinations, inquiry flows, and booking prompts.",
    icon: Plane,
    gradient: "linear-gradient(135deg,#0891b2,#2563eb)",
  },
  {
    name: "School",
    desc: "Admissions, programs, announcements, and parent confidence.",
    icon: GraduationCap,
    gradient: "linear-gradient(135deg,#7c3aed,#2563eb)",
  },
  {
    name: "Restaurant",
    desc: "Menus, orders, reservations, galleries, and local search.",
    icon: Store,
    gradient: "linear-gradient(135deg,#ef3525,#1d4ed8)",
  },
  {
    name: "Logistics",
    desc: "Routes, parcels, booking forms, tracking, and service pages.",
    icon: Truck,
    gradient: "linear-gradient(135deg,#334155,#0f766e)",
  },
  {
    name: "Finance",
    desc: "Loan applications, calculators, trust pages, and support.",
    icon: Landmark,
    gradient: "linear-gradient(135deg,#1d4ed8,#ef3525)",
  },
  {
    name: "Portfolio",
    desc: "Personal brand, work, case studies, and opportunity capture.",
    icon: UserRound,
    gradient: "linear-gradient(135deg,#ef3525,#1d4ed8)",
  },
  {
    name: "SaaS Platform",
    desc: "Landing pages, dashboards, subscriptions, and accounts.",
    icon: Rocket,
    gradient: "linear-gradient(135deg,#1d4ed8,#4f46e5)",
  },
  {
    name: "Aviator / Crash Games",
    desc: "Real-time game UI, wallets, admin controls, rounds, and player dashboards.",
    icon: Gamepad2,
    gradient: "linear-gradient(135deg,#ef3525,#7c2d12)",
  },
  {
    name: "Custom System",
    desc: "Automation, admin panels, workflows, APIs, and operations.",
    icon: Database,
    gradient: "linear-gradient(135deg,#020617,#475569)",
  },
  {
    name: "Other / Not Listed",
    desc: "Choose this if your project type is different. You can describe it in detail later.",
    icon: Sparkles,
    gradient: "linear-gradient(135deg,#475569,#1d4ed8)",
  },
];

const featureOptions = [
  { name: "M-Pesa Integration", icon: Wallet },
  { name: "Card Payment Integration", icon: CreditCard },
  { name: "Booking System", icon: Clock3 },
  { name: "Calendar Scheduling", icon: CalendarDays },
  { name: "AI Chatbot", icon: Bot },
  { name: "Admin Dashboard", icon: LayoutDashboard },
  { name: "Admin System for Payments & Analytics", icon: CreditCard },
  { name: "Analytics", icon: BarChart3 },
  { name: "Sales Reports", icon: LineChart },
  { name: "Live Chat", icon: MessageCircle },
  { name: "E-commerce", icon: ShoppingBag },
  { name: "Inventory Management", icon: Boxes },
  { name: "Order Management", icon: Receipt },
  { name: "User Accounts", icon: Users },
  { name: "Customer Dashboard", icon: UserRound },
  { name: "SMS Notifications", icon: Headphones },
  { name: "Email Notifications", icon: Mail },
  { name: "Push Notifications", icon: BellRing },
  { name: "SEO Optimization", icon: Search },
  { name: "Google Maps Integration", icon: MapPin },
  { name: "Mobile App / PWA", icon: Smartphone },
  { name: "Marketing Campaign Pages", icon: Megaphone },
  { name: "Delivery / Tracking System", icon: Truck },
  { name: "Loan / Price Calculator", icon: Calculator },
  { name: "Workflow Automation", icon: Workflow },
  { name: "Security Hardening", icon: ShieldCheck },
  { name: "CRM / API Integration", icon: PackageCheck },
];

const designStyles = [
  "Minimal",
  "Luxury",
  "Corporate",
  "Futuristic",
  "Bold",
  "Elegant",
  "Dark Modern",
  "Light Clean",
];

const budgetOptions = [
  {
    name: "Starter",
    price: "KSh 18k - 30k",
    desc: "Clean business presence and fast launch.",
  },
  {
    name: "Business",
    price: "KSh 30k - 50k",
    desc: "More pages, better trust, stronger conversion.",
  },
  {
    name: "Premium",
    price: "KSh 50k - 100k",
    desc: "Bookings, payments, commerce, and advanced workflows.",
  },
  {
    name: "Enterprise",
    price: "KSh 100k - 200k",
    desc: "Automation, dashboards, integrations, and scalable systems.",
  },
  {
    name: "Custom Budget",
    price: "Guide me",
    desc: "You explain the goal. We recommend the best scope.",
  },
];

const timelines = ["ASAP", "1 - 2 weeks", "2 - 4 weeks", "1 - 2 months", "Flexible"];

const steps = [
  { label: "Business", shortLabel: "Business" },
  { label: "Website Type", shortLabel: "Type" },
  { label: "Features", shortLabel: "Features" },
  { label: "Design", shortLabel: "Design" },
  { label: "Budget", shortLabel: "Budget" },
  { label: "Vision", shortLabel: "Vision" },
] as const;

type FormState = {
  businessName: string;
  industry: string;
  phone: string;
  email: string;
  projectType: string;
  selectedFeatures: string[];
  designStyle: string;
  references: string;
  inspirationFiles: string;
  logoFiles: string;
  budget: string;
  timeline: string;
  idea: string;
  goals: string;
};

export const Route = createFileRoute("/describe-your-idea")({
  head: () => ({
    meta: [
      { title: "Website Project Planner - Describe Your Idea | WebMakers" },
      {
        name: "description",
        content:
          "Tell us about your business, features, design preferences, budget, and goals. WebMakers will create a custom website strategy and quotation tailored to your needs.",
      },
      {
        name: "keywords",
        content:
          "website project planner, custom website quote, business website planning, website design process, get website quote, website builder consultation",
      },
      {
        property: "og:title",
        content: "Website Project Planner - Custom Quote Builder | WebMakers",
      },
      {
        property: "og:description",
        content:
          "Interactive project discovery for custom websites, booking platforms, e-commerce stores, and business systems.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://webmakers.com/describe-your-idea" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://webmakers.com/describe-your-idea" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "WebMakers Project Planner",
          url: "https://webmakers.com/describe-your-idea",
          description: "Interactive website project planning and quotation tool",
          applicationCategory: "Productivity",
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "KES",
            lowPrice: "18000",
            highPrice: "200000",
            offerCount: "4",
          },
        }),
      },
    ],
  }),
  component: DescribeYourIdea,
});

function DescribeYourIdea() {
  const [activeStep, setActiveStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>({
    businessName: "",
    industry: "",
    phone: "",
    email: "",
    projectType: projectTypes[0].name,
    selectedFeatures: ["M-Pesa Integration", "SEO Optimization"],
    designStyle: "Luxury",
    references: "",
    inspirationFiles: "",
    logoFiles: "",
    budget: budgetOptions[1].name,
    timeline: timelines[2],
    idea: "",
    goals: "",
  });

  const progress = ((activeStep + 1) / steps.length) * 100;

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function toggleFeature(name: string) {
    setForm((current) => ({
      ...current,
      selectedFeatures: current.selectedFeatures.includes(name)
        ? current.selectedFeatures.filter((feature) => feature !== name)
        : [...current.selectedFeatures, name],
    }));
  }

  function goNext() {
    setActiveStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function goBack() {
    setActiveStep((current) => Math.max(current - 1, 0));
  }

  async function handleSubmit() {
    const now = new Date();
    const business = form.businessName.trim() || "Unnamed business";
    const idea = form.idea.trim() || "No vision details added.";

    setIsSubmitting(true);
    setSubmitError("");
    try {
      await adminApi.submitPublic({
        lead: {
          name: business,
          business,
          phone: form.phone.trim() || "not provided",
          email: form.email.trim() || "not provided",
          serviceType: form.projectType,
          packageInterest: form.budget,
          budget: form.budget,
          source: "Project planner",
          status: "New",
          followUp: "Today",
          lastMessage: `${idea} Goals: ${form.goals.trim() || "Not specified"}`,
          notes: [
            `Industry: ${form.industry || "Not specified"}`,
            `Features: ${form.selectedFeatures.join(", ") || "None selected"}`,
            `Style: ${form.designStyle}. Timeline: ${form.timeline}. Submitted ${now.toLocaleString()}`,
          ],
        },
        message: {
          name: business,
          phone: form.phone.trim(),
          email: form.email.trim(),
          subject: `${form.projectType} project planner submission`,
          body: `${idea}\n\nGoals: ${form.goals.trim() || "Not specified"}`,
          channel: "Project planner",
          status: "Unread",
        },
      });
      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Could not submit your project brief.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-navy">
      <Header />
      <main>
        <section id="planner-top" className="relative overflow-hidden py-16 sm:py-20">
          <div className="container-x relative">
            <div className="mx-auto max-w-3xl text-center">
              <span className="eyebrow">Project planner</span>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                A guided brief that feels like a strategy session
              </h2>
              <p className="mt-3 text-muted-foreground">
                No long, cold form. Just focused steps that help us understand what you want to
                build and how it should help your business grow.
              </p>
            </div>

            <form
              className="mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_32px_80px_-40px_rgba(15,23,42,0.38)]"
              onSubmit={(event) => {
                event.preventDefault();
                handleSubmit();
              }}
            >
              {/* Horizontal Stepper Header */}
              <header className="border-b border-slate-200/80 bg-[#07111f] px-4 py-4 text-white sm:px-7 sm:py-5 lg:px-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full border border-royal/40 bg-royal/20 px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-sky-300">
                      Discovery Progress
                    </span>
                    <span className="text-xs font-semibold text-slate-300">
                      Step {activeStep + 1} of {steps.length} ·{" "}
                      <strong className="text-white">{steps[activeStep].label}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-extrabold tabular-nums text-white sm:text-sm">
                      {Math.round(progress)}%
                    </span>
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/12 sm:w-36">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#14b8a6] transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Horizontal Step Track */}
                <nav aria-label="Project planner steps" className="relative mt-5">
                  {/* Background & active connector bar between step centers */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[8.33%] right-[8.33%] top-4 h-0.5 bg-white/12 sm:top-[1.125rem]"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-[#2563eb] transition-all duration-500"
                      style={{
                        width: `${(activeStep / (steps.length - 1)) * 100}%`,
                      }}
                    />
                  </div>

                  <ol className="relative grid grid-cols-6 gap-1 sm:gap-2">
                    {steps.map((step, index) => {
                      const isActive = activeStep === index;
                      const isCompleted = index < activeStep;

                      return (
                        <li key={step.label} className="flex justify-center">
                          <button
                            type="button"
                            aria-current={isActive ? "step" : undefined}
                            onClick={() => setActiveStep(index)}
                            className="group flex w-full flex-col items-center gap-1.5 text-center focus:outline-none"
                          >
                            <span
                              className={`relative z-10 grid h-8 w-8 place-items-center rounded-full text-xs font-extrabold transition-all duration-200 sm:h-9 sm:w-9 ${
                                isActive
                                  ? "bg-[#2563eb] text-white ring-4 ring-[#2563eb]/25 shadow-[0_8px_20px_-4px_rgba(37,99,235,0.85)]"
                                  : isCompleted
                                    ? "bg-emerald-500 text-white shadow-[0_0_0_3px_rgba(16,185,129,0.18)]"
                                    : "border border-white/18 bg-[#0f1c30] text-slate-400 group-hover:border-white/35 group-hover:bg-[#162742] group-hover:text-white"
                              }`}
                            >
                              {isCompleted ? (
                                <Check className="h-3.5 w-3.5 stroke-[2.75] sm:h-4 sm:w-4" />
                              ) : (
                                index + 1
                              )}
                            </span>
                            <span
                              className={`max-w-full truncate text-[0.65rem] font-bold tracking-tight transition-colors sm:text-xs ${
                                isActive
                                  ? "text-white"
                                  : isCompleted
                                    ? "text-slate-200"
                                    : "text-slate-400 group-hover:text-slate-200"
                              }`}
                            >
                              <span className="sm:hidden">{step.shortLabel}</span>
                              <span className="hidden sm:inline">{step.label}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </header>

              <div className="p-5 sm:p-7 lg:p-9">
                <StepHeader activeStep={activeStep} />

                <div className="mt-7">
                  {activeStep === 0 ? <BusinessStep form={form} updateField={updateField} /> : null}
                  {activeStep === 1 ? (
                    <ProjectTypeStep form={form} updateField={updateField} />
                  ) : null}
                  {activeStep === 2 ? (
                    <FeaturesStep form={form} toggleFeature={toggleFeature} />
                  ) : null}
                  {activeStep === 3 ? <DesignStep form={form} updateField={updateField} /> : null}
                  {activeStep === 4 ? <BudgetStep form={form} updateField={updateField} /> : null}
                  {activeStep === 5 ? (
                    <VisionStep
                      form={form}
                      updateField={updateField}
                      submitted={submitted}
                      submitError={submitError}
                      isSubmitting={isSubmitting}
                    />
                  ) : null}
                </div>

                <div className="mt-9 flex items-center justify-between gap-3 border-t border-slate-200 pt-5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={goBack}
                    disabled={activeStep === 0}
                    className="h-11 rounded-xl"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </Button>
                  {activeStep < steps.length - 1 ? (
                    <Button
                      type="button"
                      onClick={goNext}
                      className="h-11 rounded-xl bg-navy px-6 text-white hover:bg-royal"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-11 rounded-xl bg-royal px-6 font-black text-white hover:brightness-105"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Project"}{" "}
                      <Send className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </section>

        <section className="container-x pb-20">
          <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#07111f] p-7 text-white shadow-[0_28px_70px_-30px_rgba(7,17,31,0.7)] sm:rounded-3xl sm:p-12">
            {/* Ambient lighting & subtle grid */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#2563eb]/25 blur-3xl" />
              <div className="absolute -bottom-20 left-8 h-72 w-72 rounded-full bg-teal-500/18 blur-3xl" />
              <div className="absolute inset-0 grid-bg opacity-25" />
            </div>

            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/12 px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-sky-200">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                  Ready when your idea is ready
                </span>

                <h2
                  className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
                  style={{ color: "#ffffff" }}
                >
                  Your business deserves{" "}
                  <span className="bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">
                    more than just a website.
                  </span>
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  Let us create a digital experience that makes people trust your brand instantly,
                  understand your offer, and take action with confidence.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-300">
                  {["Tailored build strategy", "Mobile-first design", "Fast turnaround"].map(
                    (item) => (
                      <span key={item} className="inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href="#planner-top"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#07111f] shadow-[0_14px_30px_-10px_rgba(255,255,255,0.35)] transition hover:-translate-y-0.5 hover:bg-sky-50 sm:text-base"
                >
                  Start My Project <ArrowRight className="h-4 w-4 text-royal" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/8 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white/35 hover:bg-white/14"
                >
                  Book a Quick Consult
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function BusinessStep({
  form,
  updateField,
}: {
  form: FormState;
  updateField: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Business name">
        <Input
          required
          value={form.businessName}
          onChange={(event) => updateField("businessName", event.target.value)}
          placeholder="Your business name"
          className="h-12 bg-white"
        />
      </Field>
      <Field label="Industry / business type">
        <Input
          required
          value={form.industry}
          onChange={(event) => updateField("industry", event.target.value)}
          placeholder="Hotel, school, real estate, SaaS..."
          className="h-12 bg-white"
        />
      </Field>
      <Field label="Phone number">
        <Input
          required
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="+254..."
          className="h-12 bg-white"
        />
      </Field>
      <Field label="Email address">
        <Input
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="you@example.com"
          className="h-12 bg-white"
        />
      </Field>
    </div>
  );
}

function ProjectTypeStep({
  form,
  updateField,
}: {
  form: FormState;
  updateField: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {projectTypes.map((type) => (
        <ChoiceCard
          key={type.name}
          title={type.name}
          desc={type.desc}
          icon={type.icon}
          selected={form.projectType === type.name}
          gradient={type.gradient}
          onClick={() => updateField("projectType", type.name)}
        />
      ))}
    </div>
  );
}

function FeaturesStep({
  form,
  toggleFeature,
}: {
  form: FormState;
  toggleFeature: (name: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {featureOptions.map((feature) => {
        const selected = form.selectedFeatures.includes(feature.name);
        const Icon = feature.icon;

        return (
          <button
            key={feature.name}
            type="button"
            onClick={() => toggleFeature(feature.name)}
            className={`group flex items-center gap-3 border p-4 text-left transition hover:-translate-y-1 ${
              selected
                ? "border-royal bg-[linear-gradient(135deg,#0f1f3d,#183b78)] text-white shadow-[0_24px_60px_-34px_rgba(37,99,235,0.95)]"
                : "border-slate-200 bg-white text-navy hover:border-royal/40 hover:shadow-soft"
            }`}
          >
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                selected ? "bg-white/14" : "bg-secondary"
              }`}
            >
              <Icon className={`h-5 w-5 ${selected ? "text-gold" : "text-royal"}`} />
            </span>
            <span className="font-bold">{feature.name}</span>
            {selected ? <Check className="ml-auto h-5 w-5 text-gold" /> : null}
          </button>
        );
      })}
    </div>
  );
}

function DesignStep({
  form,
  updateField,
}: {
  form: FormState;
  updateField: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-sm font-bold text-navy">Choose the visual direction</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {designStyles.map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => updateField("designStyle", style)}
              className={`border px-4 py-4 text-left text-sm font-black transition hover:-translate-y-0.5 ${
                form.designStyle === style
                  ? "border-gold bg-[#101827] text-white shadow-soft"
                  : "border-slate-200 bg-white hover:border-gold/60"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-4">
        <Field label="Reference websites or inspiration links">
          <Textarea
            value={form.references}
            onChange={(event) => updateField("references", event.target.value)}
            placeholder="Paste links to websites, Pinterest boards, or styles you like."
            className="min-h-28 resize-none bg-white"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <UploadField
            label="Inspiration files"
            value={form.inspirationFiles}
            onChange={(value) => updateField("inspirationFiles", value)}
          />
          <UploadField
            label="Logo / brand files"
            value={form.logoFiles}
            onChange={(value) => updateField("logoFiles", value)}
          />
        </div>
      </div>
    </div>
  );
}

function BudgetStep({
  form,
  updateField,
}: {
  form: FormState;
  updateField: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {budgetOptions.map((budget) => (
          <button
            key={budget.name}
            type="button"
            onClick={() => updateField("budget", budget.name)}
            className={`border p-5 text-left transition hover:-translate-y-1 ${
              form.budget === budget.name
                ? "border-gold bg-[linear-gradient(135deg,rgba(239,53,37,0.08),rgba(29,78,216,0.08),#ffffff)] shadow-[0_28px_70px_-40px_rgba(29,78,216,0.75)]"
                : "border-slate-200 bg-white hover:border-gold/50 hover:shadow-soft"
            }`}
          >
            <p className="text-lg font-black">{budget.name}</p>
            <p className="mt-1 text-sm font-black text-royal">{budget.price}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{budget.desc}</p>
          </button>
        ))}
      </div>
      <div className="border border-slate-200 bg-white p-5">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-royal">Timeline</p>
        <div className="mt-4 grid gap-2">
          {timelines.map((timeline) => (
            <button
              key={timeline}
              type="button"
              onClick={() => updateField("timeline", timeline)}
              className={`border px-3 py-3 text-left text-sm font-bold transition ${
                form.timeline === timeline
                  ? "border-royal bg-royal text-white"
                  : "border-slate-200 bg-white hover:border-royal/40"
              }`}
            >
              {timeline}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function VisionStep({
  form,
  updateField,
  submitted,
  submitError,
  isSubmitting,
}: {
  form: FormState;
  updateField: <K extends keyof FormState>(field: K, value: FormState[K]) => void;
  submitted: boolean;
  submitError: string;
  isSubmitting: boolean;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="grid gap-4">
        <Field label="Describe your dream website">
          <Textarea
            required
            value={form.idea}
            onChange={(event) => updateField("idea", event.target.value)}
            placeholder="Explain what you want, how it should work, and what clients should be able to do."
            className="min-h-36 resize-none bg-white"
          />
        </Field>
        <Field label="Business goals">
          <Textarea
            value={form.goals}
            onChange={(event) => updateField("goals", event.target.value)}
            placeholder="More bookings, more sales, better trust, applications, automation, leads..."
            className="min-h-28 resize-none bg-white"
          />
        </Field>
        <p className="border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold leading-relaxed text-amber-900">
          When you submit, your full brief goes directly into the WebMakers admin dashboard for
          review and follow-up.
        </p>
        {submitted ? (
          <p className="border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold leading-relaxed text-emerald-800">
            Your project brief has been received in the admin dashboard.
          </p>
        ) : null}
        {submitError ? (
          <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold leading-relaxed text-red-700">
            {submitError}
          </p>
        ) : null}
      </div>
      <div className="border border-slate-200 bg-[#07111f] p-5 text-white">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-gold">Brief summary</p>
        <SummaryItem label="Project" value={form.projectType} />
        <SummaryItem label="Features" value={`${form.selectedFeatures.length} selected`} />
        <SummaryItem label="Style" value={form.designStyle} />
        <SummaryItem label="Budget" value={form.budget} />
        <SummaryItem label="Timeline" value={form.timeline} />
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,var(--gold),var(--royal))] px-5 py-3 text-sm font-black text-white transition hover:-translate-y-1 hover:brightness-105"
        >
          {isSubmitting ? "Sending..." : "Send Brief to Admin"} <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function StepHeader({ activeStep }: { activeStep: number }) {
  const titles = [
    "First, tell us who we are building for.",
    "What kind of digital experience do you need?",
    "Select the systems and features your business needs.",
    "Choose the look, mood, and references.",
    "Set the investment range and deadline.",
    "Finish with the vision and growth goals.",
  ];
  const subtitles = [
    "This helps us understand the brand, market, and best website structure.",
    "Pick the closest fit. We can still customize the final strategy.",
    "Choose everything you want now or might need soon.",
    "A strong visual direction helps us quote and design more accurately.",
    "We use this to recommend the right scope, package, and timeline.",
    "This is where your idea becomes a clear build direction.",
  ];

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.18em] text-royal">
          Step {activeStep + 1} of {steps.length}
        </p>
        <h3 className="mt-2 max-w-3xl text-2xl font-black sm:text-3xl">{titles[activeStep]}</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {subtitles[activeStep]}
        </p>
      </div>
      <div className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black text-royal">
        <Sparkles className="h-4 w-4" /> Premium brief
      </div>
    </div>
  );
}

function ChoiceCard({
  title,
  desc,
  icon: Icon,
  selected,
  gradient,
  onClick,
}: {
  title: string;
  desc: string;
  icon: LucideIcon;
  selected: boolean;
  gradient: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden border p-5 text-left transition hover:-translate-y-1 ${
        selected
          ? "border-transparent text-white shadow-[0_26px_70px_-38px_rgba(15,23,42,0.9)]"
          : "border-slate-200 bg-white hover:border-royal/40 hover:shadow-soft"
      }`}
      style={selected ? { background: gradient } : undefined}
    >
      <div
        className={`grid h-12 w-12 place-items-center rounded-xl ${
          selected ? "bg-white/16" : "bg-secondary"
        }`}
      >
        <Icon className={`h-6 w-6 ${selected ? "text-white" : "text-royal"}`} />
      </div>
      <h4 className={`mt-4 text-base font-black ${selected ? "text-white" : "text-navy"}`}>
        {title}
      </h4>
      <p
        className={`mt-2 text-sm leading-relaxed ${selected ? "text-white/78" : "text-muted-foreground"}`}
      >
        {desc}
      </p>
      {selected ? (
        <span className="absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-full bg-white text-royal">
          <Check className="h-4 w-4" />
        </span>
      ) : null}
    </button>
  );
}

function Field({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-bold text-navy">{label}</span>
      {children}
    </label>
  );
}

function UploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block border border-dashed border-[color-mix(in_oklab,var(--royal)_28%,var(--border))] bg-white p-4 transition hover:border-royal">
      <span className="flex items-center gap-2 text-sm font-black text-navy">
        <Upload className="h-4 w-4 text-royal" /> {label}
      </span>
      <input
        type="file"
        multiple
        className="mt-3 w-full text-xs text-muted-foreground file:mr-3 file:rounded-full file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-xs file:font-bold file:text-navy"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? [])
            .map((file) => file.name)
            .join(", ");
          onChange(files);
        }}
      />
      <span className="mt-2 block text-xs text-muted-foreground">
        {value || "Images, PDFs, screenshots, or brand files"}
      </span>
    </label>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-4 border-b border-white/10 pb-3">
      <p className="text-xs uppercase tracking-[0.14em] text-white/42">{label}</p>
      <p className="mt-1 text-sm font-bold text-white">{value}</p>
    </div>
  );
}
