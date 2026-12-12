/**
 * Hiển thị nội dung bài viết dạng văn bản thô cho dễ đọc:
 * - dòng riêng dạng [TIÊU ĐỀ] → tiêu đề nhỏ
 * - các dòng bắt đầu bằng "-", "•", "*" hoặc "+" → danh sách
 * - còn lại → đoạn văn (giữ xuống dòng)
 */
type Block = { kind: "heading" | "list" | "para"; lines: string[] };

const HEADING = /^\s*\[([^\]]{2,90})\]\s*:?\s*$/;
const BULLET = /^\s*[-•*+]\s+/;

function parse(text: string): Block[] {
  const blocks: Block[] = [];
  let cur: Block | null = null;
  for (const raw of text.replace(/\r/g, "").split("\n")) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      cur = null;
      continue;
    }
    const h = line.match(HEADING);
    if (h) {
      blocks.push({ kind: "heading", lines: [h[1].trim()] });
      cur = null;
      continue;
    }
    const kind = BULLET.test(line) ? "list" : "para";
    if (!cur || cur.kind !== kind) {
      cur = { kind, lines: [] };
      blocks.push(cur);
    }
    cur.lines.push(kind === "list" ? line.replace(BULLET, "") : line);
  }
  return blocks;
}

export default function RichText({ text, className = "", size = "base" }: { text: string; className?: string; size?: "base" | "sm" }) {
  const body = size === "sm" ? "text-[15px] leading-7" : "text-base leading-8";
  return (
    <div className={`space-y-4 text-[#3a4052] ${body} ${className}`}>
      {parse(text).map((b, i) =>
        b.kind === "heading" ? (
          <h3
            key={i}
            className="!mt-7 flex items-center gap-2.5 font-display text-lg font-bold text-[#141927] first:!mt-0 before:h-4 before:w-1 before:rounded-full before:bg-gold-bright"
          >
            {b.lines[0]}
          </h3>
        ) : b.kind === "list" ? (
          <ul key={i} className="space-y-1.5 pl-1">
            {b.lines.map((l, j) => (
              <li key={j} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.8em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={i} className="whitespace-pre-line">
            {b.lines.join("\n")}
          </p>
        )
      )}
    </div>
  );
}
