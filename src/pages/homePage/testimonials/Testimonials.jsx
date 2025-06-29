// Updated the whole page

/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  EffectCoverflow,
} from "swiper/modules";
// Remove import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechCorp",
    photo:
      "https://t4.ftcdn.net/jpg/06/36/40/05/360_F_636400505_sIZnCHa3SC1ORrktjOUXYD2HBk3eV0bJ.jpg",
    quote:
      "This service has completely transformed how we approach our marketing strategy. The results speak for themselves and our ROI has increased by 300%.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "CEO",
    company: "StartupXYZ",
    photo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzY7cVoZNuC5kBpH6ClUQRfZz-R67pjHm6Iw&s",
    quote:
      "Outstanding quality and exceptional customer service. The team went above and beyond to ensure our success. I couldn't be happier with the results.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Product Manager",
    company: "InnovateLab",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFwcHklMjB3b21hbnxlbnwwfHwwfHx8MA%3D%3D",
    quote:
      "The attention to detail and professionalism exceeded all our expectations. This solution has streamlined our entire workflow process.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Thompson",
    role: "CTO",
    company: "FutureTech",
    photo:
      "https://www.realmenrealstyle.com/wp-content/uploads/2023/08/Attractive-Older-Men-Are-Confident.jpg",
    quote:
      "Incredible value and amazing support team. The technical implementation was flawless and the ongoing support has been exceptional.",
    rating: 5,
  },
  {
    id: 5,
    name: "Lisa Wang",
    role: "Creative Director",
    company: "DesignStudio",
    photo:
      "https://img.freepik.com/free-photo/pretty-smiling-joyfully-female-with-fair-hair-dressed-casually-looking-with-satisfaction_176420-15187.jpg?semt=ais_hybrid&w=740",
    quote:
      "Beautiful design and seamless functionality. Everything we hoped for and more. The user experience is absolutely phenomenal.",
    rating: 5,
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Operations Manager",
    company: "LogisticsPro",
    photo:
      "https://www.stryx.com/cdn/shop/articles/man-looking-attractive.jpg?v=1666662774",
    quote:
      "Game-changing solution that has improved our efficiency by 250%. The implementation was smooth and the results were immediate.",
    rating: 5,
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          {/* Large Beautiful Quotation Marks */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 -z-10">
            <div className="text-[200px] md:text-[300px] font-serif text-transparent bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 bg-clip-text opacity-30 leading-none select-none">
              &rdquo;
            </div>
          </div>

          <h1 className="text-green-700 text-sm sm:text-md md:text-lg lg:text-xl font-semibold italic relative z-10">
            Our Gallery
          </h1>
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 relative z-10">
            What Our Clients Say
          </h1>
          <p className="text-xs sm:text-sm md:text-md lg:text-lg text-gray-500 font-semibold max-w-3xl mx-auto relative z-10">
            Don&rdquo;t just take our word for it. Here&rdquo;s what industry
            leaders have to say about their experience working with us.
          </p>
          <div className="mt-8 flex justify-center items-center gap-2 relative z-10">
            <StarRating rating={5} />
            <span className="text-sm text-gray-600 ml-2">
              Based on 500+ reviews
            </span>
          </div>
        </div>

        {/* Swiper Testimonials Slider */}
        <div className="relative mb-16">
          <Swiper
            modules={[Autoplay, Pagination, Navigation, EffectCoverflow]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            effect="coverflow"
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white border-0 shadow-lg group mx-4">
                  <CardContent className="p-8 h-full flex flex-col">
                    {/* Beautiful Large Quote */}
                    <div className="mb-6 relative flex-grow">
                      <div className="absolute -top-4 -left-2 text-6xl font-serif text-transparent bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 bg-clip-text opacity-60 select-none">
                        &rdquo;
                      </div>
                      <p className="text-gray-700 leading-relaxed italic pt-8 relative z-10 mb-4">
                        {testimonial.quote}
                      </p>
                      <div className="absolute -bottom-2 -right-2 text-6xl font-serif text-transparent bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 bg-clip-text opacity-60 rotate-180 select-none">
                        &rdquo;
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="mb-6">
                      <StarRating rating={testimonial.rating} />
                    </div>

                    {/* Profile */}
                    <div className="flex items-center gap-4 mt-auto">
                      {/* Remove Image tag */}
                      <div className="relative">
                        <img
                          src={testimonial.photo || "/placeholder.svg"}
                          alt={testimonial.name}
                          width={60}
                          height={60}
                          className="rounded-full object-cover ring-4 ring-white shadow-lg"
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {testimonial.name}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {testimonial.role}
                        </p>
                        <p className="text-gray-500 text-sm font-medium">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Call to Action */}
        {/* <div className="text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-gray-600 mb-6">
              Experience the same exceptional results that our clients rave
              about.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
              Get Started Today
            </button>
          </div>
        </div> */}
      </div>

      {/* Custom Swiper Styles */}
      <style jsx global>{`
        .testimonials-swiper {
          padding: 50px 0;
        }

        .testimonials-swiper .swiper-pagination {
          bottom: 10px;
        }

        .testimonials-swiper .swiper-pagination-bullet {
          background: #3b82f6;
          opacity: 0.3;
        }

        .testimonials-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: #3b82f6;
        }

        .testimonials-swiper .swiper-button-next,
        .testimonials-swiper .swiper-button-prev {
          color: #3b82f6;
          background: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .testimonials-swiper .swiper-button-next:hover,
        .testimonials-swiper .swiper-button-prev:hover {
          background: #3b82f6;
          color: white;
          transform: scale(1.1);
        }

        .testimonials-swiper .swiper-button-next:after,
        .testimonials-swiper .swiper-button-prev:after {
          font-size: 16px;
          font-weight: bold;
        }

        .testimonials-swiper .swiper-slide {
          height: auto;
        }

        .testimonials-swiper .swiper-slide-active {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
}
