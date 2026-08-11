import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GKS Master's Degree Info for Afghan Applicants | GKS Info",
  description:
    "GKS Master's track rules, advantages, and disadvantages for Afghan applicants — eligibility, funding, and what to weigh before you apply.",
};

export default function MastersDegreeInfo() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        &larr; Back to home
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-blue-900">
        GKS Master&apos;s Degree Info for Afghan Applicants
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Covers the Master&apos;s track only. Figures marked
        &ldquo;(verify)&rdquo; change year to year &mdash; confirm against
        the current NIIED GKS notice before relying on them.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Rules</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Must hold, or be expected to hold, a bachelor&apos;s degree before the program starts.</li>
          <li>Must be a citizen of an eligible country and meet the GKS age limit for the graduate track (verify current cutoff).</li>
          <li>Must apply through either the Embassy track (via the Korean embassy) or the University track (direct to a partner university).</li>
          <li>Must meet the minimum GPA/academic standing set in the current year&apos;s GKS notice (verify).</li>
          <li>Must not already hold a degree earned in Korea.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Advantages</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Tuition is fully covered for the Master&apos;s program.</li>
          <li>Round-trip airfare between your home country and Korea is provided.</li>
          <li>A monthly living allowance is paid throughout the scholarship (see Life in Korea Info for details).</li>
          <li>Includes a funded Korean-language training year, useful even if you plan to study in English.</li>
          <li>Degree is from an accredited Korean university, recognized internationally.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Disadvantages</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Selection is competitive; the Master&apos;s track is not guaranteed even with strong grades.</li>
          <li>The mandatory language year adds roughly one year to your total time in Korea before the degree itself starts.</li>
          <li>Continued funding depends on maintaining minimum GPA and passing required Korean proficiency (TOPIK) benchmarks.</li>
          <li>University and program choice can be more limited on the Embassy track than applying directly.</li>
          <li>The scholarship can be suspended or terminated for academic or attendance violations.</li>
        </ul>
      </section>
    </div>
  );
}
