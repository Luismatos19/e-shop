import { api } from "../api/api";
import { useQuery } from "@tanstack/react-query";

export function useProducts<T = any>() {
  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["products", "voyager-hoodie"],
    queryFn: () =>
      api.get<T>("products/voyager-hoodie").then((res) => res.data),
  });

  return { products: data, error, isLoading, isError };
}
