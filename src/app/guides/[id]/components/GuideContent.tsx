import RichText from "./RichText";
import { Guide } from "../types/guide";
import ImageGallery from "./ImageGallery";
import UpdateSections from "@/components/updates/UpdateSections";
import SectionItem from "./SectionItem";

interface GuideContentProps {
  guide: Guide;
  onImageClick: (img: string) => void;
}

export default function GuideContent({ guide, onImageClick }: GuideContentProps) {
  return (
    <div className="min-w-0 space-y-8">
      {(guide.description?.trim() || guide.content?.trim() || guide.mainContentImages?.length) && (
        <article className="card p-6 sm:p-8">
          {guide.description?.trim() && (
            <p className="whitespace-pre-line border-l-2 border-gold-bright pl-4 text-lg font-medium leading-8 text-ink">
              {guide.description}
            </p>
          )}
          {guide.content?.trim() && (
            <RichText text={guide.content} className={guide.description?.trim() ? "mt-6" : ""} />
          )}
          {guide.mainContentImages && guide.mainContentImages.length > 0 && (
            <div className="mt-6">
              <ImageGallery images={guide.mainContentImages} title={guide.title} onImageClick={onImageClick} />
            </div>
          )}
        </article>
      )}

      {guide.layout ? <UpdateSections layout={guide.layout} sections={guide.sections ?? []} onOpen={onImageClick}/> : guide.sections?.map((section, idx) => (
        <SectionItem key={section.id} section={section} index={idx} onImageClick={onImageClick} />
      ))}
    </div>
  );
}
