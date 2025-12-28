"use client";

import { useState } from "react";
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


const fetcher = (url: string) => fetch(url).then((res) => res.json());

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
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = externalOpen !== undefined;
  const open = isControlled ? externalOpen! : internalOpen;
  const setOpen = isControlled ? externalOnOpenChange! : setInternalOpen;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { data: geo, isLoading: statesLoading, error: statesError } = useSWR(
    "/api/geo",
    fetcher,
    { revalidateOnFocus: false }
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);

    try {
      console.log("Loan Application Submitted:", Object.fromEntries(formData));
      // await submitLoanRequest(formData);
      // setOpen(false); // Close on success if you want
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="w-full md:max-w-3xl! px-8  bg-white rounded-lg overflow-y-auto max-h-[90vh]">
        <DialogHeader className="text-left mb-6">
          <DialogTitle className="text-2xl font-semibold -mt-3">Loan Application</DialogTitle>
        </DialogHeader>

        <div className="-mx-8 border-t border-liftly-green-700 -mt-6 mb-4"></div>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* First & Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="tracking-wider">First Name</Label>
              <Input id="firstName" name="firstName" placeholder="John" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="tracking-wider">Last Name</Label>
              <Input id="lastName" name="lastName" placeholder="Doe" required />
            </div>
          </div>

          {/* Phone & State */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="tracking-wider">Phone Number</Label>
              <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state" className="tracking-wider">State</Label>
              <Select name="state" required disabled={statesLoading || !!statesError}>
                <SelectTrigger id="state" className="w-full">
                  <SelectValue
                    placeholder={
                      statesLoading
                        ? "Select state"
                        : statesError
                        ? "Failed to load"
                        : "Select state"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {geo?.map((state: { value: string; label: string }) => (
                    <SelectItem key={state.value} value={state.value}>
                      {state.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* City & ZIP */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="city" className="tracking-wider">Current City</Label>
              <Input id="city" name="city" placeholder="Enter city" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="zip" className="tracking-wider">ZIP Code</Label>
              <Input id="zip" name="zip" placeholder="Enter ZIP code" required />
            </div>
          </div>

          {/* Amount & Term */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="amount" className="tracking-wider">Loan Amount</Label>
              <Input id="amount" name="amount" type="number" placeholder="15,000" min="1" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="term" className="tracking-wider">Loan Term</Label>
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
          </div>

          {/* Referral & Goal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="referral" className="tracking-wider">Referral code</Label>
              <Input id="referral" name="referral" placeholder="Enter code" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="goal" className="tracking-wider">Goal</Label>
              <Textarea
                id="goal"
                name="goal"
                placeholder="What would you like funding for?"
                rows={4}
                maxLength={500}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground">Maximum 500 characters</p>
            </div>
          </div>

          {error && (
            <p className="text-center text-destructive bg-destructive/10 py-3 rounded-md">
              {error}
            </p>
          )}

          <div className="-mx-8 border-t border-liftly-green-700 mb-4"></div>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full bg-liftly-green-600 hover:bg-liftly-green-700 text-white py-6 text-lg rounded-full font-medium"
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
        </form>
      </DialogContent>
    </Dialog>
  );
}