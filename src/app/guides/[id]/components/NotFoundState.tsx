import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFoundState() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-night px-4 pt-20 text-center text-white">
      <div>
        <FileQuestion className="mx-auto h-12 w-12 text-gold-bright" />
        <h2 className="mt-4 font-display text-2xl font-bold text-[#f7efdc]">Không tìm thấy bài viết</h2>
        <p className="mt-2 text-white/60">Bài viết này không tồn tại hoặc đã bị xóa.</p>
        <Link href="/" className="btn-fantasy-gold mt-6">Về trang chủ</Link>
      </div>
    </div>
  );
}
