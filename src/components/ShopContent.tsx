"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Breadcrumb from "@/components/Breadcrumb";
import ProductsError from "@/components/ProductsError";
import useProducts from "@/hooks/useProducts";
import Slider from "@mui/material/Slider";

const PAGE_SIZE = 12;

type SortOption = "default" | "price-asc" | "price-desc" | "title";

export default function ShopContent({
  initialCategory = "",
}: {
  initialCategory?: string;
}) {
  const { products, loading, error, retry } = useProducts();

  // Filter states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const priceBounds = useMemo<[number, number]>(() => {
    if (products.length === 0) return [0, 0];

    const prices = products.map((product) => product.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, [products]);

  // null means no custom price filter: use the current product bounds.
  const [priceRange, setPriceRange] = useState<[number, number] | null>(null);
  const activePriceRange = priceRange ?? priceBounds;

  // Pagination
  const [page, setPage] = useState(1);
  const visibleCount = page * PAGE_SIZE;

  const loadMoreRef = useRef<HTMLSpanElement>(null);

  // Get unique categories
  const categories = useMemo(() => {
    return [...new Set(products.map((product) => product.category))]
      .filter(Boolean)
      .sort();
  }, [products]);

  // Search, filter and sort
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      const query = search.toLowerCase().trim();

      result = result.filter((product) =>
        product.title.toLowerCase().includes(query),
      );
    }

    // Category
    if (category) {
      result = result.filter((product) => product.category === category);
    }

    // Price range
    result = result.filter(
      (product) =>
        product.price >= activePriceRange[0] &&
        product.price <= activePriceRange[1],
    );

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;

      case "title":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return result;
  }, [products, search, category, activePriceRange, sortBy]);

  // Reset pagination when filters change
  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategory = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  const handleSort = (value: SortOption) => {
    setSortBy(value);
    setPage(1);
  };

  const handlePriceRange = (
    _event: Event | React.SyntheticEvent,
    value: number | number[],
  ) => {
    if (Array.isArray(value)) {
      setPriceRange([value[0], value[1]]);
      setPage(1);
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setSortBy("default");
    setPriceRange(null);
    setPage(1);
  };

  // Infinite scroll
  const hasMore = visibleCount < filteredProducts.length;

  useEffect(() => {
    const el = loadMoreRef.current;

    if (!el || !hasMore || loading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setPage((current) =>
            Math.min(
              current + 1,
              Math.ceil(filteredProducts.length / PAGE_SIZE),
            ),
          );
        }
      },
      {
        rootMargin: "300px",
      },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [filteredProducts.length, hasMore, loading, page]);

  if (loading) {
    return <p className="mx-auto w-full max-w-350 p-8">Loading...</p>;
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-350 p-8">
        <ProductsError message={error} onRetry={retry} />
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-350 gap-8 p-6">
      <Breadcrumb items={[{ label: "Shop" }]} />
      <header>
        <h1 className="mb-6 text-3xl font-bold">Shop</h1>
      </header>

      <section className="mx-auto grid gap-8 p-6 md:grid-cols-[16rem_1fr]">
        {/* Filters */}
        <aside className="space-y-5 md:sticky md:top-6 md:h-fit">
          {/* Search */}
          <section>
            <label className="mb-1 block text-sm font-medium">Search</label>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          </section>

          {/* Category */}
          <section>
            <label className="mb-1 block text-sm font-medium">Category</label>

            <select
              value={category}
              onChange={(e) => handleCategory(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">All categories</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </section>

          {/* Sort */}
          <section>
            <label className="mb-1 block text-sm font-medium">Sort by</label>

            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value as SortOption)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="title">Name (A–Z)</option>
            </select>
          </section>

          {/* Price range */}
          <section>
            <label className="mb-3 block text-sm font-medium">
              Price range
            </label>

            <section className="px-2">
              <Slider
                getAriaLabel={() => "Price range"}
                value={activePriceRange}
                onChange={handlePriceRange}
                min={priceBounds[0]}
                max={priceBounds[1]}
                step={1}
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `$${value}`}
                disableSwap
                disabled={
                  products.length === 0 || priceBounds[0] === priceBounds[1]
                }
                sx={{
                  color: "#111827",
                  "& .MuiSlider-thumb": { width: 16, height: 16 },
                  "& .MuiSlider-rail": { opacity: 0.25 },
                }}
              />
            </section>

            <section className="mt-1 flex items-center justify-between text-xs text-gray-500">
              <span>Min: ${activePriceRange[0]}</span>
              <span>Max: ${activePriceRange[1]}</span>
            </section>
          </section>

          {/* Reset */}
          <button
            onClick={resetFilters}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-100"
          >
            Reset filters
          </button>
        </aside>

        {/* Products */}
        <main className="min-w-0">
          <section className="mb-5 text-sm text-gray-500">
            Showing {Math.min(visibleCount, filteredProducts.length)} of{" "}
            {filteredProducts.length} products
          </section>

          {filteredProducts.length > 0 ? (
            <>
              <section className="grid grid-cols-2 gap-6 lg:grid-cols-3">
                {filteredProducts.slice(0, visibleCount).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </section>

              {hasMore && <span ref={loadMoreRef} className="block h-10" />}
            </>
          ) : (
            <section className="py-16 text-center">
              <p className="text-lg font-medium">No products found</p>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or filters.
              </p>
            </section>
          )}
        </main>
      </section>
    </section>
  );
}
