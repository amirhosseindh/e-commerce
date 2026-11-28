"use client";

import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";
import Breadcrumb from "@/components/Breadcrumb";
import ProductsError from "@/components/ProductsError";
import useProducts from "@/hooks/useProducts";

export default function ProductDetails({ id }: { id: number }) {
  const { products, loading, error, retry } = useProducts();

  if (loading) {
    return <p className="mx-auto w-full max-w-5xl p-8">Loading...</p>;
  }

  if (error) {
    return <section className="mx-auto w-full max-w-5xl p-8"><ProductsError message={error} onRetry={retry} /></section>;
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return <p className="mx-auto w-full max-w-5xl p-8">Product not found</p>;
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-6 py-6">
      <Breadcrumb
        items={[{ label: "Shop", href: "/shop" }, { label: product.title }]}
      />
      <section className="grid w-full gap-8 md:grid-cols-2">
        <section className="relative h-96 w-full rounded-lg border border-gray-200">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain p-4"
          />
        </section>

        <section className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-sm capitalize text-gray-500">{product.category}</p>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-2xl font-bold">${product.price}</p>

          <section className="max-w-60">
            <AddToCartButton productId={product.id} />
          </section>
        </section>
      </section>
    </section>
  );
}
