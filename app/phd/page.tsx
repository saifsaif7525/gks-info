import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GKS PhD Track Info for Afghan Applicants | GKS Info",
  description:
    "GKS PhD track rules, advantages, and disadvantages for Afghan applicants — eligibility, funding, and research fit to weigh before applying.",
};

export default function PhdInfo() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        &larr; Back to home
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-blue-900">
        GKS PhD Track Info for Afghan Applicants
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Covers the PhD track only. Figures marked &ldquo;(verify)&rdquo;
        change year to year &mdash; confirm against the current NIIED GKS
        notice before relying on them.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Rules</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Must hold, or be expected to hold, a master&apos;s degree (or equivalent research background) before the program starts.</li>
          <li>Must meet the GKS age limit for the PhD track (verify current cutoff &mdash; historically higher than the Master&apos;s track).</li>
          <li>Must apply through the Embassy or University track and typically submit a research proposal or statement of research interest.</li>
          <li>Must meet the minimum GPA/academic standing set in the current year&apos;s GKS notice (verify).</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Advantages</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Tuition, airfare, and a monthly living allowance are covered for the full PhD program.</li>
          <li>Funding duration is generally longer than the Master&apos;s track to match typical PhD timelines (verify current length).</li>
          <li>Access to Korean university research labs, advisors, and publication opportunities.</li>
          <li>May be exempt from the language year if TOPIK or English-track requirements are already met (verify).</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Disadvantages</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Selection is highly competitive and depends on research fit with a Korean advisor/lab.</li>
          <li>Continued funding depends on academic and research progress, not just coursework.</li>
          <li>The language year, if required, adds significant time before research begins.</li>
          <li>Thesis and research demands are intensive; completion can extend beyond the funded period.</li>
        </ul>
      </section>
    </div>
  );
}
