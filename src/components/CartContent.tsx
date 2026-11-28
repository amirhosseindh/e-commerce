"use client";

import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import Breadcrumb from "@/components/Breadcrumb";
import ProductsError from "@/components/ProductsError";
import useProducts from "@/hooks/useProducts";
import { useAppSelector } from "@/store/store";

export default function CartContent() {
  const items = useAppSelector((state) => state.cart.items);
  const { products, loading, error, retry } = useProducts();

  if (loading) {
    return <section className="mx-auto w-full max-w-3xl flex-1 p-8">Loading...</section>;
  }

  if (error) {
    return <section className="mx-auto w-full max-w-3xl flex-1 p-8"><ProductsError message={error} onRetry={retry} /></section>;
  }

  const cartProducts = products.filter((product) => items[product.id]);
  const totalPrice = cartProducts.reduce(
    (total, product) => total + product.price * items[product.id],
    0,
  );

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 p-6">
      <Breadcrumb items={[{ label: "Cart" }]} />
      <h1 className="mb-6 text-3xl font-bold">Cart</h1>

      {cartProducts.length === 0 ? (
        <section className="flex min-h-40 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 text-center">
          <p className="text-gray-500">Your cart is empty</p>
        </section>
      ) : (
        <>
        <ul className="space-y-4">
          {cartProducts.map((product) => (
            <li
              key={product.id}
              className="flex items-center gap-4 rounded-lg border border-gray-200 p-3"
            >
              <section className="relative h-20 w-20 shrink-0">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </section>

              <section className="min-w-0 flex-1">
                <Link
                  href={`/shop/${product.id}`}
                  className="font-semibold hover:text-sky-700"
                >
                  {product.title}
                </Link>
                <p className="text-gray-600">${product.price}</p>
              </section>

              <section className="w-32 shrink-0">
                <AddToCartButton productId={product.id} />
              </section>
            </li>
          ))}
        </ul>
        <section className="mt-6 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <section>
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold text-slate-900">${totalPrice.toFixed(2)}</p>
          </section>
          <button
            type="button"
            onClick={() => window.alert("Checkout is not available yet.")}
            className="rounded-lg bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
          >
            Proceed to payment
          </button>
        </section>
        </>
      )}
    </section>
  );
}
