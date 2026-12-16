"use client";

import { usePathname } from "next/navigation";
import { SITE } from "@/data/site";
import Brand from "./Brand";

export function SiteCredits() {
  return (
    <footer className="site-credits">
      <div>
        <Brand />
        <p>{SITE.name} là cẩm nang do cộng đồng cập nhật, không phải trang chính thức của Top Heroes.
          Bản quyền hình ảnh và nhân vật thuộc về chủ sở hữu tương ứng.
          Trang không thu thập mật khẩu game. Trang dùng Google Analytics và lưu thông tin bạn cung cấp khi đăng ký hoặc đăng bài.</p>
        <nav aria-label="Liên hệ">
          <a href="https://www.tiktok.com/@topheroespro" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2h3.6c.3 3.1 2 5 5.4 5.4V11c-2.1 0-4-.6-5.4-1.8v6.3a7 7 0 1 1-7.9-6.9v3.7a3.4 3.4 0 1 0 4.3 3.2Z"/>
            </svg>
            TikTok @topheroespro
          </a>
        </nav>
      </div>
    </footer>
  );
}

export default function Footer() {
  // The last slide includes the credits so they don't create an extra scroll stop.
  return usePathname() === "/" ? null : <SiteCredits />;
}
