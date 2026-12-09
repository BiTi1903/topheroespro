import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ToolCard from "@/components/ui/ToolCard";
import { TOOLS } from "@/data/site";

export const metadata: Metadata = { title: "Công cụ tính" };

export default function ToolsPage() {
  return (
    <>
      <PageHeader
        emoji="🧮"
        title="Công cụ tính"
        subtitle="Chọn cấp hiện tại và cấp muốn lên, web tự cộng tài nguyên cho bạn."
        kind="mage"
        color="#9b7bff"
      />
      <div className="mx-auto mt-8 grid max-w-6xl gap-5 px-3 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {TOOLS.map((t) => (
          <ToolCard key={t.href} tool={t} />
        ))}
      </div>
    </>
  );
}
