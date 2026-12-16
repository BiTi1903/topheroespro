import { ChevronDown } from "lucide-react";
import { FigureGrid } from "@/app/guides/[id]/components/GuideFigure";
import RichText from "@/app/guides/[id]/components/RichText";
import type { Section } from "@/app/guides/[id]/types/guide";
import type { UpdateLayout } from "./layouts";
import "./updates.css";

export default function UpdateSections({ layout, sections, onOpen }: {
  layout: UpdateLayout; sections: Section[]; onOpen: (image: string) => void;
}) {
  if (!sections.length) return null;
  return <div className="update-sections" data-layout={layout}>
    {sections.map((section, index) => {
      const body = <>
        {section.content && <RichText text={section.content}/>}
        {!!section.images?.length && <FigureGrid images={section.images} alt={section.title} onOpen={onOpen}/>}
      </>;
      if (layout === "faq") return <details key={section.id}>
        <summary>{section.title}<ChevronDown size={18}/></summary>
        {body}
      </details>;
      return <section key={section.id}>
        {layout === "steps" && <span className="update-number">{index+1}</span>}
        {section.label && (layout === "patch" || layout === "timeline") && <small>{section.label}</small>}
        <h2>{section.title}</h2>
        {body}
      </section>;
    })}
  </div>;
}
