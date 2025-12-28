"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function submitLoanRequest(formData: FormData) {
  const firstName = formData.get("firstName") as string
  const lastName = formData.get("lastName") as string
  const phone = formData.get("phone") as string
  const location = formData.get("location") as string
  const decemberGoal = formData.get("decemberGoal") as string
  const amountRequested = formData.get("amountRequested") as string
  const repaymentPeriod = formData.get("repaymentPeriod") as string
  const referralCode = formData.get("referralCode") as string

  // Validation
  if (!firstName || !lastName || !phone || !location || !decemberGoal || !amountRequested || !repaymentPeriod) {
    throw new Error("Please fill in all required fields")
  }

  if (Number(amountRequested) <= 0) {
    throw new Error("Amount requested must be greater than zero")
  }

  // Send email to admin
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "vosey20230@nctime.com",
      subject: "New December Loan Request",
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #1a1a1a; border-bottom: 2px solid #e5e5e5; padding-bottom: 16px;">
            New Loan Request
          </h1>
          
          <div style="margin: 24px 0;">
            <h2 style="color: #374151; font-size: 18px; margin-bottom: 16px;">Applicant Information</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Name:</td>
                <td style="padding: 8px 0; color: #1a1a1a;">${firstName} ${lastName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Phone:</td>
                <td style="padding: 8px 0; color: #1a1a1a;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Location:</td>
                <td style="padding: 8px 0; color: #1a1a1a;">${location}</td>
              </tr>
            </table>
          </div>

          <div style="margin: 24px 0;">
            <h2 style="color: #374151; font-size: 18px; margin-bottom: 16px;">Loan Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Amount Requested:</td>
                <td style="padding: 8px 0; color: #1a1a1a;">$${Number(amountRequested).toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Repayment Period:</td>
                <td style="padding: 8px 0; color: #1a1a1a;">${repaymentPeriod}</td>
              </tr>
              ${
                referralCode
                  ? `
              <tr>
                <td style="padding: 8px 0; font-weight: 600; color: #6b7280;">Referral Code:</td>
                <td style="padding: 8px 0; color: #1a1a1a;">${referralCode}</td>
              </tr>
              `
                  : ""
              }
            </table>
          </div>

          <div style="margin: 24px 0;">
            <h2 style="color: #374151; font-size: 18px; margin-bottom: 8px;">December Goal</h2>
            <p style="color: #1a1a1a; line-height: 1.6; background: #f9fafb; padding: 16px; border-radius: 8px;">
              ${decemberGoal}
            </p>
          </div>

          <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e5e5; color: #6b7280; font-size: 14px;">
            <p>Submitted on ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
    })
  } catch (error) {
    console.error("[v0] Failed to send email:", error)
    throw new Error("Failed to send email notification. Please try again.")
  }
}
