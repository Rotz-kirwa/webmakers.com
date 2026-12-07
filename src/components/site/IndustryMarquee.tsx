import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  Award,
  BadgeCheck,
  Binoculars,
  BookOpen,
  Boxes,
  Briefcase,
  Building,
  Building2,
  CalendarCheck2,
  Car,
  ChartCandlestick,
  Church,
  Clapperboard,
  Code2,
  CreditCard,
  Cpu,
  DraftingCompass,
  Dumbbell,
  Factory,
  Globe2,
  GraduationCap,
  HandHeart,
  HardHat,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Hotel,
  KeyRound,
  Landmark,
  Leaf,
  Megaphone,
  MonitorPlay,
  Newspaper,
  PackageCheck,
  Palmtree,
  PiggyBank,
  Pill,
  Plane,
  Rocket,
  Scale,
  School,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  SmilePlus,
  Sparkles,
  Sprout,
  Stethoscope,
  Store,
  Tractor,
  TrendingUp,
  Truck,
  University,
  Users,
  Utensils,
  Video,
  Wallet,
  Wheat,
} from "lucide-react";

type IndustryItem = {
  name: string;
  icon: LucideIcon;
};

const INDUSTRIES: readonly IndustryItem[] = [
  { name: "Tourism", icon: Palmtree },
  { name: "Travel Agencies", icon: Globe2 },
  { name: "Hotels & Resorts", icon: Hotel },
  { name: "Safari Companies", icon: Binoculars },
  { name: "Restaurants", icon: Utensils },
  { name: "Airlines", icon: Plane },
  { name: "Education", icon: GraduationCap },
  { name: "Universities", icon: University },
  { name: "Colleges", icon: BookOpen },
  { name: "Online Learning", icon: MonitorPlay },
  { name: "Schools", icon: School },
  { name: "Training Institutions", icon: Award },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Hospitals", icon: Hospital },
  { name: "Clinics", icon: Stethoscope },
  { name: "Pharmacies", icon: Pill },
  { name: "Dental Care", icon: SmilePlus },
  { name: "Telemedicine", icon: Video },
  { name: "Agriculture", icon: Sprout },
  { name: "Agribusiness", icon: Tractor },
  { name: "Agrovet", icon: Leaf },
  { name: "Commercial Farming", icon: Wheat },
  { name: "Agricultural Marketplaces", icon: Store },
  { name: "Fintech", icon: Wallet },
  { name: "Banking", icon: Landmark },
  { name: "SACCOs", icon: PiggyBank },
  { name: "Insurance", icon: ShieldCheck },
  { name: "Forex", icon: ChartCandlestick },
  { name: "Investment", icon: TrendingUp },
  { name: "Payment Solutions", icon: CreditCard },
  { name: "E-commerce", icon: ShoppingCart },
  { name: "Fashion", icon: Shirt },
  { name: "Electronics", icon: Cpu },
  { name: "Supermarkets", icon: ShoppingBasket },
  { name: "Retail", icon: ShoppingBag },
  { name: "Furniture", icon: Armchair },
  { name: "Real Estate", icon: Building2 },
  { name: "Property Development", icon: Building },
  { name: "Construction", icon: HardHat },
  { name: "Architecture", icon: DraftingCompass },
  { name: "Law Firms", icon: Scale },
  { name: "Consulting", icon: Briefcase },
  { name: "Digital Marketing", icon: Megaphone },
  { name: "Software & Technology", icon: Code2 },
  { name: "Logistics", icon: Truck },
  { name: "Courier Services", icon: PackageCheck },
  { name: "NGOs", icon: HandHeart },
  { name: "Nonprofits", icon: HeartHandshake },
  { name: "Churches", icon: Church },
  { name: "Recruitment", icon: Users },
  { name: "Automotive", icon: Car },
  { name: "Car Rentals", icon: KeyRound },
  { name: "Entertainment", icon: Clapperboard },
  { name: "Media", icon: Newspaper },
  { name: "Events", icon: CalendarCheck2 },
  { name: "Fitness", icon: Dumbbell },
  { name: "Beauty & Wellness", icon: Sparkles },
  { name: "Manufacturing", icon: Factory },
  { name: "Wholesale Distribution", icon: Boxes },
  { name: "Professional Services", icon: BadgeCheck },
  { name: "Startups", icon: Rocket },
];

export function IndustryMarquee() {
  return (
    <section
      aria-label="Industries and business sectors served by WebMakers"
      className="industry-marquee-region relative w-full overflow-hidden border-y border-[#C49A45]/35 bg-[#245B35] py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:py-3"
    >
      {/* Left & right edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#245B35] to-transparent sm:w-16 lg:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#245B35] to-transparent sm:w-16 lg:w-24"
      />

      {/* Seamless infinite right-to-left track */}
      <div className="flex w-max items-center animate-industry-marquee">
        {[0, 1].map((sequenceIndex) => (
          <ul
            key={sequenceIndex}
            aria-hidden={sequenceIndex === 1 ? "true" : undefined}
            className="flex shrink-0 items-center"
          >
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;
              return (
                <li
                  key={`${industry.name}-${sequenceIndex}`}
                  className="flex shrink-0 items-center"
                >
                  <span className="inline-flex select-none items-center gap-2 rounded-full border border-[#F8F6EF]/15 bg-[#FFFFFF]/[0.07] px-3 py-1 font-sans text-xs font-medium tracking-[0.01em] text-[#F8F6EF] transition-colors duration-200 hover:border-[#C49A45]/60 hover:bg-[#FFFFFF]/[0.13] hover:text-[#FFFFFF] sm:gap-2.5 sm:px-3.5 sm:py-1.5 sm:text-[0.8125rem]">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.85}
                      className="h-3.5 w-3.5 shrink-0 text-[#C49A45] sm:h-4 sm:w-4"
                    />
                    <span className="whitespace-nowrap">{industry.name}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-2 h-1 w-1 shrink-0 rounded-full bg-[#C49A45]/65 sm:mx-3"
                  />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </section>
  );
}
