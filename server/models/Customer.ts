import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  id: String,
  name: String,
  email: String,
});

export const Customer =
  mongoose.models.Customer || mongoose.model("Customer", customerSchema);