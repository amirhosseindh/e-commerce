"use client";

import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { fetchProducts } from "@/store/productsSlice";

export default function useProducts() {
  const dispatch = useAppDispatch();

  const products = useAppSelector((state) => state.products.items);
  const status = useAppSelector((state) => state.products.status);
  const error = useAppSelector((state) => state.products.error);

  // The thunk's condition makes this a no-op if products are already
  // loading or loaded, so every page can call it safely.
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const retry = useCallback(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return {
    products,
    // "idle" is the first render before the effect runs
    loading: status === "idle" || status === "loading",
    error: status === "failed" ? (error ?? "Failed to load products") : null,
    retry,
  };
}
