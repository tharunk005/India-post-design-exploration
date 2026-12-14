import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Package,
  MapPin,
  Calculator,
  Wallet,
  ShieldCheck,
  Headphones,
  FileText,
  ChevronRight,
} from "lucide-react";
import { TrackingDemo } from "@/components/india-post/TrackingDemo";

export const metadata: Metadata = {
  title: "NEXT — India Post Design Exploration",
  description:
    "A simpler, more accessible digital experience for India Post services.",
};

const services = [
  {
    icon: Package,
    title: "Track a shipment",
    description: "Check the journey of your consignment.",
    category: "DELIVERY",
  },
  {
    icon: Calculator,
    title: "Calculate postage",
    description: "Estimate postage for your article.",
    category: "TOOLS",
  },
  {
    icon: MapPin,
    title: "Find a post office",
    description: "Locate postal services near you.",
    category: "LOCATIONS",
  },
  {
    icon: Wallet,
    title: "Savings services",
    description: "Explore postal savings and financial services.",
    category: "FINANCE",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    description: "Discover postal insurance options.",
    category: "PROTECTION",
  },
  {
    icon: Headphones,
    title: "Help & support",
    description: "Find assistance and customer support.",
    category: "SUPPORT",
  },
];

const updates = [
  {
    date: "01",
    month: "SERVICES",
    title: "Explore postal and parcel services",
    description: "Discover available mail and delivery options.",
  },
  {
    date: "02",
    month: "FINANCIAL",
    title: "Banking and savings through post offices",
    description: "Explore postal financial services and schemes.",
  },
  {
    date: "03",
    month: "SUPPORT",
    title: "Get assistance with postal services",
    description: "Find official support and complaint resources.",
  },
];

