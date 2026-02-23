import React from 'react'
import { FaInstagram, FaYoutube, FaFacebookF } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { HiOutlineLocationMarker } from 'react-icons/hi'
import { FiPhone } from 'react-icons/fi'
import { MdOutlineEmail } from 'react-icons/md'

const Footer = () => {
  return (
    <footer className='bg-[#372d25] text-white pt-16 pb-8'>
      <div className='container mx-auto px-4'>
        {/* القسم الرئيسي */}
        <div className='grid grid-cols-1 md:grid-cols-2 flex items-center lg:grid-cols-4 gap-8 lg:gap-12'>
          
          {/* القسم الأول - اللوجو والسوشيال ميديا */}
          <div className='text-center lg:text-right'>
            <h2 className='text-3xl lg:text-4xl font-bold text-[#bd997d] mb-4'>سمرة</h2>
       
            <div className='flex mt-5 items-center justify-center lg:justify-start gap-3'>
              <div className='w-8 h-8 cursor-pointer hover:bg-[#bd997d] transition-all duration-300 border border-gray-300   flex items-center justify-center hover:border-[#bd997d]'>
                <FaYoutube className='text-gray-300 hover:text-white' />
              </div>
              <div className='w-8 h-8 cursor-pointer hover:bg-[#bd997d] transition-all duration-300 border border-gray-300   flex items-center justify-center hover:border-[#bd997d]'>
                <FaInstagram className='text-gray-300 hover:text-white' />
              </div>
              <div className='w-8 h-8 cursor-pointer hover:bg-[#bd997d] transition-all duration-300 border border-gray-300   flex items-center justify-center hover:border-[#bd997d]'>
                <FaXTwitter className='text-gray-300 hover:text-white' />
              </div>
              <div className='w-8 h-8 cursor-pointer hover:bg-[#bd997d] transition-all duration-300 border border-gray-300   flex items-center justify-center hover:border-[#bd997d]'>
                <FaFacebookF className='text-gray-300 hover:text-white' />
              </div>
            </div>
          </div>

          {/* القسم الثاني - روابط سريعة */}
          <div className='text-center lg:text-right'>
            <h3 className='text-xl font-bold text-white mb-6 pb-2 border-b-2 border-[#bd997d] inline-block'>روابط سريعة</h3>
            <ul className='space-y-3'>
              <li><a href="#" className='text-gray-400 hover:text-[#bd997d] transition-colors duration-300'>الصفحة الرئيسية</a></li>
              <li><a href="#" className='text-gray-400 hover:text-[#bd997d] transition-colors duration-300'>من نحن</a></li>
              <li><a href="#" className='text-gray-400 hover:text-[#bd997d] transition-colors duration-300'>العروض</a></li>
              <li><a href="#" className='text-gray-400 hover:text-[#bd997d] transition-colors duration-300'>اعمل معنا</a></li>
              <li><a href="#" className='text-gray-400 hover:text-[#bd997d] transition-colors duration-300'>اتصل معنا</a></li>
            </ul>
          </div>

           <div className='text-center lg:text-right'>
            <h3 className='text-xl font-bold text-white mb-6 pb-2 border-b-2 border-[#bd997d] inline-block'>تواصل معنا</h3>
            <div className='space-y-4'>
              <div className='flex items-center justify-center lg:justify-start gap-3'>
                <FiPhone className='text-[#bd997d] text-xl' />
                <span className='text-gray-400'>055 743 9281</span>
              </div>
              
              <div className='flex items-center justify-center lg:justify-start gap-3'>
                <MdOutlineEmail className='text-[#bd997d] text-xl' />
                <span className='text-gray-400'>info@samrah.com</span>
              </div>
              <div className='flex items-center justify-center lg:justify-start gap-3'>
                <HiOutlineLocationMarker className='text-[#bd997d] text-xl' />
                <span className='text-gray-400 text-sm'>درة العروس، جدة، المملكة العربية السعودية</span>
              </div>
               <div className='flex items-center justify-center lg:justify-start gap-3 invisible'>
                <FiPhone className='text-[#bd997d] text-xl' />
                <span className='text-gray-400'>055 743 9281</span>
              </div>
            </div>
          </div>
          <div className='text-center lg:text-right text-[#bd997d] font-medium'>
           سمرة هي وجهتك لحجز وحدات فاخرة بإطلالات
بحرية ساحرة في درة العروس، حيث تلتقي الراحة
بالخصوصية والرفاهية في تجربة إقامة لا ُتنسى
          </div>

          {/* القسم الرابع - تواصل معنا */}
         
        </div>

        <div className='border-t border-gray-300 my-8'></div>

        {/* القسم السفلي - الحقوق */}
        <div className='text-center text-gray-400 text-sm'>
          <p>© 2026 جميع الحقوق محفوظة – موقع سمرة</p>
        
        </div>
      </div>
    </footer>
  )
}

export default Footer