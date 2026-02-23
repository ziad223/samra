// components/SearchForm.jsx
import React from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaSearch } from 'react-icons/fa';

const SearchForm = () => {
  return (
    <div className="w-full max-w-5xl bg-black/20 backdrop-blur-sm rounded-2xl p-8">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
        {/* اختر المدينة - 1 */}
        <div className="relative">
          <FaMapMarkerAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70" />
          <select 
            className="w-full bg-white/10 border border-white/30 rounded-xl py-4 pr-12 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C8A86B]"
            defaultValue=""
          >
            <option value="" disabled className="text-gray-700">اختر المدينة</option>
            <option value="dubai" className="text-gray-700">دبي</option>
            <option value="abu-dhabi" className="text-gray-700">أبوظبي</option>
            <option value="sharjah" className="text-gray-700">الشارقة</option>
          </select>
        </div>

        {/* اختر مدينة - 2 */}
        <div className="relative">
          <FaMapMarkerAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70" />
          <select 
            className="w-full bg-white/10 border border-white/30 rounded-xl py-4 pr-12 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C8A86B]"
            defaultValue=""
          >
            <option value="" disabled className="text-gray-700">اختر مدينة</option>
            <option value="dubai" className="text-gray-700">دبي</option>
            <option value="abu-dhabi" className="text-gray-700">أبوظبي</option>
            <option value="sharjah" className="text-gray-700">الشارقة</option>
          </select>
        </div>

        {/* اختر المدينة - 3 */}
        <div className="relative">
          <FaMapMarkerAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70" />
          <select 
            className="w-full bg-white/10 border border-white/30 rounded-xl py-4 pr-12 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C8A86B]"
            defaultValue=""
          >
            <option value="" disabled className="text-gray-700">اختر المدينة</option>
            <option value="dubai" className="text-gray-700">دبي</option>
            <option value="abu-dhabi" className="text-gray-700">أبوظبي</option>
            <option value="sharjah" className="text-gray-700">الشارقة</option>
          </select>
        </div>

        {/* اختر المدينة - 4 */}
        <div className="relative">
          <FaMapMarkerAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70" />
          <select 
            className="w-full bg-white/10 border border-white/30 rounded-xl py-4 pr-12 text-white appearance-none cursor-pointer focus:outline-none focus:border-[#C8A86B]"
            defaultValue=""
          >
            <option value="" disabled className="text-gray-700">اختر المدينة</option>
            <option value="dubai" className="text-gray-700">دبي</option>
            <option value="abu-dhabi" className="text-gray-700">أبوظبي</option>
            <option value="sharjah" className="text-gray-700">الشارقة</option>
          </select>
        </div>

        {/* حقل التاريخ */}
        <div className="relative">
          <FaCalendarAlt className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70" />
          <input
            type="text"
            placeholder="mm/dd/yyyy"
            className="w-full bg-white/10 border border-white/30 rounded-xl py-4 pr-12 text-white placeholder-white/70 focus:outline-none focus:border-[#C8A86B]"
          />
        </div>
      </div>

      {/* زر البحث */}
      <div className="flex justify-center mt-6">
        <button className="bg-[#C8A86B] hover:bg-[#B89350] text-white font-bold py-4 px-16 rounded-xl text-xl transition-all duration-300 flex items-center gap-3">
          <FaSearch />
          بحث
        </button>
      </div>
    </div>
  );
};

export default SearchForm;