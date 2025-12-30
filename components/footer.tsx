import React from "react";
import { Linkedin } from "lucide-react";
import Image from "next/image";
import { Button } from "./ui/button";

export default function Footer() {
  return (
    <footer className="relative w-full bg-liftly-green-600 text-white py-12 md:py-20 overflow-hidden min-h-110 flex flex-col-reverse gap-20 md:flex-row font-inter">

      {/* Logo */}
      <div className="flex-1 flex justify-start mb-6 md:mb-0">
        <Image
          src="/Liftly Footer Logo.svg"
          alt="Liftly Logo"
          width={0}
          height={0}
          className="w-65 md:w-100 h-auto md:h-100 object-contain"
          priority
        />
      </div>

      {/* Content */}
      <div className="flex-2 flex flex-col justify-between space-y-6 md:pt-6 md:space-y-10 px-5 md:px-12">

        <h2 className="text-md md:text-xl leading-8 space-y-6 mb-6 flex flex-col md:flex-row justify-between items-start md:items-start">
          <span className="max-w-md text-balanced text-left">
            Liftly Credit provides ethical, transparent zero-interest loans that remove financial stress and support long-term stability for individuals, families, and small businesses.
          </span>
          <span className="text-center md:text-right hover:text-gray-300">contact@liftlycredit.team</span>
        </h2>

        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-0">
          <p className="text-md md:text-xl max-w-4xl leading-8 justify-between flex flex-row gap-2 md:gap-10 md:items-start text-left">
            <span>&copy; {new Date().getFullYear()} LLPC Finance LLC</span>
            <span>Privacy Policy</span>
          </p>

          <h2 className="md:text-right flex flex-col p-0.5 md:items-end gap-1.5">
            <p className="md:font-semibold">Follow Us</p>
            <Button
              variant="default"
              className="bg-white w-fit h-fit rounded-md text-liftly-green-600 font-bold hover:bg-gray-200 hover:text-liftly-green-400 transition-colors duration-300"
            >
              <Linkedin className="text-liftly-700" />
            </Button>
          </h2>
        </div>
      </div>
    </footer>
  );
}
