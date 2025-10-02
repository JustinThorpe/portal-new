import mongoose from "mongoose";

const uri = process.env.MONGODB_URI!;

let isConnected = false;

export async function connectMongo() {
  if (!isConnected) {
    await mongoose.connect(uri);
    isConnected = true;
  }
  return mongoose;
}
