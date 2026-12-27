import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Lost in the void",
  description: "This page does not exist. Probably a bad trace.",
};

export default function NotFound() {
  return (
    <div className="pt-10 md:pt-16 mb-10 w-full min-h-[65vh] flex flex-col justify-center">
      {/* Sticker */}
      <span className="brutal-sm bg-ink text-paper font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 -rotate-2 w-fit mb-6">
        [ Error 404 ]
      </span>

      {/* Big number */}
      <div className="font-display uppercase leading-[0.85] tracking-tight text-[clamp(5rem,18vw,11rem)] flex flex-wrap items-baseline gap-x-1 select-none">
        <span className="text-grape" style={{ textShadow: "6px 6px 0 var(--color-ink)" }}>
          4
        </span>
        <span className="text-flamingo" style={{ textShadow: "6px 6px 0 var(--color-ink)" }}>
          0
        </span>
        <span className="text-neon" style={{ textShadow: "6px 6px 0 var(--color-ink)" }}>
          4
        </span>
      </div>

      <h1 className="font-display uppercase text-2xl md:text-4xl tracking-tight mt-6">
        This trace dead-ended.
      </h1>
      <p className="font-mono text-[11px] md:text-xs font-bold uppercase tracking-widest text-ink/60 mt-3 max-w-[42ch] leading-relaxed">
        The page you&apos;re looking for got lost in the routing layer (or never
        existed in the first place).
      </p>

      {/* Terminal card */}
      <div className="brutal bg-surface mt-8 w-full max-w-md">
        <div className="bg-ink text-paper border-b-4 border-ink px-4 py-2.5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest">
          <span className="w-2.5 h-2.5 rounded-full bg-flamingo inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-sun inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-acid inline-block" />
          <span className="ml-1.5">ansh@bengaluru: ~</span>
        </div>
        <div className="px-4 py-3.5 font-mono text-xs font-bold leading-relaxed">
          <p>
            <span className="text-grape">$</span> curl anshk.tech/this-page
          </p>
          <p className="text-flamingo mt-1">404 Not Found</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 mt-9">
        <Link
          href="/"
          className="brutal brutal-press inline-flex items-center gap-2 bg-sun text-void px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} strokeWidth={2.5} />
          Back home
        </Link>
        <Link
          href="/projects"
          className="brutal brutal-press inline-flex items-center gap-2 bg-surface text-ink px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-widest"
        >
          See projects
          <ArrowUpRight size={16} strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  );
}
