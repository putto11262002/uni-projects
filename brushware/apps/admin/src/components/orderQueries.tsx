// orderQueries.ts

import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

export const useOrdersCount = () => {
  const { data: ordersCount } = useQuery<number>(["ordersCount"], async () => {
    const response = await api.get("http://localhost:3001/api/orders");
    return response.data.length;
  });

  return ordersCount; // Return the ordersCount value
};
