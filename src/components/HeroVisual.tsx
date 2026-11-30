import { stackMarquee } from "@/data/profile";
import { CheckIcon, PlugIcon, SmartphoneIcon, ZapIcon } from "./Icons";
import Tilt from "./Tilt";

/*
  Hero visual: an abstract engineering workspace. A code pane (API route),
  a small live-data pane, and the delivery pipeline underneath. Pure CSS,
  no product claims, labels pulled from the real stack list.
*/

const bars = [38, 52, 44, 66, 58, 74, 62, 84, 70, 78, 90, 82];
const pipeline = ["Next.js", "Node.js API", "PostgreSQL", "Vercel"];

export default function HeroVisual() {
  return (
    <Tilt max={4} className="relative mx-auto max-w-xl lg:max-w-none">
      {/* Glow behind the window */}
      <div
        className="absolute -inset-8 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_40%,color-mix(in_oklab,var(--accent)_28%,transparent),transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="glass overflow-hidden rounded-xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
          <div className="ml-4 flex gap-1 font-mono text-[11px]">
            <span className="rounded-md bg-white/5 px-2.5 py-1 text-fg">api/orders.ts</span>
            <span className="hidden px-2.5 py-1 text-muted sm:inline">dashboard.tsx</span>
            <span className="hidden px-2.5 py-1 text-muted sm:inline">schema.prisma</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-[1.25fr_1fr]">
          {/* Code pane */}
          <pre className="overflow-hidden px-4 py-4 font-mono text-[12.5px] leading-[1.7] text-fg [mask-image:linear-gradient(90deg,#000_82%,transparent)] sm:border-r sm:border-line">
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
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-400" /> healthy
              </span>
            </div>
            <div className="flex h-20 items-end gap-1" aria-hidden="true">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="bar flex-1 rounded-sm bg-gradient-to-t from-accent/40 to-accent"
                  style={{ height: `${h}%`, "--delay": `${300 + i * 50}ms` } as React.CSSProperties}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="rounded-md border border-line bg-white/[0.03] px-2.5 py-2">
                <p className="text-muted">deploy</p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-fg">
                  <CheckIcon width={12} height={12} className="text-emerald-400" /> passing
                </p>
              </div>
              <div className="rounded-md border border-line bg-white/[0.03] px-2.5 py-2">
                <p className="text-muted">tests</p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-fg">
                  <CheckIcon width={12} height={12} className="text-emerald-400" /> green
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pipeline row */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line px-4 py-3 font-mono text-[11px] text-muted">
          {pipeline.map((step, i) => (
            <span key={step} className="inline-flex items-center gap-2">
              <span className="rounded-md border border-line px-2 py-1 text-fg">{step}</span>
              {i < pipeline.length - 1 && <span className="text-line-strong">→</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Floating technology labels, from the real stack list */}
      <Label className="-top-4 -right-3 sm:-right-8" delay="-1s" icon={<PlugIcon width={14} height={14} />} text="REST & GraphQL APIs" />
      <Label className="-bottom-5 -left-3 sm:-left-8" delay="-3s" icon={<SmartphoneIcon width={14} height={14} />} text="Flutter · iOS & Android" />
      <Label className="-bottom-5 right-6 hidden sm:flex" delay="-5s" icon={<ZapIcon width={14} height={14} />} text={`${stackMarquee[0]} · CI/CD`} />
    </Tilt>
  );
}

function Label({ className, delay, icon, text }: { className: string; delay: string; icon: React.ReactNode; text: string }) {
  return (
    <div
      className={`float glass absolute flex items-center gap-2 rounded-md px-3 py-1.5 font-mono text-[11px] text-fg shadow-lg shadow-black/40 ${className}`}
      style={{ "--delay": delay } as React.CSSProperties}
      aria-hidden="true"
    >
      <span className="text-accent">{icon}</span>
      {text}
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
const T = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-str)">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-str)">{children}</span>;
const B = ({ children }: { children: React.ReactNode }) => <span className="text-(--code-bool)">{children}</span>;
const O = ({ children }: { children: React.ReactNode }) => <span className="text-muted">{children}</span>;
