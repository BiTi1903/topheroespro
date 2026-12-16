// app/admin/page.tsx
"use client";

import { useState, useEffect } from "react";
import { updateLayout } from "@/components/updates/layouts";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Tags, Megaphone } from "lucide-react";
import { Guide, Category, Section } from "./types"; // 👈 Thêm Section
import * as services from "./services";

import GuideTable from "./components/GuideTable";
import GuideModal from "./components/GuideModal";
import CategoryModal from "./components/CategoryModal";

export default function AdminPage() {
  const router = useRouter();
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingGuide, setEditingGuide] = useState<Guide | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadGuides();
    loadCategories();
  }, []);

  const loadGuides = async () => {
    const data = await services.fetchGuides();
    setGuides(data);
    setLoading(false);
  };

  const loadCategories = async () => {
    const data = await services.fetchCategories();
    setCategories(data);
  };

  const handleAddCategory = async (name: string) => {
    try {
      const newCategory = await services.addCategory(name);
      setCategories((prev) => [...prev, newCategory]);

    } catch (err) {
      console.error(err);
      alert("Lỗi khi thêm danh mục");
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    try {
      await services.deleteCategory(categoryId);
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));

    } catch (err) {
      console.error(err);
      alert("Lỗi khi xóa danh mục");
    }
  };

  const openModal = (guide?: Guide) => {
    if (guide && updateLayout(guide)) return router.push("/admin/update?edit=" + encodeURIComponent(guide.id));
    setEditingGuide(guide || null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingGuide(null);
  };

  // ✅ Chuẩn hóa kiểu dữ liệu đầu vào khi lưu bài viết
  const handleSaveGuide = async (data: {
    title: string;
    description: string;
    content: string;
    image: string;
    mainContentImages: string[];
    sections: Section[]; // 👈 Dùng Section từ types.ts
    category: string;
    game: string;
    pinned: boolean;
  }) => {
    try {
      await services.saveGuide(
        {
          ...data,
          sections: data.sections.map((s) => ({
            ...s,
            subSections: s.subSections || [], // 👈 đảm bảo có subSections nếu type yêu cầu
          })),
        },
        editingGuide?.id
      );

      setNotice(editingGuide ? "Cập nhật bài viết thành công!" : "Thêm bài viết thành công!");
      closeModal();
      loadGuides();
    } catch (err) {
      console.error(err);
      alert("Lỗi khi lưu bài viết");
    }
  };

  const handleDeleteGuide = async (id: string) => {
    try {
      await services.deleteGuide(id);
      setNotice("Đã xóa bài viết.");
      loadGuides();
    } catch (err) {
      console.error(err);
      alert("Bạn không có quyền xóa bài viết này! Vui lòng liên hệ quản trị viên.");
    }
  };

  return (
    <div className="studio-page">
      <div className="studio-heading">
        <div><div className="studio-label">Thư viện nội dung</div><h1>Bài viết</h1></div>
        <div>
          <button className="btn-ghost" onClick={()=>setShowCategoryModal(true)}><Tags size={17}/>Danh mục</button>
          <Link className="btn-ghost" href="/admin/update"><Megaphone size={17}/>Đăng cập nhật</Link>
          <button className="btn-fantasy-gold" onClick={()=>openModal()}><Plus size={18}/>Viết bài</button>
        </div>
      </div>
      {notice && <p role="status" className="mb-4 text-emerald-300">{notice}</p>}
      {loading ? <p role="status">Đang tải bài viết…</p> : <GuideTable guides={guides} onEdit={openModal} onDelete={handleDeleteGuide} />}
      {/* Modal bài viết */}
      {showModal && (
        <GuideModal
          guide={editingGuide}
          categories={categories}
          uploading={uploading}
          setUploading={setUploading}
          onClose={closeModal}
          onSave={handleSaveGuide}
        />
      )}

      {/* Modal danh mục */}
      {showCategoryModal && (
        <CategoryModal
          categories={categories}
          onClose={() => setShowCategoryModal(false)}
          onAddCategory={handleAddCategory}
          onDeleteCategory={handleDeleteCategory}
        />
      )}
    </div>
  );
}
