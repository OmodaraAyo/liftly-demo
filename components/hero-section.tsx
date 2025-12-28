"use client";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import LoanForm from "./loan-form";
import LoanApplicationDialog from "./loan-form";

export default function HeroSection() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden lg:h-200">
      {/* Background Image */}
      <div className="absolute inset-0 ">
        <Image
          src="/christmas-hero-section.png"
          alt="Luchtfoto bosweg"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Diagonal purple overlays */}
      {/* <div className="absolute top-0 right-0 w-[50%] md:w-[40%] h-[25%] md:h-[40%] bg-brand-red-200 clip-diagonal-top-right" />
      <div className="absolute bottom-0 left-0 w-[50%] md:w-[40%] h-[25%] md:h-[40%] bg-brand-red-200 clip-diagonal-top-right scale-x-[-1] scale-y-[-1]" /> */}

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 flex flex-col justify-between min-h-screen lg:min-h-full pt-12 pb-3">
        <div className="flex justify-between items-center">
          <Image
            src="/Liftly + Santa hat.svg"
            alt="Digitale Doetank"
            width={200}
            height={70}
            className="object-contain"
          />

          <LoanApplicationDialog>
            <Button
              variant="outline"
              size="xl"
              className="rounded-full border-none text-liftly-green-600 backdrop-blur-md bg-white
                         hover:bg-liftly-green-600 hover:text-white hover:border-white
                         transition-all duration-300 font-ngetic text-[18px] lg:text-[22px] lg:shadow-lg"
            >
              Apply Now
            </Button>
          </LoanApplicationDialog>
        </div>

        {/* Hero Title */}
        <div className="text-white -mt- font-ngetic">
          <h1 className="font-semibold tracking-[0.2rem] leading-loose text-balance">
            <span className="block text-left text-5xl md:text-7xl lg:text-8xl">
              Fair Funding
            </span>
            <span className="block text-5xl md:text-7xl lg:text-8xl mt-10 text-right flex-1">
              <span className="text-liftly-red-200 italic"> Without </span> 
              New Debt
            </span>
          </h1>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center text-white">
          {/* <ArrowDown className="w-8 h-8 mx-auto animate-bounce" /> */}
          <div className="w-1 h-10 bg-gray-300/45 relative rounded-full mx-auto">
            <div className="w-1 h-2.5 absolute bg-white rounded-full"></div>
          </div>
          <p className="text-lg md:text-xl mb-4 opacity-90">Scroll down</p>
        </div>

         {/* <LoanForm /> */}
      </div>
    </section>
  );
}