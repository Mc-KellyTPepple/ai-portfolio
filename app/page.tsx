import Link from "next/link";
import ContactButton from "@/components/ContactButton";
import HeroPortrait from "@/components/HeroPortrait";
import Nav from "@/components/Nav";
import ProjectCard from "@/components/ProjectCard";
import SocialLinks, { SOCIAL } from "@/components/SocialLinks";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";

const EMAIL = "mckelly2014@gmail.com";
const CV_URL = "/McKelly-Pepple-CV.pdf";

// EDGAR Analyst, Data Analyst Agent and Doc Extract publish their benchmark results, including failures.
const PUBLISHED_EVALUATIONS = 6;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mc-Kelly Pepple",
  jobTitle: "Applied AI / AI Systems Engineer",
  knowsAbout: [
    "Machine Learning",
    "LLMs",
    "AI Agents",
    "RAG",
    "Multimodal AI",
    "Computer Vision",
    "Full Stack Development",
    "PyTorch",
    "Python",
    "React",
    "Node.js",
  ],
  url: "https://mc-kellytpepple.github.io",
  sameAs: [SOCIAL.github, SOCIAL.linkedin, "https://scholar.google.com/citations?user=Cuec4loAAAAJ", "https://www.researchgate.net/profile/Mc-Kelly-Pepple", "https://orcid.org/0009-0003-6576-9718"],
};

type BackgroundItem = { head: string; meta?: string; text?: string; url?: string; linkLabel?: string };

const background: { title: string; items: BackgroundItem[] }[] = [
  {
    title: "Experience",
    items: [
      {
        head: "Lecturer I, Federal Polytechnic of Oil and Gas Bonny",
        meta: "December 2017 – present",
        text: "Applied research in AI, machine learning and computer vision. Head of Department; chair of the examination moderation and appraisal committees; supervised 10+ undergraduate projects.",
      },
      {
        head: "Full Stack Developer, ATOD-Tech",
        text: "Developed and deployed Nexora AI, an AI business manager: Next.js and Supabase, an LLM agent, RAG over the business's own files, customer messaging on WhatsApp, Instagram and Facebook, and Paystack billing. Also full-stack web applications: software engineering, system integration and deployment.",
        url: "https://nexorabusinessai.com/home",
        linkLabel: "Visit Nexora AI",
      },
      {
        head: "Technology & Python Tutor, KiddiEdu",
        text: "Teaching technology and Python, with practical programming and digital skills.",
      },
    ],
  },
  {
    title: "Education",
    items: [
      { head: "PhD (in view), Electronic and Computer Engineering", meta: "University of Nigeria, Nsukka · 2021 – present" },
      { head: "M.Sc., Systems and Control", meta: "Coventry University, UK · 2013 – 2014" },
      { head: "B.Tech., Computer Engineering", meta: "Rivers State University · 2003 – 2008" },
    ],
  },
  {
    title: "Research",
    items: [
      { head: "10+ peer-reviewed papers", meta: "2020 – 2025", text: "and 9 national and international conference presentations." },
      { head: "IECEC 2026", meta: "University of Nigeria, Nsukka", text: "Face recognition (VGGFace2; LFW, AgeDB30, CALFW, CPLFW) and clinical image denoising, implemented in PyTorch." },
    ],
  },
  {
    title: "Credentials",
    items: [
      { head: "COREN registered engineer", url: "https://portal.coren.gov.ng/verification/check/R54720" },
      { head: "Python Developer Certificate", meta: "freeCodeCamp", url: "https://www.freecodecamp.org/certification/fcc-61978999-e83d-4f01-8df4-533783876165/python-v9" },
      { head: "Intermediate Machine Learning", meta: "Kaggle", url: "https://www.kaggle.com/learn/certification/mckellytenapepple/intermediate-machine-learning" },
      { head: "TETFund AST&D Scholarship", meta: "2021 – present" },
    ],
  },
];

const toolkit = [
  {
    title: "LLMs, agents & retrieval",
    items: [
      "LLM agents",
      "Tool use",
      "RAG",
      "Hybrid retrieval",
      "Reranking",
      "Text-to-SQL",
      "Evaluation",
      "Groq",
    ],
  },
  {
    title: "Machine learning & vision",
    items: [
      "Python",
      "PyTorch",
      "MobileNetV3",
      "MobileFaceNet",
      "ONNX Runtime",
      "INT8 Quantization",
      "Image Classification",
      "Recommendation Systems",
    ],
  },
  {
    title: "Full-stack & deployment",
    items: ["React", "Next.js", "Node.js", "Supabase", "PWA", "Vercel", "Render", "GitHub Actions"],
  },
];

