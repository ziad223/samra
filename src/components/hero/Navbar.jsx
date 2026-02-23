// components/Navbar.jsx
import React, { useState } from 'react';
import { FaRegUser, FaRegHeart, FaSearch } from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';
import LanguageSelector from './LanguageSelector';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="flex justify-between items-center px-4 sm:px-8 lg:px-16 py-4 lg:py-6 relative">
      {/* اللوجو - ع الشمال (يمين في RTL) */}
      <div className="text-white">
        <div className="text-2xl lg:text-3xl font-bold font-almarai leading-tight">سمرة</div>
      </div>

      {/* أيقونة المنيو - تظهر فقط في الموبايل */}
      <button 
        onClick={toggleMenu}
        className="lg:hidden text-white text-2xl focus:outline-none z-50"
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* الخلفية المعتمة عند فتح القائمة في الموبايل */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggleMenu}
        />
      )}

      {/* القائمة - للديسكتوب تظهر عادي، للموبايل تظهر كـ sidebar */}
      <div className={`
        fixed lg:static top-0 right-0 h-full lg:h-auto w-[280px] lg:w-auto
        bg-[#1a1a1a] lg:bg-transparent
        transform transition-transform duration-300 ease-in-out z-50
        ${isMenuOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12 p-8 lg:p-0
      `}>
        {/* روابط النافبار */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 mt-12 lg:mt-0">
          <a 
            href="#" 
            className="text-white text-lg hover:text-[#C8A86B] transition-colors"
            onClick={toggleMenu}
          >
            الصفحة الرئيسية
          </a>
          <a 
            href="#" 
            className="text-white text-lg hover:text-[#C8A86B] transition-colors"
            onClick={toggleMenu}
          >
            من نحن
          </a>
          <a 
            href="#" 
            className="text-white text-lg hover:text-[#C8A86B] transition-colors"
            onClick={toggleMenu}
          >
            العروض
          </a>
          <a 
            href="#" 
            className="text-white text-lg hover:text-[#C8A86B] transition-colors"
            onClick={toggleMenu}
          >
            اعمل معنا
          </a>
          <a 
            href="#" 
            className="text-white text-lg hover:text-[#C8A86B] transition-colors"
            onClick={toggleMenu}
          >
            اتصل بنا
          </a>
        </div>

        {/* الأزرار */}
        <div className="flex flex-col lg:flex-row gap-3 lg:gap-3 mt-4 lg:mt-0">
          <LanguageSelector />
          <button className='bg-[#C8A86B] px-6 py-1 rounded-md flex items-center justify-center text-black text-base cursor-pointer hover:bg-[#b89350] transition-colors'>
            تسجيل الدخول
          </button>
          <button className='border border-gray-100 transition duration-300 hover:bg-[#C8A86B] px-6 py-1 rounded-md flex items-center justify-center text-white text-base cursor-pointer'>
            أضف عقارك
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;