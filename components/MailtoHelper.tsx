"use client";

import { useEffect, useState } from "react";

type Note = { to: string; gmail: string } | null;

function parse(href: string): Note {
  try {
    const url = new URL(href);
    const to = decodeURIComponent(url.pathname);
    const subject = url.searchParams.get("subject") ?? "";
    const body = url.searchParams.get("body") ?? "";
    const gmail =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(to)}` +
      (subject ? `&su=${encodeURIComponent(subject)}` : "") +
      (body ? `&body=${encodeURIComponent(body)}` : "");
    return { to, gmail };
  } catch {
    return null;
  }
}

/**
 * Email links do nothing on computers without a mail app. When a visitor clicks any mailto link,
 * this still lets the link try to open their mail app, copies the address, and shows a short note
 * with the address and a webmail fallback. Mounted once in the root layout.
 */
export default function MailtoHelper() {
  const [note, setNote] = useState<Note>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onClick = (event: MouseEvent) => {
      const el = (event.target as HTMLElement | null)?.closest?.("a[href^='mailto:']") as HTMLAnchorElement | null;
      if (!el) return;
      const parsed = parse(el.href);
      if (!parsed) return;
      try {
        void navigator.clipboard?.writeText(parsed.to);
      } catch {
        // Clipboard not available; the address is still shown in the note.
      }
      setNote(parsed);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setNote(null), 12000);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!note) return null;
  return (
    <div className="mailNote" role="status">
      <p>
        Email app did not open? My address, <strong>{note.to}</strong>, is copied.{" "}
        <a href={note.gmail} target="_blank" rel="noopener noreferrer">
          Write in Gmail<span className="srOnly"> (opens in a new tab)</span>
        </a>
      </p>
      <button type="button" onClick={() => setNote(null)} aria-label="Close">
        &times;
      </button>
    </div>
  );
}
