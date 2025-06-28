import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import sliders from "../../../staticData/slider";
import { Navigation } from "swiper/modules";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Banner = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, offset: 100 }); // Initialize AOS
  }, []);
  return (
    <Swiper
      slidesPerView={1}
      navigation={{
        nextEl: ".custom-next",
        prevEl: ".custom-prev",
      }} // Link to custom elements
      modules={[Navigation]}
      className="mySwiper"
    >
      {sliders.map((slider) => (
        <SwiperSlide key={slider.id}>
          <div>
            <div className="relative">
              <img
                src={slider.image}
                alt={slider.title}
                className="w-[100vw] h-[65vh] md:h-[70vh] lg:h-[80vh] xl:h-[90vh] object-cover" // Full-width and fixed height
                data-aos="fade-in"
              />
              {/* Shade opacity */}
              <div className="absolute top-0 left-0 bg-gray-400 h-full w-full opacity-40"></div>
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white">
              <h2
                className=" text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold"
                data-aos="zoom-in"
              >
                {slider.title}
              </h2>
              <p
                className="text-sm sm:text-md md:text-lg lg:text-xl mt-4"
                data-aos="zoom-in"
              >
                {slider.description}
              </p>
              <a
                href={slider.buttonLink}
                className=" inline-block mt-6 px-8 py-3 text-sm sm:text-md md:text-lg lg:text-xl bg-gradient-to-r from-green-500 to-green-900 text-white font-bold rounded-lg  shadow-lg hover:shadow-green-500/50 transition-shadow"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                {slider.buttonText}
              </a>
            </div>
          </div>
        </SwiperSlide>
      ))}
      {/* Custom Navigation Arrows */}
      <div
        className="custom-prev absolute left-2 sm:left-4 top-1/2 py-3 px-3 sm:py-4 sm:px-4 transform -translate-y-1/2 bg-gradient-to-r from-green-500 to-green-900 text-white font-bold rounded-lg shadow-lg hover:shadow-green-500/50 transition-shadow cursor-pointer z-10"
        data-aos="fade-right"
      >
        &#10094;
      </div>
      <div
        className="custom-next absolute right-2 sm:right-4 top-1/2 py-3 px-3 sm:py-4 sm:px-4 transform -translate-y-1/2 bg-gradient-to-r from-green-500 to-green-900 text-white font-bold rounded-lg shadow-lg hover:shadow-green-500/50 transition-shadow cursor-pointer z-10"
        data-aos="fade-left"
      >
        &#10095;
      </div>

      {/* Search bar */}
      <div></div>
    </Swiper>
  );
};

export default Banner;
