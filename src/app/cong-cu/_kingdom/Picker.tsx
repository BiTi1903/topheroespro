import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Picture from "./Picture";

export default function Picker<T extends { name: string; art: string }>({
  items,
  label,
  current,
  choose,
  title,
}: {
  items: T[];
  label: (item: T) => string;
  current: T | undefined;
  choose: (item: T) => void;
  title: string;
}) {
  const { t } = useLanguage();
  const list = useRef<HTMLDivElement>(null);
  const selected = current?.name;
  const first = items[0]?.name;
  // Keep the item visible when a linked building, villager or set changes the selection.
  useEffect(() => {
    const box = list.current;
    const item = box?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!item || !box) return;
    const y = item.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (y < 0 || y + item.offsetHeight > box.clientHeight) box.scrollTop += y - 6;
  }, [selected, first, items.length]);
  function pick(x: T) {
    choose(x);
    const detail = list.current?.parentElement?.nextElementSibling;
    if (detail && window.innerWidth <= 980 && detail.getBoundingClientRect().top > window.innerHeight * 0.64) {
      detail.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }
  return (
    <section className="card kd-panel">
      <div className="kd-tools">
        <h2>{title}</h2>
        <span className="kd-tag">
          {items.length} {t("results", "kết quả")}
        </span>
      </div>
      {items.length ? (
        <div ref={list} className="kd-picks" key={first + "-" + items.length}>
          {items.map((x) => (
            <button
              type="button"
              aria-pressed={x.name === selected}
              key={x.name}
              onClick={() => pick(x)}
              title={x.name}
            >
              <Picture id={x.art} size={64} />
              {label(x)}
            </button>
          ))}
        </div>
      ) : (
        <p className="kd-note">
          {t("No results. Try another keyword or filter.", "Chưa có kết quả. Thử đổi từ khóa hoặc bộ lọc.")}
        </p>
      )}
    </section>
  );
}
