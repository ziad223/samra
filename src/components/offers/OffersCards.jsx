import React from 'react'

const OffersCards = () => {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-3 gap-5'>
      <div className='flex flex-col gap-3'>
        <img 
          src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcC53F7ur7ycbfM7sPBwzrrp4bOowXjENAow&s'
          alt='home'
          className='lg:h-[450px] w-full object-cover'
        />
        <img 
          src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTza8AytM_BYmkeR5Q00YT45m8IIPQkltrSew&s'
          alt='home'
          className='lg:h-[450px] w-full object-cover'
        />
      </div>

      <div className='flex flex-col gap-3'>
        <div className='relative lg:h-[650px] w-full'>
          <img 
            src='https://www.designingbuildings.co.uk/w/images/1/1a/Herstmonceux-castle-pixabay_640.jpg'
            alt='home'
            className='w-full h-full object-cover'
          />
          {/* Overlay */}
          <div className='absolute inset-0 bg-black/50 flex flex-col items-center justify-between p-6'>
            <div></div> {/* فراغ في الأعلى */}
            <div className='text-center text-white'>
              <h3 className='text-2xl lg:text-3xl font-bold mb-3'>قصر التخصصي للأحتفالات</h3>
              <p className='text-xl mb-4'>حي العليا - العليا , الرياض 12241</p>
            </div>
            {/* السعر في الأسفل */}
            <div className='w-full flex justify-between items-center text-white'>
              <h3 className='text-2xl font-bold'>تبدأ من</h3>
              <h2 className='text-3xl font-bold text-[#bd997d]'>24,000 SAR</h2>
            </div>
          </div>
        </div>
        <img 
          src='https://www.designingbuildings.co.uk/w/images/1/1a/Herstmonceux-castle-pixabay_640.jpg'
          alt='home'
          className='lg:h-[250px] w-full object-cover'
        />
      </div>

      <div className='flex flex-col gap-3'>
        <img 
          src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwiycSrPRJlB4KVBCenLH_VJHehh6qga5wYw&s'
          alt='home'
          className='lg:h-[450px] w-full object-cover'
        />
        <img 
          src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8WcPbv2XPkhmdiMxG6AoK3OyLjMTihoiCNQ&s'
          alt='home'
          className='lg:h-[450px] w-full object-cover'
        />
        
      </div>
        
    </div>
  )
}

export default OffersCards