import Breadcrumb from "@/components/Breadcrumb";
import Link from "next/link";

const values = [
  {
    title: "Quality first",
    text: "We choose products that look good, last long and feel right every day.",
  },
  {
    title: "Honest prices",
    text: "What you see is what you pay. We keep pricing simple and clear.",
  },
  {
    title: "Made for you",
    text: "A fast, easy store where finding and buying a product takes a few clicks.",
  },
];

export default function About() {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-8">
      <Breadcrumb items={[{ label: "About us" }]} />
      <h1 className="text-3xl font-bold">About us</h1>

      <p className="mt-4 max-w-3xl text-gray-600">
        We started this store with a simple idea: shopping online should be
        easy, clear and enjoyable. Our catalog brings together fashion and
        everyday products in one place, so you can browse, compare and choose
        with confidence.
      </p>

      <h2 className="mt-10 text-xl font-bold">What we care about</h2>

      <ul className="mt-4 grid gap-6 sm:grid-cols-3">
        {values.map((value) => (
          <li
            key={value.title}
            className="rounded-lg border border-gray-200 p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
          >
            <h3 className="font-semibold text-sky-700">{value.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{value.text}</p>
          </li>
        ))}
      </ul>

      <section className="mt-10 rounded-2xl bg-sky-50 p-8 text-center">
        <h2 className="text-xl font-bold">Have a question?</h2>
        <p className="mt-2 text-sm text-gray-600">
          We&apos;d love to hear from you.
        </p>

        <Link
          href="/contact"
          className="mt-4 inline-flex h-10 items-center rounded-lg bg-sky-600 px-6 text-sm font-medium text-white transition hover:bg-sky-700"
        >
          Contact us
        </Link>
      </section>
    </section>
  );
}
