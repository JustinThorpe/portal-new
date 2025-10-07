import { MongoClient, Db } from "mongodb";

let client: MongoClient;
let db: Db;

export async function connectToDB() {
  if (db) return db; // Reuse existing connection

  const uri = process.env.MONGO_URI || "mongodb://localhost:27017";
  client = new MongoClient(uri);
  await client.connect();

  db = client.db(process.env.MONGO_DB || "nuxt_app");
  return db;
}
