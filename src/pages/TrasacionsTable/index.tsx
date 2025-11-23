"use client";

import { useState } from "react";
import { useProducts } from "../../hooks/useTrasactions";
import type { Transaction } from "../../types/Transaction";

export default function ProductsPage() {
  const { data, isLoading, isError, setPage, page, setSearch } = useProducts();
  console.log(data);
  const [inputValue, setInputValue] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setSearch(value);
  };

  if (isLoading) return <p>Carregando...</p>;
  if (isError) return <p>Erro ao carregar os dados</p>;
  if (!data) return <p>Nenhum dado encontrado</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Products</h1>

      <input
        type="text"
        placeholder="Buscar..."
        value={inputValue}
        onChange={handleSearchChange}
        className="border p-2 rounded w-80"
      />

      {!isLoading && data && (
        <>
          <ul className="mt-4 space-y-2">
            {data.map((transaction: Transaction) => (
              <li key={transaction.id} className="border p-2 rounded">
                {transaction.description}
                {transaction.amount}
                {transaction.date}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mt-4">
            <button
              className="border px-3 py-1 rounded"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Prev
            </button>

            <span>Página {page}</span>

            <button
              className="border px-3 py-1 rounded"
              onClick={() => setPage((p) => p + 1)}
              disabled={!data.hasMore}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
