import AboutCards from './AboutCards';

const About = () => {
  return (
    <section className="relative w-full min-h-screen py-20 overflow-hidden">
      {/* صورة الخلفية كاملة مع طبقة تعتيم */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
          }}
        >
          {/* طبقة تعتيم متدرجة لإبراز المحتوى */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80"></div>
        </div>
      </div>

      {/* المحتوى */}
      <div className="relative z-10 container mx-auto px-4">
        <div className='flex flex-col lg:flex-row gap-6 lg:gap-0'>
          {/* الجزء الأيمن - العنوان مع الشريط */}
          <div className='flex items-center lg:w-[30%] w-full gap-3'>
            <div className='w-3 h-full bg-[#bd997d]'></div>
            <div>
              <h2 className='text-2xl lg:text-2xl font-bold text-white'>وحدات مميزة</h2>
              <h3 className='text-base lg:text-lg font-medium text-[#bd997d] mt-2'>
                مجموعة من اميز واحدث الوحدات المضافة
              </h3>
            </div>
          </div>
          
          {/* الجزء الأيسر - النص */}
          <div className='lg:w-[70%] w-full'>
            <p className='text-white leading-[28px] lg:leading-[30px] text-base lg:text-lg'>
              نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة. لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك وتوقعاتك. نحن نؤمن أن العطلة ليست مجرد إقامة، بل تجربة متكاملة، لذلك نحرص على تقديم وحدات مختارة بعناية في درة العروس، تجمع بين الموقع المميز، التصميم الراقي، والخدمة الراقية، لتمنحك إقامة تليق بذوقك وتوقعاتك.
            </p>
          </div>
        </div>
      </div>

      {/* كروت AboutCards - متجاوبة */}
      <div className="relative z-10 mt-10 lg:mt-20">
        <AboutCards />
      </div>
    </section>
  );
};

export default About;