"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Castle, Compass, Swords, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const steps = [
  {
    title: ["Build your castle", "Xây pháo đài"], icon: Castle,
    text: ["Upgrade your Castle, Research Cottage, Training Ground and League Barracks first. Save less urgent buildings for later.",
      "Ưu tiên nâng Pháo Đài, Viện Nghiên Cứu, Sân Tập và Trại Lính Liên Minh. Các công trình phụ có thể nâng sau."],
    link: ["Castle roadmap", "Lộ trình nâng pháo đài"], href: "/tra-cuu/lau-dai", art: "art/citadel",
  },
  {
    title: ["Choose your team", "Chọn đội hình"], icon: Users,
    text: ["Choose League, Nature or Horde. Invest your shards in six heroes of the same faction for the full team bonus.",
      "Chọn Liên Minh, Thiên Nhiên hoặc Bộ Tộc. Dồn mảnh anh hùng cho sáu tướng cùng hệ để nhận trọn chỉ số cộng hưởng."],
    link: ["Build a team", "Lập đội sáu tướng"], href: "/doi-hinh", art: "art/company",
  },
  {
    title: ["Upgrade gear", "Nâng trang bị"], icon: Swords,
    text: ["Enhance hero gear to level 40, promote stars and save materials to upgrade your Lord Gear before season 2.",
      "Nâng trang bị anh hùng lên cấp 40, đột phá sao và tích lũy nguyên liệu tăng bậc trang bị lãnh chúa trước mùa 2."],
    link: ["Gear upgrades", "Tra cứu trang bị"], href: "/tra-cuu/trang-bi", art: "seasons/chronicle/s2-1200",
  },
  {
    title: ["Join an alliance", "Vào liên minh"], icon: Compass,
    text: ["Find an active alliance to speed up construction, rally against Behemoths and hunt for relics together.",
      "Tìm một liên minh hoạt động thường xuyên để hỗ trợ xây dựng, cùng tập kết săn Dị Quái và mở Bí Bảo."],
    link: ["Open tools", "Mở kho công cụ"], href: "/cong-cu", art: "art/treasury",
  },
] as const;

export default function GettingStarted() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const step = steps[index];
  return (
    <>
      <div key={step.art} className="scene-art" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/${step.art}.webp`} loading="lazy" alt="" />
      </div>
      <div className="scene-inner">
        <div className="scene-copy">
          <p className="scene-kicker"><Compass size={19} />{t("Getting started", "Hướng dẫn tân thủ")}</p>
          <div key={step.href} className="scene-detail" aria-live="polite">
            <h2>{t(step.title[0], step.title[1])}</h2>
            <p className="scene-summary">{t(step.text[0], step.text[1])}</p>
            <Link className="scene-link" href={step.href}>{t(step.link[0], step.link[1])} <ArrowRight size={18} /></Link>
          </div>
          <div className="step-picker" role="group" aria-label={t("Four steps", "Bốn bước khởi đầu")}>
            {steps.map(({ title, icon: Icon }, i) => (
              <button key={title[0]} aria-pressed={index === i} aria-label={t(title[0], title[1])}
                title={t(title[0], title[1])} onClick={() => setIndex(i)}>
                <Icon size={22} strokeWidth={1.6} />
                <span>{t("Step", "Bước")} {i + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
