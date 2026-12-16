"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Chatbot = dynamic(() => import("./Chatbot"), { ssr: false });

export default function DeferredChatbot() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const activate = () => setReady(true);

    const events = ["pointerdown", "keydown", "scroll"] as const;
    events.forEach((ev) =>
      window.addEventListener(ev, activate, { once: true, passive: true })
    );

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId = 0;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(activate, { timeout: 3500 });
    } else {
      timerId = setTimeout(activate, 3000);
    }

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, activate));
      if (idleId && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      }
      if (timerId) clearTimeout(timerId);
    };
  }, [ready]);

  return ready ? <Chatbot /> : null;
}
