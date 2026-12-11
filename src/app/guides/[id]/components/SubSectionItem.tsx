import { SubSection } from "../types/guide";
import { FigureGrid } from "./GuideFigure";

interface SubSectionItemProps {
  subSection: SubSection;
  onImageClick: (img: string) => void;
}

export default function SubSectionItem({ subSection, onImageClick }: SubSectionItemProps) {
  return (
    <div id={subSection.id} className="scroll-mt-28 border-l-2 border-gold-bright/60 pl-5">
      <h3 className="font-display text-lg font-bold text-[#141927] sm:text-xl">{subSection.title}</h3>
      {subSection.content?.trim() && (
        <p className="mt-2 whitespace-pre-line text-[15px] leading-7 text-[#3a4052]">{subSection.content}</p>
      )}
      {subSection.images && subSection.images.length > 0 && (
        <div className="mt-4">
          <FigureGrid images={subSection.images} alt={subSection.title} onOpen={onImageClick} />
        </div>
      )}
    </div>
  );
}
