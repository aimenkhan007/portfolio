import { stackMarquee } from "@/data/profile";

/*
  Hero visual: an abstract engineering workspace drawn with hairlines and
  monospace type. Code pane (API route), a throughput pane, and the delivery
  pipeline. No product claims; labels come from the real stack list.
*/

const bars = [38, 52, 44, 66, 58, 74, 62, 84, 70, 78, 90, 82];
const pipeline = ["Next.js", "Node.js API", "PostgreSQL", "Vercel"];
const labels = ["REST & GraphQL APIs", "Flutter · iOS & Android", `${stackMarquee[0]} · CI/CD`];

export default function HeroVisual() {
  return (
    <div className="border border-line bg-surface">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px]">
        <div className="flex gap-4">
          <span className="text-fg">api/orders.ts</span>
          <span className="hidden text-muted sm:inline">dashboard.tsx</span>
          <span className="hidden text-muted sm:inline">schema.prisma</span>
        </div>
        <span className="text-muted">TS · utf-8 · 6 ln</span>
      </div>

      <div className="grid sm:grid-cols-[1.25fr_1fr]">
        {/* Code pane */}
        <pre className="overflow-hidden px-4 py-4 font-mono text-[12px] leading-[1.75] text-fg [mask-image:linear-gradient(90deg,#000_84%,transparent)] sm:border-r sm:border-line">
          <code>
            <L n={1}><K>export async function</K> <F>POST</F><O>(</O><V>req</V><O>: </O><T>Request</T><O>) {"{"}</O></L>
            <L n={2}>{"  "}<K>const</K> <V>order</V> <O>=</O> <V>schema</V><O>.</O><F>parse</F><O>(</O><K>await</K> <V>req</V><O>.</O><F>json</F><O>());</O></L>
            <L n={3}>{"  "}<K>const</K> <V>saved</V> <O>=</O> <K>await</K> <V>db</V><O>.</O><V>order</V><O>.</O><F>create</F><O>({"{"} </O><V>data</V><O>: </O><V>order</V><O> {"}"});</O></L>
            <L n={4}>{"  "}<K>await</K> <V>queue</V><O>.</O><F>publish</F><O>(</O><S>&quot;order.created&quot;</S><O>, </O><V>saved</V><O>);</O></L>
            <L n={5}>{"  "}<K>return</K> <T>Response</T><O>.</O><F>json</F><O>(</O><V>saved</V><O>, {"{"} </O><V>status</V><O>: </O><B>201</B><O> {"}"});</O></L>
            <L n={6}><O>{"}"}</O></L>
          </code>
        </pre>

        {/* Data pane */}
        <div className="flex flex-col gap-3 border-t border-line p-4 sm:border-t-0">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
            <span>throughput · 30d</span>
            <span className="inline-flex items-center gap-1.5 text-fg">
              <span className="size-1.5 bg-accent" aria-hidden="true" /> healthy
            </span>
          </div>
          <div className="flex h-20 items-end gap-px border-b border-line" aria-hidden="true">
            {bars.map((h, i) => (
              <span key={i} className="bar flex-1 bg-fg/80" style={{ height: `${h}%`, "--delay": `${300 + i * 50}ms` } as React.CSSProperties} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-px font-mono text-[11px]">
            <div className="border border-line px-2.5 py-2">
              <p className="text-muted">deploy</p>
              <p className="mt-0.5 text-fg">[ok] passing</p>
            </div>
            <div className="border border-line px-2.5 py-2">
              <p className="text-muted">tests</p>
              <p className="mt-0.5 text-fg">[ok] green</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline row */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line px-4 py-3 font-mono text-[11px] text-muted">
        {pipeline.map((step, i) => (
          <span key={step} className="inline-flex items-center gap-2">
            <span className="text-fg">{step}</span>
            {i < pipeline.length - 1 && <span aria-hidden="true">→</span>}
          </span>
        ))}
      </div>

      {/* Stack labels */}
      <ul className="grid border-t border-line font-mono text-[11px] sm:grid-cols-3" aria-label="Focus areas">
        {labels.map((text, i) => (
          <li key={text} className={`px-4 py-2.5 text-muted ${i > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : ""}`}>
            <span className="mr-2 text-accent">+</span>
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}

function L({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="flex">
      <span className="w-6 shrink-0 select-none text-muted/50">{n}</span>
      <span className="whitespace-pre">{children}</span>
    </span>
  );
}
const K = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-kw)">{children}</span>;
const V = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-var)">{children}</span>;
const F = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-fn)">{children}</span>;
const T = ({ children }: { children: React.ReactNode }) => <span className="text-muted">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-str)">{children}</span>;
const B = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-bool)">{children}</span>;
const O = ({ children }: { children: React.ReactNode }) => <span className="text-muted">{children}</span>;
