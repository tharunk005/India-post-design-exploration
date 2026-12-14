import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { TrackingDemo } from "@/components/india-post/TrackingDemo";

export const metadata: Metadata = {
  title: "POSTMARK — India Post Design Exploration",
  description:
    "A heritage-inspired reinterpretation of India's postal services.",
};

const services = [
  {
    number: "01",
    title: "Letters & Mail",
    description:
      "Send a message, a document, or something worth keeping.",
    label: "POSTAL SERVICES",
    symbol: "✉",
  },
  {
    number: "02",
    title: "Parcels",
    description:
      "From small packages to important deliveries across India.",
    label: "DELIVERY",
    symbol: "▧",
  },
  {
    number: "03",
    title: "Savings & Banking",
    description:
      "Everyday financial services, built around accessibility.",
    label: "FINANCIAL SERVICES",
    symbol: "₹",
  },
  {
    number: "04",
    title: "Insurance",
    description:
      "Explore postal life insurance and protection services.",
    label: "PROTECTION",
    symbol: "◇",
  },
];

export default function PostmarkPage() {
  return (
    <main className="overflow-hidden bg-[#f4efe5] text-[#28251f]">
      {/* Announcement strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d9cebd] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#756a5c] md:px-12">
        <span>THE POSTMARK PROJECT / NO. 001</span>
        <span>AN INDEPENDENT DESIGN EXPLORATION</span>
      </div>

      {/* Hero */}
      <section className="relative px-5 pb-20 pt-14 md:px-12 md:pb-28 md:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative z-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#a33a30]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#92342c]">
                Connecting India since 1854
              </p>
            </div>

            <h1 className="max-w-3xl font-serif text-[clamp(4rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.065em]">
              A letter
              <br />
              can travel
              <br />
              <span className="font-normal italic text-[#a33a30]">
                farther.
              </span>
            </h1>

            <p className="mt-9 max-w-md text-base leading-8 text-[#70685d] md:text-lg">
              More than a delivery network. A connection between people,
              places, and everything that matters in between.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#tracking"
                className="inline-flex items-center gap-4 bg-[#922e27] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#70221d]"
              >
                Track an article <ArrowUpRight size={16} />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#51483d] transition hover:text-[#922e27]"
              >
                Explore services <ArrowDown size={15} />
              </a>
            </div>
          </div>

          {/* Original postal stamp artwork */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center">
            <div className="absolute inset-[5%] rotate-[-9deg] border border-dashed border-[#c8b8a1]" />
            <div className="absolute inset-[12%] rotate-[7deg] border border-[#d4c4ae]" />

            <div className="relative flex aspect-square w-[72%] rotate-[-8deg] items-center justify-center border-[10px] border-double border-[#922e27] bg-[#ede2d0] shadow-[12px_15px_0px_rgba(88,59,39,0.10)]">
              <div className="absolute inset-3 border border-dashed border-[#b27a6c]" />

              <div className="absolute left-0 top-1/2 h-5 w-3 -translate-x-1/2 rounded-full bg-[#f4efe5]" />
              <div className="absolute right-0 top-1/2 h-5 w-3 translate-x-1/2 rounded-full bg-[#f4efe5]" />
              <div className="absolute left-1/2 top-0 h-3 w-5 -translate-y-1/2 rounded-full bg-[#f4efe5]" />
              <div className="absolute bottom-0 left-1/2 h-3 w-5 translate-y-1/2 rounded-full bg-[#f4efe5]" />

              <div className="relative text-center">
                <p className="font-mono text-[10px] tracking-[0.3em] text-[#922e27]">
                  BHARAT / INDIA
                </p>

                <div className="my-5 font-serif text-[clamp(5rem,11vw,8rem)] leading-none text-[#922e27]">
                  इ
                </div>

                <div className="mx-auto h-px w-16 bg-[#922e27]" />

                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#922e27]">
                  POST & CONNECT
                </p>
                <p className="mt-2 font-mono text-[9px] text-[#8b7460]">
                  EST. 1854
                </p>
              </div>
            </div>

            {/* Cancellation mark */}
            <div className="absolute right-0 top-[17%] rotate-[-15deg]">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-[#a33a30]">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#a33a30] text-center font-mono text-[9px] leading-4 text-[#a33a30]">
                  INDIA
                  <br />
                  POST
                  <br />
                  SERVICE
                </div>
              </div>
            </div>

            <div className="absolute bottom-[10%] left-[-2%] rotate-[-5deg] border border-[#c8b8a1] bg-[#e9dfcf] px-4 py-3 font-mono text-[9px] leading-5 tracking-wider text-[#776a5a]">
              FROM: ANYWHERE
              <br />
              TO: EVERYWHERE
              <br />
              ROUTE: INDIA
            </div>

            <span className="absolute bottom-[2%] right-[5%] font-mono text-[9px] tracking-[0.2em] text-[#9b8b76]">
              FIG. 001 — THE POSTAL MARK
            </span>
          </div>
        </div>

        <div className="mx-auto mt-20 flex max-w-7xl items-center justify-between border-t border-[#d9cebd] pt-5">
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#918575]">
            A NETWORK THAT CONNECTS
          </span>
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#918575]">
            01 / 03
          </span>
        </div>
      </section>

      {/* Tracking */}
      <section
        id="tracking"
        className="bg-[#e9dfcf] px-5 py-20 md:px-12 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#922e27]">
              YOUR ARTICLE, ITS JOURNEY
            </p>
            <h2 className="mt-5 max-w-lg font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
              Every delivery has a story.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#756a5c]">
              Follow your article's journey. Enter your tracking number to
              continue to the official service.
            </p>
          </div>

          <div className="border border-[#cbbda9] bg-[#f8f4ed] p-6 md:p-10">
            <div className="mb-7 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#8c7d6a]">
                ARTICLE TRACKING / 001
              </span>
              <span className="h-2 w-2 rounded-full bg-[#922e27]" />
            </div>

            <h3 className="mb-6 font-serif text-3xl">
              Where is your mail?
            </h3>

            <TrackingDemo />

            <p className="mt-5 font-mono text-[9px] tracking-wider text-[#9a8e7d]">
              PLEASE KEEP YOUR CONSIGNMENT NUMBER READY.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-5 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#922e27]">
                THE POSTAL DIRECTORY
              </p>
              <h2 className="mt-5 font-serif text-5xl tracking-tight md:text-7xl">
                Services for every journey.
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-[#817668]">
              From a handwritten letter to essential financial services,
              discover what India Post can do for you.
            </p>
          </div>

          <div className="grid border-l border-t border-[#d9cebd] sm:grid-cols-2">
            {services.map((service) => (
              <a
                key={service.number}
                href="https://www.indiapost.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="group border-b border-r border-[#d9cebd] p-7 transition-colors hover:bg-[#ebe1d2] md:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-[#a29380]">
                    {service.number} / {service.label}
                  </span>
                  <MoveUpRight
                    size={19}
                    className="text-[#9b8e7d] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#922e27]"
                  />
                </div>

                <div className="my-10 flex items-center justify-between">
                  <h3 className="font-serif text-3xl md:text-4xl">
                    {service.title}
                  </h3>
                  <span className="font-serif text-5xl text-[#a33a30]">
                    {service.symbol}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-4">
                  <p className="max-w-xs text-sm leading-6 text-[#817668]">
                    {service.description}
                  </p>
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-widest text-[#922e27]">
                    Explore
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Postal heritage */}
      <section className="relative overflow-hidden bg-[#292720] px-5 py-24 text-[#f4efe5] md:px-12 md:py-32">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full border border-[#65594a] opacity-30" />
        <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full border border-[#65594a] opacity-30" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c77b68]">
              A LEGACY IN MOTION
            </p>
            <h2 className="mt-6 max-w-2xl font-serif text-6xl leading-[0.98] tracking-tight md:text-8xl">
              Distance was
              <br />
              never the end
              <br />
              <span className="italic text-[#c77b68]">of connection.</span>
            </h2>
          </div>

          <div className="max-w-lg lg:justify-self-end">
            <p className="text-base leading-8 text-[#c2b8a8]">
              Across cities, villages, and generations, India's postal network
              has helped people stay connected. This design direction takes
              inspiration from that enduring identity — the stamps, the
              postmarks, the handwritten addresses, and the journeys behind
              them.
            </p>

            <a
              href="https://www.indiapost.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-4 border-b border-[#c77b68] pb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#e4b4a4] transition hover:text-white"
            >
              Discover India Post <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-24 max-w-7xl border-t border-[#51483c] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[9px] tracking-[0.2em] text-[#9e9180]">
            <span>POSTMARK / INDIA POST REDESIGN CONCEPT</span>
            <span>AN INDEPENDENT DESIGN EXPLORATION</span>
          </div>
        </div>
      </section>

      {/* Explore other directions */}
      <section className="px-5 py-16 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#922e27]">
              THREE DIRECTIONS. ONE NETWORK.
            </p>
            <h2 className="mt-3 font-serif text-3xl">
              Explore another perspective.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/heritage/live-experience"
              className="inline-flex items-center gap-3 border border-[#cbbda9] px-5 py-4 text-xs font-semibold uppercase tracking-wider transition hover:border-[#922e27] hover:text-[#922e27]"
            >
              EXPRESS <ArrowRight size={15} />
            </Link>

            <Link
              href="/evolution/live-experience"
              className="inline-flex items-center gap-3 border border-[#cbbda9] px-5 py-4 text-xs font-semibold uppercase tracking-wider transition hover:border-[#922e27] hover:text-[#922e27]"
            >
              NEXT <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}