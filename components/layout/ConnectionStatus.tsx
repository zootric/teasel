"use client";

import { useEffect, useState } from "react";
import { AlertIcon, CheckIcon } from "@/components/icons";

type State = "online" | "offline" | "back";

/**
 * Global connection notice (COPY.md 2.11). Offline: a raised strip at the bottom of the screen says so and
 * stays until the connection returns, and everything already on screen stays put. Back online: a short
 * confirmation that clears itself after three seconds. Respects the iOS home indicator via safe-area.
 */
export function ConnectionStatus() {
  const [state, setState] = useState<State>("online");

  useEffect(() => {
    let timer: number | undefined;
    const goOffline = () => {
      window.clearTimeout(timer);
      setState("offline");
    };
    const goOnline = () => {
      setState("back");
      timer = window.setTimeout(() => setState("online"), 3000);
    };
    if (!navigator.onLine) goOffline();
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  if (state === "online") return null;
  const offline = state === "offline";

  return (
    <div
      role="status"
      aria-live="polite"
      className="anim-panel fixed inset-x-0 bottom-0 z-[70] flex justify-center px-5 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <p
        className={`type-small flex max-w-[60ch] items-start gap-2 rounded bg-raised px-4 py-3 ${
          offline ? "text-warning" : "text-success"
        }`}
      >
        {offline ? <AlertIcon size={16} className="mt-0.5 shrink-0" /> : <CheckIcon size={16} className="mt-0.5 shrink-0" />}
        <span>
          {offline
            ? "You are offline. What you see is saved on this device, and new pages will load when you reconnect."
            : "Back online."}
        </span>
      </p>
    </div>
  );
}
