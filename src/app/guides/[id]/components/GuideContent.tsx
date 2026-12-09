import { BookOpen } from "lucide-react";
import { Guide } from "../types/guide";
import ImageGallery from "./ImageGallery";
import SectionItem from "./SectionItem";
import RelatedGuidesSidebar from "./RelatedGuidesSidebar ";

interface GuideContentProps {
  guide: Guide;
  onImageClick: (img: string) => void;
}

export default function GuideContent({ guide, onImageClick }: GuideContentProps) {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-8">
      {/* Description */}
      {guide.description && guide.description.trim() !== "" && (
        <div className="mx-auto mb-10 max-w-4xl rounded-3xl bg-white/90 p-6 shadow-[0_8px_28px_rgba(30,27,46,0.06)] sm:p-8">
          <p className="whitespace-pre-line text-base font-medium leading-relaxed text-[#1e1b2e] sm:text-lg">
            {guide.description}
          </p>
        </div>
      )}

      {/* Main Content */}
      {guide.content && guide.content.trim() !== "" && (
        <div className="mb-8 space-y-6">
          <div className="mx-auto max-w-5xl rounded-3xl bg-white/90 p-6 shadow-[0_8px_28px_rgba(30,27,46,0.06)] sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-100 text-[#9c5f08]">
                <BookOpen className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-bold text-[#1e1b2e]">Nội Dung Chính</h3>
            </div>
            <p className="whitespace-pre-line text-base leading-relaxed text-[#1e1b2e]/90 sm:text-lg">
              {guide.content}
            </p>
          </div>

          {guide && guide.category && (
            <RelatedGuidesSidebar currentGuideId={guide.id} category={guide.category} />
          )}
        </div>
      )}

      {/* Main Content Images */}
      {guide.mainContentImages && guide.mainContentImages.length > 0 && (
        <div className="mb-8">
          <ImageGallery images={guide.mainContentImages} title={guide.title} onImageClick={onImageClick} />
        </div>
      )}

      {/* Sections */}
      {guide.sections && guide.sections.length > 0 && (
        <div className="mt-8 space-y-12">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold text-gold-gradient">Chi Tiết Hướng Dẫn</h2>
            <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-[#f5b82e] to-[#c98212]" />
          </div>

          {guide.sections.map((section, idx) => (
            <SectionItem key={section.id} section={section} index={idx} onImageClick={onImageClick} />
          ))}
        </div>
      )}
    </div>
  );
}