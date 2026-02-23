import React from 'react'

const StatisticsApp = () => {
  return (
    <section className=" w-full min-h-screen overflow-hidden">
      

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className='flex flex-col lg:flex-row items-center justify-between w-full gap-10 lg:gap-20'> 
          {/* الجزء الأيمن - النص */}
          <div className='w-full lg:w-1/2 text-center lg:text-right'>
            <h2 className='text-[#bd997d] text-2xl lg:text-4xl font-bold'>نزل التطبيق واستمتع الأن</h2>
            <h3 className='mt-3 text-white text-xl'>سمرة من اميز واحدث الوحدات المضافة</h3>
            <div className='w-full h-1 bg-[#bd997d] mt-5'></div>
            <p className='text-white leading-[30px] text-lg mt-5'>
              نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك وتوقعاتك. نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة، لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك وتوقعاتك.
            </p>
           <div className="flex flex-col justify-center items-center sm:flex-row gap-4 mt-5 lg:justify-start lg:items-start">
  
  {/* Google Play */}
  <a
    href="#"
    className="flex items-center gap-4 bg-black text-white px-6 py-3 rounded-xl border border-white/10 hover:scale-105 transition"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-7 h-7"
      viewBox="0 0 512 512"
      fill="currentColor"
    >
      <path d="M325.3 234.3L104.6 21.1C93.1 9.6 76.5 6.3 61.6 11.7L275.9 256 61.6 500.3c14.9 5.4 31.5 2.1 43-9.4l220.7-213.2zM45.1 39.4c-3.1 7.5-5.1 16-5.1 25.2v382.7c0 9.2 2 17.7 5.1 25.2L256 256 45.1 39.4zM364.3 190.5l-52.8 49.5 52.8 49.5 74.6-42.6c18.5-10.6 18.5-37.3 0-47.9l-74.6-42.6z" />
    </svg>

    <div className="leading-tight">
      <span className="text-xs opacity-70">Android App on</span>
      <p className="text-sm font-semibold">Google Play</p>
    </div>
  </a>

  {/* App Store */}
  <a
    href="#"
    className="flex items-center gap-4 bg-black text-white px-6 py-3 rounded-xl border border-white/10 hover:scale-105 transition"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-7 h-7"
      viewBox="0 0 384 512"
      fill="currentColor"
    >
      <path d="M318.7 268.6c-.3-43.6 35.6-64.5 37.2-65.5-20.3-29.6-52-33.6-63.2-34-26.9-2.7-52.5 15.9-66.2 15.9-13.6 0-34.7-15.5-57-15.1-29.3.4-56.3 17-71.3 43.4-30.4 52.7-7.8 130.8 21.8 173.5 14.5 21 31.8 44.6 54.5 43.8 21.9-.9 30.2-14.2 56.7-14.2 26.4 0 34.1 14.2 57 13.8 23.6-.4 38.5-21.4 53-42.5 16.7-24.5 23.6-48.2 23.9-49.4-.5-.2-45.8-17.6-46.1-69.7zM259.6 93.6c12.4-15 20.7-35.9 18.4-56.8-17.8.7-39.4 11.8-52.2 26.8-11.5 13.3-21.6 34.6-18.9 55 19.9 1.5 40.2-10.1 52.7-25z" />
    </svg>

    <div className="leading-tight">
      <span className="text-xs opacity-70">Available on the</span>
      <p className="text-sm font-semibold">App Store</p>
    </div>
  </a>

</div>
          </div>

          {/* الجزء الأيسر - صور متعددة */}
          <div className='w-full lg:w-1/2'>
            <img 
            src="https://png.pngtree.com/png-vector/20240226/ourmid/pngtree-hand-holding-smartphone-mockup-template-mobile-phone-vertical-device-screen-application-png-image_11877165.png"
             alt="iphone" 
             className='lg:w-[450px]'
             />
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatisticsApp