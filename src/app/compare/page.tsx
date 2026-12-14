import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Compare Design Directions | India Post",
  description:
    "Compare three independent design concepts for the India Post digital experience: POSTMARK, EXPRESS and NEXT.",
};

const systems = [
  {
    number: "01",
    name: "POSTMARK",
    subtitle: "The heritage direction",
    description:
      "A design rooted in India's postal history. It uses editorial typography, archival-inspired surfaces and familiar postal symbolism to create a sense of trust and nostalgia.",
    philosophy: "Preserve the legacy. Modernise the experience.",
    audience: "People who value familiarity, trust and institutional heritage.",
    palette: ["#f1e8d8", "#a63c2d", "#25231f"],
    typography: "Editorial serif + clean sans-serif",
    experience: "Warm, expressive and storytelling-led",
    strength: "Strong emotional identity and visual character",
    bestFor: "Brand storytelling, heritage and institutional identity",
    route: "/noir/live-experience",
    systemRoute: "/noir/design-system",
    background: "bg-[#eee5d5]",
    foreground: "text-[#29251f]",
    accent: "text-[#a63c2d]",
    button: "bg-[#a63c2d] text-white",
  },
  {
    number: "02",
    name: "EXPRESS",
    subtitle: "The movement direction",
    description:
      "A bold, energetic approach built around speed and delivery. Strong postal red, high-contrast layouts and prominent service actions put delivery needs first.",
    philosophy: "Make every delivery feel effortless.",
    audience: "People who frequently send, receive and track parcels.",
    palette: ["#d72e27", "#ffffff", "#172d48"],
    typography: "Bold display + functional sans-serif",
    experience: "Energetic, direct and action-oriented",
    strength: "Strong calls to action and service visibility",
    bestFor: "Speed Post, parcel delivery and transaction-focused journeys",
    route: "/heritage/live-experience",
    systemRoute: "/heritage/design-system",
    background: "bg-[#d72e27]",
    foreground: "text-white",
    accent: "text-[#ffe17c]",
    button: "bg-white text-[#b52420]",
  },
  {
    number: "03",
    name: "NEXT",
    subtitle: "The digital direction",
    description:
      "A modern public-service portal designed around clarity and accessibility. Structured navigation, clean surfaces and clear information hierarchy simplify everyday tasks.",
    philosophy: "Make public services easier for everyone.",
    audience: "People looking for quick, clear and accessible online services.",
    palette: ["#f4f7fb", "#173b65", "#397bc1"],
    typography: "Modern sans-serif + structured data typography",
    experience: "Clean, organised and accessible",
    strength: "Clear navigation and practical service discovery",
    bestFor: "Digital services, self-service tasks and public information",
    route: "/evolution/live-experience",
    systemRoute: "/evolution/design-system",
    background: "bg-[#e5edf5]",
    foreground: "text-[#173b65]",
    accent: "text-[#397bc1]",
    button: "bg-[#173b65] text-white",
  },
];

