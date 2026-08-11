import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GKS Bachelor's Degree Info for Afghan Applicants | GKS Info",
  description:
    "GKS Bachelor's track rules, advantages, and disadvantages for Afghan applicants — eligibility, funding, and what to weigh before you apply.",
};

export default function BachelorsDegreeInfo() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        &larr; Back to home
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-blue-900">
        GKS Bachelor&apos;s Degree Info for Afghan Applicants
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Covers the Bachelor&apos;s track only. Figures marked
        &ldquo;(verify)&rdquo; change year to year &mdash; confirm against
        the current NIIED GKS notice before relying on them.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Rules</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Applicant must not already hold a bachelor&apos;s degree, and is generally expected to be a recent or upcoming high school graduate (verify current age cutoff, historically under 25).</li>
          <li>Must apply through the track (Embassy or University) open for Bachelor&apos;s in the current year&apos;s notice (verify).</li>
          <li>Must meet the minimum GPA/academic standing set in the current year&apos;s GKS notice (verify).</li>
          <li>Must be a citizen of an eligible country and hold no prior degree from a Korean university.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Advantages</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Tuition, airfare, and a monthly living allowance are covered for the full Bachelor&apos;s program.</li>
          <li>Includes a funded Korean-language training year before coursework starts.</li>
          <li>Gives an early foothold in Korea&apos;s higher-education system and job market before graduation.</li>
          <li>Degree is from an accredited Korean university, recognized internationally.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Disadvantages</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Longest total time commitment of the three tracks &mdash; the language year plus a full 4-year degree.</li>
          <li>Age-limit and academic eligibility rules are generally stricter than the Master&apos;s or PhD tracks (verify).</li>
          <li>University and major choices can be more limited than applying independently.</li>
          <li>Continued funding depends on maintaining minimum GPA every semester.</li>
        </ul>
      </section>
    </div>
  );
}
