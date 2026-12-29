import { projects, type Project } from "@/data/projects";

/**
 * Read-only tools for the portfolio's MCP server. They only return text that is already public on the site.
 * Nothing here reads a database, an environment variable or a private file.
 */

const SITE = "https://mc-kellytpepple.github.io";

export type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };

type ToolDef = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  run: (args: Record<string, unknown>) => ToolResult;
};

const text = (t: string): ToolResult => ({ content: [{ type: "text", text: t }] });
const fail = (t: string): ToolResult => ({ content: [{ type: "text", text: t }], isError: true });

const absolute = (url: string) => (url.startsWith("/") ? `${SITE}${url}` : url);

function summary(p: Project) {
  return {
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    category: p.category,
    year: p.year,
    tags: p.tags,
    page: absolute(p.url),
  };
}

function detail(p: Project) {
  return {
    ...summary(p),
    description: p.description,
    sourceCode: p.repo ?? null,
    more: p.secondary ? { label: p.secondary.label, link: absolute(p.secondary.href) } : null,
  };
}

function asString(v: unknown, max = 200): string {
  return typeof v === "string" ? v.slice(0, max).trim() : "";
}

const tools: ToolDef[] = [
  {
    name: "about_mc_kelly",
    description:
      "Short factual introduction to Mc-Kelly Pepple: role, background and where to find his public profiles. Use it for questions about who he is.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () =>
      text(
        JSON.stringify(
          {
            name: "Mc-Kelly Pepple",
            headline: "Applied AI / AI Systems Engineer",
            background: [
              "PhD candidate with 10+ peer-reviewed papers and a COREN-registered engineer.",
              "Has been building software since 2023.",
              "Has 16 deployed AI projects, several with published evaluations that include failure analysis.",
              "Developed and deployed Nexora AI, a commercial LLM product (nexorabusinessai.com).",
            ],
            note: "This assistant only knows what is on his public portfolio. It cannot see private code, customer data or anything that is not published there.",
            links: {
              portfolio: SITE,
              github: "https://github.com/Mc-KellyTPepple",
              linkedin: "https://www.linkedin.com/in/mc-kelly-pepple-924174323/",
              googleScholar: "https://scholar.google.com/citations?user=Cuec4loAAAAJ",
            },
          },
          null,
          2,
        ),
      ),
  },
  {
    name: "list_projects",
    description:
      "List every project on the portfolio with its slug, title, one-line summary, category, year, tags and page link. Start here when a question is about his work in general.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    run: () => text(JSON.stringify(projects.map(summary), null, 2)),
  },
  {
    name: "get_project",
    description:
      "Get the full public description of one project by its slug (from list_projects), including its source repository when one is public.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", description: "Project slug, for example edgar-analyst" } },
      required: ["slug"],
      additionalProperties: false,
    },
    run: (args) => {
      const slug = asString(args.slug, 80).toLowerCase();
      const p = projects.find((x) => x.slug === slug);
      if (!p) return fail(`No project with slug "${slug}". Call list_projects to see the valid slugs.`);
      return text(JSON.stringify(detail(p), null, 2));
    },
  },
  {
    name: "search_projects",
    description:
      "Search the projects by keyword (for example RAG, evaluation, agents, on-device, vision). Returns the best matches with their descriptions.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Keywords to look for" } },
      required: ["query"],
      additionalProperties: false,
    },
    run: (args) => {
      const query = asString(args.query);
      if (!query) return fail("Give a non-empty query.");
      const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
      const scored = projects
        .map((p) => {
          const title = p.title.toLowerCase();
          const tags = p.tags.join(" ").toLowerCase();
          const body = `${p.tagline} ${p.description} ${p.category}`.toLowerCase();
          let score = 0;
          for (const w of words) {
            if (title.includes(w)) score += 5;
            if (tags.includes(w)) score += 3;
            if (body.includes(w)) score += 1;
          }
          return { p, score };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
      if (!scored.length) return text("No project matches that query. Try list_projects.");
      return text(JSON.stringify(scored.map((x) => detail(x.p)), null, 2));
    },
  },
];

export const toolList = tools.map(({ name, description, inputSchema }) => ({ name, description, inputSchema }));

export function callTool(name: string, args: unknown): ToolResult | null {
  const tool = tools.find((t) => t.name === name);
  if (!tool) return null;
  const safeArgs = args && typeof args === "object" && !Array.isArray(args) ? (args as Record<string, unknown>) : {};
  return tool.run(safeArgs);
}
