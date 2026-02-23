import React from 'react'
import { BsArrows } from 'react-icons/bs';
import { HiOutlineLocationMarker } from "react-icons/hi";
import { PiUsersThreeLight } from "react-icons/pi";
import { LuBedSingle } from "react-icons/lu";

const AboutCards = () => {
  // مصفوفة البيانات للبطاقات الثلاث
  const cardsData = [
    {
      id: 1,
      title: "قصر التخصصي للإحتفالات",
      location: "حي العليا - العليا، الرياض 12241",
      guests: 4,
      beds: 6,
      area: "1200m",
      price: "18,000 SAR",
      isActive: false
    },
    {
      id: 2,
      title: "قصر التخصصي للإحتفالات",
      location: "حي العليا - العليا، الرياض 12241",
      guests: 4,
      beds: 6,
      area: "1200m",
      price: "21,000 SAR",
      isActive: false
    },
    {
      id: 3,
      title: "قصر التخصصي للإحتفالات",
      location: "حي العليا - العليا، الرياض 12241",
      guests: 4,
      beds: 6,
      area: "1200m",
      price: "24,000 SAR",
      isActive: true
    }
  ];

  return (
    <div className='w-[93%] mx-auto mt-16 relative z-10'>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {cardsData.map((card) => (
          <div 
            key={card.id} 
            className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${
              card.isActive ? 'ring-2 ring-[#bd997d]' : ''
            }`}
          >
            {/* صورة البطاقة */}
            <div className='relative h-48 overflow-hidden'>
              <img 
                src="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="قصر"
                className='w-full h-full object-cover hover:scale-110 transition-transform duration-500'
              />
              {card.isActive && (
                <div className='absolute top-4 right-4 bg-[#bd997d] text-white px-4 py-1 rounded-full text-sm font-semibold'>
                  مميز
                </div>
              )}
            </div>

            {/* محتوى البطاقة */}
            <div className='p-5'>
              <h2 className='font-bold text-xl mb-3 line-clamp-2'>
                {card.title}
              </h2>
              
              {/* الموقع */}
              <div className='flex items-start gap-2 mb-4'>
                <HiOutlineLocationMarker size={20} className='text-gray-400 flex-shrink-0 mt-1' />
                <p className='text-gray-600 text-sm leading-relaxed'>
                  {card.location}
                </p>
              </div>

              {/* الإحصائيات */}
              <div className='flex items-center justify-between py-4 border-y border-gray-100'>
                {/* عدد الضيوف */}
                <div className='flex items-center gap-2'>
                  <PiUsersThreeLight size={20} className='text-gray-400' />
                  <span className='text-gray-700 font-medium'>{card.guests}</span>
                </div>

                {/* عدد الأسرة */}
                <div className='flex items-center gap-2'>
                  <LuBedSingle size={20} className='text-gray-400' />
                  <span className='text-gray-700 font-medium'>{card.beds}</span>
                </div>

                {/* المساحة */}
                <div className='flex items-center gap-2'>
                  <BsArrows size={18} className='text-gray-400' />
                  <span className='text-gray-700 font-medium'>{card.area}</span>
                </div>
              </div>

              {/* السعر */}
              <div className='mt-4 flex items-center justify-between'>
                <span className='text-gray-500 text-sm'>تبدأ من</span>
                <div className='text-left'>
                  <span className='text-2xl font-bold text-[#bd997d]'>{card.price}</span>
                </div>
              </div>

              {/* زر الحجز */}
              <button className='w-full mt-4 bg-[#bd997d] hover:bg-[#a8856c] text-white py-3 rounded-lg font-semibold transition-colors duration-300'>
                احجز الآن
              </button>
            </div>
          </div>
        ))}
       
      </div>
       <button className='lg:w-1/4 w-full mx-auto mt-7 flex items-center justify-center bg-[#bd997d] hover:bg-[#a8856c] font-medium text-lg py-3 rounded-lg font-semibold transition-colors duration-300 text-black '>
               أكتشف المزيد
              </button>
    </div>
  )
}

export default AboutCards