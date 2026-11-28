"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/store/store";
import { loadCart } from "@/store/cartSlice";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [store] = useState(makeStore);

  useEffect(() => {
    // Load the cart of the current user
    const syncCart = () => {
      const user = localStorage.getItem("currentUser");
      const userEmail: string | null = user ? JSON.parse(user).email : null;
      const saved = userEmail
        ? localStorage.getItem(`cart:${userEmail}`)
        : null;

      store.dispatch(
        loadCart({ userEmail, items: saved ? JSON.parse(saved) : {} }),
      );
    };

    // Save the cart after every change
    const unsubscribe = store.subscribe(() => {
      const { userEmail, items } = store.getState().cart;

      if (userEmail) {
        localStorage.setItem(`cart:${userEmail}`, JSON.stringify(items));
      }
    });

    syncCart();

    window.addEventListener("authChange", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      unsubscribe();
      window.removeEventListener("authChange", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
