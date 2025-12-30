"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import SectionHeader from "./section-header";
import { useCaseList } from "@/app/_components/data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";

import { useState, useRef, useEffect } from "react";
import LoanApplicationDialog from "./loan-form";

export default function UseCaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % useCaseList.length;
      setActiveIndex(nextIndex);
      swiperRef.current?.slideTo(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleTitleClick = (index: number) => {
    setActiveIndex(index);
    swiperRef.current?.slideTo(index);
  };

  return (
    <section className="bg-background py-16 md:py-24 lg:py-32">
      <div className="px-6 md:px-12 w-full">
        <SectionHeader headerTitle="How We Help" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Titles */}
          <div className="flex flex-col justify-center text-liftly-green-700 space-y-6">
            {useCaseList.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                onClick={() => handleTitleClick(index)}
                className={`group px-0 py-0 h-auto justify-start bg-transparent hover:bg-transparent transition-transform duration-300 text-gray-500 ${
                  activeIndex === index
                    ? "scale-100 text-liftly-green-700"
                    : "scale-95"
                }`}
              >
                <h3 className="text-2xl md:text-3xl lg:text-5xl font-semibold tracking-wide">
                  {item.title}
                </h3>
              </Button>
            ))}

            <LoanApplicationDialog>
              <Button
                size="lg"
                className="w-fit bg-liftly-green-400 hover:bg-liftly-green-500 text-white rounded-3xl px-8 py-6 text-lg font-medium rounded-2xl"
              >
                Start Application
              </Button>
            </LoanApplicationDialog>
          </div>

          {/* Images */}
          <div className="relative w-full">
            <Swiper
              slidesPerView={1}
              direction="vertical"
              touchStartPreventDefault={false}
              passiveListeners={false}   
              modules={[Autoplay, EffectFade]}
              allowTouchMove={false}
              className="w-full h-125 rounded-3xl"
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
            >
              {useCaseList.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-md">
                    <Image
                      src={item.image.replace("/public", "")}
                      alt={item.title}
                      fill
                      className="object-cover rounded-3xl"
                      priority
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
