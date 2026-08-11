import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Life in Korea Info for GKS Scholars | GKS Info",
  description:
    "Allowance, the Korean language year, and honest life-in-Korea challenges as a GKS scholarship recipient — details for Afghan applicants.",
};

export default function LifeInKoreaInfo() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        &larr; Back to home
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-blue-900">
        Life in Korea Info for GKS Scholarship Recipients
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Practical, not promotional. Figures marked &ldquo;(verify)&rdquo;
        change year to year &mdash; confirm against the current NIIED GKS
        notice before relying on them.
      </p>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Allowance</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>NIIED pays a fixed monthly living allowance directly to scholars (exact amount set each year &mdash; verify against the current notice).</li>
          <li>A one-time settlement allowance is provided on arrival to cover initial setup costs.</li>
          <li>Medical insurance is provided for the duration of the scholarship.</li>
          <li>The allowance is meant to cover basic living costs; costs vary by city, so budget the first few months carefully.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Language Year</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Most GKS scholars complete one year of mandatory, full-time Korean language training before starting the degree.</li>
          <li>Scholars who already hold a high TOPIK level may be exempt (verify current exemption threshold).</li>
          <li>The language year typically adds a year to total time in Korea, making the Master&apos;s track about three years total instead of two.</li>
          <li>Reaching the required TOPIK level by the end of the language year is usually required to continue into the degree program.</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-blue-900">Dark Side</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
          <li>Homesickness and culture shock are common in the first few months, especially during the language year.</li>
          <li>Korean winters are cold; heating and appropriate clothing are an added cost many applicants underestimate.</li>
          <li>Halal food and religious accommodations are limited outside a handful of major cities.</li>
          <li>Losing the required TOPIK level or GPA can put continued funding at risk &mdash; the academic pressure is real.</li>
          <li>Visa (D-2) paperwork and Alien Registration Card processing take time and require patience after arrival.</li>
        </ul>
      </section>
    </div>
  );
}
