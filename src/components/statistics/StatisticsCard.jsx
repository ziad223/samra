import React from 'react'

const StatisticsCard = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10'>
       <div className='flex flex-col gap-2 items-center justify-center '>
           <h2 className='lg:text-5xl text-3xl font-bold text-white'>365</h2>
           <h3 className='text-[#bd997d] font-medium lg:text-2xl text-xl'>عدد الوحدات المتاحة</h3>
       </div>
       <div className='flex flex-col gap-2 items-center justify-center '>
           <h2 className='lg:text-5xl text-3xl font-bold text-white'>198</h2>
           <h3 className='text-[#bd997d] font-medium lg:text-2xl text-xl'>عدد الحجوزات</h3>
       </div>
        <div className='flex flex-col gap-2 items-center justify-center '>
           <h2 className='lg:text-5xl text-3xl font-bold text-white'>60</h2>
           <h3 className='text-[#bd997d] font-medium lg:text-2xl text-xl'>عدد الوحدات</h3>
       </div>
         <div className='flex flex-col gap-2 items-center justify-center '>
           <h2 className='lg:text-5xl text-3xl font-bold text-white'>1647</h2>
           <h3 className='text-[#bd997d] font-medium lg:text-2xl text-xl'>عدد الزوار</h3>
       </div>
    </div>
  )
}

export default StatisticsCard