"use client";

import { createElement } from "react";
import Script from "next/script";

// The chat element comes from TensorPass AI Connect (open source, Apache-2.0). Its script is pinned to one exact
// version so the page cannot change under me. Answers run on the visitor's own AI account, so this site holds no
// model key and pays nothing per answer.
const ELEMENTS_SRC = "https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1.27/dist/aiconnect-elements.js";

// Always the Vercel address, because the GitHub Pages copy of the site is static and has no server.
const MCP_URL = "https://mckelly-pepple.vercel.app/api/mcp";

// A TensorPass site key is public by design (it sits in the page). Left empty until one is created for this domain.
const SITE_KEY = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY ?? "";

const SYSTEM =
  "You answer questions about Mc-Kelly Pepple's public portfolio, for people deciding whether to work with him. " +
  "Use the tools to look facts up before you answer. Answer only from what the tools return, and say plainly when " +
  "something is not covered. Never invent numbers, results or experience. Keep answers short, and give the link to " +
  "the project page when you mention a project.";

export default function AskMyWork() {
  return (
    <>
      <Script src={ELEMENTS_SRC} strategy="afterInteractive" {...(SITE_KEY ? { "data-site-key": SITE_KEY } : {})} />
      {createElement("aiconnect-chat", { variant: "inline", mcp: MCP_URL, system: SYSTEM })}
    </>
  );
}
