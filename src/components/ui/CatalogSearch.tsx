import { Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
  status: string;
}

export default function CatalogSearch({value, onChange, placeholder, status}: Props) {
  const { t } = useLanguage();
  return (
    <div className="archive-search">
      <label className="menu-search">
        <Search size={18} aria-hidden />
        <input className="min-w-0 flex-1" type="search" value={value} onChange={e => onChange(e.target.value)}
          aria-label={placeholder} placeholder={placeholder} />
      </label>
      <div>
        {value && <button onClick={() => onChange("")}>{t("Clear search", "Xóa tìm kiếm")}</button>}
        <span role="status">{status || t("No results", "Không tìm thấy kết quả")}</span>
      </div>
    </div>
  );
}
