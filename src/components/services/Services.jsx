import React from 'react'
import ServicesContent from './ServicesContent'
import ServicesSlider from './ServicesSlider'

const Services = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* صورة الخلفية مع overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/261167/pexels-photo-261167.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="خلفية خدمات"
          className="w-full h-full object-cover"
        />
        {/* طبقة overlay متدرجة أنيقة */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10  mx-auto px-4 py-20">
        <div className='flex flex-col lg:flex-row items-center gap-3'>
          <ServicesContent/>
          <ServicesSlider/>
        </div>
      </div>
    </section>
  )
}

export default Services