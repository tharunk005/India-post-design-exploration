import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Package,
  Stamp,
} from "lucide-react";

const directions = [
  {
    number: "01",
    name: "POSTMARK",
    route: "/noir/live-experience",
    category: "HERITAGE / EDITORIAL",
    description:
      "A visual tribute to India's postal legacy. Warm paper textures, archival typography and the timeless character of letters and stamps.",
    background: "bg-[#eee6d7]",
    accent: "text-[#a43b2d]",
    label: "ARCHIVAL",
  },
  {
    number: "02",
    name: "EXPRESS",
    route: "/heritage/live-experience",
    category: "SPEED / MOVEMENT",
    description:
      "A high-energy delivery experience. Bold postal red, confident typography and action-focused service discovery.",
    background: "bg-[#d52c25]",
    accent: "text-white",
    label: "DYNAMIC",
  },
  {
    number: "03",
    name: "NEXT",
    route: "/evolution/live-experience",
    category: "DIGITAL / ACCESSIBILITY",
    description:
      "A modern public-service experience. Clear navigation, structured information and a digital-first approach to everyday postal needs.",
    background: "bg-[#e5edf5]",
    accent: "text-[#173b65]",
    label: "DIGITAL",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#171717]">
      <header className="flex items-center justify-between border-b border-black/10 px-6 py-5 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#a62925] text-xl font-bold text-white">
            इ
          </span>
          <span>
            <span className="block text-sm font-black tracking-[0.16em]">
              INDIA POST
            </span>
            <span className="block text-[9px] tracking-[0.2em] text-black/50">
              DESIGN EXPLORATION
            </span>
          </span>
        </Link>

        <Link
          href="/compare"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:text-[#a62925]"
        >
          Compare concepts <ArrowUpRight size={15} />
        </Link>
      </header>

      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-36">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#a62925]/10" />
        <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-[#a62925]/10" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#a62925]">
            <span className="h-px w-8 bg-[#a62925]" />
            An independent design exploration
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] md:text-7xl lg:text-8xl">
            Reimagining the
            <br />
            <span className="font-serif italic text-[#a62925]">
              Indian postal
            </span>
            <br />
            experience.
          </h1>

          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-black/15 pt-8 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-black/60 md:text-lg">
              Three distinct design directions exploring how a familiar
              public-service institution can evolve through thoughtful
              branding, better navigation and more accessible digital
              experiences.
            </p>

            <Link
              href="/noir/live-experience"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-[#a62925] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#81201d]"
            >
              Explore the concepts <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#efeee9] px-6 py-8 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div className="flex items-center gap-4">
            <Stamp className="text-[#a62925]" size={24} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">
                Heritage
              </p>
              <p className="text-sm text-black/50">Rooted in postal identity</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Package className="text-[#a62925]" size={24} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">
                Services
              </p>
              <p className="text-sm text-black/50">Designed around user needs</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Compass className="text-[#a62925]" size={24} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider">
                Innovation
              </p>
              <p className="text-sm text-black/50">Three possible futures</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a62925]">
                Three creative directions
              </p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                One identity. <span className="font-serif italic">Three visions.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-black/55">
              Each concept approaches the same institution from a different
              design perspective.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {directions.map((direction) => (
              <Link
                key={direction.number}
                href={direction.route}
                className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`relative flex min-h-64 flex-col justify-between overflow-hidden p-7 ${direction.background} ${direction.accent}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest">
                      {direction.number} / 03
                    </span>
                    <ArrowUpRight
                      size={22}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <div>
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] opacity-70">
                      {direction.label}
                    </p>
                    <h3 className="text-5xl font-black tracking-[-0.06em] md:text-6xl">
                      {direction.name}
                    </h3>
                  </div>
                </div>

                <div className="p-7">
                  <p className="mb-4 text-[10px] font-bold tracking-[0.18em] text-[#a62925]">
                    {direction.category}
                  </p>
                  <p className="min-h-24 text-sm leading-7 text-black/60">
                    {direction.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5 text-xs font-bold">
                    Explore direction
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#a62925] hover:underline"
            >
              View concept comparison <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#171717] px-6 py-12 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              Independent concept project
            </p>
            <h2 className="text-3xl font-semibold tracking-tight">
              The future of postal experiences.
            </h2>
            <p className="mt-3 text-sm text-white/50">
              A design exploration inspired by India Post. Not an official
              India Post website.
            </p>
          </div>

          <p className="text-xs text-white/40">
            POSTMARK · EXPRESS · NEXT
          </p>
        </div>
      </footer>
    </main>
  );
}