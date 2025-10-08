import type { User } from "~/types";

export const useCustomers = () => {
  const data = ref<User[]>([]);
  // const status = ref<string | null>(null);
  return {
    async fetchCustomers() {
      const response = await $fetch<{ data: User[], status: string }>("/api/services");
      data.value = response.data;
      // status.value = response.status;
      // return { data: data.value, status: status.value };
    },
    data,
    // status
  }
}