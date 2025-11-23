import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { debounce } from "lodash";
import { apiLocal } from "../api/api2";

type SearchParams = {
  page: number;
  pageSize: number;
  search: string;
};

async function fetchProducts(params: SearchParams) {
  const response = await apiLocal.get("/transactions", {
    params: {
      _page: params.page,
      _limit: params.pageSize,
      description: params.search,
      _sort: "amount",
    },
  });

  return response.data;
}

export function useProducts() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [search, setSearch] = useState("");

  const debouncedSetSearch = useMemo(
    () =>
      debounce((value: string) => {
        setPage(1);
        setSearch(value);
      }, 500),
    []
  );

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", page, pageSize, search],
    queryFn: () => fetchProducts({ page, pageSize, search }),
  });

  return {
    data,
    isLoading,
    isError,
    page,
    pageSize,
    search,
    setPage,
    setSearch: debouncedSetSearch,
  };
}
