import { Section } from "../types/guide";
import SubSectionItem from "./SubSectionItem";
import { FigureGrid } from "./GuideFigure";

interface SectionItemProps {
  section: Section;
  index: number;
  onImageClick: (img: string) => void;
}

export default function SectionItem({ section, index, onImageClick }: SectionItemProps) {
  return (
    <section id={section.id} className="card scroll-mt-24 p-6 sm:p-8">
      <header className="flex items-start gap-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-night font-display text-base font-bold text-gold-bright">
          {index + 1}
        </span>
        <h2 className="pt-1 font-display text-2xl font-bold leading-snug text-[#141927]">{section.title}</h2>
      </header>

      {section.content?.trim() && (
        <p className="mt-5 whitespace-pre-line text-base leading-8 text-[#3a4052]">{section.content}</p>
      )}

      {section.images && section.images.length > 0 && (
        <div className="mt-6">
          <FigureGrid images={section.images} alt={section.title} onOpen={onImageClick} />
        </div>
      )}

      {section.subSections && section.subSections.length > 0 && (
        <div className="mt-8 space-y-8 border-t border-line pt-8">
          {section.subSections.map((sub) => (
            <SubSectionItem key={sub.id} subSection={sub} onImageClick={onImageClick} />
          ))}
        </div>
      )}
    </section>
  );
}
