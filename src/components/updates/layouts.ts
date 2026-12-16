export const layouts = {
  quick: { title: "Tin nhanh", item: "Mục", hint: "Tiêu đề mục" },
  patch: { title: "Phiên bản", item: "Thay đổi", hint: "Tính năng hoặc Anh Hùng" },
  timeline: { title: "Lịch sự kiện", item: "Mốc thời gian", hint: "Tên hoạt động" },
  steps: { title: "Hướng dẫn", item: "Bước", hint: "Tên bước" },
  cards: { title: "Thẻ hai cột", item: "Thẻ", hint: "Tên thẻ" },
  faq: { title: "Hỏi đáp", item: "Câu hỏi", hint: "Nhập câu hỏi" },
};
export type UpdateLayout = keyof typeof layouts;

// Older quick posts predate the layout field and only have a title and body.
export function updateLayout(post: {
  layout?: string; category?: string; sections?: unknown[]; mainContentImages?: unknown[];
}): UpdateLayout | undefined {
  if (post.layout && Object.hasOwn(layouts, post.layout)) return post.layout as UpdateLayout;
  if (!post.layout && post.category === "Cập nhật" && !post.sections?.length && !post.mainContentImages?.length)
    return "quick";
}
