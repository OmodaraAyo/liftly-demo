import React from "react";
import { Edit, Clock, Truck, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { howItWorksSteps } from "@/app/_components/data";
import Image from "next/image";
import SectionHeader from "./section-header";

export default function HowItWorksSection() {
  return (
    <section className="relative w-full bg-liftly-green-600 text-white py-20 px-6 md:px-12 overflow-hidden min-h-150">
      {/* Decorative SVG Lines */}
      <div className="absolute top-0 right-0 w-65 h-65 sm:w-1/3 sm:h-1/2 pointer-events-none opacity-80 flex justify-end items-start">
        <Image
          src="/decorative-lines-top-right.svg"
          alt="Decorative Lines"
          width={383}
          height={383}
          className="object-contain"
        />
      </div>

      <div className="hidden xl:block absolute bottom-3 md:-bottom-10 left-0 w-1/3 md:h-1/2 pointer-events-none opacity-80">
        <Image
          src="/decorative-lines-bottom-left.svg"
          alt="Decorative Lines"
          width={223}
          height={223}
          className="object-contain"
        />
      </div>

      <div className="mt-10">
        <SectionHeader
          headerTitle="How It Works"
          imageSrc="/how-it-works-icon.png"
          font="inter"
        />
      </div>
      <div className="px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-y-16 relative z-10 place-items-start justify-items-start max-w-6xl mx-auto md:mr-12 xl:ml-40">
        {howItWorksSteps.map((step, index) => {
          const isImageIcon = typeof step.icon === "string";

          return (
            <div
              key={index}
              className={cn(
                "flex flex-col gap-4 py-3 md:max-w-[24rem]",
                index === 1 ? "md:mt-26" : "",
                index === 3 ? "md:mt-48" : ""
              )}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center">
                  {isImageIcon ? (
                    <Image
                      src={step.icon as string}
                      alt={step.title}
                      width={index === 2 ? 32 : 21}
                      height={index === 2 ? 32 : 21}
                      className="object-contain"
                    />
                  ) : (
                    <step.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  )}
                </div>
                <h3 className="text-lg md:text-2xl font-semibold tracking-wide">
                  {step.title}
                </h3>
              </div>

              <div className="text-gray-300 leading-relaxed text-[15px] lg:text-[19px] max-w-sm tracking-wider font-light">
                <p>{step.description}</p>
                {step.note && (
                  <p className="mt-2 italic opacity-90">
                    <span className="font-bold text-white not-italic">
                      Note:
                    </span>{" "}
                    {step.note}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
