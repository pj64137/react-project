import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination } from "swiper/modules"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

import banner1 from "../assets/banner1.webp"
import banner2 from "../assets/banner2.png"
import banner3 from "../assets/banner1.webp"

export default function Banner() {

  const slides = [
    {
      img: banner1,
      title: "Welcome to Our Website",
      desc: "We provide best services for your business growth and digital solutions."
    },
    {
      img: banner2,
      title: "Automobile Logistic Services",
      desc: "Fast, safe and reliable transport solutions for your vehicles."
    },
    {
      img: banner3,
      title: "Mobile & Tech Solutions",
      desc: "Smart digital solutions for modern businesses and users."
    }
  ]

  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 3000 }}
      navigation
      pagination={{ clickable: true }}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="relative h-[500px]">

            {/* Image */}
            <img src={slide.img} className="w-full h-full object-cover" />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center text-left">
             <div className="max-w-5xl mx-auto w-full sm:px-6 md:px-6">

                <div className="max-w-xl text-white">

                  <h1 className="text-3xl md:text-5xl font-bold text-white">
                    {slide.title}
                  </h1>

                  <p className="mt-3 text-lg text-gray-200">
                    {slide.desc}
                  </p>

                  <div className="mt-5 flex gap-4">
                    <button className="bg-blue-600 px-5 py-2 rounded hover:bg-blue-700">
                      Get Started
                    </button>

                    <button className="bg-white text-black px-5 py-2 rounded hover:bg-gray-200">
                      Learn More
                    </button>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}