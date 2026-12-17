import "./stage.css";

const prompts = {
  hero: ["Chọn một Anh Hùng", "Xem kỹ năng, trang bị và skin của Anh Hùng."],
  outfit: ["Chọn một skin Anh Hùng", "Xem tạo hình và thuộc tính thu thập."],
  castle: ["Chọn một skin Pháo Đài", "Xem tạo hình, thuộc tính sở hữu và thuộc tính khi dùng."],
} as const;

export default function ModelPrompt({ kind }: { kind: keyof typeof prompts }) {
  const [title, description] = prompts[kind];
  return (
    <aside className="model-prompt" data-kind={kind}>
      <div className="prompt-art" aria-hidden>
        <span className="prompt-silhouette" style={{ maskImage: `url(/images/previews/art/prompt-${kind}.webp)` }}/>
        <svg className="prompt-mystery" viewBox="0 0 40 60" fill="currentColor">
          <path d="M2 16C3 6 10 1 21 1c10 0 17 6 17 15 0 8-5 12-11 16-4 3-5 5-5 9h-7c-1-8 0-11 5-16 4-4 6-6 6-11 0-4-2-7-6-7s-7 3-7 8v4L2 16Z"/>
          <path d="m18.5 44 8 7.5-8 7.5-8-7.5Z"/>
        </svg>
      </div>
      <div><h2>{title}</h2><p>{description}</p></div>
    </aside>
  );
}
