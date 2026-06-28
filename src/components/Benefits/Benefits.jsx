import benefits from "../../data/benefits";

import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Benefits.css";


const Benefits = () => {
  return (
    <section
      id="benefits"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

         {/* Heading */}
         <div className="text-center mb-20">
           <span className="inline-flex items-center rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
             🎯 Student Benefits
           </span>

           <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
             Why
             <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Students Trust Us
             </span>
           </h2>

           <p className="mt-5 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
             More than just a course. Gain expert mentorship, recognized
             certificates, career guidance, exclusive resources, and lifelong
             learning support.
           </p>
         </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          loop
          spaceBetween={25}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <SwiperSlide key={item.id}>
                <div className="bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500 p-2 h-full">

                  <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-3xl mb-6">
                    <Icon />
                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-8">
                    {item.description}
                  </p>

                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

      </div>
    </section>
  );
};

export default Benefits;