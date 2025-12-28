import mongoose, { Schema, Document, model, models } from "mongoose";

export interface ILoanApplication extends Document {
  firstName: string;
  lastName: string;
  phone: string;
  state: string;
  email: string;
  city: string;
  zip: string;
  amount: number;
  term: string;
  referral?: string;
  goal: string;
  createdAt: Date;
}

const LoanApplicationSchema = new Schema<ILoanApplication>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phone: { type: String, required: true },
  state: { type: String, required: true },
  email: { type: String, required: true },
  city: { type: String, required: true },
  zip: { type: String, required: true },
  amount: { type: Number, required: true },
  term: { type: String, required: true },
  referral: { type: String },
  goal: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const LoanApplication =
  models.LoanApplication || model<ILoanApplication>("LoanApplication", LoanApplicationSchema);

export default LoanApplication;