const comparison = [
  { label: "Design philosophy", key: "philosophy" },
  { label: "Target audience", key: "audience" },
  { label: "Typography", key: "typography" },
  { label: "User experience", key: "experience" },
  { label: "Biggest strength", key: "strength" },
  { label: "Best suited for", key: "bestFor" },
] as const;

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#171717]">
      <section className="border-b border-black/10 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#a62925]">
            <span className="h-px w-8 bg-[#a62925]" />
            Design evaluation / 03 directions
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] md:text-7xl">
            Three perspectives.
            <br />
            <span className="font-serif italic text-[#a62925]">
              One postal identity.
            </span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-7 border-t border-black/15 pt-7 md:flex-row md:items-end">
            <p className="max-w-2xl text-base leading-8 text-black/60">
              Each direction interprets the India Post digital experience
              differently. Compare their visual language, design philosophy
              and intended user experience to understand the strengths of
              each approach.
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold hover:text-[#a62925]"
            >
              Back to overview <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a62925]">
              Visual comparison
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Three different expressions.
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {systems.map((system) => (
              <article
                key={system.name}
                className="overflow-hidden rounded-2xl border border-black/10 bg-white"
              >
                <div
                  className={`flex min-h-64 flex-col justify-between p-7 ${system.background} ${system.foreground}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest">
                      DIRECTION {system.number}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                      {system.subtitle}
                    </span>
                  </div>

                  <div>
                    <p className={`mb-3 text-xs font-bold tracking-widest ${system.accent}`}>
                      INDIA POST / DIGITAL
                    </p>
                    <h3 className="text-5xl font-black tracking-[-0.06em]">
                      {system.name}
                    </h3>
                  </div>
                </div>

                <div className="p-7">
                  <p className="text-sm leading-7 text-black/60">
                    {system.description}
                  </p>

                  <div className="mt-7">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-black/40">
                      Colour palette
                    </p>
                    <div className="flex gap-2">
                      {system.palette.map((colour) => (
                        <div
                          key={colour}
                          className="h-9 flex-1 rounded-md border border-black/10"
                          style={{ backgroundColor: colour }}
                          title={colour}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3">
                    <Link
                      href={system.route}
                      className={`flex items-center justify-between rounded-full px-5 py-3 text-sm font-bold transition hover:opacity-85 ${system.button}`}
                    >
                      Explore experience <ArrowRight size={17} />
                    </Link>

                    <Link
                      href={system.systemRoute}
                      className="flex items-center justify-between rounded-full border border-black/15 px-5 py-3 text-sm font-bold transition hover:bg-black/5"
                    >
                      View design system <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#efeee9] px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a62925]">
            Detailed evaluation
          </p>

          <h2 className="mb-10 text-3xl font-semibold tracking-tight md:text-4xl">
            Where each direction stands.
          </h2>

          <div className="overflow-x-auto rounded-xl border border-black/10 bg-white">
            <table className="w-full min-w-[750px] border-collapse text-left">
              <thead>
                <tr className="bg-[#f5f3ee]">
                  <th className="w-48 p-5 text-xs uppercase tracking-wider text-black/50">
                    Criteria
                  </th>

                  {systems.map((system) => (
                    <th key={system.name} className="p-5">
                      <span className="text-lg font-black tracking-tight">
                        {system.name}
                      </span>
                      <span className="mt-1 block text-xs font-normal text-black/50">
                        {system.subtitle}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {comparison.map((row) => (
                  <tr key={row.key} className="border-t border-black/10">
                    <th className="p-5 text-sm font-semibold">
                      {row.label}
                    </th>

                    {systems.map((system) => (
                      <td
                        key={system.name}
                        className="p-5 text-sm leading-7 text-black/65"
                      >
                        {system[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}

                <tr className="border-t border-black/10">
                  <th className="p-5 text-sm font-semibold">
                    Visual identity
                  </th>

                  {systems.map((system) => (
                    <td key={system.name} className="p-5">
                      <div className="flex gap-2">
                        {system.palette.map((colour) => (
                          <span
                            key={colour}
                            className="h-7 w-7 rounded-full border border-black/10"
                            style={{ backgroundColor: colour }}
                          />
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs text-black/45">
            Design characteristics are qualitative evaluations of these
            three independent concepts, not measured user-testing results.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl bg-[#191919] p-8 text-white md:p-14">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#e8a49b]">
              Final design perspective
            </p>

            <h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Different approaches.
              <br />
              <span className="font-serif italic text-[#e8a49b]">
                A shared purpose.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-sm leading-7 text-white/60">
              POSTMARK celebrates the past. EXPRESS brings energy to delivery.
              NEXT focuses on the future of digital public services. Each
              direction offers a different starting point for evolving the
              India Post online experience.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {systems.map((system) => (
                <Link
                  key={system.name}
                  href={system.route}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-black transition hover:bg-[#e8a49b]"
                >
                  {system.name} <ArrowUpRight size={15} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-black/45 md:flex-row">
          <p>INDIA POST / INDEPENDENT DESIGN EXPLORATION</p>
          <p>Not affiliated with or endorsed by India Post.</p>
        </div>
      </footer>
    </main>
  );
}