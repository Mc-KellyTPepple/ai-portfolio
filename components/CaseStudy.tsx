import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";

const EMAIL = "mckelly2014@gmail.com";

export type CaseStudyData = {
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  stack: string[];
  facts: { label: string; value: string }[];
  image?: { src: string; alt: string; caption: string };
  resultsHeading: string;
  resultsIntro: string;
  table: { head: string[]; rows: string[][]; tableNote?: string };
  pointsHeading: string;
  points: { title: string; text: string }[];
  limits: string[];
  codeRequestName: string;
};

export default function CaseStudy({
  d,
  interactive,
}: {
  d: CaseStudyData;
  interactive?: React.ReactNode;
}) {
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
        <section className="htHero">
          <div className="htHeroText">
            <p className="eyebrow">{d.eyebrow}</p>
            <h1>
              {d.title} <span className="gradientText">{d.titleAccent}</span>
            </h1>
            <p className="htLead">{d.lead}</p>
            <ul className="htStack" aria-label="Technologies">
              {d.stack.map((item) => (
                <li key={item} className="projectTag">{item}</li>
              ))}
            </ul>
          </div>
          <dl className="toolkitCard demoFacts">
            {d.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {interactive}

        {d.image && (
          <figure className="projectBanner dxHeroImage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.image.src} width={1600} height={900} alt={d.image.alt} decoding="async" />
            <figcaption>{d.image.caption}</figcaption>
          </figure>
        )}

        <section id="results" className="section">
          <div className="sectionHeading">
            <p className="eyebrow">Results</p>
            <h2>{d.resultsHeading}</h2>
            <p>{d.resultsIntro}</p>
          </div>
          <div className="toolkitCard eaTableWrap">
            <table className="eaTable">
              <thead>
                <tr>
                  {d.table.head.map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {d.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={cell} scope="row">{cell}</th>
                      ) : (
                        <td key={i}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {d.table.tableNote && <p className="cvNote">{d.table.tableNote}</p>}
        </section>

        <section className="section">
          <div className="sectionHeading">
            <p className="eyebrow">How it works</p>
            <h2>{d.pointsHeading}</h2>
          </div>
          <div className="toolkitGrid demoPoints">
            {d.points.map((item) => (
              <div key={item.title} className="toolkitCard">
                <h3>{item.title}</h3>
                <p className="htCardText">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="sectionHeading">
            <p className="eyebrow">Honest limits</p>
            <h2>What these numbers do not show</h2>
          </div>
          <div className="toolkitCard">
            <ul className="eaLimits">
              {d.limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="contactCard">
            <p className="eyebrow">More work</p>
            <h2>See the rest of the portfolio</h2>
            <p>Machine learning, computer vision and deployable AI systems, taken from experiment to something you can open and try. Code is available on request.</p>
            <div className="htTryActions">
              <Link href="/#projects" className="btn btnPrimary">All projects</Link>
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Code request: ${d.codeRequestName}`)}&body=${encodeURIComponent(`Hello Mc-Kelly,\n\nI saw the ${d.codeRequestName} project on your portfolio and would like to see the code.\n\nMy name and company:\n`)}`}
                className="btn btnGhost"
              >
                Request the code
              </a>
              <a href={`mailto:${EMAIL}`} className="btn btnGhost">Get in touch</a>
            </div>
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
