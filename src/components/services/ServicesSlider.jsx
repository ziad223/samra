import React from 'react'
import { CiLock, CiHome, CiBank, CiShop, CiUser, CiStar, CiHeart } from 'react-icons/ci'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const ServicesSlider = () => {
  // مصفوفة الكروت
  const servicesData = [
    {
      id: 1,
      icon: <CiLock size={50} className='text-[#bd997d] mx-auto' />,
      title: 'إدارة المرافق',
      description: 'نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك.'
    },
    {
      id: 2,
      icon: <CiHome size={50} className='text-[#bd997d] mx-auto' />,
      title: 'إدارة الاملاك',
      description: 'نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك.'
    },
    {
      id: 3,
      icon: <CiBank size={50} className='text-[#bd997d] mx-auto' />,
      title: 'إدارة العقارات',
      description: 'نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك.'
    },
    {
      id: 4,
      icon: <CiShop size={50} className='text-[#bd997d] mx-auto' />,
      title: 'التسويق العقاري',
      description: 'نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك.'
    },
    {
      id: 5,
      icon: <CiUser size={50} className='text-[#bd997d] mx-auto' />,
      title: 'خدمة العملاء',
      description: 'نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك.'
    },
    {
      id: 6,
      icon: <CiStar size={50} className='text-[#bd997d] mx-auto' />,
      title: 'خدمات مميزة',
      description: 'نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك.'
    },
    {
      id: 7,
      icon: <CiHeart size={50} className='text-[#bd997d] mx-auto' />,
      title: 'خدمة الضيافة',
      description: 'نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك.'
    }
  ]

  return (
    <div className='w-full lg:w-2/3'>
      <Swiper
        modules={[ Pagination, Autoplay]}
        spaceBetween={15}
        slidesPerView={1}
        // navigation
        // pagination={{ clickable: true }}
        // autoplay={{
        //   delay: 3000,
        //   disableOnInteraction: false,
        // }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 15,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 15,
          },
          1024: {
            slidesPerView: 3.5,
            spaceBetween: 15,
          },
        }}
        className='services-slider'
        dir="rtl"
      >
        {servicesData.map((service) => (
          <SwiperSlide key={service.id}>
            <div className='bg-[#232323] flex flex-col gap-5 rounded-lg items-center justify-center py-5 px-2 h-full'>
              <div className='border border-2 border-[#bd997d] w-[100px] h-[100px] rounded-full flex items-center justify-center'>
                {service.icon}
              </div>
              <h2 className='font-bold text-[#bd997d] lg:text-xl text-center'>{service.title}</h2>
              <p className='text-white leading-[30px] text-lg text-xs lg:w-[85%] mx-auto text-center'>
                {service.description}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* تنسيقات إضافية للـ Swiper */}
      <style jsx>{`
        .services-slider {
          padding: 20px 10px 50px 10px !important;
        }
        .services-slider .swiper-button-next,
        .services-slider .swiper-button-prev {
          color: #bd997d;
          background: rgba(0,0,0,0.5);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          font-size: 20px;
        }
        .services-slider .swiper-button-next:after,
        .services-slider .swiper-button-prev:after {
          font-size: 20px;
        }
        .services-slider .swiper-pagination-bullet {
          background: #bd997d;
          opacity: 0.5;
        }
        .services-slider .swiper-pagination-bullet-active {
          opacity: 1;
          background: #bd997d;
        }
      `}</style>
    </div>
  )
}

export default ServicesSlider