import { useProducts } from "../../hooks/useProducts";
import type { Product } from "../../types/Product";
import ImageGallery from "../../components/imageGalerry";

export default function ProductDetailsPage() {
  const { products, error, isLoading, isError } = useProducts<Product>();

  if (isLoading) {
    return <div className="p-6">Carregando...</div>;
  }

  if (isError) {
    const errorMessage =
      error instanceof Error ? error.message : "Erro desconhecido";
    return (
      <div className="p-6">
        <p>Erro ao carregar produto: {errorMessage}</p>
      </div>
    );
  }

  return (
    <main className="p-6 w-full  mx-auto lg:flex lg:gap-10 lg:max-w-6xl">
      <ImageGallery images={products?.images || []} />
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">{products?.name}</h1>
        <span className="text-sm text-gray-500">${products?.price}</span>
        Avaliaçoes
        <p>{products?.description}</p>
      </div>
    </main>
  );
}
