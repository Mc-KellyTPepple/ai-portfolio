"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  /** Base URL of the Render service, without a trailing slash. Calls /health from the browser. */
  apiUrl?: string;
  /** Text under the status title, e.g. "Plant model · Render". */
  label?: string;
  /**
   * Id of a service listed in /api/ping. The check then runs on the server, so it works for
   * apps without CORS or a health endpoint and reports the real HTTP status.
   */
  probe?: string;
  /** Called each time the service is confirmed online. */
  onOnline?: () => void;
  /** Text shown once the service is online (defaults to a health-check message). */
  readyText?: string;
};

type Phase = "checking" | "online" | "offline";

const ATTEMPT_TIMEOUT_MS = 15_000;
const TOTAL_BUDGET_MS = 120_000;
const RETRY_GAP_MS = 2_500;
const SLOW_AFTER_SECONDS = 4;

// Same list as app/api/ping/route.ts. Only used when that route does not exist (static backup host).
const PROBE_URLS: Record<string, string> = {
  plant: "https://plant-disease-diagnosis-alvy.onrender.com/",
  animal: "https://my-first-ai-image-classifier.onrender.com/",
  rag: "https://rag-api-c6b1.onrender.com/health",
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * "verified"  - CORS read succeeded and the API answered { status: "ok" }.
 * "reachable" - the server answered, but the browser could not read the body
 *               (CORS not enabled on the API yet), so we only know it is up.
 * "down"      - no usable answer within this attempt.
 */
async function ping(
  apiUrl: string | undefined,
  probe: string | undefined,
  signal: AbortSignal,
): Promise<"verified" | "reachable" | "down"> {
  if (probe) {
    try {
      const res = await fetch(`/api/ping?t=${encodeURIComponent(probe)}`, {
        cache: "no-store",
        signal,
      });
      const body = (await res.json().catch(() => null)) as { up?: unknown } | null;
      // The backup copy of the site is a static host with no /api/ping. Ask the service directly instead.
      if (res.status === 404 && body === null && PROBE_URLS[probe]) {
        await fetch(PROBE_URLS[probe], { mode: "no-cors", cache: "no-store", signal });
        return "reachable";
      }
      return res.ok && body?.up === true ? "verified" : "down";
    } catch {
      return "down";
    }
  }
  const url = `${apiUrl ?? ""}/health`;
  try {
    const res = await fetch(url, { cache: "no-store", signal });
    if (!res.ok) return "down";
    const body: unknown = await res.json().catch(() => null);
    const obj =
      typeof body === "object" && body !== null
        ? (body as { status?: unknown; ok?: unknown })
        : {};
    return obj.status === "ok" || obj.ok === true ? "verified" : "down";
  } catch {
    if (signal.aborted) return "down";
    try {
      await fetch(url, { mode: "no-cors", cache: "no-store", signal });
      return "reachable";
    } catch {
      return "down";
    }
  }
}

export default function ServiceStatus({
  apiUrl,
  label = "Reminder API · Render",
  probe,
  onOnline,
  readyText,
}: Props) {
  const [phase, setPhase] = useState<Phase>("checking");
  const [elapsed, setElapsed] = useState(0);
  const [verified, setVerified] = useState(false);
  const runId = useRef(0);
  const onOnlineRef = useRef(onOnline);
  useEffect(() => {
    onOnlineRef.current = onOnline;
  });

  const run = useCallback(async () => {
    const id = ++runId.current;
    const startedAt = Date.now();

    while (runId.current === id && Date.now() - startedAt < TOTAL_BUDGET_MS) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);
      const result = await ping(apiUrl, probe, controller.signal);
      clearTimeout(timer);
      if (runId.current !== id) return;

      if (result !== "down") {
        setVerified(result === "verified");
        setElapsed(Math.round((Date.now() - startedAt) / 1000));
        setPhase("online");
        onOnlineRef.current?.();
        return;
      }
      await sleep(RETRY_GAP_MS);
    }
    if (runId.current === id) setPhase("offline");
  }, [apiUrl, probe]);

  const retry = () => {
    setPhase("checking");
    setElapsed(0);
    void run();
  };

  // Visiting the page wakes the server in the background, so it is
  // usually warm by the time the visitor has read the page.
  // Only a real, visible visitor wakes it: crawlers, headless browsers and tabs opened in the background (prefetch, link previews)
  // do not, and it never pings again after it has come online, so the server falls asleep again 15 minutes after the visitor leaves.
  useEffect(() => {
    const robot = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit/i.test(navigator.userAgent) || navigator.webdriver;
    if (robot) return;
    let start: ReturnType<typeof setTimeout> | undefined;
    const begin = () => {
      document.removeEventListener("visibilitychange", onVisible);
      start = setTimeout(() => void run(), 0);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") begin();
    };
    if (document.visibilityState === "visible") begin();
    else document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      if (start) clearTimeout(start);
      runId.current += 1;
    };
  }, [run]);

  useEffect(() => {
    if (phase !== "checking") return;
    const tick = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(tick);
  }, [phase]);

  const waking = phase === "checking" && elapsed >= SLOW_AFTER_SECONDS;
  const state = waking ? "waking" : phase;

  const title = {
    checking: "Contacting the server…",
    waking: "Waking the server up…",
    online: "Server is online",
    offline: "Server didn't respond",
  }[state];

  const detail = {
    checking: "Sending a quick health check.",
    waking:
      "The backend sleeps when idle. A cold start usually takes 30 to 60 seconds. This page stays available the whole time.",
    online:
      readyText ??
      (verified
        ? "Health check passed. The API is ready for testing."
        : "The API answered. It is ready for testing."),
    offline:
      "It did not wake within two minutes. This can happen after a long idle period. Try again, or get in touch and I will look at it.",
  }[state];

  return (
    <div className="htStatus" data-state={state} role="status" aria-live="polite">
      <div className="htStatusTop">
        <span className="htStatusDot" aria-hidden="true" />
        <div>
          <p className="htStatusTitle">{title}</p>
          <p className="htStatusLabel">{label}</p>
        </div>
        {phase === "checking" && (
          <span className="htStatusTimer" aria-hidden="true">
            {elapsed}s
          </span>
        )}
      </div>

      {phase === "checking" && <div className="htStatusBar" aria-hidden="true" />}

      <p className="htStatusDetail">{detail}</p>

      {phase !== "checking" && (
        <button type="button" className="htStatusBtn" onClick={retry}>
          Check again
        </button>
      )}
    </div>
  );
}
