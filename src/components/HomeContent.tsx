"use client";

import Image from "next/image";
import Link from "next/link";
import Slider from "@/components/Slider";
import ProductCard from "@/components/ProductCard";
import ProductsError from "@/components/ProductsError";
import useProducts from "@/hooks/useProducts";

function SectionHeading({ title, href = "/shop" }: { title: string; href?: string }) {
  return (
    <section className="mb-5 flex items-center justify-between gap-4">
      <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{title}</h2>
      <Link href={href} className="shrink-0 text-sm font-semibold text-blue-600 transition hover:text-blue-800">
        View all <span>→</span>
      </Link>
    </section>
  );
}

function ProductGridSkeleton() {
  return (
    <section className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <article key={index} className="h-75 animate-pulse rounded-2xl border border-gray-100 bg-gray-50" />
      ))}
    </section>
  );
}

export default function HomeContent() {
  const { products, loading, error, retry } = useProducts();

  const categories = Array.from(
    new Map(products.map((product) => [product.category, product])).entries(),
  ).slice(0, 4);
  const trendingProducts = products.slice(0, 4);
  const newProducts = products.slice(4, 8);

  return (
    <main className="mx-auto w-full max-w-360 space-y-10 px-4 py-6 sm:px-6 sm:py-8 lg:space-y-12 lg:px-8">
      <Slider />

      <section>
        <SectionHeading title="Shop by Category" />
        {loading && products.length === 0 ? (
          <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <article key={index} className="h-36 animate-pulse rounded-2xl bg-gray-100 sm:h-44" />
            ))}
          </section>
        ) : error && products.length === 0 ? (
          <ProductsError message={error} onRetry={retry} />
        ) : (
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {categories.map(([category, product]) => (
              <Link
                href={`/shop?category=${encodeURIComponent(category)}`}
                key={category}
                className="group relative h-36 overflow-hidden rounded-2xl bg-gray-100 shadow-sm sm:h-44"
              >
                <Image
                  src={product.thumbnail}
                  alt={category}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw" 
                  className="object-contain transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold capitalize text-slate-900 shadow-sm">
                  {category.replaceAll("-", " ")}
                </span>
              </Link>
            ))}
          </section>
        )}
      </section>

      <section>
        <SectionHeading title="Trending Products" />
        {loading && products.length === 0 ? (
          <ProductGridSkeleton />
        ) : error && products.length === 0 ? null : (
          <section className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trendingProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </section>
        )}
      </section>

      <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-r from-amber-300 via-amber-300 to-yellow-400 px-6 py-8 shadow-sm sm:px-10 sm:py-10">
        <span className="absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full bg-white/15" />
        <span className="absolute -bottom-24 right-1/4 -z-10 h-56 w-56 rounded-full bg-orange-500/15" />
        <section className="max-w-xl">
          <span className="inline-flex rounded-full bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-800">SPECIAL OFFER</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">A little treat for your next find.</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-800 sm:text-base">Discover something you love and make the most of our latest collection.</p>
          <Link href="/shop" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700">
            Shop now <span className="ml-2">→</span>
          </Link>
        </section>
      </section>

      <section>
        <SectionHeading title="New Arrivals" />
        {loading && products.length === 0 ? (
          <ProductGridSkeleton />
        ) : error && products.length === 0 ? null : (
          <section className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {newProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </section>
        )}
      </section>

      <section className="grid grid-cols-1 gap-3 rounded-2xl border border-gray-100 bg-gray-50/80 p-4 sm:grid-cols-3 sm:p-5">
        <article className="flex items-center justify-center gap-3 py-2 text-sm font-semibold text-slate-800">
          <span className="text-xl">🚚</span> Free Shipping
        </article>
        <article className="flex items-center justify-center gap-3 border-gray-200 py-2 text-sm font-semibold text-slate-800 sm:border-x">
          <span className="text-xl">♢</span> Secure Payment
        </article>
        <article className="flex items-center justify-center gap-3 py-2 text-sm font-semibold text-slate-800">
          <span className="text-xl">↶</span> Easy Returns
        </article>
      </section>
    </main>
  );
}
