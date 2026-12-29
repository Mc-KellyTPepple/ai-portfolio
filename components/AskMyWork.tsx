"use client";

import { createElement, useEffect, useState } from "react";
import Script from "next/script";

// The chat element comes from TensorPass AI Connect (open source, Apache-2.0). Its script is pinned to one exact
// version so the page cannot change under me. Answers run on the visitor's own AI account, so this site holds no
// model key and pays nothing per answer.
const ELEMENTS_SRC = "https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1.27/dist/aiconnect-elements.js";

// Always the Vercel address, because the GitHub Pages copy of the site is static and has no server.
const MCP_URL = "https://mckelly-pepple.vercel.app/api/mcp";

// A TensorPass site key is public by design (it sits in the page's code and grants no access by itself).
// It was created for the main address and only works from that domain, so it is used only there.
const SITE_KEY = "tpk_6321XzV3Kx6Z1Orbh6Gx7eXR";
const SITE_KEY_HOST = "mc-kellytpepple.github.io";

const SYSTEM =
  "You answer questions about Mc-Kelly Pepple's public portfolio, for people deciding whether to work with him. " +
  "Use the tools to look facts up before you answer. Answer only from what the tools return, and say plainly when " +
  "something is not covered. Never invent numbers, results or experience. Keep answers short, and give the link to " +
  "the project page when you mention a project.";

export default function AskMyWork() {
  // The script reads its settings when it loads, so it is added only after the page knows which address it is on.
  const [siteKey, setSiteKey] = useState<string | null>(null);
  useEffect(() => {
    setSiteKey(window.location.hostname === SITE_KEY_HOST ? SITE_KEY : "");
  }, []);

  return (
    <>
      {siteKey !== null && (
        <Script src={ELEMENTS_SRC} strategy="afterInteractive" {...(siteKey ? { "data-site-key": siteKey } : {})} />
      )}
      {createElement("aiconnect-chat", { variant: "inline", mcp: MCP_URL, system: SYSTEM })}
    </>
  );
}
