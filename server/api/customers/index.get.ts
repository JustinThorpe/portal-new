import { connectToDB } from "../../db/mongo";

export default defineEventHandler(async () => {
  const db = await connectToDB();
  return await db.collection("customers").find().toArray();
});
