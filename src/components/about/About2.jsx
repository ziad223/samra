import React from 'react'

const About2 = () => {
  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* صورة الخلفية مع overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.pexels.com/photos/261169/pexels-photo-261169.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
          alt="خلفية"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className='flex flex-col lg:flex-row items-center justify-between w-full gap-10 lg:gap-20'> 
          {/* الجزء الأيمن - النص */}
          <div className='w-full lg:w-1/2 text-center lg:text-right'>
            <h2 className='text-[#bd997d] text-2xl lg:text-3xl font-bold'>من نحن</h2>
            <h3 className='mt-1 text-white text-xl'>سمرة من اميز واحدث الوحدات المضافة</h3>
            <div className='w-full h-1 bg-[#bd997d] mt-5'></div>
            <p className='text-white leading-[30px] text-lg mt-5'>
              نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك وتوقعاتك. نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة، لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك وتوقعاتك.
            </p>
            <button className='lg:w-1/4 mt-5 w-full bg-[#bd997d] hover:bg-[#a8856c] font-medium text-lg py-3 rounded-lg font-semibold transition-colors duration-300 text-black'>
              أكتشف المزيد
            </button>
          </div>

          {/* الجزء الأيسر - صور متعددة */}
          <div className='w-full lg:w-1/2 grid grid-cols-2 gap-4'>
            {/* الصورة الأولى - دائرية */}
            <div className='relative w-full aspect-square rounded-full overflow-hidden border-4 border-[#bd997d] shadow-2xl'>
              <img 
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="صورة تعريفية 1"
                className='w-full h-full object-cover'
              />
              <div className='absolute inset-0 bg-black/20'></div>
            </div>

            {/* الصورة الثانية - دائرية */}
            <div className='relative w-full aspect-square rounded-full overflow-hidden border-4 border-[#bd997d] shadow-2xl'>
              <img 
                src="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="صورة تعريفية 2"
                className='w-full h-full object-cover'
              />
              <div className='absolute inset-0 bg-black/20'></div>
            </div>

            {/* الصورة الثالثة - دائرية */}
            <div className='relative w-full aspect-square rounded-full overflow-hidden border-4 border-[#bd997d] shadow-2xl'>
              <img 
                src="https://images.pexels.com/photos/279607/pexels-photo-279607.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="صورة تعريفية 3"
                className='w-full h-full object-cover'
              />
              <div className='absolute inset-0 bg-black/20'></div>
            </div>

            {/* الصورة الرابعة - دائرية */}
            <div className='relative w-full aspect-square rounded-full overflow-hidden border-4 border-[#bd997d] shadow-2xl'>
              <img 
                src="https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="صورة تعريفية 4"
                className='w-full h-full object-cover'
              />
              <div className='absolute inset-0 bg-black/20'></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About2