import { useSearchParams } from "react-router-dom";

function FilterStatusTrip() {
  const [searchParams, setSearchParams] = useSearchParams();
  const opt = searchParams.get("status") || "all";
  function handleFilter(e) {
    searchParams.set("status", e.target.value);
    setSearchParams(searchParams);
  }

  return (
    <select className="trip-filter" value={opt} onChange={handleFilter}>
      <option value="all">جميع الحالات</option>
      <option value="scheduled">مجدولة</option>
      <option value="assigned">تم التعيين</option>
      <option value="in_progress">قيد التنفيذ</option>
      <option value="completed">مكتملة</option>
      <option value="cancelled">ملغاة</option>
    </select>
  );
}

export default FilterStatusTrip;
