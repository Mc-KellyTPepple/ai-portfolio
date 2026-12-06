"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    initTinyGame?: () => void;
  }
}

/**
 * Mounts the replay game. The game is plain JavaScript in /public/trick.
 * onReady runs on the first load and again on every later visit to this page,
 * so the game also starts after client-side navigation. The timer is a safety
 * net: if the game has not started a few seconds after mounting, start it.
 */
export default function TinyGameMount() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const el = document.getElementById("tinyGame");
      if (el && !el.hasAttribute("data-tg-started")) window.initTinyGame?.();
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div id="tinyGame" data-base="/trick/">
        <p className="cvNote">Loading the game&hellip;</p>
      </div>
      <noscript>
        <p className="cvNote">
          The game needs JavaScript. The results table below has the same numbers.
        </p>
      </noscript>
      <Script
        src="/trick/game.js"
        strategy="afterInteractive"
        onReady={() => window.initTinyGame?.()}
      />
    </>
  );
}
