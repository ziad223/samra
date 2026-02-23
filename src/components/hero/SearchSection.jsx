// components/SearchSection.jsx
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch } from "react-icons/fa";

const SearchSection = () => {
  return (
    <div className="w-full max-w-3xl mx-auto bg-[#c09a7e] rounded-2xl p-6 shadow-lg">
      {/* على الموبايل: flex-col (تحت بعض) - على الديسكتوب: flex-row (جمب بعض) */}
      <div className="flex flex-col lg:flex-row gap-4 items-end">
        {/* تاريخ الحجز - على الموبايل عرض كامل */}
        <div className="w-full lg:flex-1">
          <label className="block text-black text-sm font-medium mb-2">
            اختر تاريخ الحجز
          </label>
          <div className="relative">
            <FaCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50 text-base" />
            <input
              type="text"
              placeholder="mm/dd/yyyy"
              className="w-full bg-white border border-black/20 rounded-xl py-3 pr-10 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6a3c1b]/50"
              dir="rtl"
            />
          </div>
        </div>


        {/* المدينة 2 - على الموبايل عرض كامل */}
        <div className="w-full lg:flex-1">
          <label className="block text-black text-sm font-medium mb-2">
            اختر المدينة
          </label>
          <div className="relative">
            <FaMapMarkerAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50 text-base" />
            <select className="w-full bg-white border border-black/20 rounded-xl py-3 pr-10 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6a3c1b]/50">
              <option>اختر المدينة</option>
              <option>دبي</option>
              <option>أبوظبي</option>
              <option>الشارقة</option>
            </select>
          </div>
        </div>

        {/* زر البحث - على الموبايل عرض كامل */}
        <div className="w-full lg:w-auto">
          <button className="w-full lg:w-auto bg-[#6a3c1b] hover:bg-[#8b5a34] text-white font-bold py-3 px-8 rounded-xl flex items-center justify-center gap-2 text-base transition-all whitespace-nowrap">
            <FaSearch className="text-sm" />
            بحث
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchSection;