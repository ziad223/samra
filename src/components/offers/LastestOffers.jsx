import React from 'react'
import OffersCards from './OffersCards'

const LastestOffers = () => {
  return (
    <section className="relative w-full min-h-screen py-20 overflow-hidden">
      {/* صورة الخلفية مع overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="خلفية فاخرة"
          className="w-full h-full object-cover"
        />
        {/* طبقة overlay متدرجة */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10 container mx-auto px-4">
        <div className='text-center'>
          <h2 className='text-3xl  lg:text-4xl font-bold text-[#bd997d] mb-4'>
            أحدث العروض
          </h2>
          <h3 className='text-xl lg:text-2xl text-gray-200 font-medium'>
            مجموعة من اميز واحدث الوحدات المضافة
          </h3>
        </div>

        {/* هنا هتحط الكروت بتاعتك بعدين */}
        <div className="mt-16">
          <OffersCards/>
        </div>
      </div>
    </section>
  )
}

export default LastestOffers