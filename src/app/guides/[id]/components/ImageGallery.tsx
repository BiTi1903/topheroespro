import { FigureGrid } from "./GuideFigure";

interface ImageGalleryProps {
  images: string[];
  title: string;
  onImageClick: (img: string) => void;
}

export default function ImageGallery({ images, title, onImageClick }: ImageGalleryProps) {
  return <FigureGrid images={images} alt={title} onOpen={onImageClick} />;
}
