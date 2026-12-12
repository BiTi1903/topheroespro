import ReactDOM from "react-dom";
import HomePortal from "@/components/home/HomePortal";

export default function HomePage() {
  // tải sớm ảnh bìa (phần tử lớn nhất màn hình đầu)
  ReactDOM.preload("/images/art/hero-adventure-960.webp", {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: "/images/art/hero-adventure-960.webp 960w, /images/art/hero-adventure-1600.webp 1600w",
    imageSizes: "(min-width: 1024px) 600px, 90vw",
  });
  return <HomePortal />;
}
