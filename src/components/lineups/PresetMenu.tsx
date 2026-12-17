import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Swords } from "lucide-react";
import { heroThumb } from "@/data/heroes";
import { lineupHeroes, presetName, teamSlots, type Lineup } from "@/data/lineups";

interface Props {
  options: Lineup[];
  current?: Lineup;
  title: string;
  choose: (team: Lineup) => void;
}

export default function PresetMenu({ options, current, title, choose }: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const open = cursor !== null;
  const selected = options.findIndex(item => item.id === current?.id);
  const show = () => setCursor(Math.max(0, selected));

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !trigger.current?.parentElement?.contains(event.target)) setCursor(null);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    if (cursor !== null) {
      list.current?.focus({ preventScroll: true });
      list.current?.children[cursor]?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [cursor]);

  function close() {
    setCursor(null);
    trigger.current?.focus({ preventScroll: true });
  }
  function select(item: Lineup) {
    close();
    if (item.id !== current?.id) choose(item);
  }

  return (
    <div className="preset" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setCursor(null);
    }}>
      <button className="preset-trigger" type="button" ref={trigger}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? id : undefined}
        onClick={() => open ? close() : show()}
        onKeyDown={event => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            show();
          }
        }}>
        <Swords size={20} aria-hidden/>
        <span><small>Đội Hình Phổ Biến</small><strong>{title}</strong></span>
        <ChevronDown size={17} aria-hidden/>
      </button>
      {open && (
        <div ref={list} className="preset-list" id={id} tabIndex={-1} role="listbox"
          aria-label="Đội Hình Phổ Biến" aria-activedescendant={id + "-" + cursor}
          onKeyDown={event => {
            switch (event.key) {
              case "Escape": close(); break;
              case "ArrowDown": setCursor((cursor + 1) % options.length); break;
              case "ArrowUp": setCursor((cursor + options.length - 1) % options.length); break;
              case "Home": setCursor(0); break;
              case "End": setCursor(options.length - 1); break;
              case "Enter": case " ": select(options[cursor]); break;
              default: return;
            }
            event.preventDefault();
            event.stopPropagation();
          }}>
          {options.map((item, index) => (
            <div role="option" id={id + "-" + index} key={item.id}
              aria-selected={index === selected} data-highlight={index === cursor}
              onMouseDown={event => event.preventDefault()} onClick={() => select(item)}>
              <span>{presetName(item)}</span>
              <span className="preset-party" aria-hidden>
                {lineupHeroes(teamSlots(item)).map(hero => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={hero.id} src={heroThumb(hero, true)} alt="" width={30} height={30}/>
                ))}
              </span>
              {index === selected && <Check size={16} aria-hidden/>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
