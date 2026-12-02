"use client";

import { useState } from "react";
import { engineeringGuides } from "@/lib/engineeringGuides";

const categories = ["All", "Guides", "Downloads", "Everyday Engineering", "Tools & Buying Guides", "Toolkit", "Support"] as const;
type Category = (typeof categories)[number];

const resources = [
  {
    href: "/free-engineering-pack",
    title: "Free Downtime & Pareto Tracker",
    text: "Log machine stops and rank downtime by fault category. The Excel workbook comes with worked sample data and two fault investigation templates.",
    tag: "Free Excel & Word downloads",
    category: "Downloads",
  },
  {
    href: "#downtime-example",
    title: "Which machine cost you the most time?",
    text: "A quick worked example showing why stop frequency and total minutes lost tell different stories.",
    tag: "Everyday Engineering",
    category: "Everyday Engineering",
  },
  {
    href: "/engineering/tools/tape-measure",
    title: "Which tape measure should you buy?",
    text: "Choose the right length, blade and markings for DIY or workshop use, and see why the end hook slides.",
    tag: "Tools & Buying Guides",
    category: "Tools & Buying Guides",
  },
  {
    href: "#included",
    title: "PETE Engineering Toolkit · £29.99",
    text: "20 editable tools for root-cause analysis, maintenance, reliability, KPI reporting and corrective actions.",
    tag: "One-off purchase",
    category: "Toolkit",
  },
  {
    href: "/engineering/support",
    title: "Engineering Support",
    text: "Explore technical guides for diagnosing faults, planning maintenance and improving reliability.",
    tag: "Knowledge base",
    category: "Support",
  },
  {
    href: "/consultancy/enquire",
    title: "Engineering Consultancy",
    text: "Ask for help with a breakdown investigation, maintenance strategy or operational improvement project.",
    tag: "Project support",
    category: "Support",
  },
  ...engineeringGuides.map((guide) => ({ ...guide, category: "Guides" })),
];

export default function EngineeringLibrary() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = resources.filter((resource) => {
    if (category !== "All" && resource.category !== category) return false;
    const searchable = `${resource.title} ${resource.text} ${resource.tag}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <section id="resources" aria-labelledby="resources-heading" className="scroll-mt-20 px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <h2 id="resources-heading" className="text-3xl font-black md:text-4xl">Find an engineering resource</h2>
        <label htmlFor="engineering-search" className="mt-6 block text-sm font-bold text-zinc-300">Search the library</label>
        <input
          id="engineering-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try downtime, bearings or OEE"
          className="mt-2 w-full max-w-lg rounded-xl border border-zinc-600 bg-[#0d0d0d] px-4 py-3 text-white placeholder:text-zinc-400 focus:border-[#e4c45a] focus:outline-2 focus:outline-[#e4c45a]"
        />
        <div role="group" aria-label="Filter by resource type" className="mt-5 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="rounded-full border border-zinc-600 px-4 py-2 text-sm font-bold text-zinc-200 hover:border-[#e4c45a] aria-pressed:border-[#e4c45a] aria-pressed:bg-[#e4c45a] aria-pressed:text-black"
            >
              {item}
            </button>
          ))}
        </div>
        <p role="status" className="mb-4 mt-5 text-sm text-zinc-400">
          {matches.length === 0 ? "No matches. Try another search or select All." : `${matches.length} ${matches.length === 1 ? "resource" : "resources"}`}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((resource) => (
            <a key={resource.href} href={resource.href} className="group rounded-2xl border border-zinc-800 bg-[#0d0d0d] p-5 hover:border-[#e4c45a] focus-visible:outline-2 focus-visible:outline-[#e4c45a]">
              <p className="text-sm font-bold text-[#e4c45a]">{resource.tag}</p>
              <h3 className="mt-2 text-lg font-bold group-hover:underline">{resource.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-300">{resource.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
