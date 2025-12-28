import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <CheckCircle2 className="h-20 w-20 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4 text-balance">
          Request Received
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Thank you for submitting your December support request. Our team will contact you shortly to discuss next
          steps.
        </p>
        <Button asChild variant="outline">
          <Link href="/">Return to Form</Link>
        </Button>
      </div>
    </main>
  )
}
