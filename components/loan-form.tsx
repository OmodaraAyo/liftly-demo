"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { submitLoanRequest } from "@/app/actions"
import { Dialog, DialogContent } from "@radix-ui/react-dialog"
import { DialogHeader } from "./ui/dialog"

export default function LoanForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    const formData = new FormData(e.currentTarget)

    try {
      await submitLoanRequest(formData)
      router.push("/success")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit request. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={true}>
      <DialogContent className="max-w-2xl">
      <DialogHeader>
        <h1>Application Details</h1>
        <p>All fields are required unless marked optional</p>
      </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" name="firstName" type="text" required placeholder="John" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" name="lastName" type="text" required placeholder="Doe" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="(555) 123-4567"
              pattern="[0-9\s$$$$\-\+]+"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">City / State</Label>
            <Input id="location" name="location" type="text" required placeholder="San Francisco, CA" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="decemberGoal">December Goal</Label>
            <Textarea
              id="decemberGoal"
              name="decemberGoal"
              required
              placeholder="Tell us what you're hoping to achieve this December..."
              maxLength={500}
              rows={4}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">Maximum 500 characters</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="amountRequested">Amount Requested ($)</Label>
              <Input
                id="amountRequested"
                name="amountRequested"
                type="number"
                required
                min="1"
                step="1"
                placeholder="5000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="repaymentPeriod">Repayment Period</Label>
              <Select name="repaymentPeriod" required>
                <SelectTrigger id="repaymentPeriod">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2 weeks">2 weeks</SelectItem>
                  <SelectItem value="1 month">1 month</SelectItem>
                  <SelectItem value="Custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="referralCode">Referral Code (optional)</Label>
            <Input id="referralCode" name="referralCode" type="text" placeholder="Enter code if you have one" />
          </div>

          {error && <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}

          <div className="space-y-4 pt-4">
            <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Request"
              )}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              No interest • No obligation • We&apos;ll contact you shortly
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
