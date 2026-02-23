// components/Hero.jsx
import React from 'react';
import Navbar from './Navbar';
import SearchSection from './SearchSection';

const Hero = () => {
  return (
    <section className="relative w-full h-screen">
      
      {/* خلفية الهيرو فقط */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/261169/pexels-photo-261169.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
      </div>

      {/* محتوى الهيرو */}
      <div className="relative z-10 h-full flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center px-4">
            <div className="text-center text-white mb-8 max-w-5xl">
      <h1 className="text-xl  xl:text-3xl font-bold leading-tight mb-4 font-almarai">
        رفاهية استثنائية... وإطلالات بحرية تاسر الحواس
      </h1>
      <p className="text-xl  xl:text-3xl font-bold leading-tight mb-4 font-almarai text-white/90">
        في كرة الغروب: عطلتك تتحول إلى تجربة لا تُنسى...
      </p>
    </div>
          <SearchSection />
        </div>
      </div>
    </section>
  );
};

export default Hero;