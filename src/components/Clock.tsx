"use client";

import { useEffect, useState } from "react";

/* Local time in the owner's time zone. Renders a placeholder on the server so hydration always matches. */
export default function Clock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span className="font-mono text-xs text-fg tabular-nums">
      {time} <span className="text-muted">{label}</span>
    </span>
  );
}
