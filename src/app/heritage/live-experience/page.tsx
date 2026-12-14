import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ArrowUpRight as External,
  Box,
  Calculator,
  MapPin,
  Package,
  Zap,
} from "lucide-react";
import { TrackingDemo } from "@/components/india-post/TrackingDemo";

export const metadata: Metadata = {
  title: "EXPRESS — India Post Design Exploration",
  description:
    "A bold, delivery-first reinterpretation of India Post services.",
};

const actions = [
  {
    icon: Package,
    number: "01",
    title: "Send a parcel",
    description: "Ship packages across India.",
  },
  {
    icon: Calculator,
    number: "02",
    title: "Calculate postage",
    description: "Estimate your delivery charges.",
  },
  {
    icon: MapPin,
    number: "03",
    title: "Find a post office",
    description: "Locate your nearest postal branch.",
  },
];

const deliverySteps = [
  "BOOK",
  "COLLECT",
  "PROCESS",
  "DELIVER",
];

export default function ExpressPage() {
  return (
    <main className="overflow-hidden bg-[#f8f7f2] text-[#171b27]">
      {/* Top announcement */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171b27] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white md:px-12">
        <span>INDIA POST / EXPRESS NETWORK</span>
        <span className="flex items-center gap-2 text-[#f4c84a]">
          <span className="h-2 w-2 rounded-full bg-[#f4c84a]" />
          EVERY DELIVERY IN MOTION
        </span>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#d92824] px-5 pb-20 pt-16 text-white md:px-12 md:pb-28 md:pt-24">
        {/* Background graphic */}
        <div className="pointer-events-none absolute -right-24 top-16 h-[520px] w-[520px] rounded-full border border-white/15" />
        <div className="pointer-events-none absolute -right-12 top-28 h-[420px] w-[420px] rounded-full border border-white/15" />
        <div className="pointer-events-none absolute right-0 top-40 h-[320px] w-[320px] rounded-full border border-white/15" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-9 flex items-center gap-3">
              <span className="h-2 w-2 bg-[#f4c84a]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/80">
                THE SPEED OF CONNECTION
              </p>
            </div>

            <h1 className="max-w-4xl text-[clamp(4.5rem,11vw,10rem)] font-black leading-[0.78] tracking-[-0.085em]">
              SEND
              <br />
              IT.
              <br />
              <span className="text-[#f4c84a]">WE MOVE.</span>
            </h1>

            <div className="mt-12 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-sm text-sm leading-7 text-white/80 md:text-base">
                Important documents. Thoughtful gifts. Everyday deliveries.
                Wherever it needs to go, start the journey here.
              </p>

              <a
                href="#track"
                className="inline-flex shrink-0 items-center justify-center gap-4 bg-[#f4c84a] px-7 py-5 text-xs font-black uppercase tracking-[0.15em] text-[#171b27] transition hover:bg-white"
              >
                Track your parcel <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          {/* Delivery illustration */}
          <div className="relative mx-auto aspect-square w-full max-w-[450px]">
            <div className="absolute inset-[8%] rotate-[-12deg] border-2 border-dashed border-white/40" />

            <div className="absolute left-[12%] top-[18%] h-[62%] w-[76%] rotate-[8deg] bg-[#f4c84a] p-5 shadow-[18px_22px_0_rgba(0,0,0,0.12)]">
              <div className="flex h-full flex-col justify-between border-2 border-dashed border-[#171b27]/35 p-5 text-[#171b27]">
                <div className="flex justify-between">
                  <span className="text-[9px] font-black tracking-[0.2em]">
                    INDIA POST
                  </span>
                  <Zap size={20} />
                </div>

                <div>
                  <div className="mb-5 h-1 w-20 bg-[#d92824]" />
                  <p className="text-[clamp(3rem,7vw,5rem)] font-black leading-[0.8] tracking-[-0.08em]">
                    ON
                    <br />
                    THE
                    <br />
                    MOVE.
                  </p>
                </div>

                <div className="flex items-end justify-between">
                  <div className="font-mono text-[9px] leading-4">
                    DESTINATION
                    <br />
                    EVERYWHERE
                  </div>
                  <ArrowUpRight size={32} />
                </div>
              </div>
            </div>

            {/* Motion lines */}
            <div className="absolute right-[-3%] top-[28%] flex rotate-[-12deg] flex-col gap-3">
              <span className="h-1 w-24 bg-white" />
              <span className="h-1 w-16 bg-white/70" />
              <span className="h-1 w-32 bg-white/40" />
            </div>

            <div className="absolute bottom-[8%] left-0 rotate-[-8deg] bg-[#171b27] px-5 py-4">
              <p className="font-mono text-[9px] tracking-[0.2em] text-white/60">
                DELIVERY NETWORK
              </p>
              <p className="mt-1 text-sm font-black tracking-wider text-[#f4c84a]">
                BUILT TO CONNECT.
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto mt-20 flex max-w-7xl justify-between border-t border-white/30 pt-5 font-mono text-[9px] tracking-[0.2em] text-white/65">
          <span>MOVE WHAT MATTERS.</span>
          <span>02 / 03</span>
        </div>
      </section>

      {/* Quick action strip */}
      <section className="border-b border-[#e3e0d7] bg-white px-5 py-8 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-3 md:gap-0">
          {actions.map((action, index) => {
            const Icon = action.icon;

            return (
              <a
                key={action.number}
                href="https://www.indiapost.gov.in/"
                target="_blank"
                rel="noreferrer"
                className={`group flex items-center gap-5 ${
                  index !== 0 ? "md:border-l md:border-[#e3e0d7] md:pl-8" : ""
                }`}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#f8e9e7] text-[#d92824] transition group-hover:bg-[#d92824] group-hover:text-white">
                  <Icon size={23} />
                </div>

                <div className="flex-1">
                  <p className="font-mono text-[9px] tracking-widest text-[#9a9ca3]">
                    {action.number}
                  </p>
                  <h2 className="mt-1 text-sm font-extrabold">
                    {action.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#858792]">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-[#a2a3a8] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d92824]"
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* Tracking */}
      <section id="track" className="px-5 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d92824]">
              YOUR DELIVERY COMMAND CENTRE
            </p>

            <h2 className="mt-6 text-6xl font-black leading-[0.9] tracking-[-0.07em] md:text-8xl">
              KNOW
              <br />
              WHERE
              <br />
              <span className="text-[#d92824]">IT IS.</span>
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-7 text-[#777a84]">
              A shipment should never feel like a mystery. Enter your article
              number to continue to the official tracking service.
            </p>
          </div>

          <div className="self-center border border-[#e5e2db] bg-white p-6 shadow-[0_18px_60px_rgba(23,27,39,0.05)] md:p-10">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#777a84]">
                ARTICLE TRACKING
              </span>
              <span className="bg-[#fce9e7] px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-[#d92824]">
                TRACK / 001
              </span>
            </div>

            <h3 className="mb-7 text-3xl font-black tracking-tight">
              Enter your consignment number.
            </h3>

            <TrackingDemo />

            <div className="mt-8 flex items-center gap-3 border-t border-[#eeece7] pt-6">
              <Package size={18} className="text-[#d92824]" />
              <p className="text-xs leading-5 text-[#858792]">
                Keep your receipt handy for the article number.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery journey */}
      <section className="bg-[#171b27] px-5 py-24 text-white md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f4c84a]">
                FROM BOOKING TO DOORSTEP
              </p>
              <h2 className="mt-5 max-w-2xl text-5xl font-black leading-[0.95] tracking-[-0.06em] md:text-7xl">
                ONE NETWORK.
                <br />
                MANY MILESTONES.
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-white/55">
              A simplified illustration of the delivery journey, from
              booking to the final destination.
            </p>
          </div>

          <div className="relative mt-20">
            <div className="absolute left-0 right-0 top-5 hidden h-[2px] bg-white/20 md:block" />

            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
              {deliverySteps.map((step, index) => (
                <div key={step} className="relative">
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f4c84a] bg-[#171b27] text-xs font-black text-[#f4c84a]">
                    0{index + 1}
                  </div>

                  <h3 className="mt-7 text-xl font-black tracking-wide">
                    {step}
                  </h3>

                  <p className="mt-3 max-w-[200px] text-xs leading-6 text-white/50">
                    {
                      [
                        "Start your shipment journey.",
                        "Your article enters the network.",
                        "The article moves through the postal system.",
                        "The journey reaches its destination.",
                      ][index]
                    }
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 border-t border-white/15 pt-6 font-mono text-[9px] tracking-[0.2em] text-white/40">
            ILLUSTRATIVE DELIVERY FLOW — ACTUAL PROCESS MAY VARY BY SERVICE.
          </div>
        </div>
      </section>

      {/* Speed Post feature */}
      <section className="px-5 py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden bg-[#f4c84a] p-8 md:p-12">
            <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border-[30px] border-[#171b27]/10" />
            <div className="relative flex items-center justify-between">
              <span className="text-[10px] font-black tracking-[0.2em]">
                INDIA POST / SERVICE SPOTLIGHT
              </span>
              <Zap size={25} />
            </div>

            <div className="relative">
              <p className="text-[clamp(4rem,8vw,7rem)] font-black leading-[0.8] tracking-[-0.09em]">
                SPEED
                <br />
                POST.
              </p>
              <div className="mt-8 h-1 w-24 bg-[#d92824]" />
            </div>

            <div className="relative flex items-end justify-between">
              <span className="text-xs font-bold uppercase tracking-widest">
                WHEN TIME MATTERS.
              </span>
              <ArrowUpRight size={30} />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d92824]">
              SEND WITH CONFIDENCE
            </p>

            <h2 className="mt-6 text-5xl font-black leading-[0.95] tracking-[-0.07em] md:text-6xl">
              Some things
              <br />
              just can't wait.
            </h2>

            <p className="mt-7 max-w-md text-sm leading-7 text-[#777a84]">
              Explore Speed Post and other postal options for sending
              documents and parcels. Choose the service that suits your
              delivery needs.
            </p>

            <a
              href="https://www.indiapost.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex w-fit items-center gap-4 bg-[#d92824] px-7 py-5 text-xs font-black uppercase tracking-widest text-white transition hover:bg-[#171b27]"
            >
              Explore postal services <External size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#d92824] px-5 py-20 text-white md:px-12 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/70">
              THE NETWORK IS READY
            </p>
            <h2 className="mt-5 text-6xl font-black leading-[0.85] tracking-[-0.08em] md:text-8xl">
              WHAT'S
              <br />
              MOVING?
            </h2>
          </div>

          <a
            href="https://www.indiapost.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-4 bg-[#f4c84a] px-7 py-5 text-xs font-black uppercase tracking-widest text-[#171b27] transition hover:bg-white"
          >
            Visit India Post <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="mx-auto mt-20 flex max-w-7xl flex-wrap justify-between gap-4 border-t border-white/30 pt-6 font-mono text-[9px] tracking-[0.2em] text-white/65">
          <span>EXPRESS / INDIA POST DESIGN CONCEPT</span>
          <span>AN INDEPENDENT DESIGN EXPLORATION</span>
        </div>
      </section>

      {/* Compare directions */}
      <section className="px-5 py-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#777a84]">
            Explore the other directions
          </p>

          <div className="flex gap-3">
            <Link
              href="/noir/live-experience"
              className="border border-[#e3e0d7] px-5 py-3 text-xs font-bold tracking-wider transition hover:border-[#d92824] hover:text-[#d92824]"
            >
              POSTMARK <ArrowRight className="ml-2 inline" size={14} />
            </Link>

            <Link
              href="/evolution/live-experience"
              className="border border-[#e3e0d7] px-5 py-3 text-xs font-bold tracking-wider transition hover:border-[#d92824] hover:text-[#d92824]"
            >
              NEXT <ArrowRight className="ml-2 inline" size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}