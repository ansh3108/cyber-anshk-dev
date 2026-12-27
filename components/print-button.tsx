"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="brutal brutal-press w-fit inline-flex items-center gap-2.5 px-5 py-3 bg-sun font-mono text-[11px] font-bold uppercase tracking-widest print:hidden"
    >
      <Printer size={16} strokeWidth={2.5} />
      Print / Save as PDF
    </button>
  );
}
