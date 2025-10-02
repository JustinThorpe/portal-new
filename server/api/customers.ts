import { connectMongo } from "../utils/mongo";
import { Customer } from "../models/Customer";

export default eventHandler(async () => {
  await connectMongo();
  const customersInMongo = await Customer.find();
  console.log(customersInMongo);
  return customersInMongo;
});
