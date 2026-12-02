import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Which Tape Measure Should You Buy?",
  description:
    "Choose a tape measure for DIY, workshop or site work. Learn what blade length, standout and a sliding hook mean in practice.",
  alternates: { canonical: "/engineering/tools/tape-measure" },
};

const criteria = [
  {
    title: "Choose the length you actually use",
    text: "A 3 m tape is handy for bench work and furniture. A 5 m tape is a good starting point for general DIY. For room layouts or sheet materials, choose a longer tape if your regular measurements exceed 5 m.",
  },
  {
    title: "Check how far the blade reaches unsupported",
    text: "Standout is how far the blade extends before it buckles under its own weight. It matters when you measure alone and can’t support the far end. At a workbench, a compact case and clear markings may matter more.",
  },
  {
    title: "Buy markings you can read at a glance",
    text: "Choose a metric-only blade if you work entirely in millimetres and want an uncluttered scale. A dual scale is handy if your drawings or materials mix metric and imperial. Check that the unit markings and blade lock are easy to use with your usual grip.",
  },
];

export default function TapeMeasureGuide() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-14 text-zinc-100 md:py-20">
      <article className="mx-auto max-w-3xl">
        <a href="/engineering#resources" className="font-bold text-[#e4c45a] underline underline-offset-4">← Engineering Hub</a>
        <p className="mt-10 text-sm font-bold text-[#e4c45a]">Tools &amp; Buying Guides</p>
        <h1 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">Which tape measure should you buy?</h1>
        <p className="mt-5 text-lg leading-8 text-zinc-300">
          For general DIY, start with an easy-to-read 5 m tape. If most of your work is at a bench, a smaller tape may be easier to handle. If you measure long spans on your own, pay attention to standout.
        </p>

        <div className="mt-9 space-y-6">
          {criteria.map(({ title, text }) => (
            <section key={title} className="rounded-2xl border border-zinc-800 bg-[#0d0d0d] p-6">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 leading-7 text-zinc-300">{text}</p>
            </section>
          ))}
        </div>

        <section className="mt-10 border-t border-zinc-800 pt-8">
          <h2 className="text-2xl font-black">Why does the hook move?</h2>
          <p className="mt-3 leading-7 text-zinc-300">
            The hook slides by roughly its own thickness. Pull it against the outside edge of a board and the hook extends. Push it against the inside face of a box and it retracts. In each case, the face touching the workpiece lines up with zero.
          </p>
          <p className="mt-3 leading-7 text-zinc-300">
            Try both against a reliable rule or a known dimension. If the hook is bent or the readings don’t agree, check the tape before using it for an important cut.
          </p>
          <a
            href="https://www.stanleytools.co.uk/product/0-33-552/5m-tape-measure"
            className="mt-4 inline-block text-sm text-[#e4c45a] underline underline-offset-4"
          >
            Stanley’s explanation of the sliding hook
          </a>
        </section>
      </article>
    </main>
  );
}
