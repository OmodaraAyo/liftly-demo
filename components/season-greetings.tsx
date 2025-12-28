"use client";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SeasonGreetingsSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/chirstmas-people.png"
          alt="Luchtfoto bosweg"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-liftly-red-500/20" />
      </div>

    {/* <div className="absolute w-[20%] h-[10%] md:w-[20%] md:h-[20%] bg-white/60 top-0 right-0"></div> */}
    {/* <div className="absolute w-[30%] h-[20%] md:w-[80%] md:h-[15%] bg-[#FFFFFF] bottom-5"></div> */}

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-12 flex flex-col justify-between min-h-screen py-12">
        
      </div>
    </section>
  );
}