import type { Metadata } from "next";
import Link from "next/link";
import AskMyWork from "@/components/AskMyWork";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Ask about my work | Mc-Kelly Pepple",
  description:
    "A small AI mode for this portfolio, built with the open-source TensorPass AI Connect SDK. It answers on your own AI account and reads my projects through an MCP server.",
  alternates: { canonical: "https://mc-kellytpepple.github.io/ask-my-work" },
  openGraph: {
    title: "Ask about my work | Mc-Kelly Pepple",
    description:
      "A small AI mode for this portfolio, built with the open-source TensorPass AI Connect SDK. It answers on your own AI account and reads my projects through an MCP server.",
    type: "website",
    siteName: "Mc-Kelly Pepple",
    url: "/ask-my-work",
    images: [{ url: "/og-share.png", width: 1200, height: 630, alt: "Mc-Kelly Pepple, Applied AI / AI Systems Engineer" }],
  },
};

export default function AskMyWorkPage() {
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
            <p className="eyebrow">AI Connect experiment</p>
            <h1>Ask about my work</h1>
            <p>
              Ask which projects fit a question you have, what a benchmark found, or how something was built. The
              assistant looks my projects up through a small MCP server and answers from what it finds.
            </p>
          </div>
          <div className="toolkitCard">
            <AskMyWork />
          </div>
        </section>

        <section className="section">
          <div className="sectionHeading">
            <h2>How it works, and its limits</h2>
          </div>
          <div className="toolkitCard">
            <ul className="eaLimits">
              <li>
                It uses <a href="https://github.com/tensorpass/aiconnect" target="_blank" rel="noopener noreferrer">TensorPass AI Connect</a>,
                an open-source SDK. If you connect your own AI account (for example ChatGPT, Claude or Gemini, through
                AI Wallet), the answer is written by <em>that</em> account. This site holds no model key and pays
                nothing per answer either way.
              </li>
              <li>
                The MCP server is read-only and returns only text that is already on this site: the project
                descriptions and a short introduction. It has no access to private code, customer data or my
                accounts.
              </li>
              <li>
                A model can still misread or over-summarise. Each project page has the actual numbers and limits, so
                check the page before relying on an answer.
              </li>
              <li>
                Without an AI account connected you get a small number of free answers, with a counter under the
                chat. TensorPass sets that allowance (3 per 24 hours when I checked), and it can change. After
                that you can connect an AI account or sign in.
              </li>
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
