import { stackMarquee } from "@/data/profile";

/* Mono technology ticker with hairlines; the list is doubled so the loop is seamless. */
export default function Ticker() {
  const items = [...stackMarquee, ...stackMarquee];
  return (
    <div className="ticker border-t border-line py-3" aria-hidden="true">
      <div className="ticker-track font-mono text-xs tracking-[0.1em] text-muted uppercase">
        {items.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-5">{item}</span>
            <span className="text-accent">+</span>
          </span>
        ))}
      </div>
    </div>
  );
}
