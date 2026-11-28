"use client";

import { useRouter } from "next/navigation";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { increase, decrease } from "@/store/cartSlice";

export default function AddToCartButton({ productId }: { productId: number }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const quantity = useAppSelector((state) => state.cart.items[productId] ?? 0);

  const handleIncrease = () => {
    if (!localStorage.getItem("currentUser")) {
      router.push("/signin");
      return;
    }

    dispatch(increase(productId));
  };

  const handleDecrease = () => {
    dispatch(decrease(productId));
  };

  const buttonStyle =
    "h-10 cursor-pointer rounded-lg bg-sky-600 font-medium text-white transition hover:bg-sky-700";

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={handleIncrease}
        className={`${buttonStyle} w-full px-3 text-sm`}
      >
        Add to cart
      </button>
    );
  }

  return (
    <section className="flex h-10 w-full items-center justify-between gap-2">
      <button
        type="button"
        onClick={handleIncrease}
        className={`${buttonStyle} flex w-10 items-center justify-center`}
      >
        <AddIcon fontSize="small" />
      </button>

      <span className="font-semibold">{quantity}</span>

      <button
        type="button"
        onClick={handleDecrease}
        className={`${buttonStyle} flex w-10 items-center justify-center`}
      >
        {quantity === 1 ? (
          <DeleteOutlinedIcon fontSize="small" />
        ) : (
          <RemoveIcon fontSize="small" />
        )}
      </button>
    </section>
  );
}
