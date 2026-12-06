"use client";

import Script from "next/script";

declare global {
  interface Window {
    initTinyGame?: () => void;
  }
}

/**
 * Mounts the replay game. The game is plain JavaScript in /public/trick.
 * onReady runs on the first load and again on every later visit to this page,
 * so the game also starts after client-side navigation.
 */
export default function TinyGameMount() {
  return (
    <>
      <div id="tinyGame" data-base="/trick/" />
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
