import { useFetch } from "nuxt/app";
import type { User } from "~/types";

export default defineEventHandler(async (event) => {
  // console.log("event.method, event.node.req.url", event.method, event.node.req.url);
  // const { data, status } = await useFetch<User[]>("/api/customers");
  // return { data, status };
});