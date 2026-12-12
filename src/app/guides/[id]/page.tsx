"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/firebase-db";
import { Guide } from "./types/guide";
import LoadingState from "./components/LoadingState";
import NotFoundState from "./components/NotFoundState";
import TableOfContents from "./components/TableOfContents";
import HeroSection from "./components/HeroSection";
import GuideContent from "./components/GuideContent";
import ImageModal from "./components/ImageModal";
import RelatedGuides from "./components/RelatedGuides";

export default function GuideDetailPage() {
  const params = useParams();
  const [guide, setGuide] = useState<Guide | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalImage, setModalImage] = useState<string | null>(null);

  useEffect(() => {
    const fetchGuide = async () => {
      const id = Array.isArray(params.id) ? params.id[0] : params.id;
      if (!id) return;
      try {
        const docSnap = await getDoc(doc(db, "guides", id));
        setGuide(docSnap.exists() ? ({ id: docSnap.id, ...docSnap.data() } as Guide) : null);
      } catch (error) {
        console.error("Lỗi khi lấy bài viết:", error);
        setGuide(null);
      } finally {
        setLoading(false);
      }
    };
    fetchGuide();
  }, [params.id]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
  };

  if (loading) return <LoadingState />;
  if (!guide) return <NotFoundState />;

  const hasToc = !!guide.sections && guide.sections.length > 1;
  const hasAside = hasToc || !!guide.category;

  return (
    <>
      <HeroSection guide={guide} />
      <div className={`mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 ${hasAside ? "lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10" : ""}`}>
        <div className={hasAside ? "" : "mx-auto max-w-4xl"}>
          <GuideContent guide={guide} onImageClick={setModalImage} />
        </div>
        {hasAside && (
          <aside className="mt-8 space-y-5 lg:sticky lg:top-24 lg:mt-0 lg:self-start">
            {hasToc && <TableOfContents sections={guide.sections!} onSectionClick={scrollToSection} />}
            {guide.category && <RelatedGuides currentId={guide.id} category={guide.category} />}
          </aside>
        )}
      </div>
      <ImageModal imageUrl={modalImage} onClose={() => setModalImage(null)} />
    </>
  );
}
