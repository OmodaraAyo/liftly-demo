"use client";

import { useState, useEffect } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { E164Number } from "libphonenumber-js";
import { useRouter } from "next/navigation";
import { submitLoanRequest } from "@/app/actions";
import usaStateCityList from "usastatecitylist";
import { sendGTMEvent } from "@next/third-parties/google";
import { ScrollArea } from "./ui/scroll-area";

interface LoanApplicationDialogProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function LoanApplicationDialog({
  children,
  open: externalOpen,
  onOpenChange: externalOnOpenChange,
}: LoanApplicationDialogProps) {
  // Dialog state
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = externalOpen !== undefined;
  const open = isControlled ? externalOpen! : internalOpen;
  const setOpen = isControlled ? externalOnOpenChange! : setInternalOpen;

  const router = useRouter();

  // Form state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [phoneNumber, setPhoneNumber] = useState<E164Number | undefined>(
    undefined
  );
  const [selectedState, setSelectedState] = useState("");
  const [availableCities, setAvailableCities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [isCitylOading, setIsCityLoading] = useState(false);

  const usStatesList = usaStateCityList.GetState();

  useEffect(() => {
    if (!selectedState) {
      setAvailableCities([]);
      setSelectedCity("");
      setZipCode("");
      return;
    }

    setIsCityLoading(true);

    setTimeout(() => {
      const citiesForSelectedState =
        usaStateCityList.GetCities(selectedState) || [];
      setAvailableCities(citiesForSelectedState);
      setSelectedCity("");
      setZipCode("");
      setIsCityLoading(false);
    }, 1000);
  }, [selectedState]);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    formData.set("phone", phoneNumber || "");
    formData.set("state", selectedState);
    formData.set("city", selectedCity);
    formData.set("zip", zipCode);

    try {
      await submitLoanRequest(formData);

      sendGTMEvent({
        event: "generate_lead",
        form_id: "loan-application",
        form_status: "submitted",
        form_location: "landing-page",
        form_type: "Loan Application",
        loan_amount: Number(formData.get("amount")) || 0,
        loan_term: (formData.get("term") as String) || "unknown",
        state: selectedState,
        city: selectedCity,
        zip: zipCode,
        goal: ((formData.get("goal") as string) || "").substring(0, 100),
        referral: (formData.get("referral") as string) || "",
        value: 1000,
        currency: "USD",
      });
      toast.success("Loan application submitted successfully!");
      router.push("/success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Submission failed.";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="w-full sm:w-[95vw] md:max-w-3xl! px-0 bg-white rounded-xl max-h-[85vh] md:max-h-[90vh] overflow-hidden touch-pan-y max-w-[90vw]!">
        <DialogHeader className="text-left mb-6">
          <DialogTitle className="text-2xl font-semibold -mt-3 px-5 md:px-8">
            Loan Application
          </DialogTitle>
        </DialogHeader>

        <div className="border-t border-liftly-green-700 -mt-6 mb-4"></div>

        <form onSubmit={handleFormSubmit} className="space-y-8 ">
          <ScrollArea className="overscroll-contain touch-pan-y h-112 px-5 md:px-8">
            <div className="space-y-6 pb-16 md:pb-10 h-full">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="tracking-wider">
                    First Name <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    placeholder="John"
                    required
                    className="w-full focus:border-liftly-green-700 focus:ring-liftly-green-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="tracking-wider">
                    Last Name <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    placeholder="Doe"
                    required
                    className="w-full focus:border-liftly-green-700 focus:ring-liftly-green-700"
                  />
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="tracking-wider">
                    Phone Number <span className="text-liftly-red-200">*</span>
                  </Label>
                  <PhoneInput
                    id="phone"
                    value={phoneNumber}
                    onChange={setPhoneNumber}
                    defaultCountry="US"
                    international={false}
                    countryCallingCodeEditable={false}
                    placeholder="(555) 123-4567"
                    maxLength={14}
                    inputComponent={Input as any}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="tracking-wider">
                    Email <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full focus:border-liftly-green-700 focus:ring-liftly-green-700"
                  />
                </div>
              </div>

              {/* State & City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="state" className="tracking-wider">
                    State <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Select
                    name="state"
                    value={selectedState}
                    onValueChange={setSelectedState}
                    required
                    // disabled={isStatesLoading || !!statesError}
                  >
                    <SelectTrigger id="state" className="w-full text-base">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {usStatesList.map((stateName: any) => (
                        <SelectItem key={stateName} value={stateName}>
                          {stateName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city" className="tracking-wider">
                    Current City <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Select
                    name="city"
                    value={selectedCity}
                    onValueChange={setSelectedCity}
                    required
                    disabled={!availableCities.length || isCitylOading}
                  >
                    <SelectTrigger id="city" className="w-full">
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from(new Set(availableCities)).map(
                        (cityName, index) => (
                          <SelectItem
                            key={`${cityName}-${index}`}
                            value={cityName}
                          >
                            {cityName}
                          </SelectItem>
                        )
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* ZIP & Loan Amount */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="zip" className="tracking-wider">
                    ZIP Code <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Input
                    id="zip"
                    name="zip"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Enter ZIP code"
                    maxLength={5}
                    minLength={5}
                    required
                    className="w-full focus:border-liftly-green-700 focus:ring-liftly-green-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount" className="tracking-wider">
                    Loan Amount <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    placeholder="15,000"
                    min={1000}
                    required
                    className="w-full focus:border-liftly-green-700 focus:ring-liftly-green-700"
                  />
                </div>
              </div>

              {/* Loan Term & Referral */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="term" className="tracking-wider">
                    Loan Term <span className="text-liftly-red-200">*</span>
                  </Label>
                  <Select name="term" required>
                    <SelectTrigger id="term" className="w-full">
                      <SelectValue placeholder="Select repayment period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2-weeks">2 weeks</SelectItem>
                      <SelectItem value="1-month">1 month</SelectItem>
                      <SelectItem value="3-months">3 months</SelectItem>
                      <SelectItem value="6-months">6 months</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="referral" className="tracking-wider">
                    Referral Code
                  </Label>
                  <Input
                    id="referral"
                    name="referral"
                    placeholder="Enter code"
                    className="w-full focus:border-liftly-green-700 focus:ring-liftly-green-700"
                  />
                </div>
              </div>

              {/* Goal */}
              <div className="space-y-2">
                <Label htmlFor="goal" className="tracking-wider">
                  Goal <span className="text-liftly-red-200">*</span>
                </Label>
                <Textarea
                  id="goal"
                  name="goal"
                  placeholder="What would you like funding for?"
                  rows={4}
                  maxLength={500}
                  required
                  className="resize-none focus:border-liftly-green-700 focus:ring-liftly-green-700 w-full h-25"
                />
                <p className="text-xs text-muted-foreground">
                  Maximum 500 characters
                </p>
              </div>
            </div>
          </ScrollArea>
          <div className="sticky bottom-0 bg-white pt-4 w-full border-t border-liftly-green-700">
            <div className="px-5 md:px-8">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-liftly-green-600 hover:bg-liftly-green-700 text-white py-6 text-lg rounded-2xl font-medium"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
