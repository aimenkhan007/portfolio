"use client";

import { useEffect, useState } from "react";

/*
  Local time in Aimen's time zone. The server renders the fixed offset ("UTC+5"),
  which is true at any moment and is what scrapers and link previews read; the
  browser then swaps in the current time.
*/
export default function Clock({ timeZone, label, offset }: { timeZone: string; label: string; offset: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span className="font-mono text-xs text-fg tabular-nums">
      {time ? `${time} ` : ""}
      <span className="text-muted">
        {label} · {offset}
      </span>
    </span>
  );
}
