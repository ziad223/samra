import React from 'react'
import StatisticsCard from './StatisticsCard'
import StatisticsApp from './StatisticsApp'

const Statistics = () => {
  return (
    <section className="relative w-full min-h-screen pt-20 overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="خلفية إحصائيات"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className='text-center text-white'>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">إحصائيتنا</h2>
          <p className="text-xl lg:text-2xl text-gray-200">
            مجموعة من اميز وحدات الوحدات المضافة
          </p>
        </div>

        <div className="mt-16">
            <StatisticsCard/>
            <StatisticsApp/>
        </div>
      </div>
    </section>
  )
}

export default Statistics