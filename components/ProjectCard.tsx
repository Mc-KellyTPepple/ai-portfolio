import Link from "next/link";
import { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  /** Renders the card as a wide feature card */
  featured?: boolean;
};

/** Cards show at most this many technology chips; the rest live on the project page. */
const MAX_TAGS = 4;

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function ProjectCard({ project, index, featured = false }: ProjectCardProps) {
  const isInternal = project.url.startsWith("/");
  const tags = project.tags.slice(0, MAX_TAGS);
  const number = String(index + 1).padStart(2, "0");

  const ctaContent = (
    <>
      <span className="pcCtaCircle">
        <ArrowIcon />
      </span>
      <span className="pcCtaLabel">{project.cta}</span>
    </>
  );

  return (
    <article className={`pcCard ${featured ? "pcCardFeatured" : ""}`} data-accent={project.accent} style={{ ["--i" as string]: index }}>
      <div className="pcBody">
        <div className="pcTop">
          <p className="pcEyebrow">
            <span>{number}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{project.category}</span>
          </p>
          {project.image && (
            <span className="pcThumb" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image} width={640} height={360} alt="" loading="lazy" decoding="async" />
            </span>
          )}
        </div>
        <h3 className="pcTitle">{project.title}</h3>
        <p className="pcTagline">{project.tagline}</p>
        {featured && <p className="pcDescription">{project.description}</p>}
      </div>

      <div className="pcFooter">
        <div className="pcActions">
          {isInternal ? (
            <Link href={project.url} className="pcCta">
              {ctaContent}
            </Link>
          ) : (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="pcCta">
              {ctaContent}
              <span className="srOnly"> (opens in a new tab)</span>
            </a>
          )}
          {project.secondary && (
            <Link href={project.secondary.href} className="pcSource">
              {project.secondary.label}
            </Link>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="pcSource">
              <GitHubIcon />
              Source
              <span className="srOnly"> code on GitHub (opens in a new tab)</span>
            </a>
          )}
        </div>

        <ul className="pcTags" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag} className="pcTag">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
