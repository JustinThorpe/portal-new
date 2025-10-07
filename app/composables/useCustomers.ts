import type { User } from "~/types";

export function useCustomers() {
  const { data, pending, refresh, status } = useFetch<User[]>("/api/customers");
  return { data, pending, refresh, status };
}