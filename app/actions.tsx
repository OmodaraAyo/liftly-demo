"use server"

import LoanApplication from "@/database/models/LoanApplications";
import connectToMongo from "@/database/mongodb";
import { Resend } from "resend"
const resend = new Resend(process.env.RESEND_API_KEY)

export async function submitLoanRequest(formData: FormData) {
  await connectToMongo();

  // Convert formData to JS object
  const data = Object.fromEntries(formData) as any;
  
  
  // Validation
  if (!data.firstName || !data.lastName || !data.phone || !data.email || !data.state || !data.goal || !data.amount || !data.term) {
    throw new Error("Please fill in all required fields")
  }

  /* create loan application object */
   const loanApp = new LoanApplication({
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    email: data.email,
    state: data.state, 
    city: data.city,
    zip: data.zip,
    amount: Number(data.amount),
    term: data.term,
    referral: data.referral || "",
    goal: data.goal,
  });

  
  await loanApp.save();

  // Email
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "vosey20230@nctime.com",
      subject: "New Loan Request",
      html: `
        <h1>Loan Request</h1>
        <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>State:</strong> ${data.state}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>City:</strong> ${data.city || "N/A"}</p>
        <p><strong>ZIP:</strong> ${data.zip || "N/A"}</p>
        <p><strong>Amount:</strong> $${Number(data.amount).toLocaleString()}</p>
        <p><strong>Repayment:</strong> ${data.term}</p>
        ${data.referral ? `<p><strong>Referral:</strong> ${data.referral}</p>` : ""}
        <p><strong>Goal:</strong><br>${data.goal}</p>
        <hr />
        <p>Submitted on ${new Date().toLocaleString()}</p>
      `
    });
  } catch (error) {
    console.error("Failed to send email:", error);
    throw new Error("Failed to send email notification. Please try again.");
  }
}
