import { connectToDB } from "../../db/mongo";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  if (!body.name || !body.email) {
    throw createError({ statusCode: 400, statusMessage: "Missing fields" });
  }

  const db = await connectToDB();
  const result = await db.collection("customers").insertOne({
    name: body.name,
    email: body.email,
    status: "active",
    createdAt: new Date(),
  });

  return { success: true, id: result.insertedId };
});
