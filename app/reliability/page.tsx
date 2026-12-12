import type { Metadata } from "next";
import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { scorecard, SCORECARD_AS_OF } from "@/data/scorecard";

export const metadata: Metadata = {
  title: "Reliability scorecard | Mc-Kelly Pepple",
  description:
    "Automated test and evaluation results for my projects, taken from GitHub Actions run history, failures included.",
  alternates: { canonical: "https://mc-kellytpepple.github.io/reliability" },
  openGraph: {
    title: "Reliability scorecard | Mc-Kelly Pepple",
    description:
      "Automated test and evaluation results for my projects, taken from GitHub Actions run history, failures included.",
    type: "website",
    siteName: "Mc-Kelly Pepple",
    url: "/reliability",
    images: [{ url: "/og-share.png", width: 1200, height: 630, alt: "Mc-Kelly Pepple, Applied AI / AI Systems Engineer" }],
  },
};

export default function ReliabilityPage() {
  const sched = scorecard.filter((r) => r.scheduled);
  const sRuns = sched.reduce((a, r) => a + r.runs, 0);
  const sPass = sched.reduce((a, r) => a + r.passed, 0);
  const rows = (list: typeof scorecard) =>
    list.map((r) => (
      <tr key={r.project + r.workflow}>
        <th scope="row">{r.project}</th>
        <td data-label="What it runs">{r.what}</td>
        <td data-label="Passed">{r.passed} of {r.runs}</td>
        <td data-label="Not passed">{r.failed + r.other}</td>
        <td data-label="Period">{r.period}</td>
        <td data-label="Latest run">{r.last === "passed" ? "Passed" : "Failed"}</td>
      </tr>
    ));
  const head = (
    <thead>
      <tr>
        <th scope="col">Project</th>
        <th scope="col">What it runs</th>
        <th scope="col">Passed</th>
        <th scope="col">Not passed</th>
        <th scope="col">Period</th>
        <th scope="col">Latest run</th>
      </tr>
    </thead>
  );
  return (
    <>
      <header className="siteHeader">
        <nav className="navInner" aria-label="Primary">
          <Link href="/" className="brand">
            <span className="brandMark" aria-hidden="true">MP</span>
            <span className="brandName">Mc-Kelly Pepple</span>
          </Link>
          <Link href="/#projects" className="navCta">&larr; All projects</Link>
        </nav>
      </header>
      <main id="top">
        <section className="section">
          <div className="sectionHeading">
            <p className="eyebrow">Reliability</p>
            <h1>Do my projects keep working?</h1>
            <p>
              Automated checks run on my projects&rsquo; code every time it changes, and the
              evaluations run again on a schedule. This page reports their history from GitHub
              Actions, failures included. Snapshot taken {SCORECARD_AS_OF}.
            </p>
          </div>
          <div className="toolkitCard">
            <p>
              <strong>Recurring evaluations:</strong> {sPass} of {sRuns} runs passed across{" "}
              {sched.length} projects. A pass means the workflow finished without a failing step.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="sectionHeading">
            <h2>Recurring evaluations</h2>
            <p>These re-run the project&rsquo;s own benchmark on a daily schedule, plus any runs I started by hand.</p>
          </div>
          <div className="toolkitCard eaTableWrap">
            <table className="eaTable relTable">{head}<tbody>{rows(sched)}</tbody></table>
          </div>
        </section>

        <section className="section">
          <div className="sectionHeading">
            <h2>Tests and builds</h2>
            <p>These run when code is pushed. The failures are mostly from while a project was being built.</p>
          </div>
          <div className="toolkitCard eaTableWrap">
            <table className="eaTable relTable">{head}<tbody>{rows(scorecard.filter((r) => !r.scheduled))}</tbody></table>
          </div>
        </section>

        <section className="section">
          <div className="sectionHeading">
            <h2>How to read this</h2>
          </div>
          <div className="toolkitCard">
            <ul className="eaLimits">
              <li>This is run history from GitHub, not a live status check. It does not contact any demo, so it cannot wake the free servers that host them.</li>
              <li>A pass is not proof the model is accurate. The accuracy numbers are on each project&rsquo;s own page.</li>
              <li>Only main-branch runs are counted, and only the projects with a public history here. Projects without automated checks are not listed.</li>
              <li>The numbers are a snapshot; they are not updated automatically.</li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="siteFooter">
        <div className="footerInner">
          <p>&copy; 2026 Mc-Kelly Pepple. All rights reserved.</p>
          <SocialLinks className="footerSocial" />
          <a href="#top">Back to top &uarr;</a>
        </div>
      </footer>
    </>
  );
}
