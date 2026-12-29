import { callTool, toolList } from "@/lib/mcpTools";

/**
 * A small, read-only MCP server (Streamable HTTP, stateless, JSON responses) for the portfolio.
 * AI Connect's chat element calls it from the visitor's browser, so it has to answer cross-origin requests,
 * but only for this site's own addresses. The GitHub Pages copy of the site is a static export and has no
 * server, so its chat points at this endpoint on the Vercel address.
 */

export const dynamic = "force-dynamic";

const ALLOWED_ORIGINS = new Set([
  "https://mc-kellytpepple.github.io",
  "https://mckelly-pepple.vercel.app",
  "http://localhost:3000",
]);

const MAX_BODY = 20_000;
const SERVER = { name: "mckelly-portfolio", version: "0.1.0" };

type Rpc = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

function corsHeaders(origin: string | null, requested: string | null): Record<string, string> {
  if (!origin) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers":
      requested ?? "content-type, accept, mcp-session-id, mcp-protocol-version, mcp-method, mcp-name, idempotency-key",
    "Access-Control-Expose-Headers": "mcp-session-id",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin, Access-Control-Request-Headers",
  };
}

function json(body: unknown, status: number, extra: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra },
  });
}

const rpcError = (id: Rpc["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

function handle(msg: Rpc): object | null {
  const isNotification = msg.id === undefined;
  switch (msg.method) {
    case "initialize": {
      const requested = typeof msg.params?.protocolVersion === "string" ? msg.params.protocolVersion : "2025-06-18";
      return {
        jsonrpc: "2.0",
        id: msg.id,
        result: {
          protocolVersion: requested,
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER,
          instructions:
            "Read-only facts about Mc-Kelly Pepple's public portfolio. Answer only from tool results and say so when something is not covered.",
        },
      };
    }
    case "ping":
      return isNotification ? null : { jsonrpc: "2.0", id: msg.id, result: {} };
    case "tools/list":
      return { jsonrpc: "2.0", id: msg.id, result: { tools: toolList } };
    case "tools/call": {
      const name = typeof msg.params?.name === "string" ? msg.params.name : "";
      const result = callTool(name, msg.params?.arguments);
      if (!result) return rpcError(msg.id, -32602, `Unknown tool: ${name.slice(0, 60)}`);
      return { jsonrpc: "2.0", id: msg.id, result };
    }
    default:
      if (isNotification) return null; // notifications such as notifications/initialized need no reply
      return rpcError(msg.id, -32601, "Method not found");
  }
}

export async function OPTIONS(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && !ALLOWED_ORIGINS.has(origin)) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: corsHeaders(origin, request.headers.get("access-control-request-headers")) });
}

export async function GET(request: Request) {
  const origin = request.headers.get("origin");
  const cors = origin && ALLOWED_ORIGINS.has(origin) ? corsHeaders(origin, null) : {};
  return json({ error: "This MCP server accepts POST requests only." }, 405, { Allow: "POST, OPTIONS", ...cors });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, {});
  const cors = corsHeaders(origin, null);

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(rpcError(null, -32600, "Request too large"), 413, cors);

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return json(rpcError(null, -32700, "Parse error"), 400, cors);
  }

  const batch = Array.isArray(parsed);
  const messages = (batch ? parsed : [parsed]) as Rpc[];
  if (!messages.length || messages.length > 10 || messages.some((m) => !m || typeof m !== "object" || m.jsonrpc !== "2.0")) {
    return json(rpcError(null, -32600, "Invalid request"), 400, cors);
  }

  const replies = messages.map(handle).filter((r): r is object => r !== null);
  if (!replies.length) return new Response(null, { status: 202, headers: cors });
  return json(batch ? replies : replies[0], 200, cors);
}
