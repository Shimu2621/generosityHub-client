/* eslint-disable react/no-unknown-property */
"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectCoverflow,
} from "swiper/modules";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import PropTypes from "prop-types";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

// Sample testimonials data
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

const TestimonialCard = ({ testimonial }) => {
  return (
    <Card className="h-full bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
      <CardContent className="p-8 h-full flex flex-col">
        {/* Quote Icon */}
        <div className="mb-6">
          <Quote className="w-10 h-10 text-green-700 fill-green-500 opacity-20 group-hover:opacity-40 transition-opacity" />
        </div>

        {/* Quote Text */}
        <blockquote className="text-gray-700 text-lg leading-relaxed mb-8 flex-grow">
          &rsquo;{testimonial.quote}&rsquo;
        </blockquote>

        {/* Rating */}
        <div className="flex gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        {/* Author Info */}
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16 ring-2 ring-gray-100">
            <AvatarImage
              src={testimonial.photo || "/placeholder.svg"}
              alt={testimonial.name}
            />
            <AvatarFallback className="bg-gradient-to-br from-green-500 to-green-700 text-white font-semibold text-lg">
              {testimonial.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h4 className="font-bold text-gray-900 text-lg mb-1">
              {testimonial.name}
            </h4>
            <p className="text-gray-600 text-sm">{testimonial.role}</p>
            <p className="text-green-600 text-sm font-semibold">
              {testimonial.company}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

TestimonialCard.propTypes = {
  testimonial: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    photo: PropTypes.string,
    quote: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
  }).isRequired,
};

const Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="py-20 bg-gray-100 relative overflow-hidden">
      {/* Custom CSS for green pagination dots */}
      <style jsx>{`
        .green-pagination .swiper-pagination-bullet {
          background-color: #10b981 !important;
          opacity: 0.3 !important;
        }
        .green-pagination .swiper-pagination-bullet-active {
          background-color: #059669 !important;
          opacity: 1 !important;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h1
            className="text-green-700 text-sm sm:text-md md:text-lg lg:text-xl mb-4 font-semibold italic"
            data-aos="zoom-in"
          >
            Our Customer Stories
          </h1>
          <h2 className="text-4xl sm:text-5xl lg:text-4xl font-bold text-gray-900 mb-3">
            Loved by{" "}
            <span className="bg-gradient-to-r from-green-600 to-green-950 bg-clip-text text-transparent">
              thousands
            </span>
          </h2>
          <p className="pb-4 text-xs sm:text-sm md:text-md lg:text-lg text-gray-500 font-semibold">
            See what our customers have to say about their experience working
            with us. Real stories <br /> from real people who&rsquo;ve
            transformed their business.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
            spaceBetween={30}
            loop={true}
            slidesPerView={1}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            effect="coverflow"
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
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
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            className="green-pagination !pb-16"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id} className="h-auto">
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <Button
            ref={prevRef}
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-lg border-gray-200 hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            ref={nextRef}
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-white shadow-lg border-gray-200 hover:bg-gray-50 hover:shadow-xl transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
