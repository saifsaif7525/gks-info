import Link from "next/link";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "GKS Info",
  description:
    "See GKS Master's eligibility, allowance, and language-year details for Afghanistan applicants — everything before you apply, in one place.",
  url: "https://gks-info.example", // TODO: replace with the real deployed domain
  inLanguage: "en",
};

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className="text-3xl font-bold text-blue-900 sm:text-4xl">
        GKS Info: A Guide for Afghan GKS Master&apos;s Scholarship Applicants
      </h1>

      <p className="mt-4 text-base font-bold italic leading-relaxed text-slate-700">
        GKS Info is an independent guide built for students from Afghanistan
        applying to Korea&apos;s Global Korea Scholarship (GKS) program. It
        covers Bachelor&apos;s, Master&apos;s, and PhD track info (rules,
        advantages, and disadvantages) plus Life in Korea Info (allowance,
        language year, and honest challenges) &mdash; organized so
        applicants can find core eligibility, allowance, and language-year
        details in under 3 minutes without an in-person office visit. Built
        for the next GKS cohort preparing their application.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <Link
          href="/phd"
          className="rounded-lg border border-green-100 bg-black p-6 transition hover:border-green-300 hover:bg-neutral-900"
        >
          <h2 className="text-xl font-semibold text-green-400">
            PhD Info
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Rules, advantages, and disadvantages of the GKS PhD track for
            Afghan applicants.
          </p>
        </Link>

        <Link
          href="/masters"
          className="rounded-lg border border-green-100 bg-black p-6 transition hover:border-green-300 hover:bg-neutral-900"
        >
          <h2 className="text-xl font-semibold text-green-400">
            Master&apos;s Degree Info
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Rules, advantages, and disadvantages of the GKS Master&apos;s
            track for Afghan applicants.
          </p>
        </Link>

        <Link
          href="/bachelors"
          className="rounded-lg border border-green-100 bg-black p-6 transition hover:border-green-300 hover:bg-neutral-900"
        >
          <h2 className="text-xl font-semibold text-green-400">
            Bachelor&apos;s Degree Info
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Rules, advantages, and disadvantages of the GKS Bachelor&apos;s
            track for Afghan applicants.
          </p>
        </Link>

        <Link
          href="/life-in-korea"
          className="rounded-lg border border-green-100 bg-black p-6 transition hover:border-green-300 hover:bg-neutral-900"
        >
          <h2 className="text-xl font-semibold text-green-400">
            Life in Korea Info
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Monthly allowance, the Korean language training year, and honest
            challenges of studying and living in Korea.
          </p>
        </Link>
      </div>
    </div>
  );
}
