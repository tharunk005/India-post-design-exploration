"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";

export function TrackingDemo() {
  const [articleNumber, setArticleNumber] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!articleNumber.trim()) return;

    setSubmitted(true);
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <label className="sr-only" htmlFor="article-number">
          Article tracking number
        </label>

        <div className="flex flex-1 items-center gap-3 border border-[#c9bda9] bg-white px-4 py-4">
          <Search size={19} className="shrink-0 text-[#8d2923]" />
          <input
            id="article-number"
            value={articleNumber}
            onChange={(event) => {
              setArticleNumber(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your article number"
            className="w-full bg-transparent text-sm text-[#24211d] outline-none placeholder:text-[#9a9287]"
          />
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-3 bg-[#922e27] px-7 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-[#70221d]"
        >
          Track article
          <ArrowUpRight size={17} />
        </button>
      </form>

      {submitted && (
        <div
          role="status"
          className="mt-4 border-l-2 border-[#922e27] bg-[#f2e9dc] p-4 text-sm leading-6 text-[#51473c]"
        >
          This is a design prototype and isn't connected to India Post's live
          tracking system. You can track your article through the official
          India Post website.
          <a
            href="https://www.indiapost.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="ml-1 inline-flex items-center gap-1 font-semibold text-[#922e27] underline underline-offset-4"
          >
            Visit India Post <ArrowUpRight size={13} />
          </a>
        </div>
      )}
    </div>
  );
}