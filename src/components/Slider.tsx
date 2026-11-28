"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const sliderInfo = [
  {
    eyebrow: "NEW COLLECTION",
    title: "Find Your Everyday Style",
    description:
      "Discover the latest trends and find the pieces that make every day feel special.",
    image: "/assets/pictures/slide1.jpg",
    imagePosition: "object-center",
    contentPosition: "items-start text-left",
    overlay: "bg-gradient-to-r from-[#fff8ed]/95 via-[#fff8ed]/75 to-transparent",
  },
  {
    eyebrow: "CURATED FOR YOU",
    title: "Little Details. Big Style.",
    description:
      "Explore timeless accessories and everyday essentials selected just for you.",
    image: "/assets/pictures/slide2.jpg",
    imagePosition: "object-center",
    contentPosition: "items-start text-left",
    overlay: "bg-gradient-to-r from-[#fff8ed]/95 via-[#fff8ed]/75 to-transparent",
  },
];

export default function Slider() {
  return (
    <section className="w-full">
      <section className="home-hero-shell group relative">
        <Swiper
          slidesPerView={1}
          loop
          pagination={{ clickable: true }}
          navigation={{ prevEl: ".home-hero-arrow-prev", nextEl: ".home-hero-arrow-next" }}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          modules={[Pagination, Navigation, Autoplay]}
          className="home-hero-swiper overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.07)]"
        >
          {sliderInfo.map((slide, index) => (
            <SwiperSlide key={slide.title}>
              <section className="relative min-h-77.5 overflow-hidden sm:min-h-90 lg:min-h-102.5">
                <Image
                  src={slide.image}
                  alt={index === 0 ? "New fashion collection" : "Selected accessories and lifestyle products"}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 90vw, 100vw"
                  className={`object-cover ${slide.imagePosition}`}
                />
                <section className={`absolute inset-0 ${slide.overlay}`} />
                <section className={`relative z-10 flex min-h-77.5 flex-col justify-center px-7 py-12 sm:min-h-90 sm:px-12 lg:min-h-102.5 lg:px-16 ${slide.contentPosition}`}>
                  <span className="mb-4 inline-flex rounded-full bg-blue-600/10 px-4 py-2 text-xs font-bold tracking-[0.12em] text-blue-700">
                    {slide.eyebrow}
                  </span>
                  <h1 className="max-w-xl text-3xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h1>
                  <p className="mt-4 max-w-md text-sm leading-6 text-slate-700 sm:text-base">
                    {slide.description}
                  </p>
                  <Link
                    href="/shop"
                    className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                  >
                    Explore Collection <span className="ml-2">→</span>
                  </Link>
                </section>
              </section>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          className="home-hero-arrow home-hero-arrow-prev"
        >
          <ArrowBackIosNewIcon/>
        </button>
        <button
          type="button"
          className="home-hero-arrow home-hero-arrow-next"
          >
          <ArrowForwardIosIcon/>
        </button>
      </section>
    </section>
  );
}
