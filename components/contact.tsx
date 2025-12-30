import { Button } from "@/components/ui/button";
import Image from "next/image";
import SectionHeader from "./section-header";

export default function ContactSection() {
  return (
    <section className="bg-background py-16 md:py-24 min-h-90 md:min-h-150 flex items-center">
      <div className="px-6 md:px-12 w-full text-liftly-green-700">
        <div className="flex flex-col gap-4 font-inter items-center py-3">
        <p className="space-y-10 text-sm md:text-xl md:max-w-xl text-balance tracking-wide leading-8">Want to know more? Send us a message.</p>
        <p className=" text-center w-full text-4xl md:text-5xl lg:text-8xl font-bold leading-tight tracking-wider md:tracking-normal xl:tracking-wider text-foreground max-w-5xl text-balance hover:text-liftly-red-200 cursor-pointer">contact@liftly.team</p>
        </div>
      </div>
    </section>
  );
}
