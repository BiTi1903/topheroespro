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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/art/prompt-${kind}.webp`} width={336} height={336} alt="" />
      </div>
      <div><h2>{title}</h2><p>{description}</p></div>
    </aside>
  );
}
