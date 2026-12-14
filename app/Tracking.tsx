"use client";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { read, write } from "./model";
const id = process.env.NEXT_PUBLIC_GA_ID;
const vercel = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "1";
const enabled = vercel || !!id;
declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}
function tag(...args: unknown[]) {
  if (!id) return;
  window.dataLayer ??= [];
  // The Google tag consumes the arguments object of each gtag invocation.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
  void args;
}
export function record(
  event: "wheel_spin" | "wheel_created" | "wheel_shared",
  slug: string,
) {
  if (enabled && read("analytics") === true && window.dataLayer)
    tag("event", event, { wheel: slug });
}
export default function Tracking() {
  const [choice, set] = useState<boolean | null>();
  const path = usePathname();
  useEffect(() => {
    const v = read("analytics");
    queueMicrotask(() => set(typeof v === "boolean" ? v : null));
  }, []);
  useEffect(() => {
    if (!choice || !id) return;
    const settings = {
      send_page_view: false,
      page_location: location.origin + path,
      page_referrer: "",
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    };
    // Apply defaults before the tag initializes and can emit a page view.
    const initialize = !window.dataLayer;
    tag("set", settings);
    if (initialize) {
      tag("js", new Date());
      const script = document.createElement("script");
      script.async = true;
      script.src =
        "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
      document.head.append(script);
    }
    tag("config", id, settings);
    tag("event", "page_view", { page_location: location.origin + path });
  }, [choice, path]);
  if (!enabled || choice === undefined) return null;
  function choose(v: boolean) {
    write("analytics", v);
    set(v);
    if (choice && !v) location.reload();
  }
  if (choice === null)
    return createPortal(
      <aside className="consent" aria-label="Analytics preferences">
        <p>
          {id ? "Allow Google Analytics cookies" : "Allow optional analytics"}{" "}
          to measure visits and wheel spins?{" "}
          <Link href="/privacy">Privacy Policy</Link>
        </p>
        <div>
          <button onClick={() => choose(true)}>Accept</button>
          <button onClick={() => choose(false)}>Decline</button>
        </div>
      </aside>,
      document.body,
    );
  return (
    <>
      {choice && vercel && (
        <Analytics
          beforeSend={(e) => ({
            ...e,
            url: location.origin + location.pathname,
          })}
        />
      )}
      <button onClick={() => choose(!choice)}>
        Turn analytics {choice ? "off" : "on"}
      </button>
    </>
  );
}
