// app/success/page.tsx (or wherever your success page is)

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Top Bar: Logo + Support Button */}
      <div className="px-6 py-4 md:px-12 lg:px-20 flex justify-between items-center border-b border-gray-200">
        <Link href="/">
          <Image
          src="/Liftly + Santa hat.svg"
          alt="Liftly Logo"
          width={180}
          height={60}
          className="object-contain"
        />
        </Link>

        <Button
          variant="outline"
          className="rounded-full border-transparent text-white bg-liftly-green-500 px-8 py-5 text-lg font-medium transition-all hover:bg-liftly-green-700 hover:text-white duration-300"
          asChild
        >
          <Link href="mailto:support@liftly.com">Support</Link>
        </Button>
      </div>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-lg">
          <div className="mb-7 flex justify-center">
            <Image
              src="/success-check-mark.png"
              alt="Success"
              width={70}
              height={70}
              className="object-contain"
            />
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-liftly-green-700 mb-4">
            Request Received
          </h1>

          {/* Description */}
          <p className="text-md text-liftly-green-700 leading-relaxed max-w-md mx-auto font-light">
            Thank you for submitting your request. We are processing your information and will contact you with the next step.
          </p>

          {/* Done Button */}
          <div className="mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-liftly-green-600 text-liftly-green-600 hover:bg-liftly-green-600 hover:text-white px-12 py-6 text-xl font-medium transition-all duration-300"
            >
              <Link href="/">Done</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}