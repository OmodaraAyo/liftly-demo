import { Button } from "@/components/ui/button";
import Image from "next/image";
import SectionHeader from "./section-header";

export default function MissionSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="px-6 md:px-12 w-full text-liftly-green-700">
        {/* Section Header */}
        <SectionHeader headerTitle="Our Purpose" />

        {/* Main content area with title and description */}
        <div className="flex flex-col gap-5 md:gap-10 font-inter">
          <div className="">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-foreground max-w-5xl text-balance">
              Making Christmas Possible with Zero-Interest Loans for Businesses, Families & Individuals
            </h2>
          </div>


          <div className="space-y-10 text-lg md:text-xl text-black md:max-w-xl text-balance place-self-center p-6 md:p-12 ml-12 md:ml-60 tracking-wide leading-8">
            <p>
              We're here to help you focus on what truly matters celebrating with loved ones, growing your business, or meeting personal needs without the burden of interest or hidden costs.
            </p>

            <p>
               Our simple, transparent zero interest loan program is designed to support a wide range of needs. From preparing for seasonal demand to planning important milestones or covering personal expenses, we provide fast, fair funding with no interest and no hidden costs.
            </p>import sectionHeader from './section-header';


            {/* Optional CTA – you can uncomment if you want a button here */}
            {/* <Button size="lg" className="mt-8 w-fit">
              Apply Now
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
}