export default function NextPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fb] text-[#14253f]">
      {/* Utility bar */}
      <div className="bg-[#102744] px-5 py-3 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 text-[10px] font-medium tracking-wide">
          <span>INDIA POST / DIGITAL SERVICES</span>
          <span className="text-white/65">
            INDEPENDENT DESIGN EXPLORATION
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#e5eaf1] bg-white px-5 pb-20 pt-14 md:px-12 md:pb-28 md:pt-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-[480px] w-[480px] rounded-full bg-[#eaf2ff]" />
        <div className="pointer-events-none absolute right-16 top-20 h-64 w-64 rounded-full border border-[#d8e5f5]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#dbe5f1] bg-[#f6f9fd] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#2475d0]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#38628f]">
                A new way to access postal services
              </span>
            </div>

            <h1 className="max-w-3xl text-[clamp(3.5rem,8vw,7rem)] font-bold leading-[0.98] tracking-[-0.075em]">
              Postal services.
              <br />
              <span className="text-[#2475d0]">Simplified.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#62738a]">
              Everything you need from India Post, brought together in one
              simple digital experience. Find services, complete tasks, and
              get where you need to go.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#services"
                className="inline-flex items-center gap-3 rounded-md bg-[#1768c4] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#1055a4]"
              >
                Explore services <ArrowRight size={17} />
              </a>

              <a
                href="#tracking"
                className="inline-flex items-center gap-3 rounded-md border border-[#d8e1ec] px-6 py-4 text-sm font-semibold text-[#234261] transition hover:border-[#1768c4] hover:text-[#1768c4]"
              >
                Track an article <Package size={17} />
              </a>
            </div>
          </div>

          {/* Digital service dashboard artwork */}
          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="rounded-xl border border-[#e0e8f1] bg-white p-5 shadow-[0_24px_70px_rgba(24,56,94,0.10)] md:p-7">
              <div className="flex items-center justify-between border-b border-[#edf0f5] pb-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8b9bb0]">
                    YOUR POSTAL DASHBOARD
                  </p>
                  <h2 className="mt-2 text-xl font-bold">
                    How can we help?
                  </h2>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#eaf2ff] text-[#1768c4]">
                  <Search size={21} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { icon: Package, label: "Track article" },
                  { icon: MapPin, label: "Find office" },
                  { icon: Calculator, label: "Postage" },
                  { icon: Wallet, label: "Savings" },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-lg border border-[#e8edf4] bg-[#f9fbfd] p-4"
                    >
                      <Icon size={22} className="text-[#2475d0]" />
                      <p className="mt-5 text-xs font-semibold text-[#304760]">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-lg bg-[#edf4ff] p-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#4075b5]">
                  DESIGNED AROUND YOU
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-[#234261]">
                  Your essential postal services, all in one place.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 rounded-lg border border-[#e0e8f1] bg-white px-5 py-4 shadow-lg md:-right-8">
              <p className="text-[9px] font-semibold uppercase tracking-wider text-[#8b9bb0]">
                DIGITAL EXPERIENCE
              </p>
              <p className="mt-1 text-sm font-bold text-[#1768c4]">
                Clear. Simple. Accessible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="px-5 py-12 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm md:p-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1768c4]">
                  QUICK ACCESS
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  What are you looking for?
                </h2>
              </div>

              <form
                action="https://www.indiapost.gov.in/"
                method="get"
                className="flex w-full max-w-lg items-center gap-3 rounded-lg border border-[#dce4ee] bg-[#f9fbfd] px-4 py-3"
              >
                <Search size={19} className="shrink-0 text-[#7d91aa]" />
                <label htmlFor="service-search" className="sr-only">
                  Search India Post services
                </label>
                <input
                  id="service-search"
                  name="q"
                  placeholder="Search postal services..."
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#94a2b4]"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#1768c4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1055a4]"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1768c4]">
                SERVICES & TOOLS
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.05em] md:text-6xl">
                Get things done.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#75869a]">
                Start with what you need. Find the right service without
                navigating through unnecessary steps.
              </p>
            </div>

            <a
              href="https://www.indiapost.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1768c4] hover:underline"
            >
              All official services <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <a
                  key={service.title}
                  href="https://www.indiapost.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-[#e1e8f0] bg-white p-7 transition hover:-translate-y-1 hover:border-[#a9c9ed] hover:shadow-[0_14px_40px_rgba(24,56,94,0.07)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#edf4ff] text-[#1768c4] transition group-hover:bg-[#1768c4] group-hover:text-white">
                      <Icon size={22} />
                    </div>

                    <span className="text-[9px] font-bold tracking-[0.15em] text-[#98a7b8]">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#7a8ba0]">
                    {service.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#edf0f5] pt-5">
                    <span className="text-xs font-semibold text-[#1768c4]">
                      Access service
                    </span>
                    <ChevronRight
                      size={18}
                      className="text-[#8ba2bd] transition group-hover:translate-x-1 group-hover:text-[#1768c4]"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tracking */}
      <section id="tracking" className="bg-[#102744] px-5 py-20 text-white md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8ebeff]">
              ARTICLE TRACKING
            </p>

            <h2 className="mt-5 text-5xl font-bold leading-[1.02] tracking-[-0.06em] md:text-7xl">
              Your delivery.
              <br />
              <span className="text-[#8ebeff]">Your visibility.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
              Access shipment tracking through a clear and straightforward
              experience. Enter your consignment number to continue.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-[#14253f] shadow-2xl md:p-10">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8496ad]">
                  TRACK YOUR ARTICLE
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Where is your parcel?
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#edf4ff] text-[#1768c4]">
                <Package size={23} />
              </div>
            </div>

            <TrackingDemo />

            <p className="mt-5 text-xs leading-6 text-[#8998aa]">
              This concept demonstrates the interface only. Live tracking is
              available through the official India Post service.
            </p>
          </div>
        </div>
      </section>

      {/* Helpful information */}
      <section className="px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1768c4]">
              INFORMATION & ASSISTANCE
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.05em] md:text-5xl">
              Help when you need it.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-xl border border-[#e1e8f0] bg-white p-7 md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#edf4ff] text-[#1768c4]">
                <FileText size={22} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">
                Need help with a postal service?
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#7a8ba0]">
                Find official information, support resources, and assistance
                for your postal service requirements.
              </p>

              <a
                href="https://www.indiapost.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#1768c4]"
              >
                Visit support resources <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="rounded-xl bg-[#eaf2ff] p-7 md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-[#1768c4]">
                <MapPin size={22} />
              </div>

              <h3 className="mt-7 text-2xl font-bold">
                Find your nearest post office.
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#617a99]">
                Locate a postal branch and explore the services available.
              </p>

              <a
                href="https://www.indiapost.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-[#1768c4]"
              >
                Find a location <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Updates */}
      <section className="border-t border-[#e1e8f0] bg-white px-5 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1768c4]">
                EXPLORE MORE
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-tight">
                Stay informed.
              </h2>
            </div>

            <a
              href="https://www.indiapost.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-[#1768c4]"
            >
              Official website <ArrowUpRight className="ml-1 inline" size={16} />
            </a>
          </div>

          <div className="mt-10 divide-y divide-[#e9edf2] border-t border-[#e9edf2]">
            {updates.map((item) => (
              <a
                key={item.date}
                href="https://www.indiapost.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between gap-5 py-7 transition hover:bg-[#f8fafd] md:flex-row md:items-center md:px-4"
              >
                <div className="flex items-center gap-6">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-[#edf4ff]">
                    <span className="text-xl font-bold text-[#1768c4]">
                      {item.date}
                    </span>
                    <span className="text-[8px] font-bold tracking-wider text-[#6683a5]">
                      {item.month}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#8593a5]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-[#93a5ba] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#1768c4]"
                />
              </a>
            ))}
          </div>

          <p className="mt-5 text-[10px] leading-5 text-[#98a4b3]">
            These are illustrative content categories for the design concept,
            not verified current announcements.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#102744] px-5 py-16 text-white md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div>
              <p className="text-2xl font-bold tracking-tight">INDIA POST</p>
              <p className="mt-3 max-w-sm text-sm leading-7 text-white/55">
                Reimagining access to postal services through a simpler,
                more accessible digital experience.
              </p>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8ebeff]">
                EXPLORE DESIGN DIRECTIONS
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/noir/live-experience"
                  className="border border-white/20 px-4 py-3 text-xs font-semibold hover:border-[#8ebeff]"
                >
                  POSTMARK
                </Link>

                <Link
                  href="/heritage/live-experience"
                  className="border border-white/20 px-4 py-3 text-xs font-semibold hover:border-[#8ebeff]"
                >
                  EXPRESS
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-[10px] text-white/45">
            <span>NEXT / INDIA POST DESIGN CONCEPT</span>
            <span>AN INDEPENDENT DESIGN EXPLORATION · NOT AFFILIATED WITH INDIA POST</span>
          </div>
        </div>
      </footer>
    </main>
  );
}