import Link from "next/link";
import type { Tool } from "@/data/site";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link href={tool.href} className="card card-hover relative flex items-center gap-4 p-4">
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[3px] border-ink text-3xl ${tool.color}`}>
        {tool.emoji}
      </span>
      <span className="min-w-0">
        <span className="block text-lg font-extrabold leading-tight">{tool.title}</span>
        <span className="block text-sm font-semibold text-ink-soft">{tool.desc}</span>
      </span>
      {tool.isNew && <span className="chip absolute -right-2 -top-3 rotate-6 bg-berry text-xs text-white">Mới</span>}
    </Link>
  );
}
