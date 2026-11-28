import Image from "next/image";
import Link from "next/link";
import type { Product } from "../api/api";
import AddToCartButton from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { id, title, category, description, price, thumbnail } = product;

  return (
    <section className="group relative flex h-full flex-col rounded-lg border border-gray-200 p-3 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg">
      <section className="relative h-40 w-full overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </section>

      <h3 className="mt-2 line-clamp-2 min-h-12 font-semibold group-hover:text-sky-700">
        {/* after:inset-0 makes the whole card clickable */}
        <Link href={`/shop/${id}`} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
      <p className="text-xs capitalize text-gray-500">{category}</p>
      <p className="mt-1 line-clamp-2 min-h-10 text-sm text-gray-600">
        {description}
      </p>

      <section className="gap-2 pt-2">
        <p className="text-lg font-bold">${price}</p>
        {/* z-10 keeps the buttons above the card link */}
        <section className="relative z-10 mt-3">
          <AddToCartButton productId={id} />
        </section>
      </section>
    </section>
  );
}