const principles = [
  {
    title: "Engineering first",
    text: "Clean, maintainable systems built with an engineer's discipline, not just a model that scores well.",
  },
  {
    title: "Beyond the notebook",
    text: "Every project is taken from experiment to a usable application someone can open and try.",
  },
  {
    title: "Deployed, not just demoed",
    text: "Live projects with real endpoints and open-source tools, built to run on modest hardware and work in the real world.",
  },
];

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Nav />

      <main id="top">
        <section className="hero">
          <div className="heroGlow" aria-hidden="true" />
          <div className="heroGrid">
          <div className="heroContent">
            <p className="statusBadge">
              <span className="statusDot" aria-hidden="true" />
              Open to Applied AI and AI systems engineering roles
            </p>

            <p className="eyebrow">
              Applied AI / AI Systems Engineer
            </p>

            <h1>
              I build{" "}
              <span className="gradientText">AI systems you can use</span>
              , backed by public benchmarks.
            </h1>

            <ul className="heroKeywords" aria-label="Focus areas">
              <li>LLMs, AI Agents &amp; Multimodal AI</li>
              <li>RAG, Computer Vision &amp; Full-Stack AI</li>
              <li>Python, PyTorch &amp; React</li>
            </ul>

            <p className="heroDescription">
              Building software since 2023, with more than fifteen years of
              teaching and research behind it. Most projects are deployed and open
              to try, and the newest ones publish their evaluation results,
              including where they fail.
            </p>

            <div className="heroActions">
              <a href="#projects" className="btn btnPrimary">
                View projects
              </a>
              <Link href="/trick-the-tiny-ai/write-up" className="btn btnGhost" aria-label="Read the Trick the Tiny AI case study">
                Case study
              </Link>
              <a href="#contact" className="btn btnGhost">
                Contact me
              </a>
              <a href={CV_URL} className="btn btnGhost" download>
                Download CV
                <span className="srOnly"> (PDF)</span>
              </a>
            </div>
            <p className="heroStart">
              <strong>New here? Start with:</strong>{" "}
              <Link href="/trick-the-tiny-ai">Play Trick the Tiny AI</Link>
              {" · "}
              <Link href="/edgar-analyst">Ask a 10-K question</Link>
              {" · "}
              <Link href="/reliability">See the reliability scorecard</Link>
              {" · "}
              <Link href="/ask-my-work">Ask about my work</Link>
            </p>

            <SocialLinks variant="labeled" className="heroSocial" />

          </div>
          <HeroPortrait projectCount={featuredProjects.length} />
          </div>

          <dl className="statsBand">
            <div>
              <dd>{featuredProjects.length}</dd>
              <dt>Projects</dt>
            </div>
            <div>
              <dd>{PUBLISHED_EVALUATIONS}</dd>
              <dt>Projects with published evaluations</dt>
            </div>
            <div>
              <dd className="statsText">CORD &middot; Spider &middot; SEC filings &middot; LibriSpeech &middot; PlantDoc &middot; OpenML</dd>
              <dt>Public benchmarks used</dt>
            </div>
            <div>
              <dd className="statsText">Since 2023</dd>
              <dt>Software engineering: agents, RAG and vision</dt>
            </div>
          </dl>
        </section>

        <section id="projects" className="section">
          <div className="sectionHeading">
            <p className="eyebrow">Selected work</p>
            <h2>Projects</h2>
            <p>
              AI systems taken from experimentation through to live
              deployment. Demos run on small servers that sleep when idle, so
              the first open can take up to a minute while one wakes; a short
              tour plays while you wait.
            </p>
          </div>

          <div className="projectsGrid">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                featured={index === 0}
              />
            ))}
          </div>
          <p>
            <Link href="/reliability">See the reliability scorecard</Link>: test and evaluation
            history for these projects, failures included.
          </p>
          <p>
            <Link href="/ask-my-work">Ask about my work</Link>: a small AI mode for this site, built with the
            open-source TensorPass AI Connect SDK. It answers on your own AI account.
          </p>
        </section>

        <section id="toolkit" className="section">
          <div className="sectionHeading">
            <p className="eyebrow">Toolkit</p>
            <h2>What I build with</h2>
            <p>The tools behind the projects above.</p>
          </div>

          <div className="toolkitGrid">
            {toolkit.map((group) => (
              <div key={group.title} className="toolkitCard">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="background" className="section">
          <div className="sectionHeading">
            <p className="eyebrow">Background</p>
            <h2>Research and teaching, applied</h2>
            <p>
              More than fifteen years of teaching, research and technical work in
              electronic and computer engineering, and software engineering since
              2023, now focused on building and evaluating AI systems.
            </p>
          </div>

          <div className="bgGrid">
            {background.map((block) => (
              <div key={block.title} className="toolkitCard bgCard">
                <h3>{block.title}</h3>
                <ul>
                  {block.items.map((item) => (
                    <li key={item.head}>
                      <b>{item.head}</b>
                      {item.meta && <span className="bgMeta">{item.meta}</span>}
                      {item.text && <span className="bgText">{item.text}</span>}
                      {item.url && (
                        <a className="bgLink" href={item.url} target="_blank" rel="noopener noreferrer">
                          {item.linkLabel ?? "Verify credential"} &#8599;
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <details id="publications" className="pubBox">
            <summary>
              Selected publications ({publications.filter((p) => p.kind === "journal").length} journal papers,{" "}
              {publications.filter((p) => p.kind === "conference").length} conference abstracts)
            </summary>
            <ul>
              {publications.map((p) => (
                <li key={p.title}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                  {p.authors && <span className="bgMeta">{p.authors}</span>}
                  <span className="bgMeta">
                    {p.venue} · {p.year}
                    {p.id ? ` · Paper ID ${p.id}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </details>

          <p className="cvNote">
            Full publication record:{" "}
            <a href="https://scholar.google.com/citations?user=Cuec4loAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">
              Google Scholar<span className="srOnly"> (opens in a new tab)</span> ↗
            </a>{" "}
            ·{" "}
            <a href="https://www.researchgate.net/profile/Mc-Kelly-Pepple" target="_blank" rel="noopener noreferrer">
              ResearchGate<span className="srOnly"> (opens in a new tab)</span> ↗
            </a>{" "}
            ·{" "}
            <a href="https://orcid.org/0009-0003-6576-9718" target="_blank" rel="noopener noreferrer">
              ORCID<span className="srOnly"> (opens in a new tab)</span> ↗
            </a>
          </p>

          <p className="bgCv">
            <a href={CV_URL} className="btn btnPrimary" download>
              Download the full CV (PDF)
            </a>
          </p>
        </section>

        <section id="about" className="section">
          <div className="aboutGrid">
            <div className="aboutIntro">
              <p className="eyebrow">About</p>
              <h2>Engineering focused. AI driven.</h2>
              <p>
                I combine machine learning with full stack engineering to
                build and deploy scalable systems that solve real problems,
                from the model to the interface people actually use.
              </p>
            </div>

            <ul className="principles">
              {principles.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contactCard">
            <p className="eyebrow">Open to opportunities</p>
            <h2>Looking for an Applied AI engineer?</h2>
            <p>
              I am open to full-time remote Applied AI and AI systems
              engineering roles: LLM agents, RAG, computer vision and
              full-stack AI products. If you have a problem like that, the
              projects above show how I work, and I would like to hear about
              it.
            </p>
            <p className="cvNote">
              Based in Nigeria (WAT, UTC+1). Available Monday to Saturday,
              9:00 am to 11:00 pm WAT, for remote work across time zones.
            </p>
            <ContactButton email={EMAIL} />
            <SocialLinks variant="labeled" className="contactSocial" />
            <p className="cvNote">
              <a href={CV_URL} download>Download my CV (PDF)</a>. Referees
              are available on request.
            </p>
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <div className="footerInner">
          <p>&copy; 2026 Mc-Kelly Pepple. All rights reserved.</p>
          <SocialLinks className="footerSocial" />
          <a href="#top">Back to top &uarr;</a>
        </div>
        <p className="footerMirror">
          Can&apos;t open this page? This site has two addresses:{" "}
          <a href="https://mc-kellytpepple.github.io">mc-kellytpepple.github.io</a> and{" "}
          <a href="https://mckelly-pepple.vercel.app">mckelly-pepple.vercel.app</a>.
        </p>
      </footer>
    </>
  );
}
