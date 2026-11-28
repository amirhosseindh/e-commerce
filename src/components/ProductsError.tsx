"use client";

export default function ProductsError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <section className="p-8 text-center">
      <p className="text-lg font-medium">Something went wrong</p>
      <p className="mt-2 text-sm text-gray-500">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-4 h-10 cursor-pointer rounded-lg bg-sky-600 px-4 text-sm font-medium text-white transition hover:bg-sky-700"
      >
        Try again
      </button>
    </section>
  );
}